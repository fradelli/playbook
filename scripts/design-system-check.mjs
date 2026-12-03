// Checks that the roadmap viewer follows the design system.
// The viewer installs one exact `@fradelli/ui` version, written in viewer/package.json. This script reports
// when that version is older than the `latest` tag of the package on the public npm registry, which needs
// no token. It reads only viewer/package.json, so it runs without the viewer packages.
// Usage: node scripts/design-system-check.mjs [--report <file>]
// Exit code: 0 in sync, 1 out of date, 2 when the registry can't be reached or the version is not exact.
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

export const PACKAGE = "@fradelli/ui";
export const LATEST_URL = `https://registry.npmjs.org/${PACKAGE.replace("/", "%2f")}/latest`;
const EXACT = /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/;

// The exact version that viewer/package.json installs. A range is an error: the viewer pins one release.
export function installedVersion(manifest) {
  const version = manifest.dependencies?.[PACKAGE];
  if (!version) throw new Error(`viewer/package.json does not depend on ${PACKAGE}.`);
  if (!EXACT.test(version)) throw new Error(`viewer/package.json must pin an exact ${PACKAGE} version; found "${version}".`);
  return version;
}

// `0.10.0` → [0, 10, 0]. Compares versions by their numbers; a prerelease counts as its release.
const versionParts = (version) => version.replace(/^v/, "").split(/[.-]/).map((part) => Number.parseInt(part, 10) || 0);

export function isOlder(installed, latest) {
  const [a, b] = [versionParts(installed), versionParts(latest)];
  for (let index = 0; index < Math.max(a.length, b.length); index += 1) {
    if ((a[index] ?? 0) !== (b[index] ?? 0)) return (a[index] ?? 0) < (b[index] ?? 0);
  }
  return false;
}

export function report({ installed, latest }) {
  if (!isOlder(installed, latest)) {
    return { inSync: true, text: `The viewer installs \`${PACKAGE}@${installed}\`, the latest release.\n` };
  }
  const lines = [
    `The viewer installs \`${PACKAGE}@${installed}\`, but the latest release on npm is \`${latest}\`.`,
    "",
    `Update it in its own pull request: run \`npm install --save-exact ${PACKAGE}@${latest}\` in \`viewer/\`, then run \`npm run typecheck\` and \`npm run build\` there and check the pages in the browser.`,
  ];
  return { inSync: false, text: `${lines.join("\n")}\n` };
}

async function latestVersion() {
  const response = await fetch(LATEST_URL, { headers: { accept: "application/json", "user-agent": "fradelli-playbook-design-system-check" } });
  if (!response.ok) throw new Error(`${LATEST_URL} answered ${response.status}.`);
  const { version } = await response.json();
  if (typeof version !== "string") throw new Error(`${LATEST_URL} returned no version.`);
  return version;
}

async function main() {
  const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
  const reportArgument = process.argv.indexOf("--report");
  let installed;
  let latest;
  try {
    installed = installedVersion(JSON.parse(readFileSync(resolve(root, "viewer/package.json"), "utf8")));
    latest = await latestVersion();
  } catch (error) {
    process.stderr.write(`design-system-check: ${error.message}\n`);
    process.exit(2);
  }

  const { inSync, text } = report({ installed, latest });
  process.stdout.write(text);
  if (reportArgument > -1) writeFileSync(process.argv[reportArgument + 1], text);
  process.exit(inSync ? 0 : 1);
}

if (resolve(process.argv[1] ?? "") === fileURLToPath(import.meta.url)) await main();
