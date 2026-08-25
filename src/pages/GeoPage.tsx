import React, { useState, useEffect } from 'react';
import { useInvestigationStore } from '../store/useInvestigationStore';
import { FullscreenMapModal } from '../components/geo/FullscreenMapModal';
import { TacticalMapLayersPanel, type MapLayerState } from '../components/geo/TacticalMapLayersPanel';
import { TacticalTimeFilterPanel } from '../components/geo/TacticalTimeFilterPanel';
import { TacticalMapLegendPanel } from '../components/geo/TacticalMapLegendPanel';
import { WaypointInspectorModal } from '../components/geo/WaypointInspectorModal';
import { MapContainer, TileLayer, Marker, Popup, Polyline, CircleMarker, useMap } from 'react-leaflet';
import type { GeoEvent } from '../types/investigation';
import {
  Maximize2,
  Compass,
  Crosshair,
  Plus,
  Minus,
  Globe,
  Navigation,
  MapPin,
  TrendingUp,
  Radio,
  Car,
  Activity,
  Layers,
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

export const GeoPage: React.FC = () => {
  const {
    geoState,
    setFullscreenMapOpen,
    setSelectedItem,
  } = useInvestigationStore();

  // Layer Checkbox Toggle States
  const [layers, setLayers] = useState<MapLayerState>({
    crimeScene: true,
    cellTowers: true,
    deviceLocations: true,
    bankTransactions: true,
    ipActivity: true,
    movementPath: true,
    heatMap: true,
    vehicleAnpr: true,
    socialEvents: true,
  });

  // Selected GeoEvent for Inspector Modal
  const [selectedGeoEvent, setSelectedGeoEvent] = useState<GeoEvent | null>(null);

  // Map View State: Default Initial View centered & zoomed on Chandigarh Sector 17
  const CHANDIGARH_CENTER: [number, number] = [30.7333, 76.7794];

  const [mapZoom, setMapZoom] = useState<number>(12);
  const [mapCenter, setMapCenter] = useState<[number, number]>(CHANDIGARH_CENTER);

  const toggleLayer = (layerKey: keyof MapLayerState) => {
    setLayers((prev) => ({ ...prev, [layerKey]: !prev[layerKey] }));
  };

  // Full India GeoEvents Dataset (Chandigarh Tricity origin -> Noida -> Mumbai -> Bengaluru -> Jamtara)
  const geoEvents: GeoEvent[] = [
    // Chandigarh Tricity Core Nodes
    {
      id: 'GEO-EV-01',
      caseId: 'CHD-POLICE-2026-0047',
      entityId: 'SUSPECT-NODE-17',
      eventType: 'CRIME_SCENE',
      latitude: 30.7333,
      longitude: 76.7794,
      locationName: 'Crime Scene — Sector 17 Cyber Cell Zone, Chandigarh',
      timestamp: '21/05/2025 14:35',
      sourceType: 'POLICE_FIR',
      sourceId: 'CHD-FIR-0047',
      confidence: 'HIGH',
      verificationStatus: 'CONFIRMED',
      metadata: { details: 'Initial cyber intrusion burst & call exfiltration origin' },
    },
    {
      id: 'GEO-EV-02',
      caseId: 'CHD-POLICE-2026-0047',
      entityId: 'SUSPECT-NODE-17',
      eventType: 'CELL_TOWER',
      latitude: 30.7480,
      longitude: 76.7620,
      locationName: 'Cell Tower CT-1440 Sector 11, Chandigarh',
      timestamp: '21/05/2025 14:47',
      sourceType: 'CDR_INTERCEPT',
      sourceId: 'EVIDENCE-CDR-00182',
      confidence: 'HIGH',
      verificationStatus: 'CONFIRMED',
      metadata: { towerId: 'CT-1440', signalStrength: '-68 dBm' },
    },
    {
      id: 'GEO-EV-03',
      caseId: 'CHD-POLICE-2026-0047',
      entityId: 'SUSPECT-NODE-17',
      eventType: 'DEVICE',
      latitude: 30.7380,
      longitude: 76.7880,
      locationName: 'Device DVC-8841 Active Session, Sector 17',
      timestamp: '21/05/2025 15:05',
      sourceType: 'IPDR_LOG',
      sourceId: 'EVIDENCE-IPDR-00419',
      confidence: 'HIGH',
      verificationStatus: 'CONFIRMED',
      metadata: { deviceId: 'DVC-8841', mac: '4A:89:C2:11:00:17' },
    },
    {
      id: 'GEO-EV-04',
      caseId: 'CHD-POLICE-2026-0047',
      entityId: 'SUSPECT-NODE-17',
      eventType: 'VEHICLE',
      latitude: 30.6425,
      longitude: 76.8173,
      locationName: 'Zirakpur Highway Toll Plaza (NH-152)',
      timestamp: '21/05/2025 15:25',
      sourceType: 'ANPR_CAMERA',
      sourceId: 'EVIDENCE-ANPR-00412',
      confidence: 'HIGH',
      verificationStatus: 'CONFIRMED',
      metadata: { registration: 'CH01CD2707', speed: '84 km/h' },
    },
    {
      id: 'GEO-EV-05',
      caseId: 'CHD-POLICE-2026-0047',
      entityId: 'SUSPECT-NODE-17',
      eventType: 'BANK_TRANSACTION',
      latitude: 30.3600,
      longitude: 76.8483,
      locationName: 'PNB ATM Cash Withdrawal, Ambala Cantt',
      timestamp: '21/05/2025 16:10',
      sourceType: 'ATM_TRANSACTION',
      sourceId: 'EVIDENCE-FIN-00941',
      confidence: 'HIGH',
      verificationStatus: 'CONFIRMED',
      metadata: { amount: '₹20,000', bank: 'PNB Ambala' },
    },
    // National India Nodes
    {
      id: 'GEO-EV-06',
      caseId: 'CHD-POLICE-2026-0047',
      entityId: 'SUSPECT-NODE-17',
      eventType: 'IP_ACTIVITY',
      latitude: 28.6280,
      longitude: 77.3649,
      locationName: 'Noida Sector 62 Cyber Park, NCR',
      timestamp: '21/05/2025 18:30',
      sourceType: 'IPDR_GATEWAY',
      sourceId: 'EVIDENCE-IPDR-00419',
      confidence: 'HIGH',
      verificationStatus: 'CONFIRMED',
      metadata: { ip: '198.51.100.17', payload: '46.6 MB TLS Exfiltration' },
    },
    {
      id: 'GEO-EV-07',
      caseId: 'CHD-POLICE-2026-0047',
      entityId: 'SUSPECT-NODE-17',
      eventType: 'LATEST_LOCATION',
      latitude: 19.0760,
      longitude: 72.8777,
      locationName: 'BKC Financial District, Mumbai (Current Suspect Location)',
      timestamp: '22/05/2025 23:59',
      sourceType: 'HOTEL_CHECKIN',
      sourceId: 'EVIDENCE-HOTEL-008',
      confidence: 'HIGH',
      verificationStatus: 'CONFIRMED',
      metadata: { alias: 'Atlas Wraith', status: 'LIVE SIGNAL LOCKED' },
    },
    {
      id: 'GEO-EV-08',
      caseId: 'CHD-POLICE-2026-0047',
      entityId: 'SUSPECT-NODE-17',
      eventType: 'DEVICE',
      latitude: 12.9716,
      longitude: 77.5946,
      locationName: 'Bengaluru IT Hub Gateway Proxy',
      timestamp: '22/05/2025 08:15',
      sourceType: 'IP_PROXY',
      sourceId: 'EVIDENCE-BLR-001',
      confidence: 'MEDIUM',
      verificationStatus: 'CONFIRMED',
      metadata: { ip: '103.21.244.1' },
    },
    {
      id: 'GEO-EV-09',
      caseId: 'CHD-POLICE-2026-0047',
      entityId: 'SUSPECT-NODE-17',
      eventType: 'CRIME_SCENE',
      latitude: 23.9628,
      longitude: 86.8016,
      locationName: 'Jamtara Phishing Cluster Origin',
      timestamp: '20/05/2025 10:00',
      sourceType: 'CYBER_HUB',
      sourceId: 'EVIDENCE-JAM-002',
      confidence: 'HIGH',
      verificationStatus: 'CONFIRMED',
      metadata: { role: 'Phishing Source' },
    },
  ];

  // Custom Markers
  const createCustomIcon = (evt: GeoEvent) => {
    let color = '#20C8F4';
    let iconSymbol = '📍';

    if (evt.eventType === 'CRIME_SCENE') {
      color = '#FF3B4E';
      iconSymbol = '🔴';
    } else if (evt.eventType === 'CELL_TOWER') {
      color = '#19D3C5';
      iconSymbol = '🟢';
    } else if (evt.eventType === 'DEVICE') {
      color = '#20C8F4';
      iconSymbol = '🔵';
    } else if (evt.eventType === 'BANK_TRANSACTION') {
      color = '#FFB020';
      iconSymbol = '🟠';
    } else if (evt.eventType === 'IP_ACTIVITY') {
      color = '#7867F5';
      iconSymbol = '🟣';
    } else if (evt.eventType === 'VEHICLE') {
      color = '#2388FF';
      iconSymbol = '🚘';
    } else if (evt.eventType === 'LATEST_LOCATION') {
      color = '#20C8F4';
      iconSymbol = '🎯';
    }

    return L.divIcon({
      className: 'custom-leaflet-marker',
      html: `
        <div style="position: relative; display: flex; items-center; justify-content: center;">
          ${evt.eventType === 'CRIME_SCENE' || evt.eventType === 'LATEST_LOCATION' ? `<div style="position: absolute; width: 34px; height: 34px; border-radius: 50%; border: 1.5px solid ${color}; opacity: 0.6;" class="animate-ping"></div>` : ''}
          <div style="background: rgba(10, 20, 36, 0.92); border: 1.5px solid ${color}; padding: 4px 9px; border-radius: 8px; color: #F1F5F9; font-family: 'JetBrains Mono', monospace; font-size: 10px; font-weight: bold; white-space: nowrap; display: flex; items-center; gap: 6px; backdrop-filter: blur(8px); box-shadow: 0 4px 16px rgba(0,0,0,0.8);">
            <span style="font-size: 11px;">${iconSymbol}</span>
            <div style="display: flex; flex-direction: column;">
              <span style="color: #F1F5F9; font-size: 9px; line-height: 1.1;">${evt.locationName.split(',')[0]}</span>
              <span style="color: #94A3B8; font-size: 8px; line-height: 1.1;">${evt.timestamp}</span>
            </div>
          </div>
        </div>
      `,
      iconSize: [130, 32],
      iconAnchor: [65, 16],
    });
  };

  // National India Movement Path Polylines
  const confirmedPath: [number, number][] = [
    [geoEvents[0].latitude, geoEvents[0].longitude],
    [geoEvents[1].latitude, geoEvents[1].longitude],
    [geoEvents[2].latitude, geoEvents[2].longitude],
    [geoEvents[3].latitude, geoEvents[3].longitude],
    [geoEvents[4].latitude, geoEvents[4].longitude],
  ];

  const possiblePath: [number, number][] = [
    [geoEvents[4].latitude, geoEvents[4].longitude],
    [geoEvents[5].latitude, geoEvents[5].longitude],
    [geoEvents[6].latitude, geoEvents[6].longitude],
  ];

  const inferredPath: [number, number][] = [
    [geoEvents[8].latitude, geoEvents[8].longitude],
    [geoEvents[0].latitude, geoEvents[0].longitude],
    [geoEvents[7].latitude, geoEvents[7].longitude],
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto font-mono text-xs select-none pb-10 animate-fade-in-up">
      {/* Fullscreen Map Portal */}
      <FullscreenMapModal />

      {/* Inspector Modal */}
      <WaypointInspectorModal
        event={selectedGeoEvent}
        onClose={() => setSelectedGeoEvent(null)}
        onFocusMap={(lat, lng) => {
          setMapCenter([lat, lng]);
          setMapZoom(14);
        }}
      />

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
                <Globe className="w-5 h-5 drop-shadow-[0_0_8px_rgba(32,200,244,0.7)]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-extrabold text-slate-100 tracking-wider uppercase font-mono">
                    GEOSPATIAL & MOVEMENT INTELLIGENCE COMMAND CENTER
                  </h1>
                  <span className="bg-[#20C8F4]/15 border border-[#20C8F4]/40 text-[#20C8F4] text-[9px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#20C8F4] animate-ping" /> LIVE TACTICAL GIS
                  </span>
                </div>
                <p className="text-xs text-slate-400 font-sans mt-0.5 max-w-3xl">
                  Real-time GPS waypoint tracking, cell-site triangulations, vehicle ANPR hits, and cross-state suspect movement trajectory analysis.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={() => setFullscreenMapOpen(true)}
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
        {/* KPI 1: Total Waypoints */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#20C8F4]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>TRACKED WAYPOINTS</span>
            <MapPin className="w-4 h-4 text-[#20C8F4]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-slate-100 font-mono">9 NODES</div>
            <div className="text-[10px] text-[#19D3C5] font-sans font-semibold flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> LIVE TRACK
            </div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Chandigarh → NCR → Mumbai corridor
          </div>
        </div>

        {/* KPI 2: Current Suspect Location */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#FF3B4E]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>LIVE SIGNAL LOCK</span>
            <Radio className="w-4 h-4 text-[#FF3B4E]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-lg font-extrabold text-[#FF3B4E] font-mono flex items-center gap-1.5 truncate max-w-[150px]">
              BKC MUMBAI
              <span className="w-2 h-2 rounded-full bg-[#FF3B4E] animate-ping shrink-0" />
            </div>
            <div className="text-[10px] text-[#FF3B4E] font-sans font-semibold">LOCKED</div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Hotel Check-in & active cell tower
          </div>
        </div>

        {/* KPI 3: ANPR Vehicle Hits */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#2388FF]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>VEHICLE ANPR INTERCEPTS</span>
            <Car className="w-4 h-4 text-[#2388FF]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-[#2388FF] font-mono">CH01CD2707</div>
            <div className="text-[10px] text-[#2388FF] font-sans font-semibold">CONFIRMED</div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            84 km/h at Zirakpur Highway Toll
          </div>
        </div>

        {/* KPI 4: Total Trajectory Distance */}
        <div className="bg-[#0A1424]/90 border border-[#162032] hover:border-[#7867F5]/40 rounded-2xl p-4.5 space-y-2 hover-lift transition-all">
          <div className="flex justify-between items-center text-slate-400 text-[10px] font-bold uppercase tracking-wider">
            <span>TOTAL TRAJECTORY</span>
            <Navigation className="w-4 h-4 text-[#7867F5]" />
          </div>
          <div className="flex items-baseline justify-between">
            <div className="text-2xl font-extrabold text-[#7867F5] font-mono">1,840 KM</div>
            <div className="text-[10px] text-[#7867F5] font-sans font-semibold">CROSS-STATE</div>
          </div>
          <div className="text-[9px] text-slate-400 font-sans">
            Tricity → Ambala → NCR → BKC Mumbai
          </div>
        </div>
      </div>

      {/* =========================================================
         MAIN TACTICAL MAP CONTAINER WORKSTATION
         ========================================================= */}
      <div className="w-full h-[680px] relative font-mono text-xs select-none overflow-hidden rounded-2xl border border-[#162032] bg-[#030712] shadow-2xl">
        {!geoState.isFullscreenModalOpen ? (
          <MapContainer
            center={mapCenter}
            zoom={mapZoom}
            minZoom={4}
            maxZoom={19}
            scrollWheelZoom={true}
            className="w-full h-full"
            style={{ width: '100%', height: '100%', backgroundColor: '#030712' }}
          >
            <TileLayer
              attribution='&copy; CARTO'
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              maxZoom={19}
              subdomains="abcd"
            />
            <MapController center={mapCenter} zoom={mapZoom} />

            {/* Connected Movement Path Lines */}
            {layers.movementPath && (
              <>
                <Polyline
                  positions={confirmedPath}
                  pathOptions={{ color: '#FF3B4E', weight: 3, opacity: 0.95 }}
                />
                <Polyline
                  positions={possiblePath}
                  pathOptions={{ color: '#20C8F4', weight: 2.5, dashArray: '6, 6', opacity: 0.85 }}
                />
                <Polyline
                  positions={inferredPath}
                  pathOptions={{ color: '#19D3C5', weight: 2.5, dashArray: '2, 4', opacity: 0.85 }}
                />
              </>
            )}

            {/* Density Heatmap Clusters across India */}
            {layers.heatMap && (
              <>
                <CircleMarker center={[30.7333, 76.7794]} radius={45} pathOptions={{ fillColor: '#20C8F4', fillOpacity: 0.14, stroke: false }} />
                <CircleMarker center={[28.6280, 77.3649]} radius={40} pathOptions={{ fillColor: '#20C8F4', fillOpacity: 0.12, stroke: false }} />
                <CircleMarker center={[19.0760, 72.8777]} radius={50} pathOptions={{ fillColor: '#20C8F4', fillOpacity: 0.16, stroke: false }} />
                <CircleMarker center={[23.9628, 86.8016]} radius={35} pathOptions={{ fillColor: '#FF3B4E', fillOpacity: 0.15, stroke: false }} />
              </>
            )}

            {/* Map Markers */}
            {geoEvents.map((evt) => {
              const isVisible =
                (evt.eventType === 'CRIME_SCENE' && layers.crimeScene) ||
                (evt.eventType === 'CELL_TOWER' && layers.cellTowers) ||
                (evt.eventType === 'DEVICE' && layers.deviceLocations) ||
                (evt.eventType === 'BANK_TRANSACTION' && layers.bankTransactions) ||
                (evt.eventType === 'IP_ACTIVITY' && layers.ipActivity) ||
                (evt.eventType === 'VEHICLE' && layers.vehicleAnpr) ||
                (evt.eventType === 'LATEST_LOCATION' && layers.deviceLocations);

              if (!isVisible) return null;

              return (
                <Marker
                  key={evt.id}
                  position={[evt.latitude, evt.longitude]}
                  icon={createCustomIcon(evt)}
                  eventHandlers={{
                    click: () => {
                      setSelectedGeoEvent(evt);
                    },
                  }}
                >
                  <Popup>
                    <div className="font-mono text-xs space-y-1 p-1">
                      <div className="font-bold text-[#20C8F4]">{evt.locationName}</div>
                      <div className="text-[10px] text-slate-300">Dataset: {evt.sourceType}</div>
                      <div className="text-[10px] text-slate-400">Timestamp: {evt.timestamp}</div>
                    </div>
                  </Popup>
                </Marker>
              );
            })}
          </MapContainer>
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-500 font-mono text-xs">
            [FULLSCREEN MAP ACTIVE]
          </div>
        )}

        {/* Left Floating Tactical Side Panels */}
        <div className="absolute top-4 left-4 z-[400] space-y-3 w-64 max-h-[calc(100vh-14rem)] overflow-y-auto pr-1 scrollbar-thin">
          <TacticalMapLayersPanel layers={layers} onToggleLayer={toggleLayer} />
          <TacticalTimeFilterPanel
            onApplyFilter={() => {}}
            onResetFilter={() => {}}
          />
          <TacticalMapLegendPanel />
        </div>

        {/* Bottom-Right Navigation Controls Bar */}
        <div className="absolute bottom-4 right-4 z-[400] flex flex-col items-center gap-2">
          <div className="bg-[#0A1424]/90 backdrop-blur p-1 rounded-xl border border-[#162032] shadow-2xl flex flex-col gap-1">
            <button
              onClick={() => setMapZoom((z) => Math.min(z + 1, 18))}
              className="p-2 text-slate-300 hover:text-[#20C8F4] hover:bg-[#050B14] rounded-lg transition-all cursor-pointer"
              title="Zoom In"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMapZoom((z) => Math.max(z - 1, 4))}
              className="p-2 text-slate-300 hover:text-[#20C8F4] hover:bg-[#050B14] rounded-lg transition-all cursor-pointer"
              title="Zoom Out"
            >
              <Minus className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setMapCenter(CHANDIGARH_CENTER);
                setMapZoom(12);
              }}
              className="p-2 text-slate-300 hover:text-[#20C8F4] hover:bg-[#050B14] rounded-lg transition-all cursor-pointer border-t border-[#162032]"
              title="Recenter to Chandigarh Default"
            >
              <Crosshair className="w-4 h-4" />
            </button>
          </div>

          {/* Scale Bar Indicator */}
          <div className="bg-[#0A1424]/90 backdrop-blur px-3 py-1 rounded-xl border border-[#162032] text-[10px] text-slate-400 font-mono flex items-center gap-1.5 shadow-xl">
            <div className="w-8 h-1 bg-[#20C8F4] rounded-full" />
            <span>1 km</span>
          </div>
        </div>
      </div>
    </div>
  );
};
