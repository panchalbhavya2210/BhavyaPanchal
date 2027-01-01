import { socialImageFor, type GuideDefinition } from './resources';

type GuideInput = Omit<
	GuideDefinition,
	'kind' | 'publishedAt' | 'updatedAt' | 'status' | 'socialImage'
> & { publishedAt?: string };

function guide(input: GuideInput): GuideDefinition {
	return {
		...input,
		kind: 'guide',
		publishedAt: input.publishedAt ?? '2027-01-01',
		updatedAt: '2027-01-01',
		status: 'published',
		socialImage: socialImageFor('guide', input.slug)
	};
}

export const guides: readonly GuideDefinition[] = [
	guide({
		slug: 'react-router-seo',
		title: 'React Router SEO implementation',
		shortDescription:
			'Implement titles, meta descriptions, canonicals, structured data and sitemaps in React Router v7 framework mode.',
		description:
			'A practical guide to per-route metadata, canonical URLs, Open Graph tags, structured data and prerendering in React Router v7 framework mode.',
		category: 'SEO',
		tags: ['React Router', 'SEO', 'Metadata', 'Open Graph'],
		seoTitle: 'React Router SEO Implementation Guide',
		seoDescription:
			'Implement per-route metadata, canonical URLs, structured data and sitemaps in React Router v7 framework mode.',
		prerequisites: [
			'A React Router v7 framework-mode project',
			'Basic HTML and TypeScript familiarity'
		],
		versions: 'React Router v7 framework mode; TypeScript 5+',
		lastReviewed: '2027-01-01',
		intro: [
			'React Router framework mode supports route modules with a `meta` export that runs for direct requests and client-side navigations. Search engines need real HTML metadata on the initial response, so combine route metadata with server rendering or prerendering.',
			'This guide focuses on the pieces that affect crawling and indexing: metadata, canonicals, status codes, structured data and sitemap accuracy.'
		],
		sections: [
			{
				id: 'route-metadata',
				title: 'Export metadata from every route',
				paragraphs: [
					'Each route module can return an array of title, meta and link descriptors from its `meta` export. Use loader data when metadata depends on content.'
				],
				code: [
					{
						language: 'ts',
						title: 'app/routes/blog.$slug.tsx',
						code: `import type { Route } from './+types/blog.$slug';

export async function loader({ params }: Route.LoaderArgs) {
	const post = await getPost(params.slug);
	if (!post) throw new Response('Not found', { status: 404 });
	return { post };
}

export function meta({ data }: Route.MetaArgs) {
	const post = data?.post;
	return [
		{ title: post ? post.title + ' | My Site' : 'Blog | My Site' },
		{ name: 'description', content: post?.description ?? 'Blog posts.' },
		{ property: 'og:title', content: post?.title ?? 'Blog' },
		{ property: 'og:description', content: post?.description ?? '' },
		{ property: 'og:type', content: 'article' },
		{ tagName: 'link', rel: 'canonical', href: 'https://example.com/blog/' + post?.slug }
	];
}

export default function BlogPost({ loaderData }: Route.ComponentProps) {
	return <article><h1>{loaderData.post.title}</h1></article>;
}`
					}
				]
			},
			{
				id: 'canonical-and-status',
				title: 'Canonicals and HTTP status codes',
				paragraphs: [
					'Return a real 404 response for missing content by throwing a Response with status 404. A rendered “not found” page with status 200 creates a soft 404.',
					'Canonical links should be absolute, self-referencing on canonical URLs and free of tracking query parameters.'
				],
				points: [
					'Use one canonical URL per concept; redirect legacy URLs permanently.',
					'Keep staging and preview hosts out of the index with authentication or noindex.',
					'Do not block CSS, JavaScript or image assets in robots.txt if creating indexable pages.'
				]
			},
			{
				id: 'structured-data',
				title: 'Structured data and prerendering',
				paragraphs: [
					'Add JSON-LD from the same route data that renders visible content. For static sites, prerender routes so initial HTML contains content and metadata without waiting for client JavaScript.'
				],
				code: [
					{
						language: 'tsx',
						title: 'JSON-LD in a route component',
						code: `const schema = {
	'@context': 'https://schema.org',
	'@type': 'BlogPosting',
	headline: post.title,
	datePublished: post.date,
	author: { '@type': 'Person', name: 'Author Name' }
};

return (
	<article>
		<h1>{post.title}</h1>
		<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\\\u003c') }} />
	</article>
);`
					}
				]
			},
			{
				id: 'sitemap',
				title: 'Sitemaps and verification',
				paragraphs: [
					'Generate a sitemap from the same published content registry used by your routes. Include absolute canonical URLs and actual modification dates; never update every lastmod value on every deploy.',
					'Verify the production host with Search Console and inspect rendered HTML with JavaScript disabled to confirm crawlers can read the initial response.'
				],
				callout:
					'Search engines can ignore or rewrite metadata; treat titles and descriptions as clear suggestions, not strict SERP controls.'
			}
		],
		relatedTools: ['meta-tag-generator', 'og-preview', 'robots-generator'],
		relatedGuides: ['typescript-project-architecture', 'deploying-nodejs-applications'],
		relatedSnippets: ['react-router-metadata']
	}),
	guide({
		slug: 'typescript-project-architecture',
		title: 'TypeScript project architecture',
		shortDescription:
			'Organise types, boundaries and validation in a growing TypeScript application.',
		description:
			'A pragmatic TypeScript structure built around domain modules, narrow public APIs and runtime validation at system boundaries.',
		category: 'TypeScript',
		tags: ['TypeScript', 'Architecture', 'Project Setup'],
		seoTitle: 'TypeScript Project Architecture Guide',
		seoDescription:
			'Organise a TypeScript project with domain modules, shared types, runtime validation and clear public module boundaries.',
		prerequisites: ['Working knowledge of TypeScript', 'A frontend or Node.js project'],
		versions: 'TypeScript 5+, strict mode recommended',
		lastReviewed: '2027-01-01',
		intro: [
			'TypeScript works best when the compiler protects internal invariants and runtime validation guards data crossing an external boundary. Structure modules around features or domain concepts rather than file-type folders.'
		],
		sections: [
			{
				id: 'feature-boundaries',
				title: 'Organise by feature, not by file type',
				paragraphs: [
					'A feature folder keeps its UI, data access, validation and helpers together. Shared code lives in a small number of purpose-named modules such as `lib/http`, `lib/validation` or `lib/format`.'
				],
				points: [
					'Export the smallest useful surface from each feature through an index or explicit public entry point.',
					'Avoid import cycles by letting shared modules depend only on lower-level utilities.',
					'Keep environment variables behind a validated config module.'
				],
				code: [
					{
						language: 'text',
						title: 'Recommended structure',
						code: `src/
  app/               # routing / entry points
  features/
    invoices/
      api.ts         # network or server handlers
      schema.ts      # runtime validation + types
      ui/
      index.ts       # public surface
  lib/
    config.ts
    http.ts
    validation.ts
  styles/`
					}
				]
			},
			{
				id: 'strict-config',
				title: 'Use strict compiler settings',
				paragraphs: [
					'Enable strict mode and noUncheckedIndexedAccess in new projects. These settings surface real nullability and array-access bugs early.'
				],
				code: [
					{
						language: 'json',
						title: 'tsconfig.json',
						code: `{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ESNext",
    "moduleResolution": "Bundler",
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "forceConsistentCasingInFileNames": true
  }
}`
					}
				]
			},
			{
				id: 'runtime-validation',
				title: 'Validate at the boundary',
				paragraphs: [
					'TypeScript types disappear at runtime. Parse API responses, form payloads, environment variables and URL parameters with a schema library or explicit guard functions so invalid data does not spread through typed code.'
				],
				code: [
					{
						language: 'ts',
						title: 'A small typed parser',
						code: `type User = { id: string; name: string };

export function parseUser(value: unknown): User {
	if (!value || typeof value !== 'object') throw new Error('User must be an object');
	const raw = value as Record<string, unknown>;
	if (typeof raw.id !== 'string' || typeof raw.name !== 'string') {
		throw new Error('Invalid user fields');
	}
	return { id: raw.id, name: raw.name };
}`
					}
				],
				callout:
					'Treat `as` casts as local escape hatches rather than the primary way to type external data.'
			}
		],
		relatedTools: ['json-to-typescript', 'json-formatter'],
		relatedGuides: ['deploying-nodejs-applications'],
		relatedSnippets: ['typescript-utility-types', 'typescript-object-keys']
	}),
	guide({
		slug: 'offline-first-react-native',
		title: 'Building an offline-first React Native application',
		shortDescription: 'Design a mobile app that reads and writes locally first, then syncs safely.',
		description:
			'Core patterns for offline-first React Native apps: local storage as the source of truth, explicit sync states and conflict handling.',
		category: 'Mobile',
		tags: ['React Native', 'Offline First', 'Expo', 'SQLite'],
		seoTitle: 'Offline-First React Native App Guide',
		seoDescription:
			'Build an offline-first React Native application with local persistence, sync queues, conflict handling and predictable UI states.',
		prerequisites: ['React Native or Expo basics', 'Basic SQL or database concepts'],
		versions: 'React Native / Expo current releases; SQLite via expo-sqlite or a compatible driver',
		lastReviewed: '2027-01-01',
		intro: [
			'Offline-first means the local device database is the primary read path. Network sync becomes a background process that reconciles local changes with a server instead of blocking basic screens.'
		],
		sections: [
			{
				id: 'local-source',
				title: 'Make local storage the source of truth',
				paragraphs: [
					'Read screens from the local database and render instantly. Keep enough metadata per record to distinguish clean data from local pending changes.'
				],
				points: [
					'Use stable client-generated IDs (for example UUIDs) so records created offline can sync without ID conflicts.',
					'Store timestamps as UTC ISO strings or epoch values and convert for display only.',
					'Wrap multi-row mutations in a transaction.'
				],
				code: [
					{
						language: 'ts',
						title: 'Local-first repository shape',
						code: `export async function createNote(db: Database, input: { title: string; body: string }) {
	const note = {
		id: crypto.randomUUID(),
		title: input.title,
		body: input.body,
		updatedAt: new Date().toISOString(),
		syncState: 'pending' as const
	};
	await db.runAsync(
		'INSERT INTO notes (id, title, body, updated_at, sync_state) VALUES (?, ?, ?, ?, ?)',
		[note.id, note.title, note.body, note.updatedAt, note.syncState]
	);
	return note;
}`
					}
				]
			},
			{
				id: 'sync-queue',
				title: 'Use an explicit sync queue',
				paragraphs: [
					'Queue local mutations with enough information to replay them when connectivity returns. Keep sync idempotent so retrying after a timeout is safe.'
				],
				points: [
					'Process changes in order per entity, not necessarily globally.',
					'Mark records synced only after the server acknowledges the write.',
					'Run sync when the app returns to foreground or connectivity changes, not in a tight loop.'
				],
				callout:
					'Showing a clear pending/synced/error state prevents users from assuming offline edits are already on another device.'
			},
			{
				id: 'conflicts',
				title: 'Choose a conflict policy',
				paragraphs: [
					'Simple notes apps may prefer last-write-wins with server timestamps. Collaborative or financial data usually needs field-level merges or rejecting stale updates.',
					'Whatever policy you choose, make conflicts visible when data would otherwise be lost.'
				],
				code: [
					{
						language: 'sql',
						title: 'Versioned update check',
						code: `UPDATE notes
SET title = $1, body = $2, version = version + 1, updated_at = now()
WHERE id = $3 AND version = $4
RETURNING id, version, updated_at;`
					}
				]
			}
		],
		relatedTools: ['timestamp-converter', 'uuid-generator'],
		relatedGuides: ['sqlite-data-modeling'],
		relatedSnippets: ['react-local-storage-hook']
	}),
	guide({
		slug: 'sqlite-data-modeling',
		title: 'SQLite data modeling',
		shortDescription:
			'Model relational data, constraints, indexes and migrations for a local SQLite database.',
		description:
			'Practical SQLite schema design: types, constraints, timestamps, indexes and schema migrations for local-first applications.',
		category: 'Database',
		tags: ['SQLite', 'Database', 'Schema', 'Migrations'],
		seoTitle: 'SQLite Data Modeling and Schema Guide',
		seoDescription:
			'Design SQLite schemas with constraints, timestamps, normalized relations, useful indexes and safe migrations.',
		prerequisites: ['Basic SQL knowledge'],
		versions: 'SQLite 3.35+ recommended for RETURNING and strict tables',
		lastReviewed: '2027-01-01',
		intro: [
			'SQLite is a full relational database that happens to live in a file. Good schemas enforce invariants in the database and keep queries predictable as data grows.'
		],
		sections: [
			{
				id: 'tables-and-constraints',
				title: 'Tables, types and constraints',
				paragraphs: [
					'SQLite uses type affinity, but you can still write clear declarations and enforce rules with NOT NULL, CHECK, UNIQUE and foreign keys. Enable foreign key enforcement explicitly on every connection.'
				],
				code: [
					{
						language: 'sql',
						title: 'Schema example',
						code: `PRAGMA foreign_keys = ON;

CREATE TABLE accounts (
	id TEXT PRIMARY KEY,
	name TEXT NOT NULL CHECK (length(name) > 0),
	currency TEXT NOT NULL DEFAULT 'INR',
	archived_at TEXT,
	created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);

CREATE TABLE transactions (
	id TEXT PRIMARY KEY,
	account_id TEXT NOT NULL REFERENCES accounts(id) ON DELETE RESTRICT,
	amount_minor INTEGER NOT NULL,
	note TEXT,
	occurred_at TEXT NOT NULL
);

CREATE INDEX idx_transactions_account_date
	ON transactions(account_id, occurred_at DESC);`
					}
				]
			},
			{
				id: 'money-and-time',
				title: 'Store money as integers and time as UTC',
				paragraphs: [
					'Store monetary amounts in integer minor units to avoid floating-point rounding. Store timestamps in UTC and format them in the user timezone at the presentation layer.'
				],
				points: [
					'Use INTEGER for paise/cents and document the unit in the schema.',
					'Use ISO 8601 text or integer Unix milliseconds consistently; do not mix formats in one column.',
					'Never use floating point for currency arithmetic.'
				]
			},
			{
				id: 'migrations',
				title: 'Versioned migrations',
				paragraphs: [
					'Track schema version with `PRAGMA user_version` or a migrations table. Apply migrations sequentially inside transactions where SQLite allows it.'
				],
				code: [
					{
						language: 'sql',
						title: 'Safe additive migration',
						code: `BEGIN;
ALTER TABLE accounts ADD COLUMN color TEXT NOT NULL DEFAULT '#333333';
CREATE INDEX idx_accounts_archived ON accounts(archived_at);
PRAGMA user_version = 3;
COMMIT;`
					}
				],
				callout:
					'Avoid destructive changes without a backup plan. Test migrations against a copy of production-shaped data.'
			}
		],
		relatedTools: ['query-parser', 'json-formatter'],
		relatedGuides: ['offline-first-react-native', 'postgresql-query-optimization'],
		relatedSnippets: ['typescript-utility-types']
	}),
	guide({
		slug: 'tailwind-v4-theming',
		title: 'Tailwind CSS v4 theming',
		shortDescription:
			'Use @theme, CSS variables and semantic tokens to build a maintainable Tailwind v4 design system.',
		description:
			'How to structure colour, typography and motion tokens in Tailwind CSS v4 with @theme and CSS custom properties.',
		category: 'CSS',
		tags: ['Tailwind CSS', 'Design System', 'CSS Variables'],
		seoTitle: 'Tailwind CSS v4 Theming Guide',
		seoDescription:
			'Organise Tailwind CSS v4 themes with @theme tokens, semantic CSS variables, dark mode and consistent typography scales.',
		prerequisites: ['Basic Tailwind CSS and CSS variables experience'],
		versions: 'Tailwind CSS v4+',
		lastReviewed: '2027-01-01',
		intro: [
			'Tailwind CSS v4 moves theme configuration into CSS with the `@theme` directive. You can keep raw palette values in tokens and expose semantic names to utilities.'
		],
		sections: [
			{
				id: 'theme-tokens',
				title: 'Define tokens in CSS',
				paragraphs: [
					'Put shared palette, font and spacing tokens in one stylesheet. Use semantic variable names such as `--color-canvas` or `--color-text-secondary` so themes can change values without touching components.'
				],
				code: [
					{
						language: 'css',
						title: 'app.css',
						code: `@import 'tailwindcss';

@theme inline {
	--color-canvas: var(--canvas);
	--color-ink: var(--ink);
	--color-accent: var(--accent);
	--font-display: 'Space Grotesk', sans-serif;
}

:root {
	--canvas: #ffffff;
	--ink: #101010;
	--accent: #875cff;
}

:root[data-theme='dark'] {
	--canvas: #000000;
	--ink: #f5f5f5;
}`
					}
				]
			},
			{
				id: 'dark-mode',
				title: 'Theme switching with semantic variables',
				paragraphs: [
					'Components should reference semantic tokens rather than raw palette scales. When a user switches theme, only the root tokens change.'
				],
				points: [
					'Keep contrast checked in both themes.',
					'Use CSS `color-scheme` to match native form controls.',
					'Avoid duplicating every utility with a dark variant when a token swap can do the job.'
				]
			},
			{
				id: 'typography-scale',
				title: 'Typography and motion tokens',
				paragraphs: [
					'Centralise font stacks, display sizes, easing curves and durations so components share one visual language. Tailwind v4 `@theme` variables generate matching utilities automatically.'
				],
				code: [
					{
						language: 'css',
						title: 'Shared motion tokens',
						code: `:root {
	--ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
	--duration-reveal: 900ms;
}

@media (prefers-reduced-motion: reduce) {
	*, *::before, *::after {
		transition-duration: 0.01ms !important;
		animation-duration: 0.01ms !important;
	}
}`
					}
				]
			}
		],
		relatedTools: ['tailwind-colors', 'gradient-generator', 'contrast-checker'],
		relatedSnippets: ['tailwind-theme-variables'],
		relatedGuides: ['reusable-design-system']
	}),
	guide({
		slug: 'react-rendering-performance',
		title: 'Optimizing React rendering performance',
		shortDescription:
			'Find and fix unnecessary React work using profiling, stable structure and sensible memoisation.',
		description:
			'A practical workflow for improving React rendering performance without premature optimisation or unstable hacks.',
		category: 'Performance',
		tags: ['React', 'Performance', 'Profiling', 'Hooks'],
		seoTitle: 'Optimizing React Rendering Performance',
		seoDescription:
			'Profile React renders and reduce unnecessary work with component boundaries, state placement, keys and targeted memoisation.',
		prerequisites: ['Working knowledge of React components and hooks'],
		versions: 'React 18+; React 19 compatible patterns',
		lastReviewed: '2027-01-01',
		intro: [
			'Performance work should start from a measurement. Use React DevTools Profiler and browser performance tools to find components that render repeatedly or take too long, then make targeted changes.'
		],
		sections: [
			{
				id: 'measure',
				title: 'Measure before changing code',
				paragraphs: [
					'Record an interaction in React DevTools Profiler and inspect commit durations and why components rendered. Browser Performance captures help identify long tasks, layout shifts and expensive paint work.'
				],
				points: [
					'Look at interactions users actually perform.',
					'Check whether the cost is JavaScript rendering, layout, paint or network.',
					'Measure again after each change.'
				]
			},
			{
				id: 'state-placement',
				title: 'Move state closer to where it is used',
				paragraphs: [
					'When state lives high in the tree, every update can re-render unrelated children. Keeping input state local and deriving expensive values carefully avoids many wasted renders.'
				],
				code: [
					{
						language: 'tsx',
						title: 'Local state and memoised derivation',
						code: `function SearchPanel({ items }: { items: Item[] }) {
	const [query, setQuery] = useState('');
	const [debounced] = [useDebouncedValue(query, 250)];
	const filtered = useMemo(
		() => items.filter((item) => item.name.toLowerCase().includes(debounced.toLowerCase())),
		[items, debounced]
	);
	return (
		<>
			<input value={query} onChange={(event) => setQuery(event.target.value)} />
			<List items={filtered} />
		</>
	);
}`
					}
				]
			},
			{
				id: 'lists-and-keys',
				title: 'Stable keys, stable props and list virtualisation',
				paragraphs: [
					'Use stable IDs as keys rather than array indexes for reorderable lists. Avoid creating new object or function props for memoised children on every render.',
					'For very long lists, virtualise rows so only visible items render.'
				],
				callout:
					'Do not wrap every component in React.memo by default; it adds comparison work and makes debugging harder unless profiling shows a benefit.'
			}
		],
		relatedTools: ['json-formatter', 'word-counter'],
		relatedSnippets: ['react-debounce-hook', 'react-intersection-observer-hook'],
		relatedGuides: ['accessible-react-components']
	}),
	guide({
		slug: 'accessible-react-components',
		title: 'Building accessible React components',
		shortDescription:
			'Practical patterns for labels, focus, keyboard interaction, announcements and reduced motion.',
		description:
			'Build React components that work with keyboards, screen readers and reduced-motion preferences without overcomplicating markup.',
		category: 'Accessibility',
		tags: ['React', 'Accessibility', 'WCAG', 'UI'],
		seoTitle: 'Building Accessible React Components',
		seoDescription:
			'Accessible React component patterns: semantic HTML, labels, keyboard interaction, focus management, live regions and reduced motion.',
		prerequisites: ['Basic React and HTML knowledge'],
		versions: 'React 18+; WCAG 2.2 AA guidance referenced',
		lastReviewed: '2027-01-01',
		intro: [
			'Semantic HTML solves most accessibility problems before ARIA is needed. Start with native buttons, links, labels and landmarks, then add keyboard and focus behaviour where custom widgets require it.'
		],
		sections: [
			{
				id: 'semantics-and-labels',
				title: 'Semantics and labels',
				paragraphs: [
					'Use a `<button>` for actions and `<a href>` for navigation. Every form control needs a programmatic label, and icon-only controls need an accessible name.'
				],
				code: [
					{
						language: 'tsx',
						title: 'Icon button and labelled field',
						code: `<button type="button" aria-label="Copy code" onClick={copy}>
	<CopyIcon aria-hidden="true" />
</button>

<label htmlFor="email">Email address</label>
<input id="email" type="email" autoComplete="email" />`
					}
				]
			},
			{
				id: 'focus-and-keyboard',
				title: 'Focus management and keyboard support',
				paragraphs: [
					'Dialogs and menus should handle Escape, return focus to the trigger on close and keep focus inside while open when modal. Use `:focus-visible` for visible focus rings.'
				],
				points: [
					'Never remove outlines without a visible replacement.',
					'Place the skip link first in the DOM and make it visible on focus.',
					'Use native `<details>` or `<dialog>` when they meet the design needs.'
				]
			},
			{
				id: 'announcements-and-motion',
				title: 'Live announcements and reduced motion',
				paragraphs: [
					'Use a polite live region for save/copy/error status updates. Respect `prefers-reduced-motion` by making essential content visible without animation and disabling non-essential motion.'
				],
				code: [
					{
						language: 'tsx',
						title: 'Polite status region',
						code: `<p role="status" aria-live="polite">
	{copied ? 'Copied to clipboard' : ''}
</p>

@media (prefers-reduced-motion: reduce) {
	.reveal {
		opacity: 1 !important;
		transform: none !important;
		filter: none !important;
	}
}`
					}
				]
			}
		],
		relatedTools: ['contrast-checker', 'easing-generator'],
		relatedSnippets: ['accessible-reduced-motion', 'react-click-outside-hook'],
		relatedGuides: ['reusable-design-system']
	}),
	guide({
		slug: 'postgresql-query-optimization',
		title: 'PostgreSQL query optimization fundamentals',
		shortDescription:
			'Use EXPLAIN ANALYZE, useful indexes and query shapes to make PostgreSQL queries faster.',
		description:
			'Understand how to read query plans, choose indexes and avoid common PostgreSQL performance mistakes.',
		category: 'Database',
		tags: ['PostgreSQL', 'SQL', 'Performance', 'Indexes'],
		seoTitle: 'PostgreSQL Query Optimization Fundamentals',
		seoDescription:
			'Read PostgreSQL EXPLAIN ANALYZE plans, design useful indexes, avoid N+1 queries and write faster SQL with practical examples.',
		prerequisites: ['Basic SQL and PostgreSQL familiarity'],
		versions: 'PostgreSQL 14+',
		lastReviewed: '2027-01-01',
		intro: [
			'Query performance starts with data access patterns. Measure with `EXPLAIN (ANALYZE, BUFFERS)`, look at row estimates versus actual rows, and index the columns your queries filter, join and sort by.'
		],
		sections: [
			{
				id: 'read-plans',
				title: 'Read the actual plan',
				paragraphs: [
					'Use ANALYZE to execute the query and see real timings and row counts. Compare estimated and actual rows; large differences often point to stale statistics or correlation issues.'
				],
				code: [
					{
						language: 'sql',
						title: 'Inspect a query plan',
						code: `EXPLAIN (ANALYZE, BUFFERS)
SELECT id, title, updated_at
FROM posts
WHERE author_id = 42 AND published_at IS NOT NULL
ORDER BY updated_at DESC
LIMIT 20;`
					}
				]
			},
			{
				id: 'indexes',
				title: 'Design indexes for access paths',
				paragraphs: [
					'A composite index can support equality filters followed by a range or sort column. Column order matters: equality columns first, then the range or ordering column.'
				],
				code: [
					{
						language: 'sql',
						title: 'Composite and partial index',
						code: `CREATE INDEX idx_posts_author_published_updated
	ON posts (author_id, published_at, updated_at DESC);

CREATE INDEX idx_posts_author_recent
	ON posts (author_id, updated_at DESC)
	WHERE published_at IS NOT NULL;`
					}
				],
				callout:
					'Indexes speed reads but add write and storage cost. Verify with EXPLAIN that the planner actually uses them.'
			},
			{
				id: 'common-issues',
				title: 'Common query shape issues',
				points: [
					'Avoid N+1 queries by batching related records or using joins where appropriate.',
					'Select only the columns you need; avoid `SELECT *` on wide tables.',
					'Use keyset pagination instead of large OFFSET values on growing tables.',
					'Run ANALYZE after major data changes so statistics stay useful.'
				]
			}
		],
		relatedTools: ['query-parser', 'json-formatter'],
		relatedGuides: ['sqlite-data-modeling', 'deploying-nodejs-applications'],
		relatedSnippets: ['typescript-object-keys']
	}),
	guide({
		slug: 'cloudflare-turnstile-integration',
		title: 'Cloudflare Turnstile integration',
		shortDescription:
			'Add Turnstile to a form and verify tokens server-side without exposing secrets.',
		description:
			'A framework-neutral guide to adding Cloudflare Turnstile to a contact or sign-up form with client widget and server verification.',
		category: 'Security',
		tags: ['Cloudflare', 'Turnstile', 'Forms', 'Security'],
		seoTitle: 'Cloudflare Turnstile Integration Guide',
		seoDescription:
			'Integrate Cloudflare Turnstile with a client widget and server-side token verification while keeping secrets private and forms accessible.',
		prerequisites: ['A form that posts to your server', 'Cloudflare account with a Turnstile site'],
		versions: 'Turnstile client script and siteverify API as documented by Cloudflare',
		lastReviewed: '2027-01-01',
		intro: [
			'Turnstile is a CAPTCHA alternative that returns a token after the visitor completes a browser challenge. The token must be verified server-side using your secret key. This guide is generic documentation; the current portfolio contact form does not currently load Turnstile.'
		],
		sections: [
			{
				id: 'client-widget',
				title: 'Render the widget',
				paragraphs: [
					'Load the Turnstile script asynchronously, render the widget in a container and capture the token when it succeeds. Reset the widget after a failed submission.'
				],
				code: [
					{
						language: 'html',
						title: 'Widget markup and script',
						code: `<div class="cf-turnstile" data-sitekey="YOUR_PUBLIC_SITE_KEY" data-callback="onTurnstileSuccess"></div>
<script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer></script>`
					}
				]
			},
			{
				id: 'server-verify',
				title: 'Verify the token server-side',
				paragraphs: [
					'Send the token, your secret key and optionally the visitor IP to Cloudflare’s siteverify endpoint from your server. Never embed the secret key in client code.'
				],
				code: [
					{
						language: 'ts',
						title: 'Server verification outline',
						code: `export async function verifyTurnstile(token: string, remoteIp?: string) {
	const body = new FormData();
	body.append('secret', process.env.TURNSTILE_SECRET_KEY ?? '');
	body.append('response', token);
	if (remoteIp) body.append('remoteip', remoteIp);
	const response = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
		method: 'POST',
		body
	});
	const result = (await response.json()) as { success: boolean };
	return result.success;
}`
					}
				]
			},
			{
				id: 'ux-and-security',
				title: 'Accessibility and abuse considerations',
				points: [
					'Keep labels and instructions associated with the form; do not rely on the challenge alone for validation.',
					'Check the verification response before sending email or writing data.',
					'Use environment variables or a secret manager; never commit keys.',
					'Combine Turnstile with rate limiting and server-side input validation.'
				],
				callout:
					'If you do not need Turnstile, a honeypot plus rate limiting is lighter; document which protection is active in your privacy policy.'
			}
		],
		relatedTools: ['meta-tag-generator', 'json-formatter'],
		relatedGuides: ['deploying-nodejs-applications'],
		relatedSnippets: ['express-async-error-handling']
	}),
	guide({
		slug: 'deploying-nodejs-applications',
		title: 'Deploying Node.js applications',
		shortDescription:
			'Prepare a Node.js app for production with environment checks, logging, health checks and clean shutdown.',
		description:
			'A production readiness checklist for Node.js applications: configuration, process behavior, security headers, logging and graceful shutdown.',
		category: 'DevOps',
		tags: ['Node.js', 'Deployment', 'Production', 'DevOps'],
		seoTitle: 'Deploying Node.js Applications Guide',
		seoDescription:
			'Prepare a Node.js application for production with validated config, structured logs, health checks, graceful shutdown and safe deployment steps.',
		prerequisites: ['A Node.js web service', 'Basic knowledge of environment variables'],
		versions: 'Node.js 20+ LTS or newer',
		lastReviewed: '2027-01-01',
		intro: [
			'A reliable deployment is more than a build command. Validate configuration at boot, expose a health endpoint, log useful errors without secrets and shut down cleanly when the platform sends a termination signal.'
		],
		sections: [
			{
				id: 'config',
				title: 'Validate configuration at startup',
				paragraphs: [
					'Read environment variables once in a config module and fail fast with a clear message if required values are missing. Do not scatter process.env access across the codebase.'
				],
				code: [
					{
						language: 'ts',
						title: 'config.ts',
						code: `function required(name: string): string {
	const value = process.env[name]?.trim();
	if (!value) throw new Error('Missing environment variable: ' + name);
	return value;
}

export const config = {
	port: Number(process.env.PORT ?? 3000),
	databaseUrl: required('DATABASE_URL'),
	appOrigin: required('APP_ORIGIN')
};`
					}
				]
			},
			{
				id: 'runtime',
				title: 'Health checks and graceful shutdown',
				paragraphs: [
					'Expose a small health route that checks dependencies only when needed. Handle SIGTERM by stopping new connections, finishing in-flight requests and closing database pools.'
				],
				code: [
					{
						language: 'ts',
						title: 'Graceful shutdown outline',
						code: `const server = app.listen(config.port);

async function shutdown(signal: string) {
	console.log('Received ' + signal + ', shutting down');
	server.close(async () => {
		await pool.end();
		process.exit(0);
	});
}

process.on('SIGTERM', () => void shutdown('SIGTERM'));
process.on('SIGINT', () => void shutdown('SIGINT'));`
					}
				]
			},
			{
				id: 'security',
				title: 'Production security basics',
				points: [
					'Terminate TLS at the platform or proxy and redirect HTTP to HTTPS.',
					'Set HSTS, X-Content-Type-Options, Referrer-Policy and a suitable Content-Security-Policy where applicable.',
					'Never log secrets, tokens or full request bodies.',
					'Use parameterised SQL and validate all input at the boundary.'
				]
			}
		],
		relatedTools: ['json-formatter', 'robots-generator'],
		relatedSnippets: ['express-async-error-handling'],
		relatedGuides: ['typescript-project-architecture', 'postgresql-query-optimization']
	}),
	guide({
		slug: 'reusable-design-system',
		title: 'Building a reusable design system',
		shortDescription:
			'Create tokens, primitives and composition rules that keep a product visually coherent.',
		description:
			'A practical approach to design systems: start with tokens and accessible primitives, document usage and let composition handle variation.',
		category: 'Design',
		tags: ['Design System', 'CSS', 'Components', 'Accessibility'],
		seoTitle: 'Building a Reusable Design System Guide',
		seoDescription:
			'Build a reusable design system with semantic tokens, accessible primitives, composition patterns and clear usage documentation.',
		prerequisites: ['Experience with CSS and a component framework'],
		versions: 'Framework-neutral; CSS custom properties and modern component APIs',
		lastReviewed: '2027-01-01',
		intro: [
			'A design system is a shared language, not a large component library. Begin with tokens for colour, typography, spacing, radius and motion, then build a small set of well-documented primitives.'
		],
		sections: [
			{
				id: 'tokens',
				title: 'Start with semantic tokens',
				paragraphs: [
					'Raw palette values should be named by role: canvas, surface, text, muted, border, focus, accent and status. Components consume semantic tokens so light/dark themes and palettes remain consistent.'
				],
				code: [
					{
						language: 'css',
						title: 'Token layers',
						code: `:root {
	--canvas: #ffffff;
	--surface: #f7f7f7;
	--text: #101010;
	--text-secondary: #525252;
	--border: #e0e0e0;
	--focus: #5930b8;
}

:root[data-theme='dark'] {
	--canvas: #000000;
	--surface: #0a0a0a;
	--text: #f5f5f5;
	--text-secondary: #b3b3b3;
	--border: #262626;
	--focus: #c4a7ff;
}`
					}
				]
			},
			{
				id: 'primitives',
				title: 'Build primitives, compose pages',
				paragraphs: [
					'A small set of primitives — Button/Link, Input, Field, Dialog, Breadcrumb, CodeBlock — covers most product needs. Compose page-specific layouts rather than adding variants for every screen.'
				],
				points: [
					'Keep props focused on semantics, not raw CSS values.',
					'Document accessible names, focus behavior and disabled states.',
					'Add a new primitive only when composition cannot express the pattern cleanly.'
				]
			},
			{
				id: 'documentation',
				title: 'Document and test usage',
				paragraphs: [
					'Each primitive should have a short usage note, accessibility notes and examples. Test contrast, keyboard behavior, reduced motion and responsive wrapping as part of component review.'
				],
				callout:
					'Avoid a giant visual redesign when introducing a system; migrate page by page and keep existing behavior stable.'
			}
		],
		relatedTools: [
			'tailwind-colors',
			'contrast-checker',
			'easing-generator',
			'box-shadow-generator'
		],
		relatedSnippets: ['tailwind-theme-variables', 'accessible-reduced-motion'],
		relatedGuides: ['tailwind-v4-theming', 'accessible-react-components']
	}),
	guide({
		slug: 'fluid-typography-css',
		title: 'Implementing fluid typography with CSS',
		shortDescription:
			'Use clamp(), viewport units and rem values to scale type smoothly between screen sizes.',
		description:
			'A focused guide to fluid typography with CSS clamp(): calculating slopes, choosing accessible bounds and testing layouts.',
		category: 'CSS',
		tags: ['CSS', 'Typography', 'Responsive', 'Clamp'],
		seoTitle: 'Fluid Typography with CSS Clamp Guide',
		seoDescription:
			'Implement accessible fluid typography with CSS clamp, viewport slopes, rem values and sensible minimum and maximum sizes.',
		prerequisites: ['Basic CSS knowledge'],
		versions: 'Modern browsers with clamp() support',
		lastReviewed: '2027-01-01',
		intro: [
			'Fluid typography scales a value between two viewport widths without a series of breakpoints. The CSS `clamp(min, preferred, max)` function makes the intent explicit and accessible when used with rem values.'
		],
		sections: [
			{
				id: 'formula',
				title: 'Calculate the preferred value',
				paragraphs: [
					'For a linear scale between two viewport widths, convert the min/max sizes and viewports into rem-equivalent values and compute the slope and intercept. Our Clamp Calculator does this for you.'
				],
				code: [
					{
						language: 'css',
						title: 'Fluid heading scale',
						code: `:root {
	/* 2rem at 320px, 4rem at 1280px */
	--heading: clamp(2rem, 1.333rem + 3.333vw, 4rem);
}

h1 {
	font-size: var(--heading);
	line-height: 1.05;
}`
					}
				]
			},
			{
				id: 'accessibility',
				title: 'Keep bounds readable and zoomable',
				paragraphs: [
					'Set a minimum size that is readable on a 320px viewport. Use rem for the min and max so browser font-size preferences still affect the result.'
				],
				points: [
					'Test at 320px, 390px, 768px, 1280px and 1920px.',
					'Prefer a gentle slope for body text; reserve dramatic scaling for display headings.',
					'Check line lengths and wrapping with real content, not placeholder text.'
				]
			},
			{
				id: 'spacing-and-containers',
				title: 'Apply the same idea to spacing',
				paragraphs: [
					'Fluid spacing tokens keep section rhythm proportional without lots of breakpoints. Combine clamp() with layout tokens such as padding, gaps and max-width containers.'
				],
				code: [
					{
						language: 'css',
						title: 'Fluid section spacing',
						code: `.section {
	padding-block: clamp(3rem, 2rem + 4vw, 7rem);
}

.container {
	width: min(100% - 2 * var(--gutter), 90rem);
	margin-inline: auto;
}`
					}
				],
				callout:
					'Fluid type is not a substitute for testing overflow, long words, translated content or zoomed text.'
			}
		],
		relatedTools: ['clamp-calculator', 'css-unit-converter', 'word-counter'],
		relatedSnippets: ['css-fluid-typography', 'css-text-truncation'],
		relatedGuides: ['tailwind-v4-theming', 'reusable-design-system']
	})
];

export const publishedGuides = guides.filter((item) => item.status === 'published');
export const guideCategories = Array.from(new Set(publishedGuides.map((item) => item.category)));

export function getGuide(slug: string): GuideDefinition | undefined {
	return publishedGuides.find((item) => item.slug === slug);
}

export function guidesBySlugs(slugs: readonly string[] | undefined): GuideDefinition[] {
	if (!slugs) return [];
	return slugs
		.map((slug) => getGuide(slug))
		.filter((item): item is GuideDefinition => Boolean(item));
}
