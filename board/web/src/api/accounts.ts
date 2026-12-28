import { client, readAnswer } from "./client";
import type { components } from "./generated/board-api";

export type Account = components["schemas"]["AccountResponse"];

export const listAccounts = (): Promise<Account[]> => readAnswer(client.GET("/api/accounts"));
