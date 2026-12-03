import Button from "@/components/ui/Button";
import SectionShell from "@/components/common/SectionShell";
import SnookerScreenshot from "@/components/snooker/SnookerScreenshot";

export default function SnookerFeature() {
  return <SectionShell tone="background">
    <div className="grid lg:grid-cols-2 items-center gap-8 lg:gap-14" data-no-tilt>
      <div>
        <span className="section-label">DigiNizam for Snooker Clubs</span>
        <h2 className="type-section-heading text-foreground mt-3">Manage table time, billing and udhar from one counter.</h2>
        <p className="text-muted text-base leading-relaxed mt-4 mb-6 max-w-lg">Choose a table, follow the game timer and issue the receipt when play ends.</p>
        <Button href="/products/snooker" size="lg">Explore Snooker Software</Button>
      </div>
      <SnookerScreenshot screen="session" />
    </div>
  </SectionShell>;
}
