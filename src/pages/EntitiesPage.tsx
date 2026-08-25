import React, { useState } from 'react';
import { useInvestigationStore } from '../store/useInvestigationStore';
import type { Entity, EntityType } from '../types/investigation';
import { MOCK_ENTITIES } from '../data/syntheticDataset';
import { StatusBadge } from '../components/common/StatusBadge';
import {
  Users,
  Search,
  ShieldAlert,
  GitGraph,
  Clock,
  Smartphone,
  CreditCard,
  Globe,
  Cpu,
  Share2,
  MapPin,
  Copy,
  Check,
  TrendingUp,
  Award,
  Zap,
  DollarSign,
  ArrowRight,
  Filter,
} from 'lucide-react';

export const EntitiesPage: React.FC = () => {
  const { setSelectedItem, selectAndNavigate } = useInvestigationStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<EntityType | 'ALL'>('ALL');
  const [activeProfileEntity, setActiveProfileEntity] = useState<Entity>(MOCK_ENTITIES[0]);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Filter entities by type & search
  const filteredEntities = MOCK_ENTITIES.filter((ent) => {
    const matchesType = selectedType === 'ALL' || ent.type === selectedType;
    const matchesSearch =
      ent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ent.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ent.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      Object.values(ent.identifiers).some((val) =>
        String(val).toLowerCase().includes(searchQuery.toLowerCase())
      );
    return matchesType && matchesSearch;
  });

  const handleCopy = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const getEntityIcon = (type: EntityType) => {
    switch (type) {
      case 'PERSON':
        return Users;
      case 'PHONE':
        return Smartphone;
      case 'BANK_ACCOUNT':
        return CreditCard;
      case 'IP_ADDRESS':
        return Globe;
      case 'DEVICE':
        return Cpu;
      case 'SOCIAL_ACCOUNT':
        return Share2;
      default:
        return Users;
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto font-mono text-xs select-none pb-10 animate-fade-in-up">
      {/* =========================================================
         HERO COMMAND BAR HEADER
         ========================================================= */}
      <div className="bg-gradient-to-r from-[#0A1424] via-[#0D1B2E] to-[#050B14] border border-[#20C8F4]/30 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
        {/* Glowing Background Radial Atmosphere */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#20C8F4]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-[#2388FF]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row justify-between lg:items-center gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#20C8F4]/20 via-[#0A1424] to-[#2388FF]/20 border border-[#20C8F4] flex items-center justify-center text-[#20C8F4] shadow-lg shadow-[#20C8F4]/20">
                <Users className="w-5 h-5 drop-shadow-[0_0_8px_rgba(32,200,244,0.7)]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-extrabold text-slate-100 tracking-wider uppercase font-mono">
                    ENTITY RESOLUTION & CROSS-DOMAIN DIRECTORY
                  </h1>
                  <span className="bg-[#20C8F4]/15 border border-[#20C8F4]/40 text-[#20C8F4] text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    LIVE IDENTITY MATRIX
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-sans mt-0.5 max-w-3xl">
                  Cross-domain entity resolution algorithms mapping telecommunications, banking, hardware devices & cyber footprints into unified target dossiers.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="bg-[#050B14] border border-[#162032] px-3.5 py-2 rounded-xl text-center">
              <div className="text-[9px] text-slate-400 font-mono uppercase">CONFIDENCE THRESHOLD</div>
              <div className="text-sm font-bold text-[#20C8F4]">90%+ CONFIRMATION</div>
            </div>
            <div className="bg-[#050B14] border border-[#162032] px-3.5 py-2 rounded-xl text-center">
              <div className="text-[9px] text-slate-400 font-mono uppercase">RESOLUTION STATUS</div>
              <div className="text-sm font-bold text-[#19D3C5] flex items-center gap-1.5 justify-center">
                <span className="w-2 h-2 rounded-full bg-[#19D3C5] animate-pulse" /> AUTO-RESOLVED
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
         TOP 4 KPI SUMMARY METRICS CARDS
         ========================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Total Mapped Entities */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#20C8F4]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>TOTAL MAPPED ENTITIES</span>
            <Users className="w-4 h-4 text-[#20C8F4]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-slate-100 font-mono">4,280</div>
            <div className="text-[10px] text-[#19D3C5] font-sans font-semibold flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +12 today
            </div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Resolved across 14 police database clusters
          </div>
        </div>

        {/* KPI 2: High Threat / Bridge Entities */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#FF3B4E]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>CRITICAL BRIDGE ENTITIES</span>
            <ShieldAlert className="w-4 h-4 text-[#FF3B4E]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-[#FF3B4E] font-mono flex items-center gap-2">
              {MOCK_ENTITIES.filter((e) => e.role === 'BRIDGE_ENTITY').length}
              <span className="w-2 h-2 rounded-full bg-[#FF3B4E] animate-ping" />
            </div>
            <div className="text-[10px] text-[#FF3B4E] font-sans font-semibold">HIGH RISK</div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Connects independent syndicate nodes
          </div>
        </div>

        {/* KPI 3: Resolution Accuracy */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#20C8F4]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>CORRELATION ACCURACY</span>
            <Award className="w-4 h-4 text-[#20C8F4]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-[#20C8F4] font-mono">94.8%</div>
            <div className="text-[10px] text-[#19D3C5] font-sans font-semibold">HIGH</div>
          </div>
          <div className="w-full bg-[#050B14] h-1.5 rounded-full overflow-hidden border border-[#162032]">
            <div className="bg-gradient-to-r from-[#20C8F4] to-[#2388FF] h-full rounded-full w-[94.8%]" />
          </div>
        </div>

        {/* KPI 4: Linked Cross-Domain Identifiers */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#7867F5]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>LINKED IDENTIFIERS</span>
            <Zap className="w-4 h-4 text-[#7867F5]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-[#7867F5] font-mono">18,420</div>
            <div className="text-[10px] text-[#7867F5] font-sans font-semibold">MAPPED</div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Phone numbers, bank accounts, IPs & devices
          </div>
        </div>
      </div>

      {/* =========================================================
         FILTER & SEARCH COMMAND BAR
         ========================================================= */}
      <div className="bg-[#0A1424]/90 border border-[#162032] p-4 rounded-2xl flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#20C8F4] absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search entity name, ID, phone number, bank account, IP node..."
            className="w-full bg-[#050B14] border border-[#162032] focus:border-[#20C8F4] focus:shadow-[0_0_15px_rgba(32,200,244,0.2)] rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 outline-none transition-all font-mono"
          />
        </div>

        {/* Filter Category Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-thin">
          {(
            [
              { type: 'ALL', label: 'All Entities' },
              { type: 'PERSON', label: 'Persons' },
              { type: 'PHONE', label: 'Phones' },
              { type: 'BANK_ACCOUNT', label: 'Banks' },
              { type: 'IP_ADDRESS', label: 'IP Nodes' },
              { type: 'DEVICE', label: 'Devices' },
              { type: 'SOCIAL_ACCOUNT', label: 'Social' },
            ] as const
          ).map((item) => {
            const isSelected = selectedType === item.type;
            return (
              <button
                key={item.type}
                onClick={() => setSelectedType(item.type)}
                className={`px-3 py-1.5 rounded-xl border text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#20C8F4]/15 border-[#20C8F4] text-[#20C8F4] shadow-md shadow-[#20C8F4]/20'
                    : 'bg-[#050B14] border-[#162032] text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* =========================================================
         MAIN COMMAND CENTER GRID: LEFT DIRECTORY STREAM, RIGHT WORKSTATION
         ========================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: ENTITY DIRECTORY STREAM (5 COLS) */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex justify-between items-center px-1">
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-[#20C8F4]" /> ENTITY DIRECTORY STREAM ({filteredEntities.length})
            </div>
            <span className="text-[10px] text-slate-500 font-sans">Click to inspect dossier</span>
          </div>

          <div className="space-y-3 max-h-[720px] overflow-y-auto pr-1 scrollbar-thin">
            {filteredEntities.map((ent) => {
              const isSelected = activeProfileEntity.id === ent.id;
              const IconComp = getEntityIcon(ent.type);

              return (
                <div
                  key={ent.id}
                  onClick={() => {
                    setActiveProfileEntity(ent);
                    setSelectedItem({ type: 'ENTITY', data: ent });
                  }}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-3 relative group ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#20C8F4]/15 via-[#0A1424] to-[#050B14] border-[#20C8F4] shadow-xl shadow-[#20C8F4]/15'
                      : 'bg-[#0A1424]/80 hover:bg-[#0A1424] border-[#162032] hover:border-[#2388FF]/50 hover-lift'
                  }`}
                >
                  {/* Selected Active Bar Indicator */}
                  {isSelected && (
                    <div className="absolute left-0 top-3 bottom-3 w-1 bg-[#20C8F4] rounded-r-full shadow-sm shadow-[#20C8F4]" />
                  )}

                  {/* Header Row */}
                  <div className="flex justify-between items-start gap-2">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 ${
                          isSelected
                            ? 'bg-[#20C8F4]/20 border-[#20C8F4] text-[#20C8F4]'
                            : 'bg-[#050B14] border-[#162032] text-slate-400 group-hover:text-slate-200'
                        }`}
                      >
                        <IconComp className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-extrabold text-slate-100 text-xs tracking-wider">
                          {ent.name}
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono">
                          ID: <span className="text-[#20C8F4] font-semibold">{ent.id}</span>
                        </div>
                      </div>
                    </div>

                    <StatusBadge label={ent.role} variant={ent.role === 'BRIDGE_ENTITY' ? 'red' : 'cyan'} />
                  </div>

                  {/* Body Info Row */}
                  <div className="grid grid-cols-3 gap-2 pt-1 text-[10px] font-mono border-t border-[#162032]/80">
                    <div>
                      <div className="text-[8.5px] text-slate-400 uppercase">TYPE</div>
                      <div className="text-slate-300 font-bold truncate">{ent.type}</div>
                    </div>
                    <div>
                      <div className="text-[8.5px] text-slate-400 uppercase">CLUSTERS</div>
                      <div className="text-[#20C8F4] font-bold">{ent.connectedClustersCount} bridged</div>
                    </div>
                    <div className="text-right">
                      <div className="text-[8.5px] text-slate-400 uppercase">RISK SCORE</div>
                      <div className={`font-bold ${ent.riskScore >= 90 ? 'text-[#FF3B4E]' : 'text-amber-400'}`}>
                        {ent.riskScore}/100
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: 3D INTELLIGENCE PROFILE WORKSTATION (7 COLS) */}
        <div className="lg:col-span-7 bg-[#0A1424]/90 border border-[#162032] p-6 rounded-2xl space-y-6 shadow-2xl relative">
          {/* Subtle Corner Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#20C8F4]/5 rounded-full blur-2xl pointer-events-none" />

          {/* Profile Header */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-5 border-b border-[#162032] gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#20C8F4]/25 via-[#0A1424] to-[#2388FF]/20 border border-[#20C8F4] flex items-center justify-center text-[#20C8F4] shadow-xl shadow-[#20C8F4]/25 shrink-0">
                {React.createElement(getEntityIcon(activeProfileEntity.type), { className: 'w-7 h-7 drop-shadow-[0_0_8px_rgba(32,200,244,0.7)]' })}
              </div>
              <div>
                <div className="flex items-center gap-2.5">
                  <h2 className="text-base font-extrabold text-slate-100 tracking-wider font-mono">
                    {activeProfileEntity.name}
                  </h2>
                  <StatusBadge
                    label={activeProfileEntity.role}
                    variant={activeProfileEntity.role === 'BRIDGE_ENTITY' ? 'red' : 'cyan'}
                  />
                </div>
                <div className="text-xs text-slate-400 font-sans mt-1">
                  {activeProfileEntity.summary}
                </div>
              </div>
            </div>

            <div className="bg-[#050B14] border border-[#162032] p-3 rounded-xl text-center shrink-0 min-w-[110px]">
              <div className="text-[9px] text-slate-400 uppercase font-mono font-bold">THREAT RISK SCORE</div>
              <div className={`text-xl font-extrabold font-mono mt-0.5 ${activeProfileEntity.riskScore >= 90 ? 'text-[#FF3B4E]' : 'text-amber-400'}`}>
                {activeProfileEntity.riskScore}/100
              </div>
            </div>
          </div>

          {/* Resolved Cross-Domain Identifiers Grid */}
          <div className="bg-[#050B14] border border-[#162032] p-4.5 rounded-2xl space-y-3">
            <div className="text-[10px] text-[#20C8F4] font-bold uppercase tracking-wider flex items-center gap-1.5 font-mono">
              <Zap className="w-3.5 h-3.5" /> RESOLVED CROSS-DOMAIN IDENTIFIERS
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              {Object.entries(activeProfileEntity.identifiers).map(([key, val]) => (
                <div
                  key={key}
                  className="bg-[#0A1424] p-3 rounded-xl border border-[#162032] hover:border-[#20C8F4]/40 transition-all flex items-center justify-between group"
                >
                  <div className="space-y-0.5 overflow-hidden pr-2">
                    <div className="text-[9px] text-slate-400 uppercase font-mono tracking-wider">{key}</div>
                    <div className="text-[#20C8F4] font-mono font-bold truncate text-xs">{String(val)}</div>
                  </div>
                  <button
                    onClick={() => handleCopy(key, String(val))}
                    title="Copy identifier"
                    className="p-1.5 rounded-lg bg-[#050B14] border border-[#162032] hover:border-[#20C8F4] text-slate-400 hover:text-white transition-colors cursor-pointer shrink-0"
                  >
                    {copiedKey === key ? (
                      <Check className="w-3.5 h-3.5 text-[#19D3C5]" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Connected Intelligence Metrics Cards (3 Cards) */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-[#050B14] p-3.5 rounded-xl border border-[#162032] text-center space-y-1">
              <div className="text-[9px] text-slate-400 uppercase font-mono">CONNECTED NODES</div>
              <div className="text-xl font-extrabold text-slate-100 font-mono">
                {activeProfileEntity.connectedEntitiesCount}
              </div>
            </div>

            <div className="bg-[#050B14] p-3.5 rounded-xl border border-[#162032] text-center space-y-1">
              <div className="text-[9px] text-slate-400 uppercase font-mono">BRIDGED CLUSTERS</div>
              <div className="text-xl font-extrabold text-[#20C8F4] font-mono">
                {activeProfileEntity.connectedClustersCount}
              </div>
            </div>

            <div className="bg-[#050B14] p-3.5 rounded-xl border border-[#162032] text-center space-y-1">
              <div className="text-[9px] text-slate-400 uppercase font-mono">EVIDENCE ARTIFACTS</div>
              <div className="text-xl font-extrabold text-amber-400 font-mono">
                {activeProfileEntity.supportingEvidenceCount}
              </div>
            </div>
          </div>

          {/* System Prioritization & Threat Rationale */}
          <div className="bg-[#050B14] border border-[#162032] p-4.5 rounded-2xl space-y-2.5 font-sans">
            <div className="text-[10px] font-mono text-amber-400 uppercase font-bold flex items-center gap-2">
              <ShieldAlert className="w-4 h-4" /> SYSTEM THREAT PRIORITIZATION RATIONALE
            </div>
            <ul className="space-y-2 text-xs text-slate-300">
              {activeProfileEntity.whyPrioritized.map((reason, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-[#20C8F4] font-mono mt-0.5">•</span>
                  <span className="leading-relaxed">{reason}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Jumps Across Intelligence Modules */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            <button
              onClick={() => selectAndNavigate({ type: 'ENTITY', data: activeProfileEntity }, 5)}
              className="py-3 px-3 bg-gradient-to-r from-[#20C8F4]/15 via-[#20C8F4]/10 to-transparent hover:from-[#20C8F4]/25 border border-[#20C8F4]/50 hover:border-[#20C8F4] text-[#20C8F4] rounded-xl font-bold font-mono text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-[#20C8F4]/10"
            >
              <GitGraph className="w-4 h-4" /> Focus in Network
            </button>

            <button
              onClick={() => selectAndNavigate({ type: 'ENTITY', data: activeProfileEntity }, 4)}
              className="py-3 px-3 bg-[#050B14] hover:bg-[#0A1424] border border-[#162032] hover:border-[#2388FF]/60 text-slate-200 rounded-xl font-bold font-mono text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Clock className="w-4 h-4 text-[#2388FF]" /> Linked Timeline
            </button>

            <button
              onClick={() => selectAndNavigate({ type: 'ENTITY', data: activeProfileEntity }, 7)}
              className="py-3 px-3 bg-[#050B14] hover:bg-[#0A1424] border border-[#162032] hover:border-[#19D3C5]/60 text-slate-200 rounded-xl font-bold font-mono text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <DollarSign className="w-4 h-4 text-[#19D3C5]" /> Financial Escrow
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
