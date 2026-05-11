# MCP servers for SEO and performance audits

This project uses Model Context Protocol (MCP) servers so Claude can run Lighthouse and PageSpeed audits, inspect Google Search Console data, and look up Astro/Tailwind docs directly during a session.

## Already installed (project-scoped in `~/.claude.json`)

| Server | Purpose | Status |
|---|---|---|
| `lighthouse` | Local Lighthouse audits on dev/preview/production URLs. Runs Chrome headless. | ✓ Connected |
| `astro-docs` | Official Astro docs MCP — query Astro 5 API and migration notes. | ✓ Connected |
| `context7` | Library doc fetcher for everything else (React, Tailwind, etc.). | ✓ Connected |
| `github` | Issues, PRs, workflows. | ✓ Connected |
| `filesystem` | File browsing under `~/Desktop`. | ✓ Connected |
| `shopify-dev-mcp` | Used for the Shopify customization service work. | ✓ Connected |

Install command used:

```bash
claude mcp add lighthouse -- npx -y lighthouse-mcp
```

## To install: PageSpeed Insights MCP

Useful for production audits without needing local Chrome. Needs a free Google API key.

1. Go to <https://console.cloud.google.com/apis/credentials>.
2. Enable the **PageSpeed Insights API** (free tier: 25k requests/day).
3. Create an API key, restrict it to the PageSpeed Insights API.
4. Add the MCP server with the key:

   ```bash
   claude mcp add -e GOOGLE_API_KEY=YOUR_KEY pagespeed -- npx -y pagespeed-insights-mcp
   ```

5. Verify it shows `✓ Connected` in `claude mcp list`.

## To install: Google Search Console MCP (Phase B)

For indexing status, query data, and coverage reports. Deferred to Phase B — needs verified property + OAuth setup.

The most maintained options as of mid-2026:

```bash
# Option 1: ahrefs/seo-mcp (read-only, fast)
claude mcp add gsc -- npx -y @ahrefs/seo-mcp

# Option 2: google-search-console-mcp (write access for indexing API)
claude mcp add -e GOOGLE_APPLICATION_CREDENTIALS=$HOME/.gsc-service-account.json gsc-write -- npx -y google-search-console-mcp
```

Both require service-account credentials granted access to the verified `avidtechusa.com` property in Search Console.

## Using Lighthouse during development

Once the dev server is running (`npm run dev` on `localhost:4321`), ask Claude:

> "Run a Lighthouse audit on http://localhost:4321/ and the /locations/georgia/atlanta page. Report Performance, SEO, Accessibility, Best Practices."

Phase A baseline target: **Performance ≥ 95, SEO 100, Accessibility 100, Best Practices 100** on mobile.

## Removing or troubleshooting

```bash
# List all MCPs and connection status
claude mcp list

# Remove an MCP
claude mcp remove <name>

# Get one MCP's full config
claude mcp get <name>
```
