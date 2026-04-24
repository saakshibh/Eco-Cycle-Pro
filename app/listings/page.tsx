"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";

export default function ListingsPage() {
  const [items, setItems] = useState<any[]>([]);

  const fetchItems = async () => {
    const { data } = await supabase.from("listings").select("*").order('created_at', { ascending: false });
    if (data) setItems(data);
  };

  const deleteItem = async (id: number) => {
    const { error } = await supabase.from("listings").delete().eq("id", id);
    if (!error) fetchItems();
  };

  const markAsCollected = async (id: number) => {
    const { error } = await supabase.from("listings").update({ status: "collected" }).eq("id", id);
    if (!error) fetchItems();
  };

  useEffect(() => { fetchItems(); }, []);

  return (
    <div className="min-h-screen bg-[#0f172a] text-white p-10 font-sans">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-black text-emerald-400 mb-8">Admin Inventory Management</h1>
        
        <div className="grid gap-4">
          {items.map((item) => (
            <div key={item.id} className="p-6 bg-slate-900 border border-slate-800 rounded-2xl flex justify-between items-center hover:border-slate-700 transition-all">
              <div>
                <div className="flex items-center gap-3">
                  <h2 className="text-lg font-bold uppercase tracking-tight">{item.title}</h2>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${item.status === 'collected' ? 'bg-blue-500/20 text-blue-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
                    {item.status}
                  </span>
                </div>
                {/* NEW LOCATION LINE BELOW */}
                <p className="text-slate-500 text-sm mt-1">
                  📍 {item.location} • {item.weight}kg • {item.category}
                </p>
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={() => markAsCollected(item.id)}
                  className="bg-slate-800 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-xs font-bold transition-all"
                >
                  Mark Collected
                </button>
                <button 
                  onClick={() => deleteItem(item.id)}
                  className="bg-red-500/10 border border-red-500/50 text-red-500 hover:bg-red-500 hover:text-white px-4 py-2 rounded-lg text-xs font-bold transition-all"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}