import React from 'react';
import { TopCommandBar } from './TopCommandBar';
import { InvestigationSidebar } from './InvestigationSidebar';
import { ContextAnalysisPanel } from './ContextAnalysisPanel';
import { useInvestigationStore } from '../../store/useInvestigationStore';

// Page Imports
import { LoginPage } from '../../pages/LoginPage';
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
  const { activeTab, isAuthenticated } = useInvestigationStore();

  // Protect Application: If not authenticated, render Law Enforcement Access Portal
  if (!isAuthenticated) {
    return <LoginPage />;
  }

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
    <div className="h-screen max-h-screen bg-[#030712] text-slate-100 flex flex-col overflow-hidden font-sans select-none">
      {/* Top Command Bar */}
      <TopCommandBar />

      {/* Main Container */}
      <div className="flex flex-1 min-h-0 overflow-hidden">
        {/* Left Vertical Sidebar */}
        <InvestigationSidebar />

        {/* Center Main Workstation View with Cyber Map Background */}
        <main className="flex-1 min-h-0 overflow-y-auto cyber-map-bg p-4 relative">
          <div key={activeTab} className="animate-fade-in-up">
            {renderMainTab()}
          </div>
        </main>

        {/* Right Dynamic Context Inspector */}
        <ContextAnalysisPanel />
      </div>

      {/* Institutional Legal Disclaimer Footer matching reference image */}
      <footer className="bg-[#070E1B] border-t border-[#102A45] px-4 py-1.5 flex items-center justify-between text-[11px] font-mono text-slate-400 z-30 select-none">
        <div className="flex items-center gap-2 truncate">
          <span className="w-2 h-2 rounded-full bg-[#00D9FF] animate-pulse" />
          <span className="text-slate-300 font-semibold">LEGAL MANDATE:</span>
          <span className="text-slate-400 truncate">
            "N.E.T.R.A. provides evidence-based intelligence leads. Findings require authorized law-enforcement verification."
          </span>
        </div>
        <div className="hidden lg:flex items-center gap-4 text-slate-400 shrink-0">
          <span>CASE: CP-2026-0142</span>
          <span>LATENCY: 8ms</span>
          <span>COMMAND CENTER: SECURE</span>
        </div>
      </footer>
    </div>
  );
};
