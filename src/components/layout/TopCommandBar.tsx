import React, { useState } from 'react';
import { useInvestigationStore } from '../../store/useInvestigationStore';
import {
  ShieldAlert,
  Search,
  Activity,
  Bell,
  User,
  Settings,
  ChevronDown,
  X,
  Database,
  Users,
  FileText,
} from 'lucide-react';
import { CURRENT_CASE, MOCK_ENTITIES, MOCK_EVIDENCE, MOCK_LEADS } from '../../data/syntheticDataset';

export const TopCommandBar: React.FC = () => {
  const { globalSearchQuery, setGlobalSearchQuery, selectAndNavigate, activeTab, setActiveTab } =
    useInvestigationStore();

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [showCaseDetails, setShowCaseDetails] = useState(false);

  // Filter items based on global search
  const filteredEntities = MOCK_ENTITIES.filter(
    (e) =>
      e.name.toLowerCase().includes(globalSearchQuery.toLowerCase()) ||
      e.id.toLowerCase().includes(globalSearchQuery.toLowerCase())
  );
  const filteredEvidence = MOCK_EVIDENCE.filter(
    (ev) =>
      ev.id.toLowerCase().includes(globalSearchQuery.toLowerCase()) ||
      ev.source.toLowerCase().includes(globalSearchQuery.toLowerCase())
  );
  const filteredLeads = MOCK_LEADS.filter(
    (l) =>
      l.title.toLowerCase().includes(globalSearchQuery.toLowerCase()) ||
      l.id.toLowerCase().includes(globalSearchQuery.toLowerCase())
  );

  const hasResults =
    globalSearchQuery.trim() !== '' &&
    (filteredEntities.length > 0 || filteredEvidence.length > 0 || filteredLeads.length > 0);

  return (
    <header className="h-14 bg-[#060B14] border-b border-[#162032] px-4 flex items-center justify-between gap-4 select-none relative z-40">
      {/* Left Branding & Case ID */}
      <div className="flex items-center gap-4 min-w-max">
        <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => setActiveTab(1)}>
          <div className="w-8 h-8 rounded bg-[#147DFF]/10 border border-[#147DFF]/40 flex items-center justify-center text-[#147DFF] shadow-md shadow-[#147DFF]/10">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-mono font-bold text-sm text-[#F1F5F9] tracking-wider">
                N.E.T.R.A.
              </span>
              <span className="bg-[#00D9FF]/10 text-[#00D9FF] border border-[#00D9FF]/30 text-[9px] font-mono px-1.5 py-0.2 rounded uppercase font-bold">
                NATL COMMAND CENTER
              </span>
            </div>
            <p className="text-[9px] text-[#94A3B8] font-sans tracking-tight">
              Networked Evidence & Threat Relationship Analytics
            </p>
          </div>
        </div>

        <div className="h-6 w-px bg-[#162032]" />

        {/* Case Badge & Dropdown */}
        <div className="relative">
          <button
            onClick={() => setShowCaseDetails(!showCaseDetails)}
            className="flex items-center gap-2 px-2.5 py-1 bg-[#0A1220] hover:bg-[#101A2B] border border-[#162032] rounded transition-all text-xs font-mono"
          >
            <span className="w-2 h-2 rounded-full bg-[#00D9FF] animate-pulse" />
            <span className="text-slate-200 font-semibold">{CURRENT_CASE.id}</span>
            <span className="text-slate-400 truncate max-w-[140px] hidden lg:inline">
              : {CURRENT_CASE.title}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {showCaseDetails && (
            <div className="absolute top-full left-0 mt-2 w-80 bg-[#0A1220] border border-[#1E293B] rounded-lg p-3 shadow-2xl z-50 text-xs font-sans">
              <div className="flex justify-between items-center pb-2 border-b border-[#1E293B] mb-2">
                <span className="font-mono text-[#00D9FF] font-bold">{CURRENT_CASE.id}</span>
                <span className="text-[10px] font-mono bg-[#19C37D]/10 text-[#19C37D] border border-[#19C37D]/30 px-1.5 py-0.5 rounded font-bold">
                  ACTIVE
                </span>
              </div>
              <p className="text-slate-300 mb-2 leading-relaxed text-xs">{CURRENT_CASE.description}</p>
              <div className="space-y-1 font-mono text-[11px] text-slate-400 bg-[#060B14] p-2 rounded border border-[#1E293B]">
                <div>Investigator: <span className="text-slate-200">{CURRENT_CASE.investigator}</span></div>
                <div>Classification: <span className="text-[#FFB020]">{CURRENT_CASE.classificationLevel}</span></div>
                <div>Updated: <span className="text-slate-200">{CURRENT_CASE.lastUpdated.split('T')[0]}</span></div>
              </div>
              <button
                onClick={() => setShowCaseDetails(false)}
                className="mt-2.5 w-full py-1 text-center bg-[#101A2B] hover:bg-[#16243A] text-slate-300 rounded font-mono text-[11px]"
              >
                Close Overview
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Center Command / Search Input */}
      <div className="flex-1 max-w-xl relative">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
          <input
            type="text"
            value={globalSearchQuery}
            onChange={(e) => {
              setGlobalSearchQuery(e.target.value);
              setIsSearchOpen(true);
            }}
            onFocus={() => setIsSearchOpen(true)}
            placeholder="Command Search [ Search entities, evidence IDs, IP nodes, hashes, locations... ]"
            className="w-full bg-[#0A1220] border border-[#162032] focus:border-[#147DFF] rounded pl-9 pr-8 py-1.5 text-xs text-slate-100 placeholder-slate-500 outline-none transition-all font-mono"
          />
          {globalSearchQuery && (
            <button
              onClick={() => {
                setGlobalSearchQuery('');
                setIsSearchOpen(false);
              }}
              className="absolute right-2.5 text-slate-400 hover:text-slate-200"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Global Search Results Dropdown */}
        {isSearchOpen && hasResults && (
          <div className="absolute top-full left-0 right-0 mt-1 bg-[#0A1220]/95 backdrop-blur-md border border-[#1E293B] rounded-lg shadow-2xl z-50 max-h-96 overflow-y-auto font-mono text-xs p-2">
            {filteredEntities.length > 0 && (
              <div className="mb-2">
                <div className="text-[10px] text-[#00D9FF] font-bold uppercase tracking-wider mb-1 px-2 flex items-center gap-1">
                  <Users className="w-3 h-3" /> Entities ({filteredEntities.length})
                </div>
                {filteredEntities.map((ent) => (
                  <div
                    key={ent.id}
                    onClick={() => {
                      selectAndNavigate({ type: 'ENTITY', data: ent }, 3);
                      setIsSearchOpen(false);
                    }}
                    className="p-1.5 hover:bg-[#101A2B] rounded cursor-pointer flex justify-between items-center"
                  >
                    <div>
                      <span className="text-slate-100 font-semibold">{ent.name}</span>
                      <span className="text-slate-500 text-[10px] ml-2">({ent.type})</span>
                    </div>
                    <span className="text-[10px] text-[#00D9FF] bg-[#00D9FF]/10 border border-[#00D9FF]/30 px-1 rounded">
                      {ent.role}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {filteredEvidence.length > 0 && (
              <div className="mb-2">
                <div className="text-[10px] text-[#FFB020] font-bold uppercase tracking-wider mb-1 px-2 flex items-center gap-1">
                  <Database className="w-3 h-3" /> Evidence Records ({filteredEvidence.length})
                </div>
                {filteredEvidence.map((ev) => (
                  <div
                    key={ev.id}
                    onClick={() => {
                      selectAndNavigate({ type: 'EVIDENCE', data: ev }, 2);
                      setIsSearchOpen(false);
                    }}
                    className="p-1.5 hover:bg-[#101A2B] rounded cursor-pointer flex justify-between items-center"
                  >
                    <div>
                      <span className="text-[#FFB020] font-semibold">{ev.id}</span>
                      <span className="text-slate-400 text-[10px] ml-2">{ev.source}</span>
                    </div>
                    <span className="text-[10px] text-slate-400">{ev.timestamp.split(' ')[1]}</span>
                  </div>
                ))}
              </div>
            )}

            {filteredLeads.length > 0 && (
              <div>
                <div className="text-[10px] text-[#FF3B4E] font-bold uppercase tracking-wider mb-1 px-2 flex items-center gap-1">
                  <FileText className="w-3 h-3" /> Investigation Leads ({filteredLeads.length})
                </div>
                {filteredLeads.map((lead) => (
                  <div
                    key={lead.id}
                    onClick={() => {
                      selectAndNavigate({ type: 'LEAD', data: lead }, 12);
                      setIsSearchOpen(false);
                    }}
                    className="p-1.5 hover:bg-[#101A2B] rounded cursor-pointer flex justify-between items-center"
                  >
                    <div>
                      <span className="text-slate-200">{lead.title}</span>
                      <span className="text-slate-500 text-[10px] ml-2">[{lead.id}]</span>
                    </div>
                    <span className="text-[10px] text-[#FF3B4E] bg-[#FF3B4E]/10 border border-[#FF3B4E]/30 px-1 rounded">
                      {lead.priority}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right Controls & Profile */}
      <div className="flex items-center gap-3 font-mono text-xs">
        {/* System Status Indicator */}
        <div className="hidden md:flex items-center gap-1.5 px-2.5 py-1 bg-[#19C37D]/10 border border-[#19C37D]/30 rounded">
          <Activity className="w-3.5 h-3.5 text-[#19C37D] animate-pulse" />
          <span className="text-[10px] text-[#19C37D] font-bold tracking-wider uppercase">
            STATUS: OPERATIONAL
          </span>
        </div>

        {/* Notifications */}
        <button
          onClick={() => setActiveTab(11)} // Jump to Anomalies
          className="relative p-1.5 text-slate-400 hover:text-slate-100 hover:bg-[#101A2B] rounded transition-all"
          title="Active System Anomalies & Alerts"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#FF3B4E] text-white font-bold text-[9px] rounded-full flex items-center justify-center">
            5
          </span>
        </button>

        {/* Settings */}
        <button
          onClick={() => setActiveTab(15)} // Settings
          className={`p-1.5 rounded transition-all ${
            activeTab === 15 ? 'text-[#147DFF] bg-[#101A2B]' : 'text-slate-400 hover:text-slate-100 hover:bg-[#101A2B]'
          }`}
          title="Workstation Configuration"
        >
          <Settings className="w-4 h-4" />
        </button>

        <div className="h-6 w-px bg-[#162032]" />

        {/* Investigator Badge */}
        <div className="flex items-center gap-2 bg-[#0A1220] border border-[#162032] px-2.5 py-1 rounded">
          <div className="w-5 h-5 rounded-full bg-[#147DFF]/20 border border-[#147DFF] flex items-center justify-center text-[#147DFF]">
            <User className="w-3 h-3" />
          </div>
          <div className="text-left hidden lg:block">
            <div className="text-[11px] font-bold text-slate-200">INVESTIGATOR-07</div>
            <div className="text-[9px] text-slate-400">Cyber Crime Cell</div>
          </div>
        </div>
      </div>
    </header>
  );
};
