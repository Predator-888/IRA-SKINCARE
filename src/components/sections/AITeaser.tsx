"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ScanFace, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";

export function AITeaser() {
  const router = useRouter();
  return (
    <section className="py-24 md:py-32 bg-ira-cream overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 bg-ira-beige/50 text-ira-deep px-4 py-2 rounded-full text-sm font-medium mb-8">
              <Sparkles size={16} className="text-ira-warm-tan" />
              <span>IRA Core Differentiator</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-display text-ira-deep leading-tight mb-6 text-balance">
              Don&apos;t guess. <br />
              <span className="italic text-ira-warm-tan">Know</span> your skin.
            </h2>
            
            <p className="text-lg text-ira-deep/80 max-w-xl mx-auto lg:mx-0 mb-10 font-sans">
              Experience our free, instant, AI-powered skin consultation. Simply snap a photo, and our vision AI will analyze your tone, texture, and concerns to build your perfect routine.
            </p>
            
            <Button size="lg" className="gap-2" onClick={() => router.push('/skin-ai')}>
              <ScanFace size={20} />
              Scan Your Skin — It&apos;s Free
            </Button>
          </motion.div>

          {/* Visual / Phone Mockup */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="flex-1 relative w-full max-w-sm mx-auto lg:max-w-none"
          >
            <div className="relative aspect-[9/16] w-full max-w-[320px] mx-auto bg-ira-deep rounded-[3rem] p-2 shadow-2xl border-4 border-ira-beige">
              <div className="absolute top-0 inset-x-0 h-6 bg-ira-deep rounded-t-[2.5rem] z-20 flex justify-center">
                <div className="w-20 h-5 bg-black rounded-b-xl" />
              </div>
              <div className="w-full h-full bg-ira-cream rounded-[2.5rem] overflow-hidden relative flex flex-col pt-12 pb-6 px-4">
                
                {/* Mock UI inside the phone */}
                <div className="flex-1 flex flex-col items-center justify-center relative">
                  <motion.div 
                    animate={{ scale: [1, 1.02, 1] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="w-48 h-48 rounded-full border border-dashed border-ira-warm-tan/30 flex items-center justify-center relative"
                  >
                    <div className="absolute inset-0 bg-ira-warm-tan/5 rounded-full" />
                    <ScanFace size={64} className="text-ira-warm-tan relative z-10" />
                  </motion.div>
                  <motion.p 
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="mt-8 font-sans font-medium text-ira-deep"
                  >
                    Analyzing skin texture...
                  </motion.p>
                </div>
                
                {/* Mock Results Sheet pop-up */}
                <motion.div 
                  initial={{ y: "100%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-white rounded-3xl p-5 shadow-[0_-10px_40px_rgba(0,0,0,0.05)] relative z-10"
                >
                  <div className="w-12 h-1 bg-gray-200 rounded-full mx-auto mb-4" />
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-heading font-bold text-lg">Results</span>
                    <span className="text-ira-sage font-medium bg-ira-sage/10 px-2 py-1 rounded text-xs">Score: 85/100</span>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Primary</span>
                      <span className="font-medium text-ira-deep">Dehydration</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-500">Secondary</span>
                      <span className="font-medium text-ira-deep">Uneven tone</span>
                    </div>
                  </div>
                </motion.div>

              </div>
            </div>
            
            {/* Decorative blobs */}
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-ira-blush/20 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-ira-warm-tan/20 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
