import { copyFile } from "node:fs/promises";
import { defineConfig } from "astro/config";
import { loadEnv } from "vite";

const { SITE_URL } = loadEnv(
  process.env.NODE_ENV ?? "production",
  process.cwd(),
  "",
);
const origin = process.env.SITE_URL || SITE_URL;
const site = origin ? new URL(origin) : undefined;
if (site && (site.protocol !== "https:" || site.href !== site.origin + "/")) {
  throw new Error(
    "SITE_URL must be an HTTPS origin without a path, query or fragment.",
  );
}

export default defineConfig({
  site: site?.origin,
  trailingSlash: "always",
  integrations: [
    {
      name: "cloudflare-localized-404",
      hooks: {
        "astro:build:done": async ({ dir }) => {
          await copyFile(
            new URL("ru/404/index.html", dir),
            new URL("ru/404.html", dir),
          );
        },
      },
    },
  ],
});
