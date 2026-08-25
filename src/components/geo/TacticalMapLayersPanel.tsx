import React, { useState } from 'react';
import { Layers, ChevronUp, ChevronDown } from 'lucide-react';

export interface MapLayerState {
  crimeScene: boolean;
  cellTowers: boolean;
  deviceLocations: boolean;
  bankTransactions: boolean;
  ipActivity: boolean;
  movementPath: boolean;
  heatMap: boolean;
  vehicleAnpr: boolean;
  socialEvents: boolean;
}

interface TacticalMapLayersPanelProps {
  layers: MapLayerState;
  onToggleLayer: (layerKey: keyof MapLayerState) => void;
}

export const TacticalMapLayersPanel: React.FC<TacticalMapLayersPanelProps> = ({
  layers,
  onToggleLayer,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(true);

  const layerItems = [
    { key: 'crimeScene' as const, label: 'Crime Scene', color: '#FF3B4E', icon: '🔴' },
    { key: 'cellTowers' as const, label: 'Cell Towers', color: '#19C37D', icon: '🟢' },
    { key: 'deviceLocations' as const, label: 'Device Locations', color: '#00D9FF', icon: '🔵' },
    { key: 'bankTransactions' as const, label: 'Bank Transactions', color: '#FFB020', icon: '🟠' },
    { key: 'ipActivity' as const, label: 'IP Activity', color: '#7C5CFF', icon: '🟣' },
    { key: 'movementPath' as const, label: 'Movement Path', color: '#94A3B8', icon: '─' },
    { key: 'heatMap' as const, label: 'Heat Map', color: '#00D9FF', icon: '🔷' },
    { key: 'vehicleAnpr' as const, label: 'Vehicle / ANPR Data', color: '#147DFF', icon: '🚘' },
    { key: 'socialEvents' as const, label: 'Social Location Events', color: '#E02424', icon: '🌐' },
  ];

  return (
    <div className="bg-[#040914]/90 backdrop-blur border border-[#102A45] rounded-xl overflow-hidden shadow-2xl font-mono text-xs select-none">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-3.5 py-2.5 flex items-center justify-between font-bold text-slate-200 text-xs border-b border-[#102A45]/60 cursor-pointer"
      >
        <span className="flex items-center gap-2 uppercase tracking-wider text-[11px]">
          <Layers className="w-3.5 h-3.5 text-[#00D9FF]" /> MAP LAYERS
        </span>
        {isOpen ? <ChevronUp className="w-3.5 h-3.5 text-slate-400" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
      </button>

      {isOpen && (
        <div className="p-3 space-y-2 text-[11px]">
          {layerItems.map((layer) => (
            <label
              key={layer.key}
              className="flex items-center justify-between text-slate-300 cursor-pointer hover:text-white transition-all"
            >
              <div className="flex items-center gap-2">
                <span className="text-[10px]">{layer.icon}</span>
                <span>{layer.label}</span>
              </div>
              <input
                type="checkbox"
                checked={layers[layer.key]}
                onChange={() => onToggleLayer(layer.key)}
                className="rounded accent-[#00D9FF] bg-[#060B14] border-[#102A45] cursor-pointer"
              />
            </label>
          ))}
        </div>
      )}
    </div>
  );
};
