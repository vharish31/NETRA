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
} from 'lucide-react';

export const CorrelationsPage: React.FC = () => {
  const { selectAndNavigate, setSelectedItem } = useInvestigationStore();

  return (
    <div className="space-y-4 max-w-7xl mx-auto font-mono text-xs select-none">
      {/* Top Banner */}
      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-lg flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase tracking-wider">
            <GitCompare className="w-4 h-4" /> CROSS-DOMAIN CORRELATION DISCOVERY ENGINE
          </div>
          <p className="text-slate-400 font-sans text-xs mt-0.5">
            Automated multi-layer entity link analysis discovering hidden relationships across CDR telecom, banking transfers, IPDR sessions, and OSINT posts.
          </p>
        </div>

        <div className="bg-cyan-950/60 border border-cyan-800/80 px-3 py-1.5 rounded font-mono text-xs text-cyan-400 font-bold">
          CORRELATION ENGINE ONLINE (92% ACCURACY)
        </div>
      </div>

      {/* Correlation Cards */}
      <div className="space-y-4">
        {MOCK_CORRELATIONS.map((corr) => (
          <div
            key={corr.id}
            className="bg-slate-900/90 border border-slate-800 rounded-lg p-5 space-y-4 hover:border-cyan-500/60 transition-all"
          >
            {/* Card Header */}
            <div className="flex justify-between items-start pb-3 border-b border-slate-800">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-bold text-slate-100">{corr.title}</h2>
                  <span className="text-[10px] text-slate-500 font-mono">[{corr.id}]</span>
                </div>
                <div className="flex gap-1.5">
                  {corr.domains.map((dom) => (
                    <StatusBadge key={dom} label={dom} variant="cyan" />
                  ))}
                </div>
              </div>

              <div className="w-48">
                <ConfidenceIndicator score={corr.confidence} label="CORRELATION CONFIDENCE" />
              </div>
            </div>

            {/* Explanation & Event Sequence */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="bg-slate-950 border border-slate-800 p-4 rounded-lg space-y-2">
                <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
                  CORRELATION EXPLANATION RATIONALE
                </div>
                <p className="text-xs text-slate-300 font-sans leading-relaxed">
                  {corr.explanation}
                </p>
                <div className="pt-2 text-[10px] text-slate-500 font-mono">
                  Entities Involved: <span className="text-cyan-400 font-bold">{corr.entitiesInvolved.join(', ')}</span>
                </div>
              </div>

              <div className="bg-slate-950 border border-slate-800 p-4 rounded-lg space-y-2">
                <div className="text-[10px] text-amber-400 uppercase font-bold tracking-wider">
                  TEMPORAL EVENT SEQUENCE (CHRONOLOGICAL)
                </div>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {corr.eventSequence.map((seq, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      <span>{seq}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Supporting Evidence & Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-slate-800 text-xs">
              <div className="flex items-center gap-2">
                <span className="text-slate-400">Supporting Evidence ({corr.supportingEvidenceIds.length}):</span>
                {corr.supportingEvidenceIds.map((evId) => (
                  <span key={evId} className="text-[10px] bg-slate-950 border border-slate-800 text-amber-400 px-2 py-0.5 rounded">
                    {evId}
                  </span>
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => selectAndNavigate({ type: 'ENTITY', data: { id: corr.entitiesInvolved[0] } as any }, 5)}
                  className="px-3 py-1 bg-slate-950 hover:bg-slate-800 border border-slate-700 text-cyan-400 rounded font-bold flex items-center gap-1.5 transition-all"
                >
                  <GitGraph className="w-3.5 h-3.5" /> Inspect Graph
                </button>
                <button
                  onClick={() => selectAndNavigate({ type: 'TIMELINE_EVENT', data: { id: 'TL-01' } as any }, 4)}
                  className="px-3 py-1 bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 rounded font-bold flex items-center gap-1.5 transition-all"
                >
                  <Clock className="w-3.5 h-3.5" /> View Timeline Chain
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
