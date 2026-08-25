import React, { useState } from 'react';
import { useInvestigationStore } from '../store/useInvestigationStore';
import type { EvidenceItem, DomainType } from '../types/investigation';
import { MOCK_EVIDENCE } from '../data/syntheticDataset';
import { StatusBadge } from '../components/common/StatusBadge';
import { EvidenceProvenanceStepper } from '../components/common/EvidenceProvenanceStepper';
import {
  Database,
  Search,
  ShieldCheck,
  FileCode,
  X,
  ExternalLink,
  Lock,
  CheckCircle2,
  Copy,
  Check,
  TrendingUp,
  FileText,
  Layers,
  Sparkles,
} from 'lucide-react';

export const EvidencePage: React.FC = () => {
  const { setSelectedItem } = useInvestigationStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDomain, setSelectedDomain] = useState<DomainType | 'ALL'>('ALL');
  const [activeDrawerItem, setActiveDrawerItem] = useState<EvidenceItem | null>(null);
  const [copiedHash, setCopiedHash] = useState<boolean>(false);

  const filteredEvidence = MOCK_EVIDENCE.filter((ev) => {
    const matchesDomain = selectedDomain === 'ALL' || ev.type === selectedDomain;
    const matchesSearch =
      ev.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.source.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.relatedEntity.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.hash.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDomain && matchesSearch;
  });

  const handleCopyHash = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedHash(true);
    setTimeout(() => setCopiedHash(false), 2000);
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
                <Database className="w-5 h-5 drop-shadow-[0_0_8px_rgba(32,200,244,0.7)]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-extrabold text-slate-100 tracking-wider uppercase font-mono">
                    EVIDENCE MANAGEMENT & PROVENANCE DIRECTORY
                  </h1>
                  <span className="bg-[#19D3C5]/15 border border-[#19D3C5]/40 text-[#19D3C5] text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    ISO/IEC 27037 CERTIFIED
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-sans mt-0.5 max-w-3xl">
                  Cryptographically sealed law enforcement digital evidence repository (CDR, IPDR, Banking, OSINT) with continuous chain of custody tracking.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="bg-[#050B14] border border-[#162032] px-3.5 py-2 rounded-xl text-center">
              <div className="text-[9px] text-slate-400 font-mono uppercase">INTEGRITY ALGORITHM</div>
              <div className="text-sm font-bold text-[#19D3C5] flex items-center gap-1.5 justify-center">
                <Lock className="w-3.5 h-3.5" /> SHA-256 SEALED
              </div>
            </div>
            <div className="bg-[#050B14] border border-[#162032] px-3.5 py-2 rounded-xl text-center">
              <div className="text-[9px] text-slate-400 font-mono uppercase">LEGAL ADMISSIBILITY</div>
              <div className="text-sm font-bold text-[#20C8F4]">SEC 65B EVIDENCE</div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
         TOP 4 KPI SUMMARY METRICS CARDS
         ========================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Total Evidence Artifacts */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#20C8F4]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>TOTAL EVIDENCE ARTIFACTS</span>
            <FileText className="w-4 h-4 text-[#20C8F4]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-slate-100 font-mono">1,240</div>
            <div className="text-[10px] text-[#19D3C5] font-sans font-semibold flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +18 today
            </div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Ingested into tamper-proof vault
          </div>
        </div>

        {/* KPI 2: Cryptographic Signature Accuracy */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#19D3C5]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>HASH INTEGRITY VERIFIED</span>
            <ShieldCheck className="w-4 h-4 text-[#19D3C5]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-[#19D3C5] font-mono">100%</div>
            <div className="text-[10px] text-[#19D3C5] font-sans font-semibold">VALIDATED</div>
          </div>
          <div className="w-full bg-[#050B14] h-1.5 rounded-full overflow-hidden border border-[#162032]">
            <div className="bg-gradient-to-r from-[#19D3C5] to-[#20C8F4] h-full rounded-full w-full" />
          </div>
        </div>

        {/* KPI 3: Legal Data Sources */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#2388FF]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>LEGAL DATA SOURCES</span>
            <Layers className="w-4 h-4 text-[#2388FF]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-[#2388FF] font-mono">5 DOMAINS</div>
            <div className="text-[10px] text-[#2388FF] font-sans font-semibold">CDR/IPDR/FIU</div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Telecom operators & banking gateways
          </div>
        </div>

        {/* KPI 4: Chain of Custody */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#7867F5]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>CHAIN OF CUSTODY</span>
            <CheckCircle2 className="w-4 h-4 text-[#7867F5]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-[#7867F5] font-mono">AUDITED</div>
            <div className="text-[10px] text-[#7867F5] font-sans font-semibold">ISO 27037</div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Complete court-admissible audit log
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
            placeholder="Search evidence ID, source, entity, SHA-256 hash..."
            className="w-full bg-[#050B14] border border-[#162032] focus:border-[#20C8F4] focus:shadow-[0_0_15px_rgba(32,200,244,0.2)] rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 outline-none transition-all font-mono"
          />
        </div>

        {/* Filter Category Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-thin">
          {(
            [
              { type: 'ALL', label: 'All Domains' },
              { type: 'CDR', label: 'CDR Telecom' },
              { type: 'IPDR', label: 'IPDR Cyber' },
              { type: 'BANKING', label: 'Banking FIU' },
              { type: 'SOCIAL', label: 'Social OSINT' },
              { type: 'GEO', label: 'Geo Spatial' },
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
         MAIN EVIDENCE TABLE
         ========================================================= */}
      <div className="bg-[#0A1424]/90 border border-[#162032] rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-left border-collapse font-mono">
            <thead>
              <tr className="bg-[#050B14] border-b border-[#162032] text-[10px] text-slate-400 uppercase tracking-widest">
                <th className="py-4 px-5">EVIDENCE ID</th>
                <th className="py-4 px-5">DOMAIN TYPE</th>
                <th className="py-4 px-5">LEGAL SOURCE</th>
                <th className="py-4 px-5">RELATED ENTITY</th>
                <th className="py-4 px-5">TIMESTAMP</th>
                <th className="py-4 px-5">CRYPTOGRAPHIC INTEGRITY</th>
                <th className="py-4 px-5">PIPELINE STATUS</th>
                <th className="py-4 px-5 text-right">INSPECT</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#162032]/80 text-xs">
              {filteredEvidence.map((ev) => (
                <tr
                  key={ev.id}
                  onClick={() => {
                    setActiveDrawerItem(ev);
                    setSelectedItem({ type: 'EVIDENCE', data: ev });
                  }}
                  className="hover:bg-[#101C30] cursor-pointer transition-all group"
                >
                  <td className="py-4 px-5 font-extrabold text-[#20C8F4] group-hover:text-white transition-colors">
                    {ev.id}
                  </td>
                  <td className="py-4 px-5">
                    <StatusBadge label={ev.type} variant="cyan" />
                  </td>
                  <td className="py-4 px-5 text-slate-300 max-w-[200px] truncate">{ev.source}</td>
                  <td className="py-4 px-5 text-[#2388FF] font-semibold">{ev.relatedEntity}</td>
                  <td className="py-4 px-5 text-slate-400 text-[11px]">{ev.timestamp}</td>
                  <td className="py-4 px-5 text-[#19D3C5] font-mono text-[10px]">
                    <span className="flex items-center gap-1.5 bg-[#19D3C5]/10 border border-[#19D3C5]/30 px-2.5 py-1 rounded-lg w-fit">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#19D3C5]" /> HASH VERIFIED
                    </span>
                  </td>
                  <td className="py-4 px-5">
                    <span className="text-[10px] bg-[#050B14] border border-[#162032] text-slate-300 px-2.5 py-1 rounded-lg">
                      {ev.status}
                    </span>
                  </td>
                  <td className="py-4 px-5 text-right">
                    <button className="p-2 bg-[#050B14] hover:bg-[#20C8F4]/20 border border-[#162032] hover:border-[#20C8F4] text-slate-300 hover:text-[#20C8F4] rounded-xl transition-colors cursor-pointer">
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* =========================================================
         DETAILED EVIDENCE DRAWER MODAL
         ========================================================= */}
      {activeDrawerItem && (
        <div className="fixed inset-0 bg-[#050B14]/80 backdrop-blur-md z-50 flex justify-end animate-fade-in">
          <div className="w-full max-w-2xl bg-[#0A1424] border-l border-[#20C8F4]/30 h-full overflow-y-auto p-7 space-y-6 shadow-2xl animate-in slide-in-from-right duration-300 scrollbar-thin">
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-[#162032] pb-5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#20C8F4]/20 via-[#0A1424] to-[#2388FF]/20 border border-[#20C8F4] flex items-center justify-center text-[#20C8F4]">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="text-base font-extrabold text-slate-100 font-mono">
                      {activeDrawerItem.id}
                    </h2>
                    <StatusBadge label={activeDrawerItem.type} variant="cyan" />
                  </div>
                  <div className="text-xs text-slate-400 font-sans mt-0.5">
                    Source: {activeDrawerItem.source}
                  </div>
                </div>
              </div>
              <button
                onClick={() => setActiveDrawerItem(null)}
                className="p-2 text-slate-400 hover:text-slate-100 hover:bg-[#101C30] border border-[#162032] hover:border-slate-700 rounded-xl transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Provenance Stepper */}
            <div className="bg-[#050B14] border border-[#162032] p-5 rounded-2xl">
              <EvidenceProvenanceStepper
                provenance={activeDrawerItem.provenance}
                currentStatus={activeDrawerItem.status}
              />
            </div>

            {/* SHA-256 Verification Card */}
            <div className="bg-[#050B14] border border-[#162032] p-5 rounded-2xl space-y-3">
              <div className="flex justify-between items-center">
                <div className="text-xs text-[#19D3C5] font-bold uppercase tracking-wider flex items-center gap-1.5 font-mono">
                  <ShieldCheck className="w-4 h-4" /> Cryptographic SHA-256 Signature
                </div>
                <span className="text-[10px] bg-[#19D3C5]/10 border border-[#19D3C5]/30 text-[#19D3C5] px-2 py-0.5 rounded-md font-bold">
                  VERIFIED
                </span>
              </div>
              <div className="flex items-center justify-between gap-3 bg-[#0A1424] p-3.5 rounded-xl border border-[#162032]">
                <div className="text-[11px] text-[#20C8F4] break-all font-mono font-bold select-all">
                  {activeDrawerItem.hash}
                </div>
                <button
                  onClick={() => handleCopyHash(activeDrawerItem.hash)}
                  className="p-2 bg-[#050B14] border border-[#162032] hover:border-[#20C8F4] text-slate-400 hover:text-white rounded-lg cursor-pointer shrink-0 transition-colors"
                >
                  {copiedHash ? <Check className="w-4 h-4 text-[#19D3C5]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Normalized Data */}
            <div className="bg-[#050B14] border border-[#162032] p-5 rounded-2xl space-y-3">
              <div className="text-xs text-slate-200 font-bold uppercase tracking-wider font-mono">
                Normalized Forensic Attributes
              </div>
              <div className="space-y-2 text-xs">
                {Object.entries(activeDrawerItem.normalizedData).map(([k, v]) => (
                  <div key={k} className="flex justify-between items-center py-1.5 border-b border-[#162032]/60">
                    <span className="text-slate-400 uppercase font-mono text-[10px]">{k}:</span>
                    <span className="font-bold text-[#20C8F4] font-mono">{String(v)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Raw Payload JSON */}
            <div className="bg-[#050B14] border border-[#162032] p-5 rounded-2xl space-y-3">
              <div className="text-xs text-[#20C8F4] font-bold uppercase tracking-wider flex items-center gap-1.5 font-mono">
                <FileCode className="w-4 h-4" /> Raw Ingested Payload JSON
              </div>
              <pre className="bg-[#0A1424] p-4 rounded-xl text-[11px] text-[#19D3C5] overflow-x-auto border border-[#162032] font-mono scrollbar-thin">
                {JSON.stringify(activeDrawerItem.rawPayload, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
