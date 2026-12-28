import { type APIRequestContext, expect, type Page, test } from "@playwright/test";
import { createAdministratorLink, ORIGIN } from "./board.ts";

const ADMIN = { username: "e2e.admin", displayName: "Administrator with a rather long name for a phone", password: "correct horse battery" };
const headers = { Origin: ORIGIN };

test.describe.configure({ mode: "serial" });

const signIn = async (page: Page, { username, password }: { username: string; password: string }) => {
  await page.getByLabel("Username").fill(username);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();
};

const openHome = async (page: Page, account: { username: string; password: string } = ADMIN) => {
  await page.goto("/");
  await signIn(page, account);
  await expect(page.getByRole("heading", { name: "No work to show yet" })).toBeVisible();
};

const endSessionInServer = (request: APIRequestContext) => request.post("/api/auth/sign-out", { headers });

const expectNoSidewaysScroll = async (page: Page) => {
  const { scrollWidth, clientWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
};

// The content policy of the API blocks inline code. A blocked file or an exception shows as a console error.
test.beforeEach(({ page }, { annotations }) => {
  page.on("pageerror", (error) => annotations.push({ type: "problem", description: error.message }));
  page.on("console", (message) => {
    // The browser logs every answer 4xx, and the tests cause some on purpose.
    if (message.type() === "error" && !message.text().startsWith("Failed to load resource")) {
      annotations.push({ type: "problem", description: `${message.text()} ${message.location().url}` });
    }
  });
});

test.afterEach(() => {
  expect(test.info().annotations.filter(({ type }) => type === "problem")).toEqual([]);
});

test("a link sets the password once", async ({ page }) => {
  const link = createAdministratorLink(ADMIN.username, ADMIN.displayName);

  await page.goto(link);
  await expect(page).toHaveURL("/set-password");
  await expectNoSidewaysScroll(page);

  await page.getByLabel("New password").fill("short");
  await page.getByLabel("Repeat the password").fill("other");
  await page.getByRole("button", { name: "Set password" }).click();
  await expect(page.getByText("Use at least 12 characters.")).toBeVisible();
  await expect(page.getByText("The passwords are different.")).toBeVisible();

  await page.getByLabel("New password").fill(ADMIN.password);
  await page.getByLabel("Repeat the password").fill(ADMIN.password);
  await page.getByRole("button", { name: "Set password" }).click();
  await expect(page.getByText("Your password is set.")).toBeVisible();

  await page.goto(link);
  await page.getByLabel("New password").fill(ADMIN.password);
  await page.getByLabel("Repeat the password").fill(ADMIN.password);
  await page.getByRole("button", { name: "Set password" }).click();
  await expect(page.getByRole("alert")).toContainText("already used");
});

test("a direct link opens its page after the sign-in, and the session survives a reload", async ({ page }) => {
  await page.goto("/administration?from=link");
  await expect(page).toHaveURL(/\/sign-in\?returnTo=/);
  await expect(page.getByText("Your session ended")).toHaveCount(0);

  await signIn(page, { ...ADMIN, password: "wrong password" });
  await expect(page.getByRole("alert")).toHaveText("The username or the password is wrong.");
  await expectNoSidewaysScroll(page);

  await signIn(page, ADMIN);
  await expect(page).toHaveURL("/administration?from=link");
  await expect(page.getByRole("table", { name: "Accounts" }).getByRole("cell", { name: ADMIN.username })).toBeVisible();
  await expectNoSidewaysScroll(page);

  await page.reload();
  await expect(page.getByRole("heading", { name: "Administration" })).toBeVisible();

  await page.getByRole("button", { name: "Sign out" }).click();
  await expect(page.getByRole("heading", { name: "Sign in" })).toBeVisible();
  await expect(page.getByText("Your session ended")).toHaveCount(0);

  await page.goto("/");
  await expect(page).toHaveURL("/sign-in");
});

test("a session that ended returns to the sign-in page with a message", async ({ page }) => {
  await openHome(page);
  await expectNoSidewaysScroll(page);

  await endSessionInServer(page.request);
  await page.getByRole("link", { name: "Administration" }).click();
  await expect(page.getByText("Your session ended. Sign in to continue.")).toBeVisible();

  await signIn(page, ADMIN);
  await expect(page).toHaveURL("/administration");

  await endSessionInServer(page.request);
  await page.reload();
  await expect(page.getByText("Your session ended. Sign in to continue.")).toBeVisible();
});

test("the sign-in page works by keyboard", async ({ page }) => {
  await page.goto("/sign-in");
  await expect(page.getByLabel("Username")).toBeVisible();

  await page.keyboard.press("Tab");
  await expect(page.getByLabel("Username")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByLabel("Password")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(page.getByRole("button", { name: "Sign in" })).toBeFocused();

  await page.keyboard.press("Enter");
  await expect(page.getByText("Type your username.")).toBeVisible();
  await expect(page.getByLabel("Username")).toBeFocused();

  await page.keyboard.type(ADMIN.username);
  await page.keyboard.press("Tab");
  await page.keyboard.type(ADMIN.password);
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "No work to show yet" })).toBeVisible();
});

test("the navigation shows only what the role allows", async ({ page, playwright }, { project }) => {
  const reader = { username: `e2e.reader-${project.name}`, password: ADMIN.password };
  const api = await playwright.request.newContext({ baseURL: ORIGIN, extraHTTPHeaders: headers });

  expect((await api.post("/api/auth/sign-in", { data: { username: ADMIN.username, password: ADMIN.password } })).status()).toBe(204);
  const created = await api.post("/api/accounts", { data: { username: reader.username, displayName: "Reader", role: "reader" } });
  const { link } = (await created.json()) as { link: { url: string } };
  const token = link.url.split("#token=")[1];
  expect((await api.post("/api/auth/set-password", { data: { token, password: reader.password } })).status()).toBe(204);
  await api.dispose();

  await openHome(page, reader);
  await expect(page.getByRole("link", { name: "Home", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Administration" })).toHaveCount(0);

  await page.goto("/administration");
  await expect(page.getByRole("heading", { name: "Your account cannot open this page" })).toBeVisible();
});

test("an unknown address says so", async ({ page }) => {
  await openHome(page);
  await page.goto("/missing");
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
});
