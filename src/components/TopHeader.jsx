import React from 'react';
import { Menu, Search, Bell, Sun, Moon } from 'lucide-react';

export default function TopHeader({ setSidebarOpen, darkMode, setDarkMode, searchQuery, setSearchQuery, triggerNotif }) {
  return (
    <header className="flex flex-wrap items-center gap-4 mb-8">
      <div className="flex items-center gap-2 w-full sm:w-auto">
        <button onClick={() => setSidebarOpen(true)} className={`md:hidden p-3 rounded-xl shadow-sm text-[#F59E0B] ${darkMode ? 'bg-[#0D1C1A]' : 'bg-white border border-[#F59E0B]/20'}`}><Menu/></button>
        <div className={`flex flex-1 items-center gap-4 px-4 py-3 rounded-2xl border-2 transition-all ${darkMode ? 'bg-[#0D1C1A] border-[#F59E0B]/30' : 'bg-white border-[#F59E0B]/30'}`}>
          <Search size={20} className="text-[#F59E0B] shrink-0" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="bg-transparent outline-none w-full font-bold placeholder:opacity-50"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
      
      <div className="flex items-center gap-2 ml-auto shrink-0">
        <button onClick={() => triggerNotif("System is up-to-date!")} className={`p-3 rounded-2xl ${darkMode ? 'bg-[#0D1C1A] border border-[#F59E0B]/20' : 'bg-white shadow-lg border border-[#F59E0B]/20'}`}>
          <Bell size={20} className="text-[#F59E0B]" />
        </button>
        <button onClick={() => setDarkMode(!darkMode)} className={`p-3 rounded-2xl ${darkMode ? 'bg-[#F59E0B] text-[#091413]' : 'bg-white shadow-lg border border-[#F59E0B]/20'}`}>
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </header>
  );
}