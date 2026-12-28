import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

// Contributor photos are copied to the site when it is built, so the browser of a
// visitor never has to contact GitHub.

const FOLDER = "/images/contributors/";
const files = new Map();

export const getAvatar = (src) => files.get(src);

/** Download one photo and return its address on the site, or null without an answer. */
export async function copyAvatar({ id, avatar_url: from }) {
  const src = `${FOLDER}${id}.webp`;
  try {
    const url = new URL(from);
    url.searchParams.set("s", "240");
    const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!response.ok) throw new Error(`${response.status}`);
    const image = sharp(Buffer.from(await response.arrayBuffer()));
    files.set(
      src,
      await image.flatten({ background: "#fff" }).resize(160, 160).webp({ quality: 80 }).toBuffer()
    );
  } catch (error) {
    console.warn(`Could not copy the photo of contributor ${id}:`, error.message);
  }
  return files.has(src) ? src : null;
}

/** Eleventy event: write the photos next to the built pages. */
export async function writeAvatars({ directories }) {
  if (!files.size) return;
  await mkdir(path.join(directories.output, FOLDER), { recursive: true });
  await Promise.all([...files].map(([src, data]) => writeFile(path.join(directories.output, src), data)));
}
