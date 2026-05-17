"use client";

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '@/lib/data/products';
import { Button } from '@/components/ui/Button';
import { useCartStore } from '@/store/useCartStore';
import { Sun, Moon, ArrowRight, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

interface Props {
  products: Product[];
}

type Step = 'skinType' | 'concern' | 'result';

export function RoutineBuilderClient({ products }: Props) {
  const [step, setStep] = useState<Step>('skinType');
  const [skinType, setSkinType] = useState<string | null>(null);
  const [concern, setConcern] = useState<string | null>(null);
  const addItem = useCartStore(state => state.addItem);

  const skinTypes = ['Oily', 'Dry', 'Combination', 'Sensitive'];
  const concerns = ['Acne', 'Aging', 'Texture', 'Dryness', 'Redness'];

  const recommendedRoutine = useMemo(() => {
    if (!skinType || !concern) return null;

    // Filter products matching at least one criteria (or 'All' skin type)
    const matches = products.filter(p => 
      (p.skinType.includes(skinType as Product["skinType"][number]) || p.skinType.includes('All')) &&
      (p.concerns.includes(concern as Product["concerns"][number]))
    );

    // If not enough exact matches, fallback to general bestsellers for that skin type
    const fallback = products.filter(p => p.skinType.includes(skinType as Product["skinType"][number]) || p.skinType.includes('All'));
    
    const getProduct = (keyword: string, arr: Product[]) => arr.find(p => p.name.toLowerCase().includes(keyword));
    
    const cleanser = getProduct('cleanse', matches) || getProduct('cleanse', fallback);
    const serum = getProduct('serum', matches) || getProduct('oil', matches) || getProduct('serum', fallback) || getProduct('oil', fallback);
    const moisturizer = getProduct('cream', matches) || getProduct('cream', fallback);
    const spf = getProduct('spf', products);
    const toner = getProduct('toner', products);

    return {
      am: [cleanser, toner, moisturizer, spf].filter(Boolean) as Product[],
      pm: [cleanser, toner, serum, moisturizer].filter(Boolean) as Product[]
    };
  }, [skinType, concern, products]);

  const handleNext = () => {
    if (step === 'skinType') setStep('concern');
    else if (step === 'concern') setStep('result');
  };

  const addRoutineToCart = (routineType: 'am' | 'pm' | 'both') => {
    if (!recommendedRoutine) return;
    
    let toAdd: Product[] = [];
    if (routineType === 'am' || routineType === 'both') toAdd = [...toAdd, ...recommendedRoutine.am];
    if (routineType === 'pm' || routineType === 'both') toAdd = [...toAdd, ...recommendedRoutine.pm];
    
    // Deduplicate
    const uniqueProducts = Array.from(new Set(toAdd.map(p => p.id)))
      .map(id => toAdd.find(p => p.id === id)!);

    uniqueProducts.forEach(p => {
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

  return (
    <div className="bg-ira-cream min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <AnimatePresence mode="wait">
          {step !== 'result' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="max-w-2xl mx-auto text-center"
            >
              <h1 className="text-4xl md:text-5xl font-display text-ira-deep mb-6">
                {step === 'skinType' ? "What is your skin type?" : "What is your primary concern?"}
              </h1>
              <p className="text-ira-deep/70 mb-12">
                We&apos;ll build a personalized AM and PM routine just for you.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-12">
                {(step === 'skinType' ? skinTypes : concerns).map((item) => {
                  const isSelected = step === 'skinType' ? skinType === item : concern === item;
                  return (
                    <button
                      key={item}
                      onClick={() => step === 'skinType' ? setSkinType(item) : setConcern(item)}
                      className={`p-6 rounded-xl border-2 transition-all ${
                        isSelected 
                          ? 'border-ira-deep bg-ira-deep/5 text-ira-deep' 
                          : 'border-ira-deep/10 bg-white text-ira-deep/80 hover:border-ira-deep/30'
                      }`}
                    >
                      <span className="font-sans text-lg font-medium">{item}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-between items-center">
                {step === 'concern' ? (
                  <Button variant="outline" onClick={() => setStep('skinType')}>Back</Button>
                ) : <div />}
                
                <Button 
                  variant="primary" 
                  onClick={handleNext}
                  disabled={step === 'skinType' ? !skinType : !concern}
                  className="flex items-center gap-2"
                >
                  {step === 'concern' ? 'Build Routine' : 'Next Step'} 
                  <ArrowRight size={18} />
                </Button>
              </div>
            </motion.div>
          )}

          {step === 'result' && recommendedRoutine && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full"
            >
              <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 bg-ira-sage/10 text-ira-sage px-4 py-2 rounded-full mb-6">
                  <CheckCircle2 size={18} />
                  <span className="text-sm font-semibold uppercase tracking-wider">Routine Generated</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-display text-ira-deep mb-4">Your Personalized Regimen</h1>
                <p className="text-ira-deep/70 font-sans max-w-2xl mx-auto">
                  Based on your {skinType?.toLowerCase()} skin and focus on {concern?.toLowerCase()}, here is our recommended daily routine.
                </p>
                <div className="mt-8 flex gap-4 justify-center">
                  <Button variant="outline" onClick={() => setStep('skinType')}>Retake Quiz</Button>
                  <Button variant="primary" onClick={() => addRoutineToCart('both')}>Add Full Routine to Cart</Button>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-12 lg:gap-24">
                {/* AM Routine */}
                <div>
                  <div className="flex items-center gap-3 mb-8 border-b border-ira-deep/10 pb-4">
                    <Sun className="text-yellow-500" size={28} />
                    <h2 className="text-2xl font-display text-ira-deep">Morning Routine</h2>
                  </div>
                  <div className="space-y-6">
                    {recommendedRoutine.am.map((product, idx) => (
                      <Link href={`/shop/${product.slug}`} key={`am-${product.id}`} className="group flex gap-6 p-4 rounded-xl hover:bg-white transition-colors border border-transparent hover:border-ira-deep/5">
                        <div className="relative w-20 h-24 rounded-md overflow-hidden bg-ira-beige shrink-0">
                          <Image src={product.image} alt={product.name} fill className="object-cover" />
                        </div>
                        <div className="flex-1 flex flex-col justify-center">
                          <p className="text-xs uppercase tracking-wider text-ira-deep/50 font-semibold mb-1">Step {idx + 1}</p>
                          <h3 className="font-semibold text-ira-deep group-hover:text-ira-sage transition-colors">{product.name}</h3>
                          <p className="text-ira-deep/70 mt-1">${product.price}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-8" onClick={() => addRoutineToCart('am')}>Add AM Routine to Cart</Button>
                </div>

                {/* PM Routine */}
                <div>
                  <div className="flex items-center gap-3 mb-8 border-b border-ira-deep/10 pb-4">
                    <Moon className="text-indigo-900" size={28} />
                    <h2 className="text-2xl font-display text-ira-deep">Evening Routine</h2>
                  </div>
                  <div className="space-y-6">
                    {recommendedRoutine.pm.map((product, idx) => (
                      <Link href={`/shop/${product.slug}`} key={`pm-${product.id}`} className="group flex gap-6 p-4 rounded-xl hover:bg-white transition-colors border border-transparent hover:border-ira-deep/5">
                        <div className="relative w-20 h-24 rounded-md overflow-hidden bg-ira-beige shrink-0">
                          <Image src={product.image} alt={product.name} fill className="object-cover" />
                        </div>
                        <div className="flex-1 flex flex-col justify-center">
                          <p className="text-xs uppercase tracking-wider text-ira-deep/50 font-semibold mb-1">Step {idx + 1}</p>
                          <h3 className="font-semibold text-ira-deep group-hover:text-ira-sage transition-colors">{product.name}</h3>
                          <p className="text-ira-deep/70 mt-1">${product.price}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                  <Button variant="outline" className="w-full mt-8" onClick={() => addRoutineToCart('pm')}>Add PM Routine to Cart</Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
