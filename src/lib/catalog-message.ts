import { categories, type Product } from "./products.ts";
import type { Draft } from "./catalog.ts";

type Edit = {
  target: string;
  patch?: Partial<Product>;
  photo?: "append" | "replace";
};

export const instructions = [
  "To add a product, send a photo with a caption like:",
  "New Pink Tote, ₹850. Cotton yarn, made to order.",
  "To edit, try one of these:",
  "Change Pink Tote to ₹950",
  "Change description for Pink Tote to Cotton, lined inside.",
  "Mark Pink Tote sold out",
  "Mark Pink Tote available",
  "Send a photo with Add photo to Pink Tote or Replace photos for Pink Tote.",
  "Send Cancel to discard an unfinished new product.",
].join("\n");

const money = "(?:₹\\s*|Rs\\.?\\s*|INR\\s*)(\\d[\\d,]*(?:\\.\\d{1,2})?)";

function parsePrice(value: string) {
  const price = Number(value.replaceAll(",", ""));
  return Number.isFinite(price) && price > 0 && price <= 10000000 ? price : undefined;
}

export function parseEdit(text: string): Edit | undefined {
  const price = text.match(new RegExp("^(?:change|set)\\s+(?:the\\s+)?(?:price\\s+(?:of|for)\\s+)?(.+?)\\s+(?:to|at)\\s+" + money + "[.!]?$", "iu"));
  if (price) {
    const value = parsePrice(price[2]);
    return { target: price[1], patch: value === undefined ? undefined : { price: value } };
  }
  const description = text.match(/^(?:change|update|set)\s+(?:the\s+)?description\s+(?:of|for)\s+(.+?)\s+to\s+([\s\S]+)$/i);
  if (description) return { target: description[1], patch: { description: description[2].trim() } };
  const name = text.match(/^rename\s+(.+?)\s+to\s+(.+)$/i);
  if (name) return { target: name[1], patch: { name: name[2].trim() } };
  const status = text.match(/^mark\s+(.+?)\s+(?:as\s+)?(sold out|available|in stock)[.!]?$/i);
  if (status) return { target: status[1], patch: { soldOut: status[2].toLowerCase() === "sold out" } };
  const image = text.match(/^(add|replace)\s+(?:the\s+)?photos?\s+(?:to|for|of)\s+(.+)$/i);
  if (image) return { target: image[2], photo: image[1].toLowerCase() === "add" ? "append" : "replace" };
}

const clean = (text: string) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();

export function matchProducts(products: Product[], target: string) {
  const value = clean(target.replace(/^the\s+/i, ""));
  if (!value) return [];
  const exact = products.filter((product) => clean(product.id) === value || clean(product.name) === value);
  if (exact.length) return exact;
  return products.filter((product) => {
    const words = new Set(clean(product.name).split(" "));
    return value.split(" ").every((word) => words.has(word));
  });
}

function categoryFor(value: string) {
  const name = clean(value);
  const exact = categories.find((category) => clean(category.id) === name || clean(category.name) === name);
  if (exact) return exact.id;
  const keywords = [
    ["keychains", /\b(key\s?chains?)\b/i],
    ["hair-accessories", /\b(scrunchies|scrunchie|hair (ties?|accessor(?:y|ies)|bands?|clips?))\b/i],
    ["bags", /\b(bags?|totes?|purses?)\b/i],
    ["plushies", /\b(plush(?:ie|ies|es)?|tedd(?:y|ies)|amigurumi|stuffed|bunn(?:y|ies))\b/i],
    ["home-decor", /\b(coasters?|dream catchers?|wall hangings?|decor)\b/i],
    ["flowers", /\b(flowers?|bouquets?|roses?|lil(?:y|ies|lies)|tulips?|dais(?:y|ies)|sunflowers?|popp(?:y|ies))\b/i],
  ] as const;
  return keywords.find(([, pattern]) => pattern.test(name))?.[0];
}

export function extendDraft(draft: Draft, text: string, mediaId?: string): Draft {
  const next = { ...draft, mediaId: mediaId || draft.mediaId };
  if (!text) return next;

  const category = text.match(/^category\s*:?\s+(.+)$/i);
  if (category) return { ...next, category: categoryFor(category[1]) };

  if (!next.name) {
    const caption = text.replace(/^(?:new(?: product)?|add(?: product)?)\s*:?\s+/i, "");
    const priced = caption.match(new RegExp("^(.+?)\\s*[,–—-]?\\s*" + money + "(?:\\s*[.!:,;–—-]?\\s*([\\s\\S]*))$", "iu"));
    const [first, ...rest] = caption.split(/\r?\n|[.!:]\s+/);
    const name = (priced?.[1] ?? first).trim().replace(/[,–—-]$/, "").trim();
    const description = (priced ? priced[3] : rest.join("\n"))?.trim();
    return {
      ...next,
      name,
      description: description || undefined,
      price: priced ? parsePrice(priced[2]) : undefined,
      category: next.category || categoryFor(name),
    };
  }

  if (!next.description) return { ...next, description: text.replace(/^description\s*:\s*/i, "") };
  if (!next.category) return { ...next, category: categoryFor(text) };
  return next;
}

export function draftQuestion(draft: Draft) {
  if (!draft.name) return "What should I call it? You can reply with a name and description, like Pink Tote. Made with cotton yarn.";
  if (!draft.description) return "What description should I put on the website?";
  if (!draft.category) return "Which category? " + categories.map((category) => category.name).join(", ");
  if (!draft.mediaId) return "Send a photo of " + draft.name + " and I’ll publish it.";
}

export function photoExtension(type: string) {
  return type === "image/jpeg" ? "jpg" : type === "image/png" ? "png" : undefined;
}
