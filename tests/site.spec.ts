import { join } from "node:path";
import { expect, test } from "@playwright/test";
import { contentRoutes } from "../src/lib/routes";

test.describe("Static route coverage", () => {
  test.skip(
    ({ browserName }) => browserName !== "chromium",
    "Static route coverage runs once.",
  );
  for (const [prefix, language] of [
    ["", "en"],
    ["/ru", "ru"],
  ] as const) {
    test(`all ${language} pages have SEO metadata and reachable internal links`, async ({
      page,
      request,
      baseURL,
    }) => {
      test.setTimeout(90_000);
      const sitemap = await (await request.get("/sitemap.xml")).text();
      const robots = await (await request.get("/robots.txt")).text();
      const known = new Set<string>();
      const targets = new Set<string>();
      for (const slug of ["", ...contentRoutes]) {
        const path = prefix + "/" + (slug ? slug + "/" : "");
        const response = await page.goto(path, {
          waitUntil: "domcontentloaded",
        });
        expect(response?.ok(), path).toBe(true);
        await expect(page.locator("html")).toHaveAttribute("lang", language);
        await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
        const canonical = await page
          .locator('link[rel="canonical"]')
          .getAttribute("href");
        expect(new URL(canonical!).pathname).toBe(path);
        expect(sitemap).toContain(`<loc>${canonical}</loc>`);
        expect(robots).toContain(
          `Sitemap: ${new URL("/sitemap.xml", canonical!)}`,
        );
        await expect(page.locator('link[hreflang="en"]')).toHaveCount(1);
        await expect(page.locator('link[hreflang="ru"]')).toHaveCount(1);
        await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
        await expect(
          page.locator('meta[name="description"]'),
        ).not.toHaveAttribute("content", "");
        const structuredData = JSON.parse(
          (await page
            .locator('script[type="application/ld+json"]')
            .textContent())!,
        );
        expect(structuredData["@graph"][0]["@type"]).toBe(
          slug ? "BreadcrumbList" : "WebSite",
        );
        const shareImage = await page
          .locator('meta[property="og:image"]')
          .getAttribute("content");
        targets.add(new URL(shareImage!).pathname);
        for (const ref of await page
          .locator("a[href], img[src]")
          .evaluateAll((nodes) =>
            nodes.map((node) =>
              node instanceof HTMLAnchorElement
                ? node.href
                : (node as HTMLImageElement).src,
            ),
          )) {
          if (ref.startsWith(baseURL! + "/")) {
            const target = new URL(ref);
            targets.add(target.pathname);
            if (target.hash) known.add(target.pathname + target.hash);
          }
        }
      }
      for (const path of targets) {
        const response = await request.get(path);
        expect(response.ok(), path).toBe(true);
      }
      for (const fullPath of known) {
        const url = new URL(fullPath, baseURL!);
        await page.goto(url.pathname, { waitUntil: "domcontentloaded" });
        await expect(page.locator(`[id="${url.hash.slice(1)}"]`)).toHaveCount(
          1,
        );
      }
    });
  }
});

test("language switch keeps the route and theme persists", async ({ page }) => {
  await page.goto("/docs/ios/");
  await page.getByRole("link", { name: "Русский" }).click();
  await expect(page).toHaveURL(/\/ru\/docs\/ios\/$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Nexus для iPhone",
  );
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem("nexus-language")))
    .toBe("ru");
  await page.getByLabel("Тема", { exact: true }).selectOption("dark");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByLabel("Тема", { exact: true }).selectOption("light");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  await page.getByLabel("Тема", { exact: true }).selectOption("system");
  await expect(page.locator("html")).not.toHaveAttribute("data-theme");
});

test("restores the chosen language on the homepage", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.getByRole("link", { name: "Русский" }).click();
  await expect(page).toHaveURL(/\/ru\/$/);

  await page.goto("/?utm_source=language-test#compatibility");
  await expect(page).toHaveURL(
    /\/ru\/\?utm_source=language-test#compatibility$/,
  );
  await expect(page.locator("html")).toHaveAttribute("lang", "ru");

  await page.goto("/docs/ios/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await page.goto("/ru/");
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL((url) => url.pathname === "/");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
});

test("theme follows system by default", async ({ browser, baseURL }) => {
  for (const [colorScheme, color] of [
    ["dark", "rgb(245, 245, 255)"],
    ["light", "rgb(24, 24, 46)"],
  ] as const) {
    const page = await browser.newPage({
      baseURL,
      colorScheme,
      reducedMotion: "reduce",
    });
    try {
      await page.goto("/");
      await expect(page.locator("body")).toHaveCSS("color", color);
      await expect(page.locator("html")).not.toHaveAttribute("data-theme");
    } finally {
      await page.close();
    }
  }
});

test("installer selection on Android, manual choice and architecture", async ({
  page,
  request,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "userAgent", {
      get: () => "Mozilla/5.0 (Linux; Android 15)",
    });
  });
  const catalog = await (await request.get("/release-catalog.json")).json();
  await page.goto("/download/");
  await expect(page.locator("#android [data-recommended]")).toBeVisible();
  await expect(page.locator("[data-recommended]:visible")).toHaveCount(1);
  await page
    .getByRole("navigation", { name: "Choose your platform" })
    .getByRole("link", { name: "macOS" })
    .click();
  await expect(page).toHaveURL(/#macos$/);
  const links = await page
    .locator(".file-link")
    .evaluateAll((nodes) =>
      nodes.map((node) => (node as HTMLAnchorElement).href),
    );
  expect(links.length).toBeGreaterThanOrEqual(5);
  for (const link of links)
    expect(
      catalog.assets.find(
        (asset: { browser_download_url: string }) =>
          asset.browser_download_url === link,
      ),
    ).toBeTruthy();
  const select = page.locator("#macos [data-architecture]");
  if (await select.isVisible()) {
    const choices = await select
      .locator("option")
      .evaluateAll((options) =>
        options.map((option) => (option as HTMLOptionElement).value),
      );
    const selected = choices.find((arch) => arch && arch !== "Universal")!;
    await select.selectOption(selected);
    const displayed = await page
      .locator("#macos [data-arch]:visible")
      .evaluateAll((rows) =>
        rows.map((row) => (row as HTMLElement).dataset.arch),
      );
    expect(displayed).toContain(selected);
    expect(
      displayed.every((arch) => arch === selected || arch === "Universal"),
    ).toBe(true);
  }
  await expect(page.locator("#android .file-link").first()).toHaveAttribute(
    "href",
    /\/releases\/download\/.+\.apk$/,
  );
  await expect(page.locator("#ios .file-link").first()).toHaveAttribute(
    "href",
    /\/releases\/download\/.+\.ipa$/,
  );
});

test("important content and links work without JavaScript", async ({
  browser,
  baseURL,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto("/ru/download/");
  await expect(page.locator("#linux .file-link").first()).toBeVisible();
  await expect(page.locator("#android .file-link").first()).toBeVisible();
  await page.getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/\/download\/$/);
  await page.close();
});

test("page not found and Changelog", async ({ page }) => {
  const missing = await page.goto("/an-unpublished-route/");
  expect(missing?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Page not found",
  );
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );
  await page.goto("/changelog/");
  await expect(
    page.getByRole("link", { name: "Release on GitHub" }),
  ).toHaveAttribute("href", /\/releases\/tag\/v?\d/);
  await expect(page.locator(".release-notes")).not.toBeEmpty();
});

test("responsive layout, keyboard navigation and rendering", async ({
  page,
}, info) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  for (const width of [320, 390, 768, 1280, 1536]) {
    await page.setViewportSize({ width, height: 900 });
    for (const route of ["/", "/ru/", "/download/", "/ru/features/"]) {
      await page.goto(route, { waitUntil: "networkidle" });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(overflow, `${route} @ ${width}px`).toBe(false);
      if (width === 390 && route === "/") {
        const skip = page.getByRole("link", { name: "Skip to content" });
        if (info.project.name === "WebKit") await skip.focus();
        else await page.keyboard.press("Tab");
        await expect(skip).toBeFocused();
        await page.keyboard.press("Enter");
        await expect(page.locator("main")).toBeFocused();
        const menu = page.locator(".mobile-nav summary");
        await menu.click();
        await expect(
          page
            .getByRole("navigation", { name: "Main navigation" })
            .getByRole("link", { name: "Documentation" }),
        ).toBeVisible();
        await menu.click();
      }
      const audit = process.env.NEXUS_SCREENSHOTS;
      if (
        audit &&
        info.project.name === "Chromium" &&
        [390, 1536].includes(width)
      ) {
        const name =
          route.replace(/^\//, "").replaceAll("/", "-").replace(/-$/, "") ||
          "home";
        await page.screenshot({
          path: join(audit, `${name}-${width}.png`),
          fullPage: true,
          animations: "disabled",
        });
      }
    }
  }
  expect(errors).toEqual([]);
});
