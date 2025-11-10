import CTA from "@/components/views/cta/CTA";
import SECONDCTA from "@/components/views/cta/SECONDCTA";
import FeatureMain from "@/components/views/features/FeatureMain";
import Footer from "@/components/views/footer/Footer";
import HeroSection from "@/components/views/hero-section/HeroSection";
import ProvenIcons from "@/components/views/hero-section/ProvenIcons";
import ValueMainComponent from "@/components/views/value-proposition/ValueMainComponent";
import MultiPlayer from "@/components/views/workflow/MultiPlayer";
import WorkFlow from "@/components/views/workflow/WorkFlow";

export default function Home() {
  return (
    <section className="text-primary-foreground dark:text-primary-background">
      <HeroSection />
      <ProvenIcons />
      <ValueMainComponent />
      <WorkFlow />
      <MultiPlayer/>
      <CTA/>
      <FeatureMain/>
      <SECONDCTA/>
      <Footer/>
    </section>
  );
}
