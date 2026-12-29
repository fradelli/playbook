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
export type ProjectMap = Schemas["ProjectMapResponse"];
export type MapEpic = Schemas["MapEpicResponse"];
export type Assignee = Schemas["AssigneeResponse"];
export type ItemEvent = Schemas["ItemEventResponse"];
export type FieldChange = Schemas["FieldChangeResponse"];

type WithoutVersion<T> = Omit<T, "version">;

/** One change of the state of an item. Each kind is an operation of the API. */
export type ItemChange =
  | ({ kind: "status" } & WithoutVersion<Schemas["ChangeStatusRequest"]>)
  | ({ kind: "priority" } & WithoutVersion<Schemas["ChangePriorityRequest"]>)
  | ({ kind: "order" } & WithoutVersion<Schemas["ChangeOrderRequest"]>)
  | ({ kind: "details" } & WithoutVersion<Schemas["ChangeDetailsRequest"]>);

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

/** Reads the epics of one project by area and phase. The other filters only mark the epics that pass. */
export const getMap = (query: Omit<WorkQuery, "finishedLimit">): Promise<ProjectMap> =>
  readAnswer(client.GET("/api/map", { params: { query } }));

/** Finds an item by its ID, in upper or lower case. */
export const getWorkItem = (key: string): Promise<WorkItem> =>
  readAnswer(client.GET("/api/work-items/{key}", { params: { path: { key } } }));

/** Reads the items that are at most `levels` dependencies away, in both directions. */
export const getWorkItemDependencies = (key: string, levels: number): Promise<WorkItemDependencies> =>
  readAnswer(client.GET("/api/work-items/{key}/dependencies", { params: { path: { key }, query: { levels } } }));

/** Reads who changed what, the latest change first. */
export const getWorkItemHistory = (key: string): Promise<ItemEvent[]> =>
  readAnswer(client.GET("/api/work-items/{key}/history", { params: { path: { key } } }));

/** Lists the accounts that can receive an item. */
export const listAssignees = (): Promise<Assignee[]> => readAnswer(client.GET("/api/assignees"));

/** Changes an item that was read with `version`, and returns it after the change. */
export function changeWorkItem(key: string, version: number, change: ItemChange): Promise<WorkItem> {
  const params = { path: { key } };

  switch (change.kind) {
    case "status": {
      const { status, priority, raisesDependencies, result, block } = change;
      const body = { version, status, priority, raisesDependencies, result, block };

      return readAnswer(client.PUT("/api/work-items/{key}/status", { params, body }));
    }
    case "priority": {
      const { priority, raisesDependencies } = change;

      return readAnswer(
        client.PUT("/api/work-items/{key}/priority", { params, body: { version, priority, raisesDependencies } }),
      );
    }
    case "order": {
      const { side, nextTo, status, priority, raisesDependencies, block } = change;
      const body = { version, side, nextTo, status, priority, raisesDependencies, block };

      return readAnswer(client.PUT("/api/work-items/{key}/order", { params, body }));
    }
    case "details": {
      const { assigneeUsername, branch, nextAction } = change;
      const body = { version, assigneeUsername, branch, nextAction };

      return readAnswer(client.PUT("/api/work-items/{key}/details", { params, body }));
    }
  }
}
