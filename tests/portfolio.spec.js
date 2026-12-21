import { test, expect } from "@playwright/test";

test("browse both projects and open ORBIT directly", async ({ page }) => {
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.route("https://fonts.googleapis.com/**", route => route.abort());
  await page.goto("/");
  const projects = page.locator("#projects-section");
  const growthMind = projects.getByRole("link", { name: /GrowthMind/ });
  const banner = growthMind.locator('img[src*="growthmind-default"]');
  const hover = growthMind.locator('img[src*="growthmind-hover"]');
  await growthMind.scrollIntoViewIfNeeded();
  for (const image of [banner, hover]) {
    await image.evaluate(el => el.decode());
  }
  await expect(banner).toHaveCSS("opacity", "1");
  await expect(hover).toHaveCSS("opacity", "0");
  if (!test.info().project.use.hasTouch) {
    await growthMind.hover();
    await expect(banner).toHaveCSS("opacity", "0");
    await expect(hover).toHaveCSS("opacity", "1");
    await page.mouse.move(0, 0);
    await expect(banner).toHaveCSS("opacity", "1");
    await expect(hover).toHaveCSS("opacity", "0");
  }
  await projects.getByRole("link", { name: /ORBIT/ }).click();
  await expect(page).toHaveURL(/\/orbit$/);
  await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
  await page.reload();
  await expect(page.getByRole("heading", { name: "ORBIT" })).toBeVisible();
  for (const value of ["38/38", "62/62", "106"]) {
    await expect(page.getByText(value, { exact: true })).toBeVisible();
  }
  const main = page.getByRole("main");
  await expect(main.locator("img")).toHaveCount(7);
  for (const img of await main.locator("img").all()) {
    await img.scrollIntoViewIfNeeded();
    await img.evaluate(el => el.decode());
  }
  expect(await main.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  await page.locator("header").getByRole("button", { name: "Projects" }).click();
  await expect(projects).toBeInViewport();
  await projects.getByRole("link", { name: /GrowthMind/ }).click();
  await expect(page).toHaveURL(/\/growthmind$/);
  await expect(page.getByAltText("GrowthMind app screens")).toBeVisible();
  expect(errors).toEqual([]);
});
