import React from 'react';

interface ConfidenceIndicatorProps {
  score: number; // 0 - 100
  label?: string;
  showBar?: boolean;
}

export const ConfidenceIndicator: React.FC<ConfidenceIndicatorProps> = ({
  score,
  label = 'CONFIDENCE',
  showBar = true,
}) => {
  const getColor = (s: number) => {
    if (s >= 90) return 'text-[#00D9FF] border-[#00D9FF]/30 bg-[#00D9FF]/10';
    if (s >= 75) return 'text-[#FFB020] border-[#FFB020]/30 bg-[#FFB020]/10';
    return 'text-slate-400 border-slate-700 bg-slate-900';
  };

  const getBarColor = (s: number) => {
    if (s >= 90) return 'bg-[#00D9FF]';
    if (s >= 75) return 'bg-[#FFB020]';
    return 'bg-slate-500';
  };

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="text-slate-400 uppercase tracking-wider">{label}</span>
        <span className={`font-bold px-1.5 py-0.5 rounded border ${getColor(score)}`}>
          {score}%
        </span>
      </div>
      {showBar && (
        <div className="w-full h-1.5 bg-[#060B14] rounded-full overflow-hidden border border-[#162032]">
          <div
            className={`h-full rounded-full transition-all duration-500 ${getBarColor(score)}`}
            style={{ width: `${score}%` }}
          />
        </div>
      )}
    </div>
  );
};
