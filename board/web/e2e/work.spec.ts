import { expect, type Page, test } from "@playwright/test";
import { ADMIN, chooseOption, chosenOption, expectNoSidewaysScroll, failOnPageErrors, signIn } from "./support.ts";

// session.spec.ts runs first and sets the password of the administrator.
failOnPageErrors();

/** A phone starts with the filters closed. */
const openFilters = async (page: Page) => {
  const button = page.getByRole("button", { name: /^Filters/ });

  if (await button.isVisible()) {
    await button.click();
  }
};

test.beforeEach(async ({ page }) => {
  await page.goto("/work?view=list");
  await signIn(page, ADMIN);
  await expect(page.getByRole("heading", { name: "Training plans" })).toBeVisible();
});

test("the list filters, groups, and keeps both in the address", async ({ page }) => {
  await expect(page.getByRole("status").first()).toHaveText("8 items, and 1 finished item not shown");
  await expect(page.getByRole("main").getByRole("listitem").filter({ hasText: "KZ-E01-T04" })).toContainText("Waits for KZ-E01-T03");
  await expectNoSidewaysScroll(page);

  await openFilters(page);
  await chooseOption(page, "Readiness", "Can start");
  await expect(page.getByRole("listitem").filter({ hasText: /-T\d/ })).toHaveText([/KZ-E01-T02 Show the plan list.*P1.*Ready/]);
  await chooseOption(page, "Readiness", "Planned, no open dependency");
  await expect(page.getByRole("listitem").filter({ hasText: /-T\d/ })).toHaveText([/KZ-E01-T06/, /SU-E01-T01/]);

  await page.getByRole("button", { name: "Clear filters" }).click();
  await page.getByRole("button", { name: "Show finished" }).click();
  await chooseOption(page, "Group by", "Status");
  await expect(page.getByRole("heading", { name: "Done" })).toBeVisible();
  await expect(page).toHaveURL("/work?view=list&status=all&group=status");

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
  await page.goto("/work?view=list&project=kaizen");
  await expect(page.getByRole("button", { name: "Show finished" })).toBeVisible();
  await page.evaluate(() => {
    const press = (name: string) =>
      [...document.querySelectorAll("button")].find((button) => button.textContent === name)!.click();
    press("Clear filters");
    press("Show finished");
  });

  await expect(page).toHaveURL("/work?view=list&status=all");
});

test("a filter works by keyboard, and its list shows the longest option in full", async ({ page }) => {
  await openFilters(page);
  const filter = page.getByRole("combobox", { name: "Readiness" });
  await filter.press("Enter");
  const longest = page.getByRole("option", { name: "Planned, no open dependency" });
  await expect(longest).toBeVisible();
  const isCut = await page.getByRole("listbox").evaluate((list) => {
    const popup = list.closest("[data-slot=select-content]")!;
    return popup.scrollWidth > popup.clientWidth;
  });
  expect(isCut).toBe(false);
  await expectNoSidewaysScroll(page);

  await page.keyboard.press("End");
  await expect(longest).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(chosenOption(page, "Readiness")).toHaveText("Planned, no open dependency");
  await expect(filter).toBeFocused();
  expect(await filter.evaluate((field) => field.scrollWidth <= field.clientWidth)).toBe(true);
  await expect(page).toHaveURL("/work?view=list&readiness=planned_without_open_dependency");

  await filter.press("Enter");
  await expect(longest).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("listbox")).toHaveCount(0);
  await expect(chosenOption(page, "Readiness")).toHaveText("Planned, no open dependency");
});

test("the panel says when no item has the ID", async ({ page }) => {
  await page.goto("/work?item=KZ-E99");
  await expect(page.getByRole("dialog").getByRole("alert")).toHaveText("No item has the ID KZ-E99.");
});

test("Now says what to do next", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL("/work");
  const inPart = (name: string) => page.getByRole("region", { name }).getByRole("listitem");

  await expect(inPart("Needs the owner")).toHaveText([/KZ-E01-T05.*Decision: Choose the format of the file/]);
  await expect(inPart("In progress")).toHaveText([/KZ-E01-T05.*Read the list task first.*claude\/KZ-E01-T05-import-plan/]);
  await expect(inPart("Can start")).toHaveText([/KZ-E01-T02/]);
  await expect(inPart("Holding others")).toHaveText([/KZ-E01-T02.*Holds 1 item, and 1 waits only/, /KZ-E01-T03/]);
  await expectNoSidewaysScroll(page);

  await inPart("In progress").getByRole("link", { name: "the list task" }).press("Enter");
  await expect(page.getByRole("dialog").getByRole("heading", { name: "Show the plan list" })).toBeVisible();

  await page.goto("/work?project=suna");
  await expect(page.getByRole("region", { name: "In progress" })).toContainText("No item here passes the filters.");
});

test("Board has a column for each status, and Planned opens by keyboard and by mouse", async ({ page }) => {
  await page.goto("/work?view=board");
  const column = (name: string) => page.getByRole("region", { name, exact: true });

  await expect(column("Ready").getByRole("listitem")).toHaveText([/KZ-E01-T02/]);
  await expect(column("Done").getByRole("listitem")).toHaveText([/KZ-E01-T01/]);
  await expect(column("Blocked")).toContainText("Nothing is blocked.");
  await expect(column("Cancelled")).toHaveCount(0);
  await expect(column("Planned")).toContainText("4");
  await expect(column("Planned").getByRole("listitem")).toHaveCount(0);
  await expectNoSidewaysScroll(page);

  await column("Planned").getByRole("button", { name: "Show Planned" }).press("Enter");
  await expect(column("Planned").getByRole("listitem")).toHaveCount(4);
  await expectNoSidewaysScroll(page);
  await column("Planned").getByRole("button", { name: "Hide Planned" }).click();
  await expect(column("Planned").getByRole("listitem")).toHaveCount(0);
});

test("every card has the same height, whatever its text", async ({ page }) => {
  await page.route("**/api/board**", async (route) => {
    const response = await route.fetch();
    const board = await response.json();
    const [short, long] = board.columns[0].items;
    short.title = "Short";
    long.title = "A title that is much longer than two lines of a narrow column, so the card has to cut it somewhere";
    long.waitsFor = ["KZ-E01-T02", "KZ-E01-T03", "KZ-E01-T04"];
    await route.fulfill({ response, json: board });
  });
  await page.goto("/work?view=board");
  await page.getByRole("button", { name: "Show Planned" }).click();
  await expect(page.getByText("Short", { exact: true })).toBeVisible();

  const cards = await page.locator("[data-item-key]").all();
  const boxes = await Promise.all(cards.map((card) => card.boundingBox()));
  expect(new Set(boxes.map((box) => Math.round(box!.height))).size).toBe(1);
  await expect(page.getByRole("region", { name: "Ready", exact: true })).not.toContainText("Can start");
  await expectNoSidewaysScroll(page);
});

test("Map asks for a project, and an epic opens by mouse and by keyboard", async ({ page }) => {
  await page.goto("/work?view=map");
  await expect(page.getByText("Choose a project")).toBeVisible();
  await page.getByRole("list", { name: "Projects" }).getByRole("button", { name: "Kaizen" }).click();
  await expect(page).toHaveURL("/work?view=map&project=kaizen");

  const map = page.getByRole("region", { name: "Map of the project" });
  const epic = map.getByRole("link", { name: "KZ-E01 · Training plans. In progress, 1 of 6 done. Daily use · Training" });
  const title = page.getByRole("dialog").getByRole("heading", { name: "Training plans" });
  await expect(map.getByText("Foundation")).toBeVisible();
  await epic.click();
  await expect(title).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(epic).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(title).toBeVisible();
  await page.keyboard.press("Escape");
  await expectNoSidewaysScroll(page);

  const { scrollWidth, clientWidth } = await map.evaluate(({ scrollWidth, clientWidth }) => ({ scrollWidth, clientWidth }));
  expect(scrollWidth > clientWidth).toBe(page.viewportSize()!.width < 452);
});

test("Map marks the epics outside the filters, and says when a project has no phases", async ({ page }) => {
  await page.goto("/work?view=map&project=kaizen&text=nothing");
  await expect(page.getByRole("status").first()).toContainText("0 of 1 epic pass the filters");
  await expect(page.getByRole("link", { name: /^KZ-E01 .*Outside the filters$/ })).toBeVisible();

  await page.goto("/work?view=map&project=suna");
  await expect(page.getByText("No phases yet")).toBeVisible();
  await expect(page.getByRole("region", { name: "Map of the project" })).toHaveCount(0);
  await page.getByRole("link", { name: "Show the epics in List" }).click();
  await expect(page).toHaveURL("/work?view=list&project=suna");

  await page.goto("/work?view=map&project=other");
  await expect(page.getByText("Project not found")).toBeVisible();
});

test("another view keeps the filters and the open item", async ({ page }) => {
  await page.goto("/work?project=kaizen&priority=p2");
  const views = page.getByRole("navigation", { name: "Views of the work" });
  await views.getByRole("link", { name: "Board" }).press("Enter");
  await expect(page).toHaveURL("/work?project=kaizen&priority=p2&view=board");
  await expect(views.getByRole("link", { name: "Board" })).toHaveAttribute("aria-current", "page");
  await expect(page.getByRole("region", { name: "Ready" })).toContainText("No item here passes the filters.");
  await openFilters(page);
  await expect(chosenOption(page, "Project")).toHaveText("Kaizen");

  await page.getByRole("button", { name: "Show Planned" }).click();
  await page.getByRole("link", { name: /KZ-E01-T03/ }).click();
  await expect(page.getByRole("dialog")).toBeVisible();

  // The panel covers the page, so the address of each view must carry the item.
  const list = await page.locator('nav[aria-label="Views of the work"] a', { hasText: "List" }).getAttribute("href");
  await page.goto(list!);
  await expect(page).toHaveURL("/work?project=kaizen&priority=p2&view=list&item=KZ-E01-T03");
  await expect(page.getByRole("dialog").getByRole("heading", { name: "Edit a plan" })).toBeVisible();
});
