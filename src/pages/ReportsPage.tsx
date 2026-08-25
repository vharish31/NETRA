import React from 'react';
import { useInvestigationStore } from '../store/useInvestigationStore';
import { CURRENT_CASE, MOCK_LEADS } from '../data/syntheticDataset';
import {
  FileCheck,
  Printer,
  ShieldCheck,
  Award,
  TrendingUp,
  Lock,
  FileText,
  Building,
} from 'lucide-react';

export const ReportsPage: React.FC = () => {
  const { addAuditLog } = useInvestigationStore();

  const handlePrint = () => {
    addAuditLog('REPORT_GENERATED', 'CASE-2026-047-FORMAL-REPORT', 'Exported formal evidence report to PDF');
    window.print();
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto font-mono text-xs select-none pb-10 animate-fade-in-up">
      {/* =========================================================
         HERO COMMAND BAR HEADER (HIDDEN ON PRINT)
         ========================================================= */}
      <div className="bg-gradient-to-r from-[#0A1424] via-[#0D1B2E] to-[#050B14] border border-[#20C8F4]/30 rounded-2xl p-6 shadow-2xl relative overflow-hidden print:hidden">
        {/* Glowing Background Radial Atmosphere */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#20C8F4]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-[#2388FF]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row justify-between md:items-center gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#20C8F4]/20 via-[#0A1424] to-[#2388FF]/20 border border-[#20C8F4] flex items-center justify-center text-[#20C8F4] shadow-lg shadow-[#20C8F4]/20">
                <FileCheck className="w-5 h-5 drop-shadow-[0_0_8px_rgba(32,200,244,0.7)]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-extrabold text-slate-100 tracking-wider uppercase font-mono">
                    FORMAL EVIDENCE REPORT GENERATOR
                  </h1>
                  <span className="bg-[#19D3C5]/15 border border-[#19D3C5]/40 text-[#19D3C5] text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                    SEC 65B READY
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-sans mt-0.5 max-w-2xl">
                  Court-admissible digital forensics report complying with Indian Evidence Act Section 65B standards & ISO/IEC 27037 chain of custody certification.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0 flex-wrap">
            <button
              onClick={() => {
                addAuditLog('REPORT_GENERATED', 'CASE-2026-047-JSON-DATA', 'Downloaded case dossier JSON dataset');
                const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(CURRENT_CASE, null, 2));
                const downloadAnchor = document.createElement('a');
                downloadAnchor.setAttribute("href", dataStr);
                downloadAnchor.setAttribute("download", `NETRA-Report-${CURRENT_CASE.id}.json`);
                document.body.appendChild(downloadAnchor);
                downloadAnchor.click();
                downloadAnchor.remove();
              }}
              className="px-4 py-3 bg-[#050B14] hover:bg-[#101A2B] border border-[#20C8F4]/40 hover:border-[#20C8F4] text-[#20C8F4] font-bold text-xs uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer font-mono"
            >
              <FileText className="w-4 h-4" /> Download JSON Data
            </button>
            <button
              onClick={handlePrint}
              className="px-5 py-3 bg-gradient-to-r from-[#20C8F4] via-[#2388FF] to-[#7867F5] hover:from-[#20C8F4]/90 hover:to-[#7867F5]/90 text-[#050B14] font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all shadow-xl shadow-[#20C8F4]/25 hover:shadow-[#20C8F4]/40 flex items-center justify-center gap-2 cursor-pointer shrink-0 font-mono"
            >
              <Printer className="w-4 h-4" /> Export Court-Ready PDF
            </button>
          </div>
        </div>
      </div>

      {/* =========================================================
         PRINTABLE FORMAL REPORT DOCUMENT SURFACE
         ========================================================= */}
      <div className="bg-[#0A1424]/95 border border-[#162032] p-8 sm:p-10 rounded-2xl space-y-8 print:bg-white print:text-black print:p-0 print:border-none shadow-2xl">
        {/* Institutional Header */}
        <div className="border-b-2 border-[#162032] print:border-slate-300 pb-6 flex justify-between items-start gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 text-lg font-extrabold text-slate-100 uppercase tracking-wider font-mono print:text-black">
              <Building className="w-6 h-6 text-[#20C8F4] print:text-black" />
              OFFICE OF THE CYBER CRIME INVESTIGATION CELL
            </div>
            <div className="text-xs text-slate-400 font-sans print:text-slate-600">
              CHANDIGARH POLICE • DIGITAL FORENSICS & THREAT ANALYTICS DIVISION
            </div>
            <div className="text-xs font-mono text-[#20C8F4] font-bold pt-1 print:text-slate-800">
              SYSTEM: N.E.T.R.A. EVIDENCE ANALYSIS ENGINE v4.8
            </div>
          </div>

          <div className="text-right space-y-1 font-mono text-[11px] shrink-0">
            <div className="bg-[#050B14] print:bg-slate-100 px-3 py-1.5 rounded-xl border border-[#162032] print:border-slate-300 text-[#20C8F4] print:text-black font-bold">
              REF: N.E.T.R.A.-2026-047-EVID
            </div>
            <div className="text-slate-400 print:text-slate-600">DATE: 2026-08-20 14:15:22 IST</div>
            <div className="text-[#19D3C5] print:text-emerald-700 font-bold flex items-center justify-end gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> HASH SEAL VERIFIED
            </div>
          </div>
        </div>

        {/* Report Sections */}
        <div className="space-y-6 font-sans text-slate-300 print:text-slate-800 text-xs">
          {/* Section 01: Executive Summary */}
          <div className="space-y-2">
            <h3 className="font-mono font-bold text-sm text-[#20C8F4] print:text-black uppercase border-b border-[#162032] print:border-slate-300 pb-1.5 flex items-center gap-2">
              01 EXECUTIVE SUMMARY
            </h3>
            <p className="leading-relaxed">
              This report presents evidence-based investigative leads derived from normalized data ingestion of CDR, IPDR, Banking FIU records, and open-source intelligence. Analytical correlation identified <strong className="text-slate-100 print:text-black font-mono">Unknown Node 17</strong> as a critical bridge entity facilitating rapid pass-through financial transactions and encrypted cyber exfiltration across Chandigarh, Mohali, and Panchkula.
            </p>
          </div>

          {/* Section 02: Case Overview */}
          <div className="space-y-2">
            <h3 className="font-mono font-bold text-sm text-[#20C8F4] print:text-black uppercase border-b border-[#162032] print:border-slate-300 pb-1.5">
              02 CASE OVERVIEW & METADATA
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs bg-[#050B14] print:bg-slate-50 p-4 rounded-xl border border-[#162032] print:border-slate-200">
              <div>Case ID: <strong className="text-slate-100 print:text-black">{CURRENT_CASE.id}</strong></div>
              <div>Title: <strong className="text-slate-100 print:text-black">{CURRENT_CASE.title}</strong></div>
              <div>Investigator: <strong className="text-slate-100 print:text-black">{CURRENT_CASE.investigator}</strong></div>
              <div>Threat Score: <strong className="text-[#FF3B4E]">87% CRITICAL</strong></div>
            </div>
          </div>

          {/* Section 03: Priority Investigation Leads */}
          <div className="space-y-2">
            <h3 className="font-mono font-bold text-sm text-[#20C8F4] print:text-black uppercase border-b border-[#162032] print:border-slate-300 pb-1.5">
              03 PRIORITY INVESTIGATION LEADS
            </h3>
            <div className="space-y-3 font-mono text-xs">
              {MOCK_LEADS.map((lead) => (
                <div key={lead.id} className="bg-[#050B14] print:bg-slate-50 p-3.5 rounded-xl border border-[#162032] print:border-slate-200 space-y-1">
                  <div className="flex justify-between font-bold text-slate-100 print:text-black">
                    <span>[{lead.id}] {lead.title}</span>
                    <span className="text-[#FF3B4E]">{lead.priority} ({lead.confidence}%)</span>
                  </div>
                  <div className="text-[11px] text-slate-400 print:text-slate-600 font-sans">
                    {lead.whyPrioritized.join(' • ')}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 04: Cross-Domain Correlations */}
          <div className="space-y-2">
            <h3 className="font-mono font-bold text-sm text-[#20C8F4] print:text-black uppercase border-b border-[#162032] print:border-slate-300 pb-1.5">
              04 CROSS-DOMAIN CORRELATION FINDINGS
            </h3>
            <p className="leading-relaxed">
              Temporal and spatial correlation engine established a 92% confidence link between CDR call burst at 14:02:18 and ₹48,500 financial wire transfer at 14:21:42.
            </p>
          </div>

          {/* Section 13: Evidence Integrity & Signatures */}
          <div className="space-y-3 pt-4 border-t border-[#162032] print:border-slate-300 font-mono text-xs">
            <h3 className="font-bold text-sm text-[#19D3C5] print:text-emerald-800 uppercase flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" /> 13 EVIDENCE INTEGRITY & 65B CERTIFICATION BLOCK
            </h3>
            <div className="bg-[#050B14] print:bg-slate-50 p-4 rounded-xl border border-[#162032] print:border-slate-200 space-y-2">
              <div>SHA-256 MASTER REPORT DIGEST:</div>
              <div className="text-[10px] text-[#20C8F4] print:text-black break-all bg-[#0A1424] print:bg-slate-100 p-3 rounded-lg border border-[#162032] print:border-slate-300 font-bold select-all">
                a9f810e284bc7190204918239012389012839012839012839012839012839012
              </div>
              <div className="flex justify-between pt-2 text-[11px]">
                <span>Certified By: <strong className="text-slate-200 print:text-black">INVESTIGATOR-07</strong></span>
                <span>Stamp: <strong className="text-[#19D3C5] print:text-emerald-700">CRYPTOGRAPHICALLY SEALED</strong></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
