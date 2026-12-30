export type SectionId = 'about' | 'projects' | 'summary';

export type ProjectCategory = 'foundations' | 'ai-practice' | 'collaboration' | 'ethics';

export interface EvidenceImage {
  url: string;
  caption: string;
  isPlaceholder?: boolean;
}

export interface FolderNode {
  name: string;
  type: 'folder' | 'file';
  note?: string;
  children?: FolderNode[];
}

export interface SearchOperatorExample {
  operator: string;
  query: string;
  purpose: string;
  foundCount: string;
}

export interface SourceEvaluationRow {
  title: string;
  domain: string;
  currency: string;
  relevance: string;
  authority: string;
  accuracy: string;
  purpose: string;
  verdict: string;
}

export interface PromptComparison {
  taskLabel: string;
  initialPrompt: string;
  improvedPrompt: string;
  whyItWorks: string;
  outputHighlight: string;
}

export interface TeamTaskRow {
  member: string;
  role: string;
  task: string;
  tool: string;
  deadline: string;
  progress: number;
  status: 'Hoàn thành' | 'Đang thực hiện' | 'Kiểm duyệt';
}

export interface CreationStep {
  stepNumber: string;
  title: string;
  tool: string;
  detail: string;
}

export interface EthicsPrinciple {
  number: string;
  title: string;
  commitment: string;
  practice: string;
}

export interface PolicyLink {
  label: string;
  url: string;
  note: string;
}

export interface ProjectEvidence {
  pdfUrl: string;
  pdfTitle: string;
  pdfFallbackNote: string;
  videoUrl?: string;
  videoLabel?: string;
  externalArtifactUrl?: string;
  externalArtifactLabel?: string;
  images: EvidenceImage[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  category: ProjectCategory;
  categoryLabel: string;
  rubricRef: string;
  scoreWeight: string;
  completed: boolean;
  isSampleData: boolean;
  placeholderHint: string;
  accentTone: 'pink' | 'meadow' | 'berry';
  goal: string;
  summary: string;
  workflow: string[];
  level4Analysis: string;
  keyTakeaway: string;
  toolsUsed: string[];
  evidence: ProjectEvidence;
  // Exercise-specific structured showcases for Level 4 depth
  folderTree?: FolderNode[];
  namingRuleExplanation?: string;
  searchOperators?: SearchOperatorExample[];
  sourceEvaluations?: SourceEvaluationRow[];
  promptComparisons?: PromptComparison[];
  aiMechanismNote?: string;
  teamTasks?: TeamTaskRow[];
  collaborationInsight?: string;
  creationSteps?: CreationStep[];
  aiOutputShowcase?: {
    format: string;
    title: string;
    description: string;
    promptUsed: string;
  };
  ethicsPrinciples?: EthicsPrinciple[];
  policyLinks?: PolicyLink[];
  ethicsChallengeAnalysis?: string;
}

export interface HobbyNote {
  label: string;
  detail: string;
  icon: 'book' | 'coffee' | 'sparkles' | 'target' | 'camera' | 'music';
}

export interface CompetencyCard {
  id: string;
  title: string;
  summary: string;
  evidenceLink: string;
  targetProjectId?: string;
}

export interface StudentProfile {
  fullName: string;
  displayFirstName: string;
  studentId: string;
  major: string;
  className: string;
  university: string;
  semester: string;
  year: string;
  email: string;
  avatarUrl: string;
  avatarNote: string;
  introGreeting: string;
  bio: string;
  learningGoals: string[];
  portfolioPurpose: string;
  careerDirection: string;
  hobbyNotes: HobbyNote[];
  toolbox: string[];
  competencies: CompetencyCard[];
  stampSeals: { top: string; main: string; bottom: string }[];
}

export interface GrowthDimension {
  label: string;
  before: number;
  after: number;
  evidence: string;
}

export interface FuturePlanItem {
  horizon: string;
  title: string;
  action: string;
}

export interface SummaryData {
  headline: string;
  personalReflection: string;
  coreKnowledge: { title: string; detail: string }[];
  favoriteMoments: string[];
  challengesAndSolutions: { challenge: string; solution: string }[];
  growthDimensions: GrowthDimension[];
  futurePlan: FuturePlanItem[];
}

export interface RubricCriterion {
  id: string;
  code: string;
  title: string;
  maxPoints: number;
  level4Description: string;
  targetSection: SectionId;
  targetProjectId?: string;
  defaultChecked: boolean;
}

export interface PortfolioConfig {
  version: string;
  lastUpdated: string;
  courseCode: string;
  courseName: string;
  student: StudentProfile;
  projects: ProjectItem[];
  summary: SummaryData;
  rubric: RubricCriterion[];
}
