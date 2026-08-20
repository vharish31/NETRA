export type DomainType = 'CDR' | 'IPDR' | 'BANKING' | 'SOCIAL' | 'CYBER' | 'GEO';

export type EntityType = 'PERSON' | 'PHONE' | 'BANK_ACCOUNT' | 'IP_ADDRESS' | 'DEVICE' | 'SOCIAL_ACCOUNT' | 'LOCATION' | 'VEHICLE' | 'CASE_FILE';

export type EntityNetworkRole = 'BRIDGE_ENTITY' | 'HUB' | 'TARGET' | 'ASSOCIATE' | 'FACILITATOR' | 'SUSPECT';

export type LeadPriority = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW';

export type LeadStatus = 'ACTIVE' | 'UNDER_REVIEW' | 'VERIFIED' | 'DISMISSED';

export type AnomalyCategory = 'COMMUNICATION' | 'FINANCIAL' | 'NETWORK' | 'GEO' | 'CYBER';

export type EvidenceStatus = 'INGESTED' | 'HASH_VERIFIED' | 'NORMALIZED' | 'ANALYZED' | 'CORRELATED';

export interface EvidenceItem {
  id: string;
  type: DomainType;
  source: string;
  relatedEntity: string;
  timestamp: string;
  hash: string;
  status: EvidenceStatus;
  rawPayload: Record<string, any>;
  normalizedData: Record<string, any>;
  provenance: {
    ingestedAt: string;
    verifiedAt: string;
    normalizedAt: string;
    analyzedAt: string;
    correlatedAt: string;
  };
}

export interface Entity {
  id: string;
  name: string;
  type: EntityType;
  role: EntityNetworkRole;
  identifiers: {
    phone?: string;
    bankAcc?: string;
    ip?: string;
    deviceId?: string;
    socialHandle?: string;
    location?: string;
  };
  connectedEntitiesCount: number;
  connectedClustersCount: number;
  supportingEvidenceCount: number;
  correlationConfidence: number; // percentage e.g. 92
  riskScore: number; // 0 to 100
  summary: string;
  whyPrioritized: string[];
}

export interface TimelineEvent {
  id: string;
  timestamp: string;
  domain: DomainType;
  title: string;
  description: string;
  primaryEntityId: string;
  secondaryEntityId?: string;
  value?: string;
  location?: string;
  evidenceId: string;
  relatedEventIds: string[];
}

export interface MovementWaypoint {
  id: string;
  sequence: number;
  timestamp: string;
  locationName: string;
  coordinates: [number, number]; // [lat, lng]
  sourceType: 'CELL_TOWER' | 'ANPR_CAMERA' | 'ATM_TRANSACTION' | 'IPDR_LOGIN' | 'HOTEL_CHECKIN';
  sourceDetails: string;
  distanceFromLastKm: number;
  durationFromLastMins: number;
  calculatedSpeedKmh: number;
  evidenceRef: string;
  riskFlag?: string;
  description: string;
}

export interface NetworkNode {
  id: string;
  label: string;
  type: EntityType;
  role: EntityNetworkRole;
  cluster: string;
  degree: number;
  riskScore: number;
  x?: number;
  y?: number;
}

export interface NetworkEdge {
  id: string;
  source: string;
  target: string;
  relation: 'CALLED' | 'TRANSFERRED' | 'CONNECTED' | 'ASSOCIATED' | 'SHARED_IP' | 'USED_DEVICE' | 'LOCATED_NEAR' | 'NAMED_IN_CASE' | 'MULE_BANK' | 'USED_VEHICLE';
  weight: number;
  timestamp: string;
  evidenceId: string;
}

export interface FinancialTransaction {
  id: string;
  txId: string;
  fromAccount: string;
  toAccount: string;
  amount: number;
  currency: string;
  timestamp: string;
  bankName: string;
  flaggedAnomaly?: string;
  evidenceId: string;
}

export interface CommunicationLog {
  id: string;
  caller: string;
  receiver: string;
  durationSeconds: number;
  timestamp: string;
  cellTowerId: string;
  locationName: string;
  isBurst: boolean;
  evidenceId: string;
}

export interface SocialLog {
  id: string;
  account: string;
  platform: string;
  activityType: 'POST' | 'LOGIN' | 'DIRECT_MESSAGE' | 'FILE_SHARE' | 'KEYWORD_MATCH';
  timestamp: string;
  ipAddress: string;
  location: string;
  rawPayload: string;
  analyticalObservation: string;
  evidenceId: string;
}

export interface Correlation {
  id: string;
  title: string;
  confidence: number;
  domains: DomainType[];
  entitiesInvolved: string[];
  supportingEvidenceIds: string[];
  explanation: string;
  eventSequence: string[];
  detectedAt: string;
}

export interface Anomaly {
  id: string;
  category: AnomalyCategory;
  title: string;
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  confidence: number;
  entityId: string;
  timestamp: string;
  whyFlagged: string;
  statisticalMetrics: string;
  supportingEvidenceIds: string[];
  status: 'UNRESOLVED' | 'REVIEWED' | 'ACTIONED';
}

export interface Lead {
  id: string;
  title: string;
  targetEntityId: string;
  priority: LeadPriority;
  confidence: number;
  role: EntityNetworkRole;
  supportingEvidenceIds: string[];
  whyPrioritized: string[];
  status: LeadStatus;
  assignedInvestigator: string;
  createdAt: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  investigatorId: string;
  action: 'VIEWED' | 'SEARCHED' | 'STATUS_CHANGED' | 'EXPORTED' | 'REPORT_GENERATED' | 'FILTERED';
  target: string;
  caseId: string;
  status: 'SUCCESS' | 'WARNING' | 'DENIED';
  details?: string;
}

export type SelectedContextItem =
  | { type: 'ENTITY'; data: Entity }
  | { type: 'EVIDENCE'; data: EvidenceItem }
  | { type: 'TIMELINE_EVENT'; data: TimelineEvent }
  | { type: 'NETWORK_NODE'; data: NetworkNode }
  | { type: 'LOCATION'; data: { name: string; lat: number; lng: number; entities: string[]; evidenceIds: string[] } }
  | { type: 'ANOMALY'; data: Anomaly }
  | { type: 'LEAD'; data: Lead }
  | null;
