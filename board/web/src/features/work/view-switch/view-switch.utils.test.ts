import { expect, test } from "vitest";
import { getViewAddress, readView } from "./view-switch.utils";

test("opens Now, also when the view of the address does not exist", () => {
  expect(readView(new URLSearchParams("view=board"))).toBe("board");
  expect(readView(new URLSearchParams("view=matrix"))).toBe("now");
  expect(readView(new URLSearchParams())).toBe("now");
});

test("another view keeps the filters and the open item", () => {
  const address = new URLSearchParams("project=kaizen&item=KZ-1");

  expect(getViewAddress(address, "board")).toBe("/work?project=kaizen&item=KZ-1&view=board");
  expect(getViewAddress(new URLSearchParams("view=board"), "now")).toBe("/work");
});
