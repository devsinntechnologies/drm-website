/**
 * Ad tracking and lead attribution.
 *
 * - GA4 is always on (G-4WD5FEECW3, loaded in layout.tsx).
 * - Google Ads and the Meta Pixel only load when their IDs are set:
 *     NEXT_PUBLIC_GOOGLE_ADS_ID              e.g. AW-123456789
 *     NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL      conversion label for a demo request
 *     NEXT_PUBLIC_GOOGLE_ADS_CONTACT_LABEL   conversion label for a WhatsApp / call click
 *     NEXT_PUBLIC_META_PIXEL_ID              e.g. 1234567890
 * - The first ad click of a visit (utm_*, gclid, fbclid…) is kept in localStorage
 *   for 30 days and added to the demo request email, so sales can see which
 *   campaign each lead came from.
 */

/** Keeps only well-formed IDs; these values are written into inline scripts. */
function idOrEmpty(value: string | undefined, pattern: RegExp) {
  const trimmed = (value || "").trim();
  return pattern.test(trimmed) ? trimmed : "";
}

export const GA_ID = "G-4WD5FEECW3";
export const GOOGLE_ADS_ID = idOrEmpty(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID, /^AW-\d+$/);
const GOOGLE_ADS_LEAD_LABEL = idOrEmpty(process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL, /^[\w-]+$/);
const GOOGLE_ADS_CONTACT_LABEL = idOrEmpty(process.env.NEXT_PUBLIC_GOOGLE_ADS_CONTACT_LABEL, /^[\w-]+$/);
export const META_PIXEL_ID = idOrEmpty(process.env.NEXT_PUBLIC_META_PIXEL_ID, /^\d+$/);

const ATTRIBUTION_KEY = "dn_attribution";
const ATTRIBUTION_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const CLICK_PARAMS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
  "gclid",
  "gbraid",
  "wbraid",
  "fbclid",
] as const;

type ClickParam = (typeof CLICK_PARAMS)[number];
export type Attribution = Partial<Record<ClickParam | "landing_page" | "referrer", string>>;

type TrackingWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  fbq?: (...args: unknown[]) => void;
};

function win(): TrackingWindow | null {
  return typeof window === "undefined" ? null : (window as TrackingWindow);
}

/** Calls gtag, or queues the command until gtag.js has loaded. */
function gtag(...args: unknown[]) {
  const w = win();
  if (!w) return;
  if (typeof w.gtag === "function") {
    w.gtag(...args);
    return;
  }
  const dataLayer = (w.dataLayer = w.dataLayer || []);
  // gtag.js only processes `arguments` objects, not plain arrays.
  function queue() {
    // eslint-disable-next-line prefer-rest-params
    dataLayer.push(arguments);
  }
  // eslint-disable-next-line prefer-spread -- apply keeps a real `arguments` object
  queue.apply(null, args as []);
}

function fbq(...args: unknown[]) {
  const w = win();
  if (w && typeof w.fbq === "function") w.fbq(...args);
}

function googleAdsConversion(label: string) {
  if (!GOOGLE_ADS_ID || !label) return;
  gtag("event", "conversion", { send_to: `${GOOGLE_ADS_ID}/${label}` });
}

/* ---------------- Attribution ---------------- */

export function readAttribution(): Attribution | null {
  try {
    const raw = localStorage.getItem(ATTRIBUTION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { at: number; data: Attribution };
    if (!parsed?.at || Date.now() - parsed.at > ATTRIBUTION_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

/**
 * Records where this visit came from. A new ad click (any utm_* / click id)
 * replaces the stored value; a plain visit only fills it when nothing is stored.
 */
export function captureAttribution() {
  const w = win();
  if (!w) return;
  try {
    const url = new URL(w.location.href);
    const fromUrl: Attribution = {};
    CLICK_PARAMS.forEach((param) => {
      const value = url.searchParams.get(param);
      if (value) fromUrl[param] = value.slice(0, 200);
    });
    const isAdClick = Object.keys(fromUrl).length > 0;
    if (!isAdClick && readAttribution()) return;

    let referrer = "";
    try {
      referrer = document.referrer ? new URL(document.referrer).hostname : "";
    } catch {
      referrer = "";
    }
    if (referrer === url.hostname) referrer = "";

    const data: Attribution = { ...fromUrl, landing_page: url.pathname, referrer };
    localStorage.setItem(ATTRIBUTION_KEY, JSON.stringify({ at: Date.now(), data }));
  } catch {
    // Storage blocked (private mode): attribution is best-effort.
  }
}

/** Human-readable lines for the lead email. */
export function attributionLines(): string[] {
  const data = readAttribution();
  if (!data) return ["Source: direct / unknown"];
  const source = [data.utm_source, data.utm_medium].filter(Boolean).join(" / ");
  const clickId = data.gclid
    ? "Google Ads click"
    : data.gbraid || data.wbraid
      ? "Google Ads click (app/iOS)"
      : data.fbclid
        ? "Facebook / Instagram click"
        : "";
  return [
    `Source: ${source || clickId || (data.referrer ? `referral from ${data.referrer}` : "direct / organic")}`,
    data.utm_campaign ? `Campaign: ${data.utm_campaign}` : "",
    data.utm_content ? `Ad: ${data.utm_content}` : "",
    data.utm_term ? `Keyword: ${data.utm_term}` : "",
    clickId && source ? `Click: ${clickId}` : "",
    `Landing page: ${data.landing_page || "-"}`,
  ].filter(Boolean);
}

/* ---------------- Events ---------------- */

export type ContactChannel = "whatsapp" | "phone";

/** A tap on any WhatsApp or phone link. */
export function trackContactClick(channel: ContactChannel, placement: string) {
  const w = win();
  gtag("event", channel === "whatsapp" ? "whatsapp_click" : "phone_click", {
    placement,
    page_path: w?.location.pathname,
  });
  googleAdsConversion(GOOGLE_ADS_CONTACT_LABEL);
  fbq("track", "Contact", { content_name: channel, content_category: placement });
}

let demoLeadTracked = false;

/**
 * A completed demo request. GA4 already counts the demo lead from the
 * /thank-you page view, so this only reports to the ad platforms.
 */
export function trackDemoLead() {
  if (demoLeadTracked) return;
  demoLeadTracked = true;
  googleAdsConversion(GOOGLE_ADS_LEAD_LABEL);
  fbq("track", "Lead");
}

/** Meta counts page views itself on full loads; client-side navigations need this. */
export function trackMetaPageView() {
  fbq("track", "PageView");
}
