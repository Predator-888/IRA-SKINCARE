"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { ShoppingBag, Menu, X, Search, User } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { useCartStore } from "@/store/useCartStore";
import { useSession, signOut } from "next-auth/react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const [isSearchOpen, setIsSearchOpen] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");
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
                <Link href="/account" className="flex items-center gap-2 text-sm font-sans font-medium text-ira-deep hover:text-ira-warm-tan transition-colors">
                  <User size={18} />
                  <span>Account</span>
                </Link>
                <Button variant="ghost" size="sm" onClick={() => signOut()}>
                  Log Out
                </Button>
              </div>
            ) : (
              <Link href="/login" className="hidden md:flex text-sm font-sans font-medium text-ira-deep hover:text-ira-warm-tan transition-colors border border-ira-deep/20 rounded-full px-5 py-2">
                Log In
              </Link>
            )}
            
            <div className="flex items-center gap-2">
              {isSearchOpen && (
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 200, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  className="hidden md:block"
                >
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-transparent border-b border-ira-deep/20 text-sm focus:outline-none focus:border-ira-deep py-1 px-2 text-ira-deep placeholder:text-ira-deep/40"
                    autoFocus
                  />
                </motion.div>
              )}
              <button 
                className="text-ira-deep hover:text-ira-warm-tan transition-colors"
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                aria-label="Toggle search"
              >
                <Search size={20} />
              </button>
            </div>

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
