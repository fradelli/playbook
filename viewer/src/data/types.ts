// The shape of /data.json, built by scripts/build-roadmap-view.mjs. The page computes no status.
export type Status = "PLANNED" | "READY" | "IN_PROGRESS" | "BLOCKED" | "DONE" | "CANCELLED";
export type Counts = Record<Status, number>;

export type Condition = {
  id: string;
  taskId: string;
  kind: "decision" | "review" | "manual_validation" | "external";
  stage: "start" | "completion";
  state: "pending" | "resolved" | "unknown";
  reason: string;
  action: string;
  owner?: { kind: "maintainer" | "agent" | "external"; label?: string };
  evidence?: string[];
  updatedAt?: string;
  externalText?: string;
};

// Home section membership from scripts/roadmap-home.mjs; null means "not a member".
export type HomeSections = {
  attention: { conditions: string[] } | null;
  inProgress: { branch: string | null; nextAction: string | null } | null;
  next: { openDependentCount: number; dependencyReleaseCount: number } | null;
  waiting: { pending: string[]; conditions: string[]; unknownCause: boolean } | null;
};

export type PromptIntent = "start" | "resume" | "verify" | "review_readiness" | "investigate" | "review_evidence";

export type Task = {
  id: string;
  title: string;
  status: Status;
  priority: string | null;
  epic: string;
  project: string;
  path: string;
  repository: string | null;
  markdown: string;
  wave: string;
  waiting: boolean;
  canStart: boolean;
  dependsOn: string[];
  pending: string[];
  crossProjectPending: string[];
  external: string[];
  unblocks: string[];
  startConditions: Condition[];
  completionConditions: Condition[];
  openDependentCount: number;
  dependencyReleaseCount: number;
  objective: string | null;
  startConditionsMet: boolean;
  completionConditionsMet: boolean;
  // null when the task has no "Acceptance criteria" section.
  acceptanceCriteria: { checked: boolean; text: string }[] | null;
  home: HomeSections;
  prompt: { intent: PromptIntent; text: string };
};

export type Epic = {
  id: string;
  title: string;
  status: Status;
  project: string;
  path: string;
  result: string;
  markdown: string;
  counts: Counts;
  total: number;
  progress: number;
};

export type RoadmapDocument = {
  path: string;
  title: string;
  kind: string;
  folder: string;
  markdown: string;
  section?: "Guides" | "Standards" | "Skills" | "Agents" | "Templates" | "Brands" | null;
  group?: string;
  description?: string;
  prompt?: string;
  usage?: { client: string; instruction: string; path: string }[];
};

export type ProjectMap = {
  lanes: string[];
  phases: { id: string; name: string; milestone?: string }[];
  stations: { epic: string; area: string; phase: string }[];
  prerequisites: { epic: string; phase: string }[];
  links: { from: string; to: string }[];
};

export type Project = {
  id: string;
  name: string;
  prefix: string;
  counts: Counts;
  total: number;
  epics: number;
  map: ProjectMap | null;
  // Both null when the project has no profile.json.
  profile: ProjectProfile | null;
  profileError: string | null;
};

export type ProjectProfile = {
  summary: string;
  links: { label: string; url: string }[];
  brand?: string;
  designSystem?: { repository: string; branches: string[]; manifest: string };
};

type BrandArtwork = {
  colors: { name: string; value: string }[];
  assets: { path: string; width?: number; height?: number }[];
};

export type Brand = BrandArtwork & {
  mascot?: { master: string; scenes: Record<string, string> };
  id: string;
  name: string;
  meaning: string;
  variant?: BrandArtwork & { label: string; folder: string };
};

// The shape of /design-system.json, read from the project repositories by scripts/design-system-versions.mjs.
export type DesignSystemVersions = {
  package: string;
  latest: string | null;
  declared: { project: string; branch: string; url: string; version: string | null; error: string | null }[];
  readAt: string;
};

export type ActiveBlock = {
  project: string;
  task: string | null;
  branch: string | null;
  nextAction: string | null;
};

export type RoadmapData = {
  generatedAt: string;
  commit: string | null;
  repositoryUrl: string;
  statusOrder: Status[];
  tasks: Task[];
  epics: Epic[];
  documents: RoadmapDocument[];
  projects: Project[];
  brands: Brand[];
  active: ActiveBlock[];
};
