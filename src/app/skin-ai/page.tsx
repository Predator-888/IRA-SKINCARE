import { CameraCapture } from "@/components/ai/CameraCapture";

export const metadata = {
  title: "AI Skin Analysis | IRA SKINCARE",
  description: "Upload a selfie to receive a personalized, AI-driven skincare routine.",
};

export default function SkinAIPage() {
  return (
    <main className="min-h-screen pt-32 pb-24 relative overflow-hidden bg-ira-cream">
      {/* Background aesthetic blobs */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-ira-beige/50 to-transparent z-0 pointer-events-none" />
      <div className="absolute top-[20%] -right-[10%] w-[600px] h-[600px] bg-ira-blush/10 rounded-full blur-[120px] z-0 pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-12">
          <h1 className="font-display text-5xl md:text-6xl text-ira-deep mb-4">AI Skin Analysis</h1>
          <p className="font-sans text-ira-deep/70 max-w-xl mx-auto">
            Experience the future of dermatology. Our advanced vision model scans your skin&apos;s texture, tone, and hydration to curate the perfect regimen.
          </p>
        </div>

        <CameraCapture />
      </div>
    </main>
  );
}
