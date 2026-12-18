# Seven23 website

[![Build action badge](https://github.com/sebastienbarbier/seven23_website/actions/workflows/build.yml/badge.svg?branch=main)](https://github.com/sebastienbarbier/seven23_website/actions)

Static marketing site for [Seven23](https://seven23.io), built with [Eleventy](https://www.11ty.dev/).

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

## Deploy

Pushes to `main` or `develop` run the build. Only `main` deploys to GitHub Pages.

The site is served at [seven23.io](https://seven23.io) via `public/CNAME`. Set the same custom domain once in the repo **Settings → Pages** if GitHub has not picked it up yet.
