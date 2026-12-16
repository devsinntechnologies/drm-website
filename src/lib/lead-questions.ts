import type { LeadType } from "@/lib/contact";

/**
 * The questions a visitor answers after booking a demo or sending a message, so the sales team
 * knows the business before the first call. Answers are optional and saved to the lead in the
 * Team Portal under these keys (the portal has a label for each key in
 * team-management-portal src/lib/contactSubmissions.ts: keep the two in step).
 *
 * Values are saved as the visitor saw them, so the portal can show them without a lookup.
 */

export type LeadQuestion = {
  key: string;
  label: string;
  /** Chips to pick from; leave out for a free-text answer. */
  options?: string[];
  /** Several chips can be picked. */
  multi?: boolean;
  placeholder?: string;
  /** Free text: a one-line input, or a textarea when long. */
  long?: boolean;
  inputType?: "text" | "email";
};

export type LeadAnswers = Record<string, string | string[]>;

const CURRENT_SYSTEM: LeadQuestion = {
  key: "current_system",
  label: "How do you keep track today?",
  options: ["Register / notebook", "Another software", "Excel / sheet", "Nothing yet"],
};

const ABOUT_YOU: LeadQuestion[] = [
  { key: "contact_role", label: "You are the", options: ["Owner", "Partner", "Manager", "Other"] },
  { key: "branches", label: "Branches", options: ["1", "2 - 3", "4+", "Opening soon"] },
  { key: "area", label: "Area", placeholder: "e.g. Johar Town, DHA, Gulberg" },
];

const QUESTIONS_BY_TYPE: Record<LeadType, LeadQuestion[]> = {
  snooker: [
    { key: "tables", label: "Tables per branch", options: ["1 - 4", "5 - 10", "11 - 20", "20+"] },
    {
      key: "table_kinds",
      label: "Tables you have",
      options: ["Snooker", "Pool / 8-ball", "Gaming (PS / console)"],
      multi: true,
    },
    {
      key: "billing",
      label: "How you charge",
      options: ["Single game", "Double game", "Century (per minute)", "Per hour"],
      multi: true,
    },
    { key: "canteen", label: "Canteen / tuck shop", options: ["Yes", "No"] },
    { key: "credit", label: "Regulars play on credit (udhar)", options: ["Often", "Sometimes", "No"] },
    CURRENT_SYSTEM,
    {
      key: "needs",
      label: "What should we fix first?",
      options: [
        "Table-time leakage",
        "Staff cash control",
        "Credit / udhar recovery",
        "Canteen stock",
        "Reports from home",
        "More than one branch",
      ],
      multi: true,
    },
  ],
  restaurant: [
    {
      key: "restaurant_kind",
      label: "Kind of place",
      options: ["Dine-in restaurant", "Fast food", "Café / bakery", "Takeaway & delivery only", "Cloud kitchen"],
    },
    { key: "dine_in_tables", label: "Dine-in tables", options: ["None", "1 - 10", "11 - 25", "26 - 50", "50+"] },
    {
      key: "order_channels",
      label: "Orders come from",
      options: ["Dine-in", "Takeaway", "Own riders", "Foodpanda / apps", "Phone / WhatsApp"],
      multi: true,
    },
    { key: "daily_orders", label: "Orders a day", options: ["Under 50", "50 - 150", "150 - 400", "400+"] },
    CURRENT_SYSTEM,
    {
      key: "needs",
      label: "What should we fix first?",
      options: [
        "Faster billing",
        "Kitchen tickets (KOT)",
        "Stock & recipe costing",
        "Delivery orders",
        "Staff & cash control",
        "Reports from home",
        "Regular customers & loyalty",
      ],
      multi: true,
    },
  ],
  other: [
    {
      key: "industry",
      label: "Kind of business",
      options: [
        "Retail shop",
        "Supermarket / grocery",
        "Clothing",
        "Salon",
        "Jewellery",
        "Electronics",
        "Furniture",
        "Distribution",
        "Manufacturing",
        "Other",
      ],
    },
    { key: "daily_orders", label: "Sales a day", options: ["Under 50", "50 - 200", "200+"] },
    CURRENT_SYSTEM,
    {
      key: "needs",
      label: "What should we fix first?",
      options: [
        "Faster billing",
        "Stock control",
        "Staff & cash control",
        "Customer credit",
        "Reports from home",
        "More than one branch",
      ],
      multi: true,
    },
  ],
};

const WRAP_UP: LeadQuestion[] = [
  {
    key: "hardware",
    label: "You already have",
    options: ["Computer / laptop", "Android tablet / phone", "Receipt printer", "Nothing yet"],
    multi: true,
  },
  {
    key: "start_when",
    label: "When do you want to start?",
    options: ["This week", "This month", "In 1 - 3 months", "Just exploring"],
  },
  { key: "contact_via", label: "Reach you on", options: ["WhatsApp", "Phone call"] },
  { key: "contact_time", label: "Best time", options: ["Morning", "Afternoon", "Evening", "Late night"] },
  { key: "email", label: "Email (optional)", placeholder: "you@business.com", inputType: "email" },
  { key: "notes", label: "Anything else we should know?", placeholder: "Your questions, current problems…", long: true },
];

/** The questions for a business type, in the order they are asked. */
export function leadQuestions(type: LeadType): LeadQuestion[] {
  return [...ABOUT_YOU, ...QUESTIONS_BY_TYPE[type], ...WRAP_UP];
}

const MAX_TEXT = 1000;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Keeps only answers to this business type's questions: a listed chip (or chips), or trimmed
 * text. Returns null when nothing was answered.
 */
export function cleanLeadAnswers(type: LeadType, answers: LeadAnswers): LeadAnswers | null {
  const out: LeadAnswers = {};
  for (const question of leadQuestions(type)) {
    const value = answers[question.key];
    if (question.options) {
      const picked = (Array.isArray(value) ? value : [value]).filter(
        (v): v is string => typeof v === "string" && question.options!.includes(v),
      );
      if (!picked.length) continue;
      out[question.key] = question.multi ? [...new Set(picked)] : picked[0];
    } else if (typeof value === "string") {
      const text = value.trim().slice(0, MAX_TEXT);
      if (!text) continue;
      if (question.inputType === "email" && !EMAIL.test(text)) continue;
      out[question.key] = text;
    }
  }
  return Object.keys(out).length ? out : null;
}

/** The lead just saved, kept for the thank-you page so the visitor can add answers to it. */
export type PendingLead = { id: string; token: string; type: LeadType; savedAt: number };

const PENDING_KEY = "dn_pending_lead";
const PENDING_MAX_AGE_MS = 2 * 60 * 60 * 1000;

export function rememberPendingLead(lead: Omit<PendingLead, "savedAt">) {
  try {
    sessionStorage.setItem(PENDING_KEY, JSON.stringify({ ...lead, savedAt: Date.now() }));
  } catch {
    // Storage blocked: the thank-you page then just skips the questions.
  }
}

export function readPendingLead(): PendingLead | null {
  try {
    const raw = sessionStorage.getItem(PENDING_KEY);
    if (!raw) return null;
    const lead = JSON.parse(raw) as Partial<PendingLead>;
    const fresh = typeof lead.savedAt === "number" && Date.now() - lead.savedAt < PENDING_MAX_AGE_MS;
    const knownType = lead.type === "snooker" || lead.type === "restaurant" || lead.type === "other";
    if (!fresh || !knownType || typeof lead.id !== "string" || typeof lead.token !== "string") return null;
    return lead as PendingLead;
  } catch {
    return null;
  }
}

export function forgetPendingLead() {
  try {
    sessionStorage.removeItem(PENDING_KEY);
  } catch {
    // Ignore.
  }
}
