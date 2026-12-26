// Reads the @fradelli/ui version that each project declares, from the manifest in its own public repository, and
// the latest release on npm. The playbook keeps no copy of a version, so an update happens only in the application.
import { LATEST_URL, PACKAGE } from "./design-system-check.mjs";

const TIMEOUT = 6000;
const HEADERS = { accept: "application/json", "user-agent": "fradelli-playbook-viewer" };

async function readJson(url, fetcher) {
  const response = await fetcher(url, { headers: HEADERS, signal: AbortSignal.timeout(TIMEOUT) });
  if (!response.ok) throw new Error(`${url} answered ${response.status}.`);
  return response.json();
}

// The design system repository is the package itself; every other project depends on it.
export function declaredVersion(manifest) {
  if (manifest.name === PACKAGE) return manifest.version ?? null;
  return manifest.dependencies?.[PACKAGE] ?? manifest.devDependencies?.[PACKAGE] ?? null;
}

// version is null with an error when the manifest can't be read, and null without one when it declares none.
export async function readVersions(projects, fetcher = fetch) {
  const sources = projects.flatMap(({ id, profile }) =>
    profile?.designSystem ? profile.designSystem.branches.map((branch) => ({ project: id, branch, ...profile.designSystem })) : [],
  );
  const [latest, ...declared] = await Promise.all([
    readJson(LATEST_URL, fetcher).then(({ version }) => version ?? null, () => null),
    ...sources.map(async ({ project, repository, branch, manifest }) => {
      const source = { project, branch, url: `https://github.com/${repository}/blob/${branch}/${manifest}` };
      try {
        const content = await readJson(`https://raw.githubusercontent.com/${repository}/${branch}/${manifest}`, fetcher);
        return { ...source, version: declaredVersion(content), error: null };
      } catch (error) {
        return { ...source, version: null, error: error.message };
      }
    }),
  ]);
  return { package: PACKAGE, latest, declared, readAt: new Date().toISOString() };
}
