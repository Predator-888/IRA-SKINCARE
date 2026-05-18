export const metadata = {
  title: "FAQ | IRA SKINCARE",
  description: "Frequently asked questions about IRA Skincare.",
};

export default function FAQPage() {
  return (
    <div className="bg-ira-cream min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 md:px-12 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-display text-ira-deep mb-12 text-center">Frequently Asked Questions</h1>
        
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-2xl border border-ira-deep/5 shadow-sm">
            <h3 className="text-xl font-display text-ira-deep mb-2">How accurate is the AI skin analysis?</h3>
            <p className="font-sans text-ira-deep/70">Our AI model is trained on thousands of dermatological images to accurately assess texture, tone, and hydration. However, it is a cosmetic tool and not a substitute for professional medical advice.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-ira-deep/5 shadow-sm">
            <h3 className="text-xl font-display text-ira-deep mb-2">Are your products cruelty-free?</h3>
            <p className="font-sans text-ira-deep/70">Yes. We never test on animals, and we strictly source ingredients from suppliers who share our commitment to ethical practices.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-ira-deep/5 shadow-sm">
            <h3 className="text-xl font-display text-ira-deep mb-2">What is your return policy?</h3>
            <p className="font-sans text-ira-deep/70">We offer a 30-day money-back guarantee. If you are not satisfied with your routine, contact our support team for a full refund.</p>
          </div>
          <div className="bg-white p-8 rounded-2xl border border-ira-deep/5 shadow-sm">
            <h3 className="text-xl font-display text-ira-deep mb-2">Is my data secure?</h3>
            <p className="font-sans text-ira-deep/70">Absolutely. Any photos taken for the AI analysis are processed dynamically and are never stored in any database. We take your privacy very seriously.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
