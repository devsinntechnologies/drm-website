import Button from "@/components/ui/Button";
import SectionShell from "@/components/common/SectionShell";
import { PHONE_WHATSAPP, demoHref } from "@/lib/contact";
import {
  LuArrowUpRight,
  LuCarFront,
  LuChartNoAxesCombined,
  LuCircleCheck,
  LuCloudUpload,
  LuFileText,
  LuHandCoins,
  LuInfo,
  LuLayoutDashboard,
  LuPackage,
  LuPrinter,
  LuShoppingCart,
  LuUsersRound,
  LuWallet,
} from "react-icons/lu";
import styles from "./snooker.module.css";

const INCLUDED_MODULES = [
  { title: "Dashboard", icon: LuLayoutDashboard },
  { title: "Invoice Management", icon: LuFileText },
  { title: "POS Counter", icon: LuShoppingCart },
  { title: "Reports & Analytics", icon: LuChartNoAxesCombined },
  { title: "Expense Management", icon: LuWallet },
  { title: "Credit / Udhar Management", icon: LuHandCoins },
  { title: "Printer Support / Printing Configuration", icon: LuPrinter },
  { title: "Parking Module", icon: LuCarFront },
  { title: "Products", icon: LuPackage },
  { title: "Access & User Management", icon: LuUsersRound },
];

const planBenefits = [
  "No installation fee",
  "No additional software charges",
  "No hidden software charges",
];

const whatsappUrl = `https://wa.me/${PHONE_WHATSAPP}?text=${encodeURIComponent(
  "Hi DigiNizam, our snooker club has more than 10 tables and we'd like customized pricing.",
)}`;

export default function SnookerPricingSection() {
  return (
    <SectionShell tone="background" id="pricing" className={styles.pricingSection}>
      <div className={styles.pricingIntro}>
        <span className="section-label">Snooker Club Software Pricing</span>
        <h2 className="type-section-heading text-foreground tracking-tight">
          A clear monthly price for your snooker club
        </h2>
        <p className="type-body text-muted mt-3 leading-relaxed">
          DigiNizam is snooker management software in Pakistan with straightforward monthly pricing.
        </p>
      </div>

      <div className={styles.pricingGrid}>
        <article className={styles.planCard} aria-labelledby="snooker-plan-title">
          <div className={styles.planTop}>
            <h3 id="snooker-plan-title" className={styles.planName}>Snooker Club POS</h3>
            <p className={styles.planDescription}>Monthly software subscription, billed per branch.</p>
            <p className={styles.priceLine}>
              <span className={styles.price}>Rs. 9,999</span>
              <span className={styles.pricePeriod}>Per Branch / Per Month</span>
            </p>
          </div>

          <ul className={styles.benefitList} aria-label="Subscription pricing details">
            {planBenefits.map((benefit) => (
              <li key={benefit}>
                <LuCircleCheck aria-hidden="true" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>

          <div className={styles.pricingActions}>
            <Button href={demoHref("snooker")} size="lg" fullWidth>
              Book a Free Demo
            </Button>
            <Button href={whatsappUrl} variant="secondary" size="lg" fullWidth data-track="pricing-custom">
              Contact for Custom Pricing <LuArrowUpRight aria-hidden="true" />
            </Button>
          </div>

          <p className={styles.customPricingText}>
            Have more than 10 tables? Contact our team for customized pricing.
          </p>

          <aside className={styles.hardwareNote} aria-label="Hardware costs are separate">
            <LuInfo aria-hidden="true" />
            <p>
              <strong>Hardware devices are not included in the software subscription.</strong> Customers
              are responsible for purchasing their own required hardware, including printers and other
              equipment. Hardware costs are separate from the monthly software subscription.
            </p>
          </aside>
        </article>

        <div className={styles.includedCard}>
          <div className={styles.includedHeading}>
            <div>
              <span className={styles.includedEyebrow}>Included in Your Subscription</span>
              <h3>One branch subscription</h3>
            </div>
          </div>

          <dl className={styles.subscriptionDetails}>
            <div className={styles.detailRow}>
              <dt>Branch coverage</dt>
              <dd>One branch</dd>
            </div>
            <div className={styles.detailRow}>
              <dt>Table eligibility</dt>
              <dd>1–10 tables per branch</dd>
            </div>
            <div className={styles.detailRow}>
              <dt>Monthly subscription</dt>
              <dd>Rs. 9,999 per branch / per month</dd>
            </div>
            <div className={styles.detailRow}>
              <dt>User limit</dt>
              <dd>Up to 2 users: owner + 1 manager/staff member</dd>
            </div>
          </dl>

          <p className={styles.customPricingNote}>
            <strong>More than 10 tables per branch?</strong>{" "}
            <a href={whatsappUrl} data-track="pricing-custom">Contact us for customized pricing.</a>
          </p>

          <div className={styles.modulesHeading}>
            <h4>Club software modules</h4>
            <span>10 modules</span>
          </div>
          <ul className={styles.moduleList}>
            {INCLUDED_MODULES.map(({ title, icon: Icon }) => (
              <li key={title} className={styles.moduleItem}>
                <span className={styles.moduleIcon}>
                  <Icon aria-hidden="true" />
                </span>
                <span>{title}</span>
              </li>
            ))}
          </ul>

          <aside className={styles.offlineNote} aria-label="Online and offline app support">
            <LuCloudUpload className={styles.offlineIcon} aria-hidden="true" />
            <div>
              <h4>Online and offline app support</h4>
              <p>
                Run operations online. The DigiNizam app also works offline and automatically syncs
                to the cloud when internet connectivity returns.
              </p>
            </div>
          </aside>
        </div>
      </div>

    </SectionShell>
  );
}
