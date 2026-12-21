import Hero from "../components/Hero";
import BrandStrip from "../components/BrandStrip";
import HomeOverview from "../components/HomeOverview";
import SelectedWork from "../components/SelectedWork";
import ServicesPreview from "../components/ServicesPreview";
import GrowthNotes from "../components/GrowthNotes";
import Contact from "../components/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BrandStrip />
      <HomeOverview />
      <SelectedWork />
      <ServicesPreview />
      <GrowthNotes />
      <Contact />
    </>
  );
}
