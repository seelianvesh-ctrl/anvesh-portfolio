import PageCTA from "../components/PageCTA";
import PageIntro from "../components/PageIntro";
import SelectedWork from "../components/SelectedWork";

export default function WorkPage() {
  return (
    <>
      <PageIntro
        eyebrow="Selected work / five engagements"
        title="Performance marketing case studies."
        description="The context, scope, interventions and outcomes behind selected growth work across Domino’s Pizza India, Mars Pet Nutrition, Brane Enterprises, Prione / Cloudtail and Jumia Egypt."
      />
      <SelectedWork />
      <PageCTA />
    </>
  );
}
