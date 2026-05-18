import { Metadata } from "next";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import Image from "next/image";
import { Package, Sparkles, Settings } from "lucide-react";
import Link from "next/link";
import { LogoutButton } from "@/components/auth/LogoutButton";

export const metadata: Metadata = {
  title: "My Account | IRA SKINCARE",
  description: "Manage your profile, orders, and skin analysis history.",
};

export default async function AccountPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  // Mock data for display purposes
  const mockOrders = [
    { id: "#ORD-1092", date: "May 12, 2026", status: "Delivered", total: "$84.00" },
    { id: "#ORD-0842", date: "Apr 04, 2026", status: "Delivered", total: "$120.00" },
  ];

  return (
    <div className="bg-ira-cream min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Sidebar */}
          <aside className="w-full md:w-1/4 shrink-0">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-ira-deep/5 sticky top-24">
              <div className="flex flex-col items-center text-center mb-8">
                <div className="w-24 h-24 rounded-full bg-ira-beige overflow-hidden relative mb-4">
                  {session.user?.image ? (
                    <Image src={session.user.image} alt={session.user.name || "User"} fill className="object-cover" />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-3xl text-ira-deep/50 font-display">
                      {session.user?.name?.[0]?.toUpperCase() || session.user?.email?.[0]?.toUpperCase()}
                    </div>
                  )}
                </div>
                <h2 className="font-display text-2xl text-ira-deep">{session.user?.name || "Premium Member"}</h2>
                <p className="text-sm font-sans text-ira-deep/60 truncate w-full">{session.user?.email}</p>
              </div>

              <nav className="space-y-2">
                <a href="#orders" className="flex items-center gap-3 px-4 py-3 bg-ira-beige/30 text-ira-deep font-medium rounded-xl transition-colors">
                  <Package size={18} /> Orders
                </a>
                <a href="#analysis" className="flex items-center gap-3 px-4 py-3 text-ira-deep/70 hover:bg-ira-beige/30 hover:text-ira-deep font-medium rounded-xl transition-colors">
                  <Sparkles size={18} /> Skin Analysis
                </a>
                <a href="#settings" className="flex items-center gap-3 px-4 py-3 text-ira-deep/70 hover:bg-ira-beige/30 hover:text-ira-deep font-medium rounded-xl transition-colors">
                  <Settings size={18} /> Settings
                </a>
                <LogoutButton />
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1 space-y-12">
            <section id="orders">
              <h3 className="font-display text-3xl text-ira-deep mb-6">Order History</h3>
              {mockOrders.length > 0 ? (
                <div className="space-y-4">
                  {mockOrders.map((order) => (
                    <div key={order.id} className="bg-white p-6 rounded-2xl border border-ira-deep/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div>
                        <p className="font-medium text-ira-deep mb-1">Order {order.id}</p>
                        <p className="text-sm text-ira-deep/60">{order.date}</p>
                      </div>
                      <div className="flex flex-row sm:flex-col justify-between w-full sm:w-auto items-center sm:items-end">
                        <span className="text-sm font-medium bg-green-50 text-green-700 px-3 py-1 rounded-full">{order.status}</span>
                        <span className="font-display text-lg text-ira-deep mt-2">{order.total}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="bg-white p-12 rounded-2xl border border-ira-deep/5 text-center">
                  <Package size={48} className="mx-auto text-ira-deep/20 mb-4" />
                  <p className="font-display text-xl text-ira-deep mb-2">No orders yet</p>
                  <p className="text-ira-deep/60 mb-6">When you place an order, it will appear here.</p>
                  <Link href="/shop" className="text-sm uppercase tracking-widest border-b-2 border-ira-deep pb-1 hover:text-ira-warm-tan hover:border-ira-warm-tan transition-colors">
                    Start Shopping
                  </Link>
                </div>
              )}
            </section>

            <section id="analysis">
              <h3 className="font-display text-3xl text-ira-deep mb-6">Skin Analysis</h3>
              <div className="bg-ira-deep text-white p-8 rounded-3xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                  <div>
                    <p className="text-white/70 text-sm font-medium tracking-widest uppercase mb-2">Latest Results</p>
                    <h4 className="font-display text-4xl mb-4">Your Skin Score is <span className="text-ira-warm-tan">85/100</span></h4>
                    <p className="text-white/80 max-w-md mb-6">Your most recent analysis showed slight texture and mild dehydration. We recommend continuing your Hydrating Routine.</p>
                    <Link href="/skin-ai" className="inline-flex items-center gap-2 bg-white text-ira-deep px-6 py-3 rounded-full text-sm font-medium hover:bg-ira-beige transition-colors">
                      <Sparkles size={16} /> Retake Analysis
                    </Link>
                  </div>
                  <div className="w-32 h-32 rounded-full border-4 border-ira-warm-tan/30 flex items-center justify-center shrink-0">
                    <span className="font-display text-5xl text-white">85</span>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
