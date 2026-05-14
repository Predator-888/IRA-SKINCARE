import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Bestsellers } from "@/components/sections/Bestsellers";
import { Marquee } from "@/components/sections/Marquee";
import { AITeaser } from "@/components/sections/AITeaser";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { PageTransition } from "@/components/ui/PageTransition";

export default function Home() {
  return (
    <>
      <Navbar />
      <PageTransition>
        <main className="flex-1 bg-ira-cream">
          <Hero />
          <Bestsellers />
          <Marquee />
          <AITeaser />
          <FeaturedProducts />
          <HowItWorks />
        </main>
      </PageTransition>
      <Footer />
    </>
  );
}
