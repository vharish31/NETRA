import React from 'react';
import { useInvestigationStore } from '../store/useInvestigationStore';
import { StatusBadge } from '../components/common/StatusBadge';
import { ConfidenceIndicator } from '../components/common/ConfidenceIndicator';
import {
  Target,
  AlertTriangle,
  ExternalLink,
} from 'lucide-react';

export const LeadsPage: React.FC = () => {
  const { leads, updateLeadStatus, selectAndNavigate } = useInvestigationStore();

  return (
    <div className="space-y-4 max-w-7xl mx-auto font-mono text-xs select-none">
      {/* Top Banner */}
      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-lg flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-red-400 font-bold uppercase tracking-wider">
            <Target className="w-4 h-4" /> PRIORITIZED INVESTIGATION LEADS DESK
          </div>
          <p className="text-slate-400 font-sans text-xs mt-0.5">
            Actionable intelligence leads ranked by cross-domain correlation confidence and network centrality metrics.
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <span className="text-slate-400">ACTIVE LEADS:</span>
          <span className="text-red-400 font-bold text-sm">{leads.length} ACTIONABLE</span>
        </div>
      </div>

      {/* Leads List */}
      <div className="space-y-4">
        {leads.map((lead) => (
          <div
            key={lead.id}
            className="bg-slate-900/90 border border-slate-800 hover:border-slate-700 rounded-lg p-5 space-y-4 transition-all"
          >
            {/* Header */}
            <div className="flex justify-between items-start pb-3 border-b border-slate-800">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-red-400 font-bold font-mono">[{lead.id}]</span>
                  <h2 className="text-sm font-bold text-slate-100">{lead.title}</h2>
                  <StatusBadge label={lead.priority} variant={lead.priority === 'CRITICAL' ? 'red' : 'amber'} />
                </div>
                <div className="text-[10px] text-slate-400 mt-1">
                  Target Entity: <strong className="text-cyan-400">{lead.targetEntityId}</strong> • Network Role: <strong className="text-slate-200">{lead.role}</strong>
                </div>
              </div>

              <div className="w-44">
                <ConfidenceIndicator score={lead.confidence} label="LEAD CONFIDENCE" />
              </div>
            </div>

            {/* Why Prioritized */}
            <div className="bg-slate-950 border border-slate-800 p-4 rounded-lg space-y-2 font-sans">
              <div className="text-[10px] font-mono text-amber-400 font-bold uppercase flex items-center gap-1">
                <AlertTriangle className="w-3.5 h-3.5" /> SYSTEM PRIORITIZATION RATIONALE
              </div>
              <ul className="space-y-1 text-xs text-slate-300">
                {lead.whyPrioritized.map((reason, idx) => (
                  <li key={idx} className="flex items-start gap-1.5">
                    <span className="text-cyan-400 font-mono mt-0.5">•</span>
                    <span>{reason}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Status Mutation Controls & Traceability */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-slate-800 font-mono text-xs">
              <div className="flex items-center gap-2">
                <span className="text-slate-400">STATUS ACTION:</span>
                <div className="flex gap-1 text-[10px]">
                  {(['ACTIVE', 'UNDER_REVIEW', 'VERIFIED', 'DISMISSED'] as const).map((st) => (
                    <button
                      key={st}
                      onClick={() => updateLeadStatus(lead.id, st)}
                      className={`px-2.5 py-1 rounded border font-bold transition-all ${
                        lead.status === st
                          ? 'bg-cyan-950 text-cyan-400 border-cyan-500'
                          : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800'
                      }`}
                    >
                      {st.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-[10px] text-slate-500">
                  Assigned: <strong className="text-slate-300">{lead.assignedInvestigator}</strong>
                </span>
                <button
                  onClick={() => selectAndNavigate({ type: 'LEAD', data: lead }, 5)}
                  className="px-3 py-1 bg-slate-950 hover:bg-slate-800 border border-slate-700 text-cyan-400 rounded font-bold flex items-center gap-1 transition-all"
                >
                  Inspect Evidence Trace <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
