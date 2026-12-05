import type { Metadata } from "next";
import { FaWhatsapp } from "react-icons/fa";
import { FiSend, FiFileText, FiWifiOff, FiBarChart2 } from "react-icons/fi";
import PageHero from "@/components/common/PageHero";
import SectionShell from "@/components/common/SectionShell";
import SectionHeader from "@/components/common/SectionHeader";
import SiteCTA from "@/components/common/SiteCTA";
import StickyDemoBar from "@/components/common/StickyDemoBar";
import Button from "@/components/ui/Button";
import { demoHref, whatsappUrl } from "@/lib/contact";
import { PRICE_SHORT } from "@/lib/pricing";
import PricingCards from "@/components/pricing/PricingCards";
import { pageMetadata } from "@/lib/seo";

/**
 * Ad landing page for restaurants (Lahore campaigns). Not indexed and not in
 * the sitemap; the SEO page stays /products/restaurant. Every statement here
 * is taken from the restaurant page and the owner-confirmed offline wording.
 */
export const metadata: Metadata = pageMetadata({
  title: "Restaurant POS Software in Lahore | DigiNizam",
  description:
    "Send orders to the kitchen, bill the same order and track daily sales and expenses. Book a free DigiNizam restaurant POS demo in Lahore.",
  path: "/lp/restaurant",
  index: false,
});

const benefits = [
  {
    icon: <FiSend />,
    title: "Orders go straight to the kitchen",
    desc: "Confirm an order on the POS and the kitchen order ticket (KOT) goes from the counter to the kitchen, so the kitchen prepares from the same order the cashier bills.",
  },
  {
    icon: <FiFileText />,
    title: "One order, one bill",
    desc: "Select the table or order and add items. The order stays connected to its bill until the sale is recorded.",
  },
  {
    icon: <FiWifiOff />,
    title: "Keeps working when the internet drops",
    desc: "The DigiNizam app works offline across all modules. Orders, kitchen tickets and billing continue, and records sync automatically when the connection returns.",
  },
  {
    icon: <FiBarChart2 />,
    title: "Daily sales and expenses together",
    desc: "Record ingredient purchases, utilities, rent and salaries in the same system as your orders, then review sales and expenses in reports.",
  },
];

export default function RestaurantAdLandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <PageHero
        label="Restaurant POS · Lahore"
        title="Orders, kitchen tickets and billing in one system"
        description="Take the order, send the ticket to the kitchen and bill the same order. Track daily sales and expenses, and keep working in the app when the internet drops."
      >
        <p className="mt-3 text-lg font-semibold text-primary">
          Order seedha kitchen tak, bill aur roz ka hisaab aik system mein.
        </p>
        <div className="mt-7 w-full flex flex-col sm:flex-row items-center justify-center gap-3">
          <Button href={demoHref("restaurant")} size="lg" className="w-full sm:w-auto">
            Book a Restaurant Demo
          </Button>
          <Button href={whatsappUrl("restaurant")} variant="secondary" size="lg" className="w-full sm:w-auto" data-track="hero">
            <FaWhatsapp className="w-4 h-4 text-[#25D366]" />
            WhatsApp us
          </Button>
        </div>
        <p className="mt-4 text-sm text-foreground">
          <a href="#pricing" className="font-semibold hover:underline">Single branch: {PRICE_SHORT}</a>
          <span className="text-muted"> · software only, support included</span>
        </p>
      </PageHero>

      <section className="pb-12 md:pb-16 bg-background border-b border-surface-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="relative w-full h-[240px] sm:h-[420px] rounded-2xl overflow-hidden border border-surface-border">
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              poster="/restaurant-hero-poster.jpg"
              className="h-full w-full object-cover"
            >
              <source src="/restaurant-hero.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </section>

      <SectionShell>
        <SectionHeader
          align="center"
          label="What you get"
          title="Less running between counter and kitchen"
          description="See all of this on your own menu in a free demo."
        />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {benefits.map((item) => (
            <article key={item.title} className="rounded-2xl border border-surface-border bg-surface p-5">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                {item.icon}
              </div>
              <h3 className="font-semibold text-foreground">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.desc}</p>
            </article>
          ))}
        </div>
      </SectionShell>

      <PricingCards
        type="restaurant"
        tone="surface"
        title="One price for your restaurant"
        description="A fixed monthly price for a single restaurant. More branches or custom needs get a custom price."
      />

      <SiteCTA
        title="Book a free demo for your restaurant"
        description={`Our Lahore-based team will call or WhatsApp you to set up the demo. ${PRICE_SHORT} for a single branch, or a custom price for more.`}
        primaryCtaLabel="Book a Restaurant Demo"
        primaryHref={demoHref("restaurant")}
        secondaryHref={whatsappUrl("restaurant")}
        secondaryLabel="WhatsApp us"
      />
      <StickyDemoBar
        type="restaurant"
        title="Orders, kitchen and billing in one system"
        subtitle={`${PRICE_SHORT} for one branch · Free demo`}
      />
    </div>
  );
}
