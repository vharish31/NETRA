import React from 'react';
import { useInvestigationStore } from '../store/useInvestigationStore';
import { MOCK_TRANSACTIONS } from '../data/syntheticDataset';
import {
  Landmark,
  ArrowRight,
  RefreshCcw,
} from 'lucide-react';

export const FinancialPage: React.FC = () => {
  const { setSelectedItem } = useInvestigationStore();

  return (
    <div className="space-y-4 max-w-7xl mx-auto font-mono text-xs select-none">
      {/* Top Header */}
      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-lg flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase tracking-wider">
            <Landmark className="w-4 h-4" /> FINANCIAL INTELLIGENCE & MONEY FLOW ANALYSIS
          </div>
          <p className="text-slate-400 font-sans text-xs mt-0.5">
            FIU-IND transaction tracking, high-velocity wire detection, circular laundering loops, and escrow pass-through account analysis.
          </p>
        </div>

        {/* Top Summary Metrics */}
        <div className="grid grid-cols-4 gap-3 bg-slate-950 border border-slate-800 p-2.5 rounded-lg">
          <div>
            <div className="text-[9px] text-slate-500 uppercase">TOTAL FLOW</div>
            <div className="text-sm font-bold text-cyan-400">₹8.42L</div>
          </div>
          <div>
            <div className="text-[9px] text-slate-500 uppercase">TX RECORDS</div>
            <div className="text-sm font-bold text-slate-200">127</div>
          </div>
          <div>
            <div className="text-[9px] text-slate-500 uppercase">ACCOUNTS</div>
            <div className="text-sm font-bold text-slate-200">14</div>
          </div>
          <div>
            <div className="text-[9px] text-slate-500 uppercase">ANOMALIES</div>
            <div className="text-sm font-bold text-red-400">08</div>
          </div>
        </div>
      </div>

      {/* Circular Money Flow Diagram Visualization */}
      <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-lg space-y-4">
        <div className="flex justify-between items-center pb-2 border-b border-slate-800">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
            <RefreshCcw className="w-4 h-4" /> CIRCULAR TRANSACTION LOOP & ESCROW DISPERSAL
          </span>
          <span className="text-[10px] bg-red-950 text-red-400 border border-red-800 px-2 py-0.5 rounded font-bold">
            CIRCULAR LOOP DETECTED
          </span>
        </div>

        {/* Flow Chain Diagram */}
        <div className="bg-slate-950 border border-slate-800 p-6 rounded-lg flex flex-col md:flex-row items-center justify-between gap-4 relative">
          <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg text-center w-48 space-y-1">
            <div className="text-[10px] text-slate-400">SENDER ACCOUNT</div>
            <div className="font-bold text-slate-100">BANK-ACC-001</div>
            <div className="text-[10px] text-cyan-400">Arun Kumar (HDFC)</div>
          </div>

          <div className="flex flex-col items-center">
            <span className="text-xs text-amber-400 font-bold">₹48,500 (14:21:42)</span>
            <ArrowRight className="w-6 h-6 text-amber-400 animate-pulse" />
            <span className="text-[9px] text-slate-500">Instant IMPS Wire</span>
          </div>

          <div className="bg-slate-900 border border-red-500/80 p-3 rounded-lg text-center w-52 space-y-1 shadow-lg shadow-red-950/40">
            <div className="text-[10px] text-red-400 font-bold">BRIDGE ESCROW ACCOUNT</div>
            <div className="font-bold text-slate-100">BANK-ACC-008</div>
            <div className="text-[10px] text-red-300">Unknown Node 17 (ICICI)</div>
          </div>

          <div className="flex flex-col items-center">
            <span className="text-xs text-amber-400 font-bold">₹32,000 (14:40:15)</span>
            <ArrowRight className="w-6 h-6 text-amber-400 animate-pulse" />
            <span className="text-[9px] text-slate-500">Rapid Dispersal</span>
          </div>

          <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg text-center w-48 space-y-1">
            <div className="text-[10px] text-slate-400">RECIPIENT ACCOUNT</div>
            <div className="font-bold text-slate-100">BANK-ACC-014</div>
            <div className="text-[10px] text-cyan-400">Ravi (Axis Bank)</div>
          </div>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-lg overflow-hidden">
        <div className="p-3 border-b border-slate-800 text-xs font-bold text-slate-200 uppercase tracking-wider">
          FLAGGED BANKING TRANSACTIONS TABLE
        </div>

        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-950 border-b border-slate-800 text-[10px] text-slate-400 uppercase">
              <th className="py-2.5 px-4">Tx Reference ID</th>
              <th className="py-2.5 px-4">From Account</th>
              <th className="py-2.5 px-4">To Account</th>
              <th className="py-2.5 px-4">Amount</th>
              <th className="py-2.5 px-4">Timestamp</th>
              <th className="py-2.5 px-4">Flagged Anomaly</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {MOCK_TRANSACTIONS.map((tx) => (
              <tr
                key={tx.id}
                onClick={() => setSelectedItem({ type: 'EVIDENCE', data: { id: tx.evidenceId } as any })}
                className="hover:bg-slate-800/80 cursor-pointer transition-all"
              >
                <td className="py-3 px-4 text-cyan-400 font-bold">{tx.txId}</td>
                <td className="py-3 px-4 text-slate-200">{tx.fromAccount}</td>
                <td className="py-3 px-4 text-amber-300">{tx.toAccount}</td>
                <td className="py-3 px-4 font-bold text-emerald-400">₹{tx.amount.toLocaleString()}</td>
                <td className="py-3 px-4 text-slate-400">{tx.timestamp}</td>
                <td className="py-3 px-4">
                  <span className="text-[10px] bg-red-950 text-red-400 border border-red-800 px-2 py-0.5 rounded font-bold">
                    {tx.flaggedAnomaly}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
