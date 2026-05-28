"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/Button";
import { Mail, AlertCircle, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function LoginForm() {
  const [activeTab, setActiveTab] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);

    try {
      const result = await signIn("email", { 
        email, 
        redirect: false,
        callbackUrl: '/account'
      });
      
      if (result?.error) {
        setErrorMsg(result.error === "EmailSignin" ? "Failed to send verification email. Please check your setup." : result.error);
      } else {
        setIsSuccess(true);
      }
    } catch {
      setErrorMsg("An unexpected error occurred. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignIn = () => {
    signIn("google", { callbackUrl: '/account' });
  };

  return (
    <div className="space-y-8">
      {/* Interactive Tab Switcher */}
      {!isSuccess && (
        <div className="relative p-1 bg-ira-beige/40 rounded-full flex items-center border border-ira-deep/5">
          <button
            type="button"
            onClick={() => { setActiveTab("signin"); setErrorMsg(null); }}
            className={`relative z-10 flex-1 py-2 text-sm font-sans font-medium transition-colors rounded-full text-center ${
              activeTab === "signin" ? "text-ira-deep" : "text-ira-deep/50 hover:text-ira-deep"
            }`}
          >
            Sign In
            {activeTab === "signin" && (
              <motion.span
                layoutId="activeTabPill"
                className="absolute inset-0 bg-white rounded-full -z-10 shadow-sm border border-ira-deep/5"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </button>
          <button
            type="button"
            onClick={() => { setActiveTab("signup"); setErrorMsg(null); }}
            className={`relative z-10 flex-1 py-2 text-sm font-sans font-medium transition-colors rounded-full text-center ${
              activeTab === "signup" ? "text-ira-deep" : "text-ira-deep/50 hover:text-ira-deep"
            }`}
          >
            Sign Up
            {activeTab === "signup" && (
              <motion.span
                layoutId="activeTabPill"
                className="absolute inset-0 bg-white rounded-full -z-10 shadow-sm border border-ira-deep/5"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </button>
        </div>
      )}

      <AnimatePresence mode="wait">
        {isSuccess ? (
          /* High-Fidelity Magic Link Success Screen */
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="text-center p-8 bg-green-50/50 border border-green-200/50 rounded-2xl space-y-6"
          >
            <div className="mx-auto w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-600 animate-pulse">
              <CheckCircle2 size={36} />
            </div>
            <div className="space-y-2">
              <h3 className="font-display text-2xl text-ira-deep">Check Your Inbox</h3>
              <p className="text-sm font-sans text-ira-deep/75 max-w-sm mx-auto leading-relaxed">
                We sent a secure, passwordless magic link to <span className="font-semibold text-ira-deep">{email}</span>. Click the link to log in instantly.
              </p>
            </div>
            <div className="pt-2 text-xs font-sans text-ira-deep/50 border-t border-green-200/30">
              Didn&apos;t receive it? Check your spam folder or try again in a few minutes.
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsSuccess(false)}
              className="mt-2"
            >
              Back to Sign In
            </Button>
          </motion.div>
        ) : (
          /* Form Content with sliding / fade transitions */
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-display text-ira-deep">
                {activeTab === "signin" ? "Welcome Back" : "Create Account"}
              </h2>
              <p className="text-sm font-sans text-ira-deep/60 max-w-xs mx-auto">
                {activeTab === "signin" 
                  ? "Sign in to access your AI skin analysis and personalized routines."
                  : "Join IRA Skincare to unlock custom routines, skin progress metrics, and exclusive drops."
                }
              </p>
            </div>

            <form onSubmit={handleEmailSignIn} className="space-y-4">
              <div className="relative group">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full bg-ira-cream border border-ira-deep/10 rounded-full px-6 py-4 text-sm text-ira-deep placeholder-ira-deep/30 focus:outline-none focus:border-ira-warm-tan/60 focus:ring-1 focus:ring-ira-warm-tan/40 transition-all font-sans"
                />
              </div>

              {errorMsg && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-3 bg-red-50/80 border border-red-100 rounded-xl text-xs font-sans text-red-600 flex items-center gap-2"
                >
                  <AlertCircle size={16} className="shrink-0" />
                  <span>{errorMsg}</span>
                </motion.div>
              )}

              <Button 
                type="submit" 
                variant="primary" 
                className="w-full flex items-center justify-center gap-2 shadow-md py-4 rounded-full"
                disabled={isLoading}
              >
                {isLoading ? (
                  <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <Mail size={18} />
                    <span>{activeTab === "signin" ? "Send Magic Link" : "Join Skincare Routine"}</span>
                  </>
                )}
              </Button>
            </form>

            <div className="relative flex items-center justify-center py-2">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-ira-deep/10"></div>
              </div>
              <span className="relative bg-white px-4 text-xs font-semibold uppercase tracking-widest text-ira-deep/40 font-sans">
                Or
              </span>
            </div>

            <Button 
              type="button" 
              variant="outline" 
              className="w-full relative flex items-center justify-center gap-3 py-4 rounded-full border border-ira-deep/10 bg-white hover:bg-ira-cream"
              onClick={handleGoogleSignIn}
            >
              <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
                <path
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  fill="#4285F4"
                />
                <path
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  fill="#34A853"
                />
                <path
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  fill="#FBBC05"
                />
                <path
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  fill="#EA4335"
                />
              </svg>
              <span>Continue with Google</span>
            </Button>

            {activeTab === "signup" && (
              <p className="text-center text-xs font-sans text-ira-deep/45 leading-relaxed pt-2">
                By signing up, you agree to our Terms of Service and Privacy Policy. We analyze your parameters strictly under GDPR guidance.
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
