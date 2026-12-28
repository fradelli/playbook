// Started by playwright.config.ts. Node.js runs this file without a build.
import { spawn } from "node:child_process";
import { API_COMMAND, apiEnvironment, startDatabase } from "./board.ts";

startDatabase();

const api = spawn(API_COMMAND, { env: { ...process.env, ...apiEnvironment }, shell: true, stdio: "inherit" });

api.on("exit", (code) => process.exit(code ?? 1));
