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
  /** Answers about the business (see src/lib/lead-questions.ts). */
  details?: Record<string, string | string[]>;
};

/** What the thank-you page sends to /api/leads/details. */
export type LeadDetailsInput = {
  id: string;
  token: string;
  details: Record<string, string | string[]>;
};

/** The lead the portal saved: its id and the one-time token for adding answers. */
export type SavedLead = { id: string; token: string };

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

const UPSTREAM_TIMEOUT_MS = 8_000;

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

const DETAILS_MAX_KEYS = 40;
const DETAILS_MAX_TEXT = 1000;
const DETAILS_MAX_LIST = 15;
const DETAILS_MAX_ITEM = 120;

/** Same rules as the backend's cleanDetails: snake_case keys, a short string or list of short strings. */
export function cleanDetails(value: unknown): Record<string, string | string[]> | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const out: Record<string, string | string[]> = {};
  for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
    if (Object.keys(out).length >= DETAILS_MAX_KEYS) break;
    if (!/^[a-z][a-z0-9_]{0,39}$/.test(key)) continue;
    if (typeof entry === "string") {
      const trimmed = entry.trim().slice(0, DETAILS_MAX_TEXT);
      if (trimmed) out[key] = trimmed;
    } else if (Array.isArray(entry)) {
      const items = [
        ...new Set(
          entry
            .filter((item): item is string => typeof item === "string")
            .map((item) => item.trim().slice(0, DETAILS_MAX_ITEM))
            .filter(Boolean),
        ),
      ].slice(0, DETAILS_MAX_LIST);
      if (items.length) out[key] = items;
    }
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
  const details = cleanDetails(raw.details);
  if (details) body.details = details;
  return { ok: true, body };
}

/** Checks answers from the thank-you page: the lead id and token from saving, and the answers. */
export function buildDetailsPayload(
  input: unknown,
): { ok: true; id: string; body: { token: string; details: Record<string, string | string[]> } } | { ok: false; error: string } {
  if (!input || typeof input !== "object" || Array.isArray(input)) return { ok: false, error: "Invalid request." };
  const raw = input as Record<string, unknown>;
  const id = typeof raw.id === "string" ? raw.id.trim() : "";
  const token = typeof raw.token === "string" ? raw.token.trim() : "";
  if (!/^[\w-]{1,40}$/.test(id) || !/^[\w-]{20,100}$/.test(token)) return { ok: false, error: "Invalid request." };
  const details = cleanDetails(raw.details);
  if (!details) return { ok: false, error: "Please answer at least one question." };
  return { ok: true, id, body: { token, details } };
}

/** Reads the lead id and token from the portal's answer to POST /public/contact. */
export function savedLeadFrom(answer: unknown): SavedLead | null {
  if (!answer || typeof answer !== "object") return null;
  const { id, detailsToken } = answer as Record<string, unknown>;
  if (typeof id !== "string" || typeof detailsToken !== "string") return null;
  if (!/^[\w-]{1,40}$/.test(id) || !/^[\w-]{20,100}$/.test(detailsToken)) return null;
  return { id, token: detailsToken };
}

/**
 * Calls the portal backend from this server with the visitor's IP and the proxy secret (so the
 * backend rate-limits each visitor on their own). Returns null when the portal is unreachable.
 */
export async function callTeamPortal(
  req: Request,
  method: "POST" | "PATCH",
  path: string,
  body: unknown,
): Promise<Response | null> {
  const base = teamPortalBaseUrl();
  if (!base) return null;
  const headers = new Headers({ "content-type": "application/json", accept: "application/json" });
  const ip = trustedClientIp(req.headers);
  if (ip) {
    headers.set("x-forwarded-for", ip);
    headers.set("x-real-ip", ip);
  }
  const secret = (process.env.TEAM_PORTAL_PROXY_SECRET || "").trim();
  if (secret) headers.set("x-proxy-secret", secret);
  try {
    return await fetch(`${base}${path}`, {
      method,
      headers,
      body: JSON.stringify(body),
      cache: "no-store",
      redirect: "manual",
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });
  } catch (error) {
    console.error(`[team-portal] ${method} ${path} unreachable:`, error instanceof Error ? error.message : error);
    return null;
  }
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
