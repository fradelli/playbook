import { describe, expect, test } from "vitest";
import { DEFAULT_FILTERS, isFiltered, readFilters, readGrouping, toListQuery, writeFilters } from "./work-filters.utils";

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
});

describe("toListQuery", () => {
  test.each([
    ["", 0],
    ["status=all", 50],
    ["status=all&finished=all", 5000],
    ["status=done", 50],
  ])("limits the finished items of %s to %i", (text, limit) => {
    expect(toListQuery(address(text)).finishedLimit).toBe(limit);
  });

  test("sends only the filters in use", () => {
    expect(JSON.parse(JSON.stringify(toListQuery(address("assignee=me&text= a &readiness=can_start"))))).toEqual({
      assignee: "me",
      text: "a",
      readiness: "can_start",
      finishedLimit: 0,
    });
  });
});
