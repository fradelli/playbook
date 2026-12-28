import { describe, expect, test } from "vitest";
import { setPasswordDefaults, setPasswordSchema } from "./set-password-form/set-password-form.schema";
import { signInDefaults, signInSchema } from "./sign-in-form/sign-in-form.schema";

const getMessages = (result: { error?: { issues: { path: PropertyKey[]; message: string }[] } }) =>
  result.error?.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`);

test("each form starts with every field of its schema", () => {
  expect(Object.keys(signInDefaults)).toEqual(Object.keys(signInSchema.shape));
  expect(Object.keys(setPasswordDefaults)).toEqual(Object.keys(setPasswordSchema.shape));
});

test("the sign-in asks for both fields and trims only the username", () => {
  expect(getMessages(signInSchema.safeParse(signInDefaults))).toEqual([
    "username: Type your username.",
    "password: Type your password.",
  ]);
  expect(signInSchema.parse({ username: " ana ", password: " a b " })).toEqual({ username: "ana", password: " a b " });
});

describe("the new password", () => {
  const check = (password: string, confirmation = password) =>
    getMessages(setPasswordSchema.safeParse({ password, confirmation }));

  test("has 12 to 128 characters", () => {
    expect(check("a".repeat(11))).toEqual(["password: Use at least 12 characters."]);
    expect(check("a".repeat(12))).toBeUndefined();
    expect(check("a".repeat(128))).toBeUndefined();
    expect(check("a".repeat(129))).toEqual(["password: Use at most 128 characters."]);
  });

  test("is typed twice", () => {
    expect(check("a".repeat(12), "b".repeat(12))).toEqual(["confirmation: The passwords are different."]);
  });
});
