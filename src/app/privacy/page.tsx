export const metadata = {
  title: "Privacy Policy | IRA SKINCARE",
  description: "Privacy Policy for IRA Skincare.",
};

export default function PrivacyPage() {
  return (
    <div className="bg-ira-cream min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-display text-ira-deep mb-8">Privacy Policy</h1>
        <div className="prose prose-lg text-ira-deep/80 font-sans">
          <p>
            At IRA Skincare, we are committed to protecting your privacy and ensuring that your personal data is handled safely and responsibly.
            We do not store your skin analysis images; they are processed temporarily and discarded immediately.
          </p>
        </div>
      </div>
    </div>
  );
}