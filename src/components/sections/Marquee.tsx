"use client";

import { motion } from "framer-motion";

const words = ["Clean", "Conscious", "Clinical", "For You"];

export function Marquee() {
  return (
    <div className="bg-ira-beige text-ira-deep py-6 border-y border-ira-deep/10 overflow-hidden flex whitespace-nowrap relative w-full">
      <motion.div
        animate={{ x: [0, -1035] }} // Adjust depending on item width
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 35,
        }}
        className="flex shrink-0 items-center gap-12 px-6"
      >
        {/* Repeat enough times to fill screen + overflow smoothly */}
        {[...Array(6)].map((_, i) => (
          <div key={i} className="flex gap-12 shrink-0">
            {words.map((word, index) => (
              <div key={index} className="flex items-center gap-12">
                <span className="text-xl md:text-2xl font-display font-medium uppercase tracking-[0.2em]">{word}</span>
                <span className="w-2 h-2 rounded-full bg-ira-warm-tan" />
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
