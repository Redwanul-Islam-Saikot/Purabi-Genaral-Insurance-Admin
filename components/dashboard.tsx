'use client';

import React from 'react';
import { Menu, Search, Bell, Settings } from 'lucide-react';

interface DashboardProps {
  onMenuClick: () => void;
}

export default function AdminDashboard({ onMenuClick }: DashboardProps) {
  return (
    <header className="flex items-center justify-between border-b border-slate-200 px-4 py-3 md:px-6 bg-white sticky top-0 z-40 min-h-[64px] w-full">
      <div className="flex items-center gap-4 flex-1 max-w-xl">
        {/* মোবাইল হ্যামবার্গার মেনু বাটন */}
        <button onClick={onMenuClick} className="md:hidden p-1.5 hover:bg-slate-100 rounded-lg text-slate-500 cursor-pointer">
          <Menu size={20} />
        </button>
        
        {/* সার্চ বার */}
        <div className="relative w-full max-w-sm hidden sm:block">
          <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
            <Search size={16} className="text-slate-400" />
          </span>
          <input 
            type="text" 
            placeholder="Search or type command..." 
            className="w-full pl-9 pr-4 py-1.5 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:border-slate-300 text-slate-700 font-medium shadow-2xs" 
          />
        </div>
      </div>
      
      {/* ডানদিকের ইউজার প্রোফাইল এবং সেটিংস */}
      <div className="flex items-center gap-4">
        <button className="relative p-1.5 text-slate-500 hover:bg-slate-50 rounded-lg cursor-pointer">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
        </button>
        <button className="p-1.5 text-slate-500 hover:bg-slate-50 rounded-lg cursor-pointer">
          <Settings size={18} />
        </button>
        
        <div className="flex items-center gap-3 pl-2 border-l border-slate-200">
          <div className="w-8 h-8 rounded-full bg-[#52092b] text-white flex items-center justify-center font-bold text-xs shadow-xs">R</div>
          <div className="text-left leading-tight hidden md:block">
            <p className="text-xs font-bold text-slate-900 tracking-tight">redwanul15-3333@diu.edu.bd</p>
            <p className="text-[10px] text-slate-400 font-bold mt-0.5">Admin</p>
          </div>
        </div>
      </div>
    </header>
  );
}