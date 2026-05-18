export const metadata = {
  title: "Terms of Service | IRA SKINCARE",
  description: "Terms of Service for IRA Skincare.",
};

export default function TermsPage() {
  return (
    <div className="bg-ira-cream min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-display text-ira-deep mb-8">Terms of Service</h1>
        <div className="prose prose-lg text-ira-deep/80 font-sans">
          <p>
            Welcome to IRA Skincare. By using our website and services, you agree to these Terms of Service. 
            The skin analysis tool is provided for informational purposes only and is not a substitute for professional medical advice.
          </p>
        </div>
      </div>
    </div>
  );
}