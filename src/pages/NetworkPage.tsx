import React, { useState } from 'react';
import { useInvestigationStore } from '../store/useInvestigationStore';
import type { NetworkNode, NetworkEdge } from '../types/investigation';
import { StatusBadge } from '../components/common/StatusBadge';
import {
  Search,
  PhoneCall,
  FileText,
  Landmark,
  Car,
  ShieldAlert,
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Sparkles,
  Building2,
  UserCheck,
} from 'lucide-react';

export const NetworkPage: React.FC = () => {
  const { setSelectedItem, addAuditLog } = useInvestigationStore();

  // Search category tabs
  const [activeSearchTab, setActiveSearchTab] = useState<'OFFENDER_ID' | 'CASE_ID' | 'MOBILE_NUMBER' | 'VEHICLE_NUMBER' | 'CASE_FILES'>('MOBILE_NUMBER');
  const [searchQuery, setSearchQuery] = useState<string>('+91 869983647');

  // Currently executed analysis state (updates ONLY when user clicks ANALYSE SUSPECT)
  const [executedQuery, setExecutedQuery] = useState<string>('+91 869983647');
  const [executedTab, setExecutedTab] = useState<'OFFENDER_ID' | 'CASE_ID' | 'MOBILE_NUMBER' | 'VEHICLE_NUMBER' | 'CASE_FILES'>('MOBILE_NUMBER');

  const [selectedNodeId, setSelectedNodeId] = useState<string>('TARGET-NODE');
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [hoveredNode, setHoveredNode] = useState<NetworkNode | null>(null);

  // Tab default example mapping
  const tabDefaults = {
    OFFENDER_ID: 'OFFENDER-99401 (Atlas "Wraith")',
    CASE_ID: 'CHD-POLICE-2026-0047',
    MOBILE_NUMBER: '+91 869983647',
    VEHICLE_NUMBER: 'CH01CD2707',
    CASE_FILES: 'CHD-2024-100803',
  };

  // String hashing helper to generate deterministic pseudo-random seeds
  const getStringHash = (str: string) => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      hash = (hash << 5) - hash + str.charCodeAt(i);
      hash |= 0;
    }
    return Math.abs(hash);
  };

  // Pseudo-random generator based on seed
  const seededRandom = (seed: number, offset: number = 0) => {
    const x = Math.sin(seed + offset) * 10000;
    return x - Math.floor(x);
  };

  // Switch tabs and update example input field
  const handleTabChange = (tabKey: keyof typeof tabDefaults) => {
    setActiveSearchTab(tabKey);
    setSearchQuery(tabDefaults[tabKey]);
  };

  // Dynamic Randomized Graph Generator driven by executed query hash seed
  const generateRandomizedGraph = (query: string, tab: typeof executedTab) => {
    const cleanQuery = query.trim() || 'TARGET-NODE';
    const seed = getStringHash(cleanQuery + tab);
    const shortLabel = cleanQuery.length > 22 ? cleanQuery.slice(0, 20) + '...' : cleanQuery;

    // Central Node Type & Icon
    let centralType: NetworkNode['type'] = 'PHONE';
    let centralRole: NetworkNode['role'] = 'BRIDGE_ENTITY';

    if (tab === 'OFFENDER_ID') {
      centralType = 'PERSON';
      centralRole = 'SUSPECT';
    } else if (tab === 'CASE_ID' || tab === 'CASE_FILES') {
      centralType = 'CASE_FILE';
      centralRole = 'HUB';
    } else if (tab === 'VEHICLE_NUMBER') {
      centralType = 'VEHICLE';
      centralRole = 'TARGET';
    }

    const calculatedRisk = 82 + Math.floor(seededRandom(seed, 1) * 17); // 82 to 98%
    const calculatedCentrality = (0.75 + seededRandom(seed, 2) * 0.22).toFixed(2);
    const caseCount = 3 + Math.floor(seededRandom(seed, 3) * 3); // 3 to 5 case files
    const bankCount = 3 + Math.floor(seededRandom(seed, 4) * 3); // 3 to 5 bank accounts

    // Central Node
    const nodesList: NetworkNode[] = [
      {
        id: 'TARGET-NODE',
        label: shortLabel,
        type: centralType,
        role: centralRole,
        cluster: 'Primary Chandigarh Target',
        degree: caseCount + bankCount + 2,
        riskScore: calculatedRisk,
        x: 375,
        y: 240,
      },
    ];

    const edgesList: NetworkEdge[] = [];

    // Sectors for random bank generator
    const sectors = [17, 35, 22, 34, 43, 8, 26, 9];
    const banks = ['PNB', 'HDFC', 'SBI', 'ICICI', 'AXIS'];

    // Generate Randomized Case File Nodes around central node
    for (let i = 0; i < caseCount; i++) {
      const firNum = 100100 + Math.floor(seededRandom(seed, i + 10) * 899);
      const caseId = `CASE-${firNum}`;
      const angle = (i / caseCount) * 2 * Math.PI - Math.PI / 4;
      const radius = 130 + seededRandom(seed, i + 20) * 40;

      const nodeX = 375 + radius * Math.cos(angle);
      const nodeY = 240 + radius * Math.sin(angle);

      nodesList.push({
        id: caseId,
        label: `CHD-2024-${firNum}`,
        type: 'CASE_FILE',
        role: 'HUB',
        cluster: 'Chandigarh Police FIR Cases',
        degree: 3 + Math.floor(seededRandom(seed, i + 30) * 3),
        riskScore: 78 + Math.floor(seededRandom(seed, i + 40) * 18),
        x: nodeX,
        y: nodeY,
      });

      edgesList.push({
        id: `EDGE-CASE-${i}`,
        source: 'TARGET-NODE',
        target: caseId,
        relation: 'NAMED_IN_CASE' as const,
        weight: 5,
        timestamp: '2026-08-20',
        evidenceId: `EV-${firNum}`,
      });

      // Connect each Case File to a randomized Mule Bank
      const bankSec = sectors[Math.floor(seededRandom(seed, i + 50) * sectors.length)];
      const bankName = banks[Math.floor(seededRandom(seed, i + 60) * banks.length)];
      const bankId = `BANK-${i}-${bankSec}`;
      const bankLabel = `${bankName} SEC-${bankSec}`;

      if (!nodesList.some((n) => n.id === bankId)) {
        const bankAngle = angle + (seededRandom(seed, i + 70) - 0.5) * 0.8;
        const bankRadius = radius + 90;
        nodesList.push({
          id: bankId,
          label: bankLabel,
          type: 'BANK_ACCOUNT',
          role: i % 2 === 0 ? 'BRIDGE_ENTITY' : 'ASSOCIATE',
          cluster: `Sector ${bankSec} Mule Bank`,
          degree: 2 + Math.floor(seededRandom(seed, i + 80) * 3),
          riskScore: 75 + Math.floor(seededRandom(seed, i + 90) * 20),
          x: Math.max(80, Math.min(670, 375 + bankRadius * Math.cos(bankAngle))),
          y: Math.max(60, Math.min(420, 240 + bankRadius * Math.sin(bankAngle))),
        });
      }

      edgesList.push({
        id: `EDGE-BANK-${i}`,
        source: caseId,
        target: bankId,
        relation: 'MULE_BANK' as const,
        weight: 4,
        timestamp: '2026-08-20',
        evidenceId: `EV-BANK-${i}`,
      });
    }

    // Dynamic Vehicle Node
    const vehNum = Math.floor(1000 + seededRandom(seed, 99) * 8999);
    const vehId = `VEH-${vehNum}`;
    const vehLetters = ['AB', 'CD', 'EF', 'GH'][Math.floor(seededRandom(seed, 98) * 4)];
    nodesList.push({
      id: vehId,
      label: `CH01${vehLetters}${vehNum}`,
      type: 'VEHICLE',
      role: 'TARGET',
      cluster: 'Chandigarh Suspect Fleet',
      degree: 2,
      riskScore: 84,
      x: 130,
      y: 310,
    });

    edgesList.push({
      id: 'EDGE-VEH',
      source: nodesList[1] ? nodesList[1].id : 'TARGET-NODE',
      target: vehId,
      relation: 'USED_VEHICLE' as const,
      weight: 5,
      timestamp: '2026-08-20',
      evidenceId: 'EV-VEH',
    });

    return {
      nodes: nodesList,
      edges: edgesList,
      metrics: {
        riskScore: calculatedRisk,
        betweennessCentrality: calculatedCentrality,
        caseCount,
        bankCount,
      },
    };
  };

  // Generate graph for EXECUTED query (does not change when typing until ANALYSE SUSPECT is clicked)
  const currentGraph = generateRandomizedGraph(executedQuery, executedTab);

  // Explicit action handler when user clicks ANALYSE SUSPECT
  const handleAnalyseSuspect = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!searchQuery.trim()) return;
    setExecutedQuery(searchQuery);
    setExecutedTab(activeSearchTab);
    setSelectedNodeId('TARGET-NODE');
    addAuditLog('SEARCHED', searchQuery, `Executed Chandigarh Police Suspect Analysis for [${activeSearchTab}: ${searchQuery}]`);
  };

  const handleResetLayout = () => {
    setZoomLevel(1);
    setSelectedNodeId('TARGET-NODE');
  };

  const handleNodeClick = (node: NetworkNode) => {
    setSelectedNodeId(node.id);
    setSelectedItem({ type: 'NETWORK_NODE', data: node });
  };

  return (
    <div className="space-y-4 max-w-7xl mx-auto font-mono text-xs select-none">
      {/* Header Bar Branding */}
      <div className="bg-[#0A1220] border border-[#162032] p-4 rounded-lg flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-[#147DFF]/10 border border-[#147DFF]/40 flex items-center justify-center text-[#147DFF]">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#F1F5F9] text-sm tracking-wider">
                CHANDIGARH POLICE CYBER CRIME CELL
              </span>
              <span className="bg-[#00D9FF]/10 text-[#00D9FF] border border-[#00D9FF]/30 text-[9px] px-1.5 py-0.2 rounded font-bold">
                SUSPECT RELATIONSHIP ANALYZER
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-sans">
              Enter an offender ID, case ID, mobile number, vehicle registration, or case file, then click ANALYSE SUSPECT to update graph results.
            </p>
          </div>
        </div>
      </div>

      {/* Search Header Container */}
      <div className="bg-[#0A1220] border border-[#162032] p-4 rounded-lg space-y-3 shadow-lg">
        {/* Category Tabs Bar */}
        <div className="flex flex-wrap items-center gap-6 border-b border-[#162032] pb-2 font-mono text-xs">
          {(
            [
              { key: 'OFFENDER_ID', label: 'OFFENDER ID' },
              { key: 'CASE_ID', label: 'CASE ID' },
              { key: 'MOBILE_NUMBER', label: 'MOBILE NUMBER' },
              { key: 'VEHICLE_NUMBER', label: 'VEHICLE NUMBER' },
              { key: 'CASE_FILES', label: 'CASE FILES' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              onClick={() => handleTabChange(tab.key)}
              className={`pb-1 font-bold tracking-wider transition-all relative ${
                activeSearchTab === tab.key
                  ? 'text-[#00D9FF] border-b-2 border-[#00D9FF]'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search Bar Input & Action Button */}
        <form onSubmit={handleAnalyseSuspect} className="flex flex-col sm:flex-row items-center gap-3 pt-1">
          <div className="relative flex-1 w-full flex items-center">
            <Search className="w-4 h-4 text-slate-400 absolute left-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Enter ${activeSearchTab.replace('_', ' ')}...`}
              className="w-full bg-[#060B14] border border-[#162032] focus:border-[#00D9FF] rounded pl-10 pr-4 py-2 text-sm font-mono text-slate-100 placeholder-slate-500 outline-none transition-all"
            />
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto px-6 py-2 bg-[#00D9FF] hover:bg-[#00D9FF]/90 text-[#060B14] font-bold text-xs uppercase tracking-wider rounded transition-all shadow-md shadow-[#00D9FF]/20 flex items-center justify-center gap-2 shrink-0 cursor-pointer"
          >
            <Sparkles className="w-4 h-4" /> ANALYSE SUSPECT
          </button>
        </form>
      </div>

      {/* Suspect Detection Intelligence Banner (Reflects currently executed analysis) */}
      <div className="bg-[#0A1220] border border-[#FF3B4E]/50 p-3 rounded-lg flex flex-col md:flex-row items-center justify-between gap-3 text-xs animate-in fade-in duration-200">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-[#FF3B4E]/10 border border-[#FF3B4E] flex items-center justify-center text-[#FF3B4E]">
            <ShieldAlert className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2 font-mono">
              <span className="text-[#FF3B4E] font-bold">CHANDIGARH SUSPECT IDENTIFIED:</span>
              <span className="text-slate-100 font-bold">{executedQuery}</span>
              <StatusBadge label={`RISK INDEX ${currentGraph.metrics.riskScore}%`} variant="red" />
            </div>
            <p className="text-[11px] text-slate-400 font-sans">
              Chandigarh Police Cyber Cell engine dynamically resolved <strong className="text-slate-200">{currentGraph.metrics.caseCount} linked FIR case files</strong>, <strong className="text-[#FFB020]">{currentGraph.metrics.bankCount} mule bank accounts</strong>, and <strong className="text-[#00D9FF]">1 Chandigarh vehicle registration</strong>.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-[10px]">
          <span className="text-slate-400">BETWEENNESS CENTRALITY:</span>
          <span className="text-[#00D9FF] font-bold">{currentGraph.metrics.betweennessCentrality}</span>
        </div>
      </div>

      {/* Graph Visual Canvas Surface (Always rendered, updates ONLY on ANALYSE SUSPECT click) */}
      <div className="bg-[#060B14] border border-[#162032] rounded-lg p-4 relative overflow-hidden h-[560px] flex items-center justify-center shadow-2xl">
        {/* Grid Texture */}
        <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />

        {/* Top Controls Overlay */}
        <div className="absolute top-4 right-4 flex items-center gap-1 bg-[#0A1220] border border-[#162032] p-1 rounded z-20">
          <button
            onClick={() => setZoomLevel((z) => Math.min(z + 0.2, 1.6))}
            className="p-1 hover:bg-[#101A2B] text-slate-300 rounded"
            title="Zoom In"
          >
            <ZoomIn className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setZoomLevel((z) => Math.max(z - 0.2, 0.6))}
            className="p-1 hover:bg-[#101A2B] text-slate-300 rounded"
            title="Zoom Out"
          >
            <ZoomOut className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={handleResetLayout}
            className="p-1 hover:bg-[#101A2B] text-slate-300 rounded"
            title="Reset View"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* SVG Network Graph */}
        <svg
          className="w-full h-full cursor-grab active:cursor-grabbing relative z-10 transition-transform duration-300"
          viewBox="0 0 750 480"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          <defs>
            <marker id="arrow" viewBox="0 0 10 10" refX="28" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#147DFF" opacity="0.6" />
            </marker>
          </defs>

          {/* Render Connection Edges */}
          {currentGraph.edges.map((edge) => {
            const sourceNode = currentGraph.nodes.find((n) => n.id === edge.source);
            const targetNode = currentGraph.nodes.find((n) => n.id === edge.target);
            if (!sourceNode || !targetNode) return null;

            const isSelectedEdge =
              selectedNodeId === edge.source || selectedNodeId === edge.target;

            let edgeLabel = 'NAMED IN CASE';
            if (edge.relation === 'MULE_BANK') edgeLabel = 'MULE BANK';
            if (edge.relation === 'USED_VEHICLE') edgeLabel = 'USED VEHICLE';

            return (
              <g key={edge.id}>
                <line
                  x1={sourceNode.x}
                  y1={sourceNode.y}
                  x2={targetNode.x}
                  y2={targetNode.y}
                  stroke={isSelectedEdge ? '#00D9FF' : '#1E293B'}
                  strokeWidth={isSelectedEdge ? '2' : '1.2'}
                  strokeDasharray={edge.relation === 'USED_VEHICLE' ? '4 4' : undefined}
                  markerEnd="url(#arrow)"
                  className="transition-all duration-300"
                />
                <text
                  x={(sourceNode.x! + targetNode.x!) / 2}
                  y={(sourceNode.y! + targetNode.y!) / 2 - 4}
                  fill={isSelectedEdge ? '#00D9FF' : '#64748B'}
                  fontSize="8"
                  textAnchor="middle"
                  className="font-mono font-bold uppercase tracking-wider"
                >
                  {edgeLabel}
                </text>
              </g>
            );
          })}

          {/* Render Nodes */}
          {currentGraph.nodes.map((node) => {
            const isSelected = selectedNodeId === node.id;
            const isTargetCentral = node.id === 'TARGET-NODE';
            const isCaseFile = node.type === 'CASE_FILE';
            const isVehicle = node.type === 'VEHICLE';

            let fillBg = '#4F46E5'; // Default Purple/Indigo for Mule Bank
            let strokeColor = '#7C5CFF';

            if (isTargetCentral) {
              fillBg = '#312E81';
              strokeColor = '#00D9FF';
            } else if (isCaseFile) {
              fillBg = '#EA580C'; // Orange for FIR Case Files
              strokeColor = '#FFB020';
            } else if (isVehicle) {
              fillBg = '#0284C7';
              strokeColor = '#00D9FF';
            }

            return (
              <g
                key={node.id}
                transform={`translate(${node.x}, ${node.y})`}
                onClick={() => handleNodeClick(node)}
                onMouseEnter={() => setHoveredNode(node)}
                onMouseLeave={() => setHoveredNode(null)}
                className="cursor-pointer group"
              >
                {/* Outer Ring Pulse for Central Target */}
                {isTargetCentral && (
                  <circle
                    r="26"
                    className="stroke-[#00D9FF] fill-none stroke-1 animate-ping opacity-40"
                  />
                )}

                {/* Node Circle */}
                <circle
                  r={isTargetCentral ? 22 : isCaseFile ? 16 : 14}
                  fill={fillBg}
                  stroke={isSelected ? '#00D9FF' : strokeColor}
                  strokeWidth={isSelected ? 3 : 1.5}
                  className="transition-all duration-300 drop-shadow-md"
                />

                {/* Inner Icon representation */}
                {isTargetCentral && (
                  <foreignObject x="-8" y="-8" width="16" height="16" className="pointer-events-none">
                    {executedTab === 'OFFENDER_ID' && <UserCheck className="w-4 h-4 text-white" />}
                    {executedTab === 'CASE_ID' && <FileText className="w-4 h-4 text-white" />}
                    {executedTab === 'MOBILE_NUMBER' && <PhoneCall className="w-4 h-4 text-white" />}
                    {executedTab === 'VEHICLE_NUMBER' && <Car className="w-4 h-4 text-white" />}
                    {executedTab === 'CASE_FILES' && <FileText className="w-4 h-4 text-white" />}
                  </foreignObject>
                )}
                {!isTargetCentral && isCaseFile && (
                  <foreignObject x="-6" y="-6" width="12" height="12" className="pointer-events-none">
                    <FileText className="w-3 h-3 text-white" />
                  </foreignObject>
                )}
                {!isTargetCentral && isVehicle && (
                  <foreignObject x="-6" y="-6" width="12" height="12" className="pointer-events-none">
                    <Car className="w-3 h-3 text-white" />
                  </foreignObject>
                )}
                {!isTargetCentral && !isCaseFile && !isVehicle && (
                  <foreignObject x="-6" y="-6" width="12" height="12" className="pointer-events-none">
                    <Landmark className="w-3 h-3 text-white" />
                  </foreignObject>
                )}

                {/* Node Label Below */}
                <text
                  x="0"
                  y={isTargetCentral ? 34 : 26}
                  fill={isSelected ? '#00D9FF' : '#F1F5F9'}
                  fontSize={isTargetCentral ? '10' : '9'}
                  fontWeight="bold"
                  textAnchor="middle"
                  className="font-mono tracking-tight pointer-events-none"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Bottom Left RESET LAYOUT Button */}
        <button
          onClick={handleResetLayout}
          className="absolute bottom-4 left-4 bg-[#0A1220] hover:bg-[#101A2B] border border-[#162032] px-3 py-1.5 rounded text-[10px] font-mono font-bold text-slate-300 flex items-center gap-1.5 transition-all shadow-md z-20 uppercase tracking-wider"
        >
          <RotateCcw className="w-3.5 h-3.5 text-[#00D9FF]" /> RESET LAYOUT
        </button>

        {/* Floating Hover Information Box */}
        {hoveredNode && (
          <div className="absolute bottom-4 right-4 bg-[#0A1220]/95 border border-[#1E293B] p-3 rounded-lg shadow-2xl z-30 font-mono text-xs max-w-xs space-y-1">
            <div className="flex justify-between items-center">
              <span className="font-bold text-slate-100">{hoveredNode.label}</span>
              <StatusBadge label={hoveredNode.role} variant={hoveredNode.role === 'BRIDGE_ENTITY' ? 'red' : 'cyan'} />
            </div>
            <div className="text-[10px] text-slate-400">Cluster: {hoveredNode.cluster}</div>
            <div className="text-[10px] text-[#00D9FF]">Degree Centrality: {hoveredNode.degree} links</div>
          </div>
        )}
      </div>
    </div>
  );
};
