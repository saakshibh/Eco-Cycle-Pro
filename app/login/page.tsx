"use client";
import { useState } from "react";
import { supabase } from "../../lib/supabase";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSigningUp, setIsSigningUp] = useState(false);
  const router = useRouter();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (isSigningUp) {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) alert(error.message);
      else alert("Signup successful! You can now log in.");
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) alert("Login failed: " + error.message);
      else router.push("/recycler"); // Redirect to the marketplace
    }
  };

  return (
    <div className="min-h-screen bg-[#0f172a] flex items-center justify-center p-6 text-white font-sans">
      <div className="bg-slate-900 p-10 rounded-3xl shadow-2xl w-full max-w-md border border-slate-800">
        <h1 className="text-3xl font-black text-emerald-400 mb-2">Eco-Cycle Login</h1>
        <p className="text-slate-400 mb-8 font-medium">Access the Recycler Marketplace</p>
        
        <form onSubmit={handleAuth} className="space-y-4">
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase ml-1">Email</label>
            <input 
              type="email" required
              className="w-full p-4 mt-1 bg-slate-800 rounded-xl border border-slate-700 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
              onChange={(e) => setEmail(e.target.value)} 
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-500 uppercase ml-1">Password</label>
            <input 
              type="password" required
              className="w-full p-4 mt-1 bg-slate-800 rounded-xl border border-slate-700 focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
              onChange={(e) => setPassword(e.target.value)} 
            />
          </div>
          <button className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-black py-4 rounded-xl shadow-lg shadow-emerald-900/20 transition-all">
            {isSigningUp ? "Create Account" : "Sign In"}
          </button>
        </form>
        
        <button 
          onClick={() => setIsSigningUp(!isSigningUp)}
          className="w-full mt-6 text-slate-400 hover:text-emerald-400 font-bold text-sm transition-colors"
        >
          {isSigningUp ? "Already have an account? Sign In" : "Need an account? Sign Up"}
        </button>
      </div>
    </div>
  );
}