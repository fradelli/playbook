import { expect, test } from "@playwright/test";
import { ADMIN, expectNoSidewaysScroll, failOnPageErrors, signIn } from "./support.ts";

// session.spec.ts runs first and sets the password of the administrator.
failOnPageErrors();

test.beforeEach(async ({ page }) => {
  await page.goto("/sign-in");
  await signIn(page, ADMIN);
  await expect(page.getByRole("heading", { name: "Training plans" })).toBeVisible();
});

test("the list filters, groups, and keeps both in the address", async ({ page }) => {
  await expect(page.getByRole("status").first()).toHaveText("6 items, and 1 finished item not shown");
  await expect(page.getByRole("main").getByRole("listitem").filter({ hasText: "KZ-E01-T04" })).toContainText("Waits for KZ-E01-T03");
  await expectNoSidewaysScroll(page);

  await page.getByLabel("Readiness").selectOption("Can start");
  await expect(page.getByRole("main").getByRole("listitem")).toHaveText([/KZ-E01-T02 Show the plan list.*Can start.*P1.*Ready/]);
  await page.getByLabel("Readiness").selectOption("Planned, no open dependency");
  await expect(page.getByRole("main").getByRole("listitem")).toHaveText([/SU-E01-T01/]);

  await page.getByRole("button", { name: "Clear filters" }).click();
  await page.getByRole("button", { name: "Show finished" }).click();
  await page.getByLabel("Group by").selectOption("Status");
  await expect(page.getByRole("heading", { name: "Done" })).toBeVisible();
  await expect(page).toHaveURL("/work?status=all&group=status");

  await page.reload();
  await expect(page.getByRole("heading", { name: "Done" })).toBeVisible();

  await page.getByLabel("Search by ID or title").fill("nothing like this");
  await expect(page.getByText("No item to show")).toBeVisible();
});

test("the ID opens a finished item, and the panel works by keyboard", async ({ page }) => {
  await page.getByLabel("Search by ID or title").fill("kz-e01-t01");
  await page.keyboard.press("Enter");
  const panel = page.getByRole("dialog");
  await expect(panel.getByRole("heading", { name: "Create the plan table" })).toBeVisible();
  await expect(page).toHaveURL(/item=KZ-E01-T01/);

  await panel.getByRole("link", { name: /KZ-E01-T02/ }).press("Enter");
  await expect(panel.getByRole("heading", { name: "Show the plan list" })).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(panel).toHaveCount(0);
  await expect(page).not.toHaveURL(/item=/);

  await page.goBack();
  await expect(panel.getByRole("heading", { name: "Show the plan list" })).toBeVisible();
});

test("closing the panel returns the focus to the item in the list", async ({ page }) => {
  const link = page.getByRole("link", { name: /KZ-E01-T03/ });
  await link.press("Enter");
  await expect(page.getByRole("dialog").getByRole("heading", { name: "Edit a plan" })).toBeVisible();
  await page.getByRole("button", { name: "Close the item" }).click();
  await expect(link).toBeFocused();
});

test("a direct link opens the item in the panel and in its page", async ({ page }) => {
  await page.goto("/work?project=kaizen&item=KZ-E01-T02");
  await expect(page.getByRole("dialog").getByText("It can start now.")).toBeVisible();
  await expectNoSidewaysScroll(page);

  await page.getByRole("dialog").getByRole("link", { name: "Open as a page" }).click();
  await expect(page).toHaveURL("/items/KZ-E01-T02");
  await expect(page.getByRole("heading", { level: 1, name: "Show the plan list" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Subtasks (1 of 2 done)" })).toBeVisible();
  await expect(page.getByRole("cell", { name: "Name", exact: true })).toBeVisible();
  await expectNoSidewaysScroll(page);

  await page.getByRole("link", { name: "the table" }).click();
  await expect(page).toHaveURL("/items/KZ-E01-T01");

  await page.goto("/items/KZ-E99");
  await expect(page.getByRole("heading", { name: "Item not found" })).toBeVisible();
});

test("the drawing shows more items with more levels, and its items open", async ({ page }) => {
  await page.goto("/items/KZ-E01-T02");
  await page.getByRole("button", { name: "Show drawing" }).click();
  const drawing = page.getByRole("region", { name: "Drawing of the dependencies" }).getByRole("link");
  await expect(drawing).toHaveCount(3);
  await page.getByLabel("Levels").selectOption("2");
  await expect(drawing).toHaveCount(4);
  await expectNoSidewaysScroll(page);

  await drawing.filter({ hasText: "KZ-E01-T04" }).press("Enter");
  await expect(page).toHaveURL("/items/KZ-E01-T04");
});

test("the prompt is copied, or shown when the browser refuses", async ({ page }) => {
  await page.goto("/items/KZ-E01-T02");
  await page.evaluate(() => {
    navigator.clipboard.writeText = (text) => {
      document.documentElement.dataset.copied = text;
      return Promise.resolve();
    };
  });
  await page.getByRole("button", { name: "Copy prompt" }).click();
  await expect(page.getByText("Copied. Paste it into the agent.")).toBeVisible();
  await expect(page.locator("html")).toHaveAttribute("data-copied", /^Vamos iniciar a tarefa KZ-E01-T02/);

  await page.evaluate(() => {
    navigator.clipboard.writeText = () => Promise.reject(new Error("refused"));
  });
  await page.getByRole("button", { name: "Copy prompt" }).click();
  await expect(page.getByLabel("Prompt", { exact: true })).toHaveValue(/^Vamos iniciar a tarefa KZ-E01-T02/);
});

test("two changes in a row both count", async ({ page }) => {
  await page.evaluate(() => {
    const choose = (label: string, value: string) => {
      const name = [...document.querySelectorAll("label")].find((element) => element.textContent === label);
      const select = name?.control as HTMLSelectElement;
      select.value = value;
      select.dispatchEvent(new Event("change", { bubbles: true }));
    };
    choose("Status", "all");
    choose("Group by", "status");
  });

  await expect(page).toHaveURL("/work?status=all&group=status");
  await expect(page.getByRole("heading", { name: "Done" })).toBeVisible();
});
