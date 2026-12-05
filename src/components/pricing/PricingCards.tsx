import { FiCheck } from "react-icons/fi";
import SectionShell from "@/components/common/SectionShell";
import SectionHeader from "@/components/common/SectionHeader";
import Button from "@/components/ui/Button";
import { demoHref, whatsappUrl, type LeadType } from "@/lib/contact";
import { HARDWARE_NOTE, plansFor } from "@/lib/pricing";

/**
 * The two DigiNizam plans: fixed Single Branch and Custom. Uses the same card
 * styles as the previous pricing steps (surface-card, highlighted border).
 */
export default function PricingCards({
  type = "other",
  label = "Pricing",
  title = "Simple monthly pricing",
  description = "One fixed price for a single branch. Larger setups get a custom price.",
  tone = "background",
}: {
  type?: LeadType;
  label?: string;
  title?: string;
  description?: string;
  tone?: "background" | "surface";
}) {
  const plans = plansFor(type);

  return (
    <SectionShell tone={tone} id="pricing">
      <SectionHeader align="center" label={label} title={title} description={description} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto items-stretch">
        {plans.map((plan) => {
          const featured = plan.id === "single-branch";
          return (
            <article
              key={plan.id}
              className={`surface-card p-6 sm:p-7 flex flex-col h-full ${featured ? "border-primary ring-1 ring-primary/20" : ""}`}
            >
              <h3 className="text-lg font-bold text-foreground">{plan.name}</h3>
              <p className="mt-3 flex items-baseline gap-2">
                <span className="text-3xl font-bold text-foreground tracking-tight">{plan.price}</span>
                {plan.period ? <span className="text-sm text-muted">{plan.period}</span> : null}
              </p>
              <p className="mt-1 text-xs font-medium text-muted">{HARDWARE_NOTE}</p>
              <p className="mt-3 text-sm text-muted leading-relaxed">{plan.summary}</p>
              <ul className="mt-5 space-y-2.5 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-foreground">
                    <FiCheck className="mt-0.5 w-4 h-4 text-primary shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                {featured ? (
                  <Button href={demoHref(type)} variant="primary" size="lg" fullWidth>
                    {plan.cta}
                  </Button>
                ) : (
                  <Button href={whatsappUrl(type, "quote")} variant="secondary" size="lg" fullWidth data-track="pricing-custom">
                    {plan.cta}
                  </Button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </SectionShell>
  );
}
