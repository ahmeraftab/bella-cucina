/**
 * Basic abuse protection for the public chat endpoint.
 *
 * Primary protection against floods is a Vercel Firewall rate-limit rule on /api/chat (set in the Vercel
 * dashboard; see README). The checks below are stateless and cheap: same-origin check, body size cap and
 * input validation. The small per-instance counter is a best-effort extra layer only: serverless instances
 * do not share memory, so it must never be the sole protection.
 */
import { NextResponse, type NextRequest } from "next/server";

export const MAX_BODY_BYTES = 16_000;
export const MAX_MESSAGE_CHARS = 500;
export const MAX_MESSAGES = 12;
export const MAX_ASSISTANT_CHARS = 1_500;
export const MAX_OUTPUT_TOKENS = 500;

const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 15;
const hits = new Map<string, { count: number; start: number }>();

export function jsonError(message: string, status: number, headers?: Record<string, string>) {
  return NextResponse.json({ error: message }, { status, headers });
}

/** Browsers always send Origin on cross-site POSTs; reject ones that are not from this site. */
export function isSameOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  if (!origin) return true; // same-origin fetches and tools without an Origin header
  try {
    return new URL(origin).host === req.headers.get("host");
  } catch {
    return false;
  }
}

export function clientKey(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  return fwd || req.headers.get("x-real-ip") || "unknown";
}

/** Best-effort only (per serverless instance). Returns seconds to wait, or 0 when allowed. */
export function softRateLimit(key: string): number {
  const now = Date.now();
  if (hits.size > 5_000) {
    for (const [k, v] of hits) if (now - v.start > WINDOW_MS) hits.delete(k);
  }
  const entry = hits.get(key);
  if (!entry || now - entry.start > WINDOW_MS) {
    hits.set(key, { count: 1, start: now });
    return 0;
  }
  entry.count += 1;
  return entry.count > MAX_PER_WINDOW ? Math.ceil((WINDOW_MS - (now - entry.start)) / 1000) : 0;
}
