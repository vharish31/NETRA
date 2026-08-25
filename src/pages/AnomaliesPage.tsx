import React, { useState } from 'react';
import { useInvestigationStore } from '../store/useInvestigationStore';
import { Anomaly, AnomalyCategory } from '../types/investigation';
import { MOCK_ANOMALIES } from '../data/syntheticDataset';
import { StatusBadge } from '../components/common/StatusBadge';
import { ConfidenceIndicator } from '../components/common/ConfidenceIndicator';
import {
  AlertOctagon,
  AlertTriangle,
  Filter,
  CheckCircle2,
  ExternalLink,
  ShieldAlert,
  TrendingUp,
  Zap,
  Activity,
} from 'lucide-react';

export const AnomaliesPage: React.FC = () => {
  const { anomalies, updateAnomalyStatus, setSelectedItem, selectAndNavigate } = useInvestigationStore();
  const [selectedCategory, setSelectedCategory] = useState<AnomalyCategory | 'ALL'>('ALL');

  const anomalyList = anomalies && anomalies.length > 0 ? anomalies : MOCK_ANOMALIES;

  const filteredAnomalies = anomalyList.filter(
    (anom) => selectedCategory === 'ALL' || anom.category === selectedCategory
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto font-mono text-xs select-none pb-10 animate-fade-in-up">
      {/* =========================================================
         HERO COMMAND BAR HEADER
         ========================================================= */}
      <div className="bg-gradient-to-r from-[#0A1424] via-[#0D1B2E] to-[#050B14] border border-[#FF3B4E]/40 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
        {/* Glowing Background Radial Atmosphere */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF3B4E]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-[#20C8F4]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row justify-between lg:items-center gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FF3B4E]/25 via-[#0A1424] to-[#20C8F4]/20 border border-[#FF3B4E] flex items-center justify-center text-[#FF3B4E] shadow-lg shadow-[#FF3B4E]/20">
                <AlertOctagon className="w-5 h-5 drop-shadow-[0_0_8px_rgba(255,59,78,0.7)] animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-extrabold text-slate-100 tracking-wider uppercase font-mono">
                    ALGORITHMIC ANOMALY DETECTION & TRIAGE CENTER
                  </h1>
                  <span className="bg-[#FF3B4E]/15 border border-[#FF3B4E]/40 text-[#FF3B4E] text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FF3B4E] animate-ping" /> CRITICAL MONITORING
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-sans mt-0.5 max-w-3xl">
                  Statistical deviation monitoring flagging sudden call bursts, high-velocity fund routing, rogue bridge nodes, and GPS location conflicts.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="bg-[#050B14] border border-[#162032] px-3.5 py-2 rounded-xl text-center">
              <div className="text-[9px] text-slate-400 font-mono uppercase">STATISTICAL ENGINE</div>
              <div className="text-sm font-bold text-[#FF3B4E]">3.5-SIGMA DEVIATION</div>
            </div>
            <div className="bg-[#050B14] border border-[#162032] px-3.5 py-2 rounded-xl text-center">
              <div className="text-[9px] text-slate-400 font-mono uppercase">TRIAGE STATUS</div>
              <div className="text-sm font-bold text-[#20C8F4]">HIGH PRIORITY</div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
         TOP 4 KPI SUMMARY METRICS CARDS
         ========================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Active Anomalies */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#FF3B4E]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>FLAGGED ANOMALIES</span>
            <AlertOctagon className="w-4 h-4 text-[#FF3B4E]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-[#FF3B4E] font-mono flex items-center gap-2">
              04 FLAGGED
              <span className="w-2 h-2 rounded-full bg-[#FF3B4E] animate-ping" />
            </div>
            <div className="text-[10px] text-[#FF3B4E] font-sans font-semibold">ACTION NEEDED</div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Detected across 5 operational modules
          </div>
        </div>

        {/* KPI 2: Max Variance */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#FF3B4E]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>MAX VARIANCE SPIKE</span>
            <Zap className="w-4 h-4 text-[#FF3B4E]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-[#FF3B4E] font-mono">+675% VAR</div>
            <div className="text-[10px] text-[#FF3B4E] font-sans font-semibold">CALL BURST</div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Phone-04 call spike post transfer
          </div>
        </div>

        {/* KPI 3: High Confidence Flags */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#20C8F4]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>DETECTION ACCURACY</span>
            <Activity className="w-4 h-4 text-[#20C8F4]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-[#20C8F4] font-mono">96.2%</div>
            <div className="text-[10px] text-[#19D3C5] font-sans font-semibold">HIGH CONF</div>
          </div>
          <div className="w-full bg-[#050B14] h-1.5 rounded-full overflow-hidden border border-[#162032]">
            <div className="bg-gradient-to-r from-[#20C8F4] to-[#2388FF] h-full rounded-full w-[96.2%]" />
          </div>
        </div>

        {/* KPI 4: Primary Target Node */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#7867F5]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>PRIMARY ANOMALY TARGET</span>
            <ShieldAlert className="w-4 h-4 text-[#7867F5]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-xl font-extrabold text-[#7867F5] font-mono truncate max-w-[140px]">
              NODE-17
            </div>
            <div className="text-[10px] text-[#7867F5] font-sans font-semibold">SUSPECT</div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Participates in multi-tier transfers
          </div>
        </div>
      </div>

      {/* =========================================================
         FILTER COMMAND BAR
         ========================================================= */}
      <div className="bg-[#0A1424]/90 border border-[#162032] p-4 rounded-2xl flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
        <div className="text-xs text-slate-300 font-bold uppercase font-mono flex items-center gap-2">
          <Filter className="w-4 h-4 text-[#20C8F4]" /> FILTER ANOMALIES BY CATEGORY
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-thin">
          {(
            [
              { type: 'ALL', label: 'All Categories' },
              { type: 'COMMUNICATION', label: 'Communication' },
              { type: 'FINANCIAL', label: 'Financial' },
              { type: 'NETWORK', label: 'Network' },
              { type: 'CYBER', label: 'Cyber Exfiltration' },
              { type: 'GEO', label: 'Geo Conflict' },
            ] as const
          ).map((item) => {
            const isSelected = selectedCategory === item.type;
            return (
              <button
                key={item.type}
                onClick={() => setSelectedCategory(item.type)}
                className={`px-3.5 py-1.5 rounded-xl border text-[11px] font-bold whitespace-nowrap transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#FF3B4E]/15 border-[#FF3B4E] text-[#FF3B4E] shadow-md shadow-[#FF3B4E]/20'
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
         ANOMALY CARDS GRID
         ========================================================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredAnomalies.map((anom) => (
          <div
            key={anom.id}
            onClick={() => setSelectedItem({ type: 'ANOMALY', data: anom })}
            className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#FF3B4E]/60 p-6 rounded-2xl space-y-4 cursor-pointer transition-all shadow-2xl hover-lift group"
          >
            <div className="flex justify-between items-start gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <h3 className="font-extrabold text-slate-100 text-sm font-mono tracking-wider group-hover:text-[#FF3B4E] transition-colors">
                    {anom.title}
                  </h3>
                  <StatusBadge label={anom.severity} variant={anom.severity === 'CRITICAL' ? 'red' : 'amber'} />
                </div>
                <div className="text-[10px] text-slate-400 font-mono">
                  Category: <strong className="text-slate-200">{anom.category}</strong> • Target Node: <strong className="text-[#20C8F4]">{anom.entityId}</strong>
                </div>
              </div>

              <div className="w-32 shrink-0">
                <ConfidenceIndicator score={anom.confidence} label="CONFIDENCE" />
              </div>
            </div>

            {/* Why Flagged */}
            <div className="bg-[#050B14] border border-[#162032] p-4 rounded-xl font-sans text-xs space-y-1.5">
              <div className="text-[10px] font-mono text-amber-400 font-bold uppercase flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5" /> WHY FLAGGED BY DETECT ENGINE
              </div>
              <p className="text-slate-300 leading-relaxed">{anom.whyFlagged}</p>
            </div>

            {/* Statistical Metric */}
            <div className="flex justify-between items-center text-[10px] bg-[#050B14] p-3 rounded-xl border border-[#162032] font-mono">
              <span className="text-slate-400">STATISTICAL METRIC:</span>
              <span className="text-[#20C8F4] font-extrabold">{anom.statisticalMetrics}</span>
            </div>

            {/* Status Triage Controls */}
            <div
              className="pt-2 border-t border-[#162032] flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-xs"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[10px] text-slate-400 font-bold">STATUS:</span>
                {(['CONFIRMED', 'UNDER_REVIEW', 'RESOLVED', 'FALSE_POSITIVE'] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => updateAnomalyStatus(anom.id, st as any)}
                    className={`px-2 py-0.5 rounded text-[9px] font-bold border transition-all cursor-pointer ${
                      anom.status === st
                        ? 'bg-[#FF3B4E]/20 text-[#FF3B4E] border-[#FF3B4E]'
                        : 'bg-[#050B14] text-slate-400 border-[#162032] hover:text-slate-200'
                    }`}
                  >
                    {st.replace('_', ' ')}
                  </button>
                ))}
              </div>

              <button
                onClick={() => selectAndNavigate({ type: 'ANOMALY', data: anom }, 5)}
                className="px-3 py-1 bg-[#050B14] hover:bg-[#101A2B] border border-[#20C8F4]/40 hover:border-[#20C8F4] text-[#20C8F4] font-bold text-[10px] rounded flex items-center gap-1 transition-all cursor-pointer shrink-0"
              >
                Inspect Graph <ExternalLink className="w-3 h-3" />
              </button>
            </div>

            {/* Evidence References */}
            <div className="flex justify-between items-center text-[10px] text-slate-400 border-t border-[#162032] pt-2 font-mono">
              <span>Timestamp: {anom.timestamp}</span>
              <span>Evidence: <strong className="text-amber-400">{anom.supportingEvidenceIds.join(', ')}</strong></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
