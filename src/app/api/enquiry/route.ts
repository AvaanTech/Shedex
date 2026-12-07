import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/enquiry-schema";

interface ApiResponse {
  success: boolean;
  error?: string;
}

const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
// ponytail: in-memory limiter is per server instance; use Upstash/Redis if deployed across many instances.
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  hits.set(ip, [...recent, now]);
  return recent.length >= RATE_LIMIT;
}

const json = (body: ApiResponse, status = 200) => NextResponse.json(body, { status });

/**
 * Receives enquiries and forwards them to ENQUIRY_WEBHOOK_URL
 * (Google Apps Script, Zapier, Make, Slack, Formspree, a CRM — anything that accepts JSON POST).
 */
export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isRateLimited(ip)) {
    return json({ success: false, error: "Too many submissions. Please try again in a few minutes." }, 429);
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return json({ success: false, error: "Invalid request." }, 400);
  }

  const parsed = enquirySchema.safeParse(raw);
  if (!parsed.success) {
    return json({ success: false, error: parsed.error.issues[0]?.message ?? "Invalid details." }, 422);
  }

  const { website, ...lead } = parsed.data;
  // Bots fill the honeypot: pretend success, drop the lead.
  if (website) return json({ success: true });

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhook) {
    if (process.env.NODE_ENV === "production") {
      console.error("[enquiry] ENQUIRY_WEBHOOK_URL is not set; lead not delivered");
      return json({ success: false, error: "We couldn't send your enquiry right now. Please call or email us." }, 503);
    }
    console.info("[enquiry] dev mode, webhook not configured. Lead:", lead);
    return json({ success: true });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lead, submittedAt: new Date().toISOString(), source: "shedex.com" }),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (error: unknown) {
    console.error("[enquiry] delivery failed", error);
    return json({ success: false, error: "We couldn't send your enquiry right now. Please call or email us." }, 502);
  }

  return json({ success: true });
}
