"use client";

import { motion } from "framer-motion";
import { RefreshCw, CheckCircle2 } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/Button";
import Link from "next/link";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function AnalysisDashboard({ result, onReset }: { result: any, onReset: () => void }) {
  // result should be an object with { score: number, concerns: string[], routine: string[], recommendedProducts: string[] }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-xl border border-ira-deep/5 overflow-hidden"
    >
      <div className="p-8 md:p-12 text-center border-b border-ira-deep/10">
        <h2 className="font-display text-4xl text-ira-deep mb-2">Skin Analysis Complete</h2>
        <p className="font-sans text-ira-deep/70">Here are your personalized results based on our AI scan.</p>
      </div>

      <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left Column: Stats & Concerns */}
        <div className="space-y-8">
          <div className="text-center md:text-left">
            <h3 className="font-sans text-sm uppercase tracking-widest text-ira-deep/60 mb-2">Skin Score</h3>
            <div className="flex items-end justify-center md:justify-start gap-2">
              <span className="font-display text-6xl text-ira-deep">{result?.score || 85}</span>
              <span className="font-sans text-lg text-ira-deep/40 mb-2">/ 100</span>
            </div>
          </div>

          <div>
            <h3 className="font-sans text-sm uppercase tracking-widest text-ira-deep/60 mb-4 text-center md:text-left">Identified Focus Areas</h3>
            <ul className="space-y-3">
              {(result?.concerns || ["Mild Texture", "Slight Redness", "Hydration Needed"]).map((concern: string, idx: number) => (
                <li key={idx} className="flex items-center gap-3 font-sans text-ira-deep">
                  <CheckCircle2 className="text-ira-deep/40" size={18} />
                  {concern}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Column: Routine */}
        <div className="bg-ira-cream rounded-xl p-8">
          <h3 className="font-sans text-sm uppercase tracking-widest text-ira-deep/60 mb-6">Recommended Routine</h3>
          <div className="space-y-6">
            {(result?.routine || ["AM: Clarifying Cleanser", "AM/PM: Luminous Serum", "PM: Barrier Cream"]).map((step: string, idx: number) => (
              <div key={idx} className="flex gap-4">
                <div className="w-6 h-6 rounded-full bg-ira-deep text-ira-cream flex items-center justify-center font-sans text-xs shrink-0 mt-0.5">
                  {idx + 1}
                </div>
                <p className="font-sans text-ira-deep">{step}</p>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-8 border-t border-ira-deep/10">
            <Link href="/shop" className={buttonVariants({ variant: "primary", className: "w-full" })}>
              Shop Your Routine
            </Link>
            <Button variant="ghost" onClick={onReset} className="w-full mt-2">
              <RefreshCw className="mr-2" size={16} /> Retake Analysis
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
