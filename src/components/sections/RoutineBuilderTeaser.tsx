import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Sparkles, ArrowRight } from "lucide-react";

export function RoutineBuilderTeaser() {
  return (
    <section className="py-24 bg-white border-y border-ira-deep/5 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12">
        <div className="bg-ira-beige rounded-3xl p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-12 relative overflow-hidden">
          {/* Aesthetic background elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-ira-sage/20 rounded-full blur-[80px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-ira-blush/20 rounded-full blur-[100px] pointer-events-none" />

          <div className="max-w-xl relative z-10 text-center md:text-left">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white text-ira-deep shadow-sm mb-6">
              <Sparkles size={20} />
            </div>
            <h2 className="font-display text-4xl md:text-5xl text-ira-deep mb-6 leading-tight">
              Build Your Custom Routine
            </h2>
            <p className="font-sans text-lg text-ira-deep/70 mb-8 leading-relaxed">
              Not sure where to start? Tell us your skin type and concerns, and we&apos;ll instantly curate a personalized AM/PM regimen just for you.
            </p>
            <Link href="/routine-builder">
              <Button variant="primary" size="lg" className="group">
                Start Building <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>

          <div className="relative w-full max-w-sm aspect-square bg-white rounded-2xl p-6 shadow-xl border border-ira-deep/5 z-10 hidden md:flex flex-col justify-center transform rotate-2 hover:rotate-0 transition-transform duration-500">
            <div className="space-y-4">
              <div className="h-12 bg-ira-beige/50 rounded-lg flex items-center px-4 animate-pulse">
                <div className="w-6 h-6 rounded-full bg-ira-deep/10 mr-4" />
                <div className="h-2 w-32 bg-ira-deep/10 rounded" />
              </div>
              <div className="h-12 bg-ira-beige/50 rounded-lg flex items-center px-4">
                <div className="w-6 h-6 rounded-full bg-ira-deep/20 mr-4" />
                <div className="h-2 w-24 bg-ira-deep/20 rounded" />
              </div>
              <div className="h-12 bg-ira-beige/50 rounded-lg flex items-center px-4">
                <div className="w-6 h-6 rounded-full bg-ira-deep/10 mr-4" />
                <div className="h-2 w-40 bg-ira-deep/10 rounded" />
              </div>
            </div>
            <div className="mt-8 flex justify-between items-center pt-6 border-t border-ira-deep/10">
              <div className="h-8 w-24 bg-ira-deep rounded-full" />
              <div className="h-4 w-16 bg-ira-deep/20 rounded" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
