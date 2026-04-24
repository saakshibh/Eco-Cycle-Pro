"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../../lib/supabase";
import toast from "react-hot-toast";

export default function MyPickups() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchMyClaims = async () => {
    setLoading(true);
    // Fetching items specifically claimed for pickup
    const { data, error } = await supabase
      .from("listings")
      .select("*")
      .eq("status", "claimed") 
      .order('created_at', { ascending: false });
    
    if (data) setItems(data);
    setLoading(false);
  };

  const markAsCollected = async (id: number) => {
    const { error } = await supabase
      .from("listings")
      .update({ status: "collected" }) 
      .eq("id", id);
    
    if (!error) {
      toast.success("Pickup Confirmed! ♻️", {
        icon: '✅',
        style: { borderRadius: '15px', background: '#0f172a', color: '#fff' }
      });
      fetchMyClaims();
    }
  };

  useEffect(() => { fetchMyClaims(); }, []);

  return (
    <div className="min-h-screen bg-slate-50 p-8 text-slate-900">
      <div className="max-w-4xl mx-auto pt-16">
        
        <header className="mb-12">
          <h1 className="text-5xl font-black italic tracking-tighter mb-2">MY PICKUPS</h1>
          <p className="text-slate-500 font-bold uppercase text-xs tracking-widest flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            Active Collection Queue
          </p>
        </header>

        {loading ? (
          <div className="text-center py-20 font-black text-slate-300 animate-pulse">LOADING YOUR QUEUE...</div>
        ) : items.length === 0 ? (
          <div className="bg-white p-20 rounded-[3rem] text-center border-2 border-dashed border-slate-200">
            <div className="text-6xl mb-4">🚛</div>
            <p className="text-slate-400 font-bold text-lg uppercase tracking-tight">Your pickup list is empty.</p>
            <p className="text-slate-300 text-sm mt-2 font-medium">Head to the Marketplace to claim new e-waste.</p>
          </div>
        ) : (
          <div className="grid gap-6">
            {items.map((item) => (
              <div key={item.id} className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-slate-100 flex flex-col md:flex-row justify-between items-center group transition-all hover:border-emerald-200">
                
                <div className="flex gap-8 items-center w-full">
                   <div className="w-24 h-24 bg-slate-100 rounded-3xl overflow-hidden shrink-0 shadow-inner">
                     {item.image_url ? (
                       <img src={item.image_url} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="item" />
                     ) : (
                       <div className="flex items-center justify-center h-full text-[10px] font-black text-slate-300">NO IMG</div>
                     )}
                   </div>
                   
                   <div>
                     <h2 className="text-2xl font-black uppercase tracking-tighter text-slate-800 leading-tight">{item.title}</h2>
                     <div className="flex items-center gap-3 mt-1">
                        <span className="text-emerald-600 font-black text-sm uppercase italic">📍 {item.location}</span>
                        <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                        <span className="text-slate-400 font-bold text-sm uppercase">{item.weight} KG</span>
                     </div>
                   </div>
                </div>

                <button 
                  onClick={() => markAsCollected(item.id)}
                  className="mt-6 md:mt-0 w-full md:w-auto bg-slate-900 text-white px-10 py-5 rounded-[1.5rem] font-black text-sm uppercase tracking-widest hover:bg-emerald-600 transition-all shadow-lg active:scale-95 shrink-0"
                >
                  Confirm Pickup
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}