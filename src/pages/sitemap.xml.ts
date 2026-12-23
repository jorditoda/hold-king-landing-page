import type { APIRoute } from "astro";
import { localePath, locales } from "i18n/home";

const legalPaths = [
  "/privacy-policy/",
  "/terms-and-conditions/",
  "/cookies-policy/",
];

export const GET: APIRoute = ({ site }) => {
  const absolute = (path: string) => new URL(path, site).href;
  const alternates = locales
    .map(
      (l) =>
        `<xhtml:link rel="alternate" hreflang="${l}" href="${absolute(localePath[l])}"/>`
    )
    .join("");
  const urls = [
    ...locales.map(
      (l) => `<url><loc>${absolute(localePath[l])}</loc>${alternates}</url>`
    ),
    ...legalPaths.map((path) => `<url><loc>${absolute(path)}</loc></url>`),
  ];
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join("\n")}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml" } }
  );
};
