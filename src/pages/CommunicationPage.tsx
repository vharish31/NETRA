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
    <div className="space-y-4 max-w-7xl mx-auto font-mono text-xs select-none">
      {/* Header */}
      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-lg flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase tracking-wider">
            <PhoneCall className="w-4 h-4" /> TELECOMMUNICATIONS & CDR BURST ANALYSIS
          </div>
          <p className="text-slate-400 font-sans text-xs mt-0.5">
            Legal intercept CDR call detail records analysis, cell tower handshakes, and burst frequency anomalies.
          </p>
        </div>

        {/* Call Summary Metrics */}
        <div className="grid grid-cols-4 gap-3 bg-slate-950 border border-slate-800 p-2.5 rounded-lg">
          <div>
            <div className="text-[9px] text-slate-500 uppercase">TOTAL CALLS</div>
            <div className="text-sm font-bold text-slate-200">142</div>
          </div>
          <div>
            <div className="text-[9px] text-slate-500 uppercase">BURST FREQ</div>
            <div className="text-sm font-bold text-amber-400">27 / HR</div>
          </div>
          <div>
            <div className="text-[9px] text-slate-500 uppercase">UNIQUE CONTACTS</div>
            <div className="text-sm font-bold text-slate-200">08</div>
          </div>
          <div>
            <div className="text-[9px] text-slate-500 uppercase">BURST ANOMALY</div>
            <div className="text-sm font-bold text-red-400">FLAGGED</div>
          </div>
        </div>
      </div>

      {/* Unusual Contact Burst Anomaly Banner */}
      <div className="bg-red-950/40 border border-red-800/80 p-4 rounded-lg flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded bg-red-950 border border-red-500 flex items-center justify-center text-red-400">
            <AlertTriangle className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-red-300 text-sm">ANOMALY DETECTED: UNUSUAL CONTACT BURST</span>
              <StatusBadge label="REVIEW REQUIRED" variant="red" />
            </div>
            <div className="text-xs text-slate-300 font-sans mt-0.5">
              Entity <strong className="font-mono text-cyan-400">PHONE-04 (+91-98100-14402)</strong> baseline is 04 calls/day. Current volume spiked to <strong className="text-red-400">27 calls</strong> within 45 minutes of financial transfer.
            </div>
          </div>
        </div>
        <div className="text-right font-mono">
          <div className="text-[10px] text-slate-400 uppercase">VARIANCE SCORE</div>
          <div className="text-lg font-bold text-red-400">+675%</div>
        </div>
      </div>

      {/* Recharts Call Frequency Visualizer */}
      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-lg space-y-3">
        <div className="flex justify-between items-center pb-2 border-b border-slate-800">
          <span className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
            <BarChart2 className="w-4 h-4 text-cyan-400" /> HOURLY CALL VOLUME DISTRIBUTION (2026-08-20)
          </span>
          <span className="text-[10px] text-slate-500">Source: Legal Intercept Gateway</span>
        </div>

        <div className="h-48 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={burstChartData}>
              <XAxis dataKey="hour" stroke="#64748b" fontSize={10} />
              <YAxis stroke="#64748b" fontSize={10} />
              <Tooltip
                contentStyle={{ backgroundColor: '#090d16', borderColor: '#1e293b', fontSize: '11px' }}
              />
              <Bar dataKey="calls" radius={[4, 4, 0, 0]}>
                {burstChartData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.calls > 10 ? '#ef4444' : '#00e5ff'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* CDR Logs Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-lg overflow-hidden">
        <div className="p-3 border-b border-slate-800 text-xs font-bold text-slate-200 uppercase">
          RAW CDR CALL LOG RECORDS
        </div>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-950 border-b border-slate-800 text-[10px] text-slate-400 uppercase">
              <th className="py-2.5 px-4">Caller Number</th>
              <th className="py-2.5 px-4">Receiver Number</th>
              <th className="py-2.5 px-4">Duration</th>
              <th className="py-2.5 px-4">Timestamp</th>
              <th className="py-2.5 px-4">Cell Tower ID</th>
              <th className="py-2.5 px-4">Location</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {MOCK_COMMUNICATION_LOGS.map((log) => (
              <tr key={log.id} className="hover:bg-slate-800/80 transition-all">
                <td className="py-3 px-4 text-cyan-400 font-bold">{log.caller}</td>
                <td className="py-3 px-4 text-slate-200">{log.receiver}</td>
                <td className="py-3 px-4 text-amber-400">{log.durationSeconds}s</td>
                <td className="py-3 px-4 text-slate-400">{log.timestamp}</td>
                <td className="py-3 px-4 text-slate-300 font-mono text-[10px]">{log.cellTowerId}</td>
                <td className="py-3 px-4 text-slate-300">{log.locationName}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
