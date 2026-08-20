import React from 'react';
import { useInvestigationStore } from '../../store/useInvestigationStore';
import { ConfidenceIndicator } from '../common/ConfidenceIndicator';
import { StatusBadge } from '../common/StatusBadge';
import { EvidenceProvenanceStepper } from '../common/EvidenceProvenanceStepper';
import {
  ShieldAlert,
  Users,
  Database,
  GitGraph,
  Clock,
  MapPin,
  AlertTriangle,
  Target,
  ExternalLink,
  Activity,
} from 'lucide-react';

export const ContextAnalysisPanel: React.FC = () => {
  const { selectedItem, selectAndNavigate, updateLeadStatus } = useInvestigationStore();

  if (!selectedItem) {
    return (
      <aside className="w-80 bg-[#0A1220] border-l border-[#162032] p-4 font-mono text-xs text-slate-500 select-none h-[calc(100vh-3.5rem)] overflow-y-auto flex flex-col items-center justify-center text-center">
        <ShieldAlert className="w-8 h-8 text-slate-700 mb-2 animate-pulse" />
        <span className="text-slate-400 font-semibold mb-1 uppercase tracking-wider">
          Context Analysis Standing By
        </span>
        <p className="text-[11px] text-slate-500 max-w-[200px] font-sans">
          Select any entity, evidence, timeline node, or lead to inspect live forensic correlation.
        </p>
      </aside>
    );
  }

  const renderEntityPanel = () => {
    if (selectedItem.type !== 'ENTITY') return null;
    const entity = selectedItem.data;

    return (
      <div className="space-y-4">
        {/* Header */}
        <div className="bg-[#0C1422] border border-[#162032] p-3 rounded-lg space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-[#00D9FF] uppercase font-bold tracking-wider flex items-center gap-1 font-mono">
              <Users className="w-3.5 h-3.5" /> SELECTED ENTITY
            </span>
            <StatusBadge label={entity.role} variant={entity.role === 'BRIDGE_ENTITY' ? 'red' : 'cyan'} />
          </div>
          <h3 className="text-sm font-bold text-slate-100 font-mono tracking-tight">{entity.name}</h3>
          <p className="text-[11px] text-slate-400 font-sans leading-relaxed">{entity.summary}</p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-2 font-mono text-xs">
          <div className="bg-[#0C1422] border border-[#162032] p-2 rounded">
            <div className="text-[9px] text-slate-500 uppercase">CONNECTED NODES</div>
            <div className="text-base font-bold text-slate-200">{entity.connectedEntitiesCount}</div>
          </div>
          <div className="bg-[#0C1422] border border-[#162032] p-2 rounded">
            <div className="text-[9px] text-slate-500 uppercase">CLUSTERS BRIDGED</div>
            <div className="text-base font-bold text-[#00D9FF]">{entity.connectedClustersCount}</div>
          </div>
          <div className="bg-[#0C1422] border border-[#162032] p-2 rounded">
            <div className="text-[9px] text-slate-500 uppercase">EVIDENCE ITEMS</div>
            <div className="text-base font-bold text-[#FFB020]">{entity.supportingEvidenceCount}</div>
          </div>
          <div className="bg-[#0C1422] border border-[#162032] p-2 rounded">
            <div className="text-[9px] text-slate-500 uppercase">RISK SCORE</div>
            <div className="text-base font-bold text-[#FF3B4E]">{entity.riskScore}/100</div>
          </div>
        </div>

        {/* Confidence */}
        <ConfidenceIndicator score={entity.correlationConfidence} label="CORRELATION CONFIDENCE" />

        {/* Why Prioritized */}
        <div className="bg-[#0C1422] border border-[#162032] p-3 rounded-lg space-y-2 font-sans">
          <div className="text-[10px] font-mono text-[#FFB020] uppercase font-bold tracking-wider flex items-center gap-1">
            <AlertTriangle className="w-3.5 h-3.5" /> WHY PRIORITIZED BY SYSTEM
          </div>
          <ul className="space-y-1.5 text-xs text-slate-300">
            {entity.whyPrioritized.map((reason, idx) => (
              <li key={idx} className="flex items-start gap-1.5 leading-tight">
                <span className="text-[#00D9FF] font-mono mt-0.5">•</span>
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Action Jumps */}
        <div className="pt-2 flex flex-col gap-2 font-mono text-xs">
          <button
            onClick={() => selectAndNavigate({ type: 'ENTITY', data: entity }, 5)}
            className="w-full py-2 bg-[#147DFF] hover:bg-[#147DFF]/90 border border-[#147DFF] text-white font-bold rounded flex items-center justify-center gap-1.5 transition-all shadow-md shadow-[#147DFF]/20"
          >
            <GitGraph className="w-3.5 h-3.5" /> View in Network Graph
          </button>
          <button
            onClick={() => selectAndNavigate({ type: 'ENTITY', data: entity }, 4)}
            className="w-full py-1.5 bg-[#0C1422] hover:bg-[#101A2B] border border-[#162032] text-slate-300 rounded flex items-center justify-center gap-1.5 transition-all"
          >
            <Clock className="w-3.5 h-3.5" /> Inspect Linked Timeline
          </button>
        </div>
      </div>
    );
  };

  const renderEvidencePanel = () => {
    if (selectedItem.type !== 'EVIDENCE') return null;
    const ev = selectedItem.data;

    return (
      <div className="space-y-4">
        {/* Header */}
        <div className="bg-[#0C1422] border border-[#162032] p-3 rounded-lg space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-[#FFB020] uppercase font-bold tracking-wider flex items-center gap-1 font-mono">
              <Database className="w-3.5 h-3.5" /> EVIDENCE FILE
            </span>
            <StatusBadge label={ev.type} variant="amber" />
          </div>
          <h3 className="text-sm font-bold font-mono text-[#FFB020] tracking-tight">{ev.id}</h3>
          <div className="text-[11px] text-slate-400 font-mono">Source: {ev.source}</div>
        </div>

        {/* Hash Integrity Box */}
        <div className="bg-[#0C1422] border border-[#162032] p-3 rounded-lg space-y-1 font-mono text-xs">
          <div className="text-[10px] text-[#19C37D] uppercase font-bold flex items-center gap-1">
            <ShieldAlert className="w-3.5 h-3.5" /> SHA-256 INTEGRITY HASH VERIFIED
          </div>
          <div className="text-[10px] text-slate-400 bg-[#060B14] p-2 rounded border border-[#162032] break-all select-all font-mono">
            {ev.hash}
          </div>
        </div>

        {/* Provenance Stepper */}
        <EvidenceProvenanceStepper provenance={ev.provenance} currentStatus={ev.status} />

        {/* Normalized Fields */}
        <div className="bg-[#0C1422] border border-[#162032] p-3 rounded-lg space-y-2 font-mono text-xs">
          <div className="text-[10px] text-slate-400 uppercase font-bold">NORMALIZED PARSED DATA</div>
          <div className="space-y-1 text-slate-300">
            {Object.entries(ev.normalizedData).map(([key, val]) => (
              <div key={key} className="flex justify-between items-center text-[11px]">
                <span className="text-slate-500 uppercase">{key}:</span>
                <span className="text-slate-200 font-semibold">{String(val)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Jump Button */}
        <button
          onClick={() => selectAndNavigate({ type: 'EVIDENCE', data: ev }, 2)}
          className="w-full py-2 bg-[#147DFF] hover:bg-[#147DFF]/90 border border-[#147DFF] text-white rounded font-mono text-xs font-bold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-[#147DFF]/20"
        >
          <ExternalLink className="w-3.5 h-3.5" /> Open Evidence Inspection Drawer
        </button>
      </div>
    );
  };

  const renderTimelinePanel = () => {
    if (selectedItem.type !== 'TIMELINE_EVENT') return null;
    const event = selectedItem.data;

    return (
      <div className="space-y-4 font-mono text-xs">
        <div className="bg-[#0C1422] border border-[#162032] p-3 rounded-lg space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-[#00D9FF] uppercase font-bold tracking-wider flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" /> TIMELINE EVENT SEQUENCE
            </span>
            <StatusBadge label={event.domain} variant="cyan" />
          </div>
          <h3 className="text-sm font-bold text-slate-100">{event.title}</h3>
          <div className="text-[11px] text-slate-400">{event.timestamp}</div>
        </div>

        <div className="bg-[#0C1422] border border-[#162032] p-3 rounded-lg space-y-2 font-sans text-xs">
          <div className="text-[10px] font-mono text-slate-400 uppercase font-bold">EVENT DESCRIPTION</div>
          <p className="text-slate-300 leading-relaxed">{event.description}</p>
          {event.value && (
            <div className="pt-2 font-mono text-[#00D9FF] font-semibold">Value: {event.value}</div>
          )}
        </div>

        <div className="bg-[#0C1422] border border-[#162032] p-3 rounded-lg space-y-1">
          <div className="text-[10px] text-slate-400 uppercase font-bold mb-1">ASSOCIATED EVIDENCE REFERENCE</div>
          <div className="text-[#FFB020] font-bold">{event.evidenceId}</div>
          {event.location && <div className="text-slate-400 text-[11px]">Location: {event.location}</div>}
        </div>

        <button
          onClick={() => selectAndNavigate({ type: 'TIMELINE_EVENT', data: event }, 4)}
          className="w-full py-2 bg-[#147DFF] hover:bg-[#147DFF]/90 text-white rounded font-bold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-[#147DFF]/20"
        >
          <Clock className="w-3.5 h-3.5" /> Highlight Full Event Chain
        </button>
      </div>
    );
  };

  const renderNetworkNodePanel = () => {
    if (selectedItem.type !== 'NETWORK_NODE') return null;
    const node = selectedItem.data;

    return (
      <div className="space-y-4 font-mono text-xs">
        <div className="bg-[#0C1422] border border-[#162032] p-3 rounded-lg space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-[#00D9FF] uppercase font-bold tracking-wider flex items-center gap-1">
              <GitGraph className="w-3.5 h-3.5" /> GRAPH NODE FORENSICS
            </span>
            <StatusBadge label={node.role} variant={node.role === 'BRIDGE_ENTITY' ? 'red' : 'cyan'} />
          </div>
          <h3 className="text-sm font-bold text-slate-100">{node.label}</h3>
          <div className="text-[11px] text-slate-400">Cluster: {node.cluster}</div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="bg-[#0C1422] border border-[#162032] p-2 rounded">
            <div className="text-[9px] text-slate-500 uppercase">DEGREE CENTRALITY</div>
            <div className="text-base font-bold text-slate-200">{node.degree}</div>
          </div>
          <div className="bg-[#0C1422] border border-[#162032] p-2 rounded">
            <div className="text-[9px] text-slate-500 uppercase">RISK SCORE</div>
            <div className="text-base font-bold text-[#FF3B4E]">{node.riskScore}/100</div>
          </div>
        </div>

        <button
          onClick={() => selectAndNavigate({ type: 'NETWORK_NODE', data: node }, 5)}
          className="w-full py-2 bg-[#147DFF] hover:bg-[#147DFF]/90 text-white rounded font-bold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-[#147DFF]/20"
        >
          <GitGraph className="w-3.5 h-3.5" /> Focus Node Subgraph
        </button>
      </div>
    );
  };

  const renderAnomalyPanel = () => {
    if (selectedItem.type !== 'ANOMALY') return null;
    const anom = selectedItem.data;

    return (
      <div className="space-y-4 font-mono text-xs">
        <div className="bg-[#0C1422] border border-[#162032] p-3 rounded-lg space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-[#FF3B4E] uppercase font-bold tracking-wider flex items-center gap-1">
              <AlertTriangle className="w-3.5 h-3.5" /> DETECTED ANOMALY
            </span>
            <StatusBadge label={anom.severity} variant="red" />
          </div>
          <h3 className="text-sm font-bold text-slate-100">{anom.title}</h3>
          <div className="text-[11px] text-slate-400">Category: {anom.category}</div>
        </div>

        <ConfidenceIndicator score={anom.confidence} label="DETECTION CONFIDENCE" />

        <div className="bg-[#0C1422] border border-[#162032] p-3 rounded-lg space-y-2 font-sans">
          <div className="text-[10px] font-mono text-[#FFB020] uppercase font-bold">WHY FLAGGED BY ALGORITHM</div>
          <p className="text-slate-300 text-xs leading-relaxed">{anom.whyFlagged}</p>
        </div>

        <div className="bg-[#0C1422] border border-[#162032] p-3 rounded-lg font-mono">
          <div className="text-[9px] text-slate-500 uppercase">STATISTICAL METRIC</div>
          <div className="text-xs text-[#00D9FF] font-semibold">{anom.statisticalMetrics}</div>
        </div>

        <button
          onClick={() => selectAndNavigate({ type: 'ANOMALY', data: anom }, 11)}
          className="w-full py-2 bg-[#FF3B4E] hover:bg-[#FF3B4E]/90 text-white rounded font-bold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-[#FF3B4E]/20"
        >
          <AlertTriangle className="w-3.5 h-3.5" /> Triage Anomaly Details
        </button>
      </div>
    );
  };

  const renderLeadPanel = () => {
    if (selectedItem.type !== 'LEAD') return null;
    const lead = selectedItem.data;

    return (
      <div className="space-y-4 font-mono text-xs">
        <div className="bg-[#0C1422] border border-[#162032] p-3 rounded-lg space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-[#00D9FF] uppercase font-bold tracking-wider flex items-center gap-1">
              <Target className="w-3.5 h-3.5" /> INVESTIGATION LEAD [{lead.id}]
            </span>
            <StatusBadge label={lead.priority} variant={lead.priority === 'CRITICAL' ? 'red' : 'amber'} />
          </div>
          <h3 className="text-sm font-bold text-slate-100">{lead.title}</h3>
        </div>

        <ConfidenceIndicator score={lead.confidence} label="LEAD CONFIDENCE SCORE" />

        {/* Lead Status Selector */}
        <div className="bg-[#0C1422] border border-[#162032] p-3 rounded-lg space-y-2">
          <div className="text-[10px] text-slate-400 uppercase font-bold">MUTATE LEAD ACTION STATUS</div>
          <div className="grid grid-cols-2 gap-1.5 text-[10px]">
            {(['ACTIVE', 'UNDER_REVIEW', 'VERIFIED', 'DISMISSED'] as const).map((st) => (
              <button
                key={st}
                onClick={() => updateLeadStatus(lead.id, st)}
                className={`py-1 px-2 rounded border text-center font-bold transition-all ${
                  lead.status === st
                    ? 'bg-[#147DFF] text-white border-[#147DFF]'
                    : 'bg-[#060B14] text-slate-400 border-[#162032] hover:bg-[#101A2B]'
                }`}
              >
                {st.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-[#0C1422] border border-[#162032] p-3 rounded-lg space-y-2 font-sans">
          <div className="text-[10px] font-mono text-[#FFB020] uppercase font-bold">REASON FOR SYSTEM PRIORITIZATION</div>
          <ul className="space-y-1 text-xs text-slate-300">
            {lead.whyPrioritized.map((reason, idx) => (
              <li key={idx} className="flex items-start gap-1">
                <span className="text-[#00D9FF] font-mono">•</span>
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  };

  const renderLocationPanel = () => {
    if (selectedItem.type !== 'LOCATION') return null;
    const loc = selectedItem.data;

    return (
      <div className="space-y-4 font-mono text-xs">
        <div className="bg-[#0C1422] border border-[#162032] p-3 rounded-lg space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-[#19C37D] uppercase font-bold tracking-wider flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" /> GEO SPATIAL NODE
            </span>
            <StatusBadge label="VERIFIED CELL" variant="green" />
          </div>
          <h3 className="text-sm font-bold text-slate-100">{loc.name}</h3>
          <div className="text-[11px] text-slate-400">
            Coords: {loc.lat.toFixed(4)}° N, {loc.lng.toFixed(4)}° E
          </div>
        </div>

        <button
          onClick={() => selectAndNavigate({ type: 'LOCATION', data: loc }, 6)}
          className="w-full py-2 bg-[#147DFF] hover:bg-[#147DFF]/90 text-white rounded font-bold flex items-center justify-center gap-1.5 transition-all shadow-md shadow-[#147DFF]/20"
        >
          <MapPin className="w-3.5 h-3.5" /> Inspect in Geo Intelligence
        </button>
      </div>
    );
  };

  return (
    <aside className="w-80 bg-[#0A1220] border-l border-[#162032] p-4 font-sans select-none h-[calc(100vh-3.5rem)] overflow-y-auto">
      <div className="pb-3 border-b border-[#162032] mb-4 flex items-center justify-between">
        <span className="font-mono text-xs font-bold text-slate-200 tracking-wider flex items-center gap-1.5">
          <Activity className="w-4 h-4 text-[#00D9FF]" /> CONTEXT ANALYSIS
        </span>
        <span className="text-[9px] font-mono bg-[#7C5CFF]/10 text-[#7C5CFF] border border-[#7C5CFF]/30 px-1.5 py-0.5 rounded font-bold">
          INTELLIGENCE
        </span>
      </div>

      {renderEntityPanel()}
      {renderEvidencePanel()}
      {renderTimelinePanel()}
      {renderNetworkNodePanel()}
      {renderAnomalyPanel()}
      {renderLeadPanel()}
      {renderLocationPanel()}
    </aside>
  );
};
