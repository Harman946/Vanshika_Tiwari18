import { TeslaNavigation } from "@/components/TeslaNavigation"
import { TeslaHero } from "@/components/TeslaHero"
import { ModelShowcase } from "@/components/ModelShowcase"
import { PerformanceStats } from "@/components/PerformanceStats"
import { FeaturesSection } from "@/components/FeaturesSection"
import { ContactSection } from "@/components/ContactSection"
import { TeslaFooter } from "@/components/TeslaFooter"

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <TeslaNavigation />
      <TeslaHero />
      <ModelShowcase />
      <PerformanceStats />
      <FeaturesSection />
      <ContactSection />
      <TeslaFooter />
    </div>
  );
};

export default Index;
