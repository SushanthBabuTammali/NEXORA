import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const isPhone = (page: Page) => (page.viewportSize()?.width ?? 1440) < 640;
const errorsOf = (page: Page) => (page as Page & { __errors: string[] }).__errors;

test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  // Ignored: third-party embeds (YouTube) logging their own errors, and WebKit logging
  // Next.js prefetch requests it cancelled when the test navigated away.
  const ignore = /youtube|ytimg|googlevideo|doubleclick|_rsc=.*access control checks/i;
  page.on("pageerror", (error) => !ignore.test(error.message) && errors.push(error.message));
  page.on("console", (msg) => {
    if (msg.type() === "error" && !ignore.test(msg.location().url + " " + msg.text())) errors.push(msg.text());
  });
  (page as Page & { __errors: string[] }).__errors = errors;
});

test.afterEach(async ({ page }) => {
  expect(errorsOf(page)).toEqual([]);
});

test("home shows the hero, tabs and a live feed of posts", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "The future of AI. Beautifully understood." })).toBeVisible();
  await expect(page.getByRole("tab", { name: "For you" })).toHaveAttribute("aria-selected", "true");
  expect(await page.locator("main article").count()).toBeGreaterThan(10);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test("like, bookmark and follow work and persist", async ({ page }) => {
  await page.goto("/");
  const first = page.locator("main article").first();
  await first.getByRole("button", { name: "Like" }).click();
  await expect(first.getByRole("button", { name: "Unlike" })).toHaveAttribute("aria-pressed", "true");

  await first.getByRole("button", { name: "Bookmark" }).click();
  const title = await first.getByRole("heading").innerText();
  await page.goto("/bookmarks");
  await expect(page.getByRole("heading", { name: title })).toBeVisible();

  await page.goto("/");
  await page.getByRole("tab", { name: "Following" }).click();
  await expect(page.locator("main article").first()).toBeVisible();
});

test("primary navigation reaches every page", async ({ page }) => {
  await page.goto("/");
  const labels = isPhone(page)
    ? ["Explore", "Reels", "Videos", "Profile", "Home"]
    : ["Explore", "Reels", "Videos", "Bookmarks", "Profile", "Why NEXORA", "Contact", "Home"];
  for (const label of labels) {
    const link = page.getByRole("navigation", { name: "Primary" }).getByRole("link", { name: label }).locator("visible=true").first();
    await link.click();
    const path = { Home: "/$", "Why NEXORA": "/why" }[label as "Home"] ?? `/${label.toLowerCase()}`;
    await expect(page).toHaveURL(new RegExp(path));
  }
});

test("post page shows sample comments and accepts a reply", async ({ page }) => {
  await page.goto("/");
  await page.locator("main article").first().getByRole("heading").getByRole("link").click();
  await expect(page).toHaveURL(/\/post\//);
  const replies = page.locator("#replies");
  await expect(replies.getByText("Sample community discussion")).toBeVisible();
  await page.getByRole("textbox", { name: "Your name" }).first().fill("Test Visitor");
  await page.getByRole("textbox", { name: "Post your reply" }).fill("Great summary, thanks!");
  await page.getByRole("button", { name: "Reply", exact: true }).first().click();
  await expect(replies.getByText("Great summary, thanks!")).toBeVisible();
  await page.reload();
  await expect(page.locator("#replies").getByText("Great summary, thanks!")).toBeVisible();
});

test("reels load one player at a time and open comments", async ({ page }) => {
  await page.goto("/reels");
  await expect(page.locator("iframe")).toHaveCount(1);
  await page.getByRole("button", { name: "Comments" }).first().click();
  const sheet = page.getByRole("dialog", { name: "Comments" });
  await expect(sheet).toBeVisible();
  await expect(sheet.locator("#replies")).toBeVisible();
  await sheet.getByRole("button", { name: "Close comments" }).click();
  await expect(sheet).toBeHidden();
});

test("videos page opens a player with comments", async ({ page }) => {
  await page.goto("/videos");
  await page.locator("main ul button").first().click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.locator("iframe")).toHaveCount(1);
  await expect(dialog.locator("#replies")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
});

test("search finds posts", async ({ page }) => {
  await page.goto("/explore?q=model");
  await expect(page.getByRole("status")).toContainText("for “model”");
  expect(await page.locator("main article").count()).toBeGreaterThan(0);
});

test("chat collects a message and hands it to email", async ({ page }) => {
  await page.goto("/contact");
  await expect(page.getByRole("link", { name: /sushanthtastah@gmail\.com/ })).toBeVisible();
  await page.getByRole("button", { name: "Chat with me now" }).click();
  const chat = page.getByRole("dialog", { name: /Chat with/ });
  await expect(chat).toBeVisible();
  await chat.getByRole("button", { name: "I'm hiring" }).click();
  await expect(chat.getByText("Which role is it")).toBeVisible();
  await chat.getByRole("textbox", { name: "Message" }).fill("Junior data analyst role in Cardiff");
  await chat.getByRole("button", { name: "Send message" }).click();
  await expect(chat.getByRole("textbox", { name: "Your name" })).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(chat).toBeHidden();
});

test("theme button switches light and dark in one tap", async ({ page }) => {
  await page.goto("/");
  const toggle = page.getByRole("button", { name: /Switch to (dark|light) mode/ }).locator("visible=true").first();
  await page.evaluate(() => localStorage.setItem("nexora-theme", "light"));
  await page.reload();
  await page.getByRole("button", { name: "Switch to dark mode" }).locator("visible=true").first().click();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.getByRole("button", { name: "Switch to light mode" }).locator("visible=true").first().click();
  await expect(page.locator("html")).not.toHaveClass(/dark/);
  await expect(toggle).toBeVisible();
});

test("interests personalise the feed with visible reasons", async ({ page }) => {
  await page.goto("/");
  const picker = page.getByRole("region", { name: "What do you want to learn about?" });
  await picker.getByRole("button", { name: /AI agents/ }).click();
  await picker.getByRole("button", { name: /Show my feed/ }).click();
  await expect(picker).toBeHidden();
  await expect(page.locator("main article").first()).toContainText(/Matches your interest|Because you follow|New in the last|A different view/);
  await expect(page.getByText("Matches your interest: AI agents").first()).toBeVisible();
});

test("simple words mode explains stories and terms", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText("In simple words").first()).toBeVisible();
  await page.locator("main label:has([role=switch])").first().click();
  await expect(page.getByRole("switch", { name: "Explain news in simple words" })).not.toBeChecked();
  await expect(page.getByText("In simple words")).toHaveCount(0);
  await page.goto("/");
  await page.locator("main label:has([role=switch])").first().click();
  await page.locator("main article").first().getByRole("heading").getByRole("link").click();
  await expect(page.getByRole("heading", { name: /Why it matters/ })).toBeVisible();
});

test("reposting an unread story asks you to read it first", async ({ page }) => {
  await page.goto("/");
  const post = page.locator("main article").filter({ has: page.getByText("Read the full story") }).first();
  await post.getByRole("button", { name: "Repost" }).click();
  const ask = page.getByRole("alertdialog", { name: "Read before you repost" });
  await expect(ask).toBeVisible();
  await ask.getByRole("button", { name: "Repost anyway" }).click();
  await expect(post.getByRole("button", { name: "Undo repost" })).toBeVisible();
});

test("unkind replies get a gentle nudge", async ({ page }) => {
  await page.goto("/");
  await page.locator("main article").first().getByRole("heading").getByRole("link").click();
  await page.getByRole("textbox", { name: "Your name" }).first().fill("Tester");
  await page.getByRole("textbox", { name: "Post your reply" }).fill("what a stupid idea");
  await page.getByRole("button", { name: "Reply", exact: true }).first().click();
  await expect(page.getByRole("status").filter({ hasText: "might come across as unkind" })).toBeVisible();
  await page.getByRole("button", { name: "Post anyway" }).click();
  await expect(page.locator("#replies").getByText("what a stupid idea")).toBeVisible();
});

test("profile: create a guest profile, pick interests, see recommendations", async ({ page }) => {
  await page.goto("/login");
  await expect(page.getByRole("heading", { name: "Join NEXORA" })).toBeVisible();
  await page.getByRole("textbox", { name: "Your name" }).fill("Ada");
  await page.getByRole("button", { name: /Continue|Create my account/ }).click();
  await expect(page).toHaveURL(/\/profile/);
  await expect(page.getByRole("heading", { name: /Ada/ })).toBeVisible();
  await page.getByRole("button", { name: /Robotics/ }).click();
  await page.getByRole("button", { name: "Save interests" }).click();
  await expect(page.getByRole("heading", { name: "Recommended for you" })).toBeVisible();
  await expect(page.getByText(/Robotics/).first()).toBeVisible();
});

test("why page lists what NEXORA fixes", async ({ page }) => {
  await page.goto("/why");
  await expect(page.getByRole("heading", { name: "Recommendations you can read" })).toBeVisible();
  expect(await page.locator("main ol > li").count()).toBeGreaterThanOrEqual(8);
});

for (const theme of ["light", "dark"] as const) {
  for (const path of ["/", "/contact", "/videos", "/profile", "/login", "/why"]) {
    test(`no detectable accessibility violations on ${path} (${theme})`, async ({ page }) => {
      await page.goto(path);
      await page.evaluate((t) => localStorage.setItem("nexora-theme", t), theme);
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.reload();
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .exclude("iframe")
        .analyze();
      expect(results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
    });
  }
}
