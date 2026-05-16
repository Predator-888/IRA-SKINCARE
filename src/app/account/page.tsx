"use client";

import { useSession, signIn, signOut } from "next-auth/react";
import { motion } from "framer-motion";
import { Button, buttonVariants } from "@/components/ui/Button";
import Link from "next/link";
import { User, Package, Heart, LogOut } from "lucide-react";

export default function AccountPage() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return (
      <div className="min-h-screen bg-ira-cream pt-32 pb-24 flex items-center justify-center">
        <div className="animate-pulse w-8 h-8 rounded-full border-2 border-ira-deep border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!session) {
    return (
      <main className="min-h-screen bg-ira-cream pt-32 pb-24 flex items-center justify-center px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-md w-full bg-white p-8 md:p-12 rounded-2xl shadow-xl text-center"
        >
          <div className="w-16 h-16 bg-ira-beige rounded-full flex items-center justify-center mx-auto mb-6">
            <User className="text-ira-deep" size={28} />
          </div>
          <h1 className="font-display text-3xl text-ira-deep mb-4">Welcome Back</h1>
          <p className="font-sans text-ira-deep/70 mb-8">Log in to view your personalized skin profile, access your custom routine, and track your orders.</p>
          <Button variant="primary" size="lg" className="w-full" onClick={() => signIn('google')}>
            Sign In with Google
          </Button>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-ira-cream pt-32 pb-24 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <h1 className="font-display text-4xl text-ira-deep mb-2">My Account</h1>
            <p className="font-sans text-ira-deep/70">Welcome back, {session.user?.name}</p>
          </div>
          <Button variant="outline" onClick={() => signOut()}>
            <LogOut className="mr-2" size={16} /> Sign Out
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Profile Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:col-span-1 bg-white rounded-2xl p-8 shadow-sm border border-ira-deep/5 space-y-6"
          >
            <div className="w-20 h-20 bg-ira-beige rounded-full mx-auto overflow-hidden">
              {session.user?.image ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={session.user.image} alt="Profile" className="w-full h-full object-cover" />
                </>
              ) : (
                <User className="w-full h-full p-4 text-ira-deep/20" />
              )}
            </div>
            <div className="text-center">
              <h2 className="font-display text-xl text-ira-deep">{session.user?.name}</h2>
              <p className="font-sans text-sm text-ira-deep/60">{session.user?.email}</p>
            </div>
            <div className="pt-6 border-t border-ira-deep/10 space-y-4">
              <Link href="/skin-ai" className="flex items-center text-sm font-sans text-ira-deep hover:text-ira-warm-tan transition-colors">
                <Heart className="mr-3" size={18} /> Re-take AI Analysis
              </Link>
              <Link href="/skin-quiz" className="flex items-center text-sm font-sans text-ira-deep hover:text-ira-warm-tan transition-colors">
                <User className="mr-3" size={18} /> Update Skin Quiz
              </Link>
            </div>
          </motion.div>

          {/* Main Content Area */}
          <div className="md:col-span-2 space-y-8">
            
            {/* Active Routine (Mocked) */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-ira-deep/5"
            >
              <h3 className="font-display text-2xl text-ira-deep mb-6">Your Current Regimen</h3>
              <div className="bg-ira-beige/30 rounded-xl p-6 mb-6">
                <p className="font-sans text-ira-deep/70 italic mb-4">&quot;Based on your latest AI Analysis, we are prioritizing hydration and barrier repair.&quot;</p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3"><span className="text-xs uppercase tracking-widest bg-white px-2 py-1 rounded shadow-sm text-ira-deep">AM</span> <span className="font-sans text-ira-deep">Luminous Hydration Serum</span></div>
                  <div className="flex items-center gap-3"><span className="text-xs uppercase tracking-widest bg-white px-2 py-1 rounded shadow-sm text-ira-deep">PM</span> <span className="font-sans text-ira-deep">Barrier Restore Cream</span></div>
                </div>
              </div>
              <Link href="/shop" className={buttonVariants({ variant: "primary" })}>
                Shop Recommended Replacements
              </Link>
            </motion.div>

            {/* Order History (Mocked) */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-ira-deep/5"
            >
              <h3 className="font-display text-2xl text-ira-deep mb-6">Recent Orders</h3>
              <div className="space-y-4">
                {/* Mock Order 1 */}
                <div className="flex items-center justify-between p-4 border border-ira-deep/10 rounded-xl">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-ira-beige rounded-md flex items-center justify-center">
                      <Package className="text-ira-deep/40" size={20} />
                    </div>
                    <div>
                      <p className="font-sans text-ira-deep font-medium">Order #IRA-8492</p>
                      <p className="font-sans text-xs text-ira-deep/60">Placed on Oct 12, 2026</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-sans text-ira-deep">$84.00</p>
                    <p className="font-sans text-xs text-green-600">Delivered</p>
                  </div>
                </div>
                
                {/* Empty State */}
                <Button variant="outline" className="w-full">View All Orders</Button>
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </main>
  );
}
