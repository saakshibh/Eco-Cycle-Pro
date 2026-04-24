"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import toast from "react-hot-toast";

export default function RecyclerMarketplace() {
  const [items, setItems] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isAdminMode, setIsAdminMode] = useState(false); // Toggle for Delete/Collected options

  const fetchItems = async () => {
    const { data, error } = await supabase
      .from("listings")
      .select("*")
      .order("created_at", { ascending: false });
    
    if (data) setItems(data);
  };

  useEffect(() => { fetchItems(); }, []);

  // --- FUNCTIONALITY: CLAIM ---
  const claimItem = async (id: number) => {
    const { error } = await supabase
      .from("listings")
      .update({ status: "claimed" })
      .eq("id", id);
    
    if (!error) {
      toast.success("Item Claimed! 🚛");
      fetchItems();
    } else {
      toast.error("Claim failed.");
    }
  };

  // --- FUNCTIONALITY: DELETE ---
  const deleteItem = async (id: number) => {
    const { error } = await supabase.from("listings").delete().eq("id", id);
    if (!error) {
      toast.success("Item Deleted");
      fetchItems();
    }
  };

  // --- FUNCTIONALITY: MARK COLLECTED ---
  const markCollected = async (id: number) => {
    const { error } = await supabase
      .from("listings")
      .update({ status: "collected" })
      .eq("id", id);
    
    if (!error) {
      toast.success("Marked as Collected! ♻️");
      fetchItems();
    }
  };

  const filteredItems = items.filter(i => 
    i.title.toLowerCase().includes(searchTerm.toLowerCase()) && 
    (isAdminMode ? true : i.status === "available")
  );

  return (
    <div className="min-h-screen bg-slate-50 p-8 text-slate-900">
      <div className="max-w-6xl mx-auto pt-16">
        
        <header className="mb-12 bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <h1 className="text-5xl font-black italic tracking-tighter mb-2 text-slate-900">MARKETPLACE</h1>
            <p className="text-slate-500 font-bold uppercase text-xs tracking-widest">Live Campus Inventory</p>
          </div>

          <div className="flex gap-4">
            {/* Admin Toggle Button */}
            <button 
              onClick={() => setIsAdminMode(!isAdminMode)}
              className={`px-6 py-3 rounded-2xl font-black text-xs uppercase tracking-widest transition-all ${isAdminMode ? 'bg-red-500 text-white' : 'bg-slate-200 text-slate-600 hover:bg-slate-300'}`}
            >
              {isAdminMode ? "Exit Management" : "Manage Listings"}
            </button>
            
            <input 
              type="text" 
              placeholder="Search..." 
              className="p-4 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all w-64"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => (
            <div key={item.id} className="bg-white border border-slate-200 p-6 rounded-[2.5rem] shadow-xl flex flex-col">
              <div className="relative h-48 bg-slate-100 rounded-[1.8rem] mb-6 overflow-hidden">
                {item.image_url ? (
                  <img src={item.image_url} className="w-full h-full object-cover" alt="" />
                ) : (
                  <div className="flex items-center justify-center h-full text-slate-300 font-black">NO PHOTO</div>
                )}
                <div className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-[10px] font-black uppercase text-emerald-600">
                  {item.status}
                </div>
              </div>

              <h2 className="text-2xl font-black uppercase tracking-tighter mb-1">{item.title}</h2>
              <p className="text-slate-500 font-bold mb-6 text-sm italic">📍 {item.location}</p>

              <div className="mt-auto space-y-3">
                {/* Standard View: Only Claim */}
                {!isAdminMode && item.status === "available" && (
                  <button 
                    onClick={() => claimItem(item.id)}
                    className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black hover:bg-emerald-600 transition-all shadow-lg active:scale-95"
                  >
                    CLAIM FOR PICKUP
                  </button>
                )}

                {/* Management View: Delete & Collected */}
                {isAdminMode && (
                  <div className="grid grid-cols-2 gap-3">
                    <button 
                      onClick={() => markCollected(item.id)}
                      className="bg-emerald-500 text-white py-3 rounded-xl font-black text-xs uppercase hover:bg-emerald-600 transition-all"
                    >
                      Collected
                    </button>
                    <button 
                      onClick={() => deleteItem(item.id)}
                      className="bg-red-100 text-red-600 py-3 rounded-xl font-black text-xs uppercase hover:bg-red-600 hover:text-white transition-all"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}