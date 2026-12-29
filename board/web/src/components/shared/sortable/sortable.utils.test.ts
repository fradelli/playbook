import { expect, test } from "vitest";
import { getNextPlace } from "./sortable.utils";

const lists = [
  { id: "a", size: 3 },
  { id: "b", size: 1 },
];

test("the arrow keys move one place, and stop at the ends", () => {
  expect(getNextPlace({ list: "a", index: 1 }, "ArrowUp", lists)).toEqual({ list: "a", index: 0 });
  expect(getNextPlace({ list: "a", index: 0 }, "ArrowUp", lists)).toBeNull();
  expect(getNextPlace({ list: "a", index: 2 }, "ArrowDown", lists)).toEqual({ list: "a", index: 3 });
  expect(getNextPlace({ list: "a", index: 3 }, "ArrowDown", lists)).toBeNull();
});

test("another list keeps the height when it has enough cards", () => {
  expect(getNextPlace({ list: "a", index: 3 }, "ArrowRight", lists)).toEqual({ list: "b", index: 1 });
  expect(getNextPlace({ list: "b", index: 0 }, "ArrowLeft", lists)).toEqual({ list: "a", index: 0 });
  expect(getNextPlace({ list: "b", index: 0 }, "ArrowRight", lists)).toBeNull();
});
