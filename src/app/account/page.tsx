"use client";

import { useState } from "react";
import { useSession, signIn, signOut } from "next-auth/react";
import { motion } from "framer-motion";
import { Button, buttonVariants } from "@/components/ui/Button";
import Link from "next/link";
import { User, Package, Heart, LogOut } from "lucide-react";

export default function AccountPage() {
  const { data: session, status } = useSession();

  const [activeTab, setActiveTab] = useState<"profile" | "orders" | "addresses" | "payment">("profile");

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

        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar Menu */}
          <div className="md:w-64 shrink-0">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-ira-deep/5 space-y-2">
              <button 
                onClick={() => setActiveTab("profile")}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm font-sans font-medium transition-colors ${activeTab === "profile" ? "bg-ira-beige/50 text-ira-deep" : "text-ira-deep/70 hover:bg-ira-beige/20"}`}
              >
                Profile & Routine
              </button>
              <button 
                onClick={() => setActiveTab("orders")}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm font-sans font-medium transition-colors ${activeTab === "orders" ? "bg-ira-beige/50 text-ira-deep" : "text-ira-deep/70 hover:bg-ira-beige/20"}`}
              >
                Order History
              </button>
              <button 
                onClick={() => setActiveTab("addresses")}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm font-sans font-medium transition-colors ${activeTab === "addresses" ? "bg-ira-beige/50 text-ira-deep" : "text-ira-deep/70 hover:bg-ira-beige/20"}`}
              >
                Saved Addresses
              </button>
              <button 
                onClick={() => setActiveTab("payment")}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm font-sans font-medium transition-colors ${activeTab === "payment" ? "bg-ira-beige/50 text-ira-deep" : "text-ira-deep/70 hover:bg-ira-beige/20"}`}
              >
                Payment Methods
              </button>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 min-h-[400px]">
            
            {activeTab === "profile" && (
              <motion.div 
                key="profile"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-ira-deep/5 flex items-center gap-6">
                  <div className="w-20 h-20 bg-ira-beige rounded-full overflow-hidden shrink-0">
                    {session.user?.image ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={session.user.image} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                      <User className="w-full h-full p-4 text-ira-deep/20" />
                    )}
                  </div>
                  <div>
                    <h2 className="font-display text-2xl text-ira-deep mb-1">{session.user?.name}</h2>
                    <p className="font-sans text-ira-deep/60">{session.user?.email}</p>
                  </div>
                </div>

                {/* Active Routine (Mocked) */}
                <div className="bg-white rounded-2xl p-8 shadow-sm border border-ira-deep/5">
                  <h3 className="font-display text-2xl text-ira-deep mb-6">Your Current Regimen</h3>
                  <div className="bg-ira-beige/30 rounded-xl p-6 mb-6">
                    <p className="font-sans text-ira-deep/70 italic mb-4">&quot;Based on your latest AI Analysis, we are prioritizing hydration and barrier repair.&quot;</p>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3"><span className="text-xs uppercase tracking-widest bg-white px-2 py-1 rounded shadow-sm text-ira-deep">AM</span> <span className="font-sans text-ira-deep">Luminous Hydration Serum</span></div>
                      <div className="flex items-center gap-3"><span className="text-xs uppercase tracking-widest bg-white px-2 py-1 rounded shadow-sm text-ira-deep">PM</span> <span className="font-sans text-ira-deep">Barrier Restore Cream</span></div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Link href="/shop" className={buttonVariants({ variant: "primary" })}>
                      Shop Recommended Replacements
                    </Link>
                    <Link href="/skin-ai" className={buttonVariants({ variant: "outline" })}>
                      <Heart className="mr-2" size={16} /> Re-take Analysis
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "orders" && (
              <motion.div 
                key="orders"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl p-8 shadow-sm border border-ira-deep/5"
              >
                <h3 className="font-display text-2xl text-ira-deep mb-6">Order History</h3>
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 border border-ira-deep/10 rounded-xl gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-ira-beige rounded-md flex items-center justify-center shrink-0">
                        <Package className="text-ira-deep/40" size={20} />
                      </div>
                      <div>
                        <p className="font-sans text-ira-deep font-medium">Order #IRA-8492</p>
                        <p className="font-sans text-xs text-ira-deep/60">Placed on Oct 12, 2026</p>
                      </div>
                    </div>
                    <div className="text-left sm:text-right w-full sm:w-auto flex justify-between sm:block">
                      <p className="font-sans text-ira-deep font-medium">$84.00</p>
                      <p className="font-sans text-xs text-green-600 font-medium">Delivered</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "addresses" && (
              <motion.div 
                key="addresses"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl p-8 shadow-sm border border-ira-deep/5"
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-display text-2xl text-ira-deep">Saved Addresses</h3>
                  <Button variant="outline" size="sm">Add New</Button>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-5 border border-ira-deep/10 rounded-xl relative">
                    <div className="absolute top-4 right-4 text-xs font-semibold uppercase tracking-wider text-ira-sage bg-ira-sage/10 px-2 py-1 rounded">Default</div>
                    <p className="font-sans font-medium text-ira-deep mb-1">{session.user?.name || "Jane Doe"}</p>
                    <p className="font-sans text-sm text-ira-deep/70 mb-4">123 Skincare Ave<br/>Suite 400<br/>New York, NY 10001<br/>United States</p>
                    <div className="flex gap-3">
                      <button className="text-sm font-medium text-ira-deep underline underline-offset-2">Edit</button>
                      <button className="text-sm font-medium text-red-500 underline underline-offset-2">Delete</button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "payment" && (
              <motion.div 
                key="payment"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl p-8 shadow-sm border border-ira-deep/5"
              >
                <div className="flex justify-between items-center mb-6">
                  <h3 className="font-display text-2xl text-ira-deep">Payment Methods</h3>
                  <Button variant="outline" size="sm">Add New</Button>
                </div>
                <div className="space-y-4">
                  <div className="p-5 border border-ira-deep/10 rounded-xl flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-8 bg-slate-100 rounded border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-500 italic">VISA</div>
                      <div>
                        <p className="font-sans font-medium text-ira-deep">Visa ending in 4242</p>
                        <p className="font-sans text-xs text-ira-deep/60">Expires 12/2028</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-semibold uppercase tracking-wider text-ira-sage bg-ira-sage/10 px-2 py-1 rounded inline-block mb-2">Default</div>
                      <div className="flex gap-3 justify-end">
                        <button className="text-sm font-medium text-red-500 underline underline-offset-2">Remove</button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

          </div>
        </div>
      </div>
    </main>
  );
}
