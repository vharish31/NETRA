import React from 'react';
import { useInvestigationStore } from '../../store/useInvestigationStore';
import {
  LayoutDashboard,
  Database,
  Users,
  Clock,
  GitGraph,
  MapPin,
  Landmark,
  PhoneCall,
  Share2,
  GitCompare,
  AlertOctagon,
  Target,
  FileCheck,
  ShieldCheck,
  Settings,
  Lock,
  Footprints,
} from 'lucide-react';

interface SidebarItem {
  id: number;
  label: string;
  icon: React.ElementType;
  badge?: string;
  badgeColor?: string;
}

interface SidebarCategory {
  title: string;
  items: SidebarItem[];
}

export const InvestigationSidebar: React.FC = () => {
  const { activeTab, setActiveTab } = useInvestigationStore();

  const categories: SidebarCategory[] = [
    {
      title: 'COMMAND',
      items: [{ id: 1, label: 'Overview', icon: LayoutDashboard }],
    },
    {
      title: 'INVESTIGATION',
      items: [
        { id: 2, label: 'Evidence', icon: Database, badge: '05' },
        { id: 3, label: 'Entities', icon: Users, badge: '11' },
        { id: 4, label: 'Timeline', icon: Clock },
        { id: 5, label: 'Network', icon: GitGraph, badge: 'BRIDGE', badgeColor: 'bg-[#00D9FF]/10 text-[#00D9FF] border-[#00D9FF]/30' },
        { id: 6, label: 'Geo Intelligence', icon: MapPin },
        { id: 16, label: 'Movement Intelligence', icon: Footprints, badge: 'NEW', badgeColor: 'bg-[#19C37D]/10 text-[#19C37D] border-[#19C37D]/30' },
      ],
    },
    {
      title: 'INTELLIGENCE',
      items: [
        { id: 7, label: 'Financial Intelligence', icon: Landmark, badge: '₹8.42L' },
        { id: 8, label: 'Communication Analysis', icon: PhoneCall, badge: 'BURST', badgeColor: 'bg-[#FFB020]/10 text-[#FFB020] border-[#FFB020]/30' },
        { id: 9, label: 'Social Intelligence', icon: Share2 },
        { id: 10, label: 'Cross-Domain Correlations', icon: GitCompare, badge: '92%', badgeColor: 'bg-[#7C5CFF]/10 text-[#7C5CFF] border-[#7C5CFF]/30' },
        { id: 11, label: 'Anomalies', icon: AlertOctagon, badge: '05', badgeColor: 'bg-[#FF3B4E]/10 text-[#FF3B4E] border-[#FF3B4E]/30' },
      ],
    },
    {
      title: 'EVIDENCE & ACTION',
      items: [
        { id: 12, label: 'Investigation Leads', icon: Target, badge: '3 CRIT', badgeColor: 'bg-[#FF3B4E]/10 text-[#FF3B4E] border-[#FF3B4E]/30' },
        { id: 13, label: 'Reports', icon: FileCheck },
        { id: 14, label: 'Audit Trail', icon: ShieldCheck },
      ],
    },
  ];

  return (
    <aside className="w-64 bg-[#0A1220] border-r border-[#162032] flex flex-col justify-between select-none h-[calc(100vh-3.5rem)] overflow-y-auto">
      {/* Navigation Groups */}
      <div className="p-2 space-y-4">
        {categories.map((cat, catIdx) => (
          <div key={catIdx} className="space-y-1">
            <div className="px-3 py-1 font-mono text-[9px] uppercase text-slate-400 tracking-widest font-bold flex items-center justify-between">
              <span>{cat.title}</span>
            </div>

            {cat.items.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded text-xs font-mono transition-all group ${
                    isActive
                      ? 'bg-[#147DFF] text-white font-bold shadow-lg shadow-[#147DFF]/20 border border-[#147DFF]'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-[#101A2B] border border-transparent'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-white' : 'text-slate-400 group-hover:text-slate-300'
                      }`}
                    />
                    <span className="truncate tracking-tight">{item.label}</span>
                  </div>

                  {item.badge && (
                    <span
                      className={`text-[9px] px-1.5 py-0.5 rounded border font-mono ${
                        item.badgeColor || 'bg-[#060B14] text-slate-400 border-[#162032]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      {/* Bottom Security Footer */}
      <div className="p-3 border-t border-[#162032] bg-[#060B14]/80 space-y-2">
        <div className="bg-[#0A1220] border border-[#162032] p-2 rounded text-[11px] font-mono text-slate-400">
          <div className="flex items-center justify-between text-slate-300 mb-1">
            <span className="flex items-center gap-1 font-bold text-slate-200">
              <Lock className="w-3 h-3 text-[#00D9FF]" /> ENCRYPTION
            </span>
            <span className="text-[9px] text-[#19C37D] font-bold">AES-256</span>
          </div>
          <p className="text-[10px] text-slate-400 leading-tight font-sans">
            Cryptographically sealed law enforcement platform.
          </p>
        </div>

        <button
          onClick={() => setActiveTab(15)} // Settings
          className={`w-full flex items-center justify-center gap-2 px-3 py-1.5 rounded text-xs font-mono transition-all ${
            activeTab === 15
              ? 'bg-[#147DFF] text-white font-bold border border-[#147DFF]'
              : 'text-slate-400 hover:text-slate-200 hover:bg-[#101A2B] border border-[#162032]'
          }`}
        >
          <Settings className="w-3.5 h-3.5" />
          <span>Workstation Settings</span>
        </button>
      </div>
    </aside>
  );
};
