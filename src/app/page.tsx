import { Hero } from "@/components/sections/Hero";
import { Bestsellers } from "@/components/sections/Bestsellers";
import { Marquee } from "@/components/sections/Marquee";
import { AITeaser } from "@/components/sections/AITeaser";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { RoutineBuilderTeaser } from "@/components/sections/RoutineBuilderTeaser";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { PageTransition } from "@/components/ui/PageTransition";
import { PressBar } from "@/components/sections/PressBar";
import { TrustBadges } from "@/components/sections/TrustBadges";

export default function Home() {
  return (
    <PageTransition>
      <div className="bg-ira-cream">
        <Hero />
        <PressBar />
        <Bestsellers />
        <Marquee />
        <AITeaser />
        <RoutineBuilderTeaser />
        <FeaturedProducts />
        <HowItWorks />
        <TrustBadges />
      </div>
    </PageTransition>
  );
}
