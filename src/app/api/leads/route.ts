import { NextResponse } from "next/server";
import { buildPortalPayload, callTeamPortal, savedLeadFrom, teamPortalBaseUrl } from "@/lib/team-portal";

/**
 * Saves a DigiNizam lead (demo or contact form) in the Team Portal. The portal backend is
 * plain HTTP, so the browser cannot call it from this HTTPS site; this route makes the
 * server-to-server call instead. See src/lib/team-portal.ts for the env vars.
 *
 * Answers { ok, lead: { id, token } }: the thank-you page uses them to add the visitor's answers
 * about their business (/api/leads/details).
 */

const MAX_BODY_BYTES = 16 * 1024;

export const dynamic = "force-dynamic";

function reply(status: number, body: Record<string, unknown>) {
  return NextResponse.json(body, { status, headers: { "cache-control": "no-store" } });
}

export async function POST(req: Request) {
  if (!teamPortalBaseUrl()) return reply(503, { ok: false, error: "Lead saving is not configured." });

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

  const upstream = await callTeamPortal(req, "POST", "/public/contact", payload.body);
  if (!upstream) return reply(502, { ok: false, error: "Could not save the lead." });

  if (!upstream.ok) {
    const detail = await upstream.text().catch(() => "");
    console.error(`[api/leads] Team Portal answered ${upstream.status}: ${detail.slice(0, 300)}`);
    // Pass a rate limit or validation problem through; anything else is our problem, not the visitor's.
    const status = upstream.status === 429 || upstream.status === 400 ? upstream.status : 502;
    return reply(status, { ok: false, error: "Could not save the lead." });
  }

  const lead = savedLeadFrom(await upstream.json().catch(() => null));
  return reply(200, lead ? { ok: true, lead } : { ok: true });
}
