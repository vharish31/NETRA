import React from 'react';
import { useInvestigationStore } from '../store/useInvestigationStore';
import { MOCK_COMMUNICATION_LOGS } from '../data/syntheticDataset';
import { StatusBadge } from '../components/common/StatusBadge';
import {
  PhoneCall,
  Activity,
  AlertTriangle,
  Clock,
  Radio,
  BarChart2,
  TrendingUp,
  RadioTower,
  Smartphone,
  Zap,
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export const CommunicationPage: React.FC = () => {
  const { setSelectedItem } = useInvestigationStore();

  const burstChartData = [
    { hour: '11:00', calls: 1 },
    { hour: '12:00', calls: 2 },
    { hour: '13:00', calls: 1 },
    { hour: '14:00 (BURST)', calls: 27 },
    { hour: '15:00', calls: 3 },
  ];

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
                <PhoneCall className="w-5 h-5 drop-shadow-[0_0_8px_rgba(32,200,244,0.7)]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-extrabold text-slate-100 tracking-wider uppercase font-mono">
                    TELECOMMUNICATIONS & CDR BURST ANALYSIS
                  </h1>
                  <span className="bg-[#20C8F4]/15 border border-[#20C8F4]/40 text-[#20C8F4] text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    LEGAL INTERCEPT STREAM
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-sans mt-0.5 max-w-3xl">
                  Legal intercept CDR call detail records analysis, cell tower handshakes, and burst frequency anomaly detection across Chandigarh police sector zones.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="bg-[#050B14] border border-[#162032] px-3.5 py-2 rounded-xl text-center">
              <div className="text-[9px] text-slate-400 font-mono uppercase">INTERCEPT GATEWAY</div>
              <div className="text-sm font-bold text-[#19D3C5]">CHANDIGARH POLICE CELL</div>
            </div>
            <div className="bg-[#050B14] border border-[#162032] px-3.5 py-2 rounded-xl text-center">
              <div className="text-[9px] text-slate-400 font-mono uppercase">BURST FREQUENCY</div>
              <div className="text-sm font-bold text-[#FF3B4E] flex items-center gap-1.5 justify-center">
                <span className="w-2 h-2 rounded-full bg-[#FF3B4E] animate-ping" /> 27 CALLS / HR
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
         TOP 4 KPI SUMMARY METRICS CARDS
         ========================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Total Calls */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#20C8F4]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>TOTAL MONITORED CALLS</span>
            <Smartphone className="w-4 h-4 text-[#20C8F4]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-slate-100 font-mono">142 CALLS</div>
            <div className="text-[10px] text-[#19D3C5] font-sans font-semibold flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +14 today
            </div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Logged across Tricity telecom towers
          </div>
        </div>

        {/* KPI 2: Burst Spike */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#FF3B4E]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>BURST FREQUENCY SPIKE</span>
            <Zap className="w-4 h-4 text-[#FF3B4E]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-[#FF3B4E] font-mono">27 / HR</div>
            <div className="text-[10px] text-[#FF3B4E] font-sans font-semibold">+675% VAR</div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Baseline is 04 calls/day for target
          </div>
        </div>

        {/* KPI 3: Unique Contacts */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#2388FF]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>UNIQUE CONTACT NODES</span>
            <Radio className="w-4 h-4 text-[#2388FF]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-[#2388FF] font-mono">08 TARGETS</div>
            <div className="text-[10px] text-[#2388FF] font-sans font-semibold">IDENTIFIED</div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Directly linked to suspect Node-17
          </div>
        </div>

        {/* KPI 4: Cell Towers */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#7867F5]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>CELL TOWER HANDSHAKES</span>
            <RadioTower className="w-4 h-4 text-[#7867F5]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-[#7867F5] font-mono">14 TOWERS</div>
            <div className="text-[10px] text-[#7867F5] font-sans font-semibold">TRICITY</div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Sectors 17, 35 & 11 Chandigarh towers
          </div>
        </div>
      </div>

      {/* =========================================================
         UNUSUAL CONTACT BURST ANOMALY BANNER
         ========================================================= */}
      <div className="bg-gradient-to-r from-[#FF3B4E]/15 via-[#0A1424] to-[#050B14] border border-[#FF3B4E]/50 p-5 rounded-2xl flex flex-col md:flex-row justify-between md:items-center gap-4 shadow-xl">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#FF3B4E]/20 border border-[#FF3B4E] flex items-center justify-center text-[#FF3B4E] shrink-0">
            <AlertTriangle className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-[#FF3B4E] text-sm tracking-wider font-mono">
                ANOMALY DETECTED: UNUSUAL CONTACT BURST SPIKE
              </span>
              <StatusBadge label="HIGH PRIORITY REVIEW" variant="red" />
            </div>
            <p className="text-xs text-slate-300 font-sans leading-relaxed mt-1">
              Entity <strong className="font-mono text-[#20C8F4]">PHONE-04 (+91-98100-14402)</strong> baseline is 04 calls/day. Current volume spiked to <strong className="text-[#FF3B4E]">27 calls</strong> within 45 minutes of illegal financial transfer.
            </p>
          </div>
        </div>
        <div className="text-right font-mono shrink-0">
          <div className="text-[9px] text-slate-400 uppercase font-bold">STATISTICAL VARIANCE</div>
          <div className="text-xl font-extrabold text-[#FF3B4E]">+675%</div>
        </div>
      </div>

      {/* =========================================================
         RECHARTS CALL FREQUENCY VISUALIZER
         ========================================================= */}
      <div className="bg-[#0A1424]/90 border border-[#162032] p-6 rounded-2xl space-y-4 shadow-2xl">
        <div className="flex justify-between items-center pb-3 border-b border-[#162032]">
          <span className="text-xs font-extrabold text-slate-100 uppercase tracking-wider flex items-center gap-2 font-mono">
            <BarChart2 className="w-4 h-4 text-[#20C8F4]" /> HOURLY CALL VOLUME DISTRIBUTION (2026-08-20)
          </span>
          <span className="text-[10px] text-slate-400 font-mono">Source: Legal Intercept Gateway</span>
        </div>

        <div className="h-56 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={burstChartData}>
              <XAxis dataKey="hour" stroke="#64748b" fontSize={11} />
              <YAxis stroke="#64748b" fontSize={11} />
              <Tooltip
                contentStyle={{ backgroundColor: '#050B14', borderColor: '#162032', fontSize: '11px', borderRadius: '8px' }}
              />
              <Bar dataKey="calls" radius={[6, 6, 0, 0]}>
                {burstChartData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.calls > 10 ? '#FF3B4E' : '#20C8F4'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* =========================================================
         CDR LOGS TABLE
         ========================================================= */}
      <div className="bg-[#0A1424]/90 border border-[#162032] rounded-2xl overflow-hidden shadow-2xl">
        <div className="p-4 border-b border-[#162032] text-xs font-extrabold text-slate-100 uppercase font-mono">
          RAW CDR CALL LOG RECORDS
        </div>
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-left border-collapse font-mono">
            <thead>
              <tr className="bg-[#050B14] border-b border-[#162032] text-[10px] text-slate-400 uppercase tracking-widest">
                <th className="py-4 px-5">CALLER NUMBER</th>
                <th className="py-4 px-5">RECEIVER NUMBER</th>
                <th className="py-4 px-5">DURATION</th>
                <th className="py-4 px-5">TIMESTAMP</th>
                <th className="py-4 px-5">CELL TOWER ID</th>
                <th className="py-4 px-5">LOCATION</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#162032]/80 text-xs">
              {MOCK_COMMUNICATION_LOGS.map((log) => (
                <tr key={log.id} className="hover:bg-[#101C30] transition-all">
                  <td className="py-4 px-5 text-[#20C8F4] font-bold">{log.caller}</td>
                  <td className="py-4 px-5 text-slate-200">{log.receiver}</td>
                  <td className="py-4 px-5 text-amber-400 font-bold">{log.durationSeconds}s</td>
                  <td className="py-4 px-5 text-slate-400 text-[11px]">{log.timestamp}</td>
                  <td className="py-4 px-5 text-slate-300 font-mono text-[10px]">{log.cellTowerId}</td>
                  <td className="py-4 px-5 text-slate-300">{log.locationName}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
