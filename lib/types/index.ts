// User Roles
export type UserRole = 'business_development' | 'operations' | 'account_manager' | 'executive' | 'client';

// User Interface
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

// Tender Status
export type TenderStatus = 'DRAFT' | 'ANALYZING' | 'ANALYSIS_COMPLETE' | 'PROPOSAL_GENERATED' | 'SUBMITTED' | 'WON' | 'LOST' | 'NO_BID' | 'CANCELLED';

// Tender Interface
export interface Tender {
  id: string;
  name: string;
  clientName: string;
  clientContact: string;
  clientEmail: string;
  estimatedValue: number;
  duration: number;
  startDate: string;
  deadline: string;
  status: TenderStatus;
  winProbability?: number;
  siteArea?: number;
  location?: {
    lat: number;
    lng: number;
  };
  createdAt: string;
  updatedAt: string;
}

// Contract Status
export type ContractStatus = 'PRE_OPERATIONAL' | 'ACTIVE' | 'SUSPENDED' | 'COMPLETED' | 'TERMINATED';

// Contract Interface
export interface Contract {
  id: string;
  name: string;
  clientName: string;
  value: number;
  duration: number;
  startDate: string;
  endDate: string;
  status: ContractStatus;
  accountManagerId: string;
  siteId: string;
  createdAt: string;
  updatedAt: string;
}

// Site Health Score
export type HealthScore = 'EXCELLENT' | 'GOOD' | 'FAIR' | 'POOR' | 'CRITICAL';

// Site Zone
export interface SiteZone {
  id: string;
  name: string;
  area: number;
  healthScore: number;
  healthCategory: HealthScore;
  ndvi: number;
  lastUpdated: string;
}

// Site Interface
export interface Site {
  id: string;
  contractId: string;
  name: string;
  area: number;
  location: {
    lat: number;
    lng: number;
  };
  overallHealth: number;
  healthCategory: HealthScore;
  zones: SiteZone[];
  lastSatelliteUpdate: string;
}

// Alert Priority
export type AlertPriority = 'P1' | 'P2' | 'P3' | 'P4';

// Alert Status
export type AlertStatus = 'ACTIVE' | 'IN_PROGRESS' | 'RESOLVED' | 'DISMISSED';

// Alert Type
export type AlertType = 'WATERLOGGING' | 'DROUGHT' | 'DISEASE' | 'NUTRIENT_DEFICIENCY' | 'PEST' | 'OTHER';

// Alert Interface
export interface Alert {
  id: string;
  siteId: string;
  siteName: string;
  zoneId: string;
  zoneName: string;
  type: AlertType;
  priority: AlertPriority;
  status: AlertStatus;
  title: string;
  description: string;
  responseDeadline: string;
  costToFix: number;
  costIfIgnored: number;
  roi: number;
  createdAt: string;
  resolvedAt?: string;
}

// Satellite Indices
export interface SatelliteIndices {
  ndvi: number;  // Vegetation health
  ndmi: number;  // Moisture content
  ndwi: number;  // Water content
  evi: number;   // Enhanced vegetation
  savi: number;  // Soil-adjusted vegetation
  msavi: number; // Modified soil-adjusted
  gci: number;   // Green chlorophyll
  ndre: number;  // Red edge
}

// Historical Data Point
export interface HistoricalDataPoint {
  date: string;
  ndvi: number;
  health: number;
}

// Statistics
export interface DashboardStats {
  activeTenders?: number;
  pipelineValue?: number;
  winRate?: number;
  avgCycle?: number;
  activeSites?: number;
  activeAlerts?: number;
  costSavedYTD?: number;
  teamSize?: number;
  activeAccounts?: number;
  portfolioValue?: number;
  avgNPS?: number;
  renewalsDue?: number;
}

// Intelligence Report Types
export type IssueSeverity = 'CRITICAL' | 'HIGH' | 'MODERATE' | 'LOW';
export type IssueCategory = 'INFRASTRUCTURE' | 'VEGETATION' | 'WATER_MANAGEMENT' | 'SAFETY' | 'COMPLIANCE' | 'ENVIRONMENTAL';

export interface ReportIssue {
  id: string;
  title: string;
  severity: IssueSeverity;
  category: IssueCategory;
  description: string;
  location: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  evidenceImages: string[];
  detectedDate: string;
  estimatedCost: number;
  recommendedAction: string;
  timelineImpact: string;
  includedInProposal: boolean;
}

export interface ExecutiveSummary {
  siteOverview: string;
  keyFindings: string[];
  criticalIssuesCount: number;
  moderateIssuesCount: number;
  totalEstimatedCost: number;
  recommendedBidStrategy: string;
  competitivePosition: string;
}

export interface IncumbentPerformance {
  providerName: string;
  overallScore: number;
  strengths: string[];
  weaknesses: string[];
  serviceGaps: string[];
  estimatedContractValue: number;
}

export interface PricingStrategy {
  recommendedBidPrice: number;
  costBreakdown: {
    labor: number;
    materials: number;
    equipment: number;
    overhead: number;
    profit: number;
  };
  competitiveAnalysis: string;
  winProbability: number;
  riskFactors: string[];
}

export interface ESGMetrics {
  carbonFootprint: number;
  waterUsageEfficiency: number;
  biodiversityScore: number;
  wasteReduction: number;
  socialImpact: string[];
  certifications: string[];
}

export interface IntelligenceReport {
  id: string;
  tenderId: string;
  siteName: string;
  generatedAt: string;
  executiveSummary: ExecutiveSummary;
  criticalIssues: ReportIssue[];
  moderateIssues: ReportIssue[];
  siteCharacteristics: {
    totalArea: number;
    vegetation: string;
    terrain: string;
    climateZone: string;
    accessibility: string;
  };
  historicalTimeline: HistoricalDataPoint[];
  incumbentPerformance: IncumbentPerformance;
  pricingStrategy: PricingStrategy;
  esgMetrics: ESGMetrics;
  implementationPlan: {
    phases: string[];
    timeline: string;
    keyMilestones: string[];
  };
  status: 'DRAFT' | 'FINAL' | 'APPROVED';
}

// Analysis Progress
export interface AnalysisStep {
  id: string;
  name: string;
  description: string;
  status: 'pending' | 'in_progress' | 'completed' | 'failed';
  progress: number;
  startedAt?: string;
  completedAt?: string;
}

export interface AnalysisProgress {
  tenderId: string;
  overallProgress: number;
  currentStep: string;
  steps: AnalysisStep[];
  estimatedTimeRemaining: number;
}

// Work Order Types
export type WorkOrderStatus = 'PENDING' | 'ASSIGNED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
export type WorkOrderPriority = 'URGENT' | 'HIGH' | 'MEDIUM' | 'LOW';

export interface WorkOrder {
  id: string;
  alertId?: string;
  siteId: string;
  siteName: string;
  zoneId: string;
  zoneName: string;
  title: string;
  description: string;
  priority: WorkOrderPriority;
  status: WorkOrderStatus;
  assignedTo?: string;
  assignedToName?: string;
  createdAt: string;
  dueDate: string;
  completedAt?: string;
  location: {
    lat: number;
    lng: number;
  };
  estimatedDuration: number;
  actualDuration?: number;
  photos: string[];
  notes: string[];
}

// Task Types (for Site Managers)
export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'COMPLETED';
export type TaskType = 'INSPECTION' | 'MAINTENANCE' | 'REPAIR' | 'MONITORING' | 'REPORTING';

export interface Task {
  id: string;
  workOrderId?: string;
  siteId: string;
  siteName: string;
  zoneId: string;
  zoneName: string;
  type: TaskType;
  title: string;
  description: string;
  priority: WorkOrderPriority;
  status: TaskStatus;
  dueDate: string;
  completedAt?: string;
  location: {
    lat: number;
    lng: number;
  };
  satelliteContext?: {
    ndvi: number;
    ndmi: number;
    reason: string;
    evidenceImage: string;
  };
  checklistItems: {
    id: string;
    text: string;
    completed: boolean;
  }[];
  photos: string[];
  notes: string;
}

// Team Member
export interface TeamMember {
  id: string;
  name: string;
  role: string;
  status: 'AVAILABLE' | 'BUSY' | 'OFFLINE';
  currentTask?: string;
  tasksCompleted: number;
  avatar?: string;
}

// Portfolio Health
export interface PortfolioHealth {
  overallScore: number;
  totalSites: number;
  healthyCount: number;
  monitorCount: number;
  urgentCount: number;
  criticalCount: number;
  slaCompliance: number;
  costAvoidance: number;
  activeAlerts: number;
  avgResponseTime: number;
}

// Notification Settings
export interface NotificationSettings {
  alertThresholds: {
    ndvi: number;
    ndmi: number;
    ndwi: number;
  };
  notificationChannels: {
    email: boolean;
    sms: boolean;
    push: boolean;
  };
  quietHours: {
    enabled: boolean;
    start: string;
    end: string;
  };
  escalationRules: {
    enabled: boolean;
    escalateAfterMinutes: number;
    escalateTo: string[];
  };
}
