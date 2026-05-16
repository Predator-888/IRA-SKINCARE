"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { buttonVariants } from "@/components/ui/Button";
import Link from "next/link";
import { Sparkles, CheckCircle2 } from "lucide-react";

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
    id: "routine",
    title: "What does your current routine look like?",
    options: ["Minimal (1-2 steps)", "Moderate (3-4 steps)", "Extensive (5+ steps)"],
  },
  {
    id: "age",
    title: "What is your age range?",
    options: ["Teens", "20s", "30s", "40s", "50+"],
  },
];

export function QuizFlow() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [isComplete, setIsComplete] = useState(false);

  const handleSelect = (option: string) => {
    setAnswers((prev) => ({ ...prev, [questions[currentStep].id]: option }));
    
    // Auto advance after short delay
    setTimeout(() => {
      if (currentStep < questions.length - 1) {
        setCurrentStep((prev) => prev + 1);
      } else {
        setIsComplete(true);
      }
    }, 400);
  };

  const progress = ((currentStep) / questions.length) * 100;

  if (isComplete) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-2xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-ira-deep/5 text-center"
      >
        <div className="w-16 h-16 bg-ira-beige rounded-full flex items-center justify-center mx-auto mb-6">
          <Sparkles className="text-ira-deep" size={28} />
        </div>
        <h2 className="font-display text-4xl text-ira-deep mb-4">Your Skin Profile is Ready</h2>
        <p className="font-sans text-ira-deep/70 mb-8 max-w-md mx-auto">
          Based on your answers, we&apos;ve curated a personalized routine targeting {answers.concern?.split(' ')[0].toLowerCase()} and hydration.
        </p>

        <div className="bg-ira-cream rounded-xl p-6 mb-8 text-left space-y-4">
          <h3 className="font-display text-xl border-b border-ira-deep/10 pb-2">Profile Summary</h3>
          <div className="grid grid-cols-2 gap-4 font-sans text-sm">
            <div>
              <span className="block text-ira-deep/50 uppercase tracking-wider text-xs mb-1">Skin Type</span>
              <span className="font-medium text-ira-deep">{answers.feeling?.includes("Oily") ? "Combination/Oily" : "Dry/Normal"}</span>
            </div>
            <div>
              <span className="block text-ira-deep/50 uppercase tracking-wider text-xs mb-1">Primary Focus</span>
              <span className="font-medium text-ira-deep">{answers.concern}</span>
            </div>
            <div>
              <span className="block text-ira-deep/50 uppercase tracking-wider text-xs mb-1">Sensitivity</span>
              <span className="font-medium text-ira-deep">{answers.sensitivity}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/shop" className={buttonVariants({ variant: "primary", size: "lg" })}>
            View Your Custom Routine
          </Link>
          <Link href="/account" className={buttonVariants({ variant: "outline", size: "lg" })}>
            Save Profile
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
