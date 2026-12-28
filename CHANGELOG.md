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

## [Unreleased]

### 🛠 Improvements

- The home gradient starts right under the menu bar, with an even white edge around it and rounder corners.
- The menu bar is plain white and keeps the same height on every page, with no shadow while scrolling. It uses the full width of the home gradient.
- Titles use the same bolder style and sizes as sebastienbarbier.com on every page.
- The site says the app is free, including sync, and invites people to start using it instead of trying it. Search engines get the same information.
- Text next to a screenshot has more space around it, on the home and product pages.
- The home page ends with one simple layout: what the server really receives, a word from the founder, open source, and questions. The boxes with colored borders are gone, there and on the product page.
- The footer is one dark block with round corners on every page, with the book of the logo as a watermark and a line below it. The home and product pages end with a short invitation to start.
- The gradient covers its whole frame in clear colors, with a soft light only behind the text.
- The menu shows the number of stars on GitHub. The site is published again every day to keep it up to date.
- On a phone, the menu has a cross to close it.
- The site has its own layout for phones: one large phone at the top of the home page that cannot cover the text, larger screenshots, lines instead of boxes, and links that are easy to tap.
- The title of the home page fits on two lines.
- Pages use the colors of the app: the one of transactions for Privacy, the one of the report for Self-host, the one of changes for About, and blue for all the others.
- While an image loads, a tiny blurred preview shows in its place instead of its description.
- The photos of the contributors come from this site instead of GitHub, so a visit to the About page no longer contacts GitHub.
- Dark theme, with dark screenshots of the app in its 3.0.3 colors. It follows the system at first, and a button in the menu bar switches it with a circle that opens from the button.
- The links of the menu are centered on computers and tablets.
- Questions on the home page open and close smoothly.
- Text and screenshots appear softly while scrolling. Articles and legal pages stay still, and nothing moves for people who ask their device to reduce motion.

### 📚 Documentation

- The terms and the privacy policy have one page each, with real titles and the right numbers. Every title used to show 1.
- The legal notice says that Shellui manages accounts and sign-in.
- The steps for people who had an account before 3.0 have their own page, `/upgrade/`.

### 🗑 Removed

- The Nomads section of the product page and its question on the home page, until they are updated.
- The blog, its posts, and its RSS feed. Their addresses lead to the home page, or to the upgrade page for the 3.0 announcement.

## [2.4.0] - 2026-12-27

### 🛠 Improvements

- One spacing system for every page: the same gap under the title, between sections, and above the footer.
- Text keeps a readable width, and the blog is a list with dates on the left.
- Plainer text on every page. The privacy page starts with what the server can see, and the technical details are at the end.
- The 3.0 announcement is signed by the Seven23 team.

### 🐛 Bug Fixes

- The button of the closing section sits on the right on desktop. It was in the middle of the page.
- The white logo has its dark background on the resources page.

## [2.3.0] - 2026-12-27

### ✨ Feature

- Announcement for Seven23 3.0, with the steps for people who already have an account.
- The privacy page explains how the vault key is protected, what the server can still see, and which services are involved.
- New questions on the home page: a lost recovery key, accounts from before 3.0, price, and mobile.

### 🛠 Improvements

- New screenshots of the app 3.0, with sample data from 2026. The Nomads one is unchanged.
- Code samples, lists, and notes have their own styles on the self-hosting page and in articles.

### 🐛 Bug Fixes

- The self-hosting guide covers server 2.x and Shellui Identity, with the Compose file of `seven23_server`.
- Contributors show on the About page again. The request to GitHub now uses the build token, because shared runners are often over the anonymous limit.
- Removed the ReDoc and Swagger links, which the API now keeps for staff.
- Issue links in the v1.2 article.
- The legal notice names GitHub Pages as the host of this website.
- The 2023 Docker articles point to the current guide.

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
