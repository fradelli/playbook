import { describe, expect, test } from "vitest";
import { ApiError } from "@/api/client";
import { getErrorMessage, getReturnAddress, getSignInAddress, isRoleAllowed } from "./session.utils";

const ORIGIN = "https://board.example.com";

describe("getReturnAddress", () => {
  test.each([
    ["/administration", "/administration"],
    ["/board?project=KZ#item", "/board?project=KZ#item"],
    [`${ORIGIN}/board`, "/board"],
  ])("keeps the page %s", (value, expected) => {
    expect(getReturnAddress(value, ORIGIN)).toBe(expected);
  });

  test.each([
    null,
    "",
    "https://other.example.com/",
    "//other.example.com",
    "/\\other.example.com",
    "/.//other.example.com",
    "javascript:alert(1)",
    "http://[",
    "/sign-in?returnTo=/",
  ])("replaces %s with the first page", (value) => {
    expect(getReturnAddress(value, ORIGIN)).toBe("/");
  });

  test("reads what getSignInAddress wrote", () => {
    const address = "/board?project=KZ&text=a b#item";
    const query = new URL(getSignInAddress(address), ORIGIN).searchParams;

    expect(getReturnAddress(query.get("returnTo"), ORIGIN)).toBe("/board?project=KZ&text=a%20b#item");
  });
});

test("a role may do what the ones before it may", () => {
  expect(isRoleAllowed("admin", "member")).toBe(true);
  expect(isRoleAllowed("member", "member")).toBe(true);
  expect(isRoleAllowed("reader", "member")).toBe(false);
});

test("the message of a limit says when to try again", () => {
  expect(getErrorMessage(new ApiError("rate_limited", 61))).toContain("in 2 minutes");
  expect(getErrorMessage(new ApiError("rate_limited", 20))).toContain("in 1 minute.");
  expect(getErrorMessage(new Error("other"))).toBe("Something went wrong. Try again.");
});
