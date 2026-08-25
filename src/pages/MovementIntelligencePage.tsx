import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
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
  Maximize2,
  X,
  Search,
  Zap,
  TrendingUp,
  Activity,
  Gauge,
  Compass,
} from 'lucide-react';
import L from 'leaflet';

const MapController: React.FC<{ center: [number, number]; zoom: number }> = ({ center, zoom }) => {
  const map = useMap();
  useEffect(() => {
    map.invalidateSize();
    const timer1 = setTimeout(() => map.invalidateSize(), 50);
    const timer2 = setTimeout(() => map.invalidateSize(), 200);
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
  const [subProgress, setSubProgress] = useState<number>(0);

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

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreenModalOpen) {
        setIsFullscreenModalOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreenModalOpen]);

  const activeWaypoint = waypoints[currentStep];
  const nextWaypoint = waypoints[Math.min(currentStep + 1, waypoints.length - 1)];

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

  const renderMapCanvas = () => (
    <div className="w-full h-full relative bg-[#050B14]">
      <MapContainer
        center={liveCoords}
        zoom={6}
        scrollWheelZoom={true}
        className="w-full h-full"
        style={{ width: '100%', height: '100%', backgroundColor: '#050B14' }}
      >
        <TileLayer
          attribution='&copy; CARTO'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          maxZoom={19}
          subdomains="abcd"
        />
        <MapController center={liveCoords} zoom={6} />

        <Polyline
          positions={polylineCoords}
          pathOptions={{ color: '#20C8F4', weight: 3, opacity: 0.85, dashArray: '6, 6' }}
        />

        {waypoints.slice(0, currentStep + 1).map((wp, idx) => {
          const isCurrent = currentStep === idx;
          const isLast = idx === waypoints.length - 1;
          const dotColor = isCurrent ? '#20C8F4' : isLast ? '#FF3B4E' : '#2388FF';

          return (
            <React.Fragment key={wp.id}>
              {isCurrent && (
                <CircleMarker
                  center={wp.coordinates}
                  radius={18}
                  pathOptions={{
                    color: '#20C8F4',
                    fillColor: '#20C8F4',
                    fillOpacity: 0.25,
                    weight: 1.5,
                    dashArray: '3 3',
                  }}
                />
              )}

              <CircleMarker
                center={wp.coordinates}
                radius={isCurrent ? 9 : 6}
                pathOptions={{
                  color: '#050B14',
                  fillColor: dotColor,
                  fillOpacity: 1,
                  weight: 2,
                }}
                eventHandlers={{
                  click: () => {
                    setCurrentStep(idx);
                    setSubProgress(0);
                    setSelectedItem({ type: 'LOCATION', data: wp });
                  },
                }}
              >
                <Popup>
                  <div className="font-mono text-xs p-1 space-y-1">
                    <div className="font-bold text-[#20C8F4]">{wp.locationName}</div>
                    <div className="text-[10px] text-slate-300">Time: {wp.timestamp}</div>
                    <div className="text-[10px] text-slate-400">Ref: {wp.evidenceRef}</div>
                  </div>
                </Popup>
              </CircleMarker>
            </React.Fragment>
          );
        })}
      </MapContainer>

      {/* Floating Telemetry HUD Widget */}
      <div className="absolute top-4 left-4 z-[400] bg-[#0A1424]/90 backdrop-blur-xl p-3.5 rounded-2xl border border-[#162032] space-y-1.5 shadow-2xl max-w-xs">
        <div className="text-[9px] text-[#20C8F4] font-bold uppercase tracking-wider flex items-center gap-1.5 font-mono">
          <Activity className="w-3.5 h-3.5 animate-pulse" /> LIVE TELEMETRY INTERPOLATION
        </div>
        <div className="text-xs text-slate-100 font-extrabold font-mono truncate">
          {activeWaypoint.locationName.split(',')[0]}
        </div>
        <div className="text-[10px] text-slate-400 font-mono">
          LAT: <span className="text-slate-200">{currentLat.toFixed(4)}</span> | LNG: <span className="text-slate-200">{currentLng.toFixed(4)}</span>
        </div>
      </div>
    </div>
  );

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
                <Footprints className="w-5 h-5 drop-shadow-[0_0_8px_rgba(32,200,244,0.7)]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-extrabold text-slate-100 tracking-wider uppercase font-mono">
                    MOVEMENT INTELLIGENCE & TRAJECTORY COMMAND CENTER
                  </h1>
                  <span className="bg-[#20C8F4]/15 border border-[#20C8F4]/40 text-[#20C8F4] text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#20C8F4] animate-ping" /> PLAYBACK ENGINE
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-sans mt-0.5 max-w-3xl">
                  Sequential GPS waypoint playback, cell tower handshakes, ATM withdrawals, and velocity anomaly detection across national transit corridors.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setIsFullscreenModalOpen(true)}
              className="py-2.5 px-4 bg-gradient-to-r from-[#20C8F4]/20 via-[#20C8F4]/10 to-transparent hover:from-[#20C8F4]/30 border border-[#20C8F4]/50 hover:border-[#20C8F4] text-[#20C8F4] rounded-xl font-bold font-mono text-xs flex items-center gap-2 transition-all cursor-pointer shadow-lg shadow-[#20C8F4]/10"
            >
              <Maximize2 className="w-4 h-4" /> Fullscreen Map Canvas
            </button>
          </div>
        </div>
      </div>

      {/* =========================================================
         TOP 4 KPI SUMMARY METRICS CARDS
         ========================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* KPI 1: Tracked Waypoints */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#20C8F4]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>TRACKED WAYPOINTS</span>
            <MapPin className="w-4 h-4 text-[#20C8F4]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-slate-100 font-mono">5 WAYPOINTS</div>
            <div className="text-[10px] text-[#19D3C5] font-sans font-semibold flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> VERIFIED
            </div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Chandigarh → Ambala → Noida → Mumbai
          </div>
        </div>

        {/* KPI 2: Total Trajectory Distance */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#2388FF]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>TOTAL DISTANCE</span>
            <Navigation className="w-4 h-4 text-[#2388FF]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-[#2388FF] font-mono">1,406.7 KM</div>
            <div className="text-[10px] text-[#2388FF] font-sans font-semibold">TRANSIT</div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            National highway & air travel trajectory
          </div>
        </div>

        {/* KPI 3: Max Speed Anomaly */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#FF3B4E]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>MAX VELOCITY SPIKE</span>
            <Gauge className="w-4 h-4 text-[#FF3B4E]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-[#FF3B4E] font-mono flex items-center gap-2">
              511.1 KM/H
              <span className="w-2 h-2 rounded-full bg-[#FF3B4E] animate-ping" />
            </div>
            <div className="text-[10px] text-[#FF3B4E] font-sans font-semibold">AIR TRANSIT</div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Noida NCR → Mumbai BKC Flight
          </div>
        </div>

        {/* KPI 4: Target Suspect */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#7867F5]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>PRIMARY TARGET</span>
            <Compass className="w-4 h-4 text-[#7867F5]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-xl font-extrabold text-[#7867F5] font-mono truncate max-w-[140px]">
              NODE-17
            </div>
            <div className="text-[10px] text-[#7867F5] font-sans font-semibold">ATLAS WRAITH</div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            CH01CD2707 vehicle registration
          </div>
        </div>
      </div>

      {/* =========================================================
         MAIN SPLIT VIEW: LEFT PLAYBACK CONTROL & LIST, RIGHT MAP CANVAS
         ========================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT COLUMN: PLAYBACK CONTROLS & WAYPOINT LIST (5 COLS) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Playback Controls Card */}
          <div className="bg-[#0A1424]/90 border border-[#162032] p-5 rounded-2xl space-y-4 shadow-2xl">
            <div className="flex justify-between items-center pb-3 border-b border-[#162032]">
              <span className="text-xs font-extrabold text-slate-100 uppercase tracking-wider font-mono flex items-center gap-2">
                <Play className="w-4 h-4 text-[#20C8F4]" /> SEQUENTIAL PLAYBACK CONTROL
              </span>
              <span className="text-[10px] text-[#20C8F4] font-mono font-bold">
                STEP {currentStep + 1} / {waypoints.length}
              </span>
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => {
                  setCurrentStep(0);
                  setSubProgress(0);
                  setIsPlaying(false);
                }}
                className="p-3 bg-[#050B14] hover:bg-[#0A1424] border border-[#162032] text-slate-300 hover:text-white rounded-xl transition-all cursor-pointer"
                title="Reset Playback"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="px-6 py-3 bg-gradient-to-r from-[#20C8F4] via-[#2388FF] to-[#7867F5] hover:from-[#20C8F4]/90 hover:to-[#7867F5]/90 text-[#050B14] font-extrabold rounded-xl transition-all shadow-xl shadow-[#20C8F4]/25 flex items-center gap-2 cursor-pointer font-mono text-xs"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isPlaying ? 'PAUSE TRAJECTORY' : 'PLAY TRAJECTORY'}</span>
              </button>

              <button
                onClick={() => {
                  setCurrentStep((prev) => Math.min(prev + 1, waypoints.length - 1));
                  setSubProgress(0);
                }}
                className="p-3 bg-[#050B14] hover:bg-[#0A1424] border border-[#162032] text-slate-300 hover:text-white rounded-xl transition-all cursor-pointer"
                title="Next Step"
              >
                <SkipForward className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Waypoints List */}
          <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1 scrollbar-thin">
            {waypoints.map((wp, idx) => {
              const isSelected = currentStep === idx;
              const IconComp = getSourceIcon(wp.sourceType);

              return (
                <div
                  key={wp.id}
                  onClick={() => {
                    setCurrentStep(idx);
                    setSubProgress(0);
                    setSelectedItem({ type: 'LOCATION', data: wp });
                  }}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2 relative group ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#20C8F4]/15 via-[#0A1424] to-[#050B14] border-[#20C8F4] shadow-xl shadow-[#20C8F4]/15'
                      : 'bg-[#0A1424]/80 hover:bg-[#0A1424] border-[#162032] hover:border-[#2388FF]/50 hover-lift'
                  }`}
                >
                  {isSelected && (
                    <div className="absolute left-0 top-3 bottom-3 w-1 bg-[#20C8F4] rounded-r-full shadow-sm shadow-[#20C8F4]" />
                  )}

                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-[#050B14] border border-[#162032] flex items-center justify-center text-[#20C8F4]">
                        <IconComp className="w-3.5 h-3.5" />
                      </div>
                      <span className="font-extrabold text-slate-100 text-xs">
                        #{wp.sequence} {wp.locationName.split(',')[0]}
                      </span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">{wp.timestamp}</span>
                  </div>

                  <p className="text-xs text-slate-300 font-sans leading-relaxed">
                    {wp.description}
                  </p>

                  {wp.riskFlag && (
                    <div className="text-[10px] text-[#FF3B4E] font-mono font-bold bg-[#FF3B4E]/10 border border-[#FF3B4E]/30 p-2 rounded-xl flex items-center gap-1.5">
                      <Zap className="w-3.5 h-3.5 shrink-0" /> {wp.riskFlag}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: MAP CANVAS (7 COLS) */}
        <div className="lg:col-span-7 h-[680px] rounded-2xl overflow-hidden border border-[#162032] shadow-2xl">
          {renderMapCanvas()}
        </div>
      </div>
    </div>
  );
};
