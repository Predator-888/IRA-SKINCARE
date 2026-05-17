"use client";

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Product } from '@/lib/data/products';
import { Button } from '@/components/ui/Button';
import { useCartStore } from '@/store/useCartStore';
import { Check } from 'lucide-react';

interface Props {
  products: Product[];
}

type Step = 'cleanse' | 'treat' | 'moisturize';

const steps: { id: Step; title: string; subtitle: string; filter: (p: Product) => boolean }[] = [
  { id: 'cleanse', title: '1. Cleanse', subtitle: 'Start with a fresh canvas', filter: (p) => p.name.toLowerCase().includes('cleanse') || p.name.toLowerCase().includes('toner') },
  { id: 'treat', title: '2. Treat', subtitle: 'Target your concerns', filter: (p) => p.name.toLowerCase().includes('serum') || p.name.toLowerCase().includes('oil') },
  { id: 'moisturize', title: '3. Moisturize', subtitle: 'Lock in hydration', filter: (p) => p.name.toLowerCase().includes('cream') || p.name.toLowerCase().includes('spf') },
];

export function BundleBuilderClient({ products }: Props) {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [selections, setSelections] = useState<Record<Step, Product | null>>({
    cleanse: null,
    treat: null,
    moisturize: null,
  });
  
  const addItem = useCartStore(state => state.addItem);
  const currentStep = steps[currentStepIndex];

  const handleSelect = (product: Product) => {
    setSelections(prev => ({ ...prev, [currentStep.id]: product }));
    if (currentStepIndex < steps.length - 1) {
      setTimeout(() => setCurrentStepIndex(currentStepIndex + 1), 400);
    }
  };

  const getSubtotal = () => {
    return Object.values(selections).reduce((sum, p) => sum + (p?.price || 0), 0);
  };

  const isComplete = Object.values(selections).every(p => p !== null);
  const discount = isComplete ? 0.15 : 0; // 15% off for full bundle
  const total = getSubtotal() * (1 - discount);

  const handleAddBundleToCart = () => {
    if (!isComplete) return;
    Object.values(selections).forEach(p => {
      if (p) {
        addItem({
          id: p.id,
          name: p.name,
          price: Math.round(p.price * (1 - discount)), // Apply discount per item
          image: p.image,
          slug: p.slug
        });
      }
    });
    // Optional: show a success toast or redirect to cart
    alert("Bundle added to cart successfully!");
  };

  return (
    <div className="bg-ira-cream min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-display text-ira-deep mb-4">Build Your Essential Routine</h1>
          <p className="text-lg font-sans text-ira-deep/80 max-w-2xl mx-auto">
            Select 3 full-size products to create your personalized regimen and enjoy 15% off.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Main Selection Area */}
          <div className="lg:w-2/3">
            {/* Stepper */}
            <div className="flex justify-between items-center mb-8 relative">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-px bg-ira-deep/10 -z-10" />
              {steps.map((step, idx) => (
                <button
                  key={step.id}
                  onClick={() => setCurrentStepIndex(idx)}
                  className={`flex flex-col items-center gap-2 bg-ira-cream px-2 transition-colors ${
                    idx === currentStepIndex ? 'text-ira-deep' : 'text-ira-deep/50 hover:text-ira-deep/80'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold text-sm transition-colors ${
                    selections[step.id] ? 'bg-ira-sage text-white' : 
                    idx === currentStepIndex ? 'bg-ira-deep text-white' : 'bg-ira-beige text-ira-deep'
                  }`}>
                    {selections[step.id] ? <Check size={18} /> : idx + 1}
                  </div>
                  <span className="text-xs uppercase tracking-wider font-semibold hidden sm:block">{step.id}</span>
                </button>
              ))}
            </div>

            {/* Product Selection */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-2xl font-display text-ira-deep mb-2">{currentStep.title}</h2>
                <p className="text-ira-deep/70 mb-6">{currentStep.subtitle}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {products.filter(currentStep.filter).map(product => {
                    const isSelected = selections[currentStep.id]?.id === product.id;
                    return (
                      <div 
                        key={product.id}
                        onClick={() => handleSelect(product)}
                        className={`group cursor-pointer rounded-xl overflow-hidden border-2 transition-all ${
                          isSelected ? 'border-ira-deep' : 'border-transparent bg-white hover:border-ira-deep/30'
                        }`}
                      >
                        <div className="relative aspect-square bg-ira-beige overflow-hidden">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                          {isSelected && (
                            <div className="absolute inset-0 bg-ira-deep/10 flex items-center justify-center">
                              <div className="bg-white text-ira-deep rounded-full p-2 shadow-lg">
                                <Check size={24} />
                              </div>
                            </div>
                          )}
                        </div>
                        <div className="p-4">
                          <h3 className="font-semibold text-ira-deep">{product.name}</h3>
                          <p className="text-ira-deep/70 mt-1">${product.price}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex justify-between">
              <Button
                variant="outline"
                onClick={() => setCurrentStepIndex(Math.max(0, currentStepIndex - 1))}
                disabled={currentStepIndex === 0}
              >
                Back
              </Button>
              <Button
                variant="primary"
                onClick={() => setCurrentStepIndex(Math.min(steps.length - 1, currentStepIndex + 1))}
                disabled={currentStepIndex === steps.length - 1 || !selections[currentStep.id]}
              >
                Next Step
              </Button>
            </div>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-2xl p-6 md:p-8 sticky top-32 shadow-sm border border-ira-deep/5">
              <h3 className="text-xl font-display text-ira-deep mb-6">Your Routine</h3>
              
              <div className="space-y-4 mb-8">
                {steps.map(step => {
                  const selectedProduct = selections[step.id];
                  return (
                    <div key={step.id} className="flex items-center gap-4 border-b border-ira-deep/5 pb-4">
                      <div className="w-16 h-16 bg-ira-beige rounded-md overflow-hidden relative shrink-0">
                        {selectedProduct ? (
                          <Image src={selectedProduct.image} alt={selectedProduct.name} fill className="object-cover" />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center text-ira-deep/30 font-display text-2xl">
                            {steps.indexOf(step) + 1}
                          </div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs uppercase tracking-wider text-ira-deep/50 font-semibold mb-1">{step.id}</p>
                        {selectedProduct ? (
                          <div className="flex justify-between items-start">
                            <p className="font-medium text-ira-deep text-sm truncate pr-2">{selectedProduct.name}</p>
                            <p className="text-sm font-semibold">${selectedProduct.price}</p>
                          </div>
                        ) : (
                          <p className="text-sm text-ira-deep/70 italic">Not selected yet</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-ira-deep/70">
                  <span>Subtotal</span>
                  <span>${getSubtotal().toFixed(2)}</span>
                </div>
                {isComplete && (
                  <div className="flex justify-between text-ira-sage font-medium">
                    <span>Bundle Discount (15%)</span>
                    <span>-${(getSubtotal() * discount).toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-semibold text-ira-deep pt-3 border-t border-ira-deep/10">
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
              </div>

              <Button
                variant="primary"
                className="w-full"
                size="lg"
                disabled={!isComplete}
                onClick={handleAddBundleToCart}
              >
                {isComplete ? 'Add Bundle to Cart' : 'Complete to Add'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
