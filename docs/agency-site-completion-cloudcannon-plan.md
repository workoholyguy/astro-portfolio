# AVID TECH USA Agency Site Completion And CloudCannon Plan

Last updated: 2026-04-26

## Goal

Finish the AVID TECH USA Astro site as a complete, credible small-business agency website, then prepare it for CloudCannon so the site can be deployed and managed like a client-friendly small-business website.

The immediate objective is not only to make the site build. The site should look finished: no missing images, no boilerplate leftovers, no fake visual placeholders, no stale personal-portfolio copy, and no broken editing/deployment workflow.

## Current Project Snapshot

The site is an Astro 4 static site with Tailwind, React islands, content/data collections, and a Georgia-focused service/location SEO system.

Current known state:

- `npm run build` passes and generates the static site.
- The site has agency routes for homepage, services, work, about, process, pricing, contact, legal pages, blog posts, and Georgia location pages.
- The rebuild source of truth currently lives in `PROJECT_PLAN.md`.
- Several files still show the old personal portfolio or Astro boilerplate history.
- Several image references point to assets that do not exist yet.
- Typecheck and lint are not currently reliable launch gates.

## CloudCannon Position

CloudCannon is a strong fit for this project because AVID TECH USA is targeting small business websites, and CloudCannon gives a client-friendly CMS layer on top of a static Astro site.

Important nuance:

- CloudCannon hosted sites may use Cloudflare infrastructure internally.
- The practical difference is that AVID TECH USA would not manage a Cloudflare Pages project directly.
- If the requirement becomes "no Cloudflare infrastructure at all," then use CloudCannon for editing and deploy the built site through another static host.

Preferred direction:

- Use CloudCannon hosted mode for initial launch.
- Keep the site Git-backed.
- Keep Astro as the static site generator.
- Keep CloudCannon focused on editing content, project data, services, blog posts, forms, and site settings.

## Phase 1: Stabilize The Codebase

### 1. Rename and reframe the project

Tasks:

- Rename `package.json` from `astro-boilerplate` to an agency-site name such as `avid-tech-usa-site`.
- Replace the stale personal-profile `README.md` with a project-specific README.
- Update project documentation so the current plan is easy to find.
- Confirm the package manager workflow is `npm ci` for CloudCannon and production builds.

Acceptance criteria:

- README explains what this site is, how to run it, how content is organized, and how deployment works.
- No root-level docs describe the project as a personal GitHub profile.
- `package.json` identity matches AVID TECH USA.

### 2. Fix build quality gates

Tasks:

- Fix `npm run build-types`, currently blocked by strict indexed array access in `src/utils/hash.ts`.
- Replace or modernize lint tooling if the current Astro Prettier plugin keeps crashing.
- Decide whether lint should use Astro's recommended current stack or a simpler formatter/linter split.
- Keep `npm run build` passing after every change.

Acceptance criteria:

- `npm run build` passes.
- `npm run build-types` passes.
- `npm run lint` either passes or is replaced by a working command documented in README.

### 3. Remove old boilerplate leftovers

Tasks:

- Audit old TSX partials under `src/partials`.
- Remove unused old personal portfolio components after confirming Astro replacements exist.
- Remove `astro-boilerplate-components` only after no active route imports it.
- Remove `ogl`, `Galaxy.tsx`, and `Galaxy.css` if the CSS/asset visual direction remains.
- Remove old ML/non-agency project entries from active site surfaces.

Acceptance criteria:

- No active page depends on `astro-boilerplate-components`.
- No old personal portfolio hero/project components are active.
- No unused heavy visual dependency remains.

## Phase 2: Finish Visual Assets

This is a launch blocker. Missing visuals make the site feel incomplete even if the code builds.

### 1. Required brand assets

Create or add:

- `/public/favicon.svg`
- `/public/favicon.png`
- `/public/assets/images/logo.png`
- `/public/assets/images/og-default.png`
- `/public/assets/images/grid.svg` or remove the reference if the background no longer needs it

Acceptance criteria:

- No missing favicon requests.
- Social previews have a real AVID TECH USA OG image.
- Schema logo path points to an existing image.

### 2. Project images

Current project image references need to be completed, especially under:

- `/public/assets/images/projects/lux-dentistry.png`
- `/public/assets/images/projects/lux-dentistry-thumb.png`
- `/public/assets/images/projects/s2m-cabinets.png`
- `/public/assets/images/projects/s2m-cabinets-thumb.png`
- `/public/assets/images/projects/grindbeast-equipment.png`
- `/public/assets/images/projects/grindbeast-equipment-thumb.png`
- `/public/assets/images/projects/bfd-uae.png`
- `/public/assets/images/projects/bfd-uae-thumb.png`

Preferred asset strategy:

- Use real website screenshots for live projects.
- Use branded UI mockups when a real screenshot is not available.
- Use icons only for utility/service cards, not as the main proof image for portfolio case studies unless no better asset exists.

Acceptance criteria:

- Every work card has a complete visual.
- Every case study hero image loads.
- Project visuals look consistent in aspect ratio, cropping, and quality.

### 3. Service visuals

Use icons for services instead of forcing photos.

Recommended approach:

- Use simple icon-led cards for service hubs and related service lists.
- Keep icons consistent in size, stroke weight, and color treatment.
- Avoid generic stock images for abstract services like SEO, analytics, maintenance, and redesign.

Acceptance criteria:

- Services look intentional without requiring large photo assets.
- Icon system is consistent across homepage and service pages.

### 4. Testimonials

Do not use fake people photos.

Recommended approach:

- Remove testimonial images until real client photos or logos exist.
- Use initials avatars if the layout needs a visual anchor.
- Keep testimonial copy honest and clearly marked if placeholders remain.

Acceptance criteria:

- No broken testimonial image paths.
- No fake client imagery.

### 5. Blog covers

Recommended approach:

- Create a small set of branded AVID TECH USA article cover images.
- Reuse templates by category if needed.
- Remove or rewrite starter posts before launch.

Acceptance criteria:

- Published blog posts have credible covers.
- No starter/demo posts appear in production navigation or sitemap.

## Phase 3: Finish Site Content

### 1. Homepage

Tasks:

- Finalize hero headline, subhead, CTA, and trust row.
- Ensure selected work points to complete case studies.
- Confirm process and pricing sections match actual agency offers.
- Remove any fake or vague claims.

Acceptance criteria:

- Homepage makes the offer clear in the first viewport.
- Primary CTA is obvious.
- Selected work and service cards are complete.

### 2. Services

Tasks:

- Review all 9 service data files.
- Confirm deliverables, pricing ranges, who-it-is-for copy, and related service links.
- Make each service page feel specific enough to sell, not just rank.

Acceptance criteria:

- All service pages are complete and internally linked.
- Pricing ranges are realistic and consistent.
- CTAs route to contact with clear intent.

### 3. Work and case studies

Tasks:

- Standardize all project JSON files.
- Decide final portfolio set.
- Remove or hide projects that do not support the agency positioning.
- Add real screenshots, branded mockups, deliverables, and results where possible.

Acceptance criteria:

- Work page looks like a finished agency portfolio.
- Each case study has a complete hero, description, deliverables, and CTA.

### 4. Blog

Tasks:

- Decide canonical route: `/blog` or `/posts`.
- Recommended: migrate to `/blog` and preserve redirects from `/posts` only if needed.
- Remove or rewrite starter posts such as `first-post.md`, `second-post.md`, and similar demo content.
- Standardize blog layout and frontmatter.

Acceptance criteria:

- No demo posts are published.
- Blog route naming is intentional.
- Blog listing and detail pages use the current agency design system.

### 5. Locations

Tasks:

- Keep Georgia city/service pages, but audit content quality.
- Preserve the honesty rule: no fake offices, no fake addresses.
- Use deterministic content pools for scalable variation.
- Avoid making every generated page manually editable in CloudCannon.

Acceptance criteria:

- Location pages build successfully.
- Copy clearly says the business serves each city, not that it has offices there.
- Internal linking works between services, cities, and nearby cities.

### 6. Contact and forms

Tasks:

- Replace Netlify-specific form assumptions if CloudCannon hosted forms are used.
- Add or verify a contact success page.
- Configure notification email in CloudCannon.
- Test spam/honeypot behavior or CloudCannon's equivalent.

Acceptance criteria:

- Contact form submits in production.
- Notification goes to the correct email.
- User sees a clean success state.

## Phase 4: Make The Site CloudCannon Ready

### 1. Content model

Recommended editable content:

- Site settings: name, email, phone, social links, SEO defaults.
- Services: JSON/data collection.
- Projects: JSON/data collection.
- Blog posts: Markdown/content collection.
- Testimonials: data collection.
- Navigation/footer links if useful.

Recommended non-editable/generated content:

- Route logic.
- SEO helper functions.
- Deterministic location page generation.
- Low-level components.

Acceptance criteria:

- CloudCannon editors can update normal business content without touching code.
- Generated pages remain controlled by structured data.

### 2. CloudCannon configuration

Add:

- `cloudcannon.config.yml`
- `.cloudcannon/initial-site-settings.json`

Initial build settings:

- Static site generator: Astro.
- Build command: `npm run build`.
- Install command: `npm ci`.
- Output directory: `dist`.
- Node version: 20.
- Hosting mode: CloudCannon hosted, unless a different host is chosen later.

Acceptance criteria:

- CloudCannon can detect collections.
- CloudCannon can build the site from a clean checkout.
- CloudCannon knows which files are editable.

### 3. Editing experience

Tasks:

- Add collection schemas for services, projects, blog, testimonials, and site data.
- Make field names human-friendly.
- Add select fields for service slugs, project categories, and pricing units.
- Add image upload paths that map to `public/assets/images`.

Acceptance criteria:

- A non-developer can edit text, add a blog post, update a project, and change service content.
- Editors cannot accidentally break critical route structure.

## Phase 5: Deploy With CloudCannon

Tasks:

- Push clean repo state to GitHub.
- Create CloudCannon site from the GitHub repository.
- Use Astro/hosted settings.
- Confirm CloudCannon build uses Node 20 and `npm ci`.
- Configure domain, likely `avidtechusa.com`.
- Configure forms.
- Verify SSL and redirects.

Acceptance criteria:

- Production URL is live.
- Custom domain resolves.
- Contact form works.
- Sitemap and robots are generated.
- Canonical URLs use `https://avidtechusa.com`.

## Phase 6: Launch QA

Run this before considering the site complete:

- `npm run build`
- Typecheck command
- Lint or replacement formatting command
- Broken asset scan
- Mobile and desktop browser review
- Contact form test
- Sitemap review
- Robots review
- OG/social preview check
- Lighthouse pass for homepage, a service page, a work page, a blog post, and a location page
- CloudCannon editing smoke test

Launch acceptance criteria:

- No missing images or obvious visual placeholders.
- No stale personal portfolio copy.
- No old boilerplate branding.
- No starter blog posts visible.
- Forms work.
- CloudCannon can build and edit intended content.
- Site looks credible enough to sell agency work to a small business owner.

## Recommended Execution Order

1. Stabilize project identity and quality gates.
2. Complete required brand assets and project images.
3. Clean old boilerplate components and dependencies.
4. Finish homepage, services, work, blog, and contact content.
5. Add CloudCannon configuration.
6. Test CloudCannon build and editing.
7. Deploy to production.
8. Run launch QA.

## Reference Links

- Astro CloudCannon guide: https://docs.astro.build/en/guides/cms/cloudcannon/
- CloudCannon initial site settings: https://cloudcannon.com/documentation/developer-articles/configure-your-initial-site-settings/
- CloudCannon editable regions: https://cloudcannon.com/documentation/guides/set-up-visual-editing/an-overview-of-editable-regions/
- CloudCannon forms: https://cloudcannon.com/documentation/articles/getting-started-with-forms-on-cloudcannon/
