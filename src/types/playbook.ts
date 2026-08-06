export type FieldSource = 'auto' | 'manual';

export interface Field<T> {
  value: T;
  source: FieldSource;
}

export type CriticalityTier = 'P1' | 'P2' | 'P3';

export interface ClassificationRow {
  tier: CriticalityTier;
  criteria: string;
  ackSlaMinutes: number;
  commCadence: string;
  escalationPath: string;
}

export interface TriageStep {
  order: number;
  title: string;
  description: string;
}

export interface EmergencyProtocol {
  id: string;
  title: string;
  description: string;
  command: string;
  warning?: string;
}

export type DiagnosticSystem =
  | 'Splunk'
  | 'CloudWatch'
  | 'Grafana'
  | 'Datadog'
  | 'ServiceNow'
  | 'PagerDuty'
  | 'Kibana';

export interface DiagnosticLink {
  id: string;
  label: string;
  url: string;
  system: DiagnosticSystem;
}

export interface SopRow {
  id: string;
  failureScenario: string;
  rootCause: string;
  mitigationAction: string;
}

export type DependencyType = 'upstream' | 'downstream' | 'database' | 'external-gateway';

export interface DependencyItem {
  id: string;
  name: string;
  type: DependencyType;
  description?: string;
}

export interface OwnershipInfo {
  description: Field<string>;
  businessOwner: Field<string>;
  itOwner: Field<string>;
  onCallTeam: Field<string>;
  onCallContact: Field<string>;
  supportGroup: Field<string>;
  hostingPlatform: Field<string>;
}

export interface PlaybookHeaderInfo {
  appId: Field<string>;
  appName: Field<string>;
  criticalityTier: Field<CriticalityTier>;
  slaTarget: Field<string>;
  rto: Field<string>;
  rpo: Field<string>;
}

export interface Playbook {
  id: string;
  version: number;
  lastSyncedAt: string;
  header: PlaybookHeaderInfo;
  oneLiner: string;
  ownership: OwnershipInfo;
  classificationMatrix: Field<ClassificationRow>[];
  triageSteps: Field<TriageStep[]>;
  emergencyProtocols: Field<EmergencyProtocol[]> | null;
  diagnosticLinks: Field<DiagnosticLink>[];
  sopRows: Field<SopRow>[];
  dependencies: Field<DependencyItem>[];
}
