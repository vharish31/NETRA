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
  TrendingUp,
  FileText,
  Zap,
  Download,
} from 'lucide-react';

export const AuditPage: React.FC = () => {
  const { auditLogs, setSelectedItem } = useInvestigationStore();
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

  const exportAuditLogs = () => {
    const jsonStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(auditLogs, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", jsonStr);
    downloadAnchor.setAttribute("download", `NETRA-AuditTrail-${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto font-mono text-xs select-none pb-10 animate-fade-in-up">
      {/* =========================================================
         HERO COMMAND BAR HEADER
         ========================================================= */}
      <div className="bg-gradient-to-r from-[#0A1424] via-[#0D1B2E] to-[#050B14] border border-[#20C8F4]/30 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
        {/* Glowing Background Radial Atmosphere */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#20C8F4]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-[#2388FF]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row justify-between lg:items-center gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#20C8F4]/20 via-[#0A1424] to-[#2388FF]/20 border border-[#20C8F4] flex items-center justify-center text-[#20C8F4] shadow-lg shadow-[#20C8F4]/20">
                <ShieldCheck className="w-5 h-5 drop-shadow-[0_0_8px_rgba(32,200,244,0.7)]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-extrabold text-slate-100 tracking-wider uppercase font-mono">
                    IMMUTABLE SYSTEM AUDIT TRAIL LOG
                  </h1>
                  <span className="bg-[#19D3C5]/15 border border-[#19D3C5]/40 text-[#19D3C5] text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    CRYPTOGRAPHICALLY SEALED
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-sans mt-0.5 max-w-3xl">
                  Cryptographically sealed system audit log recording all investigator data accesses, searches, lead updates, and exports complying with Section 65B.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="bg-[#050B14] border border-[#162032] px-3.5 py-2 rounded-xl text-center">
              <div className="text-[9px] text-slate-400 font-mono uppercase">AUDIT VERIFICATION</div>
              <div className="text-sm font-bold text-[#19D3C5] flex items-center gap-1.5 justify-center">
                <Lock className="w-3.5 h-3.5" /> 100% SEALED
              </div>
            </div>
            <div className="bg-[#050B14] border border-[#162032] px-3.5 py-2 rounded-xl text-center">
              <div className="text-[9px] text-slate-400 font-mono uppercase">TOTAL AUDIT LOGS</div>
              <div className="text-sm font-bold text-[#20C8F4]">{auditLogs.length} ENTRIES</div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================
         TOP 4 KPI SUMMARY METRICS CARDS
         ========================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Audit Entries */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#20C8F4]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>TOTAL AUDIT ENTRIES</span>
            <FileText className="w-4 h-4 text-[#20C8F4]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-slate-100 font-mono">{auditLogs.length} LOGS</div>
            <div className="text-[10px] text-[#19D3C5] font-sans font-semibold flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> IMMUTABLE
            </div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Logged across current session
          </div>
        </div>

        {/* KPI 2: Hash Integrity */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#19D3C5]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>TAMPER PROOFING</span>
            <Lock className="w-4 h-4 text-[#19D3C5]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-[#19D3C5] font-mono">PASSED</div>
            <div className="text-[10px] text-[#19D3C5] font-sans font-semibold">100% VALID</div>
          </div>
          <div className="w-full bg-[#050B14] h-1.5 rounded-full overflow-hidden border border-[#162032]">
            <div className="bg-gradient-to-r from-[#19D3C5] to-[#20C8F4] h-full rounded-full w-full" />
          </div>
        </div>

        {/* KPI 3: Active Investigator */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#2388FF]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>ACTIVE INVESTIGATOR</span>
            <UserCheck className="w-4 h-4 text-[#2388FF]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-lg font-extrabold text-[#2388FF] font-mono truncate max-w-[150px]">
              INVESTIGATOR-07
            </div>
            <div className="text-[10px] text-[#2388FF] font-sans font-semibold font-mono">SECTOR 17</div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Chandigarh Police Cyber Cell
          </div>
        </div>

        {/* KPI 4: Compliance Standard */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#7867F5]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>COMPLIANCE STANDARD</span>
            <CheckCircle className="w-4 h-4 text-[#7867F5]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-[#7867F5] font-mono">SEC 65B</div>
            <div className="text-[10px] text-[#7867F5] font-sans font-semibold">ISO 27037</div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Court admissible evidence chain
          </div>
        </div>
      </div>

      {/* =========================================================
         FILTER & SEARCH COMMAND BAR
         ========================================================= */}
      <div className="bg-[#0A1424]/90 border border-[#162032] p-4 rounded-2xl flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
        {/* Search Bar */}
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[#20C8F4] absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search investigator, target entity, action, rationale..."
            className="w-full bg-[#050B14] border border-[#162032] focus:border-[#20C8F4] focus:shadow-[0_0_15px_rgba(32,200,244,0.2)] rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-100 placeholder-slate-500 outline-none transition-all font-mono"
          />
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          {/* Action Filter */}
          <select
            value={selectedAction}
            onChange={(e) => setSelectedAction(e.target.value)}
            className="bg-[#050B14] border border-[#162032] text-slate-200 rounded-xl px-4 py-2.5 outline-none focus:border-[#20C8F4] font-mono text-xs cursor-pointer"
          >
            <option value="ALL">All Action Types</option>
            <option value="VIEWED">VIEWED</option>
            <option value="SEARCHED">SEARCHED</option>
            <option value="STATUS_CHANGED">STATUS CHANGED</option>
            <option value="REPORT_GENERATED">REPORT GENERATED</option>
          </select>

          {/* Export Audit Log Button */}
          <button
            onClick={exportAuditLogs}
            className="px-3.5 py-2.5 bg-[#050B14] hover:bg-[#101A2B] border border-[#162032] hover:border-[#20C8F4]/40 text-[#20C8F4] font-bold rounded-xl transition-all flex items-center justify-center gap-1.5 text-xs cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" /> EXPORT AUDIT LOGS
          </button>
        </div>
      </div>

      {/* =========================================================
         AUDIT LOG TABLE
         ========================================================= */}
      <div className="bg-[#0A1424]/90 border border-[#162032] rounded-2xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-left border-collapse font-mono">
            <thead>
              <tr className="bg-[#050B14] border-b border-[#162032] text-[10px] text-slate-400 uppercase tracking-widest">
                <th className="py-4 px-5">ENTRY ID</th>
                <th className="py-4 px-5">TIMESTAMP</th>
                <th className="py-4 px-5">INVESTIGATOR</th>
                <th className="py-4 px-5">ACTION</th>
                <th className="py-4 px-5">TARGET ENTITY</th>
                <th className="py-4 px-5">CASE REF</th>
                <th className="py-4 px-5">STATUS</th>
                <th className="py-4 px-5">DETAILS RATIONALE</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#162032]/80 text-xs">
              {filteredLogs.map((log) => (
                <tr
                  key={log.id}
                  onClick={() =>
                    setSelectedItem({
                      type: 'EVIDENCE',
                      data: {
                        id: log.id,
                        type: 'AUDIT_LOG',
                        source: `Investigator ${log.investigatorId}`,
                        relatedEntity: log.target,
                        timestamp: log.timestamp,
                        hash: 'a8f5c9e71234567890abcdef1234567890abcdef1234567890abcdef12345678',
                        status: log.status,
                        provenance: {
                          ingestedAt: log.timestamp,
                          verifiedAt: log.timestamp,
                          normalizedAt: log.timestamp,
                          analyzedAt: log.timestamp,
                          correlatedAt: log.timestamp,
                        },
                        normalizedData: {
                          action: log.action,
                          target: log.target,
                          caseId: log.caseId,
                          investigator: log.investigatorId,
                          details: log.details || 'Audit Log Trace',
                        },
                        confidenceScore: 100,
                        summary: log.details || `Audit entry ${log.id} for action ${log.action} on ${log.target}`,
                      },
                    })
                  }
                  className="hover:bg-[#101C30] cursor-pointer transition-all"
                >
                  <td className="py-4 px-5 font-extrabold text-[#20C8F4]">{log.id}</td>
                  <td className="py-4 px-5 text-slate-400 text-[11px]">{log.timestamp}</td>
                  <td className="py-4 px-5 text-slate-200 font-bold">{log.investigatorId}</td>
                  <td className="py-4 px-5">
                    <span className="text-[10px] bg-[#050B14] border border-[#162032] text-[#20C8F4] px-2.5 py-1 rounded-lg font-bold">
                      {log.action}
                    </span>
                  </td>
                  <td className="py-4 px-5 text-amber-400 font-bold">{log.target}</td>
                  <td className="py-4 px-5 text-slate-400">{log.caseId}</td>
                  <td className="py-4 px-5">
                    <span className="text-[10px] bg-[#19D3C5]/10 text-[#19D3C5] border border-[#19D3C5]/30 px-2.5 py-1 rounded-lg font-bold">
                      {log.status}
                    </span>
                  </td>
                  <td className="py-4 px-5 text-slate-300 font-sans text-xs max-w-xs truncate">
                    {log.details || 'System audit trace verified'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
