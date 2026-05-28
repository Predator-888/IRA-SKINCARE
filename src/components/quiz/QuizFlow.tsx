"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button, buttonVariants } from "@/components/ui/Button";
import Link from "next/link";
import { Sparkles, CheckCircle2, Loader2 } from "lucide-react";
import { useCartStore } from "@/store/useCartStore";

type Question = {
  id: string;
  title: string;
  options: string[];
};

const questions: Question[] = [
  {
    id: "concern",
    title: "What is your primary skin concern?",
    options: ["Acne & Breakouts", "Fine Lines & Aging", "Uneven Texture", "Dryness & Flaking", "Redness & Sensitivity"],
  },
  {
    id: "feeling",
    title: "How does your skin feel midday?",
    options: ["Very Oily", "Oily in T-Zone", "Comfortable/Normal", "Tight & Dry"],
  },
  {
    id: "sensitivity",
    title: "How sensitive is your skin to new products?",
    options: ["Not sensitive at all", "Sometimes breaks out/redness", "Very sensitive"],
  },
  {
    id: "environment",
    title: "What type of environment do you live in?",
    options: ["Urban (High pollution)", "Dry/Arid", "Humid/Tropical", "Temperate/Four Seasons"],
  },
  {
    id: "diet",
    title: "What is more prominent in your food intake?",
    options: ["Sugary/Processed Foods", "Dairy & Carbs", "Balanced/Whole Foods", "High Protein/Fats"],
  },
  {
    id: "water",
    title: "How much water do you drink daily?",
    options: ["Less than 3 glasses", "3-5 glasses", "6-8 glasses", "More than 8 glasses"],
  },
  {
    id: "stress",
    title: "How would you rate your daily stress levels?",
    options: ["Low/Relaxed", "Moderate", "High/Very Stressed"],
  }
];

export function QuizFlow() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const addItem = useCartStore(state => state.addItem);

  const handleSelect = (option: string) => {
    const newAnswers = { ...answers, [questions[currentStep].id]: option };
    setAnswers(newAnswers);
    
    // Auto advance after short delay
    setTimeout(() => {
      if (currentStep < questions.length - 1) {
        setCurrentStep((prev) => prev + 1);
      } else {
        submitQuiz(newAnswers);
      }
    }, 400);
  };

  const submitQuiz = async (finalAnswers: Record<string, string>) => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/quiz-result', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answers: finalAnswers })
      });
      if (!res.ok) throw new Error("Failed to fetch result");
      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error(error);
      // Fallback
      setResult({
        skinType: finalAnswers.feeling?.includes("Oily") ? "Combination/Oily" : "Dry/Normal",
        focus: finalAnswers.concern,
        lifestyleAdvice: "Drink more water and prioritize sleep to help your skin barrier recover naturally. Your diet and environment play a crucial role in skin health.",
        routine: [
          { name: "Clarifying Gel Cleanser", price: 270, image: "/products/bestseller_cleanser.png", slug: "clarifying-gel-cleanser", id: "prod_1" },
          { name: "Luminous Hydration Serum", price: 599, image: "/products/bestseller_serum.png", slug: "luminous-hydration-serum", id: "prod_3" }
        ]
      });
    } finally {
      setIsLoading(false);
    }
  };

  const addRoutineToCart = () => {
    if (!result || !result.routine) return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    result.routine.forEach((p: any) => {
      addItem({
        id: p.id,
        name: p.name,
        price: p.price,
        image: p.image,
        slug: p.slug
      });
    });
    alert("Routine added to cart successfully!");
  };

  const progress = ((currentStep) / questions.length) * 100;

  if (isLoading) {
    return (
      <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center py-24">
        <Loader2 className="w-12 h-12 text-ira-deep animate-spin mb-6" />
        <h2 className="font-display text-2xl text-ira-deep mb-2">Analyzing Your Profile...</h2>
        <p className="font-sans text-ira-deep/60">Our AI is generating a unique routine and lifestyle recommendations just for you.</p>
      </div>
    );
  }

  if (result) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-ira-deep/5 text-center"
      >
        <div className="w-16 h-16 bg-ira-beige rounded-full flex items-center justify-center mx-auto mb-6">
          <Sparkles className="text-ira-deep" size={28} />
        </div>
        <h2 className="font-display text-4xl text-ira-deep mb-4">Your Custom Protocol</h2>
        <p className="font-sans text-ira-deep/70 mb-8 max-w-xl mx-auto">
          We&apos;ve analyzed your skin, environment, and lifestyle to curate a highly personalized regimen.
        </p>

        <div className="grid md:grid-cols-2 gap-6 text-left mb-10">
          <div className="bg-ira-cream rounded-2xl p-6 border border-ira-deep/5">
            <h3 className="font-display text-xl mb-4 text-ira-deep flex items-center gap-2">
              <CheckCircle2 size={18} className="text-ira-sage" /> Skin Profile
            </h3>
            <div className="space-y-3 font-sans text-sm">
              <div>
                <span className="text-ira-deep/50 uppercase tracking-wider text-xs block mb-1">Skin Type</span>
                <span className="font-medium text-ira-deep">{result.skinType}</span>
              </div>
              <div>
                <span className="text-ira-deep/50 uppercase tracking-wider text-xs block mb-1">Primary Focus</span>
                <span className="font-medium text-ira-deep">{result.focus}</span>
              </div>
            </div>
          </div>

          <div className="bg-ira-sage/10 rounded-2xl p-6 border border-ira-sage/20">
            <h3 className="font-display text-xl mb-4 text-ira-sage flex items-center gap-2">
              <Sparkles size={18} /> Lifestyle Advice
            </h3>
            <p className="font-sans text-sm text-ira-deep/80 leading-relaxed">
              {result.lifestyleAdvice}
            </p>
          </div>
        </div>

        <div className="mb-10 text-left">
          <h3 className="font-display text-2xl text-ira-deep mb-6 text-center border-b border-ira-deep/10 pb-4">Recommended Products</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
            {result.routine.map((product: any, idx: number) => (
              <div key={idx} className="flex gap-4 p-4 rounded-xl border border-ira-deep/10 items-center hover:shadow-md transition-shadow bg-white">
                <div className="relative w-16 h-20 rounded bg-ira-beige shrink-0 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={product.image} alt={product.name} className="object-cover w-full h-full" />
                </div>
                <div>
                  <h4 className="font-sans font-semibold text-ira-deep text-sm mb-1">{product.name}</h4>
                  <p className="font-sans text-ira-deep/70 text-sm">₹{product.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="primary" size="lg" onClick={addRoutineToCart}>
            Add Routine to Cart
          </Button>
          <Link href="/account" className={buttonVariants({ variant: "outline", size: "lg" })}>
            Save to Profile
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="w-full max-w-2xl mx-auto relative">
      {/* Progress Bar */}
      <div className="mb-12">
        <div className="flex justify-between text-xs font-sans text-ira-deep/50 mb-2 uppercase tracking-widest">
          <span>Question {currentStep + 1} of {questions.length}</span>
          <span>{Math.round(progress)}% Complete</span>
        </div>
        <div className="h-1 bg-ira-deep/10 rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-ira-deep"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="relative min-h-[400px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0"
          >
            <h2 className="font-display text-3xl md:text-4xl text-ira-deep mb-8 text-center leading-tight">
              {questions[currentStep].title}
            </h2>

            <div className="space-y-3">
              {questions[currentStep].options.map((option) => (
                <button
                  key={option}
                  onClick={() => handleSelect(option)}
                  className={`w-full text-left p-4 md:p-6 rounded-xl border transition-all duration-300 flex items-center justify-between group
                    ${answers[questions[currentStep].id] === option 
                      ? 'border-ira-deep bg-ira-beige text-ira-deep' 
                      : 'border-ira-deep/10 hover:border-ira-deep/30 hover:bg-white text-ira-deep/80'
                    }
                  `}
                >
                  <span className="font-sans text-lg">{option}</span>
                  <div className={`w-6 h-6 rounded-full border flex items-center justify-center transition-colors
                    ${answers[questions[currentStep].id] === option ? 'border-ira-deep bg-ira-deep text-ira-cream' : 'border-ira-deep/20 group-hover:border-ira-deep/40'}
                  `}>
                    {answers[questions[currentStep].id] === option && <CheckCircle2 size={14} />}
                  </div>
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
