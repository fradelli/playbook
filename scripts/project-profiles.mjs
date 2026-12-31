// Reads and validates what the project pages of the viewer show: projects/<project>/profile.json and brands/<id>/.
// A profile says where a project declares its design system version, never the version itself: the application
// manifest is the only source. A brand holds only what is its own; the shared palette and fonts stay in the
// design system, so a guide may name only the artwork colors of its brand.json.
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { schemaErrors } from "./json-schema.mjs";

const text = { type: "string", pattern: "\\S" };
const BRAND_ID = "^[a-z][a-z0-9-]*$";

const profileSchema = {
  type: "object",
  required: ["schemaVersion", "summary", "links"],
  additionalProperties: false,
  properties: {
    schemaVersion: { const: 1 },
    // One line on a card.
    summary: { type: "string", pattern: "^\\S.{0,158}\\S$" },
    links: {
      type: "array",
      items: {
        type: "object",
        required: ["label", "url"],
        additionalProperties: false,
        properties: { label: text, url: { type: "string", pattern: "^https://\\S+$" } },
      },
    },
    brand: { type: "string", pattern: BRAND_ID },
    designSystem: {
      type: "object",
      required: ["repository", "branches", "manifest"],
      additionalProperties: false,
      properties: {
        repository: { type: "string", pattern: "^[A-Za-z0-9-]+/[A-Za-z0-9][A-Za-z0-9._-]*$" },
        branches: { type: "array", minItems: 1, uniqueItems: true, items: { type: "string", pattern: "^[A-Za-z0-9][A-Za-z0-9_-]*$" } },
        manifest: { type: "string", pattern: "^(?:[A-Za-z0-9][A-Za-z0-9_-]*/)*package\\.json$" },
      },
    },
  },
};

const artworkColors = {
  type: "array",
  items: {
    type: "object",
    required: ["name", "value"],
    additionalProperties: false,
    properties: { name: text, value: { type: "string", pattern: "^#[0-9A-F]{6}$" } },
  },
};

const brandSchema = {
  type: "object",
  required: ["schemaVersion", "name", "meaning", "colors"],
  additionalProperties: false,
  properties: {
    schemaVersion: { const: 1 },
    name: text,
    meaning: text,
    colors: artworkColors,
    variant: {
      type: "object",
      required: ["label", "folder", "colors"],
      additionalProperties: false,
      properties: {
        label: text,
        folder: { type: "string", pattern: "^variants/(?:[a-z0-9-]+/)*[a-z0-9-]+$" },
        colors: artworkColors,
      },
    },
  },
};

function readJson(path, schema, name) {
  let value;
  try {
    value = JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    return { value: null, errors: [`${name}: ${error.message}`] };
  }
  const errors = schemaErrors(schema, value, name);
  return { value: errors.length ? null : value, errors };
}

// { profile, error }: both null when the project has no profile. An invalid profile never stops the viewer.
export function readProfile(root, project) {
  const name = `projects/${project}/profile.json`;
  const path = join(root, name);
  if (!existsSync(path)) return { profile: null, error: null };
  const { value, errors } = readJson(path, profileSchema, name);
  return { profile: value, error: errors.join("; ") || null };
}

function files(directory, prefix = "") {
  return readdirSync(directory, { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name))
    .flatMap((entry) => {
      const path = `${prefix}${entry.name}`;
      if (entry.isDirectory()) return files(join(directory, entry.name), `${path}/`);
      return entry.isFile() ? [path] : [];
    });
}

// Width and height from the PNG header, or null for another format or a damaged file.
export function pngSize(bytes) {
  if (bytes.length < 24 || bytes.toString("latin1", 1, 4) !== "PNG") return null;
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

const brandIds = (root) =>
  existsSync(join(root, "brands"))
    ? readdirSync(join(root, "brands"), { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && new RegExp(BRAND_ID).test(entry.name))
        .map((entry) => entry.name)
        .sort()
    : [];

// The files of a kit, relative to brands/<id>/. brand.json is data of the viewer, not part of the kit.
export function brandFiles(root, id) {
  if (!brandIds(root).includes(id)) return [];
  return kitFiles(join(root, "brands", id));
}

const mascotFile = /^mascot\/v1\/(?:(?:portrait|cover|turnaround|presentation|heart|peek|step)\.png|README\.md|master-prompt\.txt|footvolley\/(?:(?:shark|chest-reception|header|bicycle-kick)\.png|README\.md))$/;

function kitFiles(folder) {
  if (!existsSync(folder)) return [];
  return files(folder).filter((path) => path === "README.md" || mascotFile.test(path) || /^(?:exports|nextjs|sources)\/.+\.(?:png|svg|ico)$/.test(path));
}

function readBrand(root, id) {
  return readJson(join(root, "brands", id, "brand.json"), brandSchema, `brands/${id}/brand.json`);
}

export function isBrandFile(root, id, path) {
  if (!brandIds(root).includes(id)) return false;
  const { value } = readBrand(root, id);
  const folder = value?.variant?.folder;
  if (folder && path === `${folder}.zip`) return existsSync(join(root, "brands", id, path));
  if (folder && path.startsWith(`${folder}/`)) {
    const file = path.slice(folder.length + 1);
    return kitFiles(join(root, "brands", id, folder)).includes(file) ||
      (file === "brand-board.png" && existsSync(join(root, "brands", id, path)));
  }
  return brandFiles(root, id).includes(path);
}

// The downloadable guides remain the single source for the gallery prompts.
function mascotPrompts(folder) {
  const base = "mascot/v1/";
  const read = (file) => {
    const path = join(folder, base, file);
    return existsSync(path) ? readFileSync(path, "utf8").trim() : "";
  };
  const master = read("master-prompt.txt");
  if (!master) return;
  const scenes = {};
  for (const prefix of ["", "footvolley/"]) {
    const guide = read(prefix + "README.md");
    const recipes = guide.indexOf("## ImageGen scene recipes");
    const originals = guide.indexOf("## Original ImageGen prompts");
    for (const match of guide.matchAll(/^(?:### )?\[[^\]]+\]\(([\w-]+\.png)\)\r?\n\r?\n([^\r\n]+)/gm)) {
      const [, file, text] = match;
      const suffix = recipes >= 0 && match.index >= recipes && match.index < originals;
      scenes[base + prefix + file] = suffix ? master + " " + text : text;
    }
  }
  return { master, scenes };
}

function artwork(folder) {
  return kitFiles(folder)
    .filter((path) => (path.startsWith("exports/") || mascotFile.test(path)) && path.endsWith(".png"))
    .map((path) => ({ path, ...pngSize(readFileSync(join(folder, path))) }));
}

export function readBrands(root) {
  return brandIds(root).flatMap((id) => {
    const { value } = readBrand(root, id);
    if (!value) return [];
    const folder = join(root, "brands", id);
    const { variant, ...brand } = value;
    return [{
      id,
      name: brand.name,
      meaning: brand.meaning,
      colors: brand.colors,
      assets: artwork(folder),
      mascot: mascotPrompts(folder),
      ...(variant && { variant: { ...variant, assets: artwork(join(folder, variant.folder)) } }),
    }];
  });
}

// The artwork the project page previews on dark and light backgrounds.
const previews = (id) => [
  `exports/symbol/${id}-transparent-512.png`,
  ...["horizontal", "stacked"].flatMap((layout) => ["dark", "light"].map((on) => `exports/lockup/${id}-${layout}-on-${on}-2048.png`)),
];

export function checkProfiles(root, projects) {
  const errors = [];
  const ids = brandIds(root);
  for (const project of projects) {
    const { profile, error } = readProfile(root, project);
    if (error) errors.push(error);
    if (profile?.brand && !ids.includes(profile.brand)) errors.push(`projects/${project}/profile.json: brands/${profile.brand}/ does not exist`);
  }
  for (const id of ids) {
    const folder = join(root, "brands", id);
    const { value, errors: problems } = readBrand(root, id);
    errors.push(...problems);
    const found = new Set(brandFiles(root, id));
    for (const path of ["README.md", ...previews(id)]) if (!found.has(path)) errors.push(`brands/${id}/${path}: missing`);
    for (const path of found) {
      if (path.endsWith(".png") && !pngSize(readFileSync(join(folder, path)))) errors.push(`brands/${id}/${path}: not a PNG file`);
    }
    if (value?.variant) {
      const variant = value.variant.folder;
      const variantFolder = join(folder, variant);
      const paths = kitFiles(variantFolder);
      for (const path of ["README.md", ...previews(id)]) {
        if (!paths.includes(path)) errors.push(`brands/${id}/${variant}/${path}: missing`);
      }
      for (const path of [...paths.filter((path) => path.endsWith(".png")), "brand-board.png"]) {
        const image = join(variantFolder, path);
        if (!existsSync(image) || !pngSize(readFileSync(image))) errors.push(`brands/${id}/${variant}/${path}: missing or invalid PNG`);
      }
      if (!existsSync(`${variantFolder}.zip`)) errors.push(`brands/${id}/${variant}.zip: missing`);
    }
    if (!value || !found.has("README.md")) continue;
    const own = new Set(value.colors.map((color) => color.value));
    const named = new Set((readFileSync(join(folder, "README.md"), "utf8").match(/#[0-9a-f]{6}\b/gi) ?? []).map((color) => color.toUpperCase()));
    for (const color of named) {
      if (!own.has(color)) errors.push(`brands/${id}/README.md: ${color} is not an artwork color of brand.json; link to the design system for shared colors`);
    }
  }
  return errors;
}
