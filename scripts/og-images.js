// Draws the images that show when a page is shared (public/images/og).
// Run it after a change of the titles or the screenshots, with the site on port 8085:
//   npm install --no-save playwright && npx playwright install chromium
//   node scripts/og-images.js
import { writeFile } from "node:fs/promises";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const { renderSvg } = require("../src/js/gradient.cjs");

const SITE = process.env.SITE_URL || "http://localhost:8085";
const device = (kind, src) => `<div class="device device-${kind} ${kind}"><div class="device-screen"><img src="${SITE}${src}" alt=""></div></div>`;
const TOKEN =
  "eyJhbGciOiJkaXIiLCJlbmMiOiJBMTI4Q0JDLUhTMjU2In0..7YZieZwqhQKDnuNloxeU9w.alUrqnI5qZKxoBtJeAXr0zjbIzw_GASSTKJxJC_5hj8-XAehJDEVYgg8uZ4wALU4K4Cs_YVXRo4tttxdd35Sbc6ewyNeILfe4BoKoCntTMRWZYcSgKyaHXiGy6gECknUnmY9aFldrfAPO9yZqqrz6w";

// The seed picks the colors of the gradient: 0 blue, 1 teal, 2 indigo and orange.
const CARDS = [
  { name: "home", seed: 240424, title: "See where your money goes", text: "The free, open source budget app you fill in yourself",
    art: device("tablet", "/images/devices/ipad-dashboard-1600.webp") + device("phone", "/images/devices/iphone-transactions-780.webp") },
  { name: "product", seed: 240424, title: "A budget you fill in yourself", text: "Dashboard, categories, reports, and your own exchange rates",
    art: device("tablet", "/images/screenshots/opt/transactions-1400.webp") },
  { name: "privacy", seed: 240425, title: "What we can and cannot see", text: "Your transactions are encrypted on your device",
    art: `<div class="paper"><p>In your app</p><strong><span>Groceries</span><span>42.80 CHF</span></strong><p>On our server</p><code>${TOKEN}</code></div>` },
  { name: "self-host", seed: 240426, title: "Host Seven23 yourself", text: "Run the whole budget app with Docker",
    art: `<div class="paper dark"><code>git clone https://github.com/\n  sebastienbarbier/seven23_server\ncd seven23_server\ncp .env.example .env\ndocker compose up --build -d</code></div>` },
  { name: "about", seed: 240424, title: "A budget app started in 2011", text: "Free, open source, and used every day by its founder",
    art: `<img class="face" src="${SITE}/images/avatar/sebastienbarbier_profile_256.jpg" alt="">` },
];

const page = (card) => `<!doctype html><html lang="en" data-theme="light"><head><meta charset="utf-8"><link rel="stylesheet" href="${SITE}/css/style.css"><style>
  body { margin: 0; width: 1200px; height: 630px; overflow: hidden; background: #fff; position: relative; }
  .back { position: absolute; inset: 20px; border-radius: 24px; overflow: hidden; }
  .back svg { position: absolute; inset: 0; width: 100%; height: 100%; }
  .light { position: absolute; left: -60px; top: 60px; width: 680px; height: 500px; border-radius: 50%; background: radial-gradient(closest-side, rgb(255 255 255 / .85), rgb(255 255 255 / .55) 50%, transparent); }
  .copy { position: absolute; left: 76px; top: 72px; bottom: 72px; width: 500px; display: flex; flex-direction: column; color: #1c1b19; }
  .logo { display: flex; align-items: center; gap: 12px; } .logo img { width: auto; height: 34px; } .logo img:first-child { height: 40px; }
  h1 { margin: auto 0 20px; font-size: 68px; line-height: 1.04; text-wrap: balance; }
  .copy p { margin: 0 0 auto; font-size: 27px; line-height: 1.35; text-wrap: balance; }
  .art { position: absolute; inset: 0; }
  .device { position: absolute; margin: 0; } .device img { display: block; width: 100%; height: auto; }
  .tablet { left: 610px; top: 96px; width: 760px; } .phone { left: 628px; top: 232px; width: 226px; }
  .paper { position: absolute; left: 620px; top: 130px; width: 470px; box-sizing: border-box; padding: 34px 36px; border-radius: 18px; background: #fff; box-shadow: 0 18px 50px rgb(28 27 25 / .16); }
  .paper p { margin: 0 0 6px; font-size: 19px; color: #5c574f; } .paper strong { display: flex; justify-content: space-between; margin-bottom: 26px; font-size: 32px; }
  .paper code { display: block; font: 19px/1.55 "DejaVu Sans Mono", monospace; word-break: break-all; max-height: 178px; overflow: hidden; }
  .paper.dark { top: 180px; background: #1c1b19; color: #f4f2ed; } .paper.dark code { white-space: pre; word-break: normal; line-height: 1.75; max-height: none; }
  .face { position: absolute; left: 690px; top: 125px; width: 380px; height: 380px; border-radius: 50%; }
</style></head><body><div class="back">${renderSvg({ id: "og", seed: card.seed, mode: "hero" })}<div class="light"></div><div class="art" style="left:-20px;top:-20px">${card.art}</div></div>
<div class="copy"><div class="logo"><img src="${SITE}/images/svg/seven23_logo.svg" alt=""><img src="${SITE}/images/svg/seven23.svg" alt=""></div><h1>${card.title}</h1><p>${card.text}</p></div></body></html>`;

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ["--no-sandbox"] });
const tab = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await tab.goto(`${SITE}/404.html`);
const images = [];
for (const card of CARDS) {
  await tab.setContent(page(card), { waitUntil: "networkidle" });
  await tab.evaluate(() => document.fonts.ready);
  images.push([card.name, await tab.screenshot({ type: "jpeg", quality: 88 })]);
}
await browser.close();
// Written at the end: the preview server reloads the page when a file changes.
await Promise.all(images.map(([name, data]) => writeFile(`public/images/og/${name}.jpg`, data)));
