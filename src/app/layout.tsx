import "./globals.css";
import { Plus_Jakarta_Sans } from "next/font/google";
import type { Metadata, Viewport } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TrustBar from "@/components/TrustBar";
import { Suspense } from "react";

const jakarta = Plus_Jakarta_Sans({ subsets:["latin"], variable:"--font-jakarta", display:"swap" });

export const viewport: Viewport = { width:"device-width", initialScale:1, viewportFit:"cover" };
export const metadata: Metadata = {
  title: { default: "Velgrynd — Frontend Developer", template: "%s — Velgrynd" },
  description: "Portofolio profesional Velgrynd. Frontend Developer & UI Designer yang fokus menciptakan website interaktif dengan performa tinggi menggunakan Next.js dan Tailwind CSS.",
  keywords: ["Frontend Developer", "Web Developer", "Next.js", "React", "Portfolio", "Indonesia"],
  authors: [{ name: "Velgrynd" }],
  creator: "Velgrynd",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://velgrynd-portfolio.vercel.app",
    title: "Velgrynd — Digital Dreams",
    description: "Portofolio profesional Velgrynd. Membangun website interaktif dengan performa tinggi.",
    siteName: "Velgrynd Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Velgrynd — Frontend Developer",
    description: "Web developer spesialis Next.js & UI/UX Design.",
  },
};

export default function RootLayout({ children }:{ children: React.ReactNode }){
  return (
    <html lang="id" className={`${jakarta.variable} scroll-smooth`}>
      <body className="min-h-dvh bg-background text-foreground antialiased selection:bg-violet-500/30 selection:text-white">
        
        {/* Cyber grid + glows */}
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(125%_125%_at_50%_10%,transparent_40%,#1e1b4b_150%)]" />
          <div className="absolute inset-0
            bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)]
            bg-[size:56px_56px] opacity-[.06]" />
            
          {/* Violet Glow Top */}
          <div className="absolute -top-24 left-1/4 h-80 w-[42rem] -translate-x-1/2 rounded-full
            bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.15),transparent_60%)] blur-3xl" />
          
          {/* Fuchsia Glow Bottom */}
          <div className="absolute top-[20%] right-[-10rem] h-96 w-96 rounded-full
            bg-[radial-gradient(circle_at_center,rgba(217,70,239,0.10),transparent_60%)] blur-[120px]" />
        </div>

        <header className="sticky top-0 z-40">
          <Navbar />
        </header>

        <Suspense>
          <div className="mx-auto max-w-7xl px-4 sm:px-6"><TrustBar /></div>
        </Suspense>

        <main id="main" className="relative mx-auto max-w-7xl px-4 sm:px-6 pb-16 pt-6 flex flex-col gap-24">
          {children}
        </main>

        <footer className="border-t border-white/5 bg-zinc-950/50 backdrop-blur-md mt-auto">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-10">
            <Suspense><Footer /></Suspense>
          </div>
        </footer>
      </body>
    </html>
  );
}
