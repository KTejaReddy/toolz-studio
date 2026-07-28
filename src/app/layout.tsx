import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import MobileNavbar from '@/components/MobileNavbar';
import BottomNavigation from '@/components/BottomNavigation';
import Footer from '@/components/Footer';
import GlobalLoader from '@/components/GlobalLoader';
import { Suspense } from 'react';

const geistSans = Geist({
  variable: '--font-sans',
  subsets: ['latin'],
  display: 'swap',
});

const geistMono = Geist_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AI Tools Directory - Discover 317+ AI Tools across 20 Categories',
  description: 'Explore the best and most popular AI tools across 20 categories. Direct links to websites, favicons, custom features lists, and similarities. Curated for developers, creators, and students.',
  keywords: 'AI directory, artificial intelligence, AI tools, ChatGPT, Claude, Gemini, Cursor, video generators, writing assistants',
  robots: 'index, follow',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased bg-zinc-950 text-zinc-50 flex flex-col min-h-screen`}
      >
        
        <GlobalLoader />
        {/* Suspense wrapper around navbar because of useSearchParams hook usage */}
        <Suspense fallback={
          <div className="sticky top-0 z-50 w-full h-16 border-b border-white/10 bg-black/20 backdrop-blur-xl" />
        }>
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
        <BottomNavigation />
      </body>
    </html>
  );
}
