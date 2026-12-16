import { NextResponse } from "next/server";
import { buildDetailsPayload, callTeamPortal, teamPortalBaseUrl } from "@/lib/team-portal";

/**
 * Adds the visitor's answers about their business (thank-you page) to the lead they just sent,
 * using the id and one-time token /api/leads returned. The portal accepts them for 24 hours.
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

  const payload = buildDetailsPayload(input);
  if (!payload.ok) return reply(400, { ok: false, error: payload.error });

  const upstream = await callTeamPortal(
    req,
    "PATCH",
    `/public/contact/${encodeURIComponent(payload.id)}/details`,
    payload.body,
  );
  if (!upstream) return reply(502, { ok: false, error: "Could not save your answers." });

  if (!upstream.ok) {
    const detail = await upstream.text().catch(() => "");
    console.error(`[api/leads/details] Team Portal answered ${upstream.status}: ${detail.slice(0, 300)}`);
    const status = [400, 404, 429].includes(upstream.status) ? upstream.status : 502;
    return reply(status, { ok: false, error: "Could not save your answers." });
  }
  return reply(200, { ok: true });
}
