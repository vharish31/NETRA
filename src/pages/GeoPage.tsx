import React, { useState, useEffect } from 'react';
import { useInvestigationStore } from '../store/useInvestigationStore';
import { FullscreenMapModal } from '../components/geo/FullscreenMapModal';
import { MapContainer, TileLayer, Marker, Popup, Polyline, CircleMarker, useMap } from 'react-leaflet';
import {
  Search,
  Maximize2,
  Globe,
  Building2,
} from 'lucide-react';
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

export const GeoPage: React.FC = () => {
  const {
    geoState,
    setGeoSearchQuery,
    setGeoSelectedMarker,
    setFullscreenMapOpen,
    setSelectedItem,
  } = useInvestigationStore();

  const [activeDomainFilter, setActiveDomainFilter] = useState<'ALL' | 'CDR' | 'IPDR' | 'FINANCIAL' | 'SOCIAL' | 'HIGH_PRIORITY'>('ALL');

  // Full India map center and zoom for embedded view
  const indiaCenter: [number, number] = [22.5937, 78.9629];
  const indiaZoom = 5;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFullscreenMapOpen(true);
  };

  // Custom DivIcon Builder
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

    const selectedRing = isSelected ? `box-shadow: 0 0 15px ${borderColor}; border-width: 2px; transform: scale(1.15);` : '';

    return L.divIcon({
      className: 'custom-leaflet-marker',
      html: `
        <div style="position: relative; display: flex; items-center; justify-content: center;">
          ${category === 'HIGH_PRIORITY' ? `<div style="position: absolute; width: 28px; height: 28px; border-radius: 4px; border: 1px solid #FF3B4E; opacity: 0.6;" class="${pulseClass}"></div>` : ''}
          <div style="background: #060B14; border: 1px solid ${borderColor}; ${selectedRing} padding: 2px 6px; border-radius: 4px; color: #F1F5F9; font-family: 'JetBrains Mono', monospace; font-size: 9px; font-weight: bold; white-space: nowrap; display: flex; items-center; gap: 4px; backdrop-filter: blur(4px);">
            <span style="width: 6px; height: 6px; border-radius: 50%; background: ${borderColor};"></span>
            ${label}
          </div>
        </div>
      `,
      iconSize: [80, 24],
      iconAnchor: [40, 12],
    });
  };

  const indianMarkers = [
    {
      id: 'NODE-17',
      label: 'Chandigarh Sector 17 (Node 17)',
      lat: 30.7333,
      lng: 76.7794,
      category: 'HIGH_PRIORITY' as const,
      domain: 'HIGH_PRIORITY',
      details: 'Sector 17 Cyber Crime Cell Zone • Unknown Node 17',
      riskScore: 94,
    },
    {
      id: 'MUMBAI-CELL',
      label: 'Mumbai BKC Escrow Node',
      lat: 19.0760,
      lng: 72.8777,
      category: 'FINANCIAL' as const,
      domain: 'FINANCIAL',
      details: 'BKC Financial Escrow Routing Node',
      riskScore: 92,
    },
    {
      id: 'BLR-NODE',
      label: 'Bengaluru IP Node',
      lat: 12.9716,
      lng: 77.5946,
      category: 'DIGITAL' as const,
      domain: 'IPDR',
      details: '198.51.100.17 TLS Exfiltration Gateway',
      riskScore: 96,
    },
    {
      id: 'MOHALI-NODE',
      label: 'Mohali Phase 7 Node',
      lat: 30.7046,
      lng: 76.7179,
      category: 'FINANCIAL' as const,
      domain: 'FINANCIAL',
      details: 'PNB Originating Transfer Node • Mohali Phase 7',
      riskScore: 82,
    },
    {
      id: 'PANCHKULA-CELL',
      label: 'Panchkula Sector 5 Node',
      lat: 30.6942,
      lng: 76.8606,
      category: 'EVENT' as const,
      domain: 'CDR',
      details: 'Dispersal Mule Node • Panchkula Sector 5',
      riskScore: 78,
    },
    {
      id: 'JAMTARA-FRAUD',
      label: 'Jamtara Cluster',
      lat: 23.9628,
      lng: 86.8016,
      category: 'HIGH_PRIORITY' as const,
      domain: 'HIGH_PRIORITY',
      details: 'Flagged Phishing Source Cluster',
      riskScore: 98,
    },
  ];

  const filteredMarkers = indianMarkers.filter(
    (m) => activeDomainFilter === 'ALL' || m.domain === activeDomainFilter
  );

  const nationalConnections = [
    { id: 'PATH-CHD-MUM', from: [30.7333, 76.7794], to: [19.0760, 72.8777], color: '#FFB020', dashArray: '6, 6' },
    { id: 'PATH-CHD-BLR', from: [30.7333, 76.7794], to: [12.9716, 77.5946], color: '#00D9FF', dashArray: '4, 4' },
    { id: 'PATH-MOH-CHD', from: [30.7046, 76.7179], to: [30.7333, 76.7794], color: '#19C37D', dashArray: undefined },
    { id: 'PATH-CHD-PAN', from: [30.7333, 76.7794], to: [30.6942, 76.8606], color: '#7C5CFF', dashArray: '4, 4' },
    { id: 'PATH-CHD-JAM', from: [30.7333, 76.7794], to: [23.9628, 86.8016], color: '#FF3B4E', dashArray: '6, 6' },
  ];

  const handleMarkerClick = (m: typeof indianMarkers[0]) => {
    setGeoSelectedMarker(m.id);
    setSelectedItem({
      type: 'LOCATION',
      data: { name: m.label, lat: m.lat, lng: m.lng, entities: [m.id], evidenceIds: ['EVIDENCE-GEO-00055'] },
    });
    setFullscreenMapOpen(true);
  };

  return (
    <div className="space-y-4 max-w-7xl mx-auto font-mono text-xs select-none relative">
      {/* Fullscreen Map Modal Popup */}
      <FullscreenMapModal />

      {/* Header Bar */}
      <div className="bg-[#0A1220] border border-[#162032] p-4 rounded-lg flex flex-col md:flex-row justify-between md:items-center gap-4 shadow-md">
        <div>
          <div className="flex items-center gap-2 text-[#00D9FF] font-bold uppercase tracking-wider">
            <Building2 className="w-4 h-4 text-[#147DFF]" /> CHANDIGARH POLICE CYBER CRIME CELL — GEO MAP
          </div>
          <p className="text-slate-400 font-sans text-xs mt-0.5">
            Click anywhere on the map to open the full-screen Indian cybercrime intelligence popup modal with smooth 100% viewport zoom.
          </p>
        </div>

        {/* Location Search & Fullscreen Trigger */}
        <div className="flex items-center gap-2">
          <form onSubmit={handleSearchSubmit} className="relative flex items-center">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5" />
            <input
              type="text"
              value={geoState.searchQuery}
              onChange={(e) => setGeoSearchQuery(e.target.value)}
              placeholder="Search region (Sector 17, Sector 35, Mohali)..."
              className="bg-[#060B14] border border-[#162032] focus:border-[#00D9FF] rounded pl-8 pr-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 outline-none w-72"
            />
          </form>

          <button
            onClick={() => setFullscreenMapOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#147DFF] hover:bg-[#147DFF]/90 text-white font-bold rounded transition-all shadow-lg shadow-[#147DFF]/20 cursor-pointer"
            title="Open Full Map of India in Pop Up Full Screen Mode"
          >
            <Maximize2 className="w-3.5 h-3.5" /> Open Fullscreen Map Popup
          </button>
        </div>
      </div>

      {/* Domain Filters & Tactical HUD Bar */}
      <div className="bg-[#0A1220] border border-[#162032] p-4 rounded-lg space-y-3 shadow-md">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3 pb-3 border-b border-[#162032]">
          {/* Domain Filter Buttons */}
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-slate-400 font-bold mr-1">CHANDIGARH FILTERS:</span>
            {(['ALL', 'CDR', 'IPDR', 'FINANCIAL', 'SOCIAL', 'HIGH_PRIORITY'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveDomainFilter(filter)}
                className={`px-2.5 py-1 rounded text-[10px] font-bold border transition-all ${
                  activeDomainFilter === filter
                    ? 'bg-[#147DFF] text-white border-[#147DFF]'
                    : 'bg-[#060B14] text-slate-400 border-[#162032] hover:bg-[#101A2B]'
                }`}
              >
                {filter.replace('_', ' ')}
              </button>
            ))}
          </div>

          {/* Tactical Overlay HUD Bar */}
          <div className="flex items-center gap-4 text-[10px] text-slate-400 bg-[#060B14] px-3 py-1.5 rounded border border-[#162032]">
            <div>TRICITY NODES: <span className="text-[#00D9FF] font-bold">06 METROS</span></div>
            <div>CONNECTIONS: <span className="text-[#7C5CFF] font-bold">05 PATHS</span></div>
            <div>JURISDICTION: <span className="text-[#FFB020] font-bold">CHANDIGARH POLICE</span></div>
          </div>
        </div>

        {/* Embedded Leaflet CartoDB Map Container - Clicking triggers Full Indian Map Popup */}
        <div
          onClick={() => setFullscreenMapOpen(true)}
          className="w-full h-[480px] rounded-lg overflow-hidden border border-[#162032] relative cursor-pointer group bg-[#060B14]"
        >
          <div className="absolute top-3 right-3 bg-[#060B14]/90 border border-[#147DFF] px-3.5 py-1.5 rounded text-xs text-[#00D9FF] z-20 font-bold group-hover:bg-[#147DFF] group-hover:text-white transition-all shadow-xl">
            Click Map for Full India Fullscreen Popup ⤢
          </div>

          <MapContainer
            center={indiaCenter}
            zoom={indiaZoom}
            scrollWheelZoom={false}
            className="w-full h-full"
            style={{ width: '100%', height: '100%', backgroundColor: '#060B14' }}
          >
            {/* CartoDB Dark Matter Tile Layer */}
            <TileLayer
              attribution='&copy; <a href="https://carto.com/attributions">CARTO</a>'
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              maxZoom={19}
              subdomains="abcd"
            />
            <MapController center={indiaCenter} zoom={indiaZoom} />

            {/* National Inter-State Connection Polylines */}
            {nationalConnections.map((path) => (
              <Polyline
                key={path.id}
                positions={[path.from as [number, number], path.to as [number, number]]}
                pathOptions={{
                  color: path.color,
                  weight: 2,
                  dashArray: path.dashArray,
                  opacity: 0.8,
                }}
              />
            ))}

            {/* Custom Indian Markers */}
            {filteredMarkers.map((m) => {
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
    </div>
  );
};
