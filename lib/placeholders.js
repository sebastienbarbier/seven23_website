import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { getAvatar } from "./avatars.js";

// A very small drawing of each image, shown until the real one arrives. It is made
// when the site is built and goes in the head of the page, so the image tags and
// their alt texts stay as they are written.

const LONG_SIDE = 9;
const COLORS = 5;
const cache = new Map();

const load = (src) => getAvatar(src) ?? readFile(path.join("public", src));

const hex = (rgb) => {
  const six = rgb.map((v) => v.toString(16).padStart(2, "0")).join("");
  return `#${/^(.)\1(.)\2(.)\3$/.test(six) ? six[0] + six[2] + six[4] : six}`;
};

async function draw(src) {
  const input = sharp(await load(src));
  const meta = await input.metadata();
  const ratio = LONG_SIDE / Math.max(meta.width, meta.height);
  const w = Math.max(1, Math.round(meta.width * ratio));
  const h = Math.max(1, Math.round(meta.height * ratio));
  // Two steps: the few colors are chosen on the reduced image, not on the original.
  const small = await input
    .flatten({ background: "#fff" })
    .resize(w, h, { fit: "fill" })
    .png()
    .toBuffer();
  const { data, info } = await sharp(await sharp(small).png({ palette: true, colours: COLORS, dither: 0 }).toBuffer())
    .removeAlpha()
    .toColourspace("srgb")
    .raw()
    .toBuffer({ resolveWithObject: true });

  const at = (x, y) => {
    const i = (y * w + x) * info.channels;
    return hex([data[i], data[i + 1], data[i + 2]]);
  };
  const paths = new Map();
  const count = new Map();
  for (let y = 0; y < h; y += 1) {
    for (let x = 0; x < w; ) {
      const color = at(x, y);
      let run = 1;
      while (x + run < w && at(x + run, y) === color) run += 1;
      paths.set(color, `${paths.get(color) ?? ""}M${x} ${y}h${run}v1h-${run}z`);
      count.set(color, (count.get(color) ?? 0) + run);
      x += run;
    }
  }
  // The most common color is the background, the others are drawn on it.
  const [base] = [...count].sort((a, b) => b[1] - a[1])[0];
  paths.delete(base);
  const shapes = [...paths].map(([color, d]) => `<path fill='${color}' d='${d}'/>`).join("");
  return (
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w} ${h}'>` +
    `<filter id='b' x='0' y='0' width='1' height='1'><feGaussianBlur stdDeviation='.5' edgeMode='duplicate'/></filter>` +
    `<g filter='url(#b)'><path fill='${base}' d='M0 0h${w}v${h}H0z'/>${shapes}</g></svg>`
  );
}

async function placeholder(src) {
  const key = getAvatar(src) ? src : `${src}:${(await stat(path.join("public", src))).mtimeMs}`;
  if (!cache.has(key)) cache.set(key, draw(src));
  return cache.get(key);
}

const encode = (svg) => svg.replace(/#/g, "%23");

/** Eleventy transform: one style in the head, with one rule for each image. */
export async function addPlaceholders(html) {
  if (!this.page.outputPath?.endsWith(".html")) return html;
  const sources = new Set(
    [...html.matchAll(/<img\b[^>]*?\ssrc="([^"]+)"/g)].map((match) => match[1]).filter((src) => !src.endsWith(".svg"))
  );
  const jobs = [...sources].map((src) => [src, `img[src="${src}"]`]);
  for (const [picture] of html.matchAll(/<picture>.*?<\/picture>/gs)) {
    const dark = picture.match(/<source srcset="([^" ]+)[^>]*data-dark/)?.[1];
    const src = picture.match(/<img\b[^>]*?\ssrc="([^"]+)"/)?.[1];
    if (dark && src) jobs.push([dark, `[data-theme="dark"] img[src="${src}"]`]);
  }
  const rules = await Promise.all(
    jobs.map(async ([src, selector]) => {
      try {
        return `${selector}{background-image:url("data:image/svg+xml,${encode(await placeholder(src))}")}`;
      } catch (error) {
        console.warn(`No placeholder for ${src}:`, error.message);
        return "";
      }
    })
  );
  const css = [...new Set(rules)].join("");
  return css ? html.replace("</head>", () => `<style>${css}</style>\n</head>`) : html;
}
