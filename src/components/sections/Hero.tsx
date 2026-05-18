"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";
export function Hero() {
  const router = useRouter();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-ira-cream">
      {/* Video Background */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0 bg-ira-beige"
      >
        <div className="absolute inset-0 bg-ira-deep/30 z-10 mix-blend-multiply" />
        <video 
          src="/videos/Skincare_Video.mp4" 
          autoPlay 
          loop 
          muted 
          playsInline
          onError={(e) => (e.currentTarget.style.display = 'none')}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </motion.div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-6 md:px-12 flex flex-col items-center text-center mt-20">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-display text-ira-deep font-medium tracking-tight mb-6 whitespace-pre-line"
        >
          Your Skin, <br /> Understood.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="text-lg md:text-xl text-ira-deep/90 max-w-xl mb-10 font-sans font-light text-balance"
        >
          Bridging the gap between luxury and affordability with AI-powered personalized skincare.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <Button variant="primary" size="lg" className="w-full sm:w-auto text-ira-cream bg-ira-deep hover:bg-ira-deep/90" onClick={() => router.push('/skin-ai')}>
            Discover Your Skin
          </Button>
          <Button variant="outline" size="lg" className="w-full sm:w-auto text-ira-deep border-ira-deep hover:bg-ira-deep hover:text-ira-cream" onClick={() => router.push('/shop')}>
            Shop Collection
          </Button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center z-10 text-ira-deep"
      >
        <span className="text-xs tracking-widest uppercase mb-2">Scroll</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-12 bg-gradient-to-b from-ira-deep/50 to-transparent"
        />
      </motion.div>
    </section>
  );
}
