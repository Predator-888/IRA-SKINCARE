import { Metadata } from "next";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Image from "next/image";
import { Package, Sparkles, Calendar, Award, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { LogoutButton } from "@/components/auth/LogoutButton";
import { supabase } from "@/lib/supabase/client";

export const metadata: Metadata = {
  title: "My Account | IRA SKINCARE",
  description: "Manage your profile, orders, and skin analysis history.",
};

export default async function AccountPage() {
  const session = await getServerSession(authOptions);

  if (!session || !session.user) {
    redirect("/login");
  }

  const userId = session.user.id;

  // 1. Fetch user skincare profile
  const { data: dbProfile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .single();

  // 2. Fetch user orders
  const { data: dbOrders } = await supabase
    .from("orders")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  // 3. Fetch user skin analysis history
  const { data: dbScans } = await supabase
    .from("skin_scans")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  // Format orders for UI
  const orders = dbOrders && dbOrders.length > 0 
    ? dbOrders.map((o) => ({
        id: o.id.startsWith("pay_") || o.id.length > 12 ? `#${o.id.substring(0, 8).toUpperCase()}` : o.id,
        date: new Date(o.created_at || Date.now()).toLocaleDateString("en-US", {
          month: "short",
          day: "2-digit",
          year: "numeric",
        }),
        status: o.status || "Delivered",
        total: typeof o.amount === "number" ? `₹${(o.amount / 100).toFixed(2)}` : `₹${o.amount}`,
      }))
    : [];

  const latestScan = dbScans && dbScans.length > 0 ? dbScans[0] : null;
  const pastScans = dbScans && dbScans.length > 1 ? dbScans.slice(1) : [];

  return (
    <div className="bg-ira-cream min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Sidebar */}
          <aside className="w-full md:w-1/4 shrink-0">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-ira-deep/5 sticky top-24">
              <div className="flex flex-col items-center text-center mb-8">
                <div className="w-24 h-24 rounded-full bg-ira-beige overflow-hidden relative mb-4 border-2 border-ira-warm-tan/30">
                  {session.user.image ? (
                    <Image src={session.user.image} alt={session.user.name || "User"} fill className="object-cover" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-3xl text-ira-deep/50 font-display bg-ira-beige">
                      {session.user.name?.[0]?.toUpperCase() || session.user.email?.[0]?.toUpperCase()}
                    </div>
                  )}
                </div>
                <h2 className="font-display text-2xl text-ira-deep leading-tight truncate w-full px-2">
                  {session.user.name || "Premium Member"}
                </h2>
                <p className="text-sm font-sans text-ira-deep/60 truncate w-full mb-3">{session.user.email}</p>
                
                {/* Dynamic Skincare Profile Badges */}
                {dbProfile && (
                  <div className="flex flex-wrap gap-2 justify-center pt-2 border-t border-ira-deep/5 w-full">
                    {dbProfile.skin_type && (
                      <span className="text-[10px] tracking-wider uppercase bg-ira-beige/60 text-ira-deep px-3 py-1 rounded-full font-semibold">
                        {dbProfile.skin_type}
                      </span>
                    )}
                    {dbProfile.primary_concern && (
                      <span className="text-[10px] tracking-wider uppercase bg-ira-deep/5 text-ira-deep px-3 py-1 rounded-full font-semibold">
                        {dbProfile.primary_concern}
                      </span>
                    )}
                  </div>
                )}
              </div>

              <nav className="space-y-2 font-sans text-sm">
                <a href="#orders" className="flex items-center gap-3 px-4 py-3 bg-ira-beige/30 text-ira-deep font-semibold rounded-xl transition-colors">
                  <Package size={18} /> Orders
                </a>
                <a href="#analysis" className="flex items-center gap-3 px-4 py-3 text-ira-deep/70 hover:bg-ira-beige/30 hover:text-ira-deep font-semibold rounded-xl transition-colors">
                  <Sparkles size={18} /> Skin Analysis
                </a>
                <LogoutButton />
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 space-y-12">
            
            {/* Orders Section */}
            <section id="orders" className="scroll-mt-32">
              <h3 className="font-display text-3xl text-ira-deep mb-6 flex items-center gap-3">
                <ShoppingBag className="text-ira-warm-tan" size={28} />
                Order History
              </h3>
              {orders.length > 0 ? (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order.id} className="bg-white p-6 rounded-2xl border border-ira-deep/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:shadow-md transition-shadow">
                      <div>
                        <p className="font-semibold text-ira-deep mb-1 font-sans">{order.id}</p>
                        <p className="text-sm text-ira-deep/60 font-sans">{order.date}</p>
                      </div>
                      <div className="flex flex-row sm:flex-col justify-between w-full sm:w-auto items-center sm:items-end">
                        <span className={`text-xs font-semibold px-3 py-1 rounded-full font-sans ${
                          order.status.toLowerCase() === 'completed' || order.status.toLowerCase() === 'delivered' 
                            ? 'bg-green-50 text-green-700' 
                            : 'bg-amber-50 text-amber-700'
                        }`}>
                          {order.status}
                        </span>
                        <span className="font-display text-lg text-ira-deep mt-2">{order.total}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white p-12 rounded-3xl border border-ira-deep/5 text-center">
                  <Package size={48} className="mx-auto text-ira-deep/20 mb-4" />
                  <p className="font-display text-xl text-ira-deep mb-2">No orders yet</p>
                  <p className="text-ira-deep/60 mb-6 font-sans text-sm">When you place an order, it will appear here.</p>
                  <Link href="/shop" className="inline-block text-xs uppercase tracking-widest font-semibold border-b-2 border-ira-deep pb-1 hover:text-ira-warm-tan hover:border-ira-warm-tan transition-colors">
                    Start Shopping
                  </Link>
                </div>
              )}
            </section>

            {/* AI Skin Analysis Section */}
            <section id="analysis" className="scroll-mt-32">
              <h3 className="font-display text-3xl text-ira-deep mb-6 flex items-center gap-3">
                <Sparkles className="text-ira-warm-tan" size={28} />
                Skin Analysis
              </h3>
              
              {latestScan ? (
                <div className="space-y-6">
                  {/* Latest Scan Main Banner */}
                  <div className="bg-ira-deep text-white p-8 rounded-3xl relative overflow-hidden shadow-lg">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                      <div className="space-y-4">
                        <div>
                          <p className="text-white/60 text-xs font-semibold tracking-widest uppercase mb-1 font-sans">
                            Latest Consultation
                          </p>
                          <h4 className="font-display text-4xl">
                            Your Skin Score is <span className="text-ira-blush">{latestScan.skin_score}/100</span>
                          </h4>
                        </div>
                        <p className="text-white/80 max-w-md font-sans text-sm leading-relaxed">
                          {latestScan.analysis_summary || "Scan details are loaded. We recommend checking your personalized routine builder."}
                        </p>
                        <div className="flex flex-wrap gap-4 pt-2">
                          <Link href="/skin-ai" className="inline-flex items-center gap-2 bg-white text-ira-deep px-6 py-3 rounded-full text-xs font-semibold hover:bg-ira-beige transition-colors font-sans shadow-sm">
                            <Sparkles size={14} /> Retake Analysis
                          </Link>
                          <Link href="/routine-builder" className="inline-flex items-center gap-2 bg-white/10 text-white border border-white/20 px-6 py-3 rounded-full text-xs font-semibold hover:bg-white/20 transition-colors font-sans">
                            View Routine
                          </Link>
                        </div>
                      </div>
                      
                      <div className="w-32 h-32 rounded-full border-4 border-ira-blush/30 flex items-center justify-center shrink-0 bg-white/5">
                        <span className="font-display text-5xl text-white">{latestScan.skin_score}</span>
                      </div>
                    </div>
                  </div>

                  {/* Past Scans Progress (WOW factor) */}
                  {pastScans.length > 0 && (
                    <div className="bg-white p-8 rounded-3xl border border-ira-deep/5 space-y-4">
                      <h4 className="font-display text-xl text-ira-deep mb-2 flex items-center gap-2">
                        <Award size={18} className="text-ira-warm-tan" />
                        Skin Progress Tracker
                      </h4>
                      <div className="divide-y divide-ira-deep/5">
                        {pastScans.map((scan, idx) => (
                          <div key={scan.id || idx} className="py-4 flex items-center justify-between first:pt-0 last:pb-0">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-ira-beige/40 flex items-center justify-center font-display text-ira-deep font-semibold text-sm">
                                {scan.skin_score}
                              </div>
                              <div>
                                <p className="text-sm font-semibold text-ira-deep capitalize font-sans">
                                  {scan.primary_concern || "Skin Checkup"}
                                </p>
                                <div className="flex items-center gap-1 text-xs text-ira-deep/50 font-sans">
                                  <Calendar size={12} />
                                  <span>{new Date(scan.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                                </div>
                              </div>
                            </div>
                            <span className="text-xs font-semibold text-ira-deep/70 bg-ira-cream border border-ira-deep/5 px-3 py-1 rounded-full font-sans">
                              Score: {scan.skin_score}/100
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="bg-white p-12 rounded-3xl border border-ira-deep/5 text-center space-y-6">
                  <Sparkles size={48} className="mx-auto text-ira-deep/20" />
                  <div className="max-w-md mx-auto space-y-2">
                    <p className="font-display text-2xl text-ira-deep">No Skin Analysis Yet</p>
                    <p className="text-ira-deep/60 font-sans text-sm leading-relaxed">
                      Unlock clinical-grade visual analysis of your skin concerns and establish a tailored routine with our advanced AI consultation engine.
                    </p>
                  </div>
                  <Link href="/skin-ai" className="inline-flex items-center gap-2 bg-ira-deep text-white px-8 py-4 rounded-full text-xs font-semibold hover:bg-ira-deep/90 transition-colors font-sans shadow-md">
                    <Sparkles size={14} /> Start Free Consultation
                  </Link>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
