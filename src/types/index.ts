export type Priority = 'Low' | 'Medium' | 'High' | 'Critical';

export type TicketStatus =
  | 'New'
  | 'Open'
  | 'In Progress'
  | 'Pending'
  | 'Escalated'
  | 'Resolved'
  | 'Closed';

export type TicketCategory =
  | 'Account & Access'
  | 'Network'
  | 'Hardware'
  | 'Software'
  | 'Microsoft 365'
  | 'Printers'
  | 'Security'
  | 'Windows OS';

export type TrainingMode = 'guided' | 'practice' | 'challenge' | 'exam';
export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface TicketMessage {
  id: string;
  sender: 'employee' | 'technician' | 'system';
  senderName: string;
  body: string;
  timestamp: string;
  qualityScore?: number;
}

export interface TicketNote {
  id: string;
  author: string;
  type: 'internal' | 'finding' | 'escalation' | 'resolution';
  body: string;
  timestamp: string;
}

export interface TicketActivity {
  id: string;
  actor: string;
  action: string;
  detail?: string;
  timestamp: string;
}

export interface NetworkNodeState {
  id: 'workstation' | 'switch' | 'router' | 'dhcp' | 'dns' | 'gateway';
  label: string;
  ip: string;
  status: 'online' | 'degraded' | 'offline';
  details: string;
}

export interface ADUserState {
  id: string;
  username: string;
  fullName: string;
  email: string;
  department: string;
  title: string;
  ou: string;
  deviceName: string;
  location: string;
  enabled: boolean;
  locked: boolean;
  passwordExpired: boolean;
  badPasswordCount: number;
  lastLogon: string;
  groups: string[];
  mfaEnabled: boolean;
  riskFlag: 'none' | 'low' | 'medium' | 'high';
}

export interface M365UserState {
  upn: string;
  displayName: string;
  licenses: string[];
  mailboxStatus: 'Healthy' | 'Quota Warning' | 'Disconnected' | 'Sync Error';
  mailboxUsedGb: number;
  mailboxLimitGb: number;
  oneDriveUsedGb: number;
  oneDriveLimitGb: number;
  teamsAudioStatus: 'OK' | 'Muted/Blocked' | 'Driver Error';
  outlookConnected: boolean;
  signInBlocked: boolean;
}

export interface WindowsEndpointState {
  hostname: string;
  osVersion: string;
  username: string;
  ip: string;
  subnet: string;
  gateway: string;
  dns: string;
  dhcpEnabled: boolean;
  adapterName: string;
  adapterEnabled: boolean;
  wifiConnected: boolean;
  cableConnected: boolean;
  vpnConnected: boolean;
  vpnIssue: boolean;
  sharedDriveMapped: boolean;
  sharedDrivePath: string;
  sharedDriveError: string | null;
  printerStatus: 'Ready' | 'Offline' | 'Spooler Stopped' | 'Wrong Port' | 'Queue Jammed';
  printerJobs: number;
  displayConnected: boolean;
  displayInput: 'HDMI-1' | 'HDMI-2' | 'DisplayPort';
  micPermission: boolean;
  audioOutputMuted: boolean;
  cpuUsage: number;
  ramUsage: number;
  diskUsage: number;
  startupAppsHigh: boolean;
  corruptSystemFiles: boolean;
  diskErrors: boolean;
  windowsUpdateStatus: 'Up to date' | 'Failed (0x80070005)' | 'Pending Restart' | 'Service Stopped';
  gpoOutOfSync: boolean;
  proxyEnabled: boolean;
  hostsCorrupted: boolean;
  installerLocked: boolean;
  appSlowProcess: string | null;
  remoteSessionActive: boolean;
}

export interface LabState {
  endpoint: WindowsEndpointState;
  networkNodes: NetworkNodeState[];
  adUsers: ADUserState[];
  m365Users: Record<string, M365UserState>;
  actionsPerformed: string[];
  commandsRun: string[];
  hintsUsed: number;
  wrongAttempts: number;
  unnecessaryActions: number;
  discoveredClues: string[];
  scenarioResolvedInLab: boolean;
}

export interface ScenarioStep {
  id: string;
  label: string;
  hint: string;
  tool: string;
  completedBy?: string[];
}

export interface ScenarioDefinition {
  id: string;
  number: number;
  title: string;
  difficulty: Difficulty;
  category: TicketCategory;
  priority: Priority;
  slaMinutes: number;
  xpReward: number;
  requiresEscalation?: boolean;
  employeeId: string;
  complaint: string;
  background: string;
  symptoms: string[];
  availableTools: string[];
  rootCauseOptions: string[];
  correctRootCause: string;
  explanation: string;
  proTip: string;
  steps: ScenarioStep[];
  timeLimitSeconds: number;
}

export interface Ticket {
  id: string;
  ticketNumber: string;
  scenarioId: string;
  employeeId: string;
  employeeName: string;
  employeeEmail: string;
  department: string;
  deviceName: string;
  location: string;
  title: string;
  description: string;
  category: TicketCategory;
  priority: Priority;
  status: TicketStatus;
  assignedTo: string | null;
  createdAt: string;
  slaMinutes: number;
  trainingMode: TrainingMode;
  messages: TicketMessage[];
  notes: TicketNote[];
  activity: TicketActivity[];
  resolutionNotes?: string;
  rootCauseSelected?: string;
  labState: LabState;
}

export interface EvaluationResult {
  score: number;
  xpAwarded: number;
  correctSteps: number;
  totalSteps: number;
  wrongAttempts: number;
  unnecessaryActions: number;
  elapsedSeconds: number;
  docsScore: number;
  commsScore: number;
  rootCauseCorrect: boolean;
  escalationAppropriate: boolean;
  resolvedInLab: boolean;
  badgesEarned: string[];
  strengths: string[];
  missed: string[];
  proTip: string;
  explanation: string;
}

export interface KBArticle {
  id: string;
  title: string;
  category: string;
  tags: string[];
  readTime: string;
  summary: string;
  sections: Array<{ heading: string; content: string; command?: string }>;
}

export interface BadgeDefinition {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}
