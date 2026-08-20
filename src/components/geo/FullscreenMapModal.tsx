import React, { useEffect } from 'react';
import { useInvestigationStore } from '../../store/useInvestigationStore';
import { MapContainer, TileLayer, Marker, Popup, Polyline, CircleMarker, useMap } from 'react-leaflet';
import { X, MapPin, Globe, ShieldAlert, Activity } from 'lucide-react';
import L from 'leaflet';

// Helper component to center and invalidate map size for smooth 100% viewport zoom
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

export const FullscreenMapModal: React.FC = () => {
  const {
    geoState,
    setFullscreenMapOpen,
    setGeoSelectedMarker,
    setSelectedItem,
  } = useInvestigationStore();

  if (!geoState.isFullscreenModalOpen) return null;

  // Center on Full Map of India
  const indiaCenter: [number, number] = [22.5937, 78.9629];
  const indiaZoom = 5;

  // Custom DivIcon Marker Builder
  const createCustomIcon = (label: string, category: 'DIGITAL' | 'FINANCIAL' | 'EVENT' | 'HIGH_PRIORITY', isSelected: boolean) => {
    let borderColor = '#00D9FF';
    let pulseClass = '';

    if (category === 'HIGH_PRIORITY') {
      borderColor = '#FF3B4E';
      pulseClass = 'animate-ping';
    } else if (category === 'FINANCIAL') {
      borderColor = '#FFB020';
    } else if (category === 'EVENT') {
      borderColor = '#147DFF';
    }

    const selectedRing = isSelected ? `box-shadow: 0 0 18px ${borderColor}; border-width: 2px; transform: scale(1.2);` : '';

    return L.divIcon({
      className: 'custom-leaflet-marker',
      html: `
        <div style="position: relative; display: flex; items-center; justify-content: center;">
          ${category === 'HIGH_PRIORITY' ? `<div style="position: absolute; width: 32px; height: 32px; border-radius: 4px; border: 1px solid #FF3B4E; opacity: 0.6;" class="${pulseClass}"></div>` : ''}
          <div style="background: #060B14; border: 1px solid ${borderColor}; ${selectedRing} padding: 3px 8px; border-radius: 4px; color: #F1F5F9; font-family: 'JetBrains Mono', monospace; font-size: 10px; font-weight: bold; white-space: nowrap; display: flex; items-center; gap: 5px; backdrop-filter: blur(6px); shadow: 0 4px 12px rgba(0,0,0,0.8);">
            <span style="width: 7px; height: 7px; border-radius: 50%; background: ${borderColor};"></span>
            ${label}
          </div>
        </div>
      `,
      iconSize: [110, 28],
      iconAnchor: [55, 14],
    });
  };

  // Chandigarh Police Nationwide & Tricity Threat Intelligence Nodes
  const indianMarkers = [
    {
      id: 'NODE-17',
      label: 'Chandigarh Sector 17 (Unknown Node 17)',
      lat: 30.7333,
      lng: 76.7794,
      category: 'HIGH_PRIORITY' as const,
      details: 'Sector 17 Cyber Crime Cell Zone • Primary Suspect Terminal',
      riskScore: 94,
    },
    {
      id: 'MUMBAI-CELL',
      label: 'Mumbai BKC Escrow (BANK-ACC-008)',
      lat: 19.0760,
      lng: 72.8777,
      category: 'FINANCIAL' as const,
      details: 'Pass-Through Escrow Routing • BKC Financial Hub',
      riskScore: 92,
    },
    {
      id: 'BLR-NODE',
      label: 'Bengaluru IPDR Gateway (IP-NODE-17)',
      lat: 12.9716,
      lng: 77.5946,
      category: 'DIGITAL' as const,
      details: '198.51.100.17 TLS Exfiltration Gateway',
      riskScore: 96,
    },
    {
      id: 'MOHALI-NODE',
      label: 'Mohali Phase 7 (Arun Kumar)',
      lat: 30.7046,
      lng: 76.7179,
      category: 'FINANCIAL' as const,
      details: 'PNB Originating Transfer Node • Mohali Phase 7',
      riskScore: 82,
    },
    {
      id: 'PANCHKULA-CELL',
      label: 'Panchkula Sector 5 Node (Ravi)',
      lat: 30.6942,
      lng: 76.8606,
      category: 'EVENT' as const,
      details: 'Dispersal Mule Node • Panchkula Sector 5',
      riskScore: 78,
    },
    {
      id: 'JAMTARA-FRAUD',
      label: 'Jamtara Phishing Source Cluster',
      lat: 23.9628,
      lng: 86.8016,
      category: 'HIGH_PRIORITY' as const,
      details: 'Flagged Cyber Reconnaissance Source',
      riskScore: 98,
    },
  ];

  // National Inter-State Connection Polylines
  const nationalConnections = [
    { id: 'PATH-CHD-MUM', from: [30.7333, 76.7794], to: [19.0760, 72.8777], color: '#FFB020', dashArray: '6, 6', label: 'IMPS WIRE ₹48,500' },
    { id: 'PATH-CHD-BLR', from: [30.7333, 76.7794], to: [12.9716, 77.5946], color: '#00D9FF', dashArray: '4, 4', label: 'TLS EXFILTRATION' },
    { id: 'PATH-MOH-CHD', from: [30.7046, 76.7179], to: [30.7333, 76.7794], color: '#19C37D', dashArray: undefined, label: 'TRICITY LOCAL TRANSFER' },
    { id: 'PATH-CHD-PAN', from: [30.7333, 76.7794], to: [30.6942, 76.8606], color: '#7C5CFF', dashArray: '4, 4', label: 'DISPERSAL ROUTE' },
    { id: 'PATH-CHD-JAM', from: [30.7333, 76.7794], to: [23.9628, 86.8016], color: '#FF3B4E', dashArray: '6, 6', label: 'PHISHING LINK' },
  ];

  const handleMarkerClick = (m: typeof indianMarkers[0]) => {
    setGeoSelectedMarker(m.id);
    setSelectedItem({
      type: 'LOCATION',
      data: { name: m.label, lat: m.lat, lng: m.lng, entities: [m.id], evidenceIds: ['EVIDENCE-GEO-00055'] },
    });
  };

  return (
    <div className="fixed inset-0 bg-[#060B14] z-50 flex flex-col font-mono text-xs select-none w-screen h-screen overflow-hidden">
      {/* Top Fullscreen Header Bar */}
      <div className="h-14 bg-[#0A1220] border-b border-[#162032] px-6 flex items-center justify-between z-20 shadow-xl shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-[#147DFF]/20 border border-[#147DFF] flex items-center justify-center text-[#147DFF]">
            <Globe className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-[#F1F5F9] text-sm tracking-wider uppercase">
                CHANDIGARH POLICE CYBER CRIME CELL — SPATIAL CANVAS
              </span>
              <span className="bg-[#19C37D]/10 text-[#19C37D] border border-[#19C37D]/30 text-[9px] px-1.5 py-0.2 rounded font-bold">
                FULL VIEWPORT ZOOM
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-sans">
              Pan-India digital evidence map tracking inter-state cyber fraud across Chandigarh Sector 17, Mohali, Panchkula, and national hubs.
            </p>
          </div>
        </div>

        {/* HUD Stats & Actions */}
        <div className="flex items-center gap-6">
          <div className="hidden lg:flex items-center gap-4 text-[10px] bg-[#060B14] px-3 py-1.5 rounded border border-[#162032]">
            <div>TRICITY & METRO NODES: <span className="text-[#00D9FF] font-bold">06 NODES</span></div>
            <div>CONNECTIONS: <span className="text-[#7C5CFF] font-bold">05 PATHS</span></div>
            <div>JURISDICTION: <span className="text-[#FFB020] font-bold">CHANDIGARH POLICE</span></div>
          </div>

          <button
            onClick={() => setFullscreenMapOpen(false)}
            className="flex items-center gap-1.5 px-4 py-2 bg-[#FF3B4E] hover:bg-[#FF3B4E]/90 text-white font-bold rounded transition-all shadow-lg shadow-[#FF3B4E]/20 cursor-pointer"
          >
            <X className="w-4 h-4" /> Close Fullscreen Map
          </button>
        </div>
      </div>

      {/* Fullscreen Map Area framing the Full Map of India seamlessly */}
      <div className="flex-1 w-full h-full relative overflow-hidden bg-[#060B14]">
        <MapContainer
          center={indiaCenter}
          zoom={indiaZoom}
          scrollWheelZoom={true}
          className="w-full h-full"
          style={{ width: '100%', height: '100%', backgroundColor: '#060B14' }}
        >
          {/* CartoDB Dark Matter Satellite Tiles */}
          <TileLayer
            attribution='&copy; <a href="https://carto.com/attributions">CARTO</a>'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            maxZoom={19}
            subdomains="abcd"
          />
          <MapController center={indiaCenter} zoom={indiaZoom} />

          {/* Activity Cluster Circles for Key Chandigarh & Metro Hubs */}
          <CircleMarker
            center={[30.7333, 76.7794]}
            radius={40}
            pathOptions={{ color: '#FF3B4E', fillColor: '#FF3B4E', fillOpacity: 0.15, weight: 1.5, dashArray: '4, 4' }}
          />
          <CircleMarker
            center={[19.0760, 72.8777]}
            radius={30}
            pathOptions={{ color: '#FFB020', fillColor: '#FFB020', fillOpacity: 0.12, weight: 1.5 }}
          />
          <CircleMarker
            center={[12.9716, 77.5946]}
            radius={30}
            pathOptions={{ color: '#00D9FF', fillColor: '#00D9FF', fillOpacity: 0.12, weight: 1.5 }}
          />

          {/* National Inter-State Connection Polylines */}
          {nationalConnections.map((path) => (
            <Polyline
              key={path.id}
              positions={[path.from as [number, number], path.to as [number, number]]}
              pathOptions={{
                color: path.color,
                weight: 2.5,
                dashArray: path.dashArray,
                opacity: 0.85,
              }}
            />
          ))}

          {/* Custom Nationwide Markers */}
          {indianMarkers.map((m) => {
            const isSelected = geoState.selectedMarkerId === m.id;
            return (
              <Marker
                key={m.id}
                position={[m.lat, m.lng]}
                icon={createCustomIcon(m.label, m.category, isSelected)}
                eventHandlers={{
                  click: () => handleMarkerClick(m),
                }}
              >
                <Popup>
                  <div className="font-mono text-xs space-y-1 p-1">
                    <div className="font-bold text-[#00D9FF]">{m.label}</div>
                    <div className="text-[10px] text-slate-300">{m.details}</div>
                    <div className="text-[10px] text-[#FF3B4E] font-bold">Threat Index: {m.riskScore}/100</div>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>
    </div>
  );
};
