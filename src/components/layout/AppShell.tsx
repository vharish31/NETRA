import React from 'react';
import { TopCommandBar } from './TopCommandBar';
import { InvestigationSidebar } from './InvestigationSidebar';
import { ContextAnalysisPanel } from './ContextAnalysisPanel';
import { useInvestigationStore } from '../../store/useInvestigationStore';

// Page Imports
import { OverviewPage } from '../../pages/OverviewPage';
import { EvidencePage } from '../../pages/EvidencePage';
import { EntitiesPage } from '../../pages/EntitiesPage';
import { TimelinePage } from '../../pages/TimelinePage';
import { NetworkPage } from '../../pages/NetworkPage';
import { GeoPage } from '../../pages/GeoPage';
import { FinancialPage } from '../../pages/FinancialPage';
import { CommunicationPage } from '../../pages/CommunicationPage';
import { SocialPage } from '../../pages/SocialPage';
import { CorrelationsPage } from '../../pages/CorrelationsPage';
import { AnomaliesPage } from '../../pages/AnomaliesPage';
import { LeadsPage } from '../../pages/LeadsPage';
import { ReportsPage } from '../../pages/ReportsPage';
import { AuditPage } from '../../pages/AuditPage';
import { SettingsPage } from '../../pages/SettingsPage';
import { MovementIntelligencePage } from '../../pages/MovementIntelligencePage';

export const AppShell: React.FC = () => {
  const { activeTab } = useInvestigationStore();

  const renderMainTab = () => {
    switch (activeTab) {
      case 1:
        return <OverviewPage />;
      case 2:
        return <EvidencePage />;
      case 3:
        return <EntitiesPage />;
      case 4:
        return <TimelinePage />;
      case 5:
        return <NetworkPage />;
      case 6:
        return <GeoPage />;
      case 7:
        return <FinancialPage />;
      case 8:
        return <CommunicationPage />;
      case 9:
        return <SocialPage />;
      case 10:
        return <CorrelationsPage />;
      case 11:
        return <AnomaliesPage />;
      case 12:
        return <LeadsPage />;
      case 13:
        return <ReportsPage />;
      case 14:
        return <AuditPage />;
      case 15:
        return <SettingsPage />;
      case 16:
        return <MovementIntelligencePage />;
      default:
        return <OverviewPage />;
    }
  };

  return (
    <div className="min-h-screen bg-[#060B14] text-slate-100 flex flex-col overflow-hidden font-sans">
      {/* Top Command Bar */}
      <TopCommandBar />

      {/* Main Container */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Categorized Sidebar */}
        <InvestigationSidebar />

        {/* Center Main Workstation View */}
        <main className="flex-1 overflow-y-auto bg-[#060B14] grid-pattern p-4 relative">
          {renderMainTab()}
        </main>

        {/* Right Dynamic Context Analysis Panel */}
        <ContextAnalysisPanel />
      </div>

      {/* Mandatory Institutional Disclaimer Footer */}
      <footer className="bg-[#0A1220] border-t border-[#162032] px-4 py-1.5 flex items-center justify-between text-[11px] font-mono text-slate-400 z-30 select-none">
        <div className="flex items-center gap-2 truncate">
          <span className="w-2 h-2 rounded-full bg-[#00D9FF] animate-pulse" />
          <span className="text-slate-300 font-semibold">LEGAL & ETHICAL MANDATE:</span>
          <span className="text-slate-400 truncate">
            "N.E.T.R.A. provides evidence-based investigative leads. All findings require human verification and do not constitute a determination of guilt."
          </span>
        </div>
        <div className="hidden lg:flex items-center gap-4 text-slate-400 shrink-0">
          <span>CASE: CHD-POLICE-2026-0047</span>
          <span>LATENCY: 12ms</span>
          <span>COMMAND CENTER: SECURE</span>
        </div>
      </footer>
    </div>
  );
};
