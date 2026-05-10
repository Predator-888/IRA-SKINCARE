"use client";

import { motion } from "framer-motion";
import { Camera, ListChecks, Package } from "lucide-react";

const STEPS = [
  {
    icon: Camera,
    title: "Scan Your Skin",
    description: "Take a quick photo. Our AI instantly analyzes your skin's unique needs, tone, and texture.",
  },
  {
    icon: ListChecks,
    title: "Get Your Routine",
    description: "Receive a personalized, step-by-step skincare routine tailored exactly to your goals.",
  },
  {
    icon: Package,
    title: "Shop the System",
    description: "Add your curated premium and budget-friendly products to cart with one click.",
  },
];

export function HowItWorks() {
  return (
    <section className="py-24 md:py-32 bg-ira-white">
      <div className="container mx-auto px-6 md:px-12 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl md:text-5xl font-display text-ira-deep mb-16"
        >
          Skincare made <span className="italic text-ira-warm-tan">simple.</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-[1px] bg-ira-warm-tan/20" />

          {STEPS.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex flex-col items-center"
            >
              <div className="w-24 h-24 rounded-full bg-ira-cream border border-ira-beige flex items-center justify-center mb-6 relative z-10 shadow-sm">
                <step.icon size={32} className="text-ira-warm-tan" />
              </div>
              <h3 className="text-xl font-heading font-semibold text-ira-deep mb-3">
                {index + 1}. {step.title}
              </h3>
              <p className="text-ira-deep/70 font-sans max-w-xs text-balance">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
