import { describe, expect, test } from "vitest";
import { countFilters, DEFAULT_FILTERS, isFiltered, readFilters, readGrouping, toQuery, writeFilters } from "./work-filters.utils";

const address = (text: string) => new URLSearchParams(text);

test("reads the address, and replaces an unknown value with the default", () => {
  expect(readFilters(address(""))).toEqual(DEFAULT_FILTERS);
  expect(readFilters(address("status=done&priority=p9&project=kaizen"))).toEqual({
    ...DEFAULT_FILTERS,
    status: "done",
    project: "kaizen",
  });
  expect(readGrouping(address("group=wave"))).toBe("epic");
});

test("writes only what differs from the default, and keeps the rest of the address", () => {
  const next = writeFilters(address("group=status&project=suna&finished=all"), { project: "all", status: "ready" });

  expect(next.toString()).toBe("group=status&status=ready");
  expect(isFiltered(readFilters(next))).toBe(true);
  expect(isFiltered(DEFAULT_FILTERS)).toBe(false);
  expect(countFilters({ ...readFilters(next), text: "a" })).toBe(1);
});

describe("toQuery", () => {
  test.each([
    ["list", "", 0],
    ["list", "status=all", 50],
    ["list", "status=all&finished=all", 5000],
    ["list", "status=done", 50],
    ["now", "status=all", undefined],
    ["board", "", 10],
    ["board", "finished=all", 5000],
    ["board", "status=done", 50],
  ] as const)("limits the finished items of the %s with %j to %s", (view, text, limit) => {
    expect(toQuery(address(text), view).finishedLimit).toBe(limit);
  });

  test("sends only the filters in use", () => {
    expect(JSON.parse(JSON.stringify(toQuery(address("assignee=me&text= a &readiness=can_start"), "list")))).toEqual({
      assignee: "me",
      text: "a",
      readiness: "can_start",
      finishedLimit: 0,
    });
  });
});
