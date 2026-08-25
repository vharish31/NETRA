import React, { useState } from 'react';
import { MapPin, ChevronUp, ChevronDown } from 'lucide-react';

export const TacticalMapLegendPanel: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(true);

  return (
    <div className="bg-[#040914]/90 backdrop-blur border border-[#102A45] rounded-xl overflow-hidden shadow-2xl font-mono text-xs select-none">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-3.5 py-2.5 flex items-center justify-between font-bold text-slate-200 text-xs border-b border-[#102A45]/60 cursor-pointer"
      >
        <span className="flex items-center gap-2 uppercase tracking-wider text-[11px]">
          <MapPin className="w-3.5 h-3.5 text-[#00D9FF]" /> MAP LEGEND
        </span>
        {isOpen ? <ChevronUp className="w-3.5 h-3.5 text-slate-400" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
      </button>

      {isOpen && (
        <div className="p-3 space-y-1.5 text-[11px] text-slate-300">
          <div className="flex items-center gap-2"><span className="text-red-500 font-bold">🔴</span> Crime Scene</div>
          <div className="flex items-center gap-2"><span className="text-emerald-500 font-bold">🟢</span> Cell Tower</div>
          <div className="flex items-center gap-2"><span className="text-cyan-400 font-bold">🔵</span> Device Location</div>
          <div className="flex items-center gap-2"><span className="text-amber-500 font-bold">🟠</span> Bank Transaction</div>
          <div className="flex items-center gap-2"><span className="text-purple-400 font-bold">🟣</span> IP Activity</div>

          <div className="pt-2 border-t border-[#102A45]/60 space-y-1">
            <div className="flex items-center justify-between text-slate-400 text-[10px]">
              <span className="font-mono text-[#FF3B4E]">──────</span>
              <span>Confirmed Path</span>
            </div>
            <div className="flex items-center justify-between text-slate-400 text-[10px]">
              <span className="font-mono text-[#00D9FF]">- - - - -</span>
              <span>Possible Path</span>
            </div>
            <div className="flex items-center justify-between text-slate-400 text-[10px]">
              <span className="font-mono text-[#19C37D]">········</span>
              <span>Inferred Path</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
