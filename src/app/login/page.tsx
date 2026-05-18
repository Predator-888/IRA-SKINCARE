import { Metadata } from "next";
import { LoginForm } from "@/components/auth/LoginForm";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Log In | IRA SKINCARE",
  description: "Log in to your IRA Skincare account.",
};

export default async function LoginPage() {
  const session = await getServerSession(authOptions);
  
  if (session) {
    redirect("/account");
  }

  return (
    <div className="min-h-screen bg-ira-cream pt-32 pb-24 flex items-center justify-center">
      <div className="container mx-auto px-6">
        <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-ira-deep/5">
          <div className="p-8 sm:p-12 text-center">
            <h1 className="text-3xl font-display text-ira-deep mb-2">Welcome Back</h1>
            <p className="text-ira-deep/60 font-sans mb-8">
              Sign in to access your AI skin analysis and personalized routines.
            </p>
            <LoginForm />
          </div>
        </div>
      </div>
    </div>
  );
}
