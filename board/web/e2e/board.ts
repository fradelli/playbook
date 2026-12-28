// Runs the commands of the real API against the disposable database.
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const API = fileURLToPath(new URL("../../api/", import.meta.url));
const COMPOSE = ["compose", "--file", fileURLToPath(new URL("compose.yaml", import.meta.url))];
const DATABASE = "Host=127.0.0.1;Port=5438;Database=board";

export const ORIGIN = "http://localhost:5091";

export const apiEnvironment = {
  ASPNETCORE_ENVIRONMENT: "Development",
  ASPNETCORE_URLS: ORIGIN,
  ASPNETCORE_WEBROOT: fileURLToPath(new URL("../dist", import.meta.url)),
  App__Origin: ORIGIN,
  Database__ConnectionString: `${DATABASE};Username=board_runtime;Password=runtime-local-only`,
  Database__MigrationConnectionString: `${DATABASE};Username=board_migration;Password=migration-local-only`,
};

export const API_COMMAND = `dotnet run --project "${API}src/Board.Api" --no-build --no-launch-profile`;

const runApi = (command: string[], input = "") =>
  execFileSync(
    "dotnet",
    ["run", "--project", `${API}src/Board.Api`, "--no-build", "--no-launch-profile", "--", ...command],
    { env: { ...process.env, ...apiEnvironment }, input, encoding: "utf8" },
  );

export function startDatabase() {
  stopDatabase();
  execFileSync("docker", [...COMPOSE, "up", "--detach", "--wait"], { stdio: "pipe" });
  runApi(["migrate"]);
}

export function stopDatabase() {
  execFileSync("docker", [...COMPOSE, "down", "--volumes"], { stdio: "pipe" });
}

/** Copies the work items of an export of the roadmap. */
export const importRoadmap = (path: string) => runApi(["import-roadmap", path]);

/** Creates the first administrator and returns the link that sets its password. */
export function createAdministratorLink(username: string, displayName: string): string {
  const link = runApi(["create-admin"], `${username}\n${displayName}\n`).match(/http\S+/)?.[0];

  if (!link) {
    throw new Error("create-admin printed no link.");
  }

  return link;
}
