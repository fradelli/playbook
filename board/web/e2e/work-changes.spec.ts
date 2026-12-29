import { expect, type Locator, type Page, test } from "@playwright/test";
import { ADMIN, chooseOption, expectNoSidewaysScroll, failOnPageErrors, signIn } from "./support.ts";

// session.spec.ts runs first and sets the password of the administrator. work.spec.ts reads the same items, so each
// test here leaves them as it found them.
failOnPageErrors();

const column = (page: Page, name: string) => page.getByRole("region", { name, exact: true });
const card = (page: Page, key: string) => page.locator(`[data-item-key="${key}"]`);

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

/** Holds a card by its title, moves it in steps, and leaves it over a point of another element. */
const hold = async (page: Page, key: string, target: Locator, atY: "top" | "bottom") => {
  const from = (await card(page, key).getByRole("link").boundingBox())!;
  await page.mouse.move(from.x + 5, from.y + 5);
  await page.mouse.down();
  await page.mouse.move(from.x + 15, from.y + 15, { steps: 3 });

  // The cards make room for the outline, so the target moves once under the pointer.
  for (let attempt = 0; attempt < 2; attempt++) {
    const to = (await target.boundingBox())!;
    await page.mouse.move(to.x + to.width / 2, atY === "top" ? to.y + 3 : to.y + to.height - 3, { steps: 10 });
    await page.waitForTimeout(300);
  }
};

const keysOf = async (page: Page, name: string) =>
  (await column(page, name).getByRole("listitem").allTextContents()).map((text) => /[A-Z]+-E\d+-T\d+/.exec(text)![0]);

const outline = (page: Page) => page.locator("[data-held=pointer]");

test("the mouse puts a task between two others, and the place stays", async ({ page }) => {
  // Every card fits, so a card held near the edge of the window does not scroll the page under the pointer.
  await page.setViewportSize({ width: page.viewportSize()!.width, height: 1400 });
  await page.getByRole("button", { name: "Show Planned" }).click();
  const planned = await keysOf(page, "Planned");
  expect(planned).toEqual(["SU-E01-T01", "KZ-E01-T03", "KZ-E01-T04", "KZ-E01-T06"]);

  // P1 between two items of P2 becomes P2, and the outline says it before the drop.
  await hold(page, "KZ-E01-T02", card(page, "KZ-E01-T04"), "top");
  await expect(column(page, "Planned").locator("[data-held=pointer]")).toContainText("Becomes P2");
  await page.mouse.up();
  await expect(outline(page)).toHaveCount(0);
  await expect.poll(() => keysOf(page, "Planned")).toEqual(["SU-E01-T01", "KZ-E01-T03", "KZ-E01-T02", "KZ-E01-T04", "KZ-E01-T06"]);
  await expect(card(page, "KZ-E01-T02")).toContainText("P2");
  await expect(page).toHaveURL(/view=board$/);
  await page.reload();
  await page.getByRole("button", { name: "Show Planned" }).click();
  await expect.poll(() => keysOf(page, "Planned")).toEqual(["SU-E01-T01", "KZ-E01-T03", "KZ-E01-T02", "KZ-E01-T04", "KZ-E01-T06"]);

  // The bottom of the same column.
  await hold(page, "SU-E01-T01", card(page, "KZ-E01-T04"), "bottom");
  await page.mouse.up();
  await expect.poll(() => keysOf(page, "Planned")).toEqual(["KZ-E01-T03", "KZ-E01-T02", "KZ-E01-T04", "SU-E01-T01", "KZ-E01-T06"]);
  await expect(outline(page)).toHaveCount(0);

  // The top again, and Escape before the drop changes nothing.
  await hold(page, "SU-E01-T01", card(page, "KZ-E01-T03"), "top");
  await page.mouse.up();
  await expect.poll(() => keysOf(page, "Planned")).toEqual(["SU-E01-T01", "KZ-E01-T03", "KZ-E01-T02", "KZ-E01-T04", "KZ-E01-T06"]);
  await expect(outline(page)).toHaveCount(0);
  await hold(page, "KZ-E01-T06", card(page, "SU-E01-T01"), "top");
  await expect(outline(page)).toContainText("Becomes P2");
  await page.keyboard.press("Escape");
  await page.mouse.up();
  await expect(outline(page)).toHaveCount(0);
  expect(await keysOf(page, "Planned")).toEqual(["SU-E01-T01", "KZ-E01-T03", "KZ-E01-T02", "KZ-E01-T04", "KZ-E01-T06"]);

  await choose(page, "KZ-E01-T02", "Ready");
  await expect(column(page, "Ready").getByText("KZ-E01-T02")).toBeVisible();
  await choose(page, "KZ-E01-T02", "P1, next");
  await expect(card(page, "KZ-E01-T02")).toContainText("P1");
});

test("a closed column opens under the card, and a refused drop returns it", async ({ page }) => {
  await hold(page, "KZ-E01-T02", column(page, "Planned").getByRole("heading"), "top");
  await expect(card(page, "KZ-E01-T04")).toBeVisible();
  await page.keyboard.press("Escape");
  await page.mouse.up();
  await expect(column(page, "Ready").getByText("KZ-E01-T02")).toBeVisible();

  await hold(page, "KZ-E01-T04", column(page, "Ready").getByRole("heading"), "bottom");
  await expect(column(page, "Ready").locator("[data-held=pointer]")).toBeVisible();
  await page.mouse.up();
  const dialog = page.getByRole("alertdialog");
  await expect(dialog).toContainText("It waits for KZ-E01-T03.");
  await page.keyboard.press("Escape");
  await expect(column(page, "Planned").getByText("KZ-E01-T04")).toBeVisible();
  // It covers the page until the motion of its entry ends.
  await expect(dialog).toHaveCount(0);

  // Done asks for the result. Without it the card returns too.
  await hold(page, "KZ-E01-T02", column(page, "Done").getByRole("heading"), "bottom");
  await page.mouse.up();
  await expect(dialog).toContainText("Finish the item");
  await dialog.getByRole("button", { name: "Cancel" }).click();
  await expect(column(page, "Ready").getByText("KZ-E01-T02")).toBeVisible();
});

test("the keyboard picks up a card and drops it in a place", async ({ page }) => {
  const handle = page.getByRole("button", { name: "Move KZ-E01-T02" });
  await handle.press("Space");
  await expect(page.getByText("KZ-E01-T02 in Ready, place 1 of 1.")).toBeAttached();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByText("KZ-E01-T02 in In progress, place 1 of 2. Becomes P0.")).toBeAttached();
  await expect(handle).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(page.getByText("KZ-E01-T02 in In progress, place 2 of 2.", { exact: true })).toBeAttached();
  await expect(handle).toBeFocused();
  // The card moves before the API answers, and a reload would cancel the change.
  const saved = page.waitForResponse((response) => response.request().method() === "PUT" && response.ok());
  await page.keyboard.press("Space");
  await expect.poll(() => keysOf(page, "In progress")).toEqual(["KZ-E01-T05", "KZ-E01-T02"]);
  await expect(page.locator("[data-held]")).toHaveCount(0);

  await saved;
  await page.reload();
  await expect.poll(() => keysOf(page, "In progress")).toEqual(["KZ-E01-T05", "KZ-E01-T02"]);
  await handle.press("Space");
  await page.keyboard.press("ArrowLeft");
  await expect(column(page, "Ready").getByText("KZ-E01-T02")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByText("Canceled. The card is where it was.")).toBeAttached();
  await expect(column(page, "In progress").getByText("KZ-E01-T02")).toBeVisible();
  await choose(page, "KZ-E01-T02", "Ready");
  await expect(column(page, "Ready").getByText("KZ-E01-T02")).toBeVisible();
});

test("a finger holds a card to drag it, and a quick swipe only scrolls", async ({ page }, { project }) => {
  test.skip(project.name !== "phone", "Only the phone has a touch screen.");

  const session = await page.context().newCDPSession(page);
  const touch = (type: "touchStart" | "touchMove" | "touchEnd", x = 0, y = 0) =>
    session.send("Input.dispatchTouchEvent", { type, touchPoints: type === "touchEnd" ? [] : [{ x, y }] });
  const from = (await card(page, "KZ-E01-T02").getByRole("link").boundingBox())!;
  const [x, y] = [from.x + 10, from.y + 5];

  await touch("touchStart", x, y);
  await touch("touchMove", x, y - 40);
  await expect(outline(page)).toHaveCount(0);
  await touch("touchEnd");

  // The page goes on moving for a moment after a swipe.
  const isStill = () =>
    page.evaluate(async () => {
      const before = window.scrollY;
      await new Promise((resolve) => setTimeout(resolve, 200));
      return window.scrollY === before;
    });
  await expect.poll(isStill).toBe(true);
  await page.evaluate(() => window.scrollTo(0, 0));
  await touch("touchStart", x, y);
  await expect(outline(page)).toBeVisible();
  const to = (await column(page, "In progress").getByRole("heading").boundingBox())!;

  for (let step = 1; step <= 8; step++) {
    await touch("touchMove", x, y + ((to.y + 5 - y) * step) / 8);
  }

  await expect(column(page, "In progress").locator("[data-held=pointer]")).toBeVisible();
  await touch("touchEnd");
  await expect(column(page, "In progress").getByText("KZ-E01-T02")).toBeVisible();
  await expect(outline(page)).toHaveCount(0);
  await choose(page, "KZ-E01-T02", "Ready");
  await expect(column(page, "Ready").getByText("KZ-E01-T02")).toBeVisible();
  await expect(card(page, "KZ-E01-T02")).toContainText("P0");
  await choose(page, "KZ-E01-T02", "P1, next");
  await expect(card(page, "KZ-E01-T02")).toContainText("P1");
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
  await chooseOption(dialog, "Priority", "P1, next");
  await dialog.getByRole("button", { name: "Open again" }).click();
  await expect(column(page, "Ready").getByText("KZ-E01-T02")).toBeVisible();
  await expect(card(page, "KZ-E01-T02")).toContainText("P1");
});

test("a conflict keeps the typed text, and the history says who changed what", async ({ page }) => {
  await page.getByRole("link", { name: /KZ-E01-T02/ }).click();
  const panel = page.getByRole("dialog").filter({ hasText: "Open as a page" });
  await panel.getByRole("button", { name: "Edit assignee, branch, and next action" }).click();
  await chooseOption(panel, "Assignee", `${ADMIN.displayName} (${ADMIN.username})`);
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
  await expect(panel.getByRole("button", { name: "Edit assignee, branch, and next action" })).toBeFocused();

  await panel.getByRole("button", { name: "Show history" }).click();
  const latest = panel.getByRole("region", { name: "History" }).getByRole("listitem").first();
  await expect(latest).toContainText(ADMIN.displayName);
  await expect(latest).toContainText("Branch: claude/other → claude/list");
  await expect(latest).toContainText(`Assignee: nobody → ${ADMIN.displayName}`);
  await expectNoSidewaysScroll(page);

  await chooseOption(panel, "Status", "In progress");
  await expect(latest).toContainText("Status: Ready → In progress");
  await chooseOption(panel, "Status", "Ready");
  await expect(latest).toContainText("Status: In progress → Ready");

  await panel.getByRole("button", { name: "Edit assignee, branch, and next action" }).click();
  await chooseOption(panel, "Assignee", "Nobody");
  await panel.getByLabel("Branch").fill("");
  await panel.getByRole("button", { name: "Save details" }).click();
  await expect(panel.getByRole("definition").filter({ hasText: "Nobody" })).toBeVisible();
});

test("Escape closes only the top one of a list, a confirmation, and the panel", async ({ page }) => {
  await page.getByRole("link", { name: /KZ-E01-T02/ }).click();
  const panel = page.getByRole("dialog").filter({ hasText: "Open as a page" });
  await expect(page.locator("[data-slot=sheet-backdrop]")).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  const status = panel.getByRole("combobox", { name: "Status" });
  await status.click();
  await expect(page.getByRole("listbox")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("listbox")).toHaveCount(0);
  await expect(status).toBeFocused();

  await chooseOption(panel, "Status", "Blocked");
  await expect(page.getByRole("alertdialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("alertdialog")).toHaveCount(0);
  await expect(status).toBeFocused();

  await page.keyboard.press("Escape");
  await expect(panel).toHaveCount(0);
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
