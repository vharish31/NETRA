import React, { useState } from 'react';
import { useInvestigationStore } from '../store/useInvestigationStore';
import type { EntityType } from '../types/investigation';
import {
  Building2,
  ShieldAlert,
  Fingerprint,
  Share2,
  Activity,
  GitCompare,
  Target,
  Maximize2,
  ArrowRight,
  PhoneCall,
  Landmark,
  Radio,
  MapPin,
  Footprints,
  FileText,
  Lock,
  Sparkles,
  Zap,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Car,
} from 'lucide-react';

export const OverviewPage: React.FC = () => {
  const { setSelectedItem, setActiveTab } = useInvestigationStore();

  const [selectedNodeId, setSelectedNodeId] = useState<string>('+91 869983647');
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  // Network graph nodes aligned with Network tab structure
  const nodes: Array<{
    id: string;
    label: string;
    sublabel: string;
    type: EntityType;
    icon: React.ElementType;
    color: string;
    bg: string;
    border: string;
    cx: number;
    cy: number;
    isHub?: boolean;
    riskScore?: number;
    relation?: string;
    isDashed?: boolean;
  }> = [
    {
      id: '+91 869983647',
      label: '+91 869983647',
      sublabel: 'MOBILE NUMBER',
      type: 'PHONE',
      icon: PhoneCall,
      color: '#00D9FF',
      bg: 'bg-[#00D9FF]/20',
      border: 'border-[#00D9FF]',
      cx: 300,
      cy: 190,
      isHub: true,
      riskScore: 87,
    },
    {
      id: 'HDFC-SEC-22',
      label: 'HDFC SEC-22',
      sublabel: 'BANK ACCOUNT',
      type: 'BANK_ACCOUNT',
      icon: Landmark,
      color: '#7C5CFF',
      bg: 'bg-[#7C5CFF]/20',
      border: 'border-[#7C5CFF]',
      cx: 200,
      cy: 80,
      relation: 'LINKED TO',
    },
    {
      id: 'AXIS-SEC-43',
      label: 'AXIS SEC-43',
      sublabel: 'MULE BANK',
      type: 'BANK_ACCOUNT',
      icon: Landmark,
      color: '#7C5CFF',
      bg: 'bg-[#7C5CFF]/20',
      border: 'border-[#7C5CFF]',
      cx: 420,
      cy: 80,
      relation: 'LINKED TO',
    },
    {
      id: 'HDFC-SEC-55',
      label: 'HDFC SEC-55',
      sublabel: 'BANK ACCOUNT',
      type: 'BANK_ACCOUNT',
      icon: Landmark,
      color: '#7C5CFF',
      bg: 'bg-[#7C5CFF]/20',
      border: 'border-[#7C5CFF]',
      cx: 160,
      cy: 280,
      relation: 'LINKED TO',
    },
    {
      id: 'ICICI-SEC-43',
      label: 'ICICI SEC-43',
      sublabel: 'BANK ACCOUNT',
      type: 'BANK_ACCOUNT',
      icon: Landmark,
      color: '#7C5CFF',
      bg: 'bg-[#7C5CFF]/20',
      border: 'border-[#7C5CFF]',
      cx: 480,
      cy: 310,
      relation: 'LINKED TO',
    },
    {
      id: 'CHD-2024-100556',
      label: 'CHD-2024-100556',
      sublabel: 'CASE FILE',
      type: 'CASE_FILE',
      icon: FileText,
      color: '#FFB020',
      bg: 'bg-[#FFB020]/20',
      border: 'border-[#FFB020]',
      cx: 210,
      cy: 170,
      relation: 'INVOLVED IN',
    },
    {
      id: 'CHD-2024-100558',
      label: 'CHD-2024-100558',
      sublabel: 'CASE FILE',
      type: 'CASE_FILE',
      icon: FileText,
      color: '#FFB020',
      bg: 'bg-[#FFB020]/20',
      border: 'border-[#FFB020]',
      cx: 250,
      cy: 290,
      relation: 'INVOLVED IN',
    },
    {
      id: 'CHD-2024-100697',
      label: 'CHD-2024-100697',
      sublabel: 'CASE FILE',
      type: 'CASE_FILE',
      icon: FileText,
      color: '#FFB020',
      bg: 'bg-[#FFB020]/20',
      border: 'border-[#FFB020]',
      cx: 430,
      cy: 170,
      relation: 'INVOLVED IN',
    },
    {
      id: 'CHD-2024-100996',
      label: 'CHD-2024-100996',
      sublabel: 'CASE FILE',
      type: 'CASE_FILE',
      icon: FileText,
      color: '#FFB020',
      bg: 'bg-[#FFB020]/20',
      border: 'border-[#FFB020]',
      cx: 400,
      cy: 260,
      relation: 'INVOLVED IN',
    },
    {
      id: 'CH04EF9057',
      label: 'CH04EF9057',
      sublabel: 'VEHICLE',
      type: 'VEHICLE',
      icon: Car,
      color: '#147DFF',
      bg: 'bg-[#147DFF]/20',
      border: 'border-[#147DFF]',
      cx: 90,
      cy: 220,
      relation: 'POSSIBLE LINK',
      isDashed: true,
    },
    {
      id: 'CHD-CELL-17',
      label: 'CHD-CELL-17-01',
      sublabel: 'CELL TOWER',
      type: 'LOCATION',
      icon: Radio,
      color: '#19C37D',
      bg: 'bg-[#19C37D]/20',
      border: 'border-[#19C37D]',
      cx: 510,
      cy: 220,
      relation: 'LINKED TO',
    },
  ];

  // KPI Metrics with spacious typography & badges
  const kpiMetrics = [
    { label: 'ENTITIES & SUSPECTS', count: '47', trend: '+4 New', icon: Fingerprint, color: 'text-[#00D9FF]', bg: 'bg-[#00D9FF]/10', border: 'border-[#00D9FF]/30' },
    { label: 'NETWORK LINKS', count: '132', trend: 'Topology Verified', icon: Share2, color: 'text-[#147DFF]', bg: 'bg-[#147DFF]/10', border: 'border-[#147DFF]/30' },
    { label: 'EVIDENCE LOGS', count: '1,248', trend: '100% Hash Matched', icon: Activity, color: 'text-[#7C5CFF]', bg: 'bg-[#7C5CFF]/10', border: 'border-[#7C5CFF]/30' },
    { label: 'CROSS-DOMAIN MATCHES', count: '18', trend: '92% Confidence', icon: GitCompare, color: 'text-[#19C37D]', bg: 'bg-[#19C37D]/10', border: 'border-[#19C37D]/30' },
    { label: 'PRIORITIZED LEADS', count: '07', trend: '3 Critical Risk', icon: Target, color: 'text-[#FF3B4E]', bg: 'bg-[#FF3B4E]/10', border: 'border-[#FF3B4E]/50', pulse: true },
  ];

  // Prioritized Leads
  const prioritizedLeads = [
    {
      id: 'E014',
      type: 'ENTITY',
      label: 'Unknown Node 17 (+91 869983647)',
      confidence: 89,
      confidenceColor: 'text-[#00D9FF]',
      barColor: 'bg-[#00D9FF]',
      summary: 'High probability of coordinating suspect role in Sector 17 scam.',
      targetTab: 5,
    },
    {
      id: 'E021',
      type: 'BANK',
      label: 'PNB Sector 17 (ACC-991028)',
      confidence: 87,
      confidenceColor: 'text-[#19C37D]',
      barColor: 'bg-[#19C37D]',
      summary: 'Anomalous ₹48,500 wire dispersal to BKC Escrow.',
      targetTab: 7,
    },
    {
      id: 'D091',
      type: 'DEVICE',
      label: 'CH01CD2707 ANPR Match',
      confidence: 78,
      confidenceColor: 'text-[#FFB020]',
      barColor: 'bg-[#FFB020]',
      summary: 'Zirakpur Toll Plaza camera capture matching suspect vehicle.',
      targetTab: 16,
    },
  ];

  // Unified Event Stream items
  const streamEvents = [
    {
      id: 'EV-01',
      time: '16:45:12',
      date: 'TODAY',
      type: 'CALL INTERCEPT',
      typeColor: 'text-[#00D9FF] bg-[#00D9FF]/10 border-[#00D9FF]/30',
      title: 'Target Node 17 → Arun Kumar (+91 98100 14402)',
      details: 'Cell Tower CHD-CELL-17-01 (182s call duration)',
    },
    {
      id: 'EV-02',
      time: '14:20:00',
      date: 'TODAY',
      type: 'IPDR EXFILTRATION',
      typeColor: 'text-[#7C5CFF] bg-[#7C5CFF]/10 border-[#7C5CFF]/30',
      title: 'TLS 1.3 Tunnel Session (198.51.100.17)',
      details: '46.6 MB encrypted payload transferred from Noida Gateway',
    },
    {
      id: 'EV-03',
      time: '12:40:05',
      date: 'TODAY',
      type: 'MULE BANK WIRE',
      typeColor: 'text-[#FFB020] bg-[#FFB020]/10 border-[#FFB020]/30',
      title: 'PNB Sector 17 → HDFC Escrow BKC',
      details: 'Immediate ₹32,000 pass-through dispersal',
    },
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto font-mono text-xs select-none pb-8">
      {/* Hero Command Header Banner */}
      <div className="bg-[#0A1220] border border-[#162032] p-6 rounded-xl space-y-3 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#147DFF]/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-4 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#147DFF]/10 border border-[#147DFF]/40 flex items-center justify-center text-[#147DFF] shrink-0 shadow-lg shadow-[#147DFF]/10">
              <Building2 className="w-6 h-6" />
            </div>

            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-[#F1F5F9] text-base tracking-wider uppercase">
                  CHANDIGARH POLICE CYBER CRIME CELL
                </span>
                <span className="bg-[#00D9FF]/10 text-[#00D9FF] border border-[#00D9FF]/30 text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                  NATIONAL COMMAND CENTER
                </span>
              </div>
              <p className="text-xs text-slate-400 font-sans mt-1">
                Active Investigation: <strong className="text-slate-200">Case # CHD-POLICE-2026-0047</strong> • Sector 17 Cyber Fraud Network
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 bg-[#060B14] px-3 py-1.5 rounded-lg border border-[#162032] text-[10px] text-slate-300">
              <Lock className="w-3.5 h-3.5 text-[#19C37D]" /> LEVEL-4 CLASSIFIED
            </div>
            <div className="flex items-center gap-1.5 bg-[#060B14] px-3 py-1.5 rounded-lg border border-[#162032] text-[10px] text-[#00D9FF]">
              <Zap className="w-3.5 h-3.5 text-[#00D9FF] animate-pulse" /> LIVE STREAM ACTIVE
            </div>
          </div>
        </div>
      </div>

      {/* Spacious 5 KPI Metrics Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {kpiMetrics.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <div
              key={idx}
              className={`bg-[#0A1220] border ${kpi.border} p-5 rounded-xl space-y-2 shadow-lg hover:border-[#00D9FF]/60 transition-all duration-300 group`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-slate-400 font-bold tracking-wider uppercase">
                  {kpi.label}
                </span>
                <div className={`p-2 rounded-lg ${kpi.bg} ${kpi.color}`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div className="flex items-baseline justify-between pt-1">
                <span className="text-3xl font-extrabold text-slate-100 group-hover:text-[#00D9FF] transition-colors">
                  {kpi.count}
                </span>
                <span className="text-[10px] text-slate-400 font-sans">{kpi.trend}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Main 2-Column Command Workspace Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Left Column (3/5 Width - Featured Topography & Event Stream) */}
        <div className="lg:col-span-3 space-y-6">
          {/* Featured Network Topology Radar Canvas */}
          <div className="bg-[#0A1220] border border-[#162032] p-5 rounded-xl space-y-4 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-[#162032]">
              <div>
                <span className="font-bold text-slate-100 text-sm tracking-wider flex items-center gap-2">
                  <Share2 className="w-4 h-4 text-[#00D9FF]" /> FEATURED NETWORK TOPOLOGY RADAR
                </span>
                <p className="text-[11px] text-slate-400 font-sans mt-0.5">
                  Real-time threat graph resolving Sector 17 suspect nodes, mule banks, and vehicle links.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveTab(5)}
                  className="flex items-center gap-1.5 bg-[#060B14] hover:bg-[#101A2B] border border-[#162032] px-3 py-1.5 rounded-lg text-[10px] text-[#00D9FF] font-bold uppercase transition-all shadow-md cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" /> EXPLORER ⤢
                </button>
              </div>
            </div>

            {/* Network Canvas matching Network Tab */}
            <div className="w-full h-[400px] bg-[#060B14] border border-[#162032] rounded-lg relative overflow-hidden grid-pattern shadow-inner flex items-center justify-center">
              {/* Zoom controls */}
              <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5 bg-[#060B14]/90 backdrop-blur p-1 rounded-lg border border-[#162032] shadow-xl">
                <button
                  onClick={() => setZoomLevel((z) => Math.min(z + 0.15, 1.5))}
                  className="p-1.5 text-slate-300 hover:text-[#00D9FF] hover:bg-[#101A2B] rounded transition-all"
                  title="Zoom In"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setZoomLevel((z) => Math.max(z - 0.15, 0.7))}
                  className="p-1.5 text-slate-300 hover:text-[#00D9FF] hover:bg-[#101A2B] rounded transition-all"
                  title="Zoom Out"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setZoomLevel(1)}
                  className="p-1.5 text-slate-300 hover:text-[#00D9FF] hover:bg-[#101A2B] rounded transition-all"
                  title="Reset Layout"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              {/* Mini-Map Radar Viewport */}
              <div className="absolute top-4 left-4 w-28 h-20 bg-[#0A1220]/90 border border-[#162032] rounded-lg pointer-events-none p-1 flex items-center justify-center opacity-80 z-10">
                <svg className="w-full h-full" viewBox="0 0 100 80">
                  <circle cx="50" cy="40" r="4" fill="#00D9FF" />
                  <circle cx="30" cy="20" r="2" fill="#7C5CFF" />
                  <circle cx="70" cy="20" r="2" fill="#7C5CFF" />
                  <circle cx="25" cy="50" r="2" fill="#FFB020" />
                  <circle cx="75" cy="50" r="2" fill="#FFB020" />
                  <line x1="50" y1="40" x2="30" y2="20" stroke="#00D9FF" strokeWidth="0.5" />
                  <line x1="50" y1="40" x2="70" y2="20" stroke="#00D9FF" strokeWidth="0.5" />
                  <line x1="50" y1="40" x2="25" y2="50" stroke="#00D9FF" strokeWidth="0.5" />
                  <line x1="50" y1="40" x2="75" y2="50" stroke="#00D9FF" strokeWidth="0.5" />
                </svg>
              </div>

              <svg
                className="w-full h-full transition-transform duration-300"
                style={{ transform: `scale(${zoomLevel})` }}
                viewBox="0 0 600 380"
              >
                {/* Directed Edges */}
                {nodes
                  .filter((n) => !n.isHub)
                  .map((n) => (
                    <g key={`edge-${n.id}`}>
                      <line
                        x1="300"
                        y1="190"
                        x2={n.cx}
                        y2={n.cy}
                        stroke={n.isDashed ? '#64748B' : '#00D9FF'}
                        strokeWidth={n.isDashed ? '1.5' : '2'}
                        strokeDasharray={n.isDashed ? '4 4' : undefined}
                        opacity="0.75"
                      />
                      {n.relation && (
                        <text
                          x={(300 + n.cx) / 2}
                          y={(190 + n.cy) / 2 - 4}
                          fill="#94A3B8"
                          fontSize="7"
                          textAnchor="middle"
                          fontWeight="bold"
                        >
                          {n.relation}
                        </text>
                      )}
                    </g>
                  ))}

                {/* Render Nodes */}
                {nodes.map((node) => {
                  const IconComp = node.icon;
                  const isSelected = selectedNodeId === node.id;

                  return (
                    <g
                      key={node.id}
                      transform={`translate(${node.cx}, ${node.cy})`}
                      onClick={() => {
                        setSelectedNodeId(node.id);
                        setSelectedItem({
                          type: 'ENTITY',
                          data: {
                            id: node.id,
                            name: node.label,
                            type: node.type,
                            role: node.isHub ? 'BRIDGE_ENTITY' : 'TARGET',
                            identifiers: { phone: node.label },
                            connectedEntitiesCount: 10,
                            connectedClustersCount: 3,
                            supportingEvidenceCount: 5,
                            correlationConfidence: 90,
                            riskScore: node.riskScore || 85,
                            summary: `Linked ${node.sublabel} involved in Sector 17 cyber fraud network.`,
                            whyPrioritized: ['High betweenness centrality in Chandigarh Tricity network.'],
                          },
                        });
                      }}
                      className="cursor-pointer group"
                    >
                      {/* Glowing Outer Rings for Target Node */}
                      {node.isHub && (
                        <circle r="32" fill="#00D9FF" fillOpacity="0.15" className="animate-ping" />
                      )}

                      {/* Node Shape Circle */}
                      <circle
                        r={node.isHub ? '22' : '16'}
                        fill="#0A1220"
                        stroke={node.color}
                        strokeWidth={isSelected ? '3' : '2'}
                        className="transition-all group-hover:scale-110"
                      />

                      {/* Node Icon */}
                      <foreignObject
                        x={node.isHub ? -12 : -9}
                        y={node.isHub ? -12 : -9}
                        width={node.isHub ? 24 : 18}
                        height={node.isHub ? 24 : 18}
                      >
                        <div className="w-full h-full flex items-center justify-center" style={{ color: node.color }}>
                          <IconComp className={node.isHub ? 'w-5 h-5' : 'w-4 h-4'} />
                        </div>
                      </foreignObject>

                      {/* Node Text Labels */}
                      <text
                        x="0"
                        y={node.isHub ? 36 : 28}
                        fill="#F1F5F9"
                        fontSize={node.isHub ? '10' : '8'}
                        textAnchor="middle"
                        fontWeight="bold"
                      >
                        {node.label}
                      </text>
                      <text
                        x="0"
                        y={node.isHub ? 46 : 36}
                        fill="#94A3B8"
                        fontSize="7"
                        textAnchor="middle"
                      >
                        {node.sublabel}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Bottom Domain Color Legend Bar matching Network Tab */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-[10px] text-slate-300 bg-[#060B14] p-3 rounded-lg border border-[#162032]">
              <div className="flex flex-wrap items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#00D9FF]" /> Mobile Number
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#7C5CFF]" /> Bank Account
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFB020]" /> Case File
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#147DFF]" /> Vehicle
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#19C37D]" /> Cell Tower
                </span>
                <span className="text-slate-400 font-mono">---- Possible Link</span>
              </div>

              <button
                onClick={() => setZoomLevel(1)}
                className="flex items-center gap-1 px-2.5 py-1 bg-[#101A2B] hover:bg-[#147DFF]/20 border border-[#162032] rounded text-slate-300 font-bold transition-all cursor-pointer"
              >
                <RotateCcw className="w-3 h-3 text-[#00D9FF]" /> RESET LAYOUT
              </button>
            </div>
          </div>

          {/* Chronological Unified Intelligence Stream */}
          <div className="bg-[#0A1220] border border-[#162032] p-5 rounded-xl space-y-4 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-[#162032]">
              <div>
                <span className="font-bold text-slate-100 text-sm tracking-wider flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#7C5CFF]" /> CHRONOLOGICAL UNIFIED INTELLIGENCE STREAM
                </span>
                <p className="text-[11px] text-slate-400 font-sans mt-0.5">
                  Normalized activity logs correlated across CDR, IPDR, and Banking networks.
                </p>
              </div>

              <button
                onClick={() => setActiveTab(4)}
                className="text-[10px] text-[#00D9FF] font-bold hover:underline cursor-pointer"
              >
                VIEW FULL TIMELINE →
              </button>
            </div>

            <div className="space-y-3">
              {streamEvents.map((evt) => (
                <div
                  key={evt.id}
                  onClick={() => setActiveTab(4)}
                  className="bg-[#060B14] border border-[#162032] hover:border-[#147DFF]/50 p-3.5 rounded-lg space-y-1.5 transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-[9px] font-bold px-2 py-0.5 rounded border uppercase ${evt.typeColor}`}>
                      {evt.type}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">{evt.time}</span>
                  </div>

                  <div className="font-bold text-xs text-slate-200 group-hover:text-[#00D9FF] transition-colors">
                    {evt.title}
                  </div>
                  <div className="text-[11px] text-slate-400 font-sans">{evt.details}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column (2/5 Width - Primary Target, AI Leads & Workstation Shortcuts) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Primary Target Intelligence Card */}
          <div className="bg-[#0A1220] border border-[#FF3B4E]/50 p-5 rounded-xl space-y-3 shadow-xl relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-[#162032] pb-3">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-[#FF3B4E] animate-pulse" />
                <span className="font-bold text-slate-100 text-xs uppercase tracking-wider">
                  PRIMARY TARGET IDENTIFIED
                </span>
              </div>
              <span className="bg-[#FF3B4E]/10 text-[#FF3B4E] border border-[#FF3B4E]/40 text-[9px] px-2 py-0.5 rounded font-bold">
                94% RISK INDEX
              </span>
            </div>

            <div className="bg-[#060B14] border border-[#162032] p-3.5 rounded-lg space-y-2">
              <div className="text-[10px] text-slate-400 uppercase font-bold">TARGET TERMINAL</div>
              <div className="text-sm font-bold text-[#00D9FF]">Unknown Node 17 (+91 869983647)</div>
              <div className="text-[11px] text-slate-300 font-sans">
                Linked to vehicle registration <strong className="text-[#FFB020]">CH01CD2707</strong> and PNB Sector 17 escrow account.
              </div>
            </div>

            <button
              onClick={() => setActiveTab(16)}
              className="w-full py-2.5 bg-[#FF3B4E] hover:bg-[#FF3B4E]/90 text-white font-bold text-xs rounded-lg transition-all shadow-md shadow-[#FF3B4E]/20 flex items-center justify-center gap-2 uppercase tracking-wider cursor-pointer"
            >
              <Footprints className="w-4 h-4" /> TRACK MOVEMENT INTELLIGENCE →
            </button>
          </div>

          {/* AI Prioritized Leads */}
          <div className="bg-[#0A1220] border border-[#162032] p-5 rounded-xl space-y-4 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-[#162032]">
              <span className="font-bold text-slate-100 text-sm tracking-wider flex items-center gap-2">
                <Target className="w-4 h-4 text-[#00D9FF]" /> AI PRIORITIZED LEADS
              </span>
              <span className="bg-[#00D9FF]/10 text-[#00D9FF] border border-[#00D9FF]/30 text-[9px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                LIVE SCORING
              </span>
            </div>

            <div className="space-y-3.5">
              {prioritizedLeads.map((lead) => (
                <div
                  key={lead.id}
                  onClick={() => setActiveTab(lead.targetTab)}
                  className="bg-[#060B14] border border-[#162032] hover:border-[#00D9FF]/50 p-4 rounded-lg space-y-2 transition-all cursor-pointer group"
                >
                  <div className="flex items-center justify-between text-xs">
                    <div className="font-bold text-slate-200 group-hover:text-[#00D9FF] truncate">
                      {lead.label}
                    </div>
                    <div className={`font-bold text-sm ${lead.confidenceColor}`}>
                      {lead.confidence}%
                    </div>
                  </div>

                  <div className="w-full bg-[#101A2B] h-1.5 rounded-full overflow-hidden">
                    <div className={`h-full ${lead.barColor} rounded-full`} style={{ width: `${lead.confidence}%` }} />
                  </div>

                  <p className="text-[11px] text-slate-400 font-sans leading-tight">{lead.summary}</p>
                </div>
              ))}
            </div>

            <button
              onClick={() => setActiveTab(12)}
              className="w-full py-2.5 bg-[#060B14] hover:bg-[#101A2B] border border-[#162032] hover:border-[#00D9FF]/40 text-slate-200 font-bold text-xs rounded-lg transition-all flex items-center justify-center gap-2 uppercase tracking-wider cursor-pointer"
            >
              VIEW ALL 7 LEADS <ArrowRight className="w-3.5 h-3.5 text-[#00D9FF]" />
            </button>
          </div>

          {/* Quick Workstation Navigation Shortcuts */}
          <div className="bg-[#0A1220] border border-[#162032] p-5 rounded-xl space-y-3 shadow-xl">
            <span className="font-bold text-slate-200 text-xs uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#00D9FF]" /> QUICK WORKSTATION ACCESS
            </span>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                onClick={() => setActiveTab(5)}
                className="p-3 bg-[#060B14] hover:bg-[#101A2B] border border-[#162032] hover:border-[#00D9FF]/40 rounded-lg text-left space-y-1 transition-all cursor-pointer"
              >
                <Share2 className="w-4 h-4 text-[#00D9FF]" />
                <div className="font-bold text-slate-200">Network Graph</div>
                <div className="text-[9px] text-slate-400">Topology Resolution</div>
              </button>

              <button
                onClick={() => setActiveTab(16)}
                className="p-3 bg-[#060B14] hover:bg-[#101A2B] border border-[#162032] hover:border-[#00D9FF]/40 rounded-lg text-left space-y-1 transition-all cursor-pointer"
              >
                <Footprints className="w-4 h-4 text-[#19C37D]" />
                <div className="font-bold text-slate-200">Movement Intel</div>
                <div className="text-[9px] text-slate-400">Spatial Cell Tracker</div>
              </button>

              <button
                onClick={() => setActiveTab(6)}
                className="p-3 bg-[#060B14] hover:bg-[#101A2B] border border-[#162032] hover:border-[#00D9FF]/40 rounded-lg text-left space-y-1 transition-all cursor-pointer"
              >
                <MapPin className="w-4 h-4 text-[#147DFF]" />
                <div className="font-bold text-slate-200">Geo Map</div>
                <div className="text-[9px] text-slate-400">Fullscreen India Map</div>
              </button>

              <button
                onClick={() => setActiveTab(7)}
                className="p-3 bg-[#060B14] hover:bg-[#101A2B] border border-[#162032] hover:border-[#00D9FF]/40 rounded-lg text-left space-y-1 transition-all cursor-pointer"
              >
                <Landmark className="w-4 h-4 text-[#FFB020]" />
                <div className="font-bold text-slate-200">Financial Audit</div>
                <div className="text-[9px] text-slate-400">Mule Escrow Tracing</div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
