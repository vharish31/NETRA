import React, { useState, useEffect } from 'react';
import { useInvestigationStore } from '../store/useInvestigationStore';
import type { MovementWaypoint } from '../types/investigation';
import { MapContainer, TileLayer, Marker, Popup, Polyline, CircleMarker, useMap } from 'react-leaflet';
import { StatusBadge } from '../components/common/StatusBadge';
import {
  Footprints,
  Play,
  Pause,
  SkipForward,
  RotateCcw,
  MapPin,
  Camera,
  Landmark,
  Radio,
  Building,
  Clock,
  Navigation,
  ShieldAlert,
  Maximize2,
  X,
  Search,
  Zap,
} from 'lucide-react';
import L from 'leaflet';

// Helper component to invalidate Leaflet map size on mount/modal open for smooth 100% viewport zoom
const MapController: React.FC<{ center: [number, number]; zoom: number }> = ({ center, zoom }) => {
  const map = useMap();
  useEffect(() => {
    map.invalidateSize();
    const timer1 = setTimeout(() => map.invalidateSize(), 100);
    const timer2 = setTimeout(() => map.invalidateSize(), 300);
    map.setView(center, zoom);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [center, zoom, map]);
  return null;
};

export const MovementIntelligencePage: React.FC = () => {
  const { setSelectedItem } = useInvestigationStore();

  const [selectedSuspect, setSelectedSuspect] = useState<string>('+91 869983647 (Unknown Node 17 / CH01CD2707)');
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isFullscreenModalOpen, setIsFullscreenModalOpen] = useState<boolean>(false);

  // Live Telemetry interpolation progress (0 to 100%) between current step and next step
  const [subProgress, setSubProgress] = useState<number>(0);

  // Waypoints for suspect movement from time of crime to current location
  const waypoints: MovementWaypoint[] = [
    {
      id: 'WAY-01',
      sequence: 1,
      timestamp: '2026-08-20 08:30:00',
      locationName: 'Sector 17 Cyber Crime Scene, Chandigarh',
      coordinates: [30.7333, 76.7794],
      sourceType: 'CELL_TOWER',
      sourceDetails: 'Chandigarh Police Tower CHD-CELL-17-01 (Radius: 15m)',
      distanceFromLastKm: 0,
      durationFromLastMins: 0,
      calculatedSpeedKmh: 0,
      evidenceRef: 'EVIDENCE-CDR-00182',
      description: 'Initial crime scene origin. Target mobile terminal +91 869983647 logged call burst to Arun Kumar (+91 98100 14402).',
    },
    {
      id: 'WAY-02',
      sequence: 2,
      timestamp: '2026-08-20 10:15:00',
      locationName: 'Zirakpur Highway Toll Plaza, NH-152',
      coordinates: [30.6425, 76.8173],
      sourceType: 'ANPR_CAMERA',
      sourceDetails: 'ANPR Camera #4 • Vehicle Registration Match CH01CD2707',
      distanceFromLastKm: 14.2,
      durationFromLastMins: 105,
      calculatedSpeedKmh: 8.1,
      evidenceRef: 'EVIDENCE-ANPR-00412',
      description: 'Automated ANPR camera match captured suspect vehicle CH01CD2707 departing Chandigarh heading south.',
    },
    {
      id: 'WAY-03',
      sequence: 3,
      timestamp: '2026-08-20 12:40:00',
      locationName: 'Ambala Cantt Railway Station ATM',
      coordinates: [30.3600, 76.8483],
      sourceType: 'ATM_TRANSACTION',
      sourceDetails: 'PNB ATM #7712 • Cash Withdrawal ₹20,000 & Tower AMB-CELL-04',
      distanceFromLastKm: 32.5,
      durationFromLastMins: 145,
      calculatedSpeedKmh: 13.4,
      evidenceRef: 'EVIDENCE-FIN-00941',
      description: 'Suspect performed cash withdrawal using linked PNB Sector 17 account while connected to Ambala cell tower.',
    },
    {
      id: 'WAY-04',
      sequence: 4,
      timestamp: '2026-08-20 14:15:00',
      locationName: 'Sector 62 Noida Cyber Park, NCR',
      coordinates: [28.6280, 77.3649],
      sourceType: 'IPDR_LOGIN',
      sourceDetails: 'IP-NODE-17 TLS 1.3 Tunnel • Cell Tower DEL-CELL-62-09',
      distanceFromLastKm: 210.0,
      durationFromLastMins: 95,
      calculatedSpeedKmh: 132.6,
      evidenceRef: 'EVIDENCE-IPDR-00419',
      riskFlag: 'HIGH VELOCITY EXFILTRATION (132.6 km/h)',
      description: 'High-speed highway travel or high-velocity transit. IPDR logs show 46.6 MB encrypted TLS exfiltration session.',
    },
    {
      id: 'WAY-05',
      sequence: 5,
      timestamp: '2026-08-20 16:30:00',
      locationName: 'BKC Financial District, Mumbai (Current Location)',
      coordinates: [19.0760, 72.8777],
      sourceType: 'HOTEL_CHECKIN',
      sourceDetails: 'Hotel Gateway BKC • HDFC Escrow Wire Dispersal BANK-ACC-008',
      distanceFromLastKm: 1150.0,
      durationFromLastMins: 135,
      calculatedSpeedKmh: 511.1,
      evidenceRef: 'EVIDENCE-FIN-00941',
      riskFlag: 'IMPOSSIBLE VELOCITY / FLIGHT TRANSIT (511.1 km/h)',
      description: 'Current suspect location. Suspect checked in under alias Atlas "Wraith" and executed ₹32,000 HDFC pass-through wire dispersal.',
    },
  ];

  // Auto-play scrubber animation timer with smooth live telemetry interpolation
  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    if (isPlaying) {
      timer = setInterval(() => {
        setSubProgress((prevProgress) => {
          if (prevProgress >= 100) {
            setCurrentStep((prevStep) => {
              if (prevStep >= waypoints.length - 1) {
                setIsPlaying(false);
                return prevStep;
              }
              return prevStep + 1;
            });
            return 0;
          }
          return prevProgress + 10;
        });
      }, 200);
    }
    return () => clearInterval(timer);
  }, [isPlaying, waypoints.length]);

  const activeWaypoint = waypoints[currentStep];
  const nextWaypoint = waypoints[Math.min(currentStep + 1, waypoints.length - 1)];

  // Calculate interpolated live GPS coordinates
  const currentLat =
    activeWaypoint.coordinates[0] +
    (nextWaypoint.coordinates[0] - activeWaypoint.coordinates[0]) * (subProgress / 100);
  const currentLng =
    activeWaypoint.coordinates[1] +
    (nextWaypoint.coordinates[1] - activeWaypoint.coordinates[1]) * (subProgress / 100);

  const liveCoords: [number, number] = [currentLat, currentLng];

  const polylineCoords = waypoints.slice(0, currentStep + 1).map((w) => w.coordinates);

  const getSourceIcon = (type: MovementWaypoint['sourceType']) => {
    switch (type) {
      case 'CELL_TOWER':
        return Radio;
      case 'ANPR_CAMERA':
        return Camera;
      case 'ATM_TRANSACTION':
        return Landmark;
      case 'IPDR_LOGIN':
        return Navigation;
      case 'HOTEL_CHECKIN':
        return Building;
    }
  };

  const renderMapContainer = (isFullscreen: boolean) => (
    <div className="w-full h-full relative bg-[#060B14]">
      <MapContainer
        center={liveCoords}
        zoom={6}
        scrollWheelZoom={true}
        className="w-full h-full"
        style={{ width: '100%', height: '100%', backgroundColor: '#060B14' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://carto.com/attributions">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          maxZoom={19}
          subdomains="abcd"
        />
        <MapController center={liveCoords} zoom={6} />

        {/* Dotted Journey Connection Polyline */}
        <Polyline
          positions={polylineCoords}
          pathOptions={{ color: '#00D9FF', weight: 3, opacity: 0.85, dashArray: '6, 6' }}
        />

        {/* Clean Highlighting Dot Markers for Each Waypoint */}
        {waypoints.slice(0, currentStep + 1).map((wp, idx) => {
          const isCurrent = currentStep === idx;
          const isLast = idx === waypoints.length - 1;
          const dotColor = isCurrent ? '#00D9FF' : isLast ? '#FF3B4E' : '#147DFF';

          return (
            <React.Fragment key={wp.id}>
              {/* Outer Pulse Ring for Selected Active Dot */}
              {isCurrent && (
                <CircleMarker
                  center={wp.coordinates}
                  radius={18}
                  pathOptions={{
                    color: '#00D9FF',
                    fillColor: '#00D9FF',
                    fillOpacity: 0.25,
                    weight: 1.5,
                    dashArray: '3 3',
                  }}
                />
              )}

              {/* Highlighting Glowing Dot Marker */}
              <CircleMarker
                center={wp.coordinates}
                radius={isCurrent ? 9 : 6}
                pathOptions={{
                  color: '#060B14',
                  fillColor: dotColor,
                  fillOpacity: 1,
                  weight: 2,
                }}
                eventHandlers={{
                  click: () => {
                    setCurrentStep(idx);
                    setSubProgress(0);
                    setIsPlaying(false);
                  },
                }}
              >
                <Popup>
                  <div className="font-mono text-xs space-y-1 p-1">
                    <div className="font-bold text-[#00D9FF]">Step {wp.sequence}: {wp.locationName}</div>
                    <div className="text-[10px] text-slate-300">Timestamp: {wp.timestamp}</div>
                    <div className="text-[10px] text-[#FFB020]">Source: {wp.sourceDetails}</div>
                  </div>
                </Popup>
              </CircleMarker>
            </React.Fragment>
          );
        })}

        {/* Moving Live Suspect Radar Marker */}
        <CircleMarker
          center={liveCoords}
          radius={12}
          pathOptions={{ color: '#FF3B4E', fillColor: '#FF3B4E', fillOpacity: 0.85, weight: 2 }}
        />
      </MapContainer>

      {/* Live Telemetry Overlay Box */}
      <div className="absolute bottom-4 left-4 bg-[#060B14]/90 backdrop-blur border border-[#162032] p-3 rounded-lg z-20 font-mono text-[11px] space-y-1.5 shadow-2xl max-w-sm">
        <div className="flex justify-between items-center text-[10px]">
          <span className="text-[#00D9FF] font-bold flex items-center gap-1">
            <Zap className="w-3 h-3 text-[#19C37D] animate-pulse" /> LIVE TELEMETRY STREAM
          </span>
          <span className="bg-[#19C37D]/10 text-[#19C37D] border border-[#19C37D]/30 px-1.5 py-0.2 rounded font-bold">
            SIGNAL LOCKED
          </span>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-slate-300">
          <div>GPS: <span className="text-slate-100 font-bold">{currentLat.toFixed(4)}°N, {currentLng.toFixed(4)}°E</span></div>
          <div>SPEED: <span className="text-[#00D9FF] font-bold">{activeWaypoint.calculatedSpeedKmh} km/h</span></div>
          <div>TOWER: <span className="text-[#FFB020] font-bold">{activeWaypoint.sourceDetails.split(' ')[0]}</span></div>
          <div>STRENGTH: <span className="text-[#19C37D] font-bold">-72 dBm</span></div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="space-y-4 max-w-7xl mx-auto font-mono text-xs select-none relative">
      {/* Fullscreen Map Modal */}
      {isFullscreenModalOpen && (
        <div className="fixed inset-0 bg-[#060B14] z-50 flex flex-col font-mono text-xs animate-in fade-in zoom-in-95 duration-200 select-none w-screen h-screen overflow-hidden">
          <div className="h-14 bg-[#0A1220] border-b border-[#162032] px-6 flex items-center justify-between z-20 shadow-xl shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-[#00D9FF]/20 border border-[#00D9FF] flex items-center justify-center text-[#00D9FF]">
                <Footprints className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#F1F5F9] text-sm tracking-wider uppercase">
                    FULLSCREEN MOVEMENT INTELLIGENCE CANVAS
                  </span>
                  <span className="bg-[#19C37D]/10 text-[#19C37D] border border-[#19C37D]/30 text-[9px] px-1.5 py-0.2 rounded font-bold">
                    LIVE TRACKING
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 font-sans">
                  Real-time suspect tracking across cell towers, ANPR toll plazas, and ATM withdrawal checkpoints.
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsFullscreenModalOpen(false)}
              className="flex items-center gap-1.5 px-4 py-2 bg-[#FF3B4E] hover:bg-[#FF3B4E]/90 text-white font-bold rounded transition-all shadow-lg shadow-[#FF3B4E]/20 cursor-pointer"
            >
              <X className="w-4 h-4" /> Close Fullscreen Map
            </button>
          </div>

          <div className="flex-1 w-full h-full relative overflow-hidden bg-[#060B14]">
            {renderMapContainer(true)}
          </div>
        </div>
      )}

      {/* Header Bar */}
      <div className="bg-[#0A1220] border border-[#162032] p-4 rounded-lg flex flex-col md:flex-row justify-between md:items-center gap-4 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-[#00D9FF]/10 border border-[#00D9FF]/40 flex items-center justify-center text-[#00D9FF]">
            <Footprints className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#F1F5F9] text-sm tracking-wider uppercase">
                MOVEMENT INTELLIGENCE — LIVE SUSPECT TRACKER
              </span>
              <span className="bg-[#00D9FF]/10 text-[#00D9FF] border border-[#00D9FF]/30 text-[9px] px-1.5 py-0.2 rounded font-bold">
                REALTIME RADAR
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-sans mt-0.5">
              Tracks crime suspect movement sequence from time of incident in Chandigarh to current location using cell towers, ANPR vehicle cameras, ATM transactions, and IPDR logs.
            </p>
          </div>
        </div>

        {/* Target Suspect Selector & Fullscreen Button */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-[#060B14] p-2 rounded border border-[#162032]">
            <Search className="w-3.5 h-3.5 text-slate-400" />
            <select
              value={selectedSuspect}
              onChange={(e) => setSelectedSuspect(e.target.value)}
              className="bg-transparent text-xs text-slate-200 outline-none font-mono cursor-pointer"
            >
              <option value="+91 869983647 (Unknown Node 17 / CH01CD2707)">
                +91 869983647 (Unknown Node 17 / CH01CD2707)
              </option>
              <option value="Atlas 'Wraith' (+91 98111 99442)">Atlas 'Wraith' (+91 98111 99442)</option>
              <option value="Arun Kumar (PNB Sector 17)">Arun Kumar (PNB Sector 17)</option>
            </select>
          </div>

          <button
            onClick={() => setIsFullscreenModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-[#147DFF] hover:bg-[#147DFF]/90 text-white font-bold rounded transition-all shadow-lg shadow-[#147DFF]/20 cursor-pointer"
          >
            <Maximize2 className="w-3.5 h-3.5" /> Fullscreen Map Popup
          </button>
        </div>
      </div>

      {/* Node-Based Journey Stepper */}
      <div className="bg-[#0A1220] border border-[#162032] p-4 rounded-lg space-y-3 shadow-md">
        <div className="flex justify-between items-center pb-2 border-b border-[#162032]">
          <span className="font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-[#00D9FF]" /> CHRONOLOGICAL LOCATION JOURNEY SEQUENCE
          </span>
          <span className="text-[10px] text-[#00D9FF] font-bold">
            STEP {currentStep + 1} OF {waypoints.length}
          </span>
        </div>

        {/* Stepper Node Graph */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-2 pt-1">
          {waypoints.map((wp, idx) => {
            const IconComp = getSourceIcon(wp.sourceType);
            const isActive = currentStep === idx;
            const isPassed = currentStep >= idx;

            return (
              <div
                key={wp.id}
                onClick={() => {
                  setCurrentStep(idx);
                  setSubProgress(0);
                  setIsPlaying(false);
                }}
                className={`p-3 rounded-lg border transition-all cursor-pointer space-y-1.5 relative group ${
                  isActive
                    ? 'bg-[#101A2B] border-[#00D9FF] shadow-lg shadow-[#00D9FF]/10'
                    : isPassed
                    ? 'bg-[#060B14] border-[#147DFF]/50 hover:bg-[#101A2B]'
                    : 'bg-[#060B14]/50 border-[#162032] text-slate-500 hover:bg-[#060B14]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono font-bold text-[10px] px-1.5 py-0.5 rounded border ${
                      isActive
                        ? 'bg-[#00D9FF]/20 text-[#00D9FF] border-[#00D9FF]'
                        : 'bg-[#060B14] text-slate-400 border-[#162032]'
                    }`}
                  >
                    STEP 0{wp.sequence}
                  </span>
                  <IconComp className={`w-3.5 h-3.5 ${isActive ? 'text-[#00D9FF]' : 'text-slate-400'}`} />
                </div>

                <div className="font-bold text-xs text-slate-200 truncate">{wp.locationName.split(',')[0]}</div>
                <div className="text-[10px] text-slate-400">{wp.timestamp.split(' ')[1]}</div>

                {wp.riskFlag && (
                  <div className="text-[8px] bg-[#FF3B4E]/10 text-[#FF3B4E] border border-[#FF3B4E]/30 px-1 py-0.2 rounded truncate">
                    {wp.riskFlag}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Main Map & Waypoint Inspector Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Spatial Map Canvas with Animated Polyline Journey */}
        <div className="lg:col-span-2 bg-[#0A1220] border border-[#162032] p-4 rounded-lg space-y-3 shadow-md flex flex-col">
          <div className="flex justify-between items-center pb-2 border-b border-[#162032]">
            <span className="font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
              <Navigation className="w-4 h-4 text-[#147DFF]" /> SPATIAL JOURNEY MAP
            </span>

            {/* Playback Controls */}
            <div className="flex items-center gap-1 bg-[#060B14] p-1 rounded border border-[#162032]">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="px-2.5 py-1 bg-[#147DFF] hover:bg-[#147DFF]/90 text-white rounded font-bold text-[10px] flex items-center gap-1 transition-all cursor-pointer"
              >
                {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                {isPlaying ? 'PAUSE' : 'PLAY LIVE TRACKING'}
              </button>
              <button
                onClick={() => {
                  setIsPlaying(false);
                  setSubProgress(0);
                  setCurrentStep((prev) => (prev < waypoints.length - 1 ? prev + 1 : 0));
                }}
                className="p-1 hover:bg-[#101A2B] text-slate-300 rounded cursor-pointer"
                title="Step Forward"
              >
                <SkipForward className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => {
                  setIsPlaying(false);
                  setSubProgress(0);
                  setCurrentStep(0);
                }}
                className="p-1 hover:bg-[#101A2B] text-slate-300 rounded cursor-pointer"
                title="Reset Journey"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Embedded Leaflet Dark CartoDB Map Container */}
          <div
            onClick={() => setIsFullscreenModalOpen(true)}
            className="w-full h-[420px] rounded-lg overflow-hidden border border-[#162032] relative cursor-pointer group bg-[#060B14]"
          >
            <div className="absolute top-3 right-3 bg-[#060B14]/90 border border-[#147DFF] px-3.5 py-1.5 rounded text-xs text-[#00D9FF] z-20 font-bold group-hover:bg-[#147DFF] group-hover:text-white transition-all shadow-xl">
              Click Map for Fullscreen Mode ⤢
            </div>

            {renderMapContainer(false)}
          </div>
        </div>

        {/* Selected Waypoint Detail Inspector */}
        <div className="bg-[#0A1220] border border-[#162032] p-4 rounded-lg space-y-3 shadow-md">
          <div className="flex justify-between items-center pb-2 border-b border-[#162032]">
            <span className="font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#00D9FF]" /> WAYPOINT INSPECTOR
            </span>
            <StatusBadge label={`STEP 0${activeWaypoint.sequence}`} variant="cyan" />
          </div>

          <div className="bg-[#060B14] border border-[#162032] p-3 rounded-lg space-y-2">
            <div className="text-[10px] text-[#00D9FF] font-bold uppercase">{activeWaypoint.sourceType.replace('_', ' ')} RECON</div>
            <h3 className="text-sm font-bold text-slate-100">{activeWaypoint.locationName}</h3>
            <div className="text-[11px] text-slate-400 font-mono">Timestamp: {activeWaypoint.timestamp}</div>
          </div>

          {/* Velocity & Distance Metrics Grid */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="bg-[#060B14] border border-[#162032] p-2 rounded">
              <div className="text-[9px] text-slate-500 uppercase">DISTANCE FROM PREV</div>
              <div className="text-sm font-bold text-slate-200">{activeWaypoint.distanceFromLastKm} km</div>
            </div>
            <div className="bg-[#060B14] border border-[#162032] p-2 rounded">
              <div className="text-[9px] text-slate-500 uppercase">TIME ELAPSED</div>
              <div className="text-sm font-bold text-[#00D9FF]">{activeWaypoint.durationFromLastMins} mins</div>
            </div>
            <div className="bg-[#060B14] border border-[#162032] p-2 rounded col-span-2">
              <div className="text-[9px] text-slate-500 uppercase">CALCULATED VELOCITY</div>
              <div className={`text-sm font-bold ${activeWaypoint.calculatedSpeedKmh > 100 ? 'text-[#FF3B4E]' : 'text-[#19C37D]'}`}>
                {activeWaypoint.calculatedSpeedKmh} km/h {activeWaypoint.calculatedSpeedKmh > 100 && '(HIGH SPEED ANOMALY)'}
              </div>
            </div>
          </div>

          {/* Source Details */}
          <div className="bg-[#060B14] border border-[#162032] p-3 rounded-lg space-y-1 text-xs">
            <div className="text-[10px] text-[#FFB020] uppercase font-bold">INTELLIGENCE SOURCE DATA</div>
            <div className="text-slate-300 font-mono text-[11px]">{activeWaypoint.sourceDetails}</div>
          </div>

          {/* Detailed Narrative */}
          <div className="bg-[#060B14] border border-[#162032] p-3 rounded-lg space-y-1 font-sans text-xs">
            <div className="text-[10px] font-mono text-slate-400 uppercase font-bold">SPATIAL NARRATIVE</div>
            <p className="text-slate-300 leading-relaxed text-[11px]">{activeWaypoint.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
