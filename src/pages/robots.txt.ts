import type { APIRoute } from "astro";

export const GET: APIRoute = ({ site }) => {
  const preview =
    process.env.CF_PAGES_BRANCH && process.env.CF_PAGES_BRANCH !== "main";
  const rules =
    preview || !site
      ? "User-agent: *\nDisallow: /\n"
      : `User-agent: *\nAllow: /\nSitemap: ${new URL("sitemap.xml", site)}\n`;
  return new Response(rules, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
