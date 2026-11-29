import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { renderToString } from "react-dom/server";
import App from "../client/src/App";
import { contactEmail, siteName, siteOrigin } from "../shared/site";
import { getMetadata, publicRoutes } from "../shared/metadata";

const output = join(process.cwd(), "dist", "public");
const template = await readFile(join(output, "index.html"), "utf8");
const origin = new URL(process.env.SITE_URL || siteOrigin).origin;

function escape(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function metadata(route: string) {
  const page = getMetadata(route);
  if (!page)
    return '<title>Page Not Found | Janelix Tech</title><meta name="robots" content="noindex" />';
  const title = escape(page.title);
  const description = escape(page.description);
  const url = escape(origin + route);
  const socialImage = escape(origin + "/social-card.png");
  const tags = [
    "<title>" + title + "</title>",
    '<meta name="description" content="' + description + '" />',
    '<link rel="canonical" href="' + url + '" />',
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="Janelix Tech" />',
    '<meta property="og:title" content="' + title + '" />',
    '<meta property="og:description" content="' + description + '" />',
    '<meta property="og:url" content="' + url + '" />',
    '<meta property="og:image" content="' + socialImage + '" />',
    '<meta property="og:image:width" content="1200" />',
    '<meta property="og:image:height" content="630" />',
    '<meta property="og:image:alt" content="Janelix Tech, Software, AI and SaaS" />',
    '<meta name="twitter:card" content="summary_large_image" />',
    '<meta name="twitter:title" content="' + title + '" />',
    '<meta name="twitter:description" content="' + description + '" />',
    '<meta name="twitter:image" content="' + socialImage + '" />',
  ];
  if (route === "/") {
    const organization = {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: siteName,
      url: origin + "/",
      logo: origin + "/brand.svg",
      email: contactEmail,
    };
    tags.push(
      '<script type="application/ld+json">' +
        JSON.stringify(organization).replaceAll("<", "\\u003c") +
        "</script>"
    );
  }
  return tags.join("\n    ");
}

for (const route of [...Object.keys(publicRoutes), "/404"]) {
  const filename = join(
    output,
    route === "/" ? "index.html" : route.slice(1) + ".html"
  );
  const html = template
    .replace("<!--site-metadata-->", () => metadata(route))
    .replace(
      '<div id="root"></div>',
      () => '<div id="root">' + renderToString(<App path={route} />) + "</div>"
    );
  await mkdir(dirname(filename), { recursive: true });
  await writeFile(filename, html);
}
const sitemap = Object.keys(publicRoutes)
  .map(route => "  <url><loc>" + escape(origin + route) + "</loc></url>")
  .join("\n");
await writeFile(
  join(output, "sitemap.xml"),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    sitemap +
    "\n</urlset>\n"
);
await writeFile(
  join(output, "robots.txt"),
  "User-agent: *\nAllow: /\nDisallow: /api/\nSitemap: " +
    origin +
    "/sitemap.xml\n"
);
console.log(
  "Prerendered " +
    Object.keys(publicRoutes).length +
    " public routes and a custom 404."
);
