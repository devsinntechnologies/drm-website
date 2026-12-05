import Link from "next/link";
import SectionShell from "@/components/common/SectionShell";
import SectionHeader from "@/components/common/SectionHeader";

const sections = [
  {
    "title": "What Is Included",
    "body": "The Single Branch plan includes 1 branch, 2 staff accounts, multiple tables, products, and maintenance and support. It covers software only; hardware is not included.",
    "href": "/features",
    "linkLabel": "POS and inventory features"
  },
  {
    "title": "What Affects POS Software Cost",
    "body": "The Single Branch plan has a fixed monthly price. Custom prices depend on branches, staff accounts, modules, terminals, inventory workflows and setup needs."
  },
  {
    "title": "Software vs Hardware",
    "body": "DigiNizam prices cover software only. Hardware such as PCs, terminals, receipt printers and scanners is not included; ask the team which devices are compatible."
  },
  {
    "title": "Multi-Location Considerations",
    "body": "More than one branch moves to a custom price. Review branch access, stock locations, reporting and synchronization requirements with the team."
  },
  {
    "title": "How Pricing Is Confirmed",
    "body": "Book a free demo first. Single-branch businesses can start on the fixed monthly plan; larger setups agree on a custom price. DigiNizam uses month-end invoices; confirm the exact terms in your agreement.",
    "href": "/demo",
    "linkLabel": "Book a free demo"
  }
];

export default function PricingSeoSections() {
  return (
    <SectionShell tone="surface">
      <SectionHeader
        align="center"
        label="How pricing works"
        title="What You Pay For"
        description="Rs 10,000 per month for a single branch, or a custom price for larger setups. Start with a free demo either way."
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
        {sections.map((section) => (
          <article key={section.title} className="rounded-2xl border border-surface-border bg-background p-5">
            <h2 className="type-card-title text-foreground mb-2">{section.title}</h2>
            <p className="type-body text-muted leading-relaxed">{section.body}</p>
            {section.href ? (
              <p className="mt-3 text-sm">
                <Link href={section.href} className="text-primary font-semibold hover:underline">
                  {section.linkLabel}
                </Link>
              </p>
            ) : null}
          </article>
        ))}
      </div>
    </SectionShell>
  );
}
