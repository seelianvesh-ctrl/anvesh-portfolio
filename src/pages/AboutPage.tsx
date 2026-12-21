import About from "../components/About";
import Credentials from "../components/Credentials";
import EntitySection from "../components/EntitySection";
import PageCTA from "../components/PageCTA";
import PageIntro from "../components/PageIntro";
import Timeline from "../components/Timeline";

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="About Anvesh Seeli / operating profile"
        title="A career built around measurable growth."
        description="Performance marketing and growth professional based in India, combining hands-on operating experience, engineering discipline and an MBA in marketing."
      />
      <EntitySection title="Operating profile" />
      <About />
      <Timeline />
      <Credentials />
      <PageCTA />
    </>
  );
}
