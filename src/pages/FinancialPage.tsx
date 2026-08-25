import React, { useState } from 'react';
import { useInvestigationStore } from '../store/useInvestigationStore';
import { MOCK_TRANSACTIONS } from '../data/syntheticDataset';
import {
  Landmark,
  ArrowRight,
  RefreshCcw,
  ShieldAlert,
  Search,
  Activity,
  CreditCard,
  AlertTriangle,
  Lock,
  Zap,
  Download,
  Filter,
  CheckCircle2,
  FileSpreadsheet,
  ExternalLink,
  Sparkles,
} from 'lucide-react';

export const FinancialPage: React.FC = () => {
  const { setSelectedItem, setActiveTab } = useInvestigationStore();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'CIRCULAR' | 'VELOCITY' | 'DISPERSAL'>('ALL');

  // KPI Metrics Data
  const kpiMetrics = [
    {
      label: 'TOTAL MONITORED FLOW',
      value: '₹8,42,500',
      subtext: '+₹1.2L in last 24h',
      icon: Landmark,
      color: 'text-[#00D9FF]',
      bg: 'bg-[#00D9FF]/10',
      border: 'border-[#00D9FF]/30',
    },
    {
      label: 'RECORDED TRANSACTIONS',
      value: '127',
      subtext: '100% FIU Hash Matched',
      icon: Activity,
      color: 'text-[#7C5CFF]',
      bg: 'bg-[#7C5CFF]/10',
      border: 'border-[#7C5CFF]/30',
    },
    {
      label: 'MONITORED MULE ACCOUNTS',
      value: '14',
      subtext: '5 High Velocity Bridges',
      icon: CreditCard,
      color: 'text-[#19C37D]',
      bg: 'bg-[#19C37D]/10',
      border: 'border-[#19C37D]/30',
    },
    {
      label: 'FLAGGED ANOMALIES',
      value: '08',
      subtext: '3 Circular Loops Active',
      icon: AlertTriangle,
      color: 'text-[#FF3B4E]',
      bg: 'bg-[#FF3B4E]/10',
      border: 'border-[#FF3B4E]/40',
      pulse: true,
    },
  ];

  // Filtered transactions based on search and active tab
  const filteredTransactions = MOCK_TRANSACTIONS.filter((tx) => {
    const anomalyText = tx.flaggedAnomaly || '';
    const matchesSearch =
      tx.txId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.fromAccount.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tx.toAccount.toLowerCase().includes(searchQuery.toLowerCase()) ||
      anomalyText.toLowerCase().includes(searchQuery.toLowerCase());

    if (!matchesSearch) return false;

    if (activeFilter === 'CIRCULAR') {
      return anomalyText.toLowerCase().includes('circular');
    }
    if (activeFilter === 'VELOCITY') {
      return anomalyText.toLowerCase().includes('velocity');
    }
    if (activeFilter === 'DISPERSAL') {
      return anomalyText.toLowerCase().includes('dispersal');
    }
    return true;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto font-mono text-xs select-none pb-10">
      {/* Hero Command Header Banner */}
      <div className="bg-[#0A1220] border border-[#162032] p-6 rounded-xl space-y-3 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#00D9FF]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#00D9FF]/10 border border-[#00D9FF]/40 flex items-center justify-center text-[#00D9FF] shrink-0 shadow-lg shadow-[#00D9FF]/10">
              <Landmark className="w-6 h-6" />
            </div>

            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-[#F1F5F9] text-base tracking-wider uppercase font-mono">
                  FINANCIAL INTELLIGENCE & MONEY LAUNDERING TRACER
                </span>
                <span className="bg-[#00D9FF]/10 text-[#00D9FF] border border-[#00D9FF]/30 text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                  FIU-IND TELEMETRY
                </span>
              </div>
              <p className="text-xs text-slate-400 font-sans mt-1">
                FIU-IND automated wire analysis, rapid escrow dispersal tracing, circular smurfing detection, and asset freezing telemetry.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 bg-[#060B14] px-3 py-1.5 rounded-lg border border-[#162032] text-[10px] text-slate-300">
              <Lock className="w-3.5 h-3.5 text-[#19C37D]" /> LEVEL-4 CLASSIFIED
            </div>
            <div className="flex items-center gap-1.5 bg-[#060B14] px-3 py-1.5 rounded-lg border border-[#162032] text-[10px] text-[#00D9FF]">
              <Zap className="w-3.5 h-3.5 text-[#00D9FF] animate-pulse" /> LIVE BANK FEED ACTIVE
            </div>
          </div>
        </div>
      </div>

      {/* Spacious 4 KPI Metrics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {kpiMetrics.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div
              key={idx}
              className={`bg-[#0A1220] border ${kpi.border} p-5 rounded-xl space-y-3 shadow-lg hover:border-[#00D9FF]/60 transition-all duration-300 group`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-slate-400 font-bold tracking-wider uppercase font-mono">
                  {kpi.label}
                </span>
                <div className={`p-2 rounded-lg ${kpi.bg} ${kpi.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-baseline justify-between">
                  <span className="text-2xl font-extrabold text-slate-100 group-hover:text-[#00D9FF] transition-colors font-mono">
                    {kpi.value}
                  </span>
                  {kpi.pulse && (
                    <span className="w-2 h-2 rounded-full bg-[#FF3B4E] animate-ping" />
                  )}
                </div>
                <div className="text-[11px] text-slate-400 font-sans">{kpi.subtext}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Circular Transaction Loop & Mule Escrow Visualizer */}
      <div className="bg-[#0A1220] border border-[#162032] p-6 rounded-xl space-y-5 shadow-xl">
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-3 pb-3 border-b border-[#162032]">
          <div>
            <span className="text-sm font-bold text-[#FFB020] uppercase tracking-wider flex items-center gap-2 font-mono">
              <RefreshCcw className="w-4 h-4 text-[#FFB020] animate-spin-slow" /> CIRCULAR MONEY LAUNDERING LOOP & ESCROW DISPERSAL
            </span>
            <p className="text-xs text-slate-400 font-sans mt-0.5">
              Correlated multi-tier IMPS & NEFT wire transfers identifying Unknown Node 17 escrow account.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] bg-[#FF3B4E]/10 text-[#FF3B4E] border border-[#FF3B4E]/40 px-2.5 py-1 rounded-md font-bold uppercase tracking-wider flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 animate-pulse" /> HIGH RISK SMURFING LOOP
            </span>
          </div>
        </div>

        {/* Spacious Flow Cards */}
        <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center bg-[#060B14] border border-[#162032] p-6 rounded-xl shadow-inner">
          {/* Card 1: Sender Account */}
          <div className="md:col-span-3 bg-[#0A1220] border border-[#162032] hover:border-[#00D9FF]/40 p-4 rounded-xl space-y-2 transition-all shadow-md">
            <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase">
              <span>ORIGINATOR</span>
              <span className="text-[#00D9FF]">HDFC BANK</span>
            </div>
            <div className="font-extrabold text-sm text-slate-100">BANK-ACC-001</div>
            <div className="text-xs text-slate-300 font-sans font-semibold">Arun Kumar</div>
            <div className="text-[10px] text-slate-400 font-sans">Mohali Phase 7 Branch</div>
            <div className="pt-2 border-t border-[#162032] flex justify-between items-center text-[10px]">
              <span className="text-slate-500">Initial Outflow:</span>
              <span className="text-[#00D9FF] font-bold">₹48,500</span>
            </div>
          </div>

          {/* Flow Indicator 1 */}
          <div className="md:col-span-1 flex flex-col items-center justify-center space-y-1 text-center py-2">
            <span className="text-[10px] text-[#FFB020] font-bold">₹48,500</span>
            <div className="w-full flex items-center justify-center text-[#FFB020]">
              <ArrowRight className="w-5 h-5 animate-pulse" />
            </div>
            <span className="text-[9px] text-slate-500 font-mono">14:21:42 (IMPS)</span>
          </div>

          {/* Card 2: Mule Escrow Account (High Risk) */}
          <div className="md:col-span-3 bg-[#0A1220] border border-[#FF3B4E]/60 p-4 rounded-xl space-y-2 transition-all shadow-lg shadow-[#FF3B4E]/10 relative">
            <div className="absolute -top-2.5 right-3 bg-[#FF3B4E] text-white text-[8px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">
              BRIDGE ESCROW
            </div>
            <div className="flex items-center justify-between text-[10px] text-[#FF3B4E] font-bold uppercase">
              <span>MULE NODE 17</span>
              <span>ICICI BANK</span>
            </div>
            <div className="font-extrabold text-sm text-slate-100">BANK-ACC-008</div>
            <div className="text-xs text-[#FF3B4E] font-sans font-bold">Unknown Node 17</div>
            <div className="text-[10px] text-slate-400 font-sans">Sector 35 Escrow Hub</div>
            <div className="pt-2 border-t border-[#162032] flex justify-between items-center text-[10px]">
              <span className="text-slate-500">Pass-Through Time:</span>
              <span className="text-[#FF3B4E] font-bold">18 Mins</span>
            </div>
          </div>

          {/* Flow Indicator 2 */}
          <div className="md:col-span-1 flex flex-col items-center justify-center space-y-1 text-center py-2">
            <span className="text-[10px] text-[#FFB020] font-bold">₹32,000</span>
            <div className="w-full flex items-center justify-center text-[#FFB020]">
              <ArrowRight className="w-5 h-5 animate-pulse" />
            </div>
            <span className="text-[9px] text-slate-500 font-mono">14:40:15 (NEFT)</span>
          </div>

          {/* Card 3: Recipient Account */}
          <div className="md:col-span-3 bg-[#0A1220] border border-[#162032] hover:border-[#19C37D]/40 p-4 rounded-xl space-y-2 transition-all shadow-md">
            <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase">
              <span>RECIPIENT</span>
              <span className="text-[#19C37D]">AXIS BANK</span>
            </div>
            <div className="font-extrabold text-sm text-slate-100">BANK-ACC-014</div>
            <div className="text-xs text-slate-300 font-sans font-semibold">Ravi</div>
            <div className="text-[10px] text-slate-400 font-sans">Panchkula Sector 11</div>
            <div className="pt-2 border-t border-[#162032] flex justify-between items-center text-[10px]">
              <span className="text-slate-500">Dispersed Amount:</span>
              <span className="text-[#19C37D] font-bold">₹32,000</span>
            </div>
          </div>
        </div>
      </div>

      {/* Flagged Banking Transactions Table Section */}
      <div className="bg-[#0A1220] border border-[#162032] rounded-xl overflow-hidden shadow-xl space-y-4 p-5">
        {/* Table Controls Header */}
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 pb-3 border-b border-[#162032]">
          <div>
            <span className="font-bold text-slate-100 text-sm tracking-wider flex items-center gap-2 uppercase font-mono">
              <FileSpreadsheet className="w-4 h-4 text-[#00D9FF]" /> FLAGGED BANKING TRANSACTIONS TABLE
            </span>
            <p className="text-xs text-slate-400 font-sans mt-0.5">
              Live telemetry logs from FIU-IND database with anomaly flags and clickable evidence records.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            {/* Search Bar */}
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Tx ID or Account..."
                className="w-full bg-[#060B14] border border-[#162032] focus:border-[#00D9FF] rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 outline-none font-mono"
              />
            </div>

            {/* Export Button */}
            <button
              onClick={() => setActiveTab(13)}
              className="w-full sm:w-auto px-3.5 py-1.5 bg-[#060B14] hover:bg-[#101A2B] border border-[#162032] hover:border-[#00D9FF]/40 text-[#00D9FF] font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 text-xs cursor-pointer shrink-0"
            >
              <Download className="w-3.5 h-3.5" /> EXPORT FIU REPORT
            </button>
          </div>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: 'ALL', label: 'ALL TRANSACTIONS' },
              { id: 'CIRCULAR', label: 'CIRCULAR LOOPS' },
              { id: 'VELOCITY', label: 'HIGH VELOCITY' },
              { id: 'DISPERSAL', label: 'ESCROW DISPERSAL' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-[10px] font-bold border transition-all cursor-pointer font-mono ${
                activeFilter === tab.id
                  ? 'bg-[#00D9FF]/10 text-[#00D9FF] border-[#00D9FF] shadow-sm shadow-[#00D9FF]/10'
                  : 'bg-[#060B14] text-slate-400 border-[#162032] hover:bg-[#101A2B] hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Transactions Table */}
        <div className="border border-[#162032] rounded-lg overflow-x-auto bg-[#060B14]">
          <table className="w-full text-left border-collapse font-mono">
            <thead>
              <tr className="bg-[#0A1220] border-b border-[#162032] text-[10px] text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-4">Tx Reference ID</th>
                <th className="py-3 px-4">From Account</th>
                <th className="py-3 px-4">To Account</th>
                <th className="py-3 px-4">Amount (INR)</th>
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4">Flagged Anomaly</th>
                <th className="py-3 px-4 text-right">Inspect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#162032]/60">
              {filteredTransactions.map((tx) => (
                <tr
                  key={tx.id}
                  onClick={() =>
                    setSelectedItem({
                      type: 'EVIDENCE',
                      data: {
                        id: tx.evidenceId || `EVID-FIN-${tx.id}`,
                        type: 'FINANCIAL',
                        source: 'FIU-IND Automated Telemetry',
                        relatedEntity: tx.fromAccount,
                        timestamp: tx.timestamp,
                        hash: 'a8f5c9e71234567890abcdef1234567890abcdef1234567890abcdef12345678',
                        status: 'VERIFIED',
                        provenance: {
                          ingestedAt: tx.timestamp,
                          verifiedAt: tx.timestamp,
                          normalizedAt: tx.timestamp,
                          analyzedAt: tx.timestamp,
                          correlatedAt: tx.timestamp,
                        },
                        normalizedData: {
                          txId: tx.txId,
                          fromAccount: tx.fromAccount,
                          toAccount: tx.toAccount,
                          amount: `₹${tx.amount.toLocaleString()}`,
                          flaggedAnomaly: tx.flaggedAnomaly,
                        },
                        confidenceScore: 94,
                        summary: `${tx.flaggedAnomaly} between ${tx.fromAccount} and ${tx.toAccount}. Amount: ₹${tx.amount.toLocaleString()}.`,
                      },
                    })
                  }
                  className="hover:bg-[#101A2B] cursor-pointer transition-all group text-xs"
                >
                  <td className="py-3.5 px-4 text-[#00D9FF] font-bold group-hover:underline">
                    {tx.txId}
                  </td>
                  <td className="py-3.5 px-4 text-slate-200">{tx.fromAccount}</td>
                  <td className="py-3.5 px-4 text-[#FFB020] font-semibold">{tx.toAccount}</td>
                  <td className="py-3.5 px-4 font-bold text-[#19C37D]">
                    ₹{tx.amount.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-4 text-slate-400 font-sans text-[11px]">
                    {tx.timestamp}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="text-[9px] bg-[#FF3B4E]/10 text-[#FF3B4E] border border-[#FF3B4E]/40 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                      {tx.flaggedAnomaly}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-right">
                    <button className="text-[10px] text-[#00D9FF] hover:underline font-bold">
                      INSPECT →
                    </button>
                  </td>
                </tr>
              ))}

              {filteredTransactions.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-slate-500 font-sans">
                    No transactions match your search filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* AI Forensic Intelligence Insight & Action Banner */}
      <div className="bg-[#0A1220] border border-[#147DFF]/40 p-5 rounded-xl space-y-4 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#00D9FF] font-bold text-xs uppercase tracking-wider font-mono">
            <Sparkles className="w-4 h-4 text-[#FFB020]" /> AI FINANCIAL FORENSIC ANALYSIS
          </div>
          <span className="bg-[#147DFF]/10 text-[#147DFF] border border-[#147DFF]/30 text-[9px] px-2 py-0.5 rounded font-bold">
            CONFIDENCE: 94%
          </span>
        </div>

        <p className="text-slate-300 font-sans text-xs leading-relaxed">
          Financial intelligence telemetry confirms structured smurfing from Mohali PNB (BANK-ACC-001) into ICICI Escrow (BANK-ACC-008) assigned to Unknown Node 17, followed by an immediate ₹32,000 dispersal within 18 minutes. PMLA Section 5 attachment recommendation is active.
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            onClick={() => setActiveTab(13)}
            className="px-4 py-2 bg-gradient-to-r from-[#00D9FF] to-[#147DFF] hover:from-[#00D9FF]/90 hover:to-[#147DFF]/90 text-[#060B14] font-extrabold text-xs uppercase tracking-wider rounded-lg transition-all shadow-md shadow-[#00D9FF]/20 flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" /> GENERATE PMLA FREEZE DOSSIER
          </button>
          <button
            onClick={() => setActiveTab(12)}
            className="px-4 py-2 bg-[#060B14] hover:bg-[#101A2B] border border-[#162032] hover:border-[#00D9FF]/40 text-slate-200 font-bold text-xs uppercase tracking-wider rounded-lg transition-all flex items-center gap-2 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4 text-[#19C37D]" /> ESCALATE TO DSP COMMAND
          </button>
        </div>
      </div>
    </div>
  );
};
