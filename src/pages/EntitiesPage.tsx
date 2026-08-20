import React, { useState } from 'react';
import { useInvestigationStore } from '../store/useInvestigationStore';
import type { Entity, EntityType } from '../types/investigation';
import { MOCK_ENTITIES } from '../data/syntheticDataset';
import { StatusBadge } from '../components/common/StatusBadge';
import {
  Users,
  Search,
  ShieldAlert,
  GitGraph,
  Clock,
} from 'lucide-react';

export const EntitiesPage: React.FC = () => {
  const { setSelectedItem, selectAndNavigate } = useInvestigationStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<EntityType | 'ALL'>('ALL');
  const [activeProfileEntity, setActiveProfileEntity] = useState<Entity>(MOCK_ENTITIES[0]);

  const filteredEntities = MOCK_ENTITIES.filter((ent) => {
    const matchesType = selectedType === 'ALL' || ent.type === selectedType;
    const matchesSearch =
      ent.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ent.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ent.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div className="space-y-4 max-w-7xl mx-auto font-mono text-xs select-none">
      {/* Top Banner */}
      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-lg flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase tracking-wider">
            <Users className="w-4 h-4" /> ENTITY INTELLIGENCE & RESOLUTION DIRECTORY
          </div>
          <p className="text-slate-400 font-sans text-xs mt-0.5">
            Cross-domain entity directory mapped by entity resolution algorithms across telecommunications, banking, and cyber footprints.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search entity name, ID, phone, IP..."
              className="bg-slate-950 border border-slate-700 focus:border-cyan-500 rounded pl-8 pr-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 outline-none w-60"
            />
          </div>

          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value as any)}
            className="bg-slate-950 border border-slate-700 text-slate-200 rounded px-2.5 py-1.5 outline-none focus:border-cyan-500"
          >
            <option value="ALL">All Entity Types</option>
            <option value="PERSON">Persons</option>
            <option value="PHONE">Phone Lines</option>
            <option value="BANK_ACCOUNT">Bank Accounts</option>
            <option value="IP_ADDRESS">IP Nodes</option>
            <option value="DEVICE">Hardware Devices</option>
            <option value="SOCIAL_ACCOUNT">Social Media</option>
          </select>
        </div>
      </div>

      {/* Main Grid: Left Entity List, Right Detailed Intelligence Profile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Entity List */}
        <div className="lg:col-span-5 space-y-2 max-h-[calc(100vh-14rem)] overflow-y-auto pr-1">
          {filteredEntities.map((ent) => {
            const isSelected = activeProfileEntity.id === ent.id;
            return (
              <div
                key={ent.id}
                onClick={() => {
                  setActiveProfileEntity(ent);
                  setSelectedItem({ type: 'ENTITY', data: ent });
                }}
                className={`p-3 rounded-lg border transition-all cursor-pointer space-y-2 ${
                  isSelected
                    ? 'bg-slate-900 border-cyan-500 shadow-md shadow-cyan-950/50'
                    : 'bg-slate-950/80 hover:bg-slate-900/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-100">{ent.name}</span>
                    <span className="text-[10px] text-slate-500">[{ent.id}]</span>
                  </div>
                  <StatusBadge label={ent.role} variant={ent.role === 'BRIDGE_ENTITY' ? 'red' : 'cyan'} />
                </div>

                <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono">
                  <span>Type: <strong className="text-slate-300">{ent.type}</strong></span>
                  <span>Connected Clusters: <strong className="text-cyan-400">{ent.connectedClustersCount}</strong></span>
                  <span>Confidence: <strong className="text-amber-400">{ent.correlationConfidence}%</strong></span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Entity Intelligence Profile Detail */}
        <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 p-5 rounded-lg space-y-5">
          <div className="flex justify-between items-start pb-3 border-b border-slate-800">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-slate-100">{activeProfileEntity.name}</h2>
                <StatusBadge
                  label={activeProfileEntity.role}
                  variant={activeProfileEntity.role === 'BRIDGE_ENTITY' ? 'red' : 'cyan'}
                />
              </div>
              <p className="text-xs text-slate-400 font-sans mt-1">{activeProfileEntity.summary}</p>
            </div>
            <div className="text-right">
              <div className="text-[10px] text-slate-500 uppercase">RISK SCORE</div>
              <div className="text-xl font-bold text-red-400">{activeProfileEntity.riskScore}/100</div>
            </div>
          </div>

          {/* Cross-Domain Identifiers */}
          <div className="bg-slate-950 border border-slate-800 p-4 rounded-lg space-y-2">
            <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
              RESOLVED CROSS-DOMAIN IDENTIFIERS
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {Object.entries(activeProfileEntity.identifiers).map(([k, v]) => (
                <div key={k} className="bg-slate-900 p-2 rounded border border-slate-800">
                  <div className="text-[9px] text-slate-500 uppercase">{k}</div>
                  <div className="text-cyan-300 font-mono font-semibold truncate">{String(v)}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-slate-950 p-3 rounded border border-slate-800 text-center">
              <div className="text-[10px] text-slate-500 uppercase">CONNECTED NODES</div>
              <div className="text-lg font-bold text-slate-200">{activeProfileEntity.connectedEntitiesCount}</div>
            </div>
            <div className="bg-slate-950 p-3 rounded border border-slate-800 text-center">
              <div className="text-[10px] text-slate-500 uppercase">BRIDGED CLUSTERS</div>
              <div className="text-lg font-bold text-cyan-400">{activeProfileEntity.connectedClustersCount}</div>
            </div>
            <div className="bg-slate-950 p-3 rounded border border-slate-800 text-center">
              <div className="text-[10px] text-slate-500 uppercase">EVIDENCE ITEMS</div>
              <div className="text-lg font-bold text-amber-400">{activeProfileEntity.supportingEvidenceCount}</div>
            </div>
          </div>

          {/* System Rationale */}
          <div className="bg-slate-950 border border-slate-800 p-4 rounded-lg space-y-2 font-sans">
            <div className="text-[10px] font-mono text-amber-400 uppercase font-bold flex items-center gap-1">
              <ShieldAlert className="w-3.5 h-3.5" /> SYSTEM PRIORITIZATION RATIONALE
            </div>
            <ul className="space-y-1 text-xs text-slate-300">
              {activeProfileEntity.whyPrioritized.map((reason, idx) => (
                <li key={idx} className="flex items-start gap-1.5">
                  <span className="text-cyan-400 font-mono mt-0.5">•</span>
                  <span>{reason}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Jumps */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={() => selectAndNavigate({ type: 'ENTITY', data: activeProfileEntity }, 5)}
              className="flex-1 py-2 bg-slate-950 hover:bg-slate-800 border border-slate-700 text-cyan-400 rounded font-bold flex items-center justify-center gap-2 transition-all"
            >
              <GitGraph className="w-4 h-4" /> Focus in Network Graph
            </button>
            <button
              onClick={() => selectAndNavigate({ type: 'ENTITY', data: activeProfileEntity }, 4)}
              className="flex-1 py-2 bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 rounded font-bold flex items-center justify-center gap-2 transition-all"
            >
              <Clock className="w-4 h-4" /> View Linked Timeline
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
