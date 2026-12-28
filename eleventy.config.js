import { execFileSync } from "node:child_process";
import { createRequire } from "node:module";
import { writeAvatars } from "./lib/avatars.js";
import { addPlaceholders } from "./lib/placeholders.js";

const require = createRequire(import.meta.url);
const { renderSvg } = require("./src/js/gradient.cjs");

export default function (eleventyConfig) {
  eleventyConfig.addShortcode("gradient", (mode, seed, colors) => {
    const list = String(colors || "")
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
    const id = `s${mode}${seed}`;
    const svg = renderSvg({
      id,
      seed: Number(seed) || 1,
      mode: mode || "soft",
      colors: list,
      drift: false,
    });
    return `<div class="grad grad-${mode}" data-grad="${mode}" data-seed="${Number(seed) || 1}" data-colors="${list.join(",")}" aria-hidden="true">${svg}</div>`;
  });
  eleventyConfig.addTransform("placeholders", addPlaceholders);
  eleventyConfig.on("eleventy.after", writeAvatars);
  eleventyConfig.addPassthroughCopy({ public: "/" });
  eleventyConfig.addPassthroughCopy("src/css");
  eleventyConfig.addPassthroughCopy("src/js");

  eleventyConfig.addFilter("year", () => new Date().getFullYear());

  // The day a page last changed, for search engines. The build date would tell them
  // that every page changes every week. Needs the full Git history (see build.yml).
  // The legal texts come from the server and have their own date.
  eleventyConfig.addFilter("lastChange", (inputPath, legalDate) => {
    let day = "";
    try {
      day = execFileSync("git", ["log", "-1", "--format=%cs", "--", inputPath], { encoding: "utf8" }).trim();
    } catch {
      // Without Git, the date is left out.
    }
    const legal = legalDate ? new Date(`${legalDate} UTC`) : null;
    const legalDay = legal && !Number.isNaN(legal.getTime()) ? legal.toISOString().slice(0, 10) : "";
    return day && legalDay > day ? legalDay : day;
  });

  eleventyConfig.addFilter("jsonLd", (ctx) => buildJsonLd(ctx));

  eleventyConfig.addCollection("sitemapPages", (api) =>
    api
      .getAll()
      .filter(
        (item) =>
          item.url &&
          item.url !== "/404.html" &&
          item.data?.robots !== "noindex" &&
          item.outputPath &&
          item.outputPath.endsWith(".html")
      )
      .sort((a, b) => a.url.localeCompare(b.url))
  );

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
      data: "_data",
    },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: false,
  };
}

function toAbsolute(path, base) {
  if (!base) return path || "/";
  if (!path) return `${base}/`;
  if (/^https?:\/\//i.test(path)) return path;
  const root = base.endsWith("/") ? base : `${base}/`;
  return new URL(path.replace(/^\//, ""), root).href;
}

function stripHtml(html) {
  return String(html ?? "")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function breadcrumbs(pageUrl) {
  if (!pageUrl || pageUrl === "/" || pageUrl === "/404.html") return [];

  const crumbs = [{ name: "Home", url: "/" }];
  const sections = {
    "/product/": "Product",
    "/privacy/": "Privacy",
    "/upgrade/": "Upgrade to 3.0",
    "/self-host/": "Self-host",
    "/resources/": "Resources",
    "/about-us/": "About",
    "/terms/": "Terms",
    "/privacy-policy/": "Privacy policy",
    "/legals/": "Legal notice",
  };

  if (sections[pageUrl]) {
    crumbs.push({ name: sections[pageUrl], url: pageUrl });
  }

  return crumbs;
}

function buildJsonLd(ctx) {
  const site = ctx.site || {};
  const base = site.url || "https://seven23.io";
  const pageUrl = toAbsolute(ctx.pageUrl, base);
  const image = toAbsolute(ctx.image || site.ogImage, base);
  const logo = toAbsolute(site.logo, base);
  const graph = [];

  graph.push({
    "@type": "Organization",
    "@id": `${base}/#organization`,
    name: "Seven23",
    url: `${base}/`,
    logo,
    email: "mailto:contact@seven23.io",
    founder: {
      "@type": "Person",
      name: site.author?.name,
      url: site.author?.url,
    },
    sameAs: site.sameAs,
  });

  graph.push({
    "@type": "WebSite",
    "@id": `${base}/#website`,
    name: "Seven23",
    url: `${base}/`,
    description: site.description,
    inLanguage: "en",
    publisher: { "@id": `${base}/#organization` },
  });

  if (ctx.software) {
    graph.push({
      "@type": "SoftwareApplication",
      "@id": `${base}/#app`,
      name: "Seven23",
      applicationCategory: "FinanceApplication",
      applicationSubCategory: "Budgeting",
      operatingSystem: "Web",
      url: site.appUrl,
      description: site.description,
      image,
      screenshot: toAbsolute(site.screenshot, base),
      inLanguage: "en",
      license: "https://opensource.org/license/mit",
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
      sameAs: site.appRepo,
      featureList: [
        "Manual transactions",
        "Categories",
        "Dashboard",
        "Reports for a date range",
        "Hand-entered exchange rates",
        "Currency convertor",
        "Search",
        "Recurrent transactions",
        "Multiple accounts",
        "Free sync between devices",
        "JSON import and export",
        "End-to-end encryption",
        "Sign-in with an email link or GitHub",
        "Unlock with a passkey, passphrase, or QR code",
        "Recovery key",
        "Light and dark themes",
        "Self-hosting",
      ],
      author: {
        "@type": "Person",
        name: site.author?.name,
        url: site.author?.url,
      },
      publisher: { "@id": `${base}/#organization` },
    });
  }

  if (Array.isArray(ctx.faq) && ctx.faq.length) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: ctx.faq.map((item) => ({
        "@type": "Question",
        name: stripHtml(item.q),
        acceptedAnswer: {
          "@type": "Answer",
          text: stripHtml(item.a),
        },
      })),
    });
  }

  const crumbs = breadcrumbs(ctx.pageUrl);
  if (crumbs.length) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: toAbsolute(crumb.url, base),
      })),
    });
  }

  return JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  }).replace(/</g, "\\u003c");
}
