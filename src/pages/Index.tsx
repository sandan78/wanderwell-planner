import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/sections/HeroSection";
import { EmotionSelector } from "@/components/sections/EmotionSelector";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { DestinationsSection } from "@/components/sections/DestinationsSection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <EmotionSelector />
      <FeaturesSection />
      <DestinationsSection />
    </Layout>
  );
};

export default Index;
