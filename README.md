# AVID TECH USA Astro Site

Marketing site for `avidtechusa.com`, built with Astro and Tailwind for a dark small-business agency presentation. The site currently covers services, portfolio work, Georgia location pages, blog content, contact flow, and legal pages.

## Scope

- Agency positioning for `AVID TECH USA`, not a personal portfolio
- Static Astro build with content/data-driven routes
- Git-backed structure intended for CloudCannon preparation
- Premium dark visual direction with Georgia-focused service/location SEO pages

## Stack

- `Astro 4`
- `Tailwind CSS`
- `React` islands where needed
- JSON/content collections for services and projects
- Markdown blog content currently split between `src/pages/blog` and legacy starter files in `src/pages/posts`

## Project Structure

- `src/pages` route files for marketing pages, work, locations, blog, and legal content
- `src/content/services` service data collection
- `src/content/projects` project/case-study data collection
- `src/data` shared site config and content pools
- `src/sections`, `src/layouts`, `src/partials` shared presentation building blocks
- `public/assets` static images, icons, and future brand assets
- `docs/agency-site-completion-cloudcannon-plan.md` active completion plan

## Local Development

Use `npm ci` for a clean install.

```bash
npm ci
npm run dev
```

Key commands:

```bash
npm run build
npm run build-types
npm run lint
```

Formatting helpers for non-Astro docs/config assets:

```bash
npm run format
npm run format:check
```

## Quality Gates

- `npm run build` builds the static site to `dist/`
- `npm run build-types` runs strict TypeScript checks
- `npm run lint` runs the simplified ESLint gate without the broken Astro Prettier integration

The previous `eslint-plugin-prettier` + old Astro Prettier plugin path was crashing on `.astro` files. Lint now focuses on a stable ESLint pass, and formatting is kept separate.

## Content and Routing Notes

- Services are data-driven from `src/content/services`
- Work pages are data-driven from `src/content/projects`
- Blog content is in transition: current agency articles live under `src/pages/blog`, while legacy starter content still exists under `src/pages/posts`
- Main marketing routes include `/services`, `/work`, `/locations`, `/blog`, `/posts`, `/about`, `/pricing`, and `/contact`

## Deployment Shape

- Production build output is `dist/`
- Expected CI/install workflow is `npm ci`
- The site is being prepared for a Git-backed CloudCannon workflow
- Astro remains the source generator; CloudCannon is intended to manage content edits, not replace the frontend stack

## Known Follow-Up For Integration

- Demo/starter posts still exist under `src/pages/posts` and should be removed or rewritten before launch
- `src/content/config.ts` defines a `blog` collection, but the current site is still using page-routed markdown instead of `src/content/blog`, which causes a build warning
- `public/assets/images/grid.svg` is still referenced at build time and needs a real asset or a reference cleanup
- Old boilerplate and unused component cleanup from Phase 1 section 3 is still pending outside this ownership scope
