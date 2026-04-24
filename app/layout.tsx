import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Toaster position="top-right" />
        
        {/* THE FLOATING NAV BAR */}
        <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-slate-900/90 backdrop-blur-md border border-slate-700 px-8 py-4 rounded-full shadow-2xl flex items-center gap-6 print:hidden">
          <Link href="/" className="text-[10px] font-black uppercase tracking-widest text-emerald-400 hover:text-white transition-all">
            Home
          </Link>
          
          <div className="w-[1px] h-4 bg-slate-700"></div>

          <Link href="/dashboard" className="text-[10px] font-black uppercase tracking-widest text-slate-300 hover:text-emerald-400 transition-all">
            Dashboard
          </Link>

          <Link href="/sell" className="text-[10px] font-black uppercase tracking-widest text-slate-300 hover:text-emerald-400 transition-all">
            Post Scrap
          </Link>

          <Link href="/recycler" className="text-[10px] font-black uppercase tracking-widest text-slate-300 hover:text-emerald-400 transition-all">
            Marketplace
          </Link>

          {/* --- THE MISSING LINK --- */}
          <Link href="/recycler/my-pickups" className="text-[10px] font-black uppercase tracking-widest text-slate-300 hover:text-emerald-400 transition-all">
            My Pickups
          </Link>
        </nav>

        <main className="pt-24">
          {children}
        </main>
      </body>
    </html>
  );
}