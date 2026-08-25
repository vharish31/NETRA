import React, { useState } from 'react';
import { Calendar, ChevronUp, ChevronDown, RotateCcw } from 'lucide-react';

interface TacticalTimeFilterPanelProps {
  onApplyFilter: (fromDate: string, toDate: string, range: string) => void;
  onResetFilter: () => void;
}

export const TacticalTimeFilterPanel: React.FC<TacticalTimeFilterPanelProps> = ({
  onApplyFilter,
  onResetFilter,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(true);
  const [rangeType, setRangeType] = useState<string>('Custom Range');
  const [fromDate, setFromDate] = useState<string>('2026-08-20T00:00');
  const [toDate, setToDate] = useState<string>('2026-08-20T23:59');

  const handleApply = () => {
    onApplyFilter(fromDate, toDate, rangeType);
  };

  const handleReset = () => {
    setRangeType('Custom Range');
    setFromDate('2026-08-20T00:00');
    setToDate('2026-08-20T23:59');
    onResetFilter();
  };

  return (
    <div className="bg-[#040914]/90 backdrop-blur border border-[#102A45] rounded-xl overflow-hidden shadow-2xl font-mono text-xs select-none">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-3.5 py-2.5 flex items-center justify-between font-bold text-slate-200 text-xs border-b border-[#102A45]/60 cursor-pointer"
      >
        <span className="flex items-center gap-2 uppercase tracking-wider text-[11px]">
          <Calendar className="w-3.5 h-3.5 text-[#00D9FF]" /> FILTER BY TIME
        </span>
        {isOpen ? <ChevronUp className="w-3.5 h-3.5 text-slate-400" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
      </button>

      {isOpen && (
        <div className="p-3 space-y-2.5 text-[11px]">
          <div className="space-y-1">
            <select
              value={rangeType}
              onChange={(e) => setRangeType(e.target.value)}
              className="w-full bg-[#071120] border border-[#102A45] rounded-lg px-2.5 py-1.5 text-xs text-slate-200 outline-none font-mono cursor-pointer"
            >
              <option value="Custom Range">Custom Range</option>
              <option value="Last 24 Hours">Last 24 Hours</option>
              <option value="Last 7 Days">Last 7 Days</option>
              <option value="Entire Investigation">Entire Investigation</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-[9px] text-slate-400 uppercase font-bold">From</label>
            <input
              type="datetime-local"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="w-full bg-[#071120] border border-[#102A45] rounded-lg px-2.5 py-1 text-xs text-slate-200 outline-none font-mono"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[9px] text-slate-400 uppercase font-bold">To</label>
            <input
              type="datetime-local"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="w-full bg-[#071120] border border-[#102A45] rounded-lg px-2.5 py-1 text-xs text-slate-200 outline-none font-mono"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-1">
            <button
              type="button"
              onClick={handleApply}
              className="w-full py-1.5 bg-[#0A1D2D] hover:bg-[#00D9FF]/20 border border-[#00D9FF]/40 text-[#00D9FF] font-bold text-xs uppercase tracking-wider rounded-lg transition-all cursor-pointer"
            >
              APPLY FILTER
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="w-full py-1.5 bg-[#030712] hover:bg-[#102A45] border border-[#102A45] text-slate-300 font-bold text-xs uppercase tracking-wider rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3 h-3 text-slate-400" /> RESET
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
