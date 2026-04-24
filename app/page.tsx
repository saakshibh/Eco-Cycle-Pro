"use client";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-emerald-100">
      
      {/* 1. HERO SECTION (Navigation is now handled by the Universal Layout) */}
      <main className="max-w-5xl mx-auto px-6 pt-32 pb-32 text-center">
        <div className="inline-block px-4 py-1.5 mb-8 bg-emerald-50 border border-emerald-100 rounded-full">
          <span className="text-xs font-black uppercase tracking-[0.2em] text-emerald-600">
            Campus E-Waste Revolution
          </span>
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-8">
          The Smart Way to <br />
          <span className="text-emerald-500">Recycle on Campus.</span>
        </h1>
        
        <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed mb-12 font-medium">
          Connecting engineering colleges with certified recyclers. 
          List your e-waste, track your environmental impact, and earn sustainability badges.
        </p>

        {/* PRIMARY ACTION (Only one main button now) */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <Link href="/recycler" className="group relative w-full md:w-auto">
            <div className="absolute -inset-1 bg-emerald-400 rounded-3xl blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <button className="relative w-full md:w-80 bg-slate-900 text-white px-10 py-6 rounded-3xl font-black text-xl shadow-2xl hover:bg-emerald-600 transition-all active:scale-95">
              Recycler Login
            </button>
          </Link>
        </div>
      </main>

      {/* 2. FEATURES SECTION */}
      <section className="bg-slate-50 border-y border-slate-100 py-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="text-center">
            <div className="text-5xl mb-6">📸</div>
            <h3 className="font-black text-xl uppercase mb-3">Cloud Inventory</h3>
            <p className="text-slate-500 font-medium">Instant photo uploads and item descriptions stored securely in the cloud.</p>
          </div>
          <div className="text-center">
            <div className="text-5xl mb-6">📊</div>
            <h3 className="font-black text-xl uppercase mb-3">Impact Analytics</h3>
            <p className="text-slate-500 font-medium">Visualize your contribution to the environment through real-time data.</p>
          </div>
          <div className="text-center">
            <div className="text-5xl mb-6">🎖️</div>
            <h3 className="font-black text-xl uppercase mb-3">Eco-Badges</h3>
            <p className="text-slate-500 font-medium">Get recognized for your sustainability efforts with unlockable badges.</p>
          </div>
        </div>
      </section>

      {/* 3. FOOTER */}
      <footer className="py-16 text-center">
        <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
          Sustainable Campus Management © 2026
        </p>
      </footer>
    </div>
  );
}