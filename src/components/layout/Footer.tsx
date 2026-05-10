"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function Footer() {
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
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-transparent border border-ira-beige/50 rounded-full px-4 py-2 text-sm text-ira-cream focus:outline-none focus:border-ira-warm-tan w-full"
              />
              <Button variant="primary" size="sm" className="bg-ira-warm-tan hover:bg-ira-warm-tan/80 text-ira-deep">
                Join
              </Button>
            </form>
            <div className="flex items-center gap-4 mt-8 text-ira-beige font-heading font-semibold">
              <a href="#" className="hover:text-ira-warm-tan transition-colors">IG</a>
              <a href="#" className="hover:text-ira-warm-tan transition-colors">TW</a>
              <a href="#" className="hover:text-ira-warm-tan transition-colors">FB</a>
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
