

export const metadata = {
  title: "About Us | IRA SKINCARE",
  description: "Learn about the mission and science behind IRA Skincare.",
};

export default function AboutPage() {
  return (
    <div className="bg-ira-cream min-h-screen pt-32 pb-24">
      <div className="container mx-auto px-6 md:px-12 max-w-4xl">
        <h1 className="text-4xl md:text-6xl font-display text-ira-deep mb-8 text-center">Our Story</h1>
        <div className="aspect-[21/9] relative bg-ira-beige rounded-2xl overflow-hidden mb-12">
          <div className="absolute inset-0 bg-ira-deep/10 mix-blend-multiply" />
        </div>
        <div className="prose prose-lg text-ira-deep/80 font-sans mx-auto">
          <p className="text-xl text-ira-deep mb-8 text-center font-medium">
            Bridging the gap between luxury, affordability, and artificial intelligence.
          </p>
          <p className="mb-6">
            At IRA, we believe that premium skincare should not be a privilege reserved for the few. For too long, the industry has forced consumers to choose between ineffective, mass-market formulas and exorbitantly priced luxury treatments.
          </p>
          <h2 className="text-2xl font-display text-ira-deep mt-12 mb-4">The Science of You</h2>
          <p className="mb-6">
            No two skin profiles are exactly alike. That&apos;s why we integrated advanced computer vision and artificial intelligence to analyze your unique dermal structure, hydration levels, and texture.
          </p>
          <p>
            By combining clinically proven active ingredients with personalized AI diagnostics, IRA delivers exactly what your skin needs, when it needs it.
          </p>
        </div>
      </div>
    </div>
  );
}
