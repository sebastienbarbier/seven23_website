import { readFile } from "node:fs/promises";
import path from "node:path";

const CACHE_PATH = path.resolve(process.cwd(), ".cache/init.json");

const FALLBACK = {
  terms_and_conditions: "<p>Terms of service could not be loaded.</p>",
  terms_and_conditions_date: null,
  contact: null,
};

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

function normalize(data) {
  return {
    terms_and_conditions: withHeadings(
      data.terms_and_conditions || FALLBACK.terms_and_conditions
    ),
    terms_and_conditions_date: data.terms_and_conditions_date ?? null,
    contact: data.contact ?? null,
  };
}

export default async function () {
  try {
    const raw = await readFile(CACHE_PATH, "utf8");
    return normalize(JSON.parse(raw));
  } catch (error) {
    console.warn(
      "Could not read cached init data (.cache/init.json). Run the fetch-init script before building.",
      error.message
    );
    return FALLBACK;
  }
}
