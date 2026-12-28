import { readFile } from "node:fs/promises";
import path from "node:path";

const CACHE_PATH = path.resolve(process.cwd(), ".cache/init.json");

const MISSING = "<p>This text could not be loaded. Write to contact@seven23.io to receive it.</p>";

/**
 * The published text has no real titles: each numbered title is a list with one
 * item, so they all show "1.". Turn them into headings numbered per part. A text
 * that already has headings comes out unchanged.
 */
function withHeadings(html) {
  let number = 0;
  return html
    .replace(/<p>⸻<\/p>\s*/g, "")
    .replace(/^\s*<p>Seven23 Terms of Service and Privacy Policy<\/p>\s*/, "")
    .replace(/(<p>Last updated: [^<]*<\/p>)([\s\S]*)\1/, "$1$2")
    .replace(
      /<p>(Terms of Service|Privacy Policy)<\/p>|<ol>\s*<li>((?:(?!<\/?li>)[\s\S])*)<\/li>\s*<\/ol>/g,
      (match, part, title) => {
        if (part) {
          number = 0;
          return `<h2>${part}</h2>`;
        }
        number += 1;
        return `<h3>${number}. ${title.trim()}</h3>`;
      }
    );
}

/**
 * The server publishes the terms and the privacy policy as one text. The site has
 * one page for each, so it is cut at the title of the privacy policy, and the
 * numbered titles become the main titles of their page.
 */
function split(html) {
  const [terms, privacy] = withHeadings(html).split("<h2>Privacy Policy</h2>");
  if (!privacy) {
    console.warn("No privacy policy found in the published terms.");
  }
  const page = (part) =>
    part
      .replace("<h2>Terms of Service</h2>", "")
      .replace(/<p>Last updated: [^<]*<\/p>/, "")
      .replace(/<(\/?)h3>/g, "<$1h2>")
      .trim();
  return {
    terms: page(terms),
    privacy: privacy ? page(privacy) : MISSING,
    updated: html.match(/Last updated: ([^<]*)</)?.[1].trim() ?? null,
  };
}

export default async function () {
  try {
    const { terms_and_conditions: html } = JSON.parse(await readFile(CACHE_PATH, "utf8"));
    if (!html) throw new Error("the server has no terms");
    return split(html);
  } catch (error) {
    console.warn(
      "Could not read cached init data (.cache/init.json). Run the fetch-init script before building.",
      error.message
    );
    return { terms: MISSING, privacy: MISSING, updated: null };
  }
}
