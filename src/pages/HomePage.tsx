import Hero from "../components/Hero";
import BrandStrip from "../components/BrandStrip";
import HomeOverview from "../components/HomeOverview";
import WorkPreview from "../components/WorkPreview";
import ServicesPreview from "../components/ServicesPreview";
import GrowthNotes from "../components/GrowthNotes";
import Contact from "../components/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandStrip />
      <HomeOverview />
      <WorkPreview />
      <ServicesPreview />
      <GrowthNotes />
      <Contact />
    </>
  );
}
