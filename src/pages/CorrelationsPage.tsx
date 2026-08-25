import React from 'react';
import { useInvestigationStore } from '../store/useInvestigationStore';
import { MOCK_CORRELATIONS } from '../data/syntheticDataset';
import { ConfidenceIndicator } from '../components/common/ConfidenceIndicator';
import { StatusBadge } from '../components/common/StatusBadge';
import {
  GitCompare,
  ArrowRight,
  Database,
  ShieldCheck,
  CheckCircle2,
  Clock,
  GitGraph,
  TrendingUp,
  Award,
  Zap,
  Activity,
} from 'lucide-react';

export const CorrelationsPage: React.FC = () => {
  const { selectAndNavigate } = useInvestigationStore();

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
                <GitCompare className="w-5 h-5 drop-shadow-[0_0_8px_rgba(32,200,244,0.7)]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-extrabold text-slate-100 tracking-wider uppercase font-mono">
                    CROSS-DOMAIN CORRELATION DISCOVERY ENGINE
                  </h1>
                  <span className="bg-[#20C8F4]/15 border border-[#20C8F4]/40 text-[#20C8F4] text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    AI LINK ENGINE ACTIVE
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-sans mt-0.5 max-w-3xl">
                  Automated multi-layer entity link analysis discovering hidden relationships across CDR telecommunications, banking transfers, IPDR sessions, and OSINT posts.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="bg-[#050B14] border border-[#162032] px-3.5 py-2 rounded-xl text-center">
              <div className="text-[9px] text-slate-400 font-mono uppercase">DISCOVERY ENGINE</div>
              <div className="text-sm font-bold text-[#19D3C5] flex items-center gap-1.5 justify-center">
                <Activity className="w-4 h-4 text-[#19D3C5]" /> 92% ACCURACY
              </div>
            </div>
            <div className="bg-[#050B14] border border-[#162032] px-3.5 py-2 rounded-xl text-center">
              <div className="text-[9px] text-slate-400 font-mono uppercase">LINK ALGORITHM</div>
              <div className="text-sm font-bold text-[#20C8F4]">GRAPH MATCH</div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
         TOP 4 KPI SUMMARY METRICS CARDS
         ========================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Discovered Correlations */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#20C8F4]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>DISCOVERED CORRELATIONS</span>
            <GitCompare className="w-4 h-4 text-[#20C8F4]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-slate-100 font-mono">03 CLUSTERS</div>
            <div className="text-[10px] text-[#19D3C5] font-sans font-semibold flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> HIGH CONF
            </div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Cross-domain links matched across datasets
          </div>
        </div>

        {/* KPI 2: High Confidence Match */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#19D3C5]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>MAX MATCH SCORE</span>
            <Award className="w-4 h-4 text-[#19D3C5]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-[#19D3C5] font-mono">92% MATCH</div>
            <div className="text-[10px] text-[#19D3C5] font-sans font-semibold">CONFIRMED</div>
          </div>
          <div className="w-full bg-[#050B14] h-1.5 rounded-full overflow-hidden border border-[#162032]">
            <div className="bg-gradient-to-r from-[#19D3C5] to-[#20C8F4] h-full rounded-full w-[92%]" />
          </div>
        </div>

        {/* KPI 3: Linked Domains */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#2388FF]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>LINKED DOMAINS</span>
            <Database className="w-4 h-4 text-[#2388FF]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-[#2388FF] font-mono">CDR/BANK/IP</div>
            <div className="text-[10px] text-[#2388FF] font-sans font-semibold">CROSS-DOM</div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Telecom, banking & IP sessions aligned
          </div>
        </div>

        {/* KPI 4: Primary Bridge Entity */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#7867F5]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>PRIMARY BRIDGE NODE</span>
            <Zap className="w-4 h-4 text-[#7867F5]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-xl font-extrabold text-[#7867F5] font-mono truncate max-w-[140px]">
              NODE-17
            </div>
            <div className="text-[10px] text-[#7867F5] font-sans font-semibold">BRIDGED</div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Connects 4 independent clusters
          </div>
        </div>
      </div>

      {/* =========================================================
         CORRELATION CARDS STREAM
         ========================================================= */}
      <div className="space-y-6">
        {MOCK_CORRELATIONS.map((corr) => (
          <div
            key={corr.id}
            className="bg-[#0A1424]/90 border border-[#162032] rounded-2xl p-6 space-y-5 hover:border-[#20C8F4]/40 transition-all shadow-2xl hover-lift"
          >
            {/* Card Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-[#162032] gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2.5">
                  <h2 className="text-sm font-extrabold text-slate-100 font-mono tracking-wider">
                    {corr.title}
                  </h2>
                  <span className="text-[10px] text-[#20C8F4] font-mono font-bold">[{corr.id}]</span>
                </div>
                <div className="flex gap-1.5">
                  {corr.domains.map((dom) => (
                    <StatusBadge key={dom} label={dom} variant="cyan" />
                  ))}
                </div>
              </div>

              <div className="w-52 shrink-0">
                <ConfidenceIndicator score={corr.confidence} label="CORRELATION CONFIDENCE" />
              </div>
            </div>

            {/* Explanation & Event Sequence */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="bg-[#050B14] border border-[#162032] p-4.5 rounded-2xl space-y-2">
                <div className="text-[10px] text-[#20C8F4] uppercase font-bold tracking-wider font-mono">
                  CORRELATION EXPLANATION RATIONALE
                </div>
                <p className="text-xs text-slate-300 font-sans leading-relaxed pt-1">
                  {corr.explanation}
                </p>
                <div className="pt-2 text-[10px] text-slate-400 font-mono border-t border-[#162032]">
                  Entities Involved: <span className="text-[#20C8F4] font-bold">{corr.entitiesInvolved.join(', ')}</span>
                </div>
              </div>

              <div className="bg-[#050B14] border border-[#162032] p-4.5 rounded-2xl space-y-2">
                <div className="text-[10px] text-amber-400 uppercase font-bold tracking-wider font-mono">
                  TEMPORAL EVENT SEQUENCE (CHRONOLOGICAL)
                </div>
                <ul className="space-y-2 text-xs text-slate-300 pt-1">
                  {corr.eventSequence.map((seq, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#20C8F4] shrink-0" />
                      <span className="leading-relaxed">{seq}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Supporting Evidence & Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-3 border-t border-[#162032] text-xs">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-slate-400 font-mono text-[11px]">Supporting Evidence ({corr.supportingEvidenceIds.length}):</span>
                {corr.supportingEvidenceIds.map((evId) => (
                  <span key={evId} className="text-[10px] bg-[#050B14] border border-[#162032] text-amber-400 font-bold px-2.5 py-1 rounded-lg font-mono">
                    {evId}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => selectAndNavigate({ type: 'ENTITY', data: { id: corr.entitiesInvolved[0] } as any }, 5)}
                  className="px-3.5 py-2 bg-gradient-to-r from-[#20C8F4]/15 via-[#20C8F4]/10 to-transparent hover:from-[#20C8F4]/25 border border-[#20C8F4]/50 hover:border-[#20C8F4] text-[#20C8F4] rounded-xl font-bold font-mono text-xs flex items-center gap-2 transition-all cursor-pointer"
                >
                  <GitGraph className="w-3.5 h-3.5" /> Inspect Graph
                </button>
                <button
                  onClick={() => selectAndNavigate({ type: 'TIMELINE_EVENT', data: { id: 'TL-01' } as any }, 4)}
                  className="px-3.5 py-2 bg-[#050B14] hover:bg-[#0A1424] border border-[#162032] hover:border-[#2388FF]/60 text-slate-200 rounded-xl font-bold font-mono text-xs flex items-center gap-2 transition-all cursor-pointer"
                >
                  <Clock className="w-3.5 h-3.5 text-[#2388FF]" /> View Timeline Chain
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
