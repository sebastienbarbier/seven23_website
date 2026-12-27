# Change Log

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](http://keepachangelog.com/)
and this project adheres to [Semantic Versioning](http://semver.org/).

<!---
## [Unreleased] - yyyy-mm-dd

### ✨ Feature: for new features
### 🛠 Improvements: for general improvements
### 🚨 Changed: for changes in existing functionality
### ⚠️ Deprecated: for soon-to-be removed features
### 📚 Documentation: for documentation update
### 🗑 Removed: for removed features
### 🐛 Bug Fixes: for any bug fixes
### 🔒 Security: in case of vulnerabilities
### 🏗 Chore: for tidying code

See for sample https://raw.githubusercontent.com/favoloso/conventional-changelog-emoji/master/CHANGELOG.md
-->

## [2.3.0] - 2026-12-27

### ✨ Feature

- Announcement for Seven23 3.0, with the steps for people who already have an account. It replaces the draft about v2.
- The privacy page explains how the vault key is protected, what the server can still see, and which services are involved.
- New questions on the home page: a lost recovery key, accounts from before 3.0, price, and mobile.

### 🛠 Improvements

- New screenshots of the app 3.0, with sample data from 2026. The Nomads one is unchanged.
- More space between titles and text, and phone screenshots keep a phone size.
- Links, labels, and outlined buttons are readable in the dark theme.

### 🐛 Bug Fixes

- The self-hosting guide uses the Compose file of `seven23_server`. The previous draft had settings the server does not know.
- Contributors show on the About page again. The request to GitHub now uses the build token, because shared runners are often over the anonymous limit.
- Removed the ReDoc and Swagger links, which the API now keeps for staff.
- Issue links in the v1.2 article.
- The legal notice names GitHub Pages as the host of this website.
- The 2023 Docker articles point to the current guide.

## [2.2.0] - 2026-12-18

### ✨ Feature

- Design guidelines at `/guidelines/`, linked from the footer, taken from the Seven23 app: section colours, money colours, 14px paper, 26px rhythm, and the system sans stack.
- Light and dark themes, following the system preference, with a toggle that remembers the choice.

### 🚨 Changed

- The marketing pages now use the app's flat paper sheet on a section-coloured rail. Serif titles, warm neutrals, gradient heroes, device frames, and drop shadows are gone.

## [2.1.0] - 2026-12-18

### ✨ Feature

- Copy for Seven23 v2: Shellui sign-in, zero-knowledge unlock with a Passkey or a Vault Passphrase, a Recovery Key, and a one-step unlock for existing installs.
- Self-host guide with a Docker Compose example for seven23_server, Postgres, and Shellui Identity.
- Blog post announcing the v2 release and the move to Shellui.

### 📚 Documentation

- The terms loader keeps the terms text returned by the API.

### 🛠 Improvements

- Code samples in articles and on the self-host page scroll inside the page width.

## [2.0.2] - 2026-12-08

### 🐛 Bug Fixes

- One gap under the site header on every page except home: 40px on small screens, 64px from 960px up. It comes from the spacing scale and is set once on the main content.

## [2.0.1] - 2026-12-08

### 🛠 Improvements

- Home sections below the hero, and the headers on inner pages, sit on plain white. The hero gradient stays. Section colors remain on eyebrow labels and thin rules.

## [2.0.0] - 2026-12-08

### ✨ Feature

- Visual rebuild of the marketing site: full-viewport hero in a passe-partout frame, section colors taken from the app theme, and self-hosted Source Serif and Open Sans (the same files as sebastienbarbier.com).
- Privacy and self-host pages. The old pricing URL redirects to self-hosting.
- Homepage FAQ, per-page titles and descriptions, Open Graph and Twitter cards, canonical URLs, sitemap, robots.txt, and JSON-LD for the organization and the application.

### 🚨 Changed

- Marketing pages no longer list subscription amounts.
- Removed the SoftwareApplication price offer from structured data.

### 🛠 Improvements

- Screenshots of the real app, compressed to WebP for the layout, with PNG fallbacks.
- One 8px spacing scale and one 12-column content grid (1120px max, shared gutters). Header, hero, sections, and footer use that shell.
- Homepage hero: iPad and iPhone screenshots in thin device frames, on a layered radial gradient from the app palette, inside a white mat. Page background is white. On small screens the mat is 16px and the type sits 24px inside the gradient.
- Device frames follow the shell on sebastienbarbier.com: a 5px warm bezel, a 1px edge, a soft shadow, and 3px side buttons. The same frame is used on the home page and on product screenshots.
- Search and Nomad List screens from the simulator set, on the product page.
- Mobile navigation, focus states, and contrast checked against the section colors.

## [1.0.0] - 2026-08-24

### ✨ Feature

- Home, Product, Pricing, Blog, Resources, About, Terms, and Legals pages.
- Blog hosted on the same site as the rest of the marketing pages.
- Responsive layout with a mobile navigation sheet.
- Device frames for iPhone and iPad screenshots on Home and Product.
- Pricing, trial period, and terms of service fetched from the Seven23 API at build time.
- FAQ on the Pricing page.
- Contributors list on the About page.
- Open Graph and Twitter card metadata.
- Deploy to GitHub Pages from `main`, served at seven23.io.
- robots.txt, XML sitemap, and Atom feed for the blog.
- JSON-LD for Organization, WebSite, SoftwareApplication, FAQPage, BlogPosting, and breadcrumbs.
- Custom 404 page for GitHub Pages.

### 🛠 Improvements

- Page titles, Open Graph article tags, FAQ structured data, and apple-touch-icon.
