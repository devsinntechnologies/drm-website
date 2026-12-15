import type { LeadType } from "@/lib/contact";

/**
 * DigiNizam pricing (confirmed by the owner, Dec 2026; matches SnookerPricingSection).
 * Change it here and in SnookerPricingSection: every other page reads these values.
 *  - Single Branch: Rs. 9,999 per branch per month, up to 2 users, 1–10 tables for a
 *    snooker club, no installation fee. All businesses, shown to snooker clubs and
 *    restaurants first.
 *  - Custom: priced after a demo, for anything beyond the single-branch plan
 *    (more branches or users, more than 10 snooker tables, custom features).
 */
export const FIXED_PLAN_PRICE = "Rs. 9,999";
export const FIXED_PLAN_PERIOD = "per branch / per month";
/** Price as a number, for structured data. */
export const FIXED_PLAN_PRICE_PKR = 9999;
/** One-line summary for CTAs, sticky bars and FAQs. */
export const PRICE_SUMMARY = `${FIXED_PLAN_PRICE} per branch per month, or a custom price for larger setups`;
export const PRICE_SHORT = `${FIXED_PLAN_PRICE}/month`;
/** All DigiNizam prices are software only (confirmed by the owner, Dec 2026). */
export const HARDWARE_NOTE = "Software only. Hardware is not included.";

export type Plan = {
  id: "single-branch" | "custom";
  name: string;
  price: string;
  period?: string;
  summary: string;
  features: string[];
  cta: string;
};

function tablesFeature(type: LeadType) {
  if (type === "snooker") return "1–10 snooker / pool tables";
  if (type === "restaurant") return "Multiple dining tables";
  return "Multiple tables for snooker clubs and restaurants";
}

function productsFeature(type: LeadType) {
  if (type === "snooker") return "Canteen / tuck shop products";
  if (type === "restaurant") return "Menu items and products";
  return "Products";
}

export function plansFor(type: LeadType = "other"): Plan[] {
  return [
    {
      id: "single-branch",
      name: "Single Branch",
      price: FIXED_PLAN_PRICE,
      period: FIXED_PLAN_PERIOD,
      summary:
        type === "snooker"
          ? "Everything one club needs to run its counter."
          : type === "restaurant"
            ? "Everything one restaurant needs to run orders and billing."
            : "A fixed monthly price for one branch.",
      features: [
        "1 branch",
        "Up to 2 users: owner + 1 staff member",
        tablesFeature(type),
        productsFeature(type),
        "Maintenance and support included",
        "No installation fee",
      ],
      cta: "Book free demo",
    },
    {
      id: "custom",
      name: "Custom",
      price: "Custom price",
      summary: "For more branches, more staff or features built for your business.",
      features: [
        "More than one branch",
        type === "snooker" ? "More than 10 tables per branch" : "More than 2 users",
        "Custom features and setup",
        "Price agreed after a free demo",
      ],
      cta: "Get a custom quote",
    },
  ];
}
