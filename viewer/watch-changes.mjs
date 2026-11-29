// fs.watch for real changes. On Windows a read updates an old access time, and fs.watch reports that too,
// so this compares the modification time and size of each file. It never reads a file: that would be one
// more access. Used by start.mjs and server.mjs.
import { readdirSync, statSync, watch } from "node:fs";
import { basename, dirname, join } from "node:path";

function stat(path) {
  try {
    return statSync(path);
  } catch {
    return null; // Deleted, or not there yet.
  }
}

// Calls onChange with the path, relative to `target`, of each file that is new, modified, or deleted.
// `target` is a folder or a file. Throws when it does not exist.
export function watchChanges(target, { recursive = false } = {}, onChange) {
  const isFolder = statSync(target).isDirectory();
  const root = isFolder ? target : dirname(target);
  const known = new Map();

  // Updates what is known about a path and everything below it; returns the files that differ.
  function update(name) {
    const info = stat(join(root, name));
    if (info?.isDirectory()) {
      if (name && !recursive) return [];
      const inside = readdirSync(join(root, name)).flatMap((entry) => update(name ? join(name, entry) : entry));
      const gone = [...known.keys()].filter((file) => (name ? dirname(file) === name : true) && !stat(join(root, file)));
      return [...inside, ...gone.map((file) => known.delete(file) && file)];
    }
    const stamp = info ? `${info.mtimeMs} ${info.size}` : undefined;
    if (known.get(name) === stamp) return [];
    if (stamp === undefined) known.delete(name);
    else known.set(name, stamp);
    return [name];
  }

  const start = isFolder ? "" : basename(target);
  update(start);
  return watch(target, { recursive }, (_event, name) => {
    // Without a name, look at everything. A deleted folder takes its files along.
    const path = isFolder ? (name ?? "") : start;
    let changed = [];
    try {
      changed = update(path);
      if (path && !stat(join(root, path))) {
        for (const file of [...known.keys()].filter((item) => item.startsWith(join(path, "/")))) {
          known.delete(file);
          changed.push(file);
        }
      }
    } catch {
      return; // It changed again while being looked at; another event follows.
    }
    for (const file of changed) onChange(file);
  });
}
