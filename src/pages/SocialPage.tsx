import React from 'react';
import { useInvestigationStore } from '../store/useInvestigationStore';
import { MOCK_SOCIAL_LOGS } from '../data/syntheticDataset';
import { StatusBadge } from '../components/common/StatusBadge';
import {
  Share2,
  Database,
  ExternalLink,
  Sparkles,
  Bot,
  Globe,
  Radio,
  TrendingUp,
  ShieldCheck,
  Zap,
} from 'lucide-react';

export const SocialPage: React.FC = () => {
  const { setSelectedItem } = useInvestigationStore();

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
                <Share2 className="w-5 h-5 drop-shadow-[0_0_8px_rgba(32,200,244,0.7)]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-extrabold text-slate-100 tracking-wider uppercase font-mono">
                    SOCIAL MEDIA & OSINT RECONNAISSANCE WORKSTATION
                  </h1>
                  <span className="bg-[#20C8F4]/15 border border-[#20C8F4]/40 text-[#20C8F4] text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    OSINT CRAWLERS ACTIVE
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-sans mt-0.5 max-w-3xl">
                  Open-source intelligence crawler outputs cleanly separating raw captured payloads from analytical investigator observations across Telegram, forums, and darknet relays.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="bg-[#050B14] border border-[#162032] px-3.5 py-2 rounded-xl text-center">
              <div className="text-[9px] text-slate-400 font-mono uppercase">CRAWLER STATUS</div>
              <div className="text-sm font-bold text-[#19D3C5] flex items-center gap-1.5 justify-center">
                <Bot className="w-4 h-4 text-[#19D3C5]" /> 04 ONLINE
              </div>
            </div>
            <div className="bg-[#050B14] border border-[#162032] px-3.5 py-2 rounded-xl text-center">
              <div className="text-[9px] text-slate-400 font-mono uppercase">RECON CONFIDENCE</div>
              <div className="text-sm font-bold text-[#20C8F4]">VERIFIED TARGET</div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
         TOP 4 KPI SUMMARY METRICS CARDS
         ========================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Captured Feeds */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#20C8F4]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>CAPTURED OSINT FEEDS</span>
            <Share2 className="w-4 h-4 text-[#20C8F4]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-slate-100 font-mono">04 FEEDS</div>
            <div className="text-[10px] text-[#19D3C5] font-sans font-semibold flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> LIVE STREAM
            </div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Real-time payload extraction
          </div>
        </div>

        {/* KPI 2: Active Crawler Bots */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#19D3C5]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>ACTIVE CRAWLER BOTS</span>
            <Bot className="w-4 h-4 text-[#19D3C5]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-[#19D3C5] font-mono">4 BOTS</div>
            <div className="text-[10px] text-[#19D3C5] font-sans font-semibold">ONLINE</div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Telegram, Darknet, Forum & X scrapers
          </div>
        </div>

        {/* KPI 3: Cross Platform Matches */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#2388FF]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>PLATFORM MATCHES</span>
            <Globe className="w-4 h-4 text-[#2388FF]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-[#2388FF] font-mono">100%</div>
            <div className="text-[10px] text-[#2388FF] font-sans font-semibold">VERIFIED</div>
          </div>
          <div className="w-full bg-[#050B14] h-1.5 rounded-full overflow-hidden border border-[#162032]">
            <div className="bg-gradient-to-r from-[#20C8F4] to-[#2388FF] h-full rounded-full w-full" />
          </div>
        </div>

        {/* KPI 4: Primary Target Handle */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#7867F5]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>PRIMARY HANDLE</span>
            <Zap className="w-4 h-4 text-[#7867F5]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-xl font-extrabold text-[#7867F5] font-mono truncate max-w-[140px]">
              @shadow_relay
            </div>
            <div className="text-[10px] text-[#7867F5] font-sans font-semibold">TRACKED</div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Linked to Chandigarh suspect Node-17
          </div>
        </div>
      </div>

      {/* =========================================================
         SOCIAL LOG CARDS STREAM
         ========================================================= */}
      <div className="space-y-6">
        {MOCK_SOCIAL_LOGS.map((log) => (
          <div
            key={log.id}
            className="bg-[#0A1424]/90 border border-[#162032] rounded-2xl p-6 space-y-5 hover:border-[#20C8F4]/40 transition-all shadow-2xl hover-lift"
          >
            {/* Header */}
            <div className="flex justify-between items-center pb-4 border-b border-[#162032]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#20C8F4]/20 via-[#0A1424] to-[#2388FF]/20 border border-[#20C8F4] flex items-center justify-center text-[#20C8F4] font-extrabold text-base shadow-lg shadow-[#20C8F4]/20">
                  @
                </div>
                <div>
                  <div className="font-extrabold text-slate-100 text-sm font-mono tracking-wider">
                    {log.account}
                  </div>
                  <div className="text-xs text-slate-400 font-sans mt-0.5">
                    Platform: <strong className="text-[#20C8F4] font-mono">{log.platform}</strong>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <StatusBadge label={log.activityType} variant="cyan" />
                <span className="text-slate-400 text-xs font-mono">{log.timestamp}</span>
              </div>
            </div>

            {/* Split Grid: Raw Evidence vs Analytical Observation */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {/* Box 1: RAW EVIDENCE */}
              <div className="bg-[#050B14] border border-[#162032] p-4.5 rounded-2xl space-y-3">
                <div className="flex items-center justify-between text-[10px] text-amber-400 font-bold uppercase tracking-wider font-mono">
                  <span className="flex items-center gap-1.5">
                    <Database className="w-4 h-4 text-amber-400" /> RAW CAPTURED EVIDENCE PAYLOAD
                  </span>
                  <span className="text-slate-500">REF: {log.evidenceId}</span>
                </div>
                <pre className="bg-[#0A1424] p-4 rounded-xl text-[11px] text-[#19D3C5] overflow-x-auto border border-[#162032] font-mono scrollbar-thin">
                  {log.rawPayload}
                </pre>
                <div className="flex justify-between text-[10px] text-slate-400 font-mono pt-1">
                  <span>Origin IP: <strong className="text-[#20C8F4]">{log.ipAddress}</strong></span>
                  <span>Location: <strong className="text-slate-200">{log.location}</strong></span>
                </div>
              </div>

              {/* Box 2: ANALYTICAL OBSERVATION */}
              <div className="bg-[#050B14] border border-[#162032] p-4.5 rounded-2xl space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="text-[10px] text-[#20C8F4] font-bold uppercase tracking-wider flex items-center gap-1.5 font-mono">
                    <Sparkles className="w-4 h-4 text-[#20C8F4]" /> SYSTEM ANALYTICAL OBSERVATION
                  </div>
                  <p className="text-xs text-slate-200 font-sans leading-relaxed pt-1">
                    {log.analyticalObservation}
                  </p>
                </div>

                <div className="pt-3 text-[10px] text-slate-400 font-mono flex items-center justify-between border-t border-[#162032]">
                  <span className="flex items-center gap-1 text-[#19D3C5]">
                    <ShieldCheck className="w-3.5 h-3.5" /> ISO/IEC 27037 Compliant
                  </span>
                  <button
                    onClick={() => setSelectedItem({ type: 'EVIDENCE', data: { id: log.evidenceId } as any })}
                    className="text-[#20C8F4] hover:underline flex items-center gap-1 font-bold cursor-pointer"
                  >
                    View Original Evidence <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
