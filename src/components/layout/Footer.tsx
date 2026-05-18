"use client";

import * as React from "react";
import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribeState, setSubscribeState] = useState<"idle" | "loading" | "success">("idle");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribeState("loading");
    setTimeout(() => {
      setSubscribeState("success");
    }, 1000);
  };

  return (
    <footer className="bg-ira-deep text-ira-cream py-16 md:py-24">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link href="/" className="text-3xl font-display font-semibold tracking-widest text-ira-cream">
              IRA.
            </Link>
            <p className="mt-4 text-sm font-sans text-ira-beige max-w-xs">
              Bridging the gap between luxury and affordability. Experience personalized skincare powered by AI.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-4">
            <h4 className="font-heading text-lg mb-2">Shop</h4>
            <Link href="/shop" className="text-sm font-sans text-ira-beige hover:text-ira-warm-tan transition-colors">All Products</Link>
            <Link href="/shop?tier=premium" className="text-sm font-sans text-ira-beige hover:text-ira-warm-tan transition-colors">Premium Collection</Link>
            <Link href="/shop?tier=budget" className="text-sm font-sans text-ira-beige hover:text-ira-warm-tan transition-colors">Essentials</Link>
            <Link href="/skin-quiz" className="text-sm font-sans text-ira-beige hover:text-ira-warm-tan transition-colors">Skin Quiz</Link>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="font-heading text-lg mb-2">Company</h4>
            <Link href="/about" className="text-sm font-sans text-ira-beige hover:text-ira-warm-tan transition-colors">Our Story</Link>
            <Link href="/blog" className="text-sm font-sans text-ira-beige hover:text-ira-warm-tan transition-colors">The Journal</Link>
            <Link href="/contact" className="text-sm font-sans text-ira-beige hover:text-ira-warm-tan transition-colors">Contact Us</Link>
            <Link href="/faq" className="text-sm font-sans text-ira-beige hover:text-ira-warm-tan transition-colors">FAQ</Link>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-1">
            <h4 className="font-heading text-lg mb-4">Join the Club</h4>
            <p className="text-sm font-sans text-ira-beige mb-4">
              Subscribe for exclusive drops, skincare tips, and 10% off your first order.
            </p>
            {subscribeState === "success" ? (
              <div className="bg-ira-warm-tan/20 border border-ira-warm-tan/50 rounded-lg p-3 text-sm text-ira-warm-tan text-center">
                Thanks for joining! Check your inbox for your 10% off code.
              </div>
            ) : (
              <form className="flex gap-2" onSubmit={handleSubscribe}>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address" 
                  required
                  className="bg-transparent border border-ira-beige/50 rounded-full px-4 py-2 text-sm text-ira-cream focus:outline-none focus:border-ira-warm-tan w-full"
                />
                <Button 
                  variant="primary" 
                  size="sm" 
                  disabled={subscribeState === "loading"}
                  className="bg-ira-warm-tan hover:bg-ira-warm-tan/80 text-ira-deep disabled:opacity-70"
                >
                  {subscribeState === "loading" ? "..." : "Join"}
                </Button>
              </form>
            )}
            <div className="flex items-center gap-4 mt-8 text-ira-beige font-heading font-semibold">
              <a href="https://instagram.com/ira_skincare_" target="_blank" rel="noopener noreferrer" className="hover:text-ira-warm-tan transition-colors">IG</a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-ira-beige/20 flex flex-col md:flex-row items-center justify-between gap-4 text-sm font-sans text-ira-beige/70">
          <p>© {new Date().getFullYear()} IRA SKINCARE. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-ira-warm-tan transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-ira-warm-tan transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
