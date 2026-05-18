"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, Upload, Sparkles, AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/Button";
import Image from "next/image";
import { AnalysisDashboard } from "./AnalysisDashboard";
import { usePostHog } from "posthog-js/react";

export function CameraCapture() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [analysisResult, setAnalysisResult] = useState<any | null>(null);
  const [error, setError] = useState<string | null>(null);
  const posthog = usePostHog();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) {
      if (selected.size > 5 * 1024 * 1024) {
        setError("File size must be under 5MB.");
        return;
      }
      setFile(selected);
      setPreviewUrl(URL.createObjectURL(selected));
      setError(null);
    }
  };

  const handleAnalyze = async () => {
    if (!file) return;

    posthog?.capture('AI Analysis Started');

    try {
      setIsAnalyzing(true);
      setError(null);

      // Convert image to Base64 in the browser
      const base64Promise = new Promise<{ base64Data: string; mimeType: string }>((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          if (reader.result) {
            resolve({
              base64Data: (reader.result as string).split(',')[1],
              mimeType: file.type
            });
          } else {
            reject(new Error("Failed to read image file."));
          }
        };
        reader.onerror = () => reject(new Error("Failed to read image file."));
        reader.readAsDataURL(file);
      });

      const { base64Data, mimeType } = await base64Promise;

      // Call our API Route to process with Gemini
      const response = await fetch('/api/analyze-skin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ base64Data, mimeType }),
      });

      if (!response.ok) {
        throw new Error("Failed to analyze image. Please check API keys.");
      }

      const result = await response.json();
      posthog?.capture('AI Analysis Completed');
      setAnalysisResult(result);

    } catch (err: unknown) {
      console.error(err);
      const errorObj = err as Error;
      setError(errorObj.message || "An unexpected error occurred.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  if (analysisResult) {
    return <AnalysisDashboard result={analysisResult} onReset={() => {
      setFile(null);
      setPreviewUrl(null);
      setAnalysisResult(null);
    }} />;
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
        {isAnalyzing ? (
          <motion.div
            key="analyzing"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-20 text-center"
          >
            <div className="relative w-32 h-32 mb-8 flex items-center justify-center">
              <div className="absolute inset-0 border-4 border-ira-beige rounded-full" />
              <motion.div 
                className="absolute inset-0 border-4 border-ira-deep border-t-transparent rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
              />
              <Sparkles className="text-ira-deep" size={32} />
            </div>
            <h2 className="font-display text-3xl text-ira-deep mb-2">Analyzing Your Skin</h2>
            <p className="font-sans text-ira-deep/60">Our AI is mapping your texture, tone, and hydration levels...</p>
          </motion.div>
        ) : (
          <motion.div
            key="capture"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white rounded-2xl shadow-xl overflow-hidden border border-ira-deep/5"
          >
            <div className="p-8 md:p-12 text-center">
              <h2 className="font-display text-3xl text-ira-deep mb-4">Let&apos;s see your skin</h2>
              <p className="font-sans text-ira-deep/70 mb-8 max-w-md mx-auto">
                For the best results, take a photo in natural, even lighting without makeup or glasses. Your photo is processed securely and deleted immediately.
              </p>

              {previewUrl ? (
                <div className="space-y-6">
                  <div className="relative w-48 h-64 mx-auto rounded-xl overflow-hidden shadow-md">
                    <Image src={previewUrl} alt="Skin Preview" fill className="object-cover" />
                  </div>
                  <div className="flex gap-4 justify-center">
                    <Button variant="outline" onClick={() => setPreviewUrl(null)}>
                      <RefreshCw className="mr-2" size={16} /> Retake
                    </Button>
                    <Button variant="primary" onClick={handleAnalyze}>
                      <Sparkles className="mr-2" size={16} /> Analyze Now
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <input
                    type="file"
                    accept="image/*"
                    capture="user"
                    className="hidden"
                    ref={cameraInputRef}
                    onChange={handleFileChange}
                  />
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                  />
                  <Button variant="primary" size="lg" onClick={() => cameraInputRef.current?.click()}>
                    <Camera className="mr-2" size={20} /> Take a Selfie
                  </Button>
                  <Button variant="outline" size="lg" onClick={() => fileInputRef.current?.click()}>
                    <Upload className="mr-2" size={20} /> Upload Photo
                  </Button>
                </div>
              )}

              {error && (
                <div className="mt-6 flex items-center justify-center gap-2 text-red-500 bg-red-50 p-3 rounded-md font-sans text-sm">
                  <AlertCircle size={16} /> {error}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
