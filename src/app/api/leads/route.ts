import { NextResponse } from "next/server";
import { buildPortalPayload, teamPortalBaseUrl, trustedClientIp } from "@/lib/team-portal";

/**
 * Saves a DigiNizam lead (demo or contact form) in the Team Portal. The portal backend is
 * plain HTTP, so the browser cannot call it from this HTTPS site; this route makes the
 * server-to-server call instead. See src/lib/team-portal.ts for the env vars.
 */

const MAX_BODY_BYTES = 16 * 1024;
const UPSTREAM_TIMEOUT_MS = 8_000;

export const dynamic = "force-dynamic";

function reply(status: number, body: Record<string, unknown>) {
  return NextResponse.json(body, { status, headers: { "cache-control": "no-store" } });
}

export async function POST(req: Request) {
  const base = teamPortalBaseUrl();
  if (!base) return reply(503, { ok: false, error: "Lead saving is not configured." });

  const raw = await req.text();
  if (raw.length > MAX_BODY_BYTES) return reply(413, { ok: false, error: "Request too large." });

  let input: unknown;
  try {
    input = JSON.parse(raw);
  } catch {
    return reply(400, { ok: false, error: "Invalid request." });
  }

  const payload = buildPortalPayload(input);
  if (!payload.ok) return reply(400, { ok: false, error: payload.error });

  const headers = new Headers({ "content-type": "application/json", accept: "application/json" });
  const ip = trustedClientIp(req.headers);
  if (ip) {
    headers.set("x-forwarded-for", ip);
    headers.set("x-real-ip", ip);
  }
  const secret = (process.env.TEAM_PORTAL_PROXY_SECRET || "").trim();
  if (secret) headers.set("x-proxy-secret", secret);

  let upstream: Response;
  try {
    upstream = await fetch(`${base}/public/contact`, {
      method: "POST",
      headers,
      body: JSON.stringify(payload.body),
      cache: "no-store",
      redirect: "manual",
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });
  } catch (error) {
    console.error("[api/leads] Team Portal unreachable:", error instanceof Error ? error.message : error);
    return reply(502, { ok: false, error: "Could not save the lead." });
  }

  if (!upstream.ok) {
    const detail = await upstream.text().catch(() => "");
    console.error(`[api/leads] Team Portal answered ${upstream.status}: ${detail.slice(0, 300)}`);
    // Pass a rate limit or validation problem through; anything else is our problem, not the visitor's.
    const status = upstream.status === 429 || upstream.status === 400 ? upstream.status : 502;
    return reply(status, { ok: false, error: "Could not save the lead." });
  }

  return reply(200, { ok: true });
}
