// Validates JSON against the part of JSON Schema that this repository uses, without installed packages.
// A keyword that is not listed here throws, so that a new rule in a schema never passes unchecked.
const ANNOTATIONS = ["$schema", "title", "description", "$defs"];
const TYPES = {
  object: (value) => value !== null && typeof value === "object" && !Array.isArray(value),
  array: Array.isArray,
  string: (value) => typeof value === "string",
};

const KEYWORDS = {
  $ref: (context, value, path, pointer) => validate(context, resolvePointer(context.root, pointer), value, path),
  type: (_context, value, path, type) => {
    if (!TYPES[type]) throw new Error(`unsupported schema type ${type}`);
    return TYPES[type](value) ? [] : [`${path} must be ${type === "string" ? "a" : "an"} ${type}`];
  },
  enum: (_context, value, path, options) => (options.includes(value) ? [] : [`${path} must be one of ${options.join(", ")}`]),
  const: (_context, value, path, expected) => (value === expected ? [] : [`${path} must be ${expected}`]),
  pattern: (_context, value, path, pattern) =>
    typeof value !== "string" || new RegExp(pattern, "u").test(value) ? [] : [`${path} has an invalid value "${value}"`],
  minLength: (_context, value, path, limit) => (typeof value !== "string" || value.length >= limit ? [] : [`${path} is too short`]),
  minItems: (_context, value, path, limit) => (!Array.isArray(value) || value.length >= limit ? [] : [`${path} needs at least ${limit} item(s)`]),
  uniqueItems: (_context, value, path, unique) => {
    if (!unique || !Array.isArray(value)) return [];
    const items = value.map((item) => JSON.stringify(item));
    return new Set(items).size === items.length ? [] : [`${path} repeats an item`];
  },
  items: (context, value, path, schema) =>
    Array.isArray(value) ? value.flatMap((item, index) => validate(context, schema, item, `${path}[${index}]`)) : [],
  required: (_context, value, path, names) =>
    TYPES.object(value) ? names.filter((name) => !Object.hasOwn(value, name)).map((name) => `${path} needs ${name}`) : [],
  properties: (context, value, path, schemas) =>
    TYPES.object(value)
      ? Object.entries(schemas).flatMap(([name, schema]) =>
          Object.hasOwn(value, name) ? validate(context, schema, value[name], `${path}.${name}`) : [],
        )
      : [],
  additionalProperties: (_context, value, path, allowed, schema) => {
    if (allowed !== false) throw new Error("unsupported additionalProperties: only false is supported");
    if (!TYPES.object(value)) return [];
    return Object.keys(value)
      .filter((name) => !Object.hasOwn(schema.properties ?? {}, name))
      .map((name) => `${path} has the unknown field ${name}`);
  },
  allOf: (context, value, path, schemas) => schemas.flatMap((schema) => validate(context, schema, value, path)),
  anyOf: (context, value, path, schemas) =>
    schemas.some((schema) => validate(context, schema, value, path).length === 0) ? [] : [`${path} has an invalid value ${JSON.stringify(value)}`],
  not: (context, value, path, schema) =>
    validate(context, schema, value, path).length > 0 ? [] : [`${path} has an invalid value ${JSON.stringify(value)}`],
  if: (context, value, path, condition, schema) =>
    validate(context, condition, value, path).length === 0 && schema.then !== undefined ? validate(context, schema.then, value, path) : [],
  then: () => [],
};

function resolvePointer(root, pointer) {
  if (!pointer.startsWith("#/")) throw new Error(`unsupported $ref ${pointer}`);
  const target = pointer.slice(2).split("/").reduce((node, key) => node?.[key], root);
  if (target === undefined) throw new Error(`unknown $ref ${pointer}`);
  return target;
}

function validate(context, schema, value, path) {
  if (schema === true) return [];
  if (schema === false) return [`${path} is not allowed here`];
  return Object.entries(schema).flatMap(([keyword, argument]) =>
    ANNOTATIONS.includes(keyword) ? [] : KEYWORDS[keyword](context, value, path, argument, schema),
  );
}

// Walks the whole schema, including the parts that a given value would not reach.
function assertSupported(schema) {
  if (typeof schema === "boolean") return;
  for (const [keyword, argument] of Object.entries(schema)) {
    if (keyword === "properties" || keyword === "$defs") Object.values(argument).forEach(assertSupported);
    else if (keyword === "allOf" || keyword === "anyOf") argument.forEach(assertSupported);
    else if (["items", "not", "if", "then"].includes(keyword)) assertSupported(argument);
    else if (!ANNOTATIONS.includes(keyword) && !Object.hasOwn(KEYWORDS, keyword)) throw new Error(`unsupported schema keyword ${keyword}`);
  }
}

export function schemaErrors(schema, value, name = "value") {
  assertSupported(schema);
  return validate({ root: schema }, schema, value, name);
}
