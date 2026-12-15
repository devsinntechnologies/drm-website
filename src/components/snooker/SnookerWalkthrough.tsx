"use client";

import { useEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";
import Button from "@/components/ui/Button";
import { demoHref, whatsappUrl } from "@/lib/contact";
import { PRICE_SHORT } from "@/lib/pricing";
import SectionShell from "@/components/common/SectionShell";
import SectionHeader from "@/components/common/SectionHeader";
import SnookerScreenshot from "./SnookerScreenshot";
import { SNOOKER_GUIDE, type SnookerScreenId } from "@/lib/snooker-media";
import styles from "./snooker.module.css";

type Feature = {
  id: string;
  title: string;
  description: string;
  screens: SnookerScreenId[];
  guideLessons?: string[];
  reverse?: boolean;
  large?: boolean;
};

function ImageRevealObserver({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const imageWrappers = Array.from(root.querySelectorAll<HTMLElement>("[data-image-reveal]"));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const wrapper = entry.target as HTMLElement;
        if (!entry.isIntersecting) {
          wrapper.setAttribute("data-image-reveal-state", "offscreen");
          return;
        }
        if (entry.intersectionRatio < 0.15 || wrapper.dataset.imageRevealState === "visible" || wrapper.dataset.imageRevealState === "entering") return;

        const viewportTop = entry.rootBounds?.top ?? 0;
        wrapper.setAttribute("data-image-reveal-direction", entry.boundingClientRect.top < viewportTop ? "top" : "bottom");
        wrapper.setAttribute("data-image-reveal-state", "entering");
        requestAnimationFrame(() => {
          if (wrapper.dataset.imageRevealState === "entering") {
            wrapper.setAttribute("data-image-reveal-state", "visible");
          }
        });
      });
    }, { threshold: [0, 0.15] });

    imageWrappers.forEach((wrapper) => observer.observe(wrapper));
    root.setAttribute("data-image-reveal-ready", "true");

    return () => observer.disconnect();
  }, []);

  return <div ref={rootRef} className={styles.imageRevealScope}>{children}</div>;
}

function FeatureSection({ feature, showGuides = true }: { feature: Feature; showGuides?: boolean }) {
  return (
    <article
      id={feature.id}
      aria-labelledby={`${feature.id}-title`}
      className={`${styles.feature} ${feature.reverse ? styles.featureReverse : ""} ${feature.large ? styles.featureLarge : ""}`}
    >
      <div className={styles.featureCopy}>
        <span className="section-label">{feature.screens.length > 1 ? "Club workflow" : "Club feature"}</span>
        <h3 id={`${feature.id}-title`}>{feature.title}</h3>
        <p>{feature.description}</p>
        {showGuides && feature.guideLessons && (
          <div className={styles.featureGuideLinks}>
            {feature.guideLessons.map((lesson, index) => (
              <Link key={lesson} href={`${SNOOKER_GUIDE}#${lesson}`}>
                {feature.guideLessons!.length > 1 ? `Guide step ${index + 1}` : "Step-by-step guide"}
              </Link>
            ))}
          </div>
        )}
      </div>
      <div className={styles.featureMedia}>
        {feature.screens.map((screen) => (
          <SnookerScreenshot key={screen} screen={screen} responsive size={feature.large ? "large" : "standard"} />
        ))}
      </div>
    </article>
  );
}

const counterFeatures: Feature[] = [
  {
    id: "table-session",
    title: "Choose a table and follow its live timer",
    description: "A cashier selects an available table, then checks the running time and charge while players are on the table.",
    screens: ["selection", "timer"],
    guideLessons: ["start-session", "check-timer"],
    large: true,
  },
  {
    id: "settle-and-receipt",
    title: "Take payment and issue the receipt",
    description: "Choose how the player pays, complete the session, and review the generated invoice.",
    screens: ["settlement", "receipt"],
    guideLessons: ["finish-game", "reprint-bill"],
    reverse: true,
  },
  {
    id: "find-invoices",
    title: "Find and reprint a bill",
    description: "The cashier can filter invoices by period, preview a bill, and print another copy.",
    screens: ["invoices"],
    guideLessons: ["reprint-bill"],
  },
];

const ownerFeatures: Feature[] = [
  {
    id: "owner-dashboard",
    title: "See the shift at a glance",
    description: "The owner can review today’s sales and active orders in one dashboard.",
    screens: ["dashboard"],
    reverse: true,
  },
  {
    id: "udhar",
    title: "Keep track of udhar balances",
    description: "Review outstanding customer balances and settled accounts in one club summary.",
    screens: ["udhar"],
    guideLessons: ["check-udhar"],
  },
  {
    id: "expenses",
    title: "Record club expenses",
    description: "Record a cost so the owner can review its category, amount, and payment details.",
    screens: ["expenses"],
    guideLessons: ["record-expense"],
    reverse: true,
  },
  {
    id: "reports",
    title: "Review sales and export a report",
    description: "Choose a date range to review sales and download a PDF for that period.",
    screens: ["reports"],
    guideLessons: ["review-sales"],
  },
];

const clubFeatures: Feature[] = [
  {
    id: "table-catalog",
    title: "Manage the club’s tables",
    description: "Keep club tables in the product list and open each one’s settings from its card.",
    screens: ["snookerTables"],
    reverse: true,
  },
  {
    id: "tuck-shop",
    title: "Keep tuck shop products in one catalogue",
    description: "List snacks and drinks beside table sessions so staff can find club products in one place.",
    screens: ["tuckShop"],
  },
  {
    id: "canteen-orders",
    title: "Take a canteen order",
    description: "Cashiers can add products, adjust quantities, and check the total before placing an order.",
    screens: ["counterOrder"],
    guideLessons: ["place-canteen-order"],
    reverse: true,
  },
  {
    id: "live-game-extras",
    title: "Add canteen items to a live game",
    description: "Add purchases to an active table order so the player gets one bill for the session and extras.",
    screens: ["sessionAddons"],
    guideLessons: ["add-items-to-live-game"],
  },
];

const laterFeatures: Feature[] = [
  {
    id: "staff-access",
    title: "Review staff roles and access",
    description: "Owners can review staff roles and account access in one screen.",
    screens: ["staff"],
    guideLessons: ["staff-access"],
    reverse: true,
  },
  {
    id: "parking-slips",
    title: "Print optional parking slips",
    description: "If the club offers parking, staff can print free slips and fill them in by hand.",
    screens: ["parking"],
    guideLessons: ["parking-slips"],
  },
];

export function SnookerHero({
  label = "DigiNizam for Snooker Clubs",
  title = "Snooker club software for table timing and billing",
  text = "Choose a table, follow the game timer and issue the receipt when play ends. Manage table time, billing and udhar from one counter.",
  tagline,
}: {
  label?: string;
  title?: string;
  text?: string;
  /** Optional short line under the title, e.g. the Roman Urdu ad headline. */
  tagline?: string;
} = {}) {
  return <section data-no-tilt className={styles.hero}>
    <div className="w-full max-w-7xl mx-auto px-6 lg:px-12">
      <div className={styles.heroGrid}>
        <div>
          <span className="section-label">{label}</span>
          <h1>{title}</h1>
          {tagline ? <p className="mt-3 text-lg font-semibold text-primary">{tagline}</p> : null}
          <p className={styles.heroText}>{text}</p>
          <div className={styles.actions}>
            <Button href={demoHref("snooker")} size="lg" className="w-full sm:w-auto">Book a Snooker Demo</Button>
            <Button href={whatsappUrl("snooker")} variant="secondary" size="lg" className="w-full sm:w-auto" data-track="hero">
              <FaWhatsapp className="w-4 h-4 text-[#25D366]" />
              WhatsApp us
            </Button>
            <a href="#game-walkthrough" className="text-primary font-semibold text-sm underline underline-offset-4">See how a game works</a>
          </div>
          <p className="mb-3 text-sm text-foreground">
            <a href="#pricing" className="font-semibold hover:underline">Single branch: {PRICE_SHORT}</a>
            <span className="text-muted"> · software only, support included</span>
          </p>
          <p className={styles.tags}><span>Table sessions</span><span>Cash &amp; udhar</span><span>Printed bills</span></p>
        </div>
        <SnookerScreenshot screen="session" eager floating size="large" />
      </div>
    </div>
  </section>;
}

export function GameWalkthrough({ showGuides = true }: { showGuides?: boolean } = {}) {
  return <div id="game-walkthrough" className="scroll-mt-24">
    <ImageRevealObserver>
      <SectionShell>
        <div className={styles.featureContainer}>
          <SectionHeader label="At the counter" title="From the first shot to the final bill" description="Follow the game from table selection through payment and receipt." />
          <div className={styles.featureList}>
            {counterFeatures.map((feature) => <FeatureSection key={feature.id} feature={feature} showGuides={showGuides} />)}
          </div>
          {showGuides ? (
            <div className={styles.guideCallout}>
              <div><h3>Training someone on the counter?</h3><p>Keep the Snooker Quick Start Guide ready for their first shift.</p></div>
              <Button href={SNOOKER_GUIDE} variant="secondary">Open the Quick Start Guide</Button>
            </div>
          ) : null}
        </div>
      </SectionShell>

      <SectionShell tone="background">
        <div className={styles.featureContainer}>
          <SectionHeader label="For the club owner" title="Review the day’s activity" description="Check the dashboard, balances, costs, and sales reports after the shift." />
          <div className={styles.featureList}>
            {ownerFeatures.map((feature) => <FeatureSection key={feature.id} feature={feature} showGuides={showGuides} />)}
          </div>
        </div>
      </SectionShell>

      <SectionShell>
        <div className={styles.featureContainer}>
          <SectionHeader label="One club counter" title="Tables and canteen sales together" description="Use the product catalogue and Counter / POS for table setup, tuck shop items, and active game extras." />
          <div className={styles.featureList}>
            {clubFeatures.map((feature) => <FeatureSection key={feature.id} feature={feature} showGuides={showGuides} />)}
          </div>
        </div>
      </SectionShell>

      <SectionShell tone="background">
        <div className={styles.featureContainer}>
          <SectionHeader label="More club tools" title="Staff access and parking" description="Review staff roles and print optional parking slips further down the workflow." />
          <div className={styles.featureList}>
            {laterFeatures.map((feature) => <FeatureSection key={feature.id} feature={feature} showGuides={showGuides} />)}
          </div>
        </div>
      </SectionShell>
    </ImageRevealObserver>
  </div>;
}

