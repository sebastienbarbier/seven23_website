import { readFile } from "node:fs/promises";
import path from "node:path";

const CACHE_PATH = path.resolve(process.cwd(), ".cache/init.json");

const FALLBACK = {
  terms_and_conditions: "<p>Terms of service could not be loaded.</p>",
  terms_and_conditions_date: null,
  contact: null,
};

function normalize(data) {
  return {
    terms_and_conditions:
      data.terms_and_conditions || FALLBACK.terms_and_conditions,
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
