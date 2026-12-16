"use client";

import React, { useEffect, useState } from "react";
import { FiCheckCircle } from "react-icons/fi";
import Button from "@/components/ui/Button";
import { Input, Textarea, Label, FieldError } from "@/components/ui/Field";
import { submitLeadDetails } from "@/lib/leads";
import {
  cleanLeadAnswers,
  forgetPendingLead,
  leadQuestions,
  readPendingLead,
  type LeadAnswers,
  type LeadQuestion,
  type PendingLead,
} from "@/lib/lead-questions";

type Props = {
  title?: string;
  description?: string;
};

const chipBase =
  "rounded-full border px-3.5 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:shadow-[var(--focus-ring)]";
const chipOff = "border-surface-border bg-surface text-foreground hover:border-primary/50";
const chipOn = "border-primary bg-primary/10 text-primary";

/**
 * Shown on the thank-you pages right after a lead is saved: optional, tap-to-answer questions
 * about the business (src/lib/lead-questions.ts), added to the same lead in the Team Portal.
 * Renders nothing when there is no lead from this visit to add them to.
 */
export default function LeadQuestionsCard({
  title = "Help us prepare for your call",
  description = "One minute, tap what fits. Our team reads this before calling you.",
}: Props) {
  const [lead, setLead] = useState<PendingLead | null>(null);
  const [answers, setAnswers] = useState<LeadAnswers>({});
  const [state, setState] = useState<"idle" | "saving" | "saved">("idle");
  const [error, setError] = useState("");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- sessionStorage is only readable after hydration
    setLead(readPendingLead());
  }, []);

  if (!lead) return null;

  if (state === "saved") {
    return (
      <div className="surface-card p-6 text-left flex gap-4 items-start" role="status">
        <FiCheckCircle className="w-6 h-6 text-primary shrink-0 mt-0.5" />
        <div>
          <p className="font-semibold text-foreground">Thank you, that helps a lot.</p>
          <p className="text-sm text-muted mt-1">Our team will come prepared for your business.</p>
        </div>
      </div>
    );
  }

  const questions = leadQuestions(lead.type);
  const answered = questions.filter((q) => {
    const value = answers[q.key];
    return Array.isArray(value) ? value.length > 0 : Boolean(value?.trim());
  }).length;

  const pick = (question: LeadQuestion, option: string) => {
    setError("");
    setAnswers((current) => {
      const value = current[question.key];
      if (question.multi) {
        const list = Array.isArray(value) ? value : [];
        const next = list.includes(option) ? list.filter((v) => v !== option) : [...list, option];
        return { ...current, [question.key]: next };
      }
      return { ...current, [question.key]: value === option ? "" : option };
    });
  };

  const type = (question: LeadQuestion, text: string) => {
    setError("");
    setAnswers((current) => ({ ...current, [question.key]: text }));
  };

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    if (state === "saving") return;
    const cleaned = cleanLeadAnswers(lead.type, answers);
    if (!cleaned) {
      setError("Tap at least one answer, or check your email address.");
      return;
    }
    setState("saving");
    submitLeadDetails(lead, cleaned)
      .then(() => {
        forgetPendingLead();
        setState("saved");
      })
      .catch(() => {
        setState("idle");
        setError("Could not save your answers. Please try again, or tell us on WhatsApp.");
      });
  };

  return (
    <form onSubmit={save} data-no-tilt className="surface-card p-6 sm:p-8 text-left" aria-labelledby="lead-questions-title">
      <h2 id="lead-questions-title" className="type-card-title text-foreground">
        {title}
      </h2>
      <p className="type-body text-muted mt-1">{description}</p>

      <div className="mt-6 space-y-5">
        {questions.map((question) => {
          const labelId = `lq-${question.key}`;
          if (!question.options) {
            const value = typeof answers[question.key] === "string" ? (answers[question.key] as string) : "";
            return (
              <div key={question.key}>
                <Label htmlFor={labelId}>{question.label}</Label>
                {question.long ? (
                  <Textarea
                    id={labelId}
                    rows={3}
                    maxLength={1000}
                    placeholder={question.placeholder}
                    value={value}
                    onChange={(e) => type(question, e.target.value)}
                  />
                ) : (
                  <Input
                    id={labelId}
                    type={question.inputType || "text"}
                    maxLength={question.inputType === "email" ? 320 : 120}
                    autoComplete={question.inputType === "email" ? "email" : "off"}
                    placeholder={question.placeholder}
                    value={value}
                    onChange={(e) => type(question, e.target.value)}
                  />
                )}
              </div>
            );
          }
          const value = answers[question.key];
          return (
            <div key={question.key} role="group" aria-labelledby={labelId}>
              <p id={labelId} className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                {question.label}
                {question.multi ? <span className="normal-case tracking-normal font-normal"> (pick all that apply)</span> : null}
              </p>
              <div className="flex flex-wrap gap-2">
                {question.options.map((option) => {
                  const on = Array.isArray(value) ? value.includes(option) : value === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={on}
                      onClick={() => pick(question, option)}
                      className={`${chipBase} ${on ? chipOn : chipOff}`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}

        {error ? <FieldError>{error}</FieldError> : null}

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
          <Button type="submit" variant="primary" size="lg" disabled={state === "saving"}>
            {state === "saving" ? "Saving..." : "Send answers"}
          </Button>
          <p className="text-xs text-muted">
            {answered} of {questions.length} answered. All optional.
          </p>
        </div>
      </div>
    </form>
  );
}
