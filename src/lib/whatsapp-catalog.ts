import { createHash } from "node:crypto";
import { mergeCatalog, readCatalog, STORE_URL, storePhoto, writeCatalog, type Draft } from "./catalog";
import { draftQuestion, extendDraft, instructions, matchProducts, parseEdit, photoExtension } from "./catalog-message";

export type WhatsAppMessage = {
  id: string;
  from: string;
  text?: { body: string };
  image?: { id: string; caption?: string };
};

function graphSettings() {
  const version = process.env.WHATSAPP_GRAPH_VERSION;
  const token = process.env.WHATSAPP_ACCESS_TOKEN;
  if (!version || !/^v\d+\.\d+$/.test(version) || !token) {
    throw new Error("WhatsApp Graph environment is missing");
  }
  return { base: "https://graph.facebook.com/" + version, headers: { Authorization: "Bearer " + token } };
}

class UnsupportedPhoto extends Error {}

async function importPhoto(mediaId: string) {
  if (!/^\d+$/.test(mediaId)) throw new UnsupportedPhoto();
  const { base, headers } = graphSettings();
  const metadata = await fetch(base + "/" + mediaId + "?phone_number_id=" + process.env.WHATSAPP_PHONE_NUMBER_ID, {
    headers, signal: AbortSignal.timeout(7000),
  });
  if (metadata.status === 404) throw new UnsupportedPhoto();
  if (!metadata.ok) throw new Error("WhatsApp media lookup failed (" + metadata.status + ")");
  const { url, mime_type: type, file_size: size } = await metadata.json();
  const extension = photoExtension(type);
  if (!extension || typeof url !== "string" || Number(size) > 5242880) throw new UnsupportedPhoto();
  const mediaUrl = new URL(url);
  if (mediaUrl.protocol !== "https:" || mediaUrl.hostname !== "lookaside.fbsbx.com") {
    throw new Error("Unexpected WhatsApp media host");
  }
  const download = await fetch(mediaUrl, {
    headers, redirect: "error", signal: AbortSignal.timeout(10000),
  });
  if (download.status === 404 || download.status === 410) throw new UnsupportedPhoto();
  if (!download.ok) throw new Error("WhatsApp media download failed (" + download.status + ")");
  const bytes = await download.arrayBuffer();
  if (!bytes.byteLength || bytes.byteLength > 5242880) throw new UnsupportedPhoto();
  const key = createHash("sha256").update(Buffer.from(bytes)).digest("hex") + "." + extension;
  return storePhoto(key, type, bytes);
}

type State = Awaited<ReturnType<typeof readCatalog>>["state"];

async function applyMessage(state: State, message: WhatsAppMessage, getPhoto: (id: string) => Promise<string>) {
  const text = (message.image?.caption ?? message.text?.body ?? "").trim();
  if (text.length > 1000) return "Please keep the message under 1,000 characters.";
  const mediaId = message.image?.id;
  const sender = message.from;
  if (/^cancel[.!]?$/i.test(text)) {
    delete state.drafts[sender];
    return "Cancelled the unfinished listing.";
  }
  if (/^(help|hi|hello)[.!]?$/i.test(text) || (!text && !mediaId)) return instructions;

  const products = mergeCatalog(state.entries);
  const edit = parseEdit(text);
  if (edit) {
    const matches = matchProducts(products, edit.target);
    if (!matches.length) return "I couldn’t find " + edit.target + ". Try the full name as it appears on the website.";
    if (matches.length !== 1) {
      return "I found these matches: " + matches.slice(0, 6).map(({ name, id }) => name + " (" + id + ")").join(", ") +
        ". Send the change again with the exact name or the ID in brackets.";
    }
    const [product] = matches;
    let patch = edit.patch;
    if (edit.photo) {
      if (!mediaId) return "Send the photo with this message as its caption: " + text;
      const photo = await getPhoto(mediaId);
      const images = edit.photo === "replace" ? [photo] : [...new Set([...product.images, photo])];
      patch = { images };
    }
    if (!patch || patch.name && patch.name.length > 100) return "Check the new name or price and send the change again.";
    state.entries[product.id] = { ...state.entries[product.id], ...patch };
    return "Updated " + (patch.name ?? product.name) + ".\n" + STORE_URL + "/products/" + product.id;
  }

  const previous = state.drafts[sender];
  const fresh = /^(?:new(?: product)?|add product)\s*:?\s+/i.test(text);
  if (!mediaId && !fresh && (!previous || previous.expires <= Date.now())) return instructions;
  if (mediaId && text && /^(?:change|update|set|rename|mark|replace|add photo)\b/i.test(text)) return instructions;

  const current: Draft = !fresh && previous && previous.expires > Date.now()
    ? previous
    : { expires: Date.now() + 30 * 60 * 1000 };
  const draft = extendDraft(current, text, mediaId);
  if (draft.name && draft.name.length > 100) return "Please send a shorter product name, up to 100 characters.";
  const question = draftQuestion(draft);
  if (question) {
    state.drafts[sender] = draft;
    return question;
  }
  const { name, category, description, price, mediaId: draftMediaId } = draft;
  if (!name || !category || !description || !draftMediaId) throw new Error("Incomplete product draft");
  if (products.some((product) => product.name.toLowerCase() === name.toLowerCase())) {
    delete state.drafts[sender];
    return "There’s already a listing named " + name + ". Use a different name, or send Help to see how to edit it.";
  }

  const slug = name.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 70).replace(/-$/, "");
  const suffix = createHash("sha256").update(message.id).digest("hex").slice(0, 12);
  const id = !slug || products.some((product) => product.id === slug) ? (slug || "product") + "-" + suffix : slug;
  const photo = await getPhoto(draftMediaId);
  state.entries[id] = {
    name, category, description, price, images: [photo],
    relatedGroup: category === "flowers" ? "single-flowers" : category,
  };
  delete state.drafts[sender];
  return "Published " + name + ".\n" + STORE_URL + "/products/" + id;
}

export async function processMessage(message: WhatsAppMessage) {
  const receiptId = "m:" + message.id;
  const photos = new Map<string, Promise<string>>();
  function getPhoto(id: string) {
    const pending = photos.get(id) ?? importPhoto(id);
    photos.set(id, pending);
    return pending;
  }

  for (let attempt = 0; attempt < 6; attempt++) {
    const { revision, state } = await readCatalog();
    if (state.receipts[receiptId]) return state.receipts[receiptId].reply;
    let reply: string;
    try {
      reply = await applyMessage(state, message, getPhoto);
    } catch (error) {
      if (!(error instanceof UnsupportedPhoto)) throw error;
      delete state.drafts[message.from];
      reply = "Please resend the product photo as a JPEG or PNG under 5 MB, with its caption.";
    }
    state.receipts[receiptId] = { reply, timestamp: Date.now() };
    const cutoff = Date.now() - 8 * 24 * 60 * 60 * 1000;
    for (const [key, receipt] of Object.entries(state.receipts)) {
      if (receipt.timestamp < cutoff) delete state.receipts[key];
    }
    if (await writeCatalog(revision, state)) return reply;
  }
  throw new Error("Catalog stayed busy while saving");
}

export async function sendReply(recipient: string, reply: string) {
  const { base, headers } = graphSettings();
  const response = await fetch(base + "/" + process.env.WHATSAPP_PHONE_NUMBER_ID + "/messages", {
    method: "POST",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify({
      messaging_product: "whatsapp",
      to: recipient,
      type: "text",
      text: { body: reply },
    }),
    signal: AbortSignal.timeout(7000),
  });
  if (!response.ok) throw new Error("WhatsApp reply failed (" + response.status + ")");
}
