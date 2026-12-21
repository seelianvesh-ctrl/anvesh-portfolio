import Capabilities from "../components/Capabilities";
import FAQ from "../components/FAQ";
import OperatingSystem from "../components/OperatingSystem";
import PageCTA from "../components/PageCTA";
import PageIntro from "../components/PageIntro";
import Services from "../components/Services";

export default function ServicesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Performance marketing / growth services"
        title="A practical system for profitable growth."
        description="Explore performance marketing audits, growth strategy sprints, measurement and attribution reviews, and fractional support—plus the operating approach behind each engagement."
      />
      <Capabilities />
      <OperatingSystem />
      <Services />
      <FAQ />
      <PageCTA />
    </>
  );
}
