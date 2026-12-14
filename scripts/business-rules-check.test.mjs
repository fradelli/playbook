import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { afterEach, beforeEach, describe, test } from "node:test";

import { checkBusinessRules, readRules } from "./business-rules-check.mjs";

const PREFIXES = { suna: "SU-" };
const INDEX = "projects/suna/business-rules/README.md";
const AREA = "projects/suna/business-rules/bookings.md";
const PROJECT = "projects/suna/README.md";

function rule(id, { status = "Approved", extra = [], examples = true } = {}) {
  const lines = [
    `<a id="${id.toLowerCase()}"></a>`,
    "",
    `### ${id} · A confirmed booking blocks its slot`,
    "",
    `- **Status:** ${status}`,
    "- **Rule:** A confirmed booking makes its slot unavailable.",
    "- **Trigger:** A player confirms a booking.",
    "- **Preconditions:** The slot is free.",
    "- **Result:** Other bookings for the slot are refused.",
    "- **Exceptions:** None.",
    "- **Decision:** 2026-01-15, owner.",
    ...extra,
    "",
  ];
  if (examples) lines.push("| Case | Given | When | Then |", "| --- | --- | --- | --- |", "| Normal | A free slot | A player books it | It shows as taken |", "");
  return lines.join("\n");
}

function validFiles() {
  return {
    [PROJECT]: "# Suna roadmap\n\n[Business rules](business-rules/README.md)\n",
    [INDEX]: "# Suna business rules\n\n| Area | Rules |\n| --- | --- |\n| [Bookings](bookings.md) | SU-BR-001 |\n",
    [AREA]: ["# Bookings", "", "Booking rules.", "", rule("SU-BR-001"), rule("SU-BR-002")].join("\n"),
  };
}

let root;
function write(files) {
  for (const [path, content] of Object.entries(files)) {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), content);
  }
}
function edit(path, from, to) {
  const full = join(root, path);
  const text = readFileSync(full, "utf8");
  assert.ok(text.includes(from), `fixture ${path} does not contain ${from}`);
  writeFileSync(full, text.replace(from, to));
}
const errorsOf = (linked = []) => checkBusinessRules(root, PREFIXES, linked.map((path) => join(root, path)));
const expectError = (pattern, linked) => {
  const errors = errorsOf(linked);
  assert.ok(errors.some((error) => pattern.test(error)), `expected ${pattern}, got:\n${errors.join("\n") || "(no errors)"}`);
};

beforeEach(() => {
  root = mkdtempSync(join(tmpdir(), "business-rules-check-"));
  write(validFiles());
});
afterEach(() => rmSync(root, { recursive: true, force: true }));

describe("valid business rules", () => {
  test("have no errors", () => {
    assert.deepEqual(errorsOf([INDEX, AREA, PROJECT]), []);
  });

  test("a project without a business-rules folder is not checked", () => {
    rmSync(join(root, "projects/suna/business-rules"), { recursive: true });
    assert.deepEqual(errorsOf(), []);
  });

  test("read the fields and examples of each rule", () => {
    const [first] = readRules(rule("SU-BR-001"));
    assert.equal(first.id, "SU-BR-001");
    assert.equal(first.fields.get("Status"), "Approved");
    assert.equal(first.exampleRows, 1);
  });

  test("accept a retired rule with its replacement and a discrepancies file", () => {
    edit(AREA, rule("SU-BR-002"), rule("SU-BR-002", { status: "Retired", extra: ["- **Replaced by:** SU-BR-001"] }));
    write({ "projects/suna/business-rules/discrepancies.md": "# Discrepancies\n" });
    assert.deepEqual(errorsOf(), []);
  });
});

describe("index", () => {
  test("rejects a folder without an index", () => {
    rmSync(join(root, INDEX));
    expectError(/missing README\.md, the product index/);
  });

  test("rejects a project README that does not link the index", () => {
    write({ [PROJECT]: "# Suna roadmap\n" });
    expectError(/does not link business-rules\/README\.md/);
  });

  test("rejects an area file the index does not link", () => {
    write({ "projects/suna/business-rules/payments.md": "# Payments\n" });
    expectError(/payments\.md: area file is not linked/);
  });
});

describe("rules", () => {
  test("rejects a heading that is not a rule heading", () => {
    edit(AREA, "### SU-BR-002 · A confirmed", "### Booking limits · A confirmed");
    expectError(/is not a rule heading/);
  });

  test("rejects an ID of another project", () => {
    edit(AREA, "### SU-BR-002 ·", "### KZ-BR-002 ·");
    expectError(/KZ-BR-002 does not use the SU-BR- prefix/);
  });

  test("rejects a repeated ID", () => {
    edit(AREA, "### SU-BR-002 ·", "### SU-BR-001 ·");
    expectError(/SU-BR-001 is repeated/);
  });

  test("rejects a missing or wrong anchor", () => {
    edit(AREA, '<a id="su-br-002"></a>', "");
    expectError(/SU-BR-002 needs the anchor <a id="su-br-002"><\/a>/);
  });

  test("rejects a missing field", () => {
    edit(AREA, "- **Trigger:** A player confirms a booking.\n", "");
    expectError(/SU-BR-001 has no Trigger/);
  });

  test("rejects an unknown status, and a retired rule without a replacement", () => {
    edit(AREA, "- **Status:** Approved", "- **Status:** Draft");
    expectError(/SU-BR-001 has an unknown status Draft/);
    write(validFiles());
    edit(AREA, "- **Status:** Approved", "- **Status:** Retired");
    expectError(/retired SU-BR-001 has no Replaced by/);
  });

  test("rejects a rule without examples", () => {
    edit(AREA, rule("SU-BR-002"), rule("SU-BR-002", { examples: false }));
    expectError(/SU-BR-002 has no examples table with a row/);
  });
});

describe("rule links", () => {
  test("accept a link to an existing rule anchor", () => {
    write({ "projects/suna/note.md": "See [SU-BR-001](business-rules/bookings.md#su-br-001).\n" });
    assert.deepEqual(errorsOf(["projects/suna/note.md"]), []);
  });

  test("reject a link to a rule anchor that does not exist", () => {
    write({ "projects/suna/note.md": "See [SU-BR-009](business-rules/bookings.md#su-br-009).\n" });
    expectError(/link to business-rules\/bookings\.md#su-br-009 has no matching rule anchor/, ["projects/suna/note.md"]);
  });
});
