import { test, expect } from "@playwright/test";

test("browse both projects and open ORBIT directly", async ({ page }) => {
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.route("https://fonts.googleapis.com/**", route => route.abort());
  await page.goto("/");
  const projects = page.locator("#projects-section");
  const growthMind = projects.getByRole("link", { name: /^GrowthMind/ });
  const screens = growthMind.locator("img");
  await expect(screens).toHaveCount(3);
  await growthMind.scrollIntoViewIfNeeded();
  for (const screen of await screens.all()) {
    await screen.evaluate(el => el.decode());
    await expect(screen).toBeVisible();
  }
  await projects.getByRole("link", { name: /^ORBIT/ }).click();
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
  await projects.getByRole("link", { name: /^GrowthMind/ }).click();
  await expect(page).toHaveURL(/\/growthmind$/);
  await expect(page.getByAltText("GrowthMind app screens")).toBeVisible();
  expect(errors).toEqual([]);
});

test("explore the GrowthMind prototype", async ({ page }) => {
  await page.route("https://fonts.googleapis.com/**", route => route.abort());
  await page.goto("/growthmind");
  await page.getByRole("button", {name:"Try GrowthMind demo"}).click();
  const demo = page.getByRole("dialog");
  for (const name of ["Start run","Pause timer","Resume timer","Stop focus","Stay","Finish session","Continue","Continue","See chart","Weekly view","Planner","Habit list","Add habit","Back to habits","Running benefits","In a month","In an hour","Restart"]) {
    await demo.locator("img").evaluate(el => el.decode());
    await demo.getByRole("button", {name, exact:true}).click({timeout:3000});
  }
  await page.keyboard.press("Escape");
  await expect(demo).toHaveCount(0);
});

test("navigate ORBIT hotspots and the screen gallery", async ({ page }) => {
  await page.route("https://fonts.googleapis.com/**", route => route.abort());
  await page.goto("/orbit");
  await page.getByRole("button", { name: "Try the demo" }).click();
  const demo = page.getByRole("dialog");
  const view = demo.locator("img");
  for (const name of ["Telemetry", "Earth", "Orbit", "200 AU", "Sun", "Radius"]) {
    await view.evaluate(el => el.decode());
    await demo.getByRole("button",{name, exact:true}).last().click({timeout:3000});
  }
  await expect(demo.getByText(/Solar radius/)).toBeVisible();
  await demo.getByRole("button",{name:"Mars",exact:true}).click();
  await view.evaluate(el => el.decode());
  await demo.getByRole("button",{name:"Surface"}).click();
  await expect(demo.getByText(/Valles Marineris/)).toBeVisible();
  await page.keyboard.press("Escape");
  await page.getByRole("button",{name:/Explore mobile screen: Follow/}).click({timeout:3000});
  await expect(view).toHaveAttribute("alt","ISS console preview");
  await demo.getByText(/Close/).click();
});

for (const name of ["ORBIT", "GrowthMind"]) {
  test(name + " homepage demo link survives refresh", async ({ page }) => {
    await page.route("https://fonts.googleapis.com/**", route => route.abort());
    await page.goto("/");
    await page.getByRole("link", { name: "Try " + name + " demo" }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.reload();
    await expect(page.getByRole("dialog")).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page).toHaveURL("/" + name.toLowerCase());
    await expect(page.getByRole("dialog")).toHaveCount(0);
  });
}
