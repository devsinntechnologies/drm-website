"use client";

import { useId, useState, type ReactNode, type KeyboardEvent } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";
import SectionShell from "@/components/common/SectionShell";
import SectionHeader from "@/components/common/SectionHeader";
import SnookerScreenshot from "./SnookerScreenshot";
import { SNOOKER_GUIDE, type SnookerScreenId } from "@/lib/snooker-media";
import styles from "./snooker.module.css";

function ExampleTabs({ label, items }: { label: string; items: { label: string; hint?: string; content: ReactNode }[] }) {
  const id = useId();
  const [selected, setSelected] = useState(0);
  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = event.key === "ArrowRight" ? (index + 1) % items.length
      : event.key === "ArrowLeft" ? (index + items.length - 1) % items.length
        : event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 : null;
    if (next === null) return;
    event.preventDefault();
    setSelected(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  }
  return <div data-no-tilt>
    <div role="tablist" aria-label={label} className={styles.tabs}>
      {items.map((item, i) => <button key={item.label} type="button" role="tab" id={`${id}-tab-${i}`}
        aria-controls={`${id}-panel-${i}`} aria-selected={selected === i} tabIndex={selected === i ? 0 : -1}
        onClick={() => setSelected(i)} onKeyDown={event => onKeyDown(event, i)} className={styles.tab}>
        {item.label}{item.hint && <small>{item.hint}</small>}
      </button>)}
    </div>
    {items.map((item, i) => <div key={item.label} id={`${id}-panel-${i}`} role="tabpanel"
      aria-labelledby={`${id}-tab-${i}`} hidden={selected !== i} tabIndex={0} className={styles.panel}>{item.content}</div>)}
  </div>;
}

export function SnookerHero() {
  return <section data-no-tilt className={styles.hero}>
    <div className="w-full max-w-7xl mx-auto px-6 lg:px-12">
      <div className={styles.heroGrid}>
        <div>
          <span className="section-label">DigiNizam for Snooker Clubs</span>
          <h1>Snooker club software for table timing and billing</h1>
          <p className={styles.heroText}>Choose a table, follow the game timer and issue the receipt when play ends. Manage table time, billing and udhar from one counter.</p>
          <div className={styles.actions}>
            <Button href="/demo" size="lg">Book a Snooker Demo</Button>
            <a href="#game-walkthrough" className="text-primary font-semibold text-sm underline underline-offset-4">See how a game works</a>
          </div>
          <p className={styles.tags}><span>Table sessions</span><span>Cash &amp; udhar</span><span>Printed bills</span></p>
        </div>
        <SnookerScreenshot screen="session" eager />
      </div>
    </div>
  </section>;
}

const steps: { label: string; hint: string; title: string; text: string; screen?: SnookerScreenId; lesson: string; note?: string }[] = [
  { label: "1. Choose", hint: "Table & game type", title: "Choose a table and game type", text: "In Counter / POS, select an available table. Check Game type and Duration in Order Summary. Here, Table 2 is set to Single for 15 minutes at Rs 100.", screen: "selection", lesson: "start-session" },
  { label: "2. Play", hint: "Start & follow time", title: "Start the session and follow the timer", text: "Once the session is running, follow the countdown on the tableâ€™s order. Keep the table number, booked duration and amount in view. This is the same Table 2 shown in the previous step.", screen: "timer", lesson: "check-timer" },
  { label: "3. Settle", hint: "Choose payment", title: "Finish the session and choose a payment method", text: "Select Complete on the running table. In Complete order, choose a payment method and select Complete to save the invoice.", screen: "settlement", lesson: "finish-game" },
  { label: "4. Receipt", hint: "Invoice preview", title: "Check the generated invoice", text: "The Complete Order screen shows the generated invoice after payment. Review the bill before finishing; use Invoices later to preview or print it again.", screen: "receipt", lesson: "reprint-bill" },
];

export function GameWalkthrough() {
  return <div id="game-walkthrough" className="scroll-mt-24">
    <SectionShell>
      <SectionHeader label="At the counter" title="From the first shot to the final bill" description="Follow a game at your own pace. Choose a step to see what the cashier does." />
      <ExampleTabs label="Game walkthrough" items={steps.map(step => ({ label: step.label, hint: step.hint, content: <>
        <div className={styles.panelIntro}>
          <div><h3>{step.title}</h3><p>{step.text}</p></div>
          <Link href={`${SNOOKER_GUIDE}#${step.lesson}`} className="text-primary font-semibold text-sm shrink-0 underline underline-offset-4">Cashier instructions</Link>
        </div>
        {step.screen ? <SnookerScreenshot screen={step.screen} /> : <div className={styles.textStep}>
          <p className="font-semibold text-foreground">{step.label === "3. Settle" ? "Check the table. Confirm the bill. Record the payment." : "Give the player a bill. Keep a copy ready to reprint."}</p>
          <p className={styles.note}>{step.note}</p>
          <Button href="/demo" variant="secondary">See this in a demo</Button>
        </div>}
      </> }))} />
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-primary/5 border border-primary/20 p-5">
        <div><h3 className="font-semibold">Training someone on the counter?</h3><p className="text-muted mt-1">Keep the Snooker Quick Start Guide ready for their first shift.</p></div>
        <Button href={SNOOKER_GUIDE} variant="secondary">Open the Quick Start Guide</Button>
      </div>
    </SectionShell>
  </div>;
}

const counterExamples: { label: string; title: string; points: string[]; screen: SnookerScreenId; lesson?: string }[] = [
  { label: "Snooker tables", title: "Manage tables from Products", points: ["Open Products → Snooker.", "Review each table card and its Edit action."], screen: "snookerTables" },
  { label: "Tuck shop", title: "Keep canteen products in the same system", points: ["Open Products → tuck shop.", "Browse the club's canteen catalogue and prices."], screen: "tuckShop" },
  { label: "Counter / POS", title: "Take a canteen order", points: ["Select tuck shop product cards.", "Adjust quantities or a discount.", "Check the total and choose Place Order."], screen: "counterOrder", lesson: "place-canteen-order" },
  { label: "Items on a live game", title: "Add canteen items to the table's order", points: ["Table 2 is running with 14:17 remaining.", "Its order shows a cup cake and local sigrat with the table charge.", "Edit is available on the active order."], screen: "sessionAddons", lesson: "add-items-to-live-game" },
];

export function ClubCounterExamples() {
  return <SectionShell tone="background">
    <SectionHeader label="One club counter" title="Snooker tables and canteen sales together" description="Use the Products screen for table setup and tuck shop items. Counter / POS handles canteen orders, while an active table order can show the game and extra items together." />
    <ExampleTabs label="Table and canteen examples" items={counterExamples.map(item => ({ label: item.label, content: <>
      <div className={styles.panelIntro}>
        <div><h3>{item.title}</h3><ul className={styles.walkthroughBullets}>{item.points.map(point => <li key={point}>{point}</li>)}</ul></div>
        {item.lesson && <Link href={`${SNOOKER_GUIDE}#${item.lesson}`} className="text-primary font-semibold text-sm shrink-0 underline underline-offset-4">Cashier instructions</Link>}
      </div>
      <SnookerScreenshot screen={item.screen} />
    </> }))} />
  </SectionShell>;
}

const ownerExamples: { label: string; title: string; text: string; screen: SnookerScreenId; lesson: string }[] = [
  { label: "Invoices", title: "Find a bill. Check it. Print it again.", text: "Choose Daily, Weekly or Monthly, find the invoice and use the eye icon under Preview. With the printer connected, select Print on that same row. The screenshot shows Weekly selected for the last 7 days.", screen: "invoices", lesson: "reprint-bill" },
  { label: "Udhar", title: "How much is still to collect?", text: "Open Credit / Udhar to see Total outstanding, Outstanding accounts and Settled accounts. Use Refresh balances to check the latest summary. Keep customer-level records inside your club account.", screen: "udhar", lesson: "check-udhar" },
  { label: "Expenses", title: "Record a cost where the owner can review it", text: "The cashier opens Expenses and selects Add expense. The owner reviews the recorded amount, category, payment method and date in the same expense list.", screen: "expenses", lesson: "record-expense" },
  { label: "Reports", title: "Choose a period. See sales. Download the report.", text: "Use Today, 7 days, This month or Custom, then check From and To before selecting Download PDF. This capture shows This month for 1â€“23 November 2026; it is an example, not todayâ€™s live report.", screen: "reports", lesson: "review-sales" },
];

export function OwnerExamples() {
  return <SectionShell tone="background">
    <SectionHeader label="For the club owner" title="At the end of the shift" description="Start with Todayâ€™s Sales and Active Orders. Then look into the bills, balances and costs behind your day." />
    <div className="max-w-4xl mx-auto mb-10"><SnookerScreenshot screen="dashboard" /></div>
    <ExampleTabs label="Owner examples" items={ownerExamples.map(item => ({ label: item.label, content: <>
      <div className={styles.panelIntro}>
        <div><h3>{item.title}</h3><p>{item.text}</p></div>
        <Link href={`${SNOOKER_GUIDE}#${item.lesson}`} className="text-primary font-semibold text-sm shrink-0 underline underline-offset-4">Step-by-step guide</Link>
      </div>
      <SnookerScreenshot screen={item.screen} />
    </> }))} />
    <div className="mt-12 grid md:grid-cols-2 gap-6" data-no-tilt>
      <details className="rounded-2xl border border-surface-border bg-surface p-5">
        <summary className="cursor-pointer font-semibold text-lg py-2">Staff permissions</summary>
        <p className="text-muted leading-relaxed my-4">See the Store manager and Cashier role counts in Staff &amp; Access. Review the permissions available for each role during setup.</p>
        <SnookerScreenshot screen="staff" />
        <Link href={`${SNOOKER_GUIDE}#staff-access`} className="inline-block mt-4 text-primary font-semibold underline">Staff access lesson</Link>
      </details>
      <details className="rounded-2xl border border-surface-border bg-surface p-5">
        <summary className="cursor-pointer font-semibold text-lg py-2">Optional facility: parking slips</summary>
        <p className="text-muted leading-relaxed my-4">If your club uses parking, print blank, free slips for staff to fill in by hand. Set Quantity and select Print Tickets.</p>
        <SnookerScreenshot screen="parking" />
        <Link href={`${SNOOKER_GUIDE}#parking-slips`} className="inline-block mt-4 text-primary font-semibold underline">Parking slips lesson</Link>
      </details>
    </div>
  </SectionShell>;
}
