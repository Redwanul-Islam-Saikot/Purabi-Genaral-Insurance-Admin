'use client';

import React, { useState } from 'react';
import AdminSidebar from "@/components/sidebar";
import AdminDashboard from "@/components/dashboard";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans text-slate-600 antialiased">
      
      {/* বাম পাশের সাইডবার */}
      <AdminSidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

      {/* ডান পাশের মেইন এরিয়া (হেডার + কন্টেন্ট) */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* টপ ড্যাশবোর্ড হেডার বার */}
        <AdminDashboard onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)} />

        {/* মেইন ডাইনামিক পেজ কন্টেন্ট */}
        <main className="p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto flex-1">
          {children}
        </main>
      </div>

    </div>
  );
}