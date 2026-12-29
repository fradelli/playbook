import { expect, type Locator, type Page, test } from "@playwright/test";

export const ADMIN = { username: "e2e.admin", displayName: "Administrator with a rather long name for a phone", password: "correct horse battery" };

export const signIn = async (page: Page, { username, password }: { username: string; password: string }) => {
  await page.getByLabel("Username").fill(username);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();
};

export const expectNoSidewaysScroll = async (page: Page) => {
  const { scrollWidth, clientWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
};

/** Chooses in a list of the design system, which is not a native select. */
export const chooseOption = async (scope: Page | Locator, label: string, option: string) => {
  // The list opens in the body, outside the panel or the confirmation that has the field.
  const page = "page" in scope ? scope.page() : scope;
  await scope.getByRole("combobox", { name: label }).click();
  await page.getByRole("option", { name: option, exact: true }).click();
  await expect(page.getByRole("listbox")).toHaveCount(0);
};

/** The option that a list of the design system shows. Its icon also holds a text, which the page does not show. */
export const chosenOption = (page: Page, label: string) =>
  page.getByRole("combobox", { name: label }).locator("[data-slot=select-value]");

/** Fails a test when the page logs an error. The content policy of the API blocks inline code. A blocked file or an exception shows as a console error. */
export function failOnPageErrors() {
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
}
