import { QuizFlow } from "@/components/quiz/QuizFlow";

export const metadata = {
  title: "Skin Profile Quiz | IRA SKINCARE",
  description: "Take our interactive quiz to discover your personalized skincare routine.",
};

export default function SkinQuizPage() {
  return (
    <main className="min-h-screen pt-32 pb-24 relative overflow-hidden bg-ira-cream">
      {/* Background aesthetic blobs */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-ira-beige/50 to-transparent z-0 pointer-events-none" />
      <div className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] bg-ira-warm-tan/10 rounded-full blur-[120px] z-0 pointer-events-none" />
      <div className="absolute top-[40%] -left-[10%] w-[500px] h-[500px] bg-white/40 rounded-full blur-[100px] z-0 pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-12">
          <h1 className="font-display text-5xl md:text-6xl text-ira-deep mb-4">Discover Your Routine</h1>
          <p className="font-sans text-ira-deep/70 max-w-xl mx-auto">
            Answer a few quick questions to unlock a highly personalized IRA skincare regimen tailored exactly to your skin&apos;s unique chemistry.
          </p>
        </div>

        <QuizFlow />
      </div>
    </main>
  );
}
