/** Site-wide contact constants */
export const PHONE_DISPLAY = "+92 3284602903";
export const PHONE_TEL = "+923284602903";
export const PHONE_INTERNATIONAL = "+92 3284602903";
export const PHONE_WHATSAPP = "923284602903";

/** The two businesses the ads target; everything else is "other". */
export type LeadType = "snooker" | "restaurant" | "other";

export function leadTypeFromPath(pathname: string | null | undefined): LeadType {
  const path = pathname || "";
  if (path.includes("snooker")) return "snooker";
  if (path.includes("restaurant") || path.includes("/products/cafe")) return "restaurant";
  return "other";
}

const WHATSAPP_TEXT: Record<"demo" | "quote", Record<LeadType, string>> = {
  demo: {
    snooker: "Hi DigiNizam, I run a snooker club and want a free demo.",
    restaurant: "Hi DigiNizam, I run a restaurant and want a free demo.",
    other: "Hi DigiNizam, I want a free demo",
  },
  quote: {
    snooker: "Hi DigiNizam, I run a snooker club and want a custom price.",
    restaurant: "Hi DigiNizam, I run a restaurant and want a custom price.",
    other: "Hi DigiNizam, I want a custom price.",
  },
};

/** WhatsApp chat link whose first message tells sales which business is asking, and why. */
export function whatsappUrl(type: LeadType = "other", intent: "demo" | "quote" = "demo") {
  return `https://wa.me/${PHONE_WHATSAPP}?text=${encodeURIComponent(WHATSAPP_TEXT[intent][type])}`;
}

/** Demo page link that pre-selects the business type on the form. */
export function demoHref(type: LeadType = "other") {
  return type === "other" ? "/demo" : `/demo?type=${type}`;
}
