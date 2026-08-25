import React from 'react';
import { useInvestigationStore } from '../../store/useInvestigationStore';
import type { GeoEvent } from '../../types/investigation';
import {
  X,
  MapPin,
  Clock,
  Database,
  UserCheck,
  ShieldCheck,
  ExternalLink,
  Target,
} from 'lucide-react';

interface WaypointInspectorModalProps {
  event: GeoEvent | null;
  onClose: () => void;
  onFocusMap: (lat: number, lng: number) => void;
}

export const WaypointInspectorModal: React.FC<WaypointInspectorModalProps> = ({
  event,
  onClose,
  onFocusMap,
}) => {
  const { setActiveTab, setSelectedItem } = useInvestigationStore();

  if (!event) return null;

  const handleViewEvidence = () => {
    setSelectedItem({
      type: 'EVIDENCE',
      data: { id: event.sourceId, type: event.sourceType, title: event.locationName, evidenceId: event.sourceId },
    });
    setActiveTab(2); // Evidence Tab
    onClose();
  };

  const handleViewTimeline = () => {
    setActiveTab(4); // Timeline Tab
    onClose();
  };

  const handleViewEntity = () => {
    setSelectedItem({
      type: 'ENTITY',
      data: { id: event.entityId, name: event.entityId, type: 'PERSON' },
    });
    setActiveTab(3); // Entities Tab
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[99999] flex items-center justify-center p-4 font-mono text-xs select-none">
      <div className="bg-[#071120] border border-[#00D9FF]/40 rounded-2xl w-full max-w-md p-6 space-y-4 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#102A45] pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#00D9FF]/10 border border-[#00D9FF]/40 flex items-center justify-center text-[#00D9FF]">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <span className="font-extrabold text-slate-100 uppercase tracking-wider text-xs">
                WAYPOINT INSPECTOR
              </span>
              <div className="text-[9px] text-[#00D9FF] font-bold uppercase">{event.eventType.replace('_', ' ')}</div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-white rounded-lg transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Core Event Metadata */}
        <div className="bg-[#030712] border border-[#102A45] p-4 rounded-xl space-y-2.5">
          <div className="font-bold text-sm text-slate-100">{event.locationName}</div>

          <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-[11px] text-slate-300">
            <div>
              <span className="text-slate-500 block text-[9px] uppercase font-bold">COORDINATES</span>
              <span className="font-bold text-[#00D9FF]">{event.latitude.toFixed(4)}°N, {event.longitude.toFixed(4)}°E</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[9px] uppercase font-bold">TIMESTAMP</span>
              <span className="font-bold text-slate-200">{event.timestamp}</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[9px] uppercase font-bold">SOURCE DATASET</span>
              <span className="font-bold text-[#FFB020]">{event.sourceType} ({event.sourceId})</span>
            </div>
            <div>
              <span className="text-slate-500 block text-[9px] uppercase font-bold">CONFIDENCE</span>
              <span className="font-bold text-[#19C37D]">{event.confidence} (100% MATCH)</span>
            </div>
          </div>
        </div>

        {/* Linked Case & Entity */}
        <div className="bg-[#030712] border border-[#102A45] p-3 rounded-xl space-y-1 text-xs">
          <div className="text-[9px] text-slate-400 font-bold uppercase">INVESTIGATION CORRELATION</div>
          <div className="flex justify-between text-[11px]">
            <span className="text-slate-400">Target Entity:</span>
            <span className="font-bold text-[#00D9FF]">{event.entityId}</span>
          </div>
          <div className="flex justify-between text-[11px]">
            <span className="text-slate-400">Linked FIR Case:</span>
            <span className="font-bold text-slate-200">{event.caseId}</span>
          </div>
        </div>

        {/* Interactive Action Buttons */}
        <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
          <button
            onClick={() => {
              onFocusMap(event.latitude, event.longitude);
              onClose();
            }}
            className="p-2.5 bg-[#0A1D2D] hover:bg-[#00D9FF]/20 border border-[#00D9FF]/40 text-[#00D9FF] font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Target className="w-3.5 h-3.5" /> Focus on Map
          </button>
          <button
            onClick={handleViewEvidence}
            className="p-2.5 bg-[#030712] hover:bg-[#102A45] border border-[#102A45] text-slate-200 font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Database className="w-3.5 h-3.5 text-[#FFB020]" /> View Evidence
          </button>
          <button
            onClick={handleViewTimeline}
            className="p-2.5 bg-[#030712] hover:bg-[#102A45] border border-[#102A45] text-slate-200 font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Clock className="w-3.5 h-3.5 text-[#19C37D]" /> View Timeline
          </button>
          <button
            onClick={handleViewEntity}
            className="p-2.5 bg-[#030712] hover:bg-[#102A45] border border-[#102A45] text-slate-200 font-bold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <UserCheck className="w-3.5 h-3.5 text-[#7C5CFF]" /> View Entity
          </button>
        </div>
      </div>
    </div>
  );
};
