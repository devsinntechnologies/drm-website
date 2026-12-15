import type { Metadata } from "next";
import PricingHero from "@/components/pricing/PricingHero";
import PricingCards from "@/components/pricing/PricingCards";
import PricingBenefits from "@/components/pricing/PricingBenefits";
import PricingSeoSections from "@/components/pricing/PricingSeoSections";
import SeoFaq from "@/components/seo/SeoFaq";
import SeoRelatedLinks from "@/components/seo/SeoRelatedLinks";
import SiteCTA from "@/components/common/SiteCTA";
import { pageMetadata, type FaqItem } from "@/lib/seo";

const pricingFaqs: FaqItem[] = [
  {
    q: "How much does POS software cost?",
    a: "DigiNizam has two options. The Single Branch plan is Rs. 9,999 per month for one branch, with up to 2 users (owner and one staff member), multiple tables, products, and maintenance and support included. There is no installation fee. Snooker clubs with more than 10 tables, businesses with more branches or users, or custom features get a custom price, agreed after a free demo. Prices cover software only; hardware is not included."
  },
  {
    q: "Is the price the same for snooker clubs and restaurants?",
    a: "Yes. The Single Branch plan is Rs. 9,999 per month for a snooker club, a restaurant or any other single-branch business. Larger setups get a custom price."
  },
  {
    q: "What affects POS software pricing?",
    a: "The Single Branch plan has a fixed monthly price. For a custom price, your branches, staff accounts, billing counters, selected modules, hardware needs and setup requirements shape the quote."
  },
  {
    q: "Is POS hardware included in software pricing?",
    a: "No. DigiNizam pricing covers software only. The Rs. 9,999 per month Single Branch plan and custom prices do not include hardware such as PCs, terminals, receipt printers or scanners. Ask the team which devices are compatible during the demo."
  },
  {
    q: "How do I get a DigiNizam quote?",
    a: "For one branch, book a free demo and start on the Rs. 9,999 per month plan. For more branches or custom features, book a demo or message DigiNizam on WhatsApp with your business type, branches, staff and required workflows to get a custom price."
  }
];

export const metadata: Metadata = pageMetadata({
  title: "POS Software Pricing | DigiNizam",
  description:
    "DigiNizam POS pricing: Rs. 9,999 per month for a single branch with up to 2 users, maintenance and support, or a custom price for larger setups.",
  path: "/pricing",
});

export default function PricingPage() {
  return (
    <div className="bg-background">
      <PricingHero />
      <PricingCards
        label="Plans"
        title="Two ways to pay"
        description="A fixed monthly price for a single branch, made for snooker clubs and restaurants, or a custom price for anything bigger."
      />
      <PricingSeoSections />
      <PricingBenefits />
      <SeoFaq
        title="Pricing FAQ"
        description="Find direct answers about cost, hardware and requesting a quote below."
        items={pricingFaqs}
      />
      <SeoRelatedLinks
        intro="Related pages:"
        links={[
          { href: "/", label: "POS software" },
          { href: "/features", label: "POS and inventory features" },
          { href: "/industries", label: "industry workflows" },
          { href: "/products/retail", label: "retail POS software" },
          { href: "/products/restaurant", label: "restaurant POS software" },
          { href: "/products/snooker", label: "snooker club software" },
          { href: "/demo", label: "get a POS software demo" },
        ]}
      />
      <SiteCTA
        title="Start with a free demo"
        primaryCtaLabel="Book free demo"
        description="See the product first. One branch is Rs. 9,999 per month; larger setups get a custom price."
      />
    </div>
  );
}
