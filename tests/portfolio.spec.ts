import { test, expect } from "@playwright/test";
import { readFileSync } from "node:fs";
const data: typeof import("../src/content.json") = JSON.parse(
  readFileSync("src/content.json", "utf8"),
);
import { casesID } from "../src/casesID";
import { bioID, educationID, flowID, recordsID } from "../src/profileID";
const projects = [...data.cases, ...data.specCases];
test("project data, translation parity, routes and assets", async ({
  request,
}) => {
  expect(new Set(projects.map((p) => p.slug)).size).toBe(projects.length);
  expect(bioID).toHaveLength(data.profile.bio.length);
  expect(educationID).toHaveLength(data.profile.education.length);
  expect(recordsID[0]).toHaveLength(data.journey.length);
  expect(recordsID[1]).toHaveLength(data.skills.length);
  expect(recordsID[2]).toHaveLength(data.achievements.length);
  expect(recordsID[3]).toHaveLength(data.uses.length);
  for (const s of data.specCases) {
    expect(flowID[s.slug].length).toBeGreaterThanOrEqual(s.flow.length);
  }
  for (const p of projects) {
    expect(casesID[p.slug]).toHaveLength(3);
    expect(p.caseStudy.outcome).toBeTruthy();
    if (p.url.startsWith("https"))
      expect(
        (await request.get("/previews/" + p.slug + ".webp")).headers()[
          "content-type"
        ],
      ).toContain("image/webp");
  }
  expect(
    (await request.get("/assets/cv-felich.pdf")).headers()["content-type"],
  ).toContain("pdf");
});
test("keyboard activation, locale and persistence", async ({ page }) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: "Switch to Indonesian" })
    .press("Space");
  await expect(page.locator("html")).toHaveAttribute("lang", "id");
  await page.reload();
  await expect(page.getByText("Lihat karya")).toBeVisible();
  await expect(page.locator("iframe")).toHaveCount(0);
});
test("laptop dive, notes, next, back and forward", async ({ page }) => {
  await page.goto("/");
  await page.locator(".laptop").click();
  await expect(page.locator("h1")).toHaveText("PARLEMEN CHRONICLES");
  await expect(page).toHaveTitle(/PARLEMEN CHRONICLES/);
  await page.getByText("Read case study").click();
  await expect(page.locator(".notes")).toBeVisible();
  await expect(page.locator("article > p").first()).toContainText(
    "The official digital parliament portal",
  );
  await page.getByRole("button", { name: "Next" }).click();
  await expect(page.locator("h1")).toHaveText("SECOND HOME");
  await expect(page.locator(".notes")).toHaveCount(0);
  await page.goBack();
  await expect(page.locator("h1")).toHaveText("PARLEMEN CHRONICLES");
  await page.goForward();
  await expect(page.locator("h1")).toHaveText("SECOND HOME");
});
test("focus returns to profile trigger", async ({ page }) => {
  await page.goto("/");
  await page.locator(".badge").click();
  await page.getByText("Journey", { exact: true }).click();
  await expect(
    page.locator("header nav button", { hasText: "Studio" }),
  ).toHaveAttribute("aria-current", "page");
  await expect(page.locator(".records article")).toHaveCount(
    data.journey.length,
  );
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog")).toHaveCount(0);
  await expect(page.locator(".badge")).toBeFocused();
});
test("command palette deep link, legacy route", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Control+k");
  await expect(page.getByRole("combobox")).toBeFocused();
  await page.keyboard.type("nusantara");
  await page.keyboard.press("Enter");
  await expect(page.locator(".node")).toHaveCount(3);
  await page.goto("/#case/flighttracker");
  await expect(page.locator("h1")).toHaveText("FLIGHTTRACKER");
});
test("contact validation and tabs", async ({ page }) => {
  await page.goto("/#contacts");
  await page.getByText("Project inquiry").click();
  await page.getByRole("button", { name: "Send email" }).click();
  await expect(page.locator("input:invalid")).toHaveCount(2);
  await page.getByLabel("Email", { exact: true }).fill("bad");
  await expect(page.locator("form:invalid")).toBeVisible();
});
test("motion and gallery filters", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".laptop")).toHaveCSS("animation-name", "none");
  await page.getByText("Work", { exact: true }).click();
  await page.getByRole("button", { name: "AI", exact: true }).click();
  await expect(page.locator(".project")).toHaveCount(4);
  await expect(page.locator(".project span")).not.toContainText([
    "SECOND HOME",
    "SMARTPEMIRA",
  ]);
  await page.getByText("Systems", { exact: true }).click();
  await expect(page.locator(".project")).toHaveCount(data.specCases.length);
  await page.locator(".project").first().click();
  await expect(page.locator("h1")).toHaveText(data.specCases[0].title);
});
test("mobile native width preview, retry and exit", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.route("https://secondhomecoffee.vercel.app/**", (r) =>
    r.fulfill({ contentType: "text/html", body: "<p>Demo</p>" }),
  );
  await page.goto("/#case/second-home");
  await page.locator(".play").click();
  await expect(page.locator("dialog iframe")).toHaveCSS("width", "375px");
  await page.evaluate(() => window.dispatchEvent(new Event("offline")));
  await expect(page.getByText("Offline")).toBeVisible();
  await page.locator(".play").click();
  await expect(page.frameLocator("iframe").getByText("Demo")).toBeVisible();
  await page.locator('[title="Close preview"]').click();
  await expect(page.locator("iframe")).toHaveCount(0);
});
test("preview resize preserves iframe and toolbar labels", async ({ page }) => {
  let hits = 0;
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.route("https://secondhomecoffee.vercel.app/**", (r) => {
    hits++;
    r.fulfill({ contentType: "text/html", body: "<p>Stable</p>" });
  });
  await page.goto("/#case/second-home");
  await page.locator(".play").click();
  await expect(page.frameLocator("iframe").getByText("Stable")).toBeVisible();
  expect(hits).toBe(1);
  await page.getByRole("button", { name: "Resize" }).click();
  await expect(page.frameLocator("iframe").getByText("Stable")).toBeVisible();
  expect(hits).toBe(1);
  await page.getByRole("button", { name: "Close preview" }).click();
});
test("mobile menu avoids autofocus and palette handles empty/reduced states", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await page.locator(".mobileMenu").click();
  await expect(page.getByRole("combobox")).not.toBeFocused();
  await expect(
    page.getByRole("option", { name: /Reduced \(system\)/ }),
  ).toBeVisible();
  await page.getByRole("combobox").fill("zzzznotfound");
  await expect(
    page.getByText("No matching projects or actions."),
  ).toBeVisible();
  await page.getByRole("button", { name: "Clear search" }).click();
  await expect(page.getByRole("combobox")).toHaveValue("");
});
test("responsive hero and screenshots", async ({ page }, info) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.locator("h1").waitFor();
  await page.evaluate(() => document.fonts.ready);
  for (let [width, height] of [
    [320, 568],
    [375, 667],
    [390, 844],
    [430, 932],
    [768, 1024],
    [844, 390],
    [1024, 768],
    [1366, 768],
    [1440, 900],
    [1920, 1080],
    [2560, 1440],
  ]) {
    await page.setViewportSize({ width, height });
    expect(
      await page.evaluate(() => document.body.scrollWidth),
    ).toBeLessThanOrEqual(width);
    const laptop = (await page.locator(".laptop").boundingBox())!;
    expect(Math.abs(laptop.x + laptop.width / 2 - width / 2)).toBeLessThan(4);
    for (const [a, b] of [
      [".intro", ".actions"],
      [".badge", ".explore"],
      [".laptop", ".intro"],
      [".photo", ".intro"],
    ]) {
      const x = (await page.locator(a).boundingBox())!,
        y = (await page.locator(b).boundingBox())!;
      expect(
        x.x + x.width <= y.x ||
          y.x + y.width <= x.x ||
          x.y + x.height <= y.y ||
          y.y + y.height <= x.y,
        `${width} ${a} ${b}`,
      ).toBeTruthy();
    }
    if ([390, 1440].includes(width))
      await page.screenshot({ path: info.outputPath(`${width}.png`) });
  }
});
test("static page works without JavaScript", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto("/work.html");
  await expect(page.locator("article")).toHaveCount(
    projects.length +
      data.profile.education.length +
      data.skills.length +
      data.achievements.length,
  );
  await expect(page.locator('a[href="./#case/portal-dpm"]')).toBeVisible();
  await page.close();
});
test("deep palette search, hash filters, aliases, draft autosave and resume", async ({
  page,
}) => {
  await page.goto("/#work/ai");
  await expect(page.locator("dialog .project")).toHaveCount(4);
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog")).toHaveCount(0);

  await page.goto("/#contact");
  await expect(page).toHaveURL(/#contacts$/);
  await expect(page.locator("dialog .contact")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog")).toHaveCount(0);

  await page.keyboard.press("Control+k");
  await page.getByRole("combobox").fill("bpdpks");
  await expect(page.locator(".palette [role='option']").first()).toBeVisible();
  await page.getByRole("combobox").fill("docker");
  await expect(
    page.getByRole("option", { name: /Database & Infra/ }),
  ).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog")).toHaveCount(0);

  await page.goto("/#discuss");
  await page.locator('input[name="name"]').fill("Rina");
  await page
    .locator('textarea[name="description"]')
    .fill("Drafting a computer vision inspection tool.");
  await expect(page.locator(".draft-pill")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("dialog")).toHaveCount(0);
  await page.goto("/#discuss");
  await expect(page.locator('input[name="name"]')).toHaveValue("Rina");
  await page.locator(".clear-draft").click();
  await expect(page.locator('input[name="name"]')).toHaveValue("");
  await page.keyboard.press("Escape");

  await page.goto("/#resume");
  await expect(page.locator(".resume-head h1")).toHaveText(
    data.profile.fullName,
  );
  await expect(
    page.getByText("Politeknik Kelapa Sawit Citra Widya Edukasi", {
      exact: true,
    }),
  ).toBeVisible();
});
test("chronicles motion preview respects reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#case/portal-dpm");
  await expect(page.locator(".screen img")).toHaveAttribute(
    "src",
    "/previews/portal-dpm-motion.webp",
  );
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator(".screen img")).toHaveAttribute(
    "src",
    "/previews/portal-dpm.webp",
  );
});
test("unknown case route shows not-found recovery and copy link works", async ({
  page,
}) => {
  await page.goto("/#case/tidak-ada");
  await expect(page.locator("h1")).toHaveText("Project not found");
  await expect(page).toHaveTitle(/Project not found/);
  await page.getByRole("button", { name: "All projects" }).click();
  await expect(page.locator("dialog")).toBeVisible();
  await page.goto("/#case/second-home");
  await expect(page.getByRole("button", { name: "Copy link" })).toBeVisible();
});
test("inquiry API success and fallback states", async ({ page }) => {
  await page.route("**/api/inquiry", (r) =>
    r.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ status: "sent" }),
    }),
  );
  await page.goto("/#discuss");
  await page.locator('input[name="name"]').fill("Budi");
  await page.locator('input[name="email"]').fill("budi@example.com");
  await page
    .locator('textarea[name="description"]')
    .fill("Need a web portfolio and dashboard.");
  await page.getByRole("button", { name: "Send email" }).click();
  await expect(page.getByRole("status")).toContainText("Inquiry sent");
});
test("all projects remain reachable in sequence", async ({ page }) => {
  await page.goto("/#case/portal-dpm");
  for (const p of projects) {
    await expect(page.locator("h1")).toHaveText(p.title);
    await page.getByRole("button", { name: "Next" }).click();
  }
  await expect(page.locator("h1")).toHaveText(projects[0].title);
});
test("opening another route cancels entry motion", async ({ page }) => {
  await page.goto("/");
  await page.getByText("Explore work", { exact: true }).click();
  await page.getByText("Contact", { exact: true }).click();
  await page.waitForTimeout(700);
  await expect(page).toHaveURL(/#contacts$/);
  await page.keyboard.press("Escape");
  await expect(page.locator(".hero")).toBeVisible();
});
test("visual comparison", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const [width, height] of [
    [1440, 900],
    [390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    await page.goto("/");
    await page.locator(".portrait").waitFor();
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot(`hero-${width}.png`, {
      mask: [page.locator("footer>span")],
      maxDiffPixelRatio: 0.025,
      threshold: 0.25,
    });
  }
});
