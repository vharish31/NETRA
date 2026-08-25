import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useInvestigationStore } from '../../store/useInvestigationStore';
import { MapContainer, TileLayer, Marker, Popup, Polyline, CircleMarker, useMap } from 'react-leaflet';
import {
  Maximize2,
  X,
  ChevronDown,
  ChevronUp,
  Layers,
  SlidersHorizontal,
  Compass,
  Crosshair,
  Plus,
  Minus,
  Building2,
  Globe,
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

export const FullscreenMapModal: React.FC = () => {
  const { geoState, setFullscreenMapOpen, setSelectedItem } = useInvestigationStore();

  const [isLayersOpen, setIsLayersOpen] = useState<boolean>(true);

  const [activeLayers, setActiveLayers] = useState({
    crimeScene: true,
    cellTowers: true,
    deviceLocations: true,
    bankTransactions: true,
    ipActivity: true,
    movementPath: true,
    heatMap: true,
  });

  const CHANDIGARH_CENTER: [number, number] = [30.7333, 76.7794];
  const INDIA_CENTER: [number, number] = [22.5937, 78.9629];

  const [mapZoom, setMapZoom] = useState<number>(12);
  const [mapCenter, setMapCenter] = useState<[number, number]>(CHANDIGARH_CENTER);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && geoState.isFullscreenModalOpen) {
        setFullscreenMapOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [geoState.isFullscreenModalOpen, setFullscreenMapOpen]);

  if (!geoState.isFullscreenModalOpen) return null;

  const toggleLayer = (layerKey: keyof typeof activeLayers) => {
    setActiveLayers((prev) => ({ ...prev, [layerKey]: !prev[layerKey] }));
  };

  const createCustomIcon = (
    label: string,
    timestamp: string,
    category: 'CRIME_SCENE' | 'CELL_TOWER' | 'DEVICE' | 'BANK' | 'IP' | 'LATEST',
    subDetails?: string
  ) => {
    let color = '#00D9FF';
    let iconSymbol = '📍';

    if (category === 'CRIME_SCENE') {
      color = '#FF3B4E';
      iconSymbol = '🔴';
    } else if (category === 'CELL_TOWER') {
      color = '#19C37D';
      iconSymbol = '🟢';
    } else if (category === 'DEVICE') {
      color = '#00D9FF';
      iconSymbol = '🔵';
    } else if (category === 'BANK') {
      color = '#FFB020';
      iconSymbol = '🟠';
    } else if (category === 'IP') {
      color = '#7C5CFF';
      iconSymbol = '🟣';
    } else if (category === 'LATEST') {
      color = '#00D9FF';
      iconSymbol = '🎯';
    }

    return L.divIcon({
      className: 'custom-leaflet-marker',
      html: `
        <div style="position: relative; display: flex; items-center; justify-content: center;">
          ${category === 'CRIME_SCENE' || category === 'LATEST' ? `<div style="position: absolute; width: 34px; height: 34px; border-radius: 50%; border: 1.5px solid ${color}; opacity: 0.6;" class="animate-ping"></div>` : ''}
          <div style="background: rgba(4, 9, 20, 0.92); border: 1.5px solid ${color}; padding: 3px 8px; border-radius: 6px; color: #F1F5F9; font-family: 'JetBrains Mono', monospace; font-size: 10px; font-weight: bold; white-space: nowrap; display: flex; items-center; gap: 6px; backdrop-filter: blur(8px); box-shadow: 0 4px 16px rgba(0,0,0,0.8);">
            <span style="font-size: 11px;">${iconSymbol}</span>
            <div style="display: flex; flex-direction: column;">
              <span style="color: #F1F5F9; font-size: 9px; line-height: 1.1;">${label}</span>
              ${subDetails ? `<span style="color: ${color}; font-size: 8px; line-height: 1.1;">${subDetails}</span>` : ''}
              <span style="color: #94A3B8; font-size: 8px; line-height: 1.1;">${timestamp}</span>
            </div>
          </div>
        </div>
      `,
      iconSize: [130, 32],
      iconAnchor: [65, 16],
    });
  };

  const waypoints = [
    { id: 'GEO-01', label: 'CRIME SCENE', timestamp: '14:35', category: 'CRIME_SCENE' as const, coords: [30.7333, 76.7794] as [number, number], subDetails: 'Sector 17 Crime Scene' },
    { id: 'GEO-02', label: 'CELL TOWER', timestamp: '14:47', category: 'CELL_TOWER' as const, coords: [30.7480, 76.7620] as [number, number], subDetails: 'ID: CT-1440' },
    { id: 'GEO-03', label: 'DEVICE ACTIVITY', timestamp: '15:05', category: 'DEVICE' as const, coords: [30.7380, 76.7880] as [number, number], subDetails: 'Device ID: DVC-8841' },
    { id: 'GEO-04', label: 'ZIRAKPUR ANPR', timestamp: '15:25', category: 'DEVICE' as const, coords: [30.6425, 76.8173] as [number, number], subDetails: 'CH01CD2707 Toll' },
    { id: 'GEO-05', label: 'AMBALA ATM', timestamp: '16:10', category: 'BANK' as const, coords: [30.3600, 76.8483] as [number, number], subDetails: 'PNB Cash Withdrawal' },
    { id: 'GEO-06', label: 'NOIDA NCR', timestamp: '18:30', category: 'IP' as const, coords: [28.6280, 77.3649] as [number, number], subDetails: 'TLS Exfiltration Proxy' },
    { id: 'GEO-07', label: 'MUMBAI BKC', timestamp: '23:59', category: 'LATEST' as const, coords: [19.0760, 72.8777] as [number, number], subDetails: 'Current Suspect Location' },
  ];

  const pathConfirmed = [waypoints[0].coords, waypoints[1].coords, waypoints[2].coords, waypoints[3].coords, waypoints[4].coords];
  const pathPossible = [waypoints[4].coords, waypoints[5].coords, waypoints[6].coords];

  return createPortal(
    <div
      onWheel={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      className="fixed inset-0 bg-[#030712] z-[9999] flex flex-col font-mono text-xs select-none w-screen h-screen overflow-hidden top-0 left-0 right-0 bottom-0"
    >
      {/* Header Bar */}
      <div className="h-14 bg-[#070E1B] border-b border-[#102A45] px-6 flex items-center justify-between z-20 shadow-xl shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-[#00D9FF]/10 border border-[#00D9FF]/40 flex items-center justify-center text-[#00D9FF]">
            <Building2 className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#F1F5F9] text-sm tracking-wider uppercase">
                FULLSCREEN GEO INTELLIGENCE CANVAS (INDIA SCOPE)
              </span>
              <span className="bg-[#00D9FF]/10 text-[#00D9FF] border border-[#00D9FF]/30 text-[9px] px-1.5 py-0.2 rounded font-bold">
                LIVE SPATIAL DATA
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-sans">
              Chandigarh Police Cyber Crime Cell spatial tracking map with smooth 100% viewport zoom across India.
            </p>
          </div>
        </div>

        {/* Quick View Scope Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setMapCenter(CHANDIGARH_CENTER);
              setMapZoom(12);
            }}
            className="px-3 py-1.5 bg-[#071120] hover:bg-[#00D9FF]/20 border border-[#102A45] hover:border-[#00D9FF]/40 text-[#00D9FF] font-bold rounded-lg transition-all cursor-pointer text-xs"
          >
            📍 Chandigarh Default
          </button>
          <button
            onClick={() => {
              setMapCenter(INDIA_CENTER);
              setMapZoom(5);
            }}
            className="px-3 py-1.5 bg-[#071120] hover:bg-[#00D9FF]/20 border border-[#102A45] hover:border-[#00D9FF]/40 text-[#00D9FF] font-bold rounded-lg transition-all cursor-pointer text-xs flex items-center gap-1"
          >
            <Globe className="w-3.5 h-3.5" /> India Full View
          </button>
          <button
            onClick={() => setFullscreenMapOpen(false)}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#FF3B4E] hover:bg-[#FF3B4E]/90 text-white font-bold rounded-lg transition-all shadow-lg shadow-[#FF3B4E]/20 cursor-pointer ml-2"
          >
            <X className="w-4 h-4" /> Close Fullscreen Map
          </button>
        </div>
      </div>

      {/* Map Canvas */}
      <div className="flex-1 w-full h-full relative overflow-hidden bg-[#030712]">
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

          {/* Dotted Movement Path Polylines */}
          {activeLayers.movementPath && (
            <>
              <Polyline positions={pathConfirmed} pathOptions={{ color: '#FF3B4E', weight: 2.5, opacity: 0.9 }} />
              <Polyline positions={pathPossible} pathOptions={{ color: '#00D9FF', weight: 2, dashArray: '6, 6', opacity: 0.85 }} />
            </>
          )}

          {/* Density Heatmap Clusters */}
          {activeLayers.heatMap && (
            <>
              <CircleMarker center={[30.7333, 76.7794]} radius={45} pathOptions={{ fillColor: '#00D9FF', fillOpacity: 0.14, stroke: false }} />
              <CircleMarker center={[28.6280, 77.3649]} radius={40} pathOptions={{ fillColor: '#00D9FF', fillOpacity: 0.12, stroke: false }} />
              <CircleMarker center={[19.0760, 72.8777]} radius={50} pathOptions={{ fillColor: '#00D9FF', fillOpacity: 0.16, stroke: false }} />
            </>
          )}

          {/* Markers */}
          {waypoints.map((wp) => (
            <Marker
              key={wp.id}
              position={wp.coords}
              icon={createCustomIcon(wp.label, wp.timestamp, wp.category, wp.subDetails)}
              eventHandlers={{
                click: () => {
                  setSelectedItem({
                    type: 'LOCATION',
                    data: { name: wp.label, lat: wp.coords[0], lng: wp.coords[1], entities: [wp.id], evidenceIds: ['EVIDENCE-GEO-001'] },
                  });
                },
              }}
            >
              <Popup>
                <div className="font-mono text-xs space-y-1 p-1">
                  <div className="font-bold text-[#00D9FF]">{wp.label}</div>
                  <div className="text-[10px] text-slate-300">{wp.subDetails}</div>
                  <div className="text-[10px] text-slate-400">Timestamp: {wp.timestamp}</div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>

        {/* Left Floating Panels inside Fullscreen Modal */}
        <div className="absolute top-4 left-4 z-[400] space-y-3 w-64 max-h-[calc(100vh-6rem)] overflow-y-auto pr-1">
          <div className="bg-[#040914]/90 backdrop-blur border border-[#102A45] rounded-xl overflow-hidden shadow-2xl">
            <button
              onClick={() => setIsLayersOpen(!isLayersOpen)}
              className="w-full px-3.5 py-2.5 flex items-center justify-between font-bold text-slate-200 text-xs border-b border-[#102A45]/60 cursor-pointer"
            >
              <span className="flex items-center gap-2 uppercase tracking-wider text-[11px]">
                <Layers className="w-3.5 h-3.5 text-[#00D9FF]" /> MAP LAYERS
              </span>
              {isLayersOpen ? <ChevronUp className="w-3.5 h-3.5 text-slate-400" /> : <ChevronDown className="w-3.5 h-3.5 text-slate-400" />}
            </button>

            {isLayersOpen && (
              <div className="p-3 space-y-2 text-[11px]">
                {[
                  { key: 'crimeScene' as const, label: 'Crime Scene', icon: '🔴' },
                  { key: 'cellTowers' as const, label: 'Cell Towers', icon: '🟢' },
                  { key: 'deviceLocations' as const, label: 'Device Locations', icon: '🔵' },
                  { key: 'bankTransactions' as const, label: 'Bank Transactions', icon: '🟠' },
                  { key: 'ipActivity' as const, label: 'IP Activity', icon: '🟣' },
                  { key: 'movementPath' as const, label: 'Movement Path', icon: '─' },
                  { key: 'heatMap' as const, label: 'Heat Map', icon: '🔷' },
                ].map((layer) => (
                  <label key={layer.key} className="flex items-center justify-between text-slate-300 cursor-pointer hover:text-white transition-all">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px]">{layer.icon}</span>
                      <span>{layer.label}</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={activeLayers[layer.key]}
                      onChange={() => toggleLayer(layer.key)}
                      className="rounded accent-[#00D9FF] bg-[#060B14] border-[#102A45] cursor-pointer"
                    />
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Right Controls */}
        <div className="absolute bottom-4 right-4 z-[400] flex flex-col items-center gap-2">
          <div className="bg-[#040914]/90 backdrop-blur p-1 rounded-xl border border-[#102A45] shadow-2xl flex flex-col gap-1">
            <button onClick={() => setMapZoom((z) => Math.min(z + 1, 18))} className="p-2 text-slate-300 hover:text-[#00D9FF] rounded-lg">
              <Plus className="w-4 h-4" />
            </button>
            <button onClick={() => setMapZoom((z) => Math.max(z - 1, 4))} className="p-2 text-slate-300 hover:text-[#00D9FF] rounded-lg">
              <Minus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};
