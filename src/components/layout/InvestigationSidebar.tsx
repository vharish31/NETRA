import React from 'react';
import { useInvestigationStore } from '../../store/useInvestigationStore';
import {
  LayoutDashboard,
  FolderKanban,
  Users,
  SlidersHorizontal,
  GitGraph,
  MapPin,
  Footprints,
  Landmark,
  AlertTriangle,
  Target,
  FileText,
  History,
  Settings,
  ChevronDown,
} from 'lucide-react';

interface SidebarItem {
  id: number;
  label: string;
  icon: React.ElementType;
}

export const InvestigationSidebar: React.FC = () => {
  const { activeTab, setActiveTab, currentUser } = useInvestigationStore();

  const mainItems: SidebarItem[] = [
    { id: 1, label: 'Overview', icon: LayoutDashboard },
    { id: 2, label: 'Evidence', icon: FolderKanban },
    { id: 3, label: 'Entities', icon: Users },
    { id: 4, label: 'Timeline', icon: SlidersHorizontal },
    { id: 5, label: 'Network', icon: GitGraph },
    { id: 6, label: 'Geo Intelligence', icon: MapPin },
    { id: 16, label: 'Movement', icon: Footprints },
    { id: 7, label: 'Financial', icon: Landmark },
    { id: 11, label: 'Anomalies', icon: AlertTriangle },
    { id: 12, label: 'Leads', icon: Target },
    { id: 13, label: 'Reports', icon: FileText },
    { id: 14, label: 'Audit Trail', icon: History },
  ];

  const roleTitle = currentUser?.role === 'ADMIN'
    ? 'System Administrator'
    : currentUser?.role === 'DSP'
    ? 'Deputy Superintendent of Police'
    : 'Superintendent of Police';

  const roleShort = currentUser?.role || 'SP';

  return (
    <aside className="w-60 bg-[#040914] border-r border-[#102A45]/60 flex flex-col justify-between select-none h-full overflow-hidden shrink-0 font-sans">
      {/* Navigation Links */}
      <div className="py-4 px-3 space-y-1 overflow-y-auto">
        {mainItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl text-xs transition-all relative group cursor-pointer ${
                isActive
                  ? 'bg-[#0A1D2D] text-[#00D9FF] font-semibold border border-[#00D9FF]/20 shadow-md shadow-[#00D9FF]/5'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-[#081222]'
              }`}
            >
              {/* Active Cyan Left Indicator Bar matching reference image */}
              {isActive && (
                <div className="absolute left-0 top-2 bottom-2 w-1 bg-[#00D9FF] rounded-r" />
              )}

              <Icon
                className={`w-4 h-4 shrink-0 transition-colors ${
                  isActive ? 'text-[#00D9FF]' : 'text-slate-400 group-hover:text-slate-200'
                }`}
              />
              <span className="truncate tracking-wide text-[13px]">{item.label}</span>
            </button>
          );
        })}

        {/* Separator Divider Line matching reference image */}
        <div className="py-2">
          <div className="h-px bg-[#102A45]/60 mx-3" />
        </div>

        {/* Settings Item */}
        <button
          onClick={() => setActiveTab(15)}
          className={`w-full flex items-center gap-3.5 px-3.5 py-2.5 rounded-xl text-xs transition-all relative group cursor-pointer ${
            activeTab === 15
              ? 'bg-[#0A1D2D] text-[#00D9FF] font-semibold border border-[#00D9FF]/20 shadow-md shadow-[#00D9FF]/5'
              : 'text-slate-400 hover:text-slate-100 hover:bg-[#081222]'
          }`}
        >
          {activeTab === 15 && (
            <div className="absolute left-0 top-2 bottom-2 w-1 bg-[#00D9FF] rounded-r" />
          )}
          <Settings
            className={`w-4 h-4 shrink-0 transition-colors ${
              activeTab === 15 ? 'text-[#00D9FF]' : 'text-slate-400 group-hover:text-slate-200'
            }`}
          />
          <span className="truncate tracking-wide text-[13px]">Settings</span>
        </button>
      </div>

      {/* Bottom Profile Card matching reference image 1:1 */}
      <div className="p-3 border-t border-[#102A45]/60 bg-[#040914]">
        <div className="flex items-center justify-between p-2 rounded-xl bg-[#071120] border border-[#102A45]/80 hover:border-[#00D9FF]/40 transition-all cursor-pointer">
          <div className="flex items-center gap-3 min-w-0">
            {/* Circular Avatar Badge matching reference image */}
            <div className="w-9 h-9 rounded-full bg-[#0B2238] border border-[#00D9FF]/40 flex items-center justify-center text-[#00D9FF] font-bold text-xs shrink-0 shadow-inner">
              {roleShort}
            </div>

            {/* Officer Name & Rank */}
            <div className="min-w-0 font-sans">
              <div className="flex items-center gap-1">
                <span className="text-xs font-bold text-slate-100 tracking-wider uppercase truncate">
                  {currentUser ? `${currentUser.role} OFFICER` : 'SP OFFICER'}
                </span>
                <ChevronDown className="w-3 h-3 text-slate-400 shrink-0" />
              </div>
              <div className="text-[10px] text-slate-400 truncate">
                {roleTitle}
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};
