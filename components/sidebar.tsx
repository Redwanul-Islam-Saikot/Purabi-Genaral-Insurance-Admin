'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  Image, Calculator, Layers, ShieldAlert, Users, Briefcase, FileText, Smartphone, LayoutDashboard, LogOut 
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export default function AdminSidebar({ isOpen, setIsOpen }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter(); // নেভিগেশনের জন্য রাউটার ইম্পোর্ট করা হলো

  const menuItems = [
    { text: 'Hero Banner', icon: <Image size={20} />, href: '/admin/hero-banner' },
    { text: 'Premium Calculator', icon: <Calculator size={20} />, href: '/admin/premium-calculator' },
    { text: 'Insurance Categories', icon: <Layers size={20} />, href: '/admin/insurance-categories' },
    { text: 'Claims Tracker Callout', icon: <ShieldAlert size={20} />, href: '/admin/claims-tracker' },
    { text: 'Trusted Partners', icon: <Users size={20} />, href: '/admin/trusted-partners' },
    { text: 'Working Process', icon: <Briefcase size={20} />, href: '/admin/working-process' },
    { text: 'Latest Happenings (Blogs)', icon: <FileText size={20} />, href: '/admin/blogs' },
    { text: 'Mobile App Link', icon: <Smartphone size={20} />, href: '/admin/mobile-app' },
    { text: 'Footer & Contact Info', icon: <LayoutDashboard size={20} />, href: '/admin/footer' },
  ];

  // লগআউট হ্যান্ডলার ফাংশন
  const handleLogout = () => {
    // এখানে আপনার কোনো auth token থাকলে তা রিমুভ করতে পারেন
    // যেমন: localStorage.removeItem('token');
    
    // এরপর ইউজারকে মেইন হোমপেজে পাঠিয়ে দেবে
    router.push('/');
  };

  return (
    <>
      {/* মোবাইলের ওভারলে ব্যাকড্রপ */}
      {isOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-40 md:hidden" onClick={() => setIsOpen(false)} />
      )}
      
      {/* মেইন সাইডবার বক্স */}
      <aside className={`
        fixed md:sticky top-0 left-0 z-50 md:z-30 h-screen w-72 bg-white border-r border-slate-200 p-5 flex flex-col justify-between transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div>
          {/* লোগো ও ব্র্যান্ডিং সেকশন */}
          <div className="flex items-center gap-3 pb-5 mb-4 border-b border-slate-100">
            <div className="w-10 h-10 bg-[#52092b] text-white flex items-center justify-center font-bold rounded-md shadow-xs shrink-0">
              <span className="text-sm font-black">PGI</span>
            </div>
            <div>
              <h2 className="text-sm font-black text-slate-950 uppercase tracking-tight leading-tight">
                Purabi General Insurance
              </h2>
              <p className="text-[11px] text-slate-400 font-bold">AdminPanel-v1.0</p>
            </div>
          </div>
          
          {/* মেনু লিস্ট */}
          <nav className="space-y-1 overflow-y-auto max-h-[calc(100vh-160px)] pr-1">
            {menuItems.map((item, index) => {
              const isActive = pathname === item.href;
              return (
                <Link 
                  key={index} 
                  href={item.href} 
                  onClick={() => setIsOpen(false)} 
                  className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-lg font-bold text-sm tracking-wide transition-all ${
                    isActive 
                      ? 'bg-slate-50 text-[#78123f] shadow-2xs' 
                      : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <span className={isActive ? 'text-[#78123f]' : 'text-slate-400'}>
                    {item.icon}
                  </span>
                  {item.text}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* লগআউট বাটন - onClick অ্যাকশন যুক্ত করা হয়েছে */}
        <div className="pt-4 border-t border-slate-100">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 bg-red-50/60 hover:bg-red-50 text-red-600 rounded-lg font-bold text-sm tracking-wide cursor-pointer transition-colors"
          >
            <LogOut size={18} /> Logout Account
          </button>
        </div>
      </aside>
    </>
  );
}