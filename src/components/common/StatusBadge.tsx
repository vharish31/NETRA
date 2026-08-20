import React from 'react';

interface StatusBadgeProps {
  label: string;
  variant?: 'blue' | 'cyan' | 'violet' | 'amber' | 'red' | 'green' | 'gray';
  size?: 'sm' | 'md';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  label,
  variant = 'blue',
  size = 'sm',
}) => {
  const styles = {
    blue: 'bg-[#147DFF]/10 text-[#147DFF] border-[#147DFF]/30',
    cyan: 'bg-[#00D9FF]/10 text-[#00D9FF] border-[#00D9FF]/30',
    violet: 'bg-[#7C5CFF]/10 text-[#7C5CFF] border-[#7C5CFF]/30',
    amber: 'bg-[#FFB020]/10 text-[#FFB020] border-[#FFB020]/30',
    red: 'bg-[#FF3B4E]/10 text-[#FF3B4E] border-[#FF3B4E]/30',
    green: 'bg-[#19C37D]/10 text-[#19C37D] border-[#19C37D]/30',
    gray: 'bg-slate-800/60 text-slate-400 border-slate-700/60',
  };

  const pad = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center font-mono font-medium rounded border ${pad} ${styles[variant]}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current mr-1.5 animate-pulse" />
      {label}
    </span>
  );
};
