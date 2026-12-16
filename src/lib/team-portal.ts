/**
 * Server-side link to the Devsinn Team Portal (team-devsinn-backend), where every DigiNizam
 * lead is saved under Admin → Contact Submissions (website "DigiNizam").
 *
 * Env (server only; on the VPS in .env.production.local):
 *  - TEAM_PORTAL_API_URL: the portal backend host, e.g. http://127.0.0.1:3001 on the same server.
 *    A trailing /api is optional. Leads are not saved to the portal while it is unset.
 *  - TEAM_PORTAL_PROXY_SECRET: the backend's NEST_PROXY_SECRET. With it the backend trusts the
 *    visitor IP this site forwards and rate-limits each visitor separately (30 messages an hour);
 *    without it every DigiNizam visitor shares one limit.
 *  - CLIENT_IP_HEADER: the request header the reverse proxy overwrites with the visitor's address,
 *    e.g. x-real-ip behind nginx (`proxy_set_header X-Real-IP $remote_addr;`). Not needed on Vercel.
 */

export type LeadForm = "contact" | "demo";

/** What the DigiNizam forms send to /api/leads. */
export type LeadInput = {
  form: LeadForm;
  name: string;
  message: string;
  email?: string;
  phone?: string;
  subject?: string;
  business_name?: string;
  business_type?: string;
  size?: string;
  city?: string;
  page_url?: string;
  attribution?: Record<string, string>;
};

/** Limits match the backend DTO (CreateContactSubmissionDto). */
const LIMITS = {
  name: 200,
  message: 5000,
  email: 320,
  phone: 50,
  subject: 300,
  business_name: 200,
  business_type: 100,
  size: 100,
  city: 100,
  page_url: 500,
} as const;

const OPTIONAL_FIELDS = ["email", "phone", "subject", "business_name", "business_type", "size", "city", "page_url"] as const;

export function teamPortalBaseUrl(): string {
  const raw = (process.env.TEAM_PORTAL_API_URL || "").trim().replace(/\/+$/, "");
  if (!raw || !/^https?:\/\//i.test(raw)) return "";
  return raw.endsWith("/api") ? raw : `${raw}/api`;
}

function text(value: unknown, max: number): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  return trimmed ? trimmed.slice(0, max) : undefined;
}

function cleanAttribution(value: unknown): Record<string, string> | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const out: Record<string, string> = {};
  for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
    if (Object.keys(out).length >= 20) break;
    if (typeof entry !== "string" || !/^[\w.-]{1,40}$/.test(key)) continue;
    const trimmed = entry.trim().slice(0, 500);
    if (trimmed) out[key] = trimmed;
  }
  return Object.keys(out).length ? out : undefined;
}

/**
 * Checks a lead from the browser and returns the body for the portal's POST /public/contact,
 * always tagged source "diginizam". Returns an error message when it cannot be saved.
 */
export function buildPortalPayload(input: unknown): { ok: true; body: Record<string, unknown> } | { ok: false; error: string } {
  if (!input || typeof input !== "object" || Array.isArray(input)) return { ok: false, error: "Invalid request." };
  const raw = input as Record<string, unknown>;

  const form: LeadForm = raw.form === "demo" ? "demo" : "contact";
  const name = text(raw.name, LIMITS.name);
  const message = text(raw.message, LIMITS.message);
  if (!name) return { ok: false, error: "Please enter your name." };
  if (!message) return { ok: false, error: "Please enter a message." };

  const body: Record<string, unknown> = { source: "diginizam", form, name, message };
  for (const field of OPTIONAL_FIELDS) {
    const value = text(raw[field], LIMITS[field]);
    if (value) body[field] = value;
  }
  if (body.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(body.email))) {
    return { ok: false, error: "Please enter a valid email address." };
  }
  if (!body.email && !body.phone) return { ok: false, error: "Please enter a phone number or an email." };

  const attribution = cleanAttribution(raw.attribution);
  if (attribution) body.attribution = attribution;
  return { ok: true, body };
}

/**
 * The visitor IP as the edge in front of this site saw it, never a header the browser set itself
 * (same rule as the Team Portal's own proxy):
 *  - CLIENT_IP_HEADER set (self-hosted behind nginx): that header, which the proxy overwrites.
 *  - On Vercel: x-vercel-forwarded-for / x-real-ip, which Vercel overwrites.
 * Without either there is no trusted source and nothing is forwarded.
 */
export function trustedClientIp(headers: Headers): string | null {
  let candidate = "";
  const configured = (process.env.CLIENT_IP_HEADER || "").trim().toLowerCase();
  if (configured) {
    candidate = headers.get(configured)?.split(",")[0]?.trim() || "";
  } else if (process.env.VERCEL) {
    candidate =
      headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() || headers.get("x-real-ip")?.trim() || "";
  }
  return /^[0-9a-fA-F:.]{2,45}$/.test(candidate) ? candidate : null;
}
