"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/Button";

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  const title = "Your Skin, \nUnderstood.".split("");

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-ira-deep">
      {/* Parallax Background */}
      <motion.div 
        style={{ y, opacity }}
        className="absolute inset-0 z-0"
      >
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1615397323625-f12a201c13d7?q=80&w=2400&auto=format&fit=crop" 
          alt="Premium Skincare Routine" 
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Content */}
      <div className="container relative z-10 mx-auto px-6 md:px-12 flex flex-col items-center text-center mt-20">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-display text-ira-cream font-medium tracking-tight mb-6 whitespace-pre-line">
          {title.map((char, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                ease: [0.16, 1, 0.3, 1],
                delay: index * 0.05,
              }}
            >
              {char}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1 }}
          className="text-lg md:text-xl text-ira-cream/90 max-w-xl mb-10 font-sans font-light text-balance"
        >
          Bridging the gap between luxury and affordability with AI-powered personalized skincare.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
        >
          <Button variant="primary" size="lg" className="w-full sm:w-auto text-ira-deep bg-ira-cream hover:bg-ira-cream/90">
            Discover Your Skin
          </Button>
          <Button variant="outline" size="lg" className="w-full sm:w-auto text-ira-cream border-ira-cream hover:bg-ira-cream hover:text-ira-deep">
            Shop Collection
          </Button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center z-10 text-ira-cream"
      >
        <span className="text-xs tracking-widest uppercase mb-2">Scroll</span>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-12 bg-gradient-to-b from-ira-cream/50 to-transparent"
        />
      </motion.div>
    </section>
  );
}
