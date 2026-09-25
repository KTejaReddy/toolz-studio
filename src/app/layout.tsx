import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import MobileNavbar from "@/components/MobileNavbar";
import Footer from "@/components/Footer";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/site";
import { toolCount, categoryCount, mostRecentVerificationDate, formatVerificationDate } from "@/lib/data";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — ${toolCount} Free & Verified AI Tools across ${categoryCount} Categories`,
    template: `%s | ${SITE_NAME}`,
  },
  applicationName: SITE_NAME,
  description: `Explore ${toolCount} AI tools with verified free access across ${categoryCount} categories. Every listing is checked against its official website — real descriptions, honest free-tier details, no inflated counts.`,
  keywords: [
    "Toolz Studio",
    "free AI tools",
    "AI tools directory",
    "freemium AI tools",
    "open source AI tools",
    "verified AI directory",
    "ChatGPT",
    "Claude",
    "Gemini",
  ],
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    url: "/",
    title: `${SITE_NAME} — ${toolCount} Free & Verified AI Tools`,
    description: `${toolCount} AI tools across ${categoryCount} categories, each verified for genuine free access against its official website. Last checked ${formatVerificationDate(mostRecentVerificationDate)}.`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — ${toolCount} Free & Verified AI Tools`,
    description: SITE_TAGLINE,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#09090b",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-zinc-950 text-zinc-50 flex flex-col min-h-screen`}>
        <Suspense fallback={<div className="sticky top-0 z-50 w-full h-16 border-b border-white/10 bg-black/20 backdrop-blur-xl" />}>
          <div className="hidden md:block">
            <Navbar />
          </div>
          <div className="md:hidden">
            <MobileNavbar />
          </div>
        </Suspense>

        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 z-10 relative">
          {children}
        </main>

        <Footer />
      </body>
    </html>
  );
}

import { Suspense } from "react";
