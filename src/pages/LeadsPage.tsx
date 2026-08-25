import React from 'react';
import { useInvestigationStore } from '../store/useInvestigationStore';
import { StatusBadge } from '../components/common/StatusBadge';
import { ConfidenceIndicator } from '../components/common/ConfidenceIndicator';
import {
  Target,
  AlertTriangle,
  ExternalLink,
  ShieldAlert,
  CheckCircle2,
  TrendingUp,
  Award,
  Zap,
  Activity,
} from 'lucide-react';

export const LeadsPage: React.FC = () => {
  const { leads, updateLeadStatus, selectAndNavigate, setSelectedItem } = useInvestigationStore();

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
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF3B4E]/25 via-[#0A1424] to-[#20C8F4]/20 border border-[#FF3B4E] flex items-center justify-center text-[#FF3B4E] shadow-lg shadow-[#FF3B4E]/20">
                <Target className="w-5 h-5 drop-shadow-[0_0_8px_rgba(255,59,78,0.7)]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-extrabold text-slate-100 tracking-wider uppercase font-mono">
                    PRIORITIZED INVESTIGATION LEADS DESK
                  </h1>
                  <span className="bg-[#FF3B4E]/15 border border-[#FF3B4E]/40 text-[#FF3B4E] text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    ACTIONABLE INTELLIGENCE
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-sans mt-0.5 max-w-3xl">
                  Actionable intelligence leads ranked by cross-domain correlation confidence, network centrality metrics, and law enforcement priority.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="bg-[#050B14] border border-[#162032] px-3.5 py-2 rounded-xl text-center">
              <div className="text-[9px] text-slate-400 font-mono uppercase">ACTIVE LEADS DESK</div>
              <div className="text-sm font-bold text-[#FF3B4E] flex items-center gap-1.5 justify-center">
                <span className="w-2 h-2 rounded-full bg-[#FF3B4E] animate-ping" /> {leads.length} ACTIONABLE
              </div>
            </div>
            <div className="bg-[#050B14] border border-[#162032] px-3.5 py-2 rounded-xl text-center">
              <div className="text-[9px] text-slate-400 font-mono uppercase">LEAD ASSIGNMENT</div>
              <div className="text-sm font-bold text-[#20C8F4]">INVESTIGATOR-07</div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
         TOP 4 KPI SUMMARY METRICS CARDS
         ========================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Active Leads */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#FF3B4E]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>ACTIONABLE LEADS</span>
            <Target className="w-4 h-4 text-[#FF3B4E]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-[#FF3B4E] font-mono">{leads.length} TARGETS</div>
            <div className="text-[10px] text-[#FF3B4E] font-sans font-semibold">CRITICAL</div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Ranked by AI graph centrality
          </div>
        </div>

        {/* KPI 2: Max Confidence */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#20C8F4]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>LEAD ACCURACY</span>
            <Award className="w-4 h-4 text-[#20C8F4]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-[#20C8F4] font-mono">94% MATCH</div>
            <div className="text-[10px] text-[#19D3C5] font-sans font-semibold">HIGH CONF</div>
          </div>
          <div className="w-full bg-[#050B14] h-1.5 rounded-full overflow-hidden border border-[#162032]">
            <div className="bg-gradient-to-r from-[#20C8F4] to-[#2388FF] h-full rounded-full w-[94%]" />
          </div>
        </div>

        {/* KPI 3: Assigned Officers */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#2388FF]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>ASSIGNED UNIT</span>
            <ShieldAlert className="w-4 h-4 text-[#2388FF]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-[#2388FF] font-mono">CYBER CELL</div>
            <div className="text-[10px] text-[#2388FF] font-sans font-semibold">SECTOR 17</div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Chandigarh Police Cyber Unit
          </div>
        </div>

        {/* KPI 4: Verification Status */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#7867F5]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>EVIDENCE TRACE</span>
            <CheckCircle2 className="w-4 h-4 text-[#7867F5]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-[#7867F5] font-mono">100% LINKED</div>
            <div className="text-[10px] text-[#7867F5] font-sans font-semibold">VERIFIED</div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Court admissible evidence signatures
          </div>
        </div>
      </div>

      {/* =========================================================
         LEADS STREAM CARDS
         ========================================================= */}
      <div className="space-y-6">
        {leads.map((lead) => (
          <div
            key={lead.id}
            onClick={() => setSelectedItem({ type: 'LEAD', data: lead })}
            className="bg-[#0A1424]/90 border border-[#162032] rounded-2xl p-6 space-y-5 hover:border-[#20C8F4]/40 transition-all shadow-2xl hover-lift cursor-pointer"
          >
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-[#162032] gap-4">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="text-[#FF3B4E] font-extrabold font-mono text-sm">[{lead.id}]</span>
                  <h2 className="text-base font-extrabold text-slate-100 font-mono tracking-wider">
                    {lead.title}
                  </h2>
                  <StatusBadge label={lead.priority} variant={lead.priority === 'CRITICAL' ? 'red' : 'amber'} />
                </div>
                <div className="text-xs text-slate-400 font-mono mt-1">
                  Target Node: <strong className="text-[#20C8F4]">{lead.targetEntityId}</strong> • Network Role: <strong className="text-slate-200">{lead.role}</strong>
                </div>
              </div>

              <div className="w-48 shrink-0">
                <ConfidenceIndicator score={lead.confidence} label="LEAD CONFIDENCE" />
              </div>
            </div>

            {/* Why Prioritized Rationale */}
            <div className="bg-[#050B14] border border-[#162032] p-5 rounded-2xl space-y-2.5 font-sans">
              <div className="text-[10px] font-mono text-amber-400 font-bold uppercase flex items-center gap-2">
                <AlertTriangle className="w-4 h-4" /> SYSTEM PRIORITIZATION & CENTRALITY RATIONALE
              </div>
              <ul className="space-y-2 text-xs text-slate-300">
                {lead.whyPrioritized.map((reason, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-[#20C8F4] font-mono mt-0.5">•</span>
                    <span className="leading-relaxed">{reason}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Status Mutation Controls & Traceability */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-3 border-t border-[#162032] font-mono text-xs">
              <div className="flex items-center gap-3 flex-wrap">
                <span className="text-slate-400 font-bold text-[11px]">MUTATE STATUS:</span>
                <div className="flex gap-1.5 flex-wrap">
                  {(['ACTIVE', 'UNDER_REVIEW', 'VERIFIED', 'DISMISSED'] as const).map((st) => (
                    <button
                      key={st}
                      onClick={() => updateLeadStatus(lead.id, st)}
                      className={`px-3 py-1.5 rounded-xl border text-[10px] font-extrabold transition-all cursor-pointer ${
                        lead.status === st
                          ? 'bg-[#20C8F4]/20 text-[#20C8F4] border-[#20C8F4] shadow-md shadow-[#20C8F4]/20'
                          : 'bg-[#050B14] text-slate-400 border-[#162032] hover:bg-[#0A1424] hover:text-slate-200'
                      }`}
                    >
                      {st.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <span className="text-[11px] text-slate-400">
                  Assigned: <strong className="text-slate-200">{lead.assignedInvestigator}</strong>
                </span>
                <button
                  onClick={() => selectAndNavigate({ type: 'LEAD', data: lead }, 5)}
                  className="px-4 py-2 bg-gradient-to-r from-[#20C8F4]/15 via-[#20C8F4]/10 to-transparent hover:from-[#20C8F4]/25 border border-[#20C8F4]/50 hover:border-[#20C8F4] text-[#20C8F4] rounded-xl font-bold font-mono text-xs flex items-center gap-2 transition-all cursor-pointer"
                >
                  Inspect Graph Trace <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
