"use client";

import { useCartStore } from "@/store/useCartStore";
import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/Button";
import { usePostHog } from "posthog-js/react";

export function CartDrawer() {
  const { isOpen, toggleCart, items, removeItem, updateQuantity, getCartTotal } = useCartStore();
  const posthog = usePostHog();

  const handleCheckout = async () => {
    posthog?.capture('Checkout Initiated', {
      cart_total: getCartTotal(),
      item_count: items.reduce((acc, item) => acc + item.quantity, 0),
    });

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ items }),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const { url } = await response.json();
      window.location.href = url;
    } catch (error) {
      console.error('Error during checkout:', error);
      alert('Checkout failed. Please try again.');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleCart}
            className="fixed inset-0 bg-ira-deep/20 backdrop-blur-sm z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full max-w-md bg-ira-cream shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-ira-deep/10">
              <h2 className="font-display text-2xl text-ira-deep">Your Cart</h2>
              <button onClick={toggleCart} className="text-ira-deep/60 hover:text-ira-deep transition-colors">
                <X size={24} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-ira-deep/60">
                  <ShoppingBag size={48} className="mb-4 opacity-20" />
                  <p className="font-sans mb-4">Your cart is empty.</p>
                  <Link href="/shop" className={buttonVariants({ variant: "outline" })} onClick={toggleCart}>
                    Continue Shopping
                  </Link>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="flex gap-4 items-center">
                    <div className="relative w-20 h-24 bg-ira-beige rounded-md overflow-hidden shrink-0">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-1 flex flex-col">
                      <div className="flex justify-between items-start mb-1">
                        <Link href={`/shop/${item.slug}`} onClick={toggleCart} className="font-display text-lg text-ira-deep leading-tight hover:underline">
                          {item.name}
                        </Link>
                        <button onClick={() => removeItem(item.id)} className="text-ira-deep/40 hover:text-ira-deep transition-colors">
                          <X size={16} />
                        </button>
                      </div>
                      <p className="font-sans text-sm text-ira-deep/70 mb-3">${item.price}</p>
                      
                      <div className="flex items-center gap-3 bg-white w-fit px-2 py-1 rounded-sm border border-ira-deep/10">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="text-ira-deep/60 hover:text-ira-deep">
                          <Minus size={14} />
                        </button>
                        <span className="text-sm font-medium text-ira-deep w-4 text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="text-ira-deep/60 hover:text-ira-deep">
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-ira-deep/10 bg-white">
                <div className="flex justify-between items-center mb-6">
                  <span className="font-sans text-ira-deep/80">Subtotal</span>
                  <span className="font-display text-2xl text-ira-deep">${getCartTotal()}</span>
                </div>
                <p className="text-xs text-ira-deep/60 mb-4 text-center font-sans">
                  Shipping & taxes calculated at checkout.
                </p>
                <Button 
                  variant="primary" 
                  size="lg" 
                  className="w-full"
                  onClick={handleCheckout}
                >
                  Checkout
                </Button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
