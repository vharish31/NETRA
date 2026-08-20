import React from 'react';
import { useInvestigationStore } from '../store/useInvestigationStore';
import { StatusBadge } from '../components/common/StatusBadge';
import {
  ShieldAlert,
  Target,
  GitCompare,
  AlertOctagon,
  Clock,
  ArrowRight,
} from 'lucide-react';
import {
  CURRENT_CASE,
  MOCK_ENTITIES,
  MOCK_LEADS,
  MOCK_CORRELATIONS,
  MOCK_ANOMALIES,
  MOCK_TIMELINE,
} from '../data/syntheticDataset';

export const OverviewPage: React.FC = () => {
  const { selectAndNavigate, setSelectedItem, setActiveTab } = useInvestigationStore();

  return (
    <div className="space-y-4 max-w-7xl mx-auto">
      {/* Command Center Header Banner */}
      <div className="bg-[#0A1220] border border-[#162032] p-4 rounded-lg flex flex-col md:flex-row justify-between md:items-center gap-4 shadow-lg">
        <div>
          <div className="flex items-center gap-2 mb-1 font-mono text-xs text-slate-400">
            <span className="text-[#00D9FF] font-bold">{CURRENT_CASE.id}</span>
            <span>/</span>
            <span className="text-slate-200 font-semibold">{CURRENT_CASE.title}</span>
          </div>
          <h1 className="text-lg font-bold font-mono text-slate-100 uppercase tracking-tight">
            National Cybercrime Intelligence Overview
          </h1>
          <p className="text-xs text-slate-400 max-w-2xl mt-0.5 font-sans">
            Unified threat intelligence synthesizing CDR, IPDR, banking transfers, and OSINT feeds for law enforcement investigation.
          </p>
        </div>

        {/* Footprint Gauge */}
        <div className="flex items-center gap-4 bg-[#060B14] border border-[#162032] p-3 rounded-lg shrink-0">
          <div className="relative w-16 h-16 flex items-center justify-center">
            <svg className="w-16 h-16 transform -rotate-90">
              <circle cx="32" cy="32" r="26" stroke="#162032" strokeWidth="6" fill="transparent" />
              <circle
                cx="32"
                cy="32"
                r="26"
                stroke="#FF3B4E"
                strokeWidth="6"
                fill="transparent"
                strokeDasharray="163"
                strokeDashoffset="21"
                className="transition-all duration-1000"
              />
            </svg>
            <span className="absolute font-mono text-sm font-bold text-[#FF3B4E]">
              {CURRENT_CASE.digitalFootprintScore}%
            </span>
          </div>
          <div>
            <div className="font-mono text-[10px] text-slate-400 uppercase tracking-wider">
              DIGITAL FOOTPRINT SCORE
            </div>
            <div className="font-mono text-xs font-bold text-[#FF3B4E] uppercase flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5" /> CRITICAL THREAT LEVEL
            </div>
            <div className="text-[10px] text-slate-400 font-mono">14 Cross-Domain Matches</div>
          </div>
        </div>
      </div>

      {/* Top 3 Columns Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Priority Leads Card */}
        <div className="bg-[#0A1220] border border-[#162032] p-4 rounded-lg space-y-3 shadow-md">
          <div className="flex justify-between items-center pb-2 border-b border-[#162032]">
            <span className="font-mono text-xs font-bold text-[#FF3B4E] uppercase tracking-wider flex items-center gap-1.5">
              <Target className="w-4 h-4" /> PRIORITY LEADS
            </span>
            <button
              onClick={() => setActiveTab(12)}
              className="text-[10px] font-mono text-[#00D9FF] hover:underline flex items-center gap-1"
            >
              View Desk ({MOCK_LEADS.length}) <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-2 font-mono text-xs">
            {MOCK_LEADS.map((lead) => (
              <div
                key={lead.id}
                onClick={() => setSelectedItem({ type: 'LEAD', data: lead })}
                className="p-2.5 bg-[#060B14] hover:bg-[#101A2B] border border-[#162032] hover:border-[#147DFF] rounded cursor-pointer transition-all space-y-1 group"
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-slate-200 group-hover:text-[#00D9FF]">{lead.title}</span>
                  <StatusBadge label={lead.priority} variant={lead.priority === 'CRITICAL' ? 'red' : 'amber'} />
                </div>
                <div className="flex justify-between text-[10px] text-slate-400">
                  <span>Role: {lead.role}</span>
                  <span className="text-[#00D9FF]">Confidence: {lead.confidence}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Cross-Domain Correlations Card */}
        <div className="bg-[#0A1220] border border-[#162032] p-4 rounded-lg space-y-3 shadow-md">
          <div className="flex justify-between items-center pb-2 border-b border-[#162032]">
            <span className="font-mono text-xs font-bold text-[#7C5CFF] uppercase tracking-wider flex items-center gap-1.5">
              <GitCompare className="w-4 h-4" /> CROSS-DOMAIN CORRELATIONS
            </span>
            <button
              onClick={() => setActiveTab(10)}
              className="text-[10px] font-mono text-[#00D9FF] hover:underline flex items-center gap-1"
            >
              View Engine <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-2 font-mono text-xs">
            {MOCK_CORRELATIONS.map((corr) => (
              <div
                key={corr.id}
                onClick={() => selectAndNavigate({ type: 'ENTITY', data: MOCK_ENTITIES[0] }, 10)}
                className="p-2.5 bg-[#060B14] hover:bg-[#101A2B] border border-[#162032] hover:border-[#7C5CFF] rounded cursor-pointer transition-all space-y-1 group"
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-slate-200 group-hover:text-[#7C5CFF] truncate max-w-[200px]">
                    {corr.title}
                  </span>
                  <span className="text-[10px] text-[#7C5CFF] font-bold bg-[#7C5CFF]/10 border border-[#7C5CFF]/30 px-1.5 py-0.5 rounded">
                    {corr.confidence}%
                  </span>
                </div>
                <div className="flex gap-1">
                  {corr.domains.map((dom) => (
                    <span key={dom} className="text-[9px] bg-[#0A1220] text-slate-400 px-1 rounded border border-[#162032]">
                      {dom}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Anomalies Card */}
        <div className="bg-[#0A1220] border border-[#162032] p-4 rounded-lg space-y-3 shadow-md">
          <div className="flex justify-between items-center pb-2 border-b border-[#162032]">
            <span className="font-mono text-xs font-bold text-[#FFB020] uppercase tracking-wider flex items-center gap-1.5">
              <AlertOctagon className="w-4 h-4" /> ACTIVE ANOMALIES
            </span>
            <button
              onClick={() => setActiveTab(11)}
              className="text-[10px] font-mono text-[#00D9FF] hover:underline flex items-center gap-1"
            >
              Inspect All ({MOCK_ANOMALIES.length}) <ArrowRight className="w-3 h-3" />
            </button>
          </div>

          <div className="space-y-2 font-mono text-xs">
            {MOCK_ANOMALIES.slice(0, 3).map((anom) => (
              <div
                key={anom.id}
                onClick={() => setSelectedItem({ type: 'ANOMALY', data: anom })}
                className="p-2.5 bg-[#060B14] hover:bg-[#101A2B] border border-[#162032] hover:border-[#FFB020] rounded cursor-pointer transition-all space-y-1 group"
              >
                <div className="flex justify-between items-center">
                  <span className="font-bold text-slate-200 group-hover:text-[#FFB020] truncate max-w-[200px]">
                    {anom.title}
                  </span>
                  <StatusBadge label={anom.severity} variant={anom.severity === 'CRITICAL' ? 'red' : 'amber'} />
                </div>
                <p className="text-[10px] text-slate-400 font-sans line-clamp-1">{anom.whyFlagged}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mini Unified Timeline Scrubber */}
      <div className="bg-[#0A1220] border border-[#162032] p-4 rounded-lg space-y-3 shadow-md">
        <div className="flex justify-between items-center pb-2 border-b border-[#162032]">
          <span className="font-mono text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-[#00D9FF]" /> UNIFIED EVENT SEQUENCE SCRUBBER
          </span>
          <button
            onClick={() => setActiveTab(4)}
            className="text-[10px] font-mono text-[#00D9FF] hover:underline flex items-center gap-1"
          >
            Full Timeline View <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Event Horizontal Bar */}
        <div className="relative pt-6 pb-2 px-4">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-[#162032] -translate-y-1/2" />

          <div className="grid grid-cols-4 gap-4 relative z-10 font-mono text-xs">
            {MOCK_TIMELINE.map((event) => (
              <div
                key={event.id}
                onClick={() => setSelectedItem({ type: 'TIMELINE_EVENT', data: event })}
                className="bg-[#060B14] border border-[#162032] hover:border-[#147DFF] p-2.5 rounded shadow-lg cursor-pointer transition-all hover:-translate-y-0.5 space-y-1"
              >
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-[#00D9FF] font-bold">{event.timestamp.split(' ')[1]}</span>
                  <StatusBadge label={event.domain} variant="blue" />
                </div>
                <div className="font-bold text-slate-200 text-xs truncate">{event.title}</div>
                <div className="text-[10px] text-slate-400 truncate">{event.primaryEntityId}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
