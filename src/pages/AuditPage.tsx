import React, { useState } from 'react';
import { useInvestigationStore } from '../store/useInvestigationStore';
import { AuditLogEntry } from '../types/investigation';
import { StatusBadge } from '../components/common/StatusBadge';
import {
  ShieldCheck,
  Search,
  Filter,
  Lock,
  Clock,
  UserCheck,
  CheckCircle,
} from 'lucide-react';

export const AuditPage: React.FC = () => {
  const { auditLogs } = useInvestigationStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAction, setSelectedAction] = useState<string>('ALL');

  const filteredLogs = auditLogs.filter((log) => {
    const matchesAction = selectedAction === 'ALL' || log.action === selectedAction;
    const matchesSearch =
      log.target.toLowerCase().includes(searchQuery.toLowerCase()) ||
      log.investigatorId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (log.details && log.details.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesAction && matchesSearch;
  });

  return (
    <div className="space-y-4 max-w-7xl mx-auto font-mono text-xs select-none">
      {/* Header */}
      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-lg flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" /> IMMUTABLE SYSTEM AUDIT TRAIL LOG
          </div>
          <p className="text-slate-400 font-sans text-xs mt-0.5">
            Cryptographically sealed system audit log recording all investigator data accesses, searches, lead updates, and exports.
          </p>
        </div>

        {/* Filters & Search */}
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search investigator, target, action..."
              className="bg-slate-950 border border-slate-700 focus:border-cyan-500 rounded pl-8 pr-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 outline-none w-60"
            />
          </div>

          <select
            value={selectedAction}
            onChange={(e) => setSelectedAction(e.target.value)}
            className="bg-slate-950 border border-slate-700 text-slate-200 rounded px-2.5 py-1.5 outline-none focus:border-cyan-500"
          >
            <option value="ALL">All Action Types</option>
            <option value="VIEWED">VIEWED</option>
            <option value="SEARCHED">SEARCHED</option>
            <option value="STATUS_CHANGED">STATUS CHANGED</option>
            <option value="REPORT_GENERATED">REPORT GENERATED</option>
          </select>
        </div>
      </div>

      {/* Audit Log Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-lg overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-950 border-b border-slate-800 text-[10px] text-slate-400 uppercase tracking-widest">
              <th className="py-3 px-4">Audit Entry ID</th>
              <th className="py-3 px-4">Timestamp</th>
              <th className="py-3 px-4">Investigator</th>
              <th className="py-3 px-4">Action</th>
              <th className="py-3 px-4">Target Entity / Item</th>
              <th className="py-3 px-4">Case Ref</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4">Details Rationale</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-xs">
            {filteredLogs.map((log) => (
              <tr key={log.id} className="hover:bg-slate-800/80 transition-all font-mono">
                <td className="py-3 px-4 font-bold text-cyan-400">{log.id}</td>
                <td className="py-3 px-4 text-slate-400">{log.timestamp}</td>
                <td className="py-3 px-4 text-slate-200 font-semibold">{log.investigatorId}</td>
                <td className="py-3 px-4">
                  <span className="text-[10px] bg-slate-950 border border-slate-700 text-cyan-300 px-2 py-0.5 rounded font-bold">
                    {log.action}
                  </span>
                </td>
                <td className="py-3 px-4 text-amber-300 font-bold">{log.target}</td>
                <td className="py-3 px-4 text-slate-400">{log.caseId}</td>
                <td className="py-3 px-4">
                  <span className="text-[10px] bg-emerald-950 text-emerald-400 border border-emerald-800 px-2 py-0.5 rounded font-bold">
                    {log.status}
                  </span>
                </td>
                <td className="py-3 px-4 text-slate-300 font-sans text-xs max-w-xs truncate">
                  {log.details || 'System audit trace verified'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
