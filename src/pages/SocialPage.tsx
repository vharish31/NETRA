import React from 'react';
import { useInvestigationStore } from '../store/useInvestigationStore';
import { MOCK_SOCIAL_LOGS } from '../data/syntheticDataset';
import { StatusBadge } from '../components/common/StatusBadge';
import {
  Share2,
  Database,
  ExternalLink,
  Sparkles,
} from 'lucide-react';

export const SocialPage: React.FC = () => {
  const { setSelectedItem } = useInvestigationStore();

  return (
    <div className="space-y-4 max-w-7xl mx-auto font-mono text-xs select-none">
      {/* Top Header */}
      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-lg flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase tracking-wider">
            <Share2 className="w-4 h-4" /> SOCIAL MEDIA & OSINT INTELLIGENCE RECONNAISSANCE
          </div>
          <p className="text-slate-400 font-sans text-xs mt-0.5">
            Open-source intelligence crawler outputs cleanly separating raw captured payloads from analytical investigator observations.
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-[10px] bg-slate-950 border border-slate-800 p-2 rounded">
          <span className="text-slate-400">OSINT NODES ACTIVE:</span>
          <span className="text-emerald-400 font-bold">04 CRAWLERS ONLINE</span>
        </div>
      </div>

      {/* Social Log Cards */}
      <div className="space-y-4">
        {MOCK_SOCIAL_LOGS.map((log) => (
          <div
            key={log.id}
            className="bg-slate-900/90 border border-slate-800 rounded-lg p-5 space-y-4 hover:border-slate-700 transition-all"
          >
            {/* Header */}
            <div className="flex justify-between items-center pb-3 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded bg-cyan-950 border border-cyan-800 flex items-center justify-center text-cyan-400 font-bold">
                  @
                </div>
                <div>
                  <div className="font-bold text-slate-100 text-sm">{log.account}</div>
                  <div className="text-[10px] text-slate-400">
                    Platform: <strong className="text-slate-300">{log.platform}</strong>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <StatusBadge label={log.activityType} variant="cyan" />
                <span className="text-slate-400 text-xs">{log.timestamp}</span>
              </div>
            </div>

            {/* Split Grid: Raw Evidence vs Analytical Observation */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Box 1: RAW EVIDENCE */}
              <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-lg space-y-2">
                <div className="flex items-center justify-between text-[10px] text-amber-400 font-bold uppercase tracking-wider">
                  <span className="flex items-center gap-1.5">
                    <Database className="w-3.5 h-3.5" /> RAW CAPTURED EVIDENCE PAYLOAD
                  </span>
                  <span className="text-slate-500">REF: {log.evidenceId}</span>
                </div>
                <pre className="bg-slate-900 p-3 rounded text-[11px] text-cyan-300 overflow-x-auto border border-slate-800 font-mono">
                  {log.rawPayload}
                </pre>
                <div className="flex justify-between text-[10px] text-slate-500 font-mono pt-1">
                  <span>Origin IP: <strong className="text-slate-300">{log.ipAddress}</strong></span>
                  <span>Location: <strong className="text-slate-300">{log.location}</strong></span>
                </div>
              </div>

              {/* Box 2: ANALYTICAL OBSERVATION */}
              <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-lg space-y-2">
                <div className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" /> SYSTEM ANALYTICAL OBSERVATION
                </div>
                <p className="text-xs text-slate-200 font-sans leading-relaxed pt-1">
                  {log.analyticalObservation}
                </p>
                <div className="pt-2 text-[10px] text-slate-500 font-mono flex items-center justify-between border-t border-slate-900">
                  <span>Traceability: ISO/IEC 27037 Compliant</span>
                  <button
                    onClick={() => setSelectedItem({ type: 'EVIDENCE', data: { id: log.evidenceId } as any })}
                    className="text-cyan-400 hover:underline flex items-center gap-1"
                  >
                    View Original Evidence <ExternalLink className="w-3 h-3" />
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
