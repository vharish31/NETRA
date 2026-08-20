import React from 'react';
import { useInvestigationStore } from '../store/useInvestigationStore';
import { CURRENT_CASE, MOCK_LEADS } from '../data/syntheticDataset';
import {
  FileCheck,
  Printer,
  ShieldCheck,
} from 'lucide-react';

export const ReportsPage: React.FC = () => {
  const { addAuditLog } = useInvestigationStore();

  const handlePrint = () => {
    addAuditLog('REPORT_GENERATED', 'CASE-2026-047-FORMAL-REPORT', 'Exported formal evidence report to PDF');
    window.print();
  };

  return (
    <div className="space-y-4 max-w-5xl mx-auto font-mono text-xs select-none">
      {/* Action Header */}
      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-lg flex justify-between items-center print:hidden">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 font-bold uppercase tracking-wider">
            <FileCheck className="w-4 h-4" /> FORMAL INVESTIGATION EVIDENCE REPORT GENERATOR
          </div>
          <p className="text-slate-400 font-sans text-xs mt-0.5">
            Court-admissible digital forensics report complying with Indian Evidence Act 65B standards & ISO/IEC 27037.
          </p>
        </div>

        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-4 py-2 bg-cyan-950 hover:bg-cyan-900 border border-cyan-500 text-cyan-300 font-bold rounded shadow-lg shadow-cyan-950 transition-all"
        >
          <Printer className="w-4 h-4" /> Export Court-Ready PDF
        </button>
      </div>

      {/* Printable Report Document Surface */}
      <div className="bg-slate-900 border border-slate-800 p-8 rounded-lg space-y-8 print:bg-white print:text-black print:p-0 print:border-none shadow-2xl">
        {/* Institutional Header */}
        <div className="border-b-2 border-slate-700 pb-6 flex justify-between items-start">
          <div className="space-y-1">
            <div className="text-lg font-bold text-slate-100 uppercase tracking-wider font-mono">
              OFFICE OF THE CYBER CRIME INVESTIGATION CELL
            </div>
            <div className="text-xs text-slate-400 font-sans">
              GOVERNMENT OF INDIA • DIGITAL FORENSICS & THREAT ANALYTICS DIVISION
            </div>
            <div className="text-xs font-mono text-cyan-400 font-semibold pt-1">
              SYSTEM: N.E.T.R.A. EVIDENCE ANALYSIS ENGINE v4.8
            </div>
          </div>

          <div className="text-right space-y-1 font-mono text-[11px]">
            <div className="bg-slate-950 px-3 py-1 rounded border border-slate-800 text-cyan-400 font-bold">
              REPORT REF: N.E.T.R.A.-2026-047-EVID
            </div>
            <div className="text-slate-400">DATE: 2026-08-20 14:15:22 IST</div>
            <div className="text-emerald-400 font-bold flex items-center justify-end gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> HASH SEAL VERIFIED
            </div>
          </div>
        </div>

        {/* 14 Report Sections Preview */}
        <div className="space-y-6 font-sans text-slate-300 text-xs">
          {/* Section 01: Executive Summary */}
          <div className="space-y-2">
            <h3 className="font-mono font-bold text-sm text-cyan-400 uppercase border-b border-slate-800 pb-1">
              01 EXECUTIVE SUMMARY
            </h3>
            <p className="leading-relaxed">
              This report presents evidence-based investigative leads derived from normalized data ingestion of CDR, IPDR, Banking FIU records, and open-source intelligence. Analytical correlation identified <strong className="text-slate-100">Unknown Node 17</strong> as a critical bridge entity facilitating rapid pass-through financial transactions and encrypted cyber exfiltration.
            </p>
          </div>

          {/* Section 02: Case Overview */}
          <div className="space-y-2">
            <h3 className="font-mono font-bold text-sm text-cyan-400 uppercase border-b border-slate-800 pb-1">
              02 CASE OVERVIEW & METADATA
            </h3>
            <div className="grid grid-cols-2 gap-2 font-mono text-xs bg-slate-950 p-3 rounded border border-slate-800">
              <div>Case ID: <strong className="text-slate-100">{CURRENT_CASE.id}</strong></div>
              <div>Title: <strong className="text-slate-100">{CURRENT_CASE.title}</strong></div>
              <div>Investigator: <strong className="text-slate-100">{CURRENT_CASE.investigator}</strong></div>
              <div>Threat Score: <strong className="text-red-400">87% CRITICAL</strong></div>
            </div>
          </div>

          {/* Section 03: Priority Investigation Leads */}
          <div className="space-y-2">
            <h3 className="font-mono font-bold text-sm text-cyan-400 uppercase border-b border-slate-800 pb-1">
              03 PRIORITY INVESTIGATION LEADS
            </h3>
            <ul className="space-y-2 font-mono text-xs">
              {MOCK_LEADS.map((lead) => (
                <li key={lead.id} className="bg-slate-950 p-2.5 rounded border border-slate-800">
                  <div className="flex justify-between font-bold text-slate-100">
                    <span>[{lead.id}] {lead.title}</span>
                    <span className="text-red-400">{lead.priority} ({lead.confidence}%)</span>
                  </div>
                  <div className="text-[11px] text-slate-400 font-sans mt-1">
                    {lead.whyPrioritized.join(' • ')}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 04: Cross-Domain Correlations */}
          <div className="space-y-2">
            <h3 className="font-mono font-bold text-sm text-cyan-400 uppercase border-b border-slate-800 pb-1">
              04 CROSS-DOMAIN CORRELATION FINDINGS
            </h3>
            <p className="leading-relaxed">
              Temporal and spatial correlation engine established a 92% confidence link between CDR call burst at 14:02:18 and ₹48,500 financial wire transfer at 14:21:42.
            </p>
          </div>

          {/* Section 13: Evidence Integrity & Signatures */}
          <div className="space-y-2 pt-4 border-t border-slate-800 font-mono text-xs">
            <h3 className="font-bold text-sm text-emerald-400 uppercase">
              13 EVIDENCE INTEGRITY & 65B CERTIFICATION BLOCK
            </h3>
            <div className="bg-slate-950 p-4 rounded border border-slate-800 space-y-2">
              <div>SHA-256 MASTER REPORT DIGEST:</div>
              <div className="text-[10px] text-slate-400 break-all bg-slate-900 p-2 rounded">
                a9f810e284bc7190204918239012389012839012839012839012839012839012
              </div>
              <div className="flex justify-between pt-2 text-[11px]">
                <span>Certified By: <strong className="text-slate-200">INVESTIGATOR-07</strong></span>
                <span>Stamp: <strong className="text-emerald-400">CRYPTOGRAPHICALLY SEALED</strong></span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
