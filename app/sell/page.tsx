"use client";
import { useState } from "react";
import { supabase } from "../../lib/supabase";
import toast from "react-hot-toast"; // <-- 1. CRITICAL: Make sure this is here

export default function SellPage() {
  const [title, setTitle] = useState("");
  const [weight, setWeight] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState("E-Waste");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    let publicUrl = "";

    // 1. UPLOAD IMAGE TO STORAGE
    if (imageFile) {
      const fileName = `${Date.now()}_${imageFile.name}`;
      const { data, error: uploadError } = await supabase.storage
        .from("scrap-images")
        .upload(fileName, imageFile);

      if (uploadError) {
        toast.error("Image upload failed! Check Supabase Storage policies.");
        setLoading(false);
        return;
      }

      // 2. GET THE PUBLIC URL
      const { data: urlData } = supabase.storage
        .from("scrap-images")
        .getPublicUrl(fileName);
      publicUrl = urlData.publicUrl;
    }

    // 3. INSERT INTO DATABASE
    const { error } = await supabase.from("listings").insert([
      {
        title,
        weight: parseFloat(weight),
        category,
        location,
        image_url: publicUrl,
        status: "available",
      },
    ]);

    if (error) {
      toast.error("Database error: " + error.message);
    } else {
      // 2. CRITICAL: This replaces the "localhost:3000 says" box
      toast.success("Listing created successfully! 🚀", {
        duration: 4000,
        position: 'top-right',
      });
      
      // RESET FORM SO IT CLEARS AFTER SUCCESS
      setTitle(""); 
      setWeight(""); 
      setLocation(""); 
      setImageFile(null);
      // This forces the "Choose File" text to reset
      const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
      if (fileInput) fileInput.value = "";
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 p-8 rounded-[2.5rem] shadow-2xl">
        <h1 className="text-3xl font-black mb-2 text-emerald-400 text-center tracking-tighter italic">
          POST SCRAP
        </h1>
        <p className="text-slate-500 text-center text-xs font-bold uppercase mb-8 tracking-widest">
          Eco-Cycle Inventory System
        </p>
        
        <form onSubmit={handleUpload} className="space-y-5">
          <input 
            type="text" placeholder="Item Name" required 
            className="w-full p-4 bg-slate-800 rounded-2xl border border-slate-700 outline-none focus:ring-2 focus:ring-emerald-500 transition-all font-medium" 
            value={title} onChange={(e) => setTitle(e.target.value)} 
          />
          
          <div className="grid grid-cols-2 gap-4">
            <input 
              type="number" placeholder="Weight (KG)" required 
              className="p-4 bg-slate-800 rounded-2xl border border-slate-700 outline-none focus:ring-2 focus:ring-emerald-500 transition-all font-medium" 
              value={weight} onChange={(e) => setWeight(e.target.value)} 
            />
            <select 
              className="p-4 bg-slate-800 rounded-2xl border border-slate-700 outline-none focus:ring-2 focus:ring-emerald-500 transition-all font-bold text-emerald-400" 
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>E-Waste</option>
              <option>Battery</option>
              <option>Metal</option>
            </select>
          </div>

          <input 
            type="text" placeholder="Pickup Location" required 
            className="w-full p-4 bg-slate-800 rounded-2xl border border-slate-700 outline-none focus:ring-2 focus:ring-emerald-500 transition-all font-medium" 
            value={location} onChange={(e) => setLocation(e.target.value)} 
          />

          <div className="p-5 border-2 border-dashed border-slate-700 rounded-2xl hover:border-emerald-500/50 transition-all bg-slate-800/30">
            <label className="block text-[10px] font-black text-slate-500 uppercase mb-3 tracking-widest">Visual Verification</label>
            <input 
              type="file" accept="image/*" 
              className="text-xs text-slate-400 file:mr-4 file:py-2 file:px-6 file:rounded-xl file:border-0 file:bg-emerald-600 file:text-white file:font-black hover:file:bg-emerald-500 cursor-pointer"
              onChange={(e) => setImageFile(e.target.files?.[0] || null)}
            />
          </div>

          <button 
            disabled={loading} 
            className="w-full bg-emerald-600 py-5 rounded-2xl font-black text-lg shadow-lg hover:bg-emerald-500 hover:-translate-y-1 transition-all disabled:opacity-50 active:scale-95"
          >
            {loading ? "UPLOADING TO CLOUD..." : "POST LISTING"}
          </button>
        </form>
      </div>
    </div>
  );
}