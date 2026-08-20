import { create } from 'zustand';
import type {
  SelectedContextItem,
  LeadStatus,
  Lead,
  Anomaly,
  EvidenceItem,
  Entity,
  AuditLogEntry,
} from '../types/investigation';
import {
  MOCK_LEADS,
  MOCK_ANOMALIES,
  MOCK_EVIDENCE,
  MOCK_ENTITIES,
  MOCK_AUDIT_LOGS,
} from '../data/syntheticDataset';

interface GeoState {
  searchQuery: string;
  selectedMarkerId: string | null;
  isFullscreenModalOpen: boolean;
  center: [number, number];
  zoom: number;
  activeLayers: {
    evidence: boolean;
    entity: boolean;
    event: boolean;
  };
}

interface InvestigationStore {
  activeTab: number;
  selectedItem: SelectedContextItem;
  leads: Lead[];
  anomalies: Anomaly[];
  evidence: EvidenceItem[];
  entities: Entity[];
  auditLogs: AuditLogEntry[];
  geoState: GeoState;
  globalSearchQuery: string;

  // Actions
  setActiveTab: (tab: number) => void;
  setSelectedItem: (item: SelectedContextItem) => void;
  updateLeadStatus: (leadId: string, status: LeadStatus) => void;
  addAuditLog: (action: AuditLogEntry['action'], target: string, details?: string) => void;
  setGlobalSearchQuery: (query: string) => void;

  // Geo map actions
  setGeoSearchQuery: (query: string) => void;
  setGeoCenterAndZoom: (center: [number, number], zoom: number) => void;
  setGeoSelectedMarker: (markerId: string | null) => void;
  setFullscreenMapOpen: (open: boolean) => void;
  toggleGeoLayer: (layer: 'evidence' | 'entity' | 'event') => void;

  // Jump helper to switch tab + select item
  selectAndNavigate: (item: SelectedContextItem, tabNumber?: number) => void;
}

export const useInvestigationStore = create<InvestigationStore>((set, get) => ({
  activeTab: 1, // Default: Overview
  selectedItem: {
    type: 'ENTITY',
    data: MOCK_ENTITIES[0], // Default: Unknown Node 17
  },
  leads: MOCK_LEADS,
  anomalies: MOCK_ANOMALIES,
  evidence: MOCK_EVIDENCE,
  entities: MOCK_ENTITIES,
  auditLogs: MOCK_AUDIT_LOGS,
  globalSearchQuery: '',

  geoState: {
    searchQuery: 'Sector 62, Cyber Hub, Noida',
    selectedMarkerId: 'NODE-17',
    isFullscreenModalOpen: false,
    center: [28.6280, 77.3649],
    zoom: 13,
    activeLayers: {
      evidence: true,
      entity: true,
      event: true,
    },
  },

  setActiveTab: (tab) => {
    set({ activeTab: tab });
  },

  setSelectedItem: (item) => {
    set({ selectedItem: item });
    if (item) {
      const targetName =
        item.type === 'ENTITY'
          ? item.data.name
          : item.type === 'EVIDENCE'
          ? item.data.id
          : item.type === 'TIMELINE_EVENT'
          ? item.data.title
          : item.type === 'NETWORK_NODE'
          ? item.data.label
          : item.type === 'ANOMALY'
          ? item.data.title
          : item.type === 'LEAD'
          ? item.data.id
          : item.data.name;

      get().addAuditLog('VIEWED', targetName, `Selected ${item.type} in context panel`);
    }
  },

  updateLeadStatus: (leadId, status) => {
    set((state) => ({
      leads: state.leads.map((l) => (l.id === leadId ? { ...l, status } : l)),
    }));
    get().addAuditLog('STATUS_CHANGED', leadId, `Updated lead status to ${status}`);
  },

  addAuditLog: (action, target, details) => {
    const newEntry: AuditLogEntry = {
      id: `AUD-${Date.now().toString().slice(-4)}`,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
      investigatorId: 'INVESTIGATOR-07',
      action,
      target,
      caseId: 'CASE-2026-047',
      status: 'SUCCESS',
      details,
    };
    set((state) => ({
      auditLogs: [newEntry, ...state.auditLogs],
    }));
  },

  setGlobalSearchQuery: (query) => {
    set({ globalSearchQuery: query });
  },

  setGeoSearchQuery: (query) => {
    set((state) => ({
      geoState: { ...state.geoState, searchQuery: query },
    }));
  },

  setGeoCenterAndZoom: (center, zoom) => {
    set((state) => ({
      geoState: { ...state.geoState, center, zoom },
    }));
  },

  setGeoSelectedMarker: (markerId) => {
    set((state) => ({
      geoState: { ...state.geoState, selectedMarkerId: markerId },
    }));
  },

  setFullscreenMapOpen: (open) => {
    set((state) => ({
      geoState: { ...state.geoState, isFullscreenModalOpen: open },
    }));
  },

  toggleGeoLayer: (layer) => {
    set((state) => ({
      geoState: {
        ...state.geoState,
        activeLayers: {
          ...state.geoState.activeLayers,
          [layer]: !state.geoState.activeLayers[layer],
        },
      },
    }));
  },

  selectAndNavigate: (item, tabNumber) => {
    set({ selectedItem: item });
    if (tabNumber) {
      set({ activeTab: tabNumber });
    }
  },
}));
