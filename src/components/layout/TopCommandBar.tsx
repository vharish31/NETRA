import React, { useState } from 'react';
import { useInvestigationStore } from '../../store/useInvestigationStore';
import {
  Search,
  Bell,
  Settings,
  ChevronDown,
  User,
  Radio,
  LogOut,
} from 'lucide-react';

export const TopCommandBar: React.FC = () => {
  const { globalSearchQuery, setGlobalSearchQuery, currentUser, logout } = useInvestigationStore();
  const [isCaseDropdownOpen, setIsCaseDropdownOpen] = useState(false);

  return (
    <header className="h-14 bg-[#0A1220] border-b border-[#162032] px-4 flex items-center justify-between select-none z-40">
      {/* Left Section: Logo, Branding & Case Selector */}
      <div className="flex items-center gap-4">
        {/* Brand Logo & Name */}
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#00D9FF]/10 border border-[#00D9FF]/30 flex items-center justify-center text-[#00D9FF] shadow-md shadow-[#00D9FF]/10">
            <Radio className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1 font-mono font-bold text-slate-100 text-sm tracking-wider">
              <span>NETRA</span>
              <span className="text-[#00D9FF] text-base leading-none">•</span>
            </div>
            <div className="text-[9px] font-mono text-slate-400 tracking-widest font-semibold uppercase">
              DIGITAL INTELLIGENCE
            </div>
          </div>
        </div>

        {/* Separator Slash */}
        <span className="text-slate-600 font-mono font-bold text-sm">/</span>

        {/* Case Dropdown Pill */}
        <div className="relative">
          <button
            onClick={() => setIsCaseDropdownOpen(!isCaseDropdownOpen)}
            className="flex items-center gap-2 bg-[#060B14] border border-[#00D9FF]/40 hover:border-[#00D9FF] text-slate-200 px-3 py-1 rounded text-xs font-mono font-bold transition-all shadow-sm shadow-[#00D9FF]/5 cursor-pointer"
          >
            <span className="text-[#00D9FF]">CP-2026-0142</span>
            <span className="w-2 h-2 rounded-full bg-[#19C37D] animate-pulse" />
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {isCaseDropdownOpen && (
            <div className="absolute top-full left-0 mt-1.5 w-64 bg-[#060B14] border border-[#162032] rounded-md shadow-2xl p-2 z-50 font-mono text-xs space-y-1">
              <div className="px-2 py-1 text-[10px] text-slate-400 uppercase font-bold border-b border-[#162032]">
                ACTIVE CASE FILES
              </div>
              <div
                onClick={() => setIsCaseDropdownOpen(false)}
                className="px-2 py-1.5 rounded bg-[#00D9FF]/10 text-[#00D9FF] font-bold cursor-pointer flex justify-between items-center"
              >
                <span>CP-2026-0142</span>
                <span className="text-[9px] bg-[#19C37D]/20 text-[#19C37D] px-1 rounded">ACTIVE</span>
              </div>
              <div
                onClick={() => setIsCaseDropdownOpen(false)}
                className="px-2 py-1.5 rounded hover:bg-[#101A2B] text-slate-300 cursor-pointer flex justify-between items-center"
              >
                <span>CHD-2026-0047</span>
                <span className="text-[9px] bg-slate-800 text-slate-400 px-1 rounded">CLOSED</span>
              </div>
            </div>
          )}
        </div>

        {/* Case Tagline Description */}
        <span className="hidden md:inline-block text-xs font-sans text-slate-400 font-medium">
          Suspected Digital Financial Network
        </span>
      </div>

      {/* Right Section: Global Search, Quick Actions, Profile & Logout */}
      <div className="flex items-center gap-3">
        {/* Global Search Bar */}
        <div className="relative flex items-center w-56 lg:w-72">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3" />
          <input
            type="text"
            value={globalSearchQuery}
            onChange={(e) => setGlobalSearchQuery(e.target.value)}
            placeholder="Search nodes, MAC, IPs..."
            className="w-full bg-[#060B14] border border-[#162032] focus:border-[#00D9FF] rounded-md pl-9 pr-3 py-1.5 text-xs font-mono text-slate-100 placeholder-slate-500 outline-none transition-all"
          />
        </div>

        {/* Notification Bell Icon */}
        <button
          className="relative p-2 bg-[#060B14] hover:bg-[#101A2B] border border-[#162032] rounded-md text-slate-300 hover:text-white transition-all cursor-pointer"
          title="Security Notifications"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#00D9FF] animate-ping" />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-[#00D9FF]" />
        </button>

        {/* Authenticated Officer Profile */}
        <div className="flex items-center gap-2.5 pl-2 border-l border-[#162032]">
          <div className="w-7 h-7 rounded-full bg-[#00D9FF]/10 border border-[#00D9FF]/50 flex items-center justify-center text-[#00D9FF] overflow-hidden">
            <User className="w-4 h-4" />
          </div>
          <div className="hidden sm:block text-right font-mono">
            <div className="text-[11px] font-bold text-slate-200 leading-tight">
              {currentUser ? currentUser.officerName : 'Officer'}
            </div>
            <div className="text-[9px] text-[#00D9FF] font-semibold">
              {currentUser ? currentUser.officerRank : 'INV-889 // LEVEL 4'}
            </div>
          </div>

          {/* LOGOUT Button */}
          <button
            onClick={logout}
            className="ml-1 p-2 bg-[#FF3B4E]/10 hover:bg-[#FF3B4E]/20 border border-[#FF3B4E]/30 text-[#FF3B4E] rounded-md transition-all cursor-pointer flex items-center gap-1 text-[10px] font-mono font-bold"
            title="Logout Active Officer Session"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span className="hidden md:inline">LOGOUT</span>
          </button>
        </div>
      </div>
    </header>
  );
};
