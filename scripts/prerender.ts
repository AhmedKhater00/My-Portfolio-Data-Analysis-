import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { readFile, writeFile } from "node:fs/promises";
import { createServer } from "vite";
import { portfolio } from "../src/data/portfolio";

const escapeHtml = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

// عنوان الوظيفة بيتبني من الأدوار، فمش محتاجين portfolio.title
const roleSummary = portfolio.roles.slice(0, 2).join(" · ");

const title = `${portfolio.name} — ${roleSummary}`;
const description = `${portfolio.name} is a fictional demo ${roleSummary.toLowerCase()} profile sharing sample work in business intelligence, analytics, and data engineering.`;
const siteUrl = "https://my-portfolio-data-analysis-green.vercel.app/";

const server = await createServer({
  configFile: "vite.config.ts",
  server: { middlewareMode: true },
  appType: "custom",
  logLevel: "error",
});
try {
  const { default: App } = await server.ssrLoadModule("/src/App.tsx");
  const { Toaster } = await server.ssrLoadModule("sonner");
  const application = createElement(
    "div",
    null,
    createElement(App),
    createElement(Toaster, {
      position: "bottom-right",
      theme: "dark",
      richColors: true,
      closeButton: true,
    }),
  );
  const rendered = renderToString(application);
  const htmlPath = new URL("../dist/index.html", import.meta.url);
  let html = await readFile(htmlPath, "utf8");
  html = html.replace(
    /<div id="root">[\s\S]*?<\/div>/,
    `<div id="root" data-prerendered="true">${rendered}</div>`,
  );
  html = html.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>${escapeHtml(title)}</title>`,
  );
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtml(description)}" />`,
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
  );

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: portfolio.name,
        url: siteUrl,
        jobTitle: roleSummary,
        description,
        email: `mailto:${portfolio.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Cairo",
          addressCountry: "EG",
        },
        sameAs: portfolio.socials.map((item) => item.url),
      },
      {
        "@type": "WebSite",
        name: `${portfolio.name} | Data Portfolio`,
        url: siteUrl,
        description,
        inLanguage: "en",
      },
    ],
  };
  html = html.replace(
    "</head>",
    `<link rel="canonical" href="${siteUrl}" />\n    <meta property="og:url" content="${siteUrl}" />\n    <script type="application/ld+json">${JSON.stringify(schema).replaceAll("<", "\\u003c")}</script>\n  </head>`,
  );
  await writeFile(htmlPath, html, "utf8");
  console.log(
    "Prerendered demo portfolio markup and structured data into dist/index.html",
  );
} finally {
  await server.close();
}