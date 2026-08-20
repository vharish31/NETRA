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
} from 'lucide-react';

export const EvidencePage: React.FC = () => {
  const { setSelectedItem } = useInvestigationStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDomain, setSelectedDomain] = useState<DomainType | 'ALL'>('ALL');
  const [activeDrawerItem, setActiveDrawerItem] = useState<EvidenceItem | null>(null);

  const filteredEvidence = MOCK_EVIDENCE.filter((ev) => {
    const matchesDomain = selectedDomain === 'ALL' || ev.type === selectedDomain;
    const matchesSearch =
      ev.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.source.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ev.relatedEntity.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesDomain && matchesSearch;
  });

  return (
    <div className="space-y-4 max-w-7xl mx-auto font-mono text-xs select-none">
      {/* Header Bar */}
      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-lg flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-slate-400">
            <Database className="w-4 h-4 text-amber-400" />
            <span className="text-slate-200 font-bold uppercase tracking-wider">
              EVIDENCE MANAGEMENT & PROVENANCE DIRECTORY
            </span>
          </div>
          <p className="text-slate-400 font-sans text-xs mt-0.5">
            Cryptographically sealed law enforcement evidence repository (CDR, IPDR, Banking, OSINT) with ISO/IEC 27037 chain of custody.
          </p>
        </div>

        {/* Filters & Search */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search evidence ID, source, entity..."
              className="bg-slate-950 border border-slate-700 focus:border-amber-500 rounded pl-8 pr-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 outline-none w-60"
            />
          </div>

          <select
            value={selectedDomain}
            onChange={(e) => setSelectedDomain(e.target.value as any)}
            className="bg-slate-950 border border-slate-700 text-slate-200 rounded px-2.5 py-1.5 outline-none focus:border-amber-500"
          >
            <option value="ALL">All Evidence Types</option>
            <option value="CDR">CDR Telecom</option>
            <option value="IPDR">IPDR Cyber</option>
            <option value="BANKING">Banking FIU</option>
            <option value="SOCIAL">Social OSINT</option>
            <option value="GEO">Geo Spatial</option>
          </select>
        </div>
      </div>

      {/* Main Evidence Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-lg overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-950 border-b border-slate-800 text-[10px] text-slate-400 uppercase tracking-widest">
                <th className="py-3 px-4">Evidence ID</th>
                <th className="py-3 px-4">Domain Type</th>
                <th className="py-3 px-4">Legal Source</th>
                <th className="py-3 px-4">Related Entity</th>
                <th className="py-3 px-4">Timestamp</th>
                <th className="py-3 px-4">SHA-256 Integrity</th>
                <th className="py-3 px-4">Pipeline Status</th>
                <th className="py-3 px-4 text-right">Inspect</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-xs">
              {filteredEvidence.map((ev) => (
                <tr
                  key={ev.id}
                  onClick={() => {
                    setActiveDrawerItem(ev);
                    setSelectedItem({ type: 'EVIDENCE', data: ev });
                  }}
                  className="hover:bg-slate-800/80 cursor-pointer transition-all group"
                >
                  <td className="py-3 px-4 font-bold text-amber-400 group-hover:text-amber-300">
                    {ev.id}
                  </td>
                  <td className="py-3 px-4">
                    <StatusBadge label={ev.type} variant="amber" />
                  </td>
                  <td className="py-3 px-4 text-slate-300 max-w-[200px] truncate">{ev.source}</td>
                  <td className="py-3 px-4 text-cyan-400 font-semibold">{ev.relatedEntity}</td>
                  <td className="py-3 px-4 text-slate-400">{ev.timestamp}</td>
                  <td className="py-3 px-4 text-emerald-400 font-mono text-[10px]">
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> HASH VERIFIED
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-[10px] bg-slate-950 border border-slate-800 text-slate-300 px-2 py-0.5 rounded">
                      {ev.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button className="p-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded">
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detailed Evidence Drawer Modal */}
      {activeDrawerItem && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex justify-end">
          <div className="w-full max-w-2xl bg-slate-900 border-l border-slate-800 h-full overflow-y-auto p-6 space-y-6 shadow-2xl animate-in slide-in-from-right duration-300">
            {/* Drawer Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2 text-amber-400 font-bold text-base">
                  <Database className="w-5 h-5" />
                  <span>{activeDrawerItem.id}</span>
                </div>
                <div className="text-slate-400 text-xs mt-1">Source: {activeDrawerItem.source}</div>
              </div>
              <button
                onClick={() => setActiveDrawerItem(null)}
                className="p-1.5 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Provenance Stepper */}
            <EvidenceProvenanceStepper
              provenance={activeDrawerItem.provenance}
              currentStatus={activeDrawerItem.status}
            />

            {/* SHA-256 Verification Card */}
            <div className="bg-slate-950 border border-slate-800 p-4 rounded-lg space-y-2">
              <div className="text-xs text-emerald-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4" /> Cryptographic Integrity Signature
              </div>
              <div className="text-[11px] text-slate-400 bg-slate-900 p-2.5 rounded border border-slate-800 break-all select-all font-mono">
                {activeDrawerItem.hash}
              </div>
            </div>

            {/* Normalized Data */}
            <div className="bg-slate-950 border border-slate-800 p-4 rounded-lg space-y-2">
              <div className="text-xs text-slate-300 font-bold uppercase tracking-wider">
                Normalized Forensic Attributes
              </div>
              <div className="space-y-1.5 text-xs text-slate-300">
                {Object.entries(activeDrawerItem.normalizedData).map(([k, v]) => (
                  <div key={k} className="flex justify-between items-center py-1 border-b border-slate-900">
                    <span className="text-slate-500 uppercase">{k}:</span>
                    <span className="font-semibold text-slate-200">{String(v)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Raw Payload JSON */}
            <div className="bg-slate-950 border border-slate-800 p-4 rounded-lg space-y-2">
              <div className="text-xs text-amber-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                <FileCode className="w-4 h-4" /> Raw Ingested Payload JSON
              </div>
              <pre className="bg-slate-900 p-3 rounded text-[11px] text-cyan-300 overflow-x-auto border border-slate-800 font-mono">
                {JSON.stringify(activeDrawerItem.rawPayload, null, 2)}
              </pre>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
