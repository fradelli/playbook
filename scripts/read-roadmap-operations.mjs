import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { parseOperations } from "./roadmap-operations.mjs";

export function readOperations(root, project, tasks) {
  const path = "projects/" + project + "/operations.json";
  try {
    return parseOperations(readFileSync(resolve(root, path), "utf8"), tasks);
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw new Error(path + ": " + error.message, { cause: error });
  }
}
