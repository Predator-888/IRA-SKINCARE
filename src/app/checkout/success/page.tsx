import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { CheckCircle2, Package, ArrowRight } from "lucide-react";

export const metadata = {
  title: "Order Successful | IRA SKINCARE",
};

export default function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: { session_id: string };
}) {
  const sessionId = searchParams.session_id;

  return (
    <main className="min-h-screen pt-32 pb-24 bg-ira-cream">
      <div className="container mx-auto px-6 md:px-12 max-w-2xl text-center">
        <div className="w-24 h-24 bg-ira-sage/10 text-ira-sage rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
          <CheckCircle2 size={48} />
        </div>
        
        <h1 className="font-display text-4xl md:text-5xl text-ira-deep mb-4">
          Thank you for your order!
        </h1>
        
        <p className="font-sans text-ira-deep/70 mb-8 text-lg">
          Your payment was successful and your beautiful skin journey is about to begin. We&apos;ve sent a confirmation email with your order details.
        </p>

        {sessionId && (
          <div className="bg-white p-4 rounded-lg border border-ira-deep/10 text-sm text-ira-deep/50 mb-8 max-w-md mx-auto truncate">
            Order ID: {sessionId}
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/account">
            <Button variant="primary" className="w-full sm:w-auto flex items-center gap-2">
              <Package size={18} /> View My Orders
            </Button>
          </Link>
          <Link href="/shop">
            <Button variant="outline" className="w-full sm:w-auto flex items-center gap-2">
              Continue Shopping <ArrowRight size={18} />
            </Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
