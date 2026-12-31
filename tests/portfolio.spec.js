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
  await expect(main.locator("img")).toHaveCount(0);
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

for (const url of ["/orbit#tracker", "/orbit?demo=1"]) {
  test("inline ORBIT tracker " + url, async ({ page }) => {
    await page.goto(url);
    const tracker = page.locator("#tracker");
    await expect(tracker).toBeInViewport();
    await expect(page.getByRole("dialog")).toHaveCount(0);
    const monitor = tracker.locator('iframe[title="ORBIT interactive satellite monitor"]');
    await expect(monitor).toBeVisible();
    await expect(monitor).toHaveAttribute("src", "https://orbit-neon-tau.vercel.app");
    await expect(tracker.getByRole("link", { name: /Open full screen/ })).toHaveAttribute("href", "https://orbit-neon-tau.vercel.app");
    await expect(tracker.getByRole("heading", { name: "Explore ORBIT" })).toBeVisible();
    expect(await tracker.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  });
}

for (const name of ["GrowthMind"]) {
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

test("portfolio preferences, work-first layout, and experience details", async ({ page }) => {
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("/starlight.html");
  await expect(page.locator("#work .project-card")).toHaveCount(2);
  await expect(page.locator("#rail li:not([data-copy]) button")).toHaveCount(4);
  await expect(page.getByRole("button", { name: /Riot Games Playtest Participant/ })).toBeVisible();
  for (const theme of ["Light theme", "Dark theme"]) {
    await page.getByRole("button", { name: theme, exact: true }).click();
    await expect(page.getByRole("button", { name: theme, exact: true })).toHaveAttribute("aria-pressed", "true");
    for (const layout of ["Readable", "Artistic"]) {
      await page.getByRole("button", { name: layout, exact: true }).click();
      await expect(page.locator("html")).toHaveAttribute("data-layout", layout.toLowerCase());
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    }
  }
  await page.getByRole("button", { name: "Light theme" }).click();
  await page.getByRole("button", { name: "Readable", exact: true }).click();
  await page.goto("/starlight.html");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await expect(page.locator("html")).toHaveAttribute("data-layout", "readable");
  await page.locator('li:not([data-copy]) [data-experience="2"]').click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByRole("dialog").getByText("Playtest Participant")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  expect(errors).toEqual([]);
});

test("artistic experience carousel moves, pauses and stays static in Readable mode", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/starlight.html");
  const rail = page.locator("#rail");
  await expect(rail).toHaveAttribute("data-loop", "true");
  await expect.poll(() => rail.evaluate(el => el.scrollLeft)).toBeGreaterThan(0);
  await page.getByRole("button", { name: "Pause carousel" }).click();
  const pausedAt = await rail.evaluate(el => el.scrollLeft);
  await page.waitForTimeout(250);
  expect(await rail.evaluate(el => el.scrollLeft)).toBe(pausedAt);
  await page.getByRole("button", { name: "Next company" }).click();
  expect(await rail.evaluate(el => el.scrollLeft)).not.toBe(pausedAt);
  await page.getByRole("button", { name: "Readable", exact: true }).click();
  await expect(rail).toHaveAttribute("data-loop", "false");
  await expect(page.getByRole("button", { name: "Play carousel" })).not.toBeVisible();
});

test("GrowthMind persona, borderless galleries, and prototype entry", async ({ page }) => {
  await page.route("https://fonts.googleapis.com/**", route => route.abort());
  await page.goto("/growthmind");
  const portrait = page.getByAltText("Illustrative portrait of fictional student persona Hana Song");
  await portrait.scrollIntoViewIfNeeded();
  await portrait.evaluate(el => el.decode());
  for (const [label, count] of [
    ["GrowthMind mid-fidelity wireframes", 6],
    ["GrowthMind final interface screens", 12],
  ]) {
    const gallery = page.getByRole("region", { name: label, exact: true });
    const track = gallery.getByLabel(label + " scroll area");
    await gallery.scrollIntoViewIfNeeded();
    await expect(track.locator("article")).toHaveCount(count);
    expect(await track.evaluate(el => el.scrollWidth > el.clientWidth)).toBe(true);
    const previous = gallery.getByRole("button", { name: "Previous screens" });
    const next = gallery.getByRole("button", { name: "Next screens" });
    await expect(previous).toBeDisabled();
    await next.click();
    await expect(previous).toBeEnabled();
    await previous.click();
    await expect(previous).toBeDisabled();
    expect(await track.locator("article").first().locator("a, button").evaluate(el => getComputedStyle(el).borderWidth)).toBe("0px");
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  await page.getByRole("button", { name: "Try Sign In", exact: true }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("GrowthMind flow is readable and galleries auto-advance with pause", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.route("https://fonts.googleapis.com/**", route => route.abort());
  await page.goto("/growthmind");
  const diagram = page.getByRole("figure", { name: "GrowthMind user flow diagram" });
  await expect(diagram.getByText("Home · Garden overview")).toBeVisible();
  await expect(diagram.getByRole("heading", { level: 3 })).toHaveCount(5);
  await expect(diagram.getByRole("link", { name: "View original flow" })).toBeVisible();
  await diagram.scrollIntoViewIfNeeded();
  expect(await diagram.evaluate(el => el.scrollWidth <= el.clientWidth)).toBe(true);
  for (const label of ["GrowthMind mid-fidelity wireframes", "GrowthMind final interface screens"]) {
    const gallery = page.getByRole("region", { name: label });
    const track = gallery.getByLabel(label + " scroll area");
    await track.scrollIntoViewIfNeeded();
    await page.mouse.move(0, 0);
    await expect.poll(() => track.evaluate(el => el.scrollLeft), { timeout: 7000 }).toBeGreaterThan(0);
    await gallery.getByRole("button", { name: "Pause carousel" }).click();
    await page.waitForTimeout(800);
    const pausedAt = await track.evaluate(el => el.scrollLeft);
    await page.mouse.move(0, 0);
    await page.locator("body").click({ position: { x: 1, y: 1 } });
    await page.waitForTimeout(3800);
    expect(await track.evaluate(el => el.scrollLeft)).toBe(pausedAt);
    await expect(gallery.getByRole("button", { name: "Play carousel" })).toBeVisible();
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("portfolio narrative, project links, and validation boundaries", async ({ page }) => {
  const errors = [];
  page.on("pageerror", err => errors.push(err.message));
  // Test the portfolio shell; independently hosted apps require their own suite.
  await page.route("https://**/*", route => route.abort());
  await page.goto("/starlight.html");
  await expect(page.getByText("Technical Product Designer", { exact: true })).toBeVisible();
  for (const skill of ["UX/UI Design", "Front-End Development", "Quality Assurance & Automation"]) {
    await expect(page.locator(".intro-detail")).toContainText(skill);
  }
  await expect(page.getByText("Seven years in behavioral care", { exact: false })).toBeVisible();
  const links = [["ABA Companion","/aba-companion"],["GrowthMind","/growthmind"],["ORBIT","/orbit"]];
  for (const [name, path] of links) {
    const link = page.locator(`#work a[href="${path}"]`).first();
    await expect(link).toBeAttached();
    await page.goto(path);
    await expect(page.getByRole("heading", {name,level:1})).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    if(name==="ORBIT"){
      const persona=page.getByRole("heading",{name:"Target user"});
      const flow=page.getByRole("heading",{name:"Tracking flow"});
      await expect(persona).toBeVisible();
      await expect(page.getByText("Satellite operations trainee",{exact:true})).toBeVisible();
      await expect(flow).toBeVisible();
      await expect(page.getByText("No / unsure · Check source")).toBeVisible();
      const challengeY=await page.getByRole("heading",{name:"The challenge",exact:true}).evaluate(el=>el.offsetTop);
      const demoY=await page.locator("#tracker").evaluate(el=>el.offsetTop);
      expect(challengeY).toBeLessThan(demoY);
      await expect(page.getByText("not live orbital positions",{exact:false})).toBeVisible();
      await expect(page.getByText("not evidence of user comprehension",{exact:false})).toBeVisible();
    } else if(name==="ABA Companion"){
      await expect(page.getByText("After seven years in behavioral care",{exact:false})).toBeVisible();
      await expect(page.getByRole("heading",{name:"Workflow comparison"})).toBeVisible();
      await expect(page.getByText("not a timed comparison",{exact:false})).toBeVisible();
      await expect(page.locator("#demo iframe")).toHaveAttribute("src",/practice=schedule/);
      await page.getByRole("button",{name:"Active session",exact:true}).click();
      await expect(page.locator("#demo iframe")).toHaveAttribute("src",/practice=session/);
    } else {
      await expect(page.getByText("respondent count and raw responses are not available",{exact:false})).toBeVisible();
      await expect(page.getByText("Design response: Plant growth metaphor")).toBeVisible();
      await expect(page.getByText("usability outcomes have not yet been measured",{exact:false})).toBeVisible();
    }
    await page.goto("/starlight.html");
  }
  expect(errors).toEqual([]);
});
