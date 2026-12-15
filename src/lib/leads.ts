import { readAttribution } from "@/lib/tracking";
import type { LeadInput } from "@/lib/team-portal";

const REQUEST_TIMEOUT_MS = 12_000;

/**
 * Saves a lead in the Team Portal through /api/leads (src/app/api/leads/route.ts), adding the page
 * it was sent from and the stored ad attribution. Rejects when it was not saved.
 */
export async function submitLead(input: Omit<LeadInput, "page_url" | "attribution">): Promise<void> {
  const body: LeadInput = {
    ...input,
    page_url: window.location.href,
    attribution: (readAttribution() as Record<string, string> | null) || undefined,
  };
  const res = await fetch("/api/leads", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Lead not saved (${res.status})`);
}

/**
 * Sends a lead both by email (EmailJS) and to the Team Portal. It counts as sent when either one
 * succeeds, so the visitor is never told to retry while the team already has their details.
 */
export async function deliverLead(email: Promise<unknown>, portal: Promise<unknown>): Promise<void> {
  const [byEmail, byPortal] = await Promise.allSettled([email, portal]);
  if (byEmail.status === "rejected") console.error("[lead] EmailJS failed:", byEmail.reason);
  if (byPortal.status === "rejected") console.error("[lead] Team Portal failed:", byPortal.reason);
  if (byEmail.status === "rejected" && byPortal.status === "rejected") throw new Error("Lead not delivered");
}
