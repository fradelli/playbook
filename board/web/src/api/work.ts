import { client, readAnswer } from "./client";
import type { components, operations } from "./generated/board-api";

type Schemas = components["schemas"];

export type WorkItemType = Schemas["WorkItemType"];
export type WorkItemStatus = Schemas["WorkItemStatus"];
/** The contract puts the absence of a priority inside this type. Here the field says it. */
export type WorkItemPriority = NonNullable<Schemas["WorkItemPriority"]>;
export type Project = Schemas["ProjectResponse"];
export type WorkItemSummary = Schemas["WorkItemSummaryResponse"];
export type EpicProgress = Schemas["EpicProgressResponse"];
export type WorkList = Schemas["WorkListResponse"];
export type WorkItem = Schemas["WorkItemResponse"];
export type Condition = Schemas["ConditionResponse"];
export type ChecklistEntry = Schemas["ChecklistEntryResponse"];
export type TaskPrompt = Schemas["TaskPromptResponse"];
export type WorkItemDependencies = Schemas["WorkItemDependenciesResponse"];
export type WorkNow = Schemas["WorkNowResponse"];
export type BoardColumn = Schemas["BoardColumnResponse"];
export type WorkBoard = Schemas["WorkBoardResponse"];

/** The filters that every view shares, and how many finished items may come. */
export type WorkQuery = NonNullable<operations["listWorkItems"]["parameters"]["query"]>;

export const listProjects = (): Promise<Project[]> => readAnswer(client.GET("/api/projects"));

export const listWorkItems = (query: WorkQuery): Promise<WorkList> =>
  readAnswer(client.GET("/api/work-items", { params: { query } }));

/** Reads what to do next. Finished items never come. */
export const getNow = (query: Omit<WorkQuery, "finishedLimit">): Promise<WorkNow> =>
  readAnswer(client.GET("/api/now", { params: { query } }));

/** Reads the stories and tasks by status. */
export const getBoard = (query: WorkQuery): Promise<WorkBoard> =>
  readAnswer(client.GET("/api/board", { params: { query } }));

/** Finds an item by its ID, in upper or lower case. */
export const getWorkItem = (key: string): Promise<WorkItem> =>
  readAnswer(client.GET("/api/work-items/{key}", { params: { path: { key } } }));

/** Reads the items that are at most `levels` dependencies away, in both directions. */
export const getWorkItemDependencies = (key: string, levels: number): Promise<WorkItemDependencies> =>
  readAnswer(client.GET("/api/work-items/{key}/dependencies", { params: { path: { key }, query: { levels } } }));
