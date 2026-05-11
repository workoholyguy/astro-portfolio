# Cloudflare Pages — production setup

This site is a static Astro build. Cloudflare Pages serves it for free with global CDN, automatic HTTPS, and built-in Web Analytics. The repo is ready: `public/_headers`, `public/_redirects`, and `public/humans.txt` are all in place. `netlify.toml` is kept until the Cloudflare deploy is verified, then it can be removed.

## One-time setup

1. Sign in at <https://dash.cloudflare.com> and open **Workers & Pages → Pages → Create application → Connect to Git**.
2. Authorize the GitHub app and pick `workoholyguy/astro-portfolio`.
3. Configure the build:
   - **Production branch**: `main`
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Root directory**: leave blank (project lives at repo root)
   - **Environment variables**:
     - `NODE_VERSION` = `20.20.2` (or `22.14.0` — both supported by Astro 5; this matches `package.json` `engines.node`)
4. Click **Save and Deploy**. First build takes ~2 minutes.
5. Verify the preview URL (e.g. `astro-portfolio-xyz.pages.dev`) renders the homepage, a service page, a blog post, and a city × service page. Check that view-source shows a single `<script type="application/ld+json">` per page with a coherent `@graph`.

## Custom domain — `avidtechusa.com`

1. **Workers & Pages → astro-portfolio → Custom domains → Set up a custom domain**.
2. Add `avidtechusa.com` and `www.avidtechusa.com`.
3. Cloudflare will prompt for DNS changes:
   - If your DNS is already on Cloudflare → it's automatic.
   - If DNS is elsewhere (Netlify, registrar, etc.), Cloudflare gives you the CNAME target. Point both `@` (apex) and `www` at it.
4. SSL provisions automatically. Allow up to 10 minutes.
5. Confirm `https://avidtechusa.com/sitemap-index.xml` and `/robots.txt` return correctly.

## Cloudflare Web Analytics (free, privacy-friendly)

1. **Analytics & Logs → Web Analytics → Add a site**.
2. Pick **Automatic setup** for Pages-hosted sites — it injects a tiny `beacon.min.js` automatically with no code change needed.
3. No cookie banner required (no PII collected).

## After verifying production

- Remove `netlify.toml` from the repo (replaced by `_headers` and `_redirects` in `public/`).
- Update GitHub Pages or Netlify project settings if anything was pointed at them.

## Headers and redirects already configured

- **`public/_headers`** — security headers (CSP framework, HSTS, X-Frame-Options, Permissions-Policy), long-cache for `/_astro/*` and `/assets/*`, short cache for sitemap/robots/RSS.
- **`public/_redirects`** — permanent (301) redirects from legacy `/posts/*` slugs to the new `/blog/*` slugs, preserving link equity from any external links to the old URLs.

## Cache invalidation

Each Pages deploy automatically purges the edge cache for changed files. To force a full purge after a deploy: **astro-portfolio → Settings → Build & deployments → Re-deploy**.
