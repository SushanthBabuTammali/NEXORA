import { test } from "@playwright/test";

// Visual snapshots for review: npx playwright test screenshots --project=chromium-desktop --project=chromium-phone
test.skip(!process.env.SHOTS, "Set SHOTS=1 to capture screenshots");

for (const theme of ["light", "dark"] as const) {
  for (const path of ["/", "/reels", "/videos", "/contact", "/explore", "/profile", "/login", "/why", "/post/1obdmh0"]) {
    test(`shot ${path} ${theme}`, async ({ page }, info) => {
      await page.goto(path);
      await page.evaluate((t) => localStorage.setItem("nexora-theme", t), theme);
      await page.reload();
      await page.waitForTimeout(1200);
      const name = `${info.project.name}-${theme}-${path.replace(/\//g, "_") || "home"}.png`;
      await page.screenshot({ path: `test-results/shots/${name}` });
    });
  }
}
