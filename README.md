# bhavyapanchal.in

Portfolio and developer resource site for Bhavya Panchal, a full-stack developer based in Ahmedabad, India. Built with SvelteKit 5 (runes), TypeScript, Tailwind CSS v4 and static prerendering for Vercel.

## Commands

| Command             | Purpose                                                                          |
| ------------------- | -------------------------------------------------------------------------------- |
| `yarn dev`          | Start the Vite development server                                                |
| `yarn build`        | Production build, static prerender and legacy redirects                          |
| `yarn preview`      | Preview the production build locally                                             |
| `yarn run check`    | `svelte-check` type and Svelte diagnostics                                       |
| `yarn lint`         | Prettier check followed by ESLint                                                |
| `yarn format`       | Format the repository with Prettier                                              |
| `yarn test`         | Run the Node built-in utility tests in `tests/tools.test.ts`                     |
| `yarn generate:og`  | Regenerate 1200×630 social preview PNGs with local Chrome/Edge                   |
| `yarn verify:build` | Check prerendered HTML, metadata, canonical URLs, social images, sitemap and RSS |

Use `yarn run check` rather than `yarn check`, which is Yarn's built-in integrity command.

## Routes

### Main pages

- `/` — Homepage
- `/work` and `/work/[slug]` — Project gallery and 7 case studies
- `/blog` and `/blog/[slug]` — Engineering notes and 2 published articles
- `/about`, `/experience`, `/contact`
- `/services` and 3 service pages: `/services/react-development`, `/services/full-stack-development`, `/services/performance-optimization`
- `/resume` — Accessible HTML résumé plus PDF download
- `/bookmarks` — Curated external developer links

### Developer resources

- `/resources` — Hub for the resource library
- `/tools` and `/tools/[slug]` — 30 browser-based developer utilities
- `/snippets` and `/snippets/[slug]` — 20 copyable code snippets
- `/guides` and `/guides/[slug]` — 12 structured technical guides
- `/lab` and `/lab/[slug]` — 15 interactive experiments

### Supporting and machine-readable

- `/privacy-policy`, `/terms`
- `/sitemap` — Human-readable HTML sitemap (XML sitemap is `/sitemap.xml`)
- `/rss.xml` — Blog RSS feed
- `/llms.txt` — Plain-text summary for AI readers
- `POST /api/contact` — Contact form delivery through Zoho Mail SMTP

Prerendered 301 redirects cover legacy URLs: `/projects` → `/work`, `/about-me` → `/about`, `/services/nextjs-development` → `/work`, two renamed case-study URL prefixes, and three archived blog posts. `/sitemap.xml` excludes redirects, drafts and API routes.

## Project structure

```
scripts/
  generate-og.mjs            # Build-time social preview cards using local Chrome
  verify-build.mjs           # Static SEO/HTML/sitemap/RSS checks for the build
tests/
  tools.test.ts              # Utility tests run with Node's built-in test runner
src/
  content/blog/              # Markdown articles compiled with mdsvex
  lib/
    actions/                 # reveal, magnetic pointer actions
    artwork/                 # Signature and ribbon geometry
    components/
      contact/               # Contact form, FAQ, Ahmedabad map
      home/                  # Homepage sections and footer
      lab/                   # 15 experiment components
      layout/                # Header, navigation, search trigger, footer directory
      resource/              # Shared tool/resource, guide, legal, command palette UI
      seo/                   # Head metadata and JSON-LD
      tools/                 # 30 tool implementations
      ui/                    # Shared primitives
      work/                  # Case-study components
    content/                 # Registries: tools, snippets, guides, experiments,
                             # bookmarks, services, legal, blog, work, profile, etc.
    styles/                  # tokens.css, global.css, resources.css
    tools/                   # Pure client-side helpers (colour, JSON, diff, image, etc.)
    analytics.ts             # Safe GA4 event wrapper
    search.ts                # Lazily loaded command-palette index
    storage.ts               # localStorage favourites and recent tools
    seo.ts                   # Canonical metadata and schema helpers
  routes/                    # Explicit route entry for every page and resource
static/
  og/                        # Generated social cards (tools, snippets, guides, etc.)
  fonts/, artwork/, images/  # Fonts, illustrations and project media
  resume/                    # Downloadable résumé PDF
```

## Maintaining content

### Tools

1. Add the metadata entry to `src/lib/content/tools.ts` (slug, title, category, SEO copy, how-it-works steps, limitations, privacy note, related resources).
2. Implement the UI in `src/lib/components/tools/<Name>.svelte`, keeping processing in the browser and reusing classes/helpers from `src/lib/styles/resources.css` and `src/lib/tools/`.
3. Add an explicit route wrapper at `src/routes/tools/<slug>/+page.svelte` that imports `ToolPage` and the component. Explicit wrappers keep route-level code splitting.
4. Regenerate social cards with `yarn generate:og`. The tools registry feeds the index, sitemap, search and related links.

Do not add server round-trips for user inputs. Use `trackEvent` only with non-sensitive metadata (tool slug, category, action).

### Snippets, guides, lab experiments

- Snippets live in `src/lib/content/snippets.ts`; the dynamic route renders `CodeBlock`, copy actions and related resources.
- Guides live in `src/lib/content/guides.ts` as typed sections, prerequisites and metadata; the dynamic route builds the table of contents and article JSON-LD.
- Experiments live in `src/lib/content/experiments.ts` with components in `src/lib/components/lab/` and explicit wrappers in `src/routes/lab/<slug>/+page.svelte`.
- Bookmarks are verified external links in `src/lib/content/bookmarks.ts`. Update `checkedAt` when re-checking links.

### Services, legal, blog and work

- Service pages are configured in `src/lib/content/services.ts` and rendered through the shared `ServicePage` component.
- Legal copy lives in `src/lib/content/legal.ts`. Privacy and terms pages include an explicit review note; have them checked for jurisdiction-specific requirements before relying on them as formal legal documents.
- Blog metadata is in `src/lib/content/blog.ts`; article bodies are Markdown in `src/content/blog/`.
- Case-study content is in `src/lib/content/case-studies.ts`, with shared cards in `src/lib/content/work.ts`.

## Social previews

`yarn generate:og` runs Vite in middleware mode, renders branded HTML with the self-hosted fonts and screenshots it with headless Chrome/Edge at 1200×630. Set `CHROME_PATH` to override browser discovery. Outputs are committed under `static/og/<type>/<slug>.png` and referenced by `Seo.svelte` pages. Regenerate after adding, renaming or removing tools, snippets, guides, experiments, services, blog posts, case studies or key static pages. The generator includes only published, existing entries.

## Search, favourites and privacy

- The command palette opens with `Ctrl+K` / `Cmd+K` or the header search button. Its index is loaded lazily on first open (`src/lib/search.ts`).
- Favourites and recently used tools are stored only in `localStorage` under `bp-favorites-v1` and `bp-recent-tools-v1`. They store resource identifiers only, never inputs, outputs or files.
- Uploaded images/SVGs and tool inputs stay in the browser. Temporary object URLs are revoked when replaced or when the component unmounts.
- Analytics uses the single GA4 property configured in `src/app.html`; the event wrapper never sends tool content, search queries or contact-form data.

## Owner review checklist

Before publishing content changes, verify:

- `/privacy-policy` and `/terms` reflect actual data handling and have been reviewed for the owner's jurisdiction.
- Service availability, scope and commercial terms in `/services` match current availability.
- Contact delivery environment variables are set (`ZOHO_SMTP_HOST`, `ZOHO_SMTP_PORT`, `ZOHO_USER`, `ZOHO_APP_PASSWORD`, optional `OWNER_EMAIL`); see `.env.example`.
- External bookmark URLs and résumé PDF are current.

## Verification

```sh
yarn run check
yarn lint
yarn test
yarn build
yarn verify:build
yarn preview
```

Smoke-check the index pages, representative tool interactions (JSON, JWT, gradient, image tools, search palette), lab canvases under reduced motion, sitemap/RSS output and mobile widths after significant UI changes.
