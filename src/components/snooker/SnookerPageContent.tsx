"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { SnookerHero, GameWalkthrough } from "./SnookerWalkthrough";
import SnookerPricingSection from "./SnookerPricingSection";
import SectionShell from "@/components/common/SectionShell";
import SectionHeader from "@/components/common/SectionHeader";
import SiteCTA from "@/components/common/SiteCTA";
import SectionCopy from "@/components/common/SectionCopy";
import IndustryContextLinks from "@/components/common/IndustryContextLinks";
import SeoFaq from "@/components/seo/SeoFaq";
import JsonLd from "@/components/seo/JsonLd";
import { faqJsonLd, type FaqItem } from "@/lib/seo";
import {
  FiMonitor,
  FiGrid,
  FiClock,
  FiUsers,
  FiCreditCard,
  FiPercent,
  FiFileText,
  FiShield,
  FiBell,
  FiMapPin,
  FiSettings,
  FiAward,
} from "react-icons/fi";

const linkClass = "text-primary font-semibold hover:underline";

const CORE_MODULES = [
  { n: 1, title: "Dashboard", desc: "Real-time overview of tables, active sessions, sales, expenses, profit, cash, credit, staff activity, and key KPIs.", icon: <FiMonitor /> },
  { n: 2, title: "Table Management", desc: "Manage snooker/pool tables, table type, availability, staff-recorded reservations and bookings, maintenance, live status, and table-specific pricing.", icon: <FiGrid /> },
  { n: 3, title: "Single Game Billing", desc: "Flat-rate billing for a standard Single Game, with configurable pricing.", icon: <FiCreditCard /> },
  { n: 4, title: "Double Game Billing", desc: "Separate configurable flat-rate billing for Double Game sessions.", icon: <FiCreditCard /> },
  { n: 5, title: "Century Timer", desc: "Time-based billing with Start, Pause, Resume, Stop, per-minute pricing, minimum duration, and rounding rules.", icon: <FiClock /> },
  { n: 6, title: "Session Management", desc: "Complete table session from start to finish, payment, closure, customer linking, and session history.", icon: <FiMonitor /> },
  { n: 7, title: "Customer Management", desc: "Lightweight CRM with contact details, visit history, spending, notes, and credit balance.", icon: <FiUsers /> },
  { n: 8, title: "Credit / Udhar Management", desc: "Udhar sales, limits, recoveries, partial payments, write-offs, outstanding balances, and statements.", icon: <FiCreditCard /> },
  { n: 9, title: "Discount Management", desc: "Fixed or percentage discounts with mandatory reasons, approval limits, and complete discount history.", icon: <FiPercent /> },
  { n: 10, title: "Expense Management", desc: "Rent, salaries, electricity, repairs, cleaning, and other club expenses with categories and approval.", icon: <FiFileText /> },
  { n: 11, title: "Daily Opening", desc: "Start the business day with opening cash, cashier, opening time, and business date.", icon: <FiClock /> },
  { n: 12, title: "Daily Closing", desc: "End-of-day cash reconciliation: expected vs actual cash, variance, and manager approval.", icon: <FiFileText /> },
  { n: 13, title: "Reports & Analytics", desc: "Sales, profit, expenses, credit, discounts, cash flow, customers, tables, staff, branches, and audit reports.", icon: <FiFileText /> },
  { n: 14, title: "Staff Management", desc: "Employee profiles, roles, branch assignments, joining dates, contact information, and employment status.", icon: <FiUsers /> },
  { n: 15, title: "User Roles", desc: "Owner, Manager, Cashier, Accountant, Viewer, and Super Admin assigned to system users.", icon: <FiShield /> },
  { n: 16, title: "Permissions / RBAC", desc: "View, Create, Edit, Delete, and Approve permissions module-by-module and role-by-role.", icon: <FiShield /> },
  { n: 17, title: "Settings & Configuration", desc: "Review game rates, club details and the configuration controls available in your setup. Confirm backup arrangements separately before rollout.", icon: <FiSettings /> },
  { n: 18, title: "Audit Logs", desc: "Review the history and records available for changes and session activity. Confirm retention, access and audit requirements for the selected setup.", icon: <FiFileText /> },
  { n: 19, title: "Notifications", desc: "Alerts for overdue credit, cash discrepancies, large discounts, maintenance issues, and pending closings.", icon: <FiBell /> },
  { n: 20, title: "Branch Management", desc: "Multiple club locations with separate tables, employees, pricing, hours, settings, and consolidated reporting.", icon: <FiMapPin /> },
  { n: 21, title: "SaaS Administration", desc: "Platform Super Admin for onboarding clubs, tenant status, support access, usage, and platform configuration.", icon: <FiSettings /> },
];

const FUTURE_MODULES: { n: number; title: string; desc: string; badge?: string }[] = [
  { n: 22, title: "Club subscription administration", desc: "Planned administration functionality. The current commercial process remains a demo, requirements discussion and agreed pricing. Online payment integration is unavailable." },
  { n: 23, title: "Tournament Management", desc: "Create tournaments/leagues, register players, generate brackets, schedule tables, record scores, standings, and prize pools." },
  { n: 24, title: "Membership System", desc: "Paid membership tiers with special pricing, validity periods, member benefits, QR membership cards, and renewals." },
  { n: 25, title: "Loyalty Programme", desc: "Customer reward points, redemption rules, loyalty levels, expiry policies, and loyalty reporting." },
  { n: 26, title: "Online customer self-booking", badge: "Custom option", desc: "Not currently available. Club staff manage table reservations and bookings in Table Management. If your club needs customers to book online, DigiNizam can build it as a custom feature for an additional charge. Online payment integration is unavailable." },
];

const snookerFaqs: FaqItem[] = [
  {
    q: "What software do snooker clubs use?",
    a: "Snooker clubs usually need club software built around table sessions rather than a generic retail POS. DigiNizam's snooker club software covers live table status, flat-rate Single Game and Double Game billing, a timed Century session with start, pause, resume and stop, receipts, customer credit (udhar), expenses, daily opening and closing, and staff-managed table reservations. Tournaments, memberships and loyalty are planned, not current features. Online customer self-booking is not available but can be built as a paid custom feature.",
  },
  {
    q: "How can a snooker club track daily sales and expenses?",
    a: "Record every table session and sale in the system, log expenses such as rent, salaries and electricity by category, and reconcile expected against actual cash when closing the day. DigiNizam includes expense management, daily opening and closing with cash variance and manager approval, and reports for sales, profit, expenses and credit.",
  },
  {
    q: "How does snooker club software calculate table-session charges?",
    a: "A snooker club can bill a game at a configured fixed rate or calculate a timed session from its duration and rate. DigiNizam shows Single Game, Double Game and timed Century workflows. Review the table rates, pause behaviour, minimum duration and rounding supported by your club setup.",
  },
  {
    q: "Which DigiNizam snooker modules are available now and which are planned?",
    a: "The core workflow shown here covers table selection, game type, session, bill and receipt. Review the available management functions in the demo. Subscription administration, tournaments, memberships and loyalty are roadmap items, not currently offered as delivered features. Table reservations are managed by club staff; online customer self-booking is not available but can be developed as a custom feature for an additional charge.",
  },
];

const FLOW = [
  "Table Selection",
  "Game Type",
  "Start Session",
  "Timer / Game",
  "Finish Session",
  "Discount",
  "Cash / Udhar",
  "Receipt",
  "Table Available",
];

export default function SnookerPageContent() {
  return (
    <div className="min-h-screen bg-background">
      <SnookerHero />
      <SnookerPricingSection />
      <GameWalkthrough />

      <JsonLd data={faqJsonLd(snookerFaqs)} />
      <SectionCopy label="Overview" title="What Is Snooker Club Management Software?">
        <p>
          Snooker club software connects table selection, game sessions and billing.
          DigiNizam&rsquo;s club workflow moves from choosing a table and game type to ending the
          session, recording payment and issuing a receipt. Review game rates and timing rules in
          the live demo.
        </p>
      </SectionCopy>

      <SectionShell glow>
        <SectionHeader
          align="center"
          label="Daily operational flow"
          title="From table selection to receipt"
          description="The core POS path clubs run all day. Pricing is configurable per branch and, for Century tables, per table."
        />
        <ol className="flex flex-wrap justify-center gap-2">
          {FLOW.map((step, index) => (
            <li
              key={step}
              className="rounded-full border border-surface-border bg-surface px-3 py-1.5 text-xs font-semibold text-foreground"
            >
              {index + 1}. {step}
            </li>
          ))}
        </ol>
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { title: "Single Game", desc: "Fixed price. Configurable per branch." },
            { title: "Double Game", desc: "Separate flat rate for doubles." },
            { title: "Century", desc: "Per-minute timer with pause, minimum duration, and rounding." },
          ].map((item) => (
            <article key={item.title} className="rounded-2xl border border-surface-border bg-surface p-5">
              <h3 className="font-semibold text-foreground">{item.title}</h3>
              <p className="mt-1 text-sm text-muted">{item.desc}</p>
            </article>
          ))}
        </div>
      </SectionShell>

      <SectionShell tone="background">
        <details data-no-tilt>
          <summary className="cursor-pointer text-xl font-semibold text-foreground mb-6">Explore all club billing and management modules</summary>
        <SectionHeader
          align="center"
          label="Club workflows"
          title="Club Billing and Management Workflows"
          description="The session workflow connects table selection, game type, billing and receipt. Review the management screens and permissions available in your selected club setup during the demo."
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {CORE_MODULES.map((module, index) => (
            <motion.article
              key={module.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.02 }}
              className="rounded-2xl border border-surface-border bg-surface p-5"
            >
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                {module.icon}
              </div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-muted">Module {module.n}</p>
              <h3 className="mt-1 font-semibold text-foreground">{module.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{module.desc}</p>
            </motion.article>
          ))}
        </div>
        </details>
      </SectionShell>

      <SectionShell>
        <SectionHeader
          align="center"
          label="Roadmap"
          title="Planned Modules and Custom Options"
          description="These modules are not available to enable now. Planned items have no confirmed release date or scope; custom options can be developed on request for an additional charge."
        />
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {FUTURE_MODULES.map((module) => (
            <article key={module.title} className="rounded-2xl border border-surface-border bg-surface p-5">
              <div className="mb-2 flex items-center gap-2 text-primary">
                <FiAward />
                <p className="text-[11px] font-bold uppercase tracking-wider">{module.badge ?? "Planned"}</p>
              </div>
              <h3 className="font-semibold text-foreground">{module.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{module.desc}</p>
            </article>
          ))}
        </div>
      </SectionShell>

      <SectionCopy label="Your setup" title="Discuss Your Club Setup" reverse>
        <p>
          Snooker clubs and pool halls can review table-session billing and receipts
          with DigiNizam. Confirm game types, timing rules and the club configuration before
          rollout.
        </p>
        <p>
          New to club software? Read{" "}
          <Link href="/blog/what-is-snooker-club-management-software" className={linkClass}>
            what snooker club management software is
          </Link>
          , how to{" "}
          <Link href="/blog/snooker-table-session-management" className={linkClass}>
            manage table sessions, timing and bookings
          </Link>{" "}
          and how clubs{" "}
          <Link href="/blog/snooker-club-sales-expense-tracking" className={linkClass}>
            track sales, revenue and expenses
          </Link>
          .
        </p>
        <IndustryContextLinks featuresLabel="DigiNizam platform features" />
      </SectionCopy>

      <SeoFaq
        label="Snooker club software"
        title="Snooker club software questions"
        description="Direct answers for common snooker club billing questions."
        items={snookerFaqs}
      />

      <SiteCTA
        title="Review DigiNizam for Your Snooker Club"
        description="Book a demo to review table selection, session billing and receipts for your club. Pricing is discussed after the demo, once requirements are understood."
        primaryCtaLabel="Book a Snooker Demo"
      />
    </div>
  );
}
