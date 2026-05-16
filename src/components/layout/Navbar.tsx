"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { ShoppingBag, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/store/useCartStore";
import { useSession, signIn, signOut } from "next-auth/react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const { scrollY } = useScroll();
  const { toggleCart, getCartCount } = useCartStore();
  const { data: session } = useSession();
  const [isMounted, setIsMounted] = React.useState(false);

  React.useEffect(() => {
    setIsMounted(true);
  }, []);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "bg-ira-cream/80 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
          }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="text-2xl font-display font-semibold tracking-widest text-ira-deep z-50">
            IRA
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/shop" className="text-sm font-sans font-medium text-ira-deep hover:text-ira-warm-tan transition-colors">
              Shop
            </Link>
            <Link href="/skin-ai" className="text-sm font-sans font-medium text-ira-deep hover:text-ira-warm-tan transition-colors">
              AI Analysis
            </Link>
            <Link href="/skin-quiz" className="text-sm font-sans font-medium text-ira-deep hover:text-ira-warm-tan transition-colors">
              Skin Quiz
            </Link>
            <Link href="/blog" className="text-sm font-sans font-medium text-ira-deep hover:text-ira-warm-tan transition-colors">
              Blog
            </Link>
          </nav>

          {/* Icons / CTAs */}
          <div className="flex items-center gap-4 z-50">
            {session ? (
              <div className="hidden md:flex items-center gap-3">
                <span className="text-sm font-sans text-ira-deep/80">Hi, {session.user?.name?.split(' ')[0]}</span>
                <Button variant="ghost" size="sm" onClick={() => signOut()}>
                  Log Out
                </Button>
              </div>
            ) : (
              <Button variant="ghost" size="sm" className="hidden md:flex" onClick={() => signIn('google')}>
                Log In
              </Button>
            )}
            
            <button 
              className="text-ira-deep hover:text-ira-warm-tan transition-colors relative"
              onClick={toggleCart}
            >
              <ShoppingBag size={20} />
              {isMounted && getCartCount() > 0 && (
                <span className="absolute -top-1 -right-2 bg-ira-blush text-ira-deep text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                  {getCartCount()}
                </span>
              )}
            </button>
            <button
              className="md:hidden text-ira-deep"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <motion.div
        initial={false}
        animate={isMobileMenuOpen ? "open" : "closed"}
        variants={{
          open: { opacity: 1, pointerEvents: "auto" },
          closed: { opacity: 0, pointerEvents: "none" }
        }}
        className="fixed inset-0 z-40 bg-ira-cream pt-24 px-6"
      >
        <nav className="flex flex-col gap-6 text-2xl font-display">
          <Link href="/shop" onClick={() => setIsMobileMenuOpen(false)}>Shop All</Link>
          <Link href="/skin-ai" onClick={() => setIsMobileMenuOpen(false)}>AI Skin Analysis</Link>
          <Link href="/skin-quiz" onClick={() => setIsMobileMenuOpen(false)}>Skin Quiz</Link>
          <Link href="/blog" onClick={() => setIsMobileMenuOpen(false)}>The Journal</Link>
          <div className="h-px bg-ira-beige w-full my-4" />
          <Link href="/account" onClick={() => setIsMobileMenuOpen(false)}>Account</Link>
        </nav>
      </motion.div>
    </>
  );
}
