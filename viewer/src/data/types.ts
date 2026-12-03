// The shape of /data.json, built by scripts/build-roadmap-view.mjs. The page computes no status.
export type Status = "PLANNED" | "READY" | "IN_PROGRESS" | "BLOCKED" | "DONE" | "CANCELLED";
export type Counts = Record<Status, number>;

export type Condition = {
  id: string;
  stage: "start" | "completion";
  state: string;
  reason: string;
  action: string;
};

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
  active: ActiveBlock[];
};
