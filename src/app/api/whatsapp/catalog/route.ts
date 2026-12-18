import { createHmac, timingSafeEqual } from "node:crypto";
import { processMessage, sendReply, type WhatsAppMessage } from "@/lib/whatsapp-catalog";

export const runtime = "nodejs";
export const maxDuration = 60;

type Webhook = {
  object?: string;
  entry?: Array<{ changes?: Array<{
    field?: string;
    value?: {
      metadata?: { phone_number_id?: string };
      messages?: WhatsAppMessage[];
      statuses?: Array<{ status?: string; errors?: Array<{ code?: number }> }>;
    };
  }> }>;
};

function sameValue(received: string, expected: string) {
  const a = Buffer.from(received);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export function GET(request: Request) {
  const expected = process.env.WHATSAPP_VERIFY_TOKEN;
  const { searchParams } = new URL(request.url);
  if (!expected) return new Response(null, { status: 503 });
  if (searchParams.get("hub.mode") !== "subscribe" ||
      !sameValue(searchParams.get("hub.verify_token") ?? "", expected)) {
    return new Response(null, { status: 403 });
  }
  return new Response(searchParams.get("hub.challenge") ?? "", {
    headers: { "Content-Type": "text/plain" },
  });
}

export async function POST(request: Request) {
  const secret = process.env.WHATSAPP_APP_SECRET;
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const allowed = new Set((process.env.WHATSAPP_ADMIN_NUMBERS ?? "").split(",")
    .map((number) => number.trim().replace(/^\+/, ""))
    .filter((number) => /^\d{8,15}$/.test(number)));
  if (!secret || !phoneId || !allowed.size) return new Response(null, { status: 503 });

  const body = Buffer.from(await request.arrayBuffer());
  const signature = "sha256=" + createHmac("sha256", secret).update(body).digest("hex");
  if (!sameValue(request.headers.get("x-hub-signature-256") ?? "", signature)) {
    return new Response(null, { status: 403 });
  }

  let event: Webhook;
  try {
    event = JSON.parse(body.toString("utf8"));
  } catch {
    return new Response(null, { status: 400 });
  }
  if (event?.object !== "whatsapp_business_account") return new Response(null, { status: 200 });

  try {
    for (const entry of event.entry ?? []) {
      for (const { field, value } of entry.changes ?? []) {
        if (field !== "messages" || value?.metadata?.phone_number_id !== phoneId) continue;
        for (const status of value.statuses ?? []) {
          if (status.status === "failed") {
            const codes = (status.errors ?? []).map((error) => error.code)
              .filter((code) => Number.isSafeInteger(code));
            console.warn("WhatsApp catalog delivery failed", { codes });
          }
        }
        for (const message of value.messages ?? []) {
          if (!message.id || !allowed.has(message.from)) {
            console.info("WhatsApp catalog skipped an incoming message", {
              reason: message.id ? "sender not authorized" : "missing message ID",
            });
            continue;
          }
          const reply = await processMessage(message);
          await sendReply(message.from, reply);
          console.info("WhatsApp catalog reply accepted by Meta");
        }
      }
    }
    return new Response(null, { status: 200 });
  } catch (error) {
    console.error("WhatsApp catalog webhook failed", error instanceof Error ? error.message : "Unknown error");
    return new Response(null, { status: 503 });
  }
}
