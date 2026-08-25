import { create } from 'zustand';
import type {
  Entity,
  EvidenceItem,
  TimelineEvent,
  NetworkNode,
  NetworkEdge,
  FinancialTransaction,
  CommunicationLog,
  SocialLog,
  Correlation,
  Anomaly,
  Lead,
  AuditLogEntry,
  SelectedContextItem,
} from '../types/investigation';
import { syntheticDataset } from '../data/syntheticDataset';

export type UserRole = 'ADMIN' | 'DSP' | 'SP';

export interface UserSession {
  username: string;
  role: UserRole;
  officerName: string;
  officerRank: string;
  badgeId: string;
  jurisdiction: string;
}

interface GeoState {
  searchQuery: string;
  selectedMarkerId: string | null;
  activeDomainFilters: string[];
  isFullscreenModalOpen: boolean;
}

interface InvestigationStore {
  // Navigation & Selection
  activeTab: number;
  setActiveTab: (tab: number) => void;
  selectedItem: SelectedContextItem;
  setSelectedItem: (item: SelectedContextItem) => void;
  selectAndNavigate: (item: SelectedContextItem, targetTab?: number) => void;
  globalSearchQuery: string;
  setGlobalSearchQuery: (query: string) => void;

  // Authentication & Role-Based Session
  isAuthenticated: boolean;
  currentUser: UserSession | null;
  login: (username: string, password: string, role: UserRole) => { success: boolean; message?: string };
  logout: () => void;

  // Domain Datasets
  entities: Entity[];
  evidenceItems: EvidenceItem[];
  timelineEvents: TimelineEvent[];
  networkNodes: NetworkNode[];
  networkEdges: NetworkEdge[];
  financialTransactions: FinancialTransaction[];
  communicationLogs: CommunicationLog[];
  socialLogs: SocialLog[];
  correlations: Correlation[];
  anomalies: Anomaly[];
  leads: Lead[];
  auditLogs: AuditLogEntry[];

  // Geo State
  geoState: GeoState;
  setGeoSearchQuery: (query: string) => void;
  setGeoSelectedMarker: (id: string | null) => void;
  toggleGeoDomainFilter: (domain: string) => void;
  setFullscreenMapOpen: (open: boolean) => void;

  // Mutators & Audit Tracing
  updateLeadStatus: (leadId: string, status: Lead['status']) => void;
  updateAnomalyStatus: (anomalyId: string, status: Anomaly['status']) => void;
  addAuditLog: (action: AuditLogEntry['action'], target: string, details?: string) => void;
}

const DEMO_CREDENTIALS: Record<string, { pass: string; role: UserRole; name: string; rank: string; badge: string; jurisdiction: string }> = {
  admin: {
    pass: 'Admin@NETRA2026',
    role: 'ADMIN',
    name: 'Rajesh Malhotra',
    rank: 'SYSTEM ADMINISTRATOR // LEVEL 5',
    badge: 'ADM-001',
    jurisdiction: 'CHANDIGARH HQ',
  },
  dsp_officer: {
    pass: 'DSP@NETRA2026',
    role: 'DSP',
    name: 'Vijay Sharma',
    rank: 'DSP // CYBER CRIME CELL',
    badge: 'CHD-DSP-99',
    jurisdiction: 'CHANDIGARH CELL',
  },
  sp_officer: {
    pass: 'SP@NETRA2026',
    role: 'SP',
    name: 'Kavita Rao',
    rank: 'SUPERINTENDENT OF POLICE',
    badge: 'CHD-SP-01',
    jurisdiction: 'CHANDIGARH POLICE',
  },
};

export const useInvestigationStore = create<InvestigationStore>((set, get) => ({
  // Defaults
  activeTab: 1,
  setActiveTab: (tab) => set({ activeTab: tab }),
  selectedItem: null,
  setSelectedItem: (item) => set({ selectedItem: item }),
  selectAndNavigate: (item, targetTab) => {
    set({ selectedItem: item });
    if (targetTab) set({ activeTab: targetTab });
  },
  globalSearchQuery: '',
  setGlobalSearchQuery: (query) => set({ globalSearchQuery: query }),

  // Authentication State
  isAuthenticated: false,
  currentUser: null,

  login: (username, password, role) => {
    const cleanUser = username.trim().toLowerCase();
    const cred = DEMO_CREDENTIALS[cleanUser];

    if (!cred) {
      return { success: false, message: 'Invalid Officer ID / Username.' };
    }

    if (cred.pass !== password) {
      return { success: false, message: 'Invalid Officer Access Password.' };
    }

    if (cred.role !== role) {
      return { success: false, message: `Access Denied. Account credentials do not possess ${role} authorization level.` };
    }

    const session: UserSession = {
      username: cleanUser,
      role: cred.role,
      officerName: cred.name,
      officerRank: cred.rank,
      badgeId: cred.badge,
      jurisdiction: cred.jurisdiction,
    };

    set({
      isAuthenticated: true,
      currentUser: session,
    });

    get().addAuditLog('VIEWED', 'AUTH_PORTAL', `Officer ${cred.name} (${cred.role}) logged in successfully.`);
    return { success: true };
  },

  logout: () => {
    const user = get().currentUser;
    if (user) {
      get().addAuditLog('STATUS_CHANGED', 'AUTH_PORTAL', `Officer ${user.officerName} logged out.`);
    }
    set({
      isAuthenticated: false,
      currentUser: null,
      activeTab: 1,
      selectedItem: null,
    });
  },

  // Seed Datasets
  entities: syntheticDataset.entities,
  evidenceItems: syntheticDataset.evidenceItems,
  timelineEvents: syntheticDataset.timelineEvents,
  networkNodes: syntheticDataset.networkNodes,
  networkEdges: syntheticDataset.networkEdges,
  financialTransactions: syntheticDataset.financialTransactions,
  communicationLogs: syntheticDataset.communicationLogs,
  socialLogs: syntheticDataset.socialLogs,
  correlations: syntheticDataset.correlations,
  anomalies: syntheticDataset.anomalies,
  leads: syntheticDataset.leads,
  auditLogs: syntheticDataset.auditLogs,

  // Geo State Defaults
  geoState: {
    searchQuery: '',
    selectedMarkerId: null,
    activeDomainFilters: ['CDR', 'IPDR', 'FINANCIAL', 'SOCIAL'],
    isFullscreenModalOpen: false,
  },

  setGeoSearchQuery: (query) =>
    set((state) => ({ geoState: { ...state.geoState, searchQuery: query } })),

  setGeoSelectedMarker: (id) =>
    set((state) => ({ geoState: { ...state.geoState, selectedMarkerId: id } })),

  toggleGeoDomainFilter: (domain) =>
    set((state) => {
      const filters = state.geoState.activeDomainFilters;
      const nextFilters = filters.includes(domain)
        ? filters.filter((d) => d !== domain)
        : [...filters, domain];
      return { geoState: { ...state.geoState, activeDomainFilters: nextFilters } };
    }),

  setFullscreenMapOpen: (open) =>
    set((state) => ({ geoState: { ...state.geoState, isFullscreenModalOpen: open } })),

  // Actions
  updateLeadStatus: (leadId, status) => {
    set((state) => ({
      leads: state.leads.map((l) => (l.id === leadId ? { ...l, status } : l)),
    }));
    get().addAuditLog('STATUS_CHANGED', leadId, `Updated lead status to ${status}`);
  },

  updateAnomalyStatus: (anomalyId, status) => {
    set((state) => ({
      anomalies: state.anomalies.map((a) => (a.id === anomalyId ? { ...a, status } : a)),
    }));
    get().addAuditLog('STATUS_CHANGED', anomalyId, `Updated anomaly status to ${status}`);
  },

  addAuditLog: (action, target, details) => {
    const user = get().currentUser;
    const newEntry: AuditLogEntry = {
      id: `AUDIT-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 19),
      investigatorId: user ? user.badgeId : 'INV-889',
      action,
      target,
      caseId: 'CHD-POLICE-2026-0047',
      status: 'SUCCESS',
      details,
    };
    set((state) => ({ auditLogs: [newEntry, ...state.auditLogs] }));
  },
}));
