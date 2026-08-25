import React, { useState } from 'react';
import { useInvestigationStore } from '../store/useInvestigationStore';
import type { EntityType } from '../types/investigation';
import {
  Search,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  PhoneCall,
  Landmark,
  FileText,
  Car,
  Radio,
  Share2,
  Lightbulb,
  Building2,
  ChevronRight,
  ShieldAlert,
} from 'lucide-react';

export const NetworkPage: React.FC = () => {
  const { setSelectedItem } = useInvestigationStore();

  const [searchQuery, setSearchQuery] = useState<string>('+91 869983647');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<'OFFENDER_ID' | 'CASE_ID' | 'MOBILE_NUMBER' | 'VEHICLE_NUMBER' | 'CASE_FILES'>('MOBILE_NUMBER');
  const [selectedEntityId, setSelectedEntityId] = useState<string>('+91 869983647');
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [isAnalysed, setIsAnalysed] = useState<boolean>(true);

  // Graph Node data structured according to Chandigarh Police Reference UI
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
      cy: 240,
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
      cy: 110,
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
      cy: 110,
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
      cx: 170,
      cy: 350,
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
      cy: 390,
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
      cy: 220,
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
      cx: 260,
      cy: 370,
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
      cy: 230,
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
      cx: 410,
      cy: 330,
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
      cy: 280,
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
      cx: 500,
      cy: 300,
      relation: 'LINKED TO',
    },
  ];

  const handleAnalyse = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAnalysed(true);
  };

  const selectedNode = nodes.find((n) => n.id === selectedEntityId) || nodes[0];

  return (
    <div className="space-y-4 max-w-7xl mx-auto font-mono text-xs select-none relative pb-6">
      {/* Top Header & Multi-Category Search Controls Bar */}
      <div className="bg-[#0A1220] border border-[#162032] p-4 rounded-xl space-y-3 shadow-xl">
        <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 pb-1">
          <div className="flex items-center gap-2 text-slate-100 font-bold uppercase tracking-wider text-xs">
            <Building2 className="w-4 h-4 text-[#00D9FF]" /> CHANDIGARH POLICE CYBER CRIME CELL
            <span className="bg-[#00D9FF]/10 text-[#00D9FF] border border-[#00D9FF]/30 text-[9px] px-2 py-0.5 rounded font-mono font-bold">
              SUSPECT RELATIONSHIP ANALYZER
            </span>
          </div>
          <span className="text-[10px] text-slate-400 font-sans">
            Enter an offender ID, case ID, mobile number, vehicle registration, or case file, then click ANALYSE SUSPECT to update graph results.
          </span>
        </div>

        {/* Input Bar & ANALYSE SUSPECT Button */}
        <form onSubmit={handleAnalyse} className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1 flex items-center">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Enter suspect phone (+91 869983647), vehicle (CH04EF9057), or case FIR..."
              className="w-full bg-[#060B14] border border-[#162032] focus:border-[#00D9FF] rounded-lg pl-10 pr-10 py-2.5 text-xs text-slate-100 placeholder-slate-500 outline-none font-mono"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 text-slate-400 hover:text-slate-200"
              >
                ✕
              </button>
            )}
          </div>

          <button
            type="submit"
            className="px-6 py-2.5 bg-gradient-to-r from-[#00D9FF] to-[#147DFF] hover:from-[#00D9FF]/90 hover:to-[#147DFF]/90 text-[#060B14] font-extrabold text-xs uppercase tracking-wider rounded-lg transition-all shadow-lg shadow-[#00D9FF]/20 flex items-center justify-center gap-2 shrink-0 cursor-pointer"
          >
            <Share2 className="w-4 h-4" /> ANALYSE SUSPECT
          </button>
        </form>

        {/* Multi-Category Selector Tabs matching reference image */}
        <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-[#162032]/60">
          {(
            [
              { id: 'OFFENDER_ID', label: 'OFFENDER ID' },
              { id: 'CASE_ID', label: 'CASE ID' },
              { id: 'MOBILE_NUMBER', label: 'MOBILE NUMBER' },
              { id: 'VEHICLE_NUMBER', label: 'VEHICLE NUMBER' },
              { id: 'CASE_FILES', label: 'CASE FILES' },
            ] as const
          ).map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategoryFilter(cat.id)}
              className={`px-3 py-1 rounded text-[10px] font-bold border transition-all cursor-pointer ${
                activeCategoryFilter === cat.id
                  ? 'bg-[#00D9FF]/10 text-[#00D9FF] border-[#00D9FF] shadow-sm shadow-[#00D9FF]/10'
                  : 'bg-[#060B14] text-slate-400 border-[#162032] hover:bg-[#101A2B] hover:text-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Target Suspect Identified Alert Banner matching reference image */}
      <div className="bg-[#0A1220] border border-[#FF3B4E]/50 p-3.5 rounded-xl flex flex-col md:flex-row justify-between md:items-center gap-3 shadow-lg relative overflow-hidden">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#FF3B4E]/10 border border-[#FF3B4E]/40 flex items-center justify-center text-[#FF3B4E] shrink-0">
            <ShieldAlert className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#FF3B4E] text-xs uppercase tracking-wider">
                CHANDIGARH SUSPECT IDENTIFIED
              </span>
              <span className="bg-[#FF3B4E]/10 text-[#FF3B4E] border border-[#FF3B4E]/40 text-[9px] px-1.5 py-0.2 rounded font-bold">
                HIGH RISK
              </span>
            </div>
            <p className="text-[11px] text-slate-300 font-sans mt-0.5">
              Chandigarh Police Cyber Cell Engine dynamically resolved <strong className="text-[#FFB020]">4 linked FIR case files</strong>, <strong className="text-[#7C5CFF]">5 mule bank accounts</strong>, and <strong className="text-[#00D9FF]">1 Chandigarh vehicle registration</strong>.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-[#060B14] px-3.5 py-1.5 rounded-lg border border-[#162032] shrink-0 text-slate-300">
          <span className="text-[10px] text-slate-400 font-bold uppercase">BETWEENNESS CENTRALITY:</span>
          <span className="text-[#00D9FF] font-extrabold text-sm">0.88</span>
        </div>
      </div>

      {/* Main Workspace: Graph Canvas & Context Analysis Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Graph Canvas Workspace (2/3 Width) */}
        <div className="lg:col-span-2 bg-[#0A1220] border border-[#162032] rounded-xl p-4 space-y-3 shadow-xl relative flex flex-col justify-between overflow-hidden">
          {/* Top Right Canvas Control Buttons */}
          <div className="absolute top-6 right-6 z-20 flex items-center gap-1.5 bg-[#060B14]/90 backdrop-blur p-1 rounded-lg border border-[#162032] shadow-xl">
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

          {/* SVG Topology Graph Canvas */}
          <div className="w-full h-[480px] bg-[#060B14] rounded-lg border border-[#162032] relative overflow-hidden grid-pattern flex items-center justify-center">
            {/* Top Right Mini-Map Radar Viewport matching reference image */}
            <div className="absolute top-4 right-4 w-28 h-20 bg-[#0A1220]/90 border border-[#162032] rounded-lg pointer-events-none p-1 flex items-center justify-center opacity-80">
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
              viewBox="0 0 600 480"
            >
              {/* Directed Edges */}
              {nodes
                .filter((n) => !n.isHub)
                .map((n) => (
                  <g key={`edge-${n.id}`}>
                    <line
                      x1="300"
                      y1="240"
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
                        y={(240 + n.cy) / 2 - 4}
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
                const isSelected = selectedEntityId === node.id;

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.cx}, ${node.cy})`}
                    onClick={() => {
                      setSelectedEntityId(node.id);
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

          {/* Bottom Domain Color Legend Bar matching reference image */}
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

        {/* Right Context Analysis Panel (1/3 Width) matching reference image */}
        <div className="bg-[#0A1220] border border-[#162032] rounded-xl p-4 space-y-4 shadow-xl flex flex-col justify-between">
          <div className="space-y-4">
            {/* Header */}
            <div className="flex items-center justify-between pb-3 border-b border-[#162032]">
              <span className="font-bold text-slate-100 text-xs uppercase tracking-wider flex items-center gap-1.5">
                <Share2 className="w-4 h-4 text-[#00D9FF]" /> CONTEXT ANALYSIS
              </span>
              <span className="bg-[#00D9FF]/10 text-[#00D9FF] border border-[#00D9FF]/30 text-[9px] px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                INTELLIGENCE
              </span>
            </div>

            {/* Selected Entity Header Card */}
            <div className="bg-[#060B14] border border-[#162032] p-3.5 rounded-lg space-y-3">
              <div className="text-[10px] text-slate-400 uppercase font-bold">SELECTED ENTITY</div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-[#00D9FF]/10 border border-[#00D9FF]/40 flex items-center justify-center text-[#00D9FF]">
                    <PhoneCall className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <div className="font-extrabold text-sm text-slate-100">{selectedNode.label}</div>
                    <div className="text-[9px] text-[#00D9FF] font-bold uppercase">{selectedNode.sublabel}</div>
                  </div>
                </div>
              </div>

              {/* Quick Stat Pill Icons */}
              <div className="grid grid-cols-3 gap-1.5 pt-1 text-[10px]">
                <div className="bg-[#101A2B] border border-[#162032] p-1.5 rounded text-center">
                  <div className="font-bold text-[#FFB020]">4</div>
                  <div className="text-[8px] text-slate-400">CASE FILES</div>
                </div>
                <div className="bg-[#101A2B] border border-[#162032] p-1.5 rounded text-center">
                  <div className="font-bold text-[#7C5CFF]">5</div>
                  <div className="text-[8px] text-slate-400">BANKS</div>
                </div>
                <div className="bg-[#101A2B] border border-[#162032] p-1.5 rounded text-center">
                  <div className="font-bold text-[#147DFF]">1</div>
                  <div className="text-[8px] text-slate-400">VEHICLE</div>
                </div>
              </div>
            </div>

            {/* Entity Details Grid */}
            <div className="bg-[#060B14] border border-[#162032] p-3 rounded-lg space-y-2 text-xs">
              <div className="text-[10px] text-slate-400 font-bold uppercase">ENTITY DETAILS</div>
              <div className="space-y-1.5 text-slate-300">
                <div className="flex justify-between">
                  <span className="text-slate-500">Entity Type:</span>
                  <span className="font-bold text-slate-200">{selectedNode.sublabel}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Identifier:</span>
                  <span className="font-bold text-[#00D9FF]">{selectedNode.label}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Status:</span>
                  <span className="text-[#FF3B4E] font-bold">🚨 SUSPECT</span>
                </div>
                <div className="flex justify-between items-center pt-1">
                  <span className="text-slate-500">Risk Score:</span>
                  <span className="text-[#FF3B4E] font-extrabold">87 / 100</span>
                </div>
                <div className="w-full bg-[#101A2B] h-1.5 rounded-full overflow-hidden">
                  <div className="h-full bg-[#FF3B4E] rounded-full w-[87%]" />
                </div>
              </div>
            </div>

            {/* Related Entities List matching reference image */}
            <div className="space-y-2">
              <div className="text-[10px] text-slate-400 font-bold uppercase">RELATED ENTITIES</div>
              <div className="space-y-1.5 text-xs">
                {[
                  { name: 'Chandigarh Cluster Alpha', type: 'Cluster', score: '92%' },
                  { name: 'Atlas "Wraith" Sector 35', type: 'Geo Location', score: '86%' },
                  { name: 'IP-NODE-17', type: 'IP Address', score: '94%' },
                  { name: 'DEVICE-31', type: 'IMEI / Device', score: '76%' },
                  { name: 'BANK-ACC-008', type: 'Bank Account', score: '68%' },
                ].map((rel, idx) => (
                  <div
                    key={idx}
                    className="p-2 bg-[#060B14] hover:bg-[#101A2B] border border-[#162032] rounded flex items-center justify-between transition-all cursor-pointer group"
                  >
                    <div>
                      <div className="font-bold text-slate-200 group-hover:text-[#00D9FF]">{rel.name}</div>
                      <div className="text-[9px] text-slate-500">{rel.type}</div>
                    </div>
                    <div className="flex items-center gap-1 text-[#00D9FF] font-bold text-xs">
                      <span>{rel.score}</span>
                      <ChevronRight className="w-3 h-3 text-slate-500" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AI Investigation Insight Box matching reference image */}
            <div className="bg-[#060B14] border border-[#147DFF]/40 p-3 rounded-lg space-y-1.5 font-sans text-xs">
              <div className="flex items-center gap-1.5 text-[#00D9FF] font-mono text-[10px] font-bold uppercase">
                <Lightbulb className="w-3.5 h-3.5 text-[#FFB020]" /> INSIGHT
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                This entity shows strong connections with 4 case files, 5 bank accounts and 1 vehicle. High risk of financial and mobility network involvement.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
