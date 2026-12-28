import { client, readAnswer } from "./client";
import type { components } from "./generated/board-api";

export type Role = components["schemas"]["AccountRole"];
export type Session = components["schemas"]["SessionResponse"];

export const getSession = (): Promise<Session> => readAnswer(client.GET("/api/auth/session"));

export const signIn = (username: string, password: string): Promise<void> =>
  readAnswer(client.POST("/api/auth/sign-in", { body: { username, password } }));

export const signOut = (): Promise<void> => readAnswer(client.POST("/api/auth/sign-out"));

/** Uses the token of a link. Every session of the account ends. */
export const setPassword = (token: string, password: string): Promise<void> =>
  readAnswer(client.POST("/api/auth/set-password", { body: { token, password } }));
