import React, { useState } from 'react';
import { useInvestigationStore } from '../store/useInvestigationStore';
import type { DomainType } from '../types/investigation';
import { MOCK_TIMELINE } from '../data/syntheticDataset';
import { StatusBadge } from '../components/common/StatusBadge';
import {
  Clock,
  Database,
  PhoneCall,
  Landmark,
  Share2,
  Lock,
  Search,
  Filter,
  TrendingUp,
  Zap,
  ShieldAlert,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';

export const TimelinePage: React.FC = () => {
  const { selectedItem, setSelectedItem, selectAndNavigate } = useInvestigationStore();
  const [selectedDomain, setSelectedDomain] = useState<DomainType | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const selectedEventId =
    selectedItem?.type === 'TIMELINE_EVENT' ? selectedItem.data.id : null;

  const filteredEvents = MOCK_TIMELINE.filter((ev) => {
    const matchesDomain = selectedDomain === 'ALL' || ev.domain === selectedDomain;
    const matchesSearch =
      ev.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.primaryEntityId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (ev.secondaryEntityId && ev.secondaryEntityId.toLowerCase().includes(searchQuery.toLowerCase())) ||
      ev.evidenceId.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDomain && matchesSearch;
  });

  const getDomainIcon = (domain: DomainType) => {
    switch (domain) {
      case 'CDR':
        return PhoneCall;
      case 'BANKING':
        return Landmark;
      case 'IPDR':
        return Lock;
      case 'SOCIAL':
        return Share2;
      default:
        return Database;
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
                <Clock className="w-5 h-5 drop-shadow-[0_0_8px_rgba(32,200,244,0.7)]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-extrabold text-slate-100 tracking-wider uppercase font-mono">
                    UNIFIED CHRONOLOGICAL TIMELINE WORKSTATION
                  </h1>
                  <span className="bg-[#20C8F4]/15 border border-[#20C8F4]/40 text-[#20C8F4] text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    TIME-SYNCED
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-sans mt-0.5 max-w-3xl">
                  Temporal alignment of telecommunication call bursts, financial transfers, IP exfiltration sessions, and OSINT broadcasts into a master timeline sequence.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="bg-[#050B14] border border-[#162032] px-3.5 py-2 rounded-xl text-center">
              <div className="text-[9px] text-slate-400 font-mono uppercase">TEMPORAL PRECISION</div>
              <div className="text-sm font-bold text-[#20C8F4]">±1 SECOND ALIGNED</div>
            </div>
            <div className="bg-[#050B14] border border-[#162032] px-3.5 py-2 rounded-xl text-center">
              <div className="text-[9px] text-slate-400 font-mono uppercase">SEQUENTIAL CORRELATION</div>
              <div className="text-sm font-bold text-[#19D3C5] flex items-center gap-1.5 justify-center">
                <span className="w-2 h-2 rounded-full bg-[#19D3C5] animate-pulse" /> 98.4% SYNC
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
         TOP 4 KPI SUMMARY METRICS CARDS
         ========================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Total Temporal Events */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#20C8F4]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>TOTAL TIMELINE EVENTS</span>
            <Clock className="w-4 h-4 text-[#20C8F4]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-slate-100 font-mono">8,420</div>
            <div className="text-[10px] text-[#19D3C5] font-sans font-semibold flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +42 today
            </div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Chronologically indexed across case database
          </div>
        </div>

        {/* KPI 2: High Velocity Event Bursts */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#FF3B4E]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>HIGH-VELOCITY BURSTS</span>
            <Zap className="w-4 h-4 text-[#FF3B4E]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-[#FF3B4E] font-mono flex items-center gap-2">
              3 SPIKES
              <span className="w-2 h-2 rounded-full bg-[#FF3B4E] animate-ping" />
            </div>
            <div className="text-[10px] text-[#FF3B4E] font-sans font-semibold">ANOMALOUS</div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Multi-domain activity within 35-min window
          </div>
        </div>

        {/* KPI 3: Cross Domain Alignment */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#2388FF]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>DOMAIN COVERAGE</span>
            <Database className="w-4 h-4 text-[#2388FF]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-[#2388FF] font-mono">4 DOMAINS</div>
            <div className="text-[10px] text-[#2388FF] font-sans font-semibold">CDR/BANK/IP</div>
          </div>
          <div className="w-full bg-[#050B14] h-1.5 rounded-full overflow-hidden border border-[#162032]">
            <div className="bg-gradient-to-r from-[#20C8F4] to-[#2388FF] h-full rounded-full w-[98.4%]" />
          </div>
        </div>

        {/* KPI 4: Primary Target Footprint */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#7867F5]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>TARGET FOCUS</span>
            <ShieldAlert className="w-4 h-4 text-[#7867F5]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-xl font-extrabold text-[#7867F5] font-mono truncate max-w-[140px]">
              NODE-17
            </div>
            <div className="text-[10px] text-[#7867F5] font-sans font-semibold">ACTIVE</div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Primary suspect in Tricity cyber network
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
            placeholder="Search event title, description, entity ID, evidence..."
            className="w-full bg-[#050B14] border border-[#162032] focus:border-[#20C8F4] focus:shadow-[0_0_15px_rgba(32,200,244,0.2)] rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 outline-none transition-all font-mono"
          />
        </div>

        {/* Filter Category Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-thin">
          {(
            [
              { type: 'ALL', label: 'All Event Domains' },
              { type: 'CDR', label: 'CDR Telecommunications' },
              { type: 'BANKING', label: 'Banking Transfers' },
              { type: 'IPDR', label: 'IPDR Cyber Sessions' },
              { type: 'SOCIAL', label: 'Social OSINT' },
            ] as const
          ).map((item) => {
            const isSelected = selectedDomain === item.type;
            return (
              <button
                key={item.type}
                onClick={() => setSelectedDomain(item.type)}
                className={`px-3.5 py-1.5 rounded-xl border text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer ${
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
         MAIN VERTICAL TIMELINE CONTAINER
         ========================================================= */}
      <div className="bg-[#0A1424]/90 border border-[#162032] p-6 sm:p-8 rounded-2xl space-y-6 relative shadow-2xl">
        {/* Laser Spine Vertical Line */}
        <div className="absolute top-8 bottom-8 left-10 sm:left-12 w-0.5 bg-gradient-to-b from-[#20C8F4] via-[#2388FF] to-[#7867F5] opacity-40" />

        <div className="space-y-6 relative z-10">
          {filteredEvents.map((event) => {
            const Icon = getDomainIcon(event.domain);
            const isSelected = selectedEventId === event.id;
            const isRelated =
              selectedItem?.type === 'TIMELINE_EVENT' &&
              selectedItem.data.relatedEventIds.includes(event.id);
            const isDimmed = selectedEventId !== null && !isSelected && !isRelated;

            return (
              <div
                key={event.id}
                onClick={() => setSelectedItem({ type: 'TIMELINE_EVENT', data: event })}
                className={`flex gap-5 sm:gap-6 items-start cursor-pointer transition-all duration-300 ${
                  isDimmed ? 'opacity-40 scale-98' : 'opacity-100 scale-100'
                }`}
              >
                {/* Node Bullet Icon */}
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-all shrink-0 mt-1 ${
                    isSelected
                      ? 'bg-[#20C8F4]/20 border-[#20C8F4] text-[#20C8F4] shadow-xl shadow-[#20C8F4]/30 scale-110'
                      : isRelated
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300 shadow-lg shadow-amber-500/20'
                      : 'bg-[#050B14] border-[#162032] text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>

                {/* Event Card */}
                <div
                  className={`flex-1 p-5 rounded-2xl border transition-all space-y-3 ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#20C8F4]/15 via-[#0A1424] to-[#050B14] border-[#20C8F4] shadow-2xl shadow-[#20C8F4]/15'
                      : isRelated
                      ? 'bg-gradient-to-r from-amber-500/15 via-[#0A1424] to-[#050B14] border-amber-500/80 shadow-xl shadow-amber-500/10'
                      : 'bg-[#050B14] border-[#162032] hover:border-[#2388FF]/50 hover-lift'
                  }`}
                >
                  <div className="flex flex-wrap justify-between items-center gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="font-extrabold text-[#20C8F4] text-xs font-mono">
                        {event.timestamp}
                      </span>
                      <StatusBadge label={event.domain} variant="cyan" />
                    </div>
                    {isSelected && (
                      <span className="text-[10px] bg-[#20C8F4]/15 text-[#20C8F4] border border-[#20C8F4]/40 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                        SELECTED FOCUS
                      </span>
                    )}
                    {isRelated && (
                      <span className="text-[10px] bg-amber-500/15 text-amber-400 border border-amber-500/40 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                        CONNECTED IN SEQUENCE
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-sm font-extrabold text-slate-100 tracking-wider">
                      {event.title}
                    </h3>
                    <p className="text-xs text-slate-300 font-sans leading-relaxed mt-1">
                      {event.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-slate-400 bg-[#0A1424] p-3 rounded-xl border border-[#162032]">
                    <div>
                      PRIMARY ENTITY: <span className="text-slate-200 font-bold">{event.primaryEntityId}</span>
                    </div>
                    {event.secondaryEntityId && (
                      <div>
                        TARGET ENTITY: <span className="text-[#20C8F4] font-bold">{event.secondaryEntityId}</span>
                      </div>
                    )}
                    {event.value && (
                      <div>
                        VALUE: <span className="text-amber-400 font-bold">{event.value}</span>
                      </div>
                    )}
                    <div>
                      EVIDENCE REF: <span className="text-[#19D3C5] font-bold">{event.evidenceId}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
