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
  relatedEventIds?: string[];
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
  relation: string;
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
  activityType: string;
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
  confidence: number; // percentage e.g. 94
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
  status: 'UNRESOLVED' | 'REVIEWED' | 'RESOLVED';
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
  description: string;
  riskFlag?: string;
}

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  investigatorId: string;
  action: 'SEARCHED' | 'EXPORTED' | 'STATUS_CHANGED' | 'VIEWED' | 'REPORT_GENERATED';
  target: string;
  caseId: string;
  status: 'SUCCESS' | 'FAILED';
  details?: string;
}

// Geo Event & Movement Relationship Types
export type GeoEventType =
  | 'CRIME_SCENE'
  | 'CELL_TOWER'
  | 'DEVICE'
  | 'BANK_TRANSACTION'
  | 'IP_ACTIVITY'
  | 'VEHICLE'
  | 'SOCIAL_LOCATION'
  | 'LATEST_LOCATION';

export interface GeoEvent {
  id: string;
  caseId: string;
  entityId: string;
  eventType: GeoEventType;
  latitude: number;
  longitude: number;
  locationName: string;
  timestamp: string;
  sourceType: string;
  sourceId: string;
  confidence: 'HIGH' | 'MEDIUM' | 'LOW';
  verificationStatus: 'CONFIRMED' | 'PENDING' | 'UNVERIFIED';
  metadata: Record<string, any>;
}

export interface MovementRelationship {
  id: string;
  caseId: string;
  fromEventId: string;
  toEventId: string;
  relationshipType: 'CONFIRMED' | 'POSSIBLE' | 'INFERRED';
  certainty: number;
  confidenceScore: number;
  supportingEvidence: string[];
}

export type SelectedItemType =
  | 'ENTITY'
  | 'EVIDENCE'
  | 'EVENT'
  | 'TIMELINE_EVENT'
  | 'NODE'
  | 'NETWORK_NODE'
  | 'EDGE'
  | 'CORRELATION'
  | 'ANOMALY'
  | 'LEAD'
  | 'LOCATION'
  | null;

export type SelectedContextItem = {
  type: SelectedItemType;
  data: any;
} | null;
