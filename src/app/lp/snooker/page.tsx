import type { Metadata } from "next";
import { SnookerHero, GameWalkthrough } from "@/components/snooker/SnookerWalkthrough";
import SiteCTA from "@/components/common/SiteCTA";
import StickyDemoBar from "@/components/common/StickyDemoBar";
import { demoHref, whatsappUrl } from "@/lib/contact";
import { PRICE_SHORT } from "@/lib/pricing";
import PricingCards from "@/components/pricing/PricingCards";
import { pageMetadata } from "@/lib/seo";

/**
 * Ad landing page for snooker clubs (Lahore campaigns). Not indexed and not in
 * the sitemap; the SEO page stays /products/snooker. Header and footer are
 * reduced for /lp/* in Navbar.tsx and Footer.tsx.
 */
export const metadata: Metadata = pageMetadata({
  title: "Snooker Club Software in Lahore | DigiNizam",
  description:
    "Table timing, game bills, canteen items and udhar from one counter. Book a free DigiNizam demo for your snooker club in Lahore.",
  path: "/lp/snooker",
  index: false,
});

export default function SnookerAdLandingPage() {
  return (
    <div className="min-h-screen bg-background">
      <SnookerHero
        label="Snooker club software · Lahore"
        title="Table time, bills and udhar from one counter"
        tagline="Table ka time, bill aur udhar — sab aik counter se."
        text="Choose a table, follow the game timer and issue the receipt when play ends. Add canteen items to the same bill, and review the day’s sales, expenses and udhar."
      />
      <GameWalkthrough showGuides={false} />
      <PricingCards
        type="snooker"
        tone="surface"
        title="One price for your club"
        description="A fixed monthly price for a single club. More branches or custom needs get a custom price."
      />
      <SiteCTA
        title="Book a free demo for your club"
        description={`Our Lahore-based team will call or WhatsApp you to set up the demo. ${PRICE_SHORT} for a single branch, or a custom price for more.`}
        primaryCtaLabel="Book a Snooker Demo"
        primaryHref={demoHref("snooker")}
        secondaryHref={whatsappUrl("snooker")}
        secondaryLabel="WhatsApp us"
      />
      <StickyDemoBar
        type="snooker"
        title="Run your club from one counter"
        subtitle={`${PRICE_SHORT} for one club · Free demo`}
      />
    </div>
  );
}
