import type { Metadata } from "next";
import { Cormorant_Garamond, Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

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
  title: "IRA SKINCARE | Premium Skincare for You",
  description: "Experience our AI-powered skin analysis and personalized product guidance. Bridging the gap between luxury and affordability.",
};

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
        {children}
      </body>
    </html>
  );
}
