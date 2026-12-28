// Started by playwright.config.ts. Node.js runs this file without a build.
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { API_COMMAND, apiEnvironment, importRoadmap, startDatabase } from "./board.ts";

startDatabase();
importRoadmap(fileURLToPath(new URL("roadmap.json", import.meta.url)));

const api = spawn(API_COMMAND, { env: { ...process.env, ...apiEnvironment }, shell: true, stdio: "inherit" });

api.on("exit", (code) => process.exit(code ?? 1));
