import React, { useState } from 'react';
import { useInvestigationStore } from '../store/useInvestigationStore';
import { Anomaly, AnomalyCategory } from '../types/investigation';
import { MOCK_ANOMALIES } from '../data/syntheticDataset';
import { StatusBadge } from '../components/common/StatusBadge';
import { ConfidenceIndicator } from '../components/common/ConfidenceIndicator';
import {
  AlertOctagon,
  AlertTriangle,
  Filter,
  CheckCircle2,
  ExternalLink,
  ShieldAlert,
} from 'lucide-react';

export const AnomaliesPage: React.FC = () => {
  const { setSelectedItem } = useInvestigationStore();
  const [selectedCategory, setSelectedCategory] = useState<AnomalyCategory | 'ALL'>('ALL');

  const filteredAnomalies = MOCK_ANOMALIES.filter(
    (anom) => selectedCategory === 'ALL' || anom.category === selectedCategory
  );

  return (
    <div className="space-y-4 max-w-7xl mx-auto font-mono text-xs select-none">
      {/* Top Banner */}
      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-lg flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-red-400 font-bold uppercase tracking-wider">
            <AlertOctagon className="w-4 h-4" /> ALGORITHMIC ANOMALY DETECTION & TRIAGE CENTER
          </div>
          <p className="text-slate-400 font-sans text-xs mt-0.5">
            Statistical deviation monitoring flagging sudden call bursts, high-velocity fund routing, rogue bridge nodes, and GPS location conflicts.
          </p>
        </div>

        {/* Category Filter */}
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value as any)}
          className="bg-slate-950 border border-slate-700 text-slate-200 rounded px-3 py-1.5 outline-none focus:border-red-500"
        >
          <option value="ALL">All Anomaly Categories</option>
          <option value="COMMUNICATION">Communication Bursts</option>
          <option value="FINANCIAL">Financial Pass-Through</option>
          <option value="NETWORK">Network Bridge Nodes</option>
          <option value="CYBER">Cyber Data Exfiltration</option>
          <option value="GEO">Geo Location Conflicts</option>
        </select>
      </div>

      {/* Anomaly Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredAnomalies.map((anom) => (
          <div
            key={anom.id}
            onClick={() => setSelectedItem({ type: 'ANOMALY', data: anom })}
            className="bg-slate-900/90 border border-slate-800 hover:border-red-500/70 p-5 rounded-lg space-y-3 cursor-pointer transition-all group"
          >
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-slate-100 text-sm group-hover:text-red-400">
                    {anom.title}
                  </h3>
                  <StatusBadge label={anom.severity} variant={anom.severity === 'CRITICAL' ? 'red' : 'amber'} />
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5">
                  Category: <strong className="text-slate-200">{anom.category}</strong> • Entity: <strong className="text-cyan-400">{anom.entityId}</strong>
                </div>
              </div>

              <div className="w-32">
                <ConfidenceIndicator score={anom.confidence} label="CONFIDENCE" />
              </div>
            </div>

            {/* Why Flagged */}
            <div className="bg-slate-950 border border-slate-800 p-3 rounded-lg font-sans text-xs space-y-1">
              <div className="text-[10px] font-mono text-amber-400 font-bold uppercase">WHY FLAGGED BY ALGORITHM</div>
              <p className="text-slate-300 leading-relaxed">{anom.whyFlagged}</p>
            </div>

            {/* Statistical Metric */}
            <div className="flex justify-between items-center text-[10px] bg-slate-950/80 p-2 rounded border border-slate-800 font-mono">
              <span className="text-slate-400">STATISTICAL METRIC:</span>
              <span className="text-cyan-400 font-bold">{anom.statisticalMetrics}</span>
            </div>

            {/* Evidence References */}
            <div className="flex justify-between items-center text-[10px] text-slate-500 border-t border-slate-800 pt-2 font-mono">
              <span>Timestamp: {anom.timestamp}</span>
              <span>Evidence: <strong className="text-amber-400">{anom.supportingEvidenceIds.join(', ')}</strong></span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
