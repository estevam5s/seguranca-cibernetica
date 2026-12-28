// ==================== CORE TYPES ====================

export interface User {
  id: string;
  email: string;
  name: string;
  company?: string;
  phone?: string;
  role: UserRole;
  status: UserStatus;
  emailVerified?: boolean;
  createdAt: Date;
  updatedAt: Date;
  lastLoginAt?: Date;
  preferences: UserPreferences;
  subscription?: Subscription;
}

export type UserRole = 'admin' | 'analyst' | 'client' | 'viewer';
export type UserStatus = 'active' | 'inactive' | 'suspended' | 'pending';

export interface UserPreferences {
  theme: 'light' | 'dark' | 'auto';
  language: 'pt-BR' | 'en-US' | 'es-ES';
  notifications: NotificationPreferences;
  dashboard: DashboardPreferences;
}

export interface NotificationPreferences {
  email: boolean;
  push: boolean;
  sms: boolean;
  marketing: boolean;
  security: boolean;
  reports: boolean;
}

export interface DashboardPreferences {
  layout: 'grid' | 'list';
  itemsPerPage: number;
  defaultView: 'overview' | 'reports' | 'vulnerabilities';
}

// ==================== PENTEST & SECURITY ====================

export interface PentestRequest {
  id: string;
  clientId: string;
  type: PentestType;
  scope: PentestScope;
  priority: Priority;
  status: PentestStatus;
  scheduledDate?: Date;
  startDate?: Date;
  completionDate?: Date;
  estimatedHours: number;
  actualHours?: number;
  cost: number;
  assignedAnalysts: string[];
  description: string;
  targets: PentestTarget[];
  methodology: Methodology[];
  compliance: ComplianceFramework[];
  findings: Finding[];
  reports: Report[];
  createdAt: Date;
  updatedAt: Date;
}

export type PentestType = 
  | 'web-application' 
  | 'network' 
  | 'mobile' 
  | 'api' 
  | 'wireless' 
  | 'social-engineering' 
  | 'physical' 
  | 'cloud' 
  | 'iot' 
  | 'scada';

export type PentestStatus = 
  | 'requested' 
  | 'approved' 
  | 'scheduled' 
  | 'in-progress' 
  | 'completed' 
  | 'delivered' 
  | 'cancelled';

export type Priority = 'low' | 'medium' | 'high' | 'critical';

export interface PentestScope {
  ipRanges?: string[];
  domains?: string[];
  applications?: string[];
  mobileApps?: string[];
  apiEndpoints?: string[];
  physicalLocations?: string[];
  employees?: number;
  exclusions?: string[];
  constraints?: string[];
  timeWindows?: TimeWindow[];
}

export interface TimeWindow {
  startTime: string; // HH:MM
  endTime: string;   // HH:MM
  days: ('monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday')[];
  timezone: string;
}

export interface PentestTarget {
  id: string;
  type: 'ip' | 'domain' | 'url' | 'mobile-app' | 'api' | 'physical';
  value: string;
  description?: string;
  priority: Priority;
  status: 'pending' | 'in-progress' | 'completed' | 'failed' | 'excluded';
  findings: string[];
}

export type Methodology = 
  | 'OWASP' 
  | 'NIST' 
  | 'PTES' 
  | 'OSSTMM' 
  | 'ISSAF' 
  | 'OWISAM';

export type ComplianceFramework = 
  | 'ISO-27001' 
  | 'ISO-27002' 
  | 'LGPD' 
  | 'PCI-DSS' 
  | 'HIPAA' 
  | 'SOX' 
  | 'GDPR' 
  | 'SOC2';

// ==================== VULNERABILITIES & FINDINGS ====================

export interface Finding {
  id: string;
  pentestId: string;
  title: string;
  description: string;
  severity: Severity;
  cvssScore?: number;
  cvssVector?: string;
  category: VulnerabilityCategory;
  cweId?: string;
  cveId?: string;
  affected: AffectedAsset[];
  evidence: Evidence[];
  reproduction: ReproductionStep[];
  impact: ImpactAssessment;
  recommendation: Recommendation;
  remediation: RemediationPlan;
  status: FindingStatus;
  assignedTo?: string;
  verifiedBy?: string;
  createdAt: Date;
  updatedAt: Date;
  resolvedAt?: Date;
}

export type Severity = 'info' | 'low' | 'medium' | 'high' | 'critical';

export type FindingStatus = 
  | 'open' 
  | 'confirmed' 
  | 'false-positive' 
  | 'risk-accepted' 
  | 'remediated' 
  | 'verified';

export type VulnerabilityCategory = 
  | 'injection' 
  | 'broken-authentication' 
  | 'sensitive-data-exposure' 
  | 'xml-external-entities' 
  | 'broken-access-control' 
  | 'security-misconfiguration' 
  | 'cross-site-scripting' 
  | 'insecure-deserialization' 
  | 'known-vulnerabilities' 
  | 'insufficient-logging' 
  | 'network-security' 
  | 'cryptographic-failures' 
  | 'software-integrity-failures';

export interface AffectedAsset {
  type: 'application' | 'server' | 'network' | 'database' | 'service';
  name: string;
  identifier: string;
  version?: string;
  location?: string;
}

export interface Evidence {
  id: string;
  type: 'screenshot' | 'code' | 'log' | 'network-capture' | 'file' | 'video';
  filename: string;
  url: string;
  description: string;
  timestamp: Date;
  metadata?: Record<string, any>;
}

export interface ReproductionStep {
  step: number;
  action: string;
  expectedResult?: string;
  actualResult?: string;
  screenshot?: string;
}

export interface ImpactAssessment {
  confidentiality: 'none' | 'partial' | 'complete';
  integrity: 'none' | 'partial' | 'complete';
  availability: 'none' | 'partial' | 'complete';
  businessImpact: string;
  technicalImpact: string;
  likelihood: 'very-low' | 'low' | 'medium' | 'high' | 'very-high';
  exploitability: 'none' | 'difficult' | 'average' | 'easy' | 'automated';
}

export interface Recommendation {
  shortTerm: string[];
  longTerm: string[];
  strategic: string[];
  references: Reference[];
}

export interface RemediationPlan {
  priority: Priority;
  estimatedEffort: string;
  estimatedCost?: number;
  timeline: string;
  responsible: string[];
  steps: RemediationStep[];
  verification: VerificationStep[];
}

export interface RemediationStep {
  step: number;
  description: string;
  responsible: string;
  estimatedTime: string;
  dependencies?: number[];
}

export interface VerificationStep {
  step: number;
  description: string;
  method: 'manual' | 'automated' | 'code-review' | 'documentation';
  expectedOutcome: string;
}

export interface Reference {
  type: 'cve' | 'cwe' | 'owasp' | 'nist' | 'vendor' | 'research' | 'blog';
  title: string;
  url: string;
  description?: string;
}

// ==================== REPORTS ====================

export interface Report {
  id: string;
  pentestId: string;
  type: ReportType;
  format: ReportFormat;
  status: ReportStatus;
  version: string;
  templateId?: string;
  title: string;
  summary: ExecutiveSummary;
  sections: ReportSection[];
  appendices: Appendix[];
  metadata: ReportMetadata;
  generatedAt?: Date;
  deliveredAt?: Date;
  approvedBy?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type ReportType = 
  | 'executive' 
  | 'technical' 
  | 'compliance' 
  | 'remediation' 
  | 'retest' 
  | 'summary';

export type ReportFormat = 'pdf' | 'docx' | 'html' | 'json' | 'csv';

export type ReportStatus = 
  | 'draft' 
  | 'review' 
  | 'approved' 
  | 'delivered' 
  | 'archived';

export interface ExecutiveSummary {
  overview: string;
  keyFindings: string[];
  riskRating: 'low' | 'medium' | 'high' | 'critical';
  recommendations: string[];
  businessImpact: string;
  complianceStatus?: ComplianceStatus[];
}

export interface ComplianceStatus {
  framework: ComplianceFramework;
  status: 'compliant' | 'non-compliant' | 'partially-compliant';
  gaps: string[];
  recommendations: string[];
}

export interface ReportSection {
  id: string;
  title: string;
  content: string;
  order: number;
  includeInToc: boolean;
  pageBreakBefore?: boolean;
  charts?: Chart[];
  tables?: Table[];
  findings?: string[];
}

export interface Chart {
  id: string;
  type: 'bar' | 'pie' | 'line' | 'radar' | 'scatter' | 'heatmap';
  title: string;
  data: ChartData;
  config?: ChartConfig;
}

export interface ChartData {
  labels: string[];
  datasets: ChartDataset[];
}

export interface ChartDataset {
  label: string;
  data: number[];
  backgroundColor?: string[];
  borderColor?: string[];
  borderWidth?: number;
}

export interface ChartConfig {
  responsive: boolean;
  maintainAspectRatio: boolean;
  legend?: {
    display: boolean;
    position: 'top' | 'bottom' | 'left' | 'right';
  };
  tooltips?: {
    enabled: boolean;
    mode: 'single' | 'multiple';
  };
}

export interface Table {
  id: string;
  title: string;
  headers: string[];
  rows: (string | number)[][];
  styling?: TableStyling;
}

export interface TableStyling {
  alternateRows: boolean;
  borderStyle: 'none' | 'light' | 'medium' | 'heavy';
  headerStyle: 'normal' | 'bold' | 'colored';
}

export interface Appendix {
  id: string;
  title: string;
  content: string;
  type: 'raw-data' | 'screenshots' | 'logs' | 'code' | 'documentation';
  order: number;
}

export interface ReportMetadata {
  author: string;
  reviewer?: string;
  approver?: string;
  client: string;
  project: string;
  version: string;
  classification: 'public' | 'internal' | 'confidential' | 'restricted';
  retention: string;
  distribution: string[];
  watermark?: string;
}

// ==================== SUBSCRIPTIONS & BILLING ====================

export interface Subscription {
  id: string;
  userId: string;
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  cancelAtPeriodEnd: boolean;
  canceledAt?: Date;
  trialStart?: Date;
  trialEnd?: Date;
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

export interface SubscriptionPlan {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  interval: 'month' | 'year';
  intervalCount: number;
  features: PlanFeature[];
  limits: PlanLimits;
  active: boolean;
}

export interface PlanFeature {
  name: string;
  description: string;
  included: boolean;
  limit?: number;
}

export interface PlanLimits {
  pentests: number;
  reports: number;
  users: number;
  storage: number; // in GB
  apiCalls: number;
  support: 'community' | 'email' | 'priority' | 'dedicated';
}

export type SubscriptionStatus = 
  | 'incomplete' 
  | 'incomplete_expired' 
  | 'trialing' 
  | 'active' 
  | 'past_due' 
  | 'canceled' 
  | 'unpaid';

export interface Invoice {
  id: string;
  subscriptionId: string;
  amount: number;
  currency: string;
  status: InvoiceStatus;
  dueDate: Date;
  paidAt?: Date;
  description: string;
  lineItems: InvoiceLineItem[];
  taxes: InvoiceTax[];
  metadata?: Record<string, any>;
  createdAt: Date;
  updatedAt: Date;
}

export type InvoiceStatus = 
  | 'draft' 
  | 'open' 
  | 'paid' 
  | 'void' 
  | 'uncollectible';

export interface InvoiceLineItem {
  description: string;
  amount: number;
  quantity: number;
  unitAmount: number;
}

export interface InvoiceTax {
  name: string;
  rate: number;
  amount: number;
}

// ==================== API & RESPONSES ====================

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: ApiError;
  message?: string;
  meta?: ResponseMeta;
}

export interface ApiError {
  code: string;
  message: string;
  details?: Record<string, any>;
  stack?: string;
}

export interface ResponseMeta {
  timestamp: string;
  requestId: string;
  version: string;
  pagination?: Pagination;
  rateLimit?: RateLimit;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface RateLimit {
  limit: number;
  remaining: number;
  resetTime: number;
}

// ==================== FORMS & VALIDATION ====================

export interface FormField<T = any> {
  name: string;
  label: string;
  type: FormFieldType;
  value: T;
  required: boolean;
  disabled?: boolean;
  placeholder?: string;
  helpText?: string;
  validation?: ValidationRule[];
  options?: FormOption[];
  dependencies?: FieldDependency[];
}

export type FormFieldType = 
  | 'text' 
  | 'email' 
  | 'password' 
  | 'number' 
  | 'tel' 
  | 'url' 
  | 'textarea' 
  | 'select' 
  | 'multiselect' 
  | 'checkbox' 
  | 'radio' 
  | 'date' 
  | 'datetime' 
  | 'time' 
  | 'file' 
  | 'range' 
  | 'color';

export interface FormOption {
  label: string;
  value: string | number;
  disabled?: boolean;
  group?: string;
}

export interface ValidationRule {
  type: 'required' | 'min' | 'max' | 'pattern' | 'custom';
  value?: any;
  message: string;
  validator?: (value: any, formData: Record<string, any>) => boolean;
}

export interface FieldDependency {
  field: string;
  condition: 'equals' | 'not-equals' | 'contains' | 'greater-than' | 'less-than';
  value: any;
  action: 'show' | 'hide' | 'enable' | 'disable' | 'require';
}

// ==================== NOTIFICATIONS ====================

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  data?: Record<string, any>;
  read: boolean;
  readAt?: Date;
  actionUrl?: string;
  actionText?: string;
  priority: Priority;
  expiresAt?: Date;
  createdAt: Date;
}

export type NotificationType = 
  | 'security-alert' 
  | 'pentest-complete' 
  | 'report-ready' 
  | 'vulnerability-found' 
  | 'system-maintenance' 
  | 'billing' 
  | 'feature-update' 
  | 'welcome' 
  | 'reminder';

// ==================== AUDIT & LOGS ====================

export interface AuditLog {
  id: string;
  userId?: string;
  action: string;
  resource: string;
  resourceId?: string;
  oldValues?: Record<string, any>;
  newValues?: Record<string, any>;
  ipAddress: string;
  userAgent: string;
  success: boolean;
  error?: string;
  metadata?: Record<string, any>;
  timestamp: Date;
}

// ==================== UTILITY TYPES ====================

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export type RequiredFields<T, K extends keyof T> = T & Required<Pick<T, K>>;

export type OptionalFields<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

export type Timestamps = {
  createdAt: Date;
  updatedAt: Date;
};

export type SoftDelete = {
  deletedAt?: Date;
};

export type WithId<T> = T & { id: string };

export type CreateInput<T> = Omit<T, 'id' | 'createdAt' | 'updatedAt'>;

export type UpdateInput<T> = Partial<Omit<T, 'id' | 'createdAt' | 'updatedAt'>>;

// ==================== CONSTANTS ====================

export const SEVERITY_COLORS = {
  info: '#3b82f6',
  low: '#10b981',
  medium: '#f59e0b',
  high: '#ef4444',
  critical: '#dc2626',
} as const;

export const SEVERITY_SCORES = {
  info: 0,
  low: 3,
  medium: 6,
  high: 8,
  critical: 10,
} as const;

export const STATUS_COLORS = {
  pending: '#6b7280',
  'in-progress': '#3b82f6',
  completed: '#10b981',
  failed: '#ef4444',
  cancelled: '#9ca3af',
} as const;
