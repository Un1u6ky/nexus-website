import { readFile } from "node:fs/promises";
import { chromium } from "@playwright/test";

const encode = async (path, type) =>
  `data:${type};base64,${(await readFile(new URL(path, import.meta.url))).toString("base64")}`;

const logo = await encode("../public/favicon.svg", "image/svg+xml");
const font = {
  en: await encode(
    "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
    "font/woff2",
  ),
  ru: await encode(
    "../node_modules/@fontsource-variable/inter/files/inter-cyrillic-wght-normal.woff2",
    "font/woff2",
  ),
};
const variants = [
  [
    "home",
    "macos-share",
    "Your devices.<br>One ecosystem.",
    "Твои устройства.<br>Одна экосистема.",
    "#ecebff",
  ],
  [
    "transfer",
    "macos-share",
    "Share files<br>across devices.",
    "Обмен файлами<br>между устройствами.",
    "#ecebff",
  ],
  [
    "screen",
    "windows-remote-desktop",
    "Control your<br>desktop remotely.",
    "Управляй рабочим<br>столом удалённо.",
    "#e8f1ff",
  ],
  [
    "camera",
    "macos-phone",
    "Use your phone’s<br>camera and mic.",
    "Камера и микрофон<br>твоего телефона.",
    "#faede9",
  ],
  [
    "controls",
    "ios-trackpad",
    "Your phone.<br>Your trackpad.",
    "Телефон как<br>сенсорная панель.",
    "#e4f6ed",
  ],
];

const browser = await chromium.launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
  });
  for (const [slug, image, en, ru, tint] of variants) {
    const screenshot = await encode(
      `../public/media/${image}.webp`,
      "image/webp",
    );
    for (const [language, heading] of [
      ["en", en],
      ["ru", ru],
    ]) {
      await page.setContent(`<!doctype html><html lang="${language}">
      <style>
        @font-face { font-family: Inter; font-weight: 100 900; src: url(${font.en}); }
        @font-face { font-family: Inter; font-weight: 100 900; src: url(${font.ru});
          unicode-range: U+0400-052F; }
        * { box-sizing: border-box; }
        body { width: 1200px; height: 630px; margin: 0; overflow: hidden; background: ${tint}; color: #18182e;
          font: 600 26px Inter, sans-serif; position: relative; }
        .brand { display: flex; align-items: center; gap: 16px; font-size: 41px; font-weight: 760; }
        .brand img { width: 65px; height: 65px; border-radius: 12px; }
        .copy { position: absolute; z-index: 1; left: 67px; top: 85px; }
        h1 { margin: 55px 0 25px; font-size: 57px; letter-spacing: -.06em; line-height: 1.08; font-weight: 760; }
        p { color: #423c8e; }
        .visual { position: absolute; left: 54%; top: ${slug === "controls" ? 205 : 83}px; width: 620px; border-radius: 20px; box-shadow: 0 20px 70px #312f7952; }
        .grid { position: absolute; inset: 30px 0 0 38%; background-image: radial-gradient(#4e4a9436 1.5px, transparent 1.5px);
          background-size: 22px 22px; mask-image: radial-gradient(ellipse, black, transparent 78%); }
      </style><div class="grid"></div><img class="visual" src="${screenshot}" alt="">
      <div class="copy"><div class="brand"><img src="${logo}" alt="">Nexus</div>
      <h1>${heading}</h1><p>macOS · Windows · Linux · Android · iPhone</p></div></html>`);
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({
        path: new URL(
          `../public/media/og-${slug}-${language}.png`,
          import.meta.url,
        ).pathname,
      });
    }
  }
} finally {
  await browser.close();
}
