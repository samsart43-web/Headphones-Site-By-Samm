import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sony WH-1000XM6 | Silence, perfected.",
  description: "Flagship wireless noise cancelling, re‑engineered for a world that never stops.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="grain" />
        <div className="fixed bottom-10 left-10 z-[60] flex items-center gap-4 group cursor-default mix-blend-difference">
          <div className="w-8 h-[1px] bg-white/20 group-hover:w-12 group-hover:bg-accent-cyan transition-all duration-700 ease-in-out" />
          <span className="text-[10px] uppercase tracking-[0.6em] text-white/30 group-hover:text-white transition-colors duration-700 font-light">
            Design & Code : <span className="font-bold">Samm</span>
          </span>
        </div>
        {children}
      </body>
    </html>
  );
}
