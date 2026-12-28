import { expect, type Page, test } from "@playwright/test";
import { ADMIN, expectNoSidewaysScroll, failOnPageErrors, signIn } from "./support.ts";

// session.spec.ts runs first and sets the password of the administrator. work.spec.ts reads the same items, so each
// test here leaves them as it found them.
failOnPageErrors();

const column = (page: Page, name: string) => page.getByRole("region", { name, exact: true });
const card = (page: Page, key: string) => page.getByRole("listitem").filter({ hasText: key });

/** Opens the menu of a card and chooses an entry, only with the keyboard. */
const choose = async (page: Page, key: string, entry: string) => {
  await page.getByRole("button", { name: `Change ${key}` }).press("Enter");
  const option = page.getByRole("menuitem", { name: entry, exact: true });
  await expect(option).toBeVisible();

  for (let step = 0; step < 20 && !(await option.evaluate((element) => element === document.activeElement)); step++) {
    await page.keyboard.press("ArrowDown");
  }

  await page.keyboard.press("Enter");
};

test.beforeEach(async ({ page }) => {
  await page.goto("/work?view=board");
  await signIn(page, ADMIN);
  await expect(card(page, "KZ-E01-T02")).toBeVisible();
});

test("the keyboard moves a task, the move stays, and the focus follows it", async ({ page }) => {
  await choose(page, "KZ-E01-T02", "In progress");
  await expect(column(page, "In progress").getByText("KZ-E01-T02")).toBeVisible();
  await expect(card(page, "KZ-E01-T02").getByRole("link")).toBeFocused();
  await expectNoSidewaysScroll(page);

  await page.reload();
  await expect(column(page, "In progress").getByText("KZ-E01-T02")).toBeVisible();
  await choose(page, "KZ-E01-T02", "Ready");
  await expect(column(page, "Ready").getByText("KZ-E01-T02")).toBeVisible();
});

test("the mouse moves a task and changes the order", async ({ page }, { project }) => {
  test.skip(project.name === "phone", "A touch screen uses the menu.");

  await card(page, "KZ-E01-T02").dragTo(column(page, "In progress").getByRole("heading"));
  await expect(column(page, "In progress").getByText("KZ-E01-T02")).toBeVisible();
  await page.reload();
  await card(page, "KZ-E01-T02").dragTo(column(page, "Ready").getByRole("heading"));
  await expect(column(page, "Ready").getByText("KZ-E01-T02")).toBeVisible();

  await page.getByRole("button", { name: "Show Planned" }).click();
  const planned = column(page, "Planned").getByRole("listitem");
  const before = await planned.allTextContents();
  await planned.nth(2).dragTo(planned.nth(0), { targetPosition: { x: 20, y: 4 } });
  await expect(planned).toHaveText([before[2]!, before[0]!, before[1]!, before[3]!]);
  await page.reload();
  await page.getByRole("button", { name: "Show Planned" }).click();
  await expect(planned).toHaveText([before[2]!, before[0]!, before[1]!, before[3]!]);
  await planned.nth(0).dragTo(planned.nth(2), { targetPosition: { x: 20, y: 60 } });
  await expect(planned).toHaveText(before);
});

test("a refused move says the rule, and the card stays", async ({ page }) => {
  await page.getByRole("button", { name: "Show Planned" }).click();
  await choose(page, "KZ-E01-T04", "Ready");
  const dialog = page.getByRole("alertdialog");
  await expect(dialog).toContainText("It waits for KZ-E01-T03.");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(column(page, "Planned").getByText("KZ-E01-T04")).toBeVisible();
  await expect(page.getByRole("button", { name: "Change KZ-E01-T04" })).toBeFocused();

  await choose(page, "KZ-E01-T04", "P0, before everything else");
  await expect(dialog).toContainText("KZ-E01-T03, KZ-E01-T02");
  await expectNoSidewaysScroll(page);
  await dialog.getByRole("button", { name: "Cancel" }).click();
  await expect(card(page, "KZ-E01-T04")).toContainText("P2");
});

test("Done asks for the result, and the item opens again with a priority", async ({ page }) => {
  await choose(page, "KZ-E01-T02", "Done");
  const dialog = page.getByRole("alertdialog");
  await expect(dialog).toContainText("2 subtasks or criteria are not checked.");
  await dialog.getByLabel("Result").fill("");
  await dialog.getByRole("button", { name: "Move to Done" }).click();
  await expect(dialog).toContainText("Write the result.");
  await dialog.getByLabel("Result").fill("The list works.");
  await dialog.getByRole("button", { name: "Move to Done" }).click();
  await expect(column(page, "Done").getByText("KZ-E01-T02")).toBeVisible();

  await choose(page, "KZ-E01-T02", "Ready");
  await dialog.getByLabel("Priority").selectOption("P1, next");
  await dialog.getByRole("button", { name: "Open again" }).click();
  await expect(column(page, "Ready").getByText("KZ-E01-T02")).toBeVisible();
  await expect(card(page, "KZ-E01-T02")).toContainText("P1");
});

test("a conflict keeps the typed text, and the history says who changed what", async ({ page }) => {
  await page.getByRole("link", { name: /KZ-E01-T02/ }).click();
  const panel = page.getByRole("dialog").filter({ hasText: "Open as a page" });
  await panel.getByRole("button", { name: "Edit assignee, branch, and next action" }).click();
  await panel.getByLabel("Assignee").selectOption({ value: ADMIN.username });
  await panel.getByLabel("Branch").fill("claude/list");

  // Another person changes the item meanwhile.
  await page.evaluate(async () => {
    const item = await (await fetch("/api/work-items/KZ-E01-T02")).json();
    await fetch("/api/work-items/KZ-E01-T02/details", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ version: item.summary.version, branch: "claude/other", nextAction: null }),
    });
  });

  await panel.getByRole("button", { name: "Save details" }).click();
  await expect(panel.getByRole("alert")).toContainText("KZ-E01-T02 changed after you opened it.");
  await expect(panel.getByRole("definition").filter({ hasText: "claude/other" })).toBeVisible();
  await expect(panel.getByLabel("Branch")).toHaveValue("claude/list");
  await panel.getByRole("button", { name: "Save details" }).click();
  await expect(panel.getByRole("definition").filter({ hasText: "claude/list" })).toBeVisible();

  await panel.getByRole("button", { name: "Show history" }).click();
  const latest = panel.getByRole("region", { name: "History" }).getByRole("listitem").first();
  await expect(latest).toContainText(ADMIN.displayName);
  await expect(latest).toContainText("Branch: claude/other → claude/list");
  await expect(latest).toContainText(`Assignee: nobody → ${ADMIN.displayName}`);
  await expectNoSidewaysScroll(page);

  await panel.getByLabel("Status").selectOption("In progress");
  await expect(latest).toContainText("Status: Ready → In progress");
  await panel.getByLabel("Status").selectOption("Ready");
  await expect(latest).toContainText("Status: In progress → Ready");

  await panel.getByRole("button", { name: "Edit assignee, branch, and next action" }).click();
  await panel.getByLabel("Assignee").selectOption("Nobody");
  await panel.getByLabel("Branch").fill("");
  await panel.getByRole("button", { name: "Save details" }).click();
  await expect(panel.getByRole("definition").filter({ hasText: "Nobody" })).toBeVisible();
});

test("Blocked asks for the reason and the action, and the item shows them", async ({ page }, { project }) => {
  test.skip(project.name === "phone", "The condition of the first run stays, so the item needs no other reason.");

  await page.getByRole("button", { name: "Show Planned" }).click();
  await choose(page, "KZ-E01-T06", "Blocked");
  const dialog = page.getByRole("alertdialog");
  await dialog.getByLabel("Reason").fill("The printer is missing.");
  await dialog.getByRole("button", { name: "Move to Blocked" }).click();
  await expect(dialog).toContainText("Write the action.");
  await dialog.getByLabel("Action").fill("Buy a printer.");
  await dialog.getByRole("button", { name: "Move to Blocked" }).click();
  await expect(column(page, "Blocked").getByText("KZ-E01-T06")).toBeVisible();

  await page.getByRole("link", { name: /KZ-E01-T06/ }).click();
  await expect(page.getByRole("region", { name: "Conditions" })).toContainText("The printer is missing.");
  await page.getByRole("button", { name: "Close the item" }).click();
  await choose(page, "KZ-E01-T06", "Planned");
  await expect(column(page, "Planned")).toContainText("4");
});
