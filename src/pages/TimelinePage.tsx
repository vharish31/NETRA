import React, { useState } from 'react';
import { useInvestigationStore } from '../store/useInvestigationStore';
import type { DomainType } from '../types/investigation';
import { MOCK_TIMELINE } from '../data/syntheticDataset';
import { StatusBadge } from '../components/common/StatusBadge';
import {
  Clock,
  Database,
  PhoneCall,
  Landmark,
  Share2,
  Lock,
} from 'lucide-react';

export const TimelinePage: React.FC = () => {
  const { selectedItem, setSelectedItem } = useInvestigationStore();
  const [selectedDomain, setSelectedDomain] = useState<DomainType | 'ALL'>('ALL');

  const selectedEventId =
    selectedItem?.type === 'TIMELINE_EVENT' ? selectedItem.data.id : null;

  const filteredEvents = MOCK_TIMELINE.filter(
    (ev) => selectedDomain === 'ALL' || ev.domain === selectedDomain
  );

  const getDomainIcon = (domain: DomainType) => {
    switch (domain) {
      case 'CDR':
        return PhoneCall;
      case 'BANKING':
        return Landmark;
      case 'IPDR':
        return Lock;
      case 'SOCIAL':
        return Share2;
      default:
        return Database;
    }
  };

  return (
    <div className="space-y-4 max-w-7xl mx-auto font-mono text-xs select-none">
      {/* Top Banner */}
      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-lg flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase tracking-wider">
            <Clock className="w-4 h-4" /> UNIFIED CROSS-DOMAIN CHRONOLOGICAL TIMELINE
          </div>
          <p className="text-slate-400 font-sans text-xs mt-0.5">
            Temporal alignment of telecommunication call bursts, financial transfers, IP exfiltration sessions, and OSINT broadcasts.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex items-center gap-2">
          <select
            value={selectedDomain}
            onChange={(e) => setSelectedDomain(e.target.value as any)}
            className="bg-slate-950 border border-slate-700 text-slate-200 rounded px-3 py-1.5 outline-none focus:border-cyan-500"
          >
            <option value="ALL">All Event Domains</option>
            <option value="CDR">CDR Telecommunications</option>
            <option value="BANKING">Banking Transfers</option>
            <option value="IPDR">IPDR Cyber Sessions</option>
            <option value="SOCIAL">Social OSINT Activity</option>
          </select>
        </div>
      </div>

      {/* Main Vertical Timeline Container */}
      <div className="bg-slate-900/90 border border-slate-800 p-6 rounded-lg space-y-6 relative">
        <div className="absolute top-6 bottom-6 left-8 w-0.5 bg-slate-800" />

        <div className="space-y-6 relative z-10">
          {filteredEvents.map((event) => {
            const Icon = getDomainIcon(event.domain);
            const isSelected = selectedEventId === event.id;
            const isRelated =
              selectedItem?.type === 'TIMELINE_EVENT' &&
              selectedItem.data.relatedEventIds.includes(event.id);
            const isDimmed = selectedEventId !== null && !isSelected && !isRelated;

            return (
              <div
                key={event.id}
                onClick={() => setSelectedItem({ type: 'TIMELINE_EVENT', data: event })}
                className={`flex gap-6 items-start cursor-pointer transition-all duration-300 ${
                  isDimmed ? 'opacity-40 scale-98' : 'opacity-100 scale-100'
                }`}
              >
                {/* Node Bullet Icon */}
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center border transition-all ${
                    isSelected
                      ? 'bg-cyan-950 border-cyan-400 text-cyan-300 shadow-lg shadow-cyan-950'
                      : isRelated
                      ? 'bg-amber-950 border-amber-400 text-amber-300'
                      : 'bg-slate-950 border-slate-700 text-slate-400'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>

                {/* Event Card */}
                <div
                  className={`flex-1 p-4 rounded-lg border transition-all ${
                    isSelected
                      ? 'bg-slate-950 border-cyan-500 shadow-xl shadow-cyan-950/40'
                      : isRelated
                      ? 'bg-slate-950/90 border-amber-500/80 shadow-lg shadow-amber-950/20'
                      : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-cyan-400">{event.timestamp}</span>
                      <StatusBadge label={event.domain} variant="cyan" />
                    </div>
                    {isSelected && (
                      <span className="text-[10px] bg-cyan-950 text-cyan-400 border border-cyan-800 px-2 py-0.5 rounded font-bold">
                        SELECTED FOCUS
                      </span>
                    )}
                    {isRelated && (
                      <span className="text-[10px] bg-amber-950 text-amber-400 border border-amber-800 px-2 py-0.5 rounded font-bold">
                        CONNECTED IN SEQUENCE
                      </span>
                    )}
                  </div>

                  <h3 className="text-sm font-bold text-slate-100 mb-1">{event.title}</h3>
                  <p className="text-xs text-slate-300 font-sans leading-relaxed mb-2">
                    {event.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-400 bg-slate-900/80 p-2 rounded border border-slate-800">
                    <div>
                      Primary Entity: <span className="text-slate-200 font-bold">{event.primaryEntityId}</span>
                    </div>
                    {event.secondaryEntityId && (
                      <div>
                        Target Entity: <span className="text-cyan-300 font-bold">{event.secondaryEntityId}</span>
                      </div>
                    )}
                    {event.value && (
                      <div>
                        Value: <span className="text-amber-400 font-bold">{event.value}</span>
                      </div>
                    )}
                    <div>
                      Evidence: <span className="text-slate-400 underline">{event.evidenceId}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
