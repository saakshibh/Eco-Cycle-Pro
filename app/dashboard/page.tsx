"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function AnalyticsDashboard() {
  const [stats, setStats] = useState({ totalKg: 0, activeCount: 0, claimedCount: 0 });
  const [regionalData, setRegionalData] = useState<{location: string, weight: number}[]>([]);

  useEffect(() => {
    const fetchStats = async () => {
      const { data } = await supabase.from("listings").select("weight, status, location");
      if (data) {
        // 1. Basic Stats
        const totalKg = data.reduce((acc, item) => acc + (Number(item.weight) || 0), 0);
        const activeCount = data.filter(i => i.status === "available").length;
        const claimedCount = data.filter(i => i.status === "collected").length;
        setStats({ totalKg, activeCount, claimedCount });

        // 2. Regional/District Logic
        const locationMap: { [key: string]: number } = {};
        data.forEach(item => {
          const loc = item.location || "Unknown";
          locationMap[loc] = (locationMap[loc] || 0) + (Number(item.weight) || 0);
        });
        
        const formattedData = Object.keys(locationMap).map(key => ({
          location: key,
          weight: locationMap[key]
        })).sort((a, b) => b.weight - a.weight);
        
        setRegionalData(formattedData);
      }
    };
    fetchStats();
  }, []);

  const getBadge = () => {
    if (stats.totalKg >= 100) return { name: "Sustainability Legend", icon: "🏆", color: "text-yellow-400", bg: "bg-yellow-400/10", border: "border-yellow-400/50" };
    if (stats.totalKg >= 20) return { name: "Green Warrior", icon: "🛡️", color: "text-emerald-400", bg: "bg-emerald-400/10", border: "border-emerald-400/50" };
    return { name: "Eco-Seedling", icon: "🌱", color: "text-blue-400", bg: "bg-blue-400/10", border: "border-blue-400/50" };
  };

  const badge = getBadge();

  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-10 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="flex justify-between items-end mb-12">
          <div>
            <h1 className="text-6xl font-black text-emerald-400 italic tracking-tighter">ANALYTICS</h1>
            <p className="text-slate-500 font-bold uppercase text-xs tracking-[0.3em] mt-2">Regional Waste Intelligence</p>
          </div>
          <div className="text-right">
             <p className="text-slate-400 text-xs font-black uppercase mb-1">Status</p>
             <span className="bg-emerald-500/20 text-emerald-400 px-4 py-1 rounded-full text-[10px] font-black border border-emerald-500/30">LIVE SYSTEM</span>
          </div>
        </div>

        {/* Badge & Stats Grid (Same as before but tighter) */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-12">
          <div className={`col-span-1 lg:col-span-2 p-8 rounded-[2.5rem] border-2 ${badge.border} ${badge.bg} flex items-center gap-6`}>
            <div className="text-6xl">{badge.icon}</div>
            <div>
              <h2 className={`text-3xl font-black uppercase italic ${badge.color}`}>{badge.name}</h2>
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">Global Impact Rank</p>
            </div>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] text-center">
            <h2 className="text-4xl font-black text-white">{stats.totalKg}kg</h2>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-2">Diverted</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] text-center">
            <h2 className="text-4xl font-black text-white">{stats.claimedCount}</h2>
            <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-2">Completed</p>
          </div>
        </div>

        {/* NEW: REGIONAL DISTRIBUTION / MAP VIEW */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Left: District Breakdown List */}
          <div className="lg:col-span-1 bg-slate-900/50 border border-slate-800 p-8 rounded-[3rem]">
            <h3 className="text-lg font-black italic mb-6 uppercase tracking-tighter">District Leaderboard</h3>
            <div className="space-y-6">
              {regionalData.map((data, index) => (
                <div key={index} className="flex justify-between items-center">
                  <div>
                    <p className="text-xs font-black text-slate-500 uppercase tracking-widest">Region {index + 1}</p>
                    <p className="text-lg font-bold text-white leading-none">{data.location}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-black text-emerald-400">{data.weight}kg</p>
                    <div className="w-20 h-1 bg-slate-800 rounded-full mt-1 overflow-hidden">
                      <div 
                        className="h-full bg-emerald-500" 
                        style={{ width: `${(data.weight / stats.totalKg) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual "Heatmap" Representation */}
          <div className="lg:col-span-2 bg-emerald-500/5 border border-emerald-500/20 p-10 rounded-[3rem] relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-lg font-black italic mb-2 uppercase tracking-tighter text-emerald-400">Waste Intensity Map</h3>
              <p className="text-slate-500 text-xs font-medium mb-10 italic">Visualizing hotspots across campus sectors</p>
              
              <div className="flex flex-wrap gap-4">
                {regionalData.map((data, index) => (
                  <div 
                    key={index} 
                    className="bg-slate-900 border border-slate-700 p-6 rounded-[2rem] flex flex-col items-center justify-center min-w-[140px]"
                    style={{ 
                      transform: `scale(${0.8 + (data.weight / stats.totalKg)})`,
                      opacity: 0.5 + (data.weight / stats.totalKg) * 0.5
                    }}
                  >
                    <span className="text-2xl mb-2">📍</span>
                    <span className="text-xs font-black uppercase text-slate-400">{data.location}</span>
                    <span className="text-lg font-black text-white">{data.weight}kg</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Decorative Background Grid */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#10b981 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
          </div>

        </div>

      </div>
    </div>
  );
}