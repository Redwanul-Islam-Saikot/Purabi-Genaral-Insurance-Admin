'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // ঘরে যেকোনো কিছু টাইপ করলেই ড্যাশবোর্ডে নিয়ে যাবে
    if (email.trim() && password.trim()) {
      localStorage.setItem('adminAuth', 'true');
      router.push('/admin');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#ebf1fa] p-4 font-sans select-none">
      <div className="w-full max-w-[460px] bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] p-10 md:p-12">
        
        {/* লোগো এবং নেম সেকশন */}
        <div className="flex flex-col items-center justify-center mb-10">
          <div className="w-14 h-14 bg-[#a33d26] rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-md shadow-amber-900/20">
            P
          </div>
          <h2 className="text-2xl font-black text-center text-[#a33d26] tracking-tight mt-5 uppercase">
            Purabi Insurance
          </h2>
          <p className="text-[11px] font-bold tracking-widest text-slate-400 uppercase mt-1">
            Control Portal
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          
          {/* Email Address ফিল্ড */}
          <div className="space-y-2">
            <label className="block text-[13px] font-bold text-[#0f2942]">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required // খালি রাখা যাবে না, টাইপ করতে হবে
              placeholder="admin@purabi.com"
              className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none text-slate-700 text-sm font-normal focus:border-[#a33d26] transition-all bg-white placeholder-slate-400"
            />
          </div>

          {/* Password ফিল্ড */}
          <div className="space-y-2">
            <label className="block text-[13px] font-bold text-[#0f2942]">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required // খালি রাখা যাবে না, টাইপ করতে হবে
              placeholder="123456"
              className="w-full px-4 py-3 border border-slate-200 rounded-xl outline-none text-slate-700 text-sm font-normal focus:border-[#a33d26] transition-all bg-white placeholder-slate-400"
            />
          </div>

          {/* Remember me & Forgot Password */}
          <div className="flex items-center justify-between text-xs pt-1">
            <label className="flex items-center gap-2 text-slate-600 font-medium cursor-pointer">
              <input 
                type="checkbox" 
                className="w-4 h-4 rounded border-slate-300 text-[#a33d26] focus:ring-0 cursor-pointer accent-[#a33d26]" 
              />
              <span>Remember me</span>
            </label>
            <a href="#" className="text-[#a33d26] font-bold hover:underline transition-all">
              Forgot password?
            </a>
          </div>

          {/* Sign In বাটন */}
          <button 
            type="submit" 
            className="w-full py-3.5 mt-4 bg-[#a33d26] hover:bg-[#8c321e] text-white font-bold rounded-xl text-sm tracking-wide transition-all shadow-md shadow-amber-900/10 active:scale-[0.99]"
          >
            Sign In
          </button>
          
        </form>
      </div>
    </div>
  );
}