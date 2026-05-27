import type { Metadata } from "next";
import { Cormorant_Garamond, Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "600"],
  variable: "--font-cormorant",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-playfair",
});

const dmsans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-dmsans",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://ira-skincare.vercel.app'),
  title: "IRA SKINCARE | Premium AI-Powered Skincare",
  description: "Experience our advanced AI-powered skin analysis and discover a deeply personalized, premium skincare routine tailored to your unique biology.",
  openGraph: {
    title: "IRA SKINCARE | Premium AI-Powered Skincare",
    description: "Bridging the gap between luxury, affordability, and artificial intelligence.",
    url: 'https://ira-skincare.vercel.app',
    siteName: 'IRA SKINCARE',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IRA SKINCARE | Premium AI-Powered Skincare',
    description: 'Bridging the gap between luxury, affordability, and artificial intelligence.',
  },
  verification: {
    google: 'is9yCT-JMnMFY9EYh2rX1RziCvwxUbswhumWGeHkHpQ',
  },
};

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { ChatBot } from "@/components/ui/ChatBot";
import { AuthProvider } from "@/components/providers/AuthProvider";
import { PostHogProvider } from "@/components/providers/PostHogProvider";
import { Analytics } from "@vercel/analytics/react";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${cormorant.variable} ${playfair.variable} ${dmsans.variable} font-sans bg-ira-cream text-ira-deep antialiased selection:bg-ira-blush selection:text-ira-deep min-h-screen flex flex-col`}
      >
        <PostHogProvider>
          <AuthProvider>
            <Navbar />
            <main className="flex-1">{children}</main>
            <CartDrawer />
            <ChatBot />
            <Footer />
          </AuthProvider>
        </PostHogProvider>
        <Analytics />
        <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
