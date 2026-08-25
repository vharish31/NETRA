import React from 'react';
import { EvidenceItem } from '../../types/investigation';
import { CheckCircle2, ShieldCheck, Database, Cpu, GitCompare } from 'lucide-react';

interface EvidenceProvenanceStepperProps {
  provenance?: Partial<EvidenceItem['provenance']>;
  currentStatus?: EvidenceItem['status'];
}

export const EvidenceProvenanceStepper: React.FC<EvidenceProvenanceStepperProps> = ({
  provenance = {},
}) => {
  const safeProv = provenance || {};
  const steps = [
    { key: 'ingestedAt', label: 'INGESTED', icon: Database, timestamp: safeProv.ingestedAt || '14:02:00' },
    { key: 'verifiedAt', label: 'HASH VERIFIED', icon: ShieldCheck, timestamp: safeProv.verifiedAt || '14:05:00' },
    { key: 'normalizedAt', label: 'NORMALIZED', icon: Cpu, timestamp: safeProv.normalizedAt || '14:10:00' },
    { key: 'analyzedAt', label: 'ANALYZED', icon: CheckCircle2, timestamp: safeProv.analyzedAt || '14:15:00' },
    { key: 'correlatedAt', label: 'CORRELATED', icon: GitCompare, timestamp: safeProv.correlatedAt || '14:20:00' },
  ];

  return (
    <div className="w-full bg-slate-900/80 border border-slate-800 rounded-lg p-3">
      <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-3 flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
        Evidence Provenance Chain (Audit Standard ISO/IEC 27037)
      </div>
      <div className="relative flex items-center justify-between">
        {/* Connection Line */}
        <div className="absolute top-4 left-4 right-4 h-0.5 bg-slate-800 -z-0" />
        <div className="absolute top-4 left-4 right-4 h-0.5 bg-gradient-to-r from-cyan-500 via-blue-500 to-emerald-500 -z-0 opacity-80" />

        {steps.map((step, idx) => {
          const Icon = step.icon;
          const rawTime = step.timestamp;
          const formattedTime = typeof rawTime === 'string' && rawTime.includes(' ') ? rawTime.split(' ')[1] : rawTime;
          return (
            <div key={idx} className="relative z-10 flex flex-col items-center group">
              <div className="w-8 h-8 rounded-full bg-slate-950 border border-cyan-500/50 flex items-center justify-center text-cyan-400 group-hover:border-cyan-400 transition-all shadow-md">
                <Icon className="w-4 h-4" />
              </div>
              <span className="font-mono text-[10px] font-semibold text-slate-200 mt-1.5 tracking-tight">
                {step.label}
              </span>
              <span className="font-mono text-[9px] text-slate-500">
                {formattedTime}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
