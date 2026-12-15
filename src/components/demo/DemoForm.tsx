"use client";

import React, { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FiCheckCircle } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
import Button from "@/components/ui/Button";
import { Input, Select, Label, FieldError } from "@/components/ui/Field";
import SectionShell from "@/components/common/SectionShell";
import SectionHeader from "@/components/common/SectionHeader";
import { sendEmailForm } from "@/lib/emailjs";
import { DEMO_SUCCESS_PATH, markDemoFormSuccess } from "@/lib/form-success";
import { leadTypeFromPath, whatsappUrl, type LeadType } from "@/lib/contact";
import { attributionLines, readAttribution } from "@/lib/tracking";
import { deliverLead, submitLead } from "@/lib/leads";

const perks = [
  "Live POS & inventory walkthrough",
  "Hardware compatibility review",
  "Workflow fit for your industry",
  "Pricing discussion",
];

const BUSINESS_TYPES: { value: LeadType; label: string }[] = [
  { value: "snooker", label: "Snooker club" },
  { value: "restaurant", label: "Restaurant / café" },
  { value: "other", label: "Other business" },
];

/** The size question depends on the business: tables for clubs, branches for restaurants. */
const SIZE_QUESTION: Record<LeadType, { label: string; options: string[] }> = {
  snooker: { label: "Number of tables", options: ["1 - 4 tables", "5 - 10 tables", "11+ tables"] },
  restaurant: { label: "Number of branches", options: ["1 branch", "2 - 3 branches", "4+ branches"] },
  other: { label: "Daily sales / orders", options: ["0 - 50", "50 - 200", "200+"] },
};

function isLeadType(value: string | null): value is LeadType {
  return value === "snooker" || value === "restaurant" || value === "other";
}

/** ?type=snooker on the link wins; otherwise use the page the visitor landed on. */
function initialLeadType(): LeadType | "" {
  const fromQuery = new URLSearchParams(window.location.search).get("type");
  if (isLeadType(fromQuery)) return fromQuery;
  const landed = leadTypeFromPath(readAttribution()?.landing_page);
  return landed === "other" ? "" : landed;
}

export default function DemoForm() {
  const router = useRouter();
  const form = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [businessType, setBusinessType] = useState<LeadType | "">("");

  useEffect(() => {
    router.prefetch(DEMO_SUCCESS_PATH);
  }, [router]);

  useEffect(() => {
    const initial = initialLeadType();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads the URL once after hydration
    if (initial) setBusinessType(initial);
  }, []);

  const sizeQuestion = SIZE_QUESTION[businessType || "other"];
  const typeLabel = BUSINESS_TYPES.find((t) => t.value === businessType)?.label;

  const sendDemoRequest = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const currentForm = form.current;
    if (!currentForm || loading) return;

    const data = new FormData(currentForm);
    const business = String(data.get("user_name") || "").trim();
    const city = String(data.get("city") || "").trim();
    const email = String(data.get("user_email") || "").trim();
    const phone = String(data.get("user_phone") || "").trim();
    const size = String(data.get("volume") || "").trim();

    if (!businessType || !business || !phone) {
      setErrorMsg("Please choose your business type and enter your business name and phone / WhatsApp number.");
      return;
    }
    if (phone.replace(/\D/g, "").length < 10) {
      setErrorMsg("Please enter a full phone number, for example 0300 1234567.");
      return;
    }

    const subjectField = currentForm.elements.namedItem("subject") as HTMLInputElement | null;
    if (subjectField) subjectField.value = `Demo Request - ${typeLabel}`;

    const messageField = currentForm.elements.namedItem("message") as HTMLInputElement | null;
    if (messageField) {
      messageField.value = [
        "Requested a free DigiNizam demo walkthrough.",
        `Business type: ${typeLabel}`,
        `Business: ${business}`,
        `${sizeQuestion.label}: ${size || "not specified"}`,
        `City: ${city || "not specified"}`,
        `Phone / WhatsApp: ${phone}`,
        `Email: ${email || "not given"}`,
        "",
        ...attributionLines(),
      ].join("\n");
    }

    setLoading(true);
    setErrorMsg("");

    const portal = submitLead({
      form: "demo",
      name: business,
      business_name: business,
      business_type: typeLabel,
      size: size || undefined,
      city: city || undefined,
      phone,
      email: email || undefined,
      subject: `Demo Request - ${typeLabel}`,
      message: messageField?.value || "Requested a free DigiNizam demo walkthrough.",
    });

    deliverLead(sendEmailForm(currentForm), portal)
      .then(() => {
        markDemoFormSuccess();
        window.location.replace(DEMO_SUCCESS_PATH);
      })
      .catch(() => {
        setErrorMsg("Could not schedule your demo. Please try again or contact us.");
        setLoading(false);
      });
  };

  return (
    <SectionShell tone="background" glow>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-5 space-y-6 order-2 lg:order-1"
        >
          <SectionHeader
            label="Free walkthrough"
            title="What You Will See"
            description="Review billing, inventory, reporting and the supported workflows relevant to your business. Discuss required modules and pricing with the team."
            className="mb-0"
          />

          <ul className="space-y-3">
            {perks.map((perk) => (
              <li key={perk} className="flex items-center gap-3 text-sm text-muted">
                <FiCheckCircle className="w-5 h-5 text-primary shrink-0" />
                {perk}
              </li>
            ))}
          </ul>

          <div className="rounded-2xl border border-surface-border bg-surface p-5">
            <p className="text-sm font-semibold text-foreground">What to Prepare</p>
            <p className="mt-2 text-sm text-muted italic leading-relaxed">
              Bring your business type, number of tables or outlets and counters, current billing and stock process, and the questions you want to answer. Mention any hardware or offline requirements.
            </p>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-7 order-1 lg:order-2"
        >
          <form ref={form} onSubmit={sendDemoRequest} data-no-tilt className="surface-card p-6 sm:p-8">
            <h3 className="type-card-title text-foreground mb-1">Book your free demo</h3>
            <p className="type-body text-muted mb-6">We’ll call or WhatsApp you on the number you give to fix a time.</p>

            <div className="space-y-4">
              <input type="hidden" name="subject" value="Demo Request" readOnly />
              <input type="hidden" name="message" defaultValue="Requested a free DigiNizam demo walkthrough." />

              <div>
                <Label htmlFor="business_type">Business type</Label>
                <Select
                  id="business_type"
                  name="business_type"
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value as LeadType | "")}
                  required
                >
                  <option value="" disabled>
                    Choose your business
                  </option>
                  {BUSINESS_TYPES.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </Select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="user_name">Business name</Label>
                  <Input id="user_name" name="user_name" type="text" placeholder="Your club or restaurant name" autoComplete="organization" required />
                </div>
                <div>
                  <Label htmlFor="user_phone">Phone / WhatsApp</Label>
                  <Input id="user_phone" name="user_phone" type="tel" inputMode="tel" placeholder="0300 1234567" autoComplete="tel" required />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="volume">{sizeQuestion.label} (optional)</Label>
                  <Select key={businessType || "other"} id="volume" name="volume" defaultValue="">
                    <option value="">Select</option>
                    {sizeQuestion.options.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </Select>
                </div>
                <div>
                  <Label htmlFor="city">City</Label>
                  <Input id="city" name="city" type="text" defaultValue="Lahore" autoComplete="address-level2" />
                </div>
              </div>

              <div>
                <Label htmlFor="user_email">Email (optional)</Label>
                <Input id="user_email" name="user_email" type="email" placeholder="you@business.com" autoComplete="email" />
              </div>

              {errorMsg ? <FieldError>{errorMsg}</FieldError> : null}

              <Button type="submit" variant="primary" fullWidth size="lg" disabled={loading}>
                {loading ? "Sending..." : "Book free demo"}
              </Button>

              <a
                href={whatsappUrl(businessType || "other")}
                target="_blank"
                rel="noopener noreferrer"
                data-track="demo-form"
                className="flex items-center justify-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                <FaWhatsapp className="w-4 h-4" />
                Prefer WhatsApp? Message us instead
              </a>
            </div>
          </form>
        </motion.div>
      </div>
    </SectionShell>
  );
}
