# Ardellian Chronicles

A custom Hugo + Tailwind CSS v4.3 worldbuilding and fiction site inspired by [eldraeverse.com](https://eldraeverse.com/).

## Features

- **Custom Responsive Layout:** Purple header bar (`Momo Trust Display` + self-hosted `Noto Sans` variable fonts with `salt` / `ss04` / `ss01` stylistic alternates), full-width hero banner with Fuse.js search, full-text `Latest post` followed by `Start here` and `Latest posts`.
- **Sections & Taxonomies:** `stories`, `lore`, `articles`, and `notes`, organized with a weighted `tags` cloud and ordered `series` navigation.
- **Theme Support:** Light / Dark / System toggle in the top bar and drawer, plus `<meta name="color-scheme">` and `<meta name="darkreader-lock">` for Dark Reader compatibility.
- **Client-side Search & Random Post:** Bundled Fuse.js full-text search (`/index.json`) and `/random/` post redirect.
- **Comments & Newsletter Ready:** Pre-configured placeholders in `hugo.yaml` for **Giscus** (GitHub Discussions) and **Buttondown** (defaults to RSS when unset).

## Local Development

Install Node dependencies (required for Tailwind CSS v4.3 and Fuse.js):

```powershell
npm.cmd install
```

Start the local Hugo dev server (including drafts):

```powershell
hugo server -D
```

Build for production:

```powershell
hugo --gc --minify
```

## Writing Content

Create a new entry in any section using the built-in archetypes:

```powershell
hugo new stories/my-new-story.md
hugo new lore/my-lore-entry.md
hugo new articles/my-article.md
hugo new notes/my-note.md
```

Useful front matter options:

- `data/start_here.yaml` (or the **Start Here** collection in TinaCMS) — curates and orders the entries shown in the homepage **Start here** section.
- Edit **Recommended** in TinaCMS or update `data/recommended.yaml` to add, reorder, or remove sidebar links. Each item has a `title`, a `url`, and an optional `description` shown below the link. Use a full external URL or a site path such as `lore/`. An empty list hides the section.
- `series: ["Series Name"]` — groups entries into a numbered reading sequence.
- `tags: ["tag1", "tag2"]` — populates the weighted tag cloud and **Related Chronicles**.
- `toc: true` — displays an expandable Table of Contents on the post page.
- `author: Admiral Rulankor` — defaults to `params.author` in `hugo.yaml`.

## Configuration (`hugo.yaml`)

- **Hero Artwork:** Place an image in `static/images/hero.jpg` and set `params.heroImage: "images/hero.jpg"`.
- **Giscus Comments:** Visit [giscus.app](https://giscus.app/), generate your repo IDs, paste them under `params.giscus`, and set `enabled: true`.
- **Buttondown Newsletter:** Set `params.buttondown.username` to display the footer email signup form.

## Deploying to GitHub Pages

1. Push this repository to GitHub on the `main` branch.
2. In your repository **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Update `baseURL` in `hugo.yaml` to match your GitHub Pages URL (or let `.github/workflows/hugo.yml` pass `base_url` automatically during CI builds).

## TinaCMS

This repository is configured with [TinaCMS](https://tina.io/) in `tina/config.ts` for all four collections (`Stories`, `Lore`, `Articles`, `Notes`), the `About` page, and the `Start Here` and `Recommended` lists.

- **Local visual editing (no cloud account or MongoDB required):**
  ```powershell
  npm.cmd run dev
  ```
  Then open `http://localhost:1313/admin/index.html`. Edits write directly to your local Markdown files under `content/` and images under `static/images/`.
- **Plain Hugo dev server (without Tina):**
  ```powershell
  npm.cmd run dev:hugo
  ```
- **Online Hosting with TinaCloud (Free Tier) + GitHub Pages:**
  1. Sign in at [app.tina.io](https://app.tina.io/) (free personal tier) and connect `admrulankor/ardellian-chronicles`.
  2. In TinaCloud **Project Settings → Site URL(s)**, add your GitHub Pages URL (e.g., `https://ardell.rulankor.my.id`, or `http://ardell.rulankor.my.id` before HTTPS is enabled).
  3. In GitHub **Settings → Secrets and variables → Actions** (either Repository or the `github-pages` Environment):
     - Add `TINA_CLIENT_ID` (Variable or Secret) — your TinaCloud Client ID
     - Add `TINA_TOKEN` (Secret) — your TinaCloud Read-Only Content Token
     - Add `TINA_SEARCH_TOKEN` (Secret) — your TinaCloud Search Token (from TinaCloud → Tokens → Search) to enable in-CMS search indexing
  4. Push to `main` (including `tina/tina-lock.json` — whenever you edit `tina/config.ts`, run `npm.cmd run dev` to regenerate `tina/tina-lock.json` and commit/push it so TinaCloud can index your schema). `.github/workflows/hugo.yml` automatically passes `PAGES_BASE_PATH` and builds `<site-url>/admin/index.html` onto GitHub Pages. (Without those values, GitHub Pages builds skip `/admin/` cleanly.)

## Disclaimer

**This website contains non-erotic, artistic-intended depictions of male full frontal Greek-style nudity.**

[As described on the site](https://ardell.rulankor.my.id/lore/welcome-to-ardell/), Ardellians prefer to be unclothed at all times, and that they don't do erotic activities. I believe that non-erotic, artistic-intended depictions of male Greek-style nudity do not violate the [GitHub Acceptable Use Policy on sexually obscene content](https://docs.github.com/en/site-policy/acceptable-use-policies/github-sexually-obscene-content).