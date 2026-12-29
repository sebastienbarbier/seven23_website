# Seven23 website

[![Build action badge](https://github.com/sebastienbarbier/seven23_website/actions/workflows/build.yml/badge.svg?branch=main)](https://github.com/sebastienbarbier/seven23_website/actions)

Static marketing site for [Seven23](https://seven23.io), built with [Eleventy](https://www.11ty.dev/).

<a href="https://seven23.io/">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/readme/home-dark.webp">
    <img alt="Home page of seven23.io, with the app on a tablet and a phone" src="assets/readme/home-light.webp">
  </picture>
</a>

## Installation

```bash
pnpm install
```

## Run locally

```bash
pnpm dev
```

## Build

```bash
pnpm build
```

Output is written to `_site/`.

## Share images and fonts

- `node scripts/og-images.js` draws the images shown when a page is shared. Run it after changing a title or a screenshot.
- `python scripts/latin-fonts.py` makes the small fonts. Run it after adding a character, a weight, or an optical size.

Both explain what they need at the top of the file.

## Deploy

Pushes to `main` or `develop` run the build. Only `main` deploys to GitHub Pages.

The site is served at [seven23.io](https://seven23.io) via `public/CNAME`. Set the same custom domain once in the repo **Settings → Pages** if GitHub has not picked it up yet.
