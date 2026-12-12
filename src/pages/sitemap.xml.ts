import type { APIRoute } from "astro";
import { pageUrl } from "../data/site";
import { contentRoutes } from "../lib/routes";

export const GET: APIRoute = ({ site }) => {
  const urls = site
    ? ["", ...contentRoutes].flatMap((slug) => {
        const en = new URL(pageUrl("en", slug), site).href;
        const ru = new URL(pageUrl("ru", slug), site).href;
        const alternates = `<xhtml:link rel="alternate" hreflang="en" href="${en}" /><xhtml:link rel="alternate" hreflang="ru" href="${ru}" /><xhtml:link rel="alternate" hreflang="x-default" href="${en}" />`;
        return [en, ru].map(
          (loc) => `  <url><loc>${loc}</loc>${alternates}</url>`,
        );
      })
    : [];
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
};
