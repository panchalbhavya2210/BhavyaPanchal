import { socialImageFor, type ToolDefinition } from './resources';

type ToolInput = Omit<
	ToolDefinition,
	'kind' | 'publishedAt' | 'updatedAt' | 'status' | 'socialImage'
> & { keywords?: readonly string[] };

function tool(input: ToolInput): ToolDefinition {
	return {
		...input,
		kind: 'tool',
		publishedAt: '2027-01-01',
		updatedAt: '2027-01-01',
		status: 'published',
		socialImage: socialImageFor('tool', input.slug)
	};
}

export const tools: readonly ToolDefinition[] = [
	tool({
		slug: 'json-formatter',
		title: 'JSON Formatter & Validator',
		shortDescription: 'Format, minify and validate JSON with clear line and column errors.',
		description:
			'Paste or upload JSON to validate it, format it with configurable indentation, or minify it for production. Errors report line and column positions, and large numbers are flagged rather than silently rounded.',
		category: 'Data',
		tags: ['JSON', 'Formatter', 'Validator', 'Data'],
		featured: true,
		seoTitle: 'JSON Formatter & Validator — Free Online Tool',
		seoDescription:
			'Format, validate and minify JSON in your browser with configurable indentation, clear error line and column details, and large-integer warnings.',
		howItWorks: [
			'Your input is parsed with the browser’s JSON parser; formatting and minification run entirely in the page.',
			'When parsing fails, the error position is converted into a line and column next to a highlighted error message.',
			'Large integer tokens beyond JavaScript’s safe integer range are detected separately and reported as a warning so the output is never silently altered.'
		],
		instructions: [
			'Paste JSON or choose a file, then use Format, Minify or Validate.',
			'Use the indentation selector to choose two spaces, four spaces or tabs.'
		],
		examples: [
			{
				title: 'Format a compact object',
				body: 'Turn a one-line API response into readable JSON with two-space indentation.',
				code: '{"name":"Bhavya","role":"developer","skills":["React","TypeScript"]}'
			},
			{
				title: 'Find a syntax error',
				body: 'A trailing comma is reported with its line and column so it is easy to fix.'
			}
		],
		limitations: [
			'JavaScript numbers cannot represent every arbitrary-precision decimal exactly; very large or high-precision numbers are flagged instead of being silently treated as precise.',
			'Input is capped at 2 million characters to keep the page responsive.'
		],
		privacy:
			'JSON is parsed in your browser. Nothing is uploaded, logged or saved by this tool; only the tool identifier is stored in recently used tools.',
		faq: [
			{
				question: 'Is my JSON uploaded to a server?',
				answer: 'No. Formatting, validation and minification happen locally in your browser.'
			},
			{
				question: 'Why does a large number look rounded?',
				answer:
					'JSON is parsed into JavaScript numbers, which are IEEE-754 doubles. The tool flags unsafe integers so you know when precision may be lost.'
			}
		],
		relatedTools: ['json-to-typescript', 'query-parser', 'base64'],
		relatedSnippets: ['url-query-parameters'],
		relatedGuides: ['typescript-project-architecture']
	}),
	tool({
		slug: 'jwt-decoder',
		title: 'JWT Decoder',
		shortDescription:
			'Decode JWT header, payload and timestamps locally without verifying the signature.',
		description:
			'Inspect a JSON Web Token header and payload, see issued-at, expiry and not-before times, and check whether the token appears expired. Decoding is performed entirely in your browser and never verifies authenticity.',
		category: 'Utilities',
		tags: ['JWT', 'Security', 'Base64URL', 'Debugging'],
		seoTitle: 'JWT Decoder — Inspect Header and Payload Locally',
		seoDescription:
			'Decode a JWT header and payload in your browser. View readable issued-at, expiry and not-before timestamps without sending tokens over the network.',
		howItWorks: [
			'The token is split into header, payload and signature segments and Base64URL-decoded locally.',
			'Header and payload JSON are displayed readably; registered time claims are converted into UTC and relative dates.',
			'Expiry status compares the exp claim with your device clock. This is informational only and does not prove a token is valid.'
		],
		instructions: [
			'Paste a JWT into the input. The header, payload and signature segments are decoded immediately.',
			'Use the copy buttons to copy the decoded JSON. Your input is never stored.'
		],
		examples: [
			{
				title: 'Check token expiry',
				body: 'Paste an access token to inspect exp and iat before debugging an API request.'
			},
			{
				title: 'Read custom claims',
				body: 'Inspect roles, scopes or tenant identifiers in the payload without opening developer tools.'
			}
		],
		limitations: [
			'This tool decodes data; it does not verify the signature, issuer, audience or revocation status.',
			'Never treat decoded claims as authenticated. Use your backend’s JWT verification library for trust decisions.'
		],
		privacy:
			'Tokens are decoded locally in browser memory only. Tokens are never transmitted, logged, persisted or included in analytics.',
		faq: [
			{
				question: 'Does this verify the JWT signature?',
				answer:
					'No. It only Base64URL-decodes the header and payload. A decoded token is not proof that the token is valid or trusted.'
			},
			{
				question: 'Is my token sent anywhere?',
				answer:
					'No. The token stays in the page and is not stored in localStorage or sent to an analytics service.'
			}
		],
		relatedTools: ['base64', 'timestamp-converter', 'json-formatter'],
		relatedSnippets: ['url-query-parameters']
	}),
	tool({
		slug: 'gradient-generator',
		title: 'CSS Gradient Generator',
		shortDescription:
			'Build linear, radial and conic CSS gradients with draggable stops and live CSS output.',
		description:
			'Design CSS gradients visually with multiple draggable colour stops, angle and opacity controls, and a fullscreen preview. Copy the generated CSS or export a PNG image. Presets include original combinations inspired by the portfolio’s daily palettes.',
		category: 'Design',
		tags: ['CSS', 'Gradient', 'Design', 'Colors'],
		featured: true,
		seoTitle: 'CSS Gradient Generator — Linear, Radial & Conic',
		seoDescription:
			'Create linear, radial and conic CSS gradients with multiple colour stops, draggable controls, presets, copyable CSS and PNG export.',
		howItWorks: [
			'Colour stops are stored as structured values and converted into a CSS gradient string after every change.',
			'The preview uses the same CSS value, so what you see is the exact code you copy.',
			'PNG export draws the gradient onto a canvas at your chosen dimensions using the browser’s Canvas API.'
		],
		instructions: [
			'Choose a gradient type, then add stops and drag the stop handles or use the accessible numeric controls.',
			'Use the color inputs for precise hex values; click Copy CSS to copy the final declaration.'
		],
		examples: [
			{
				title: 'Soft hero background',
				body: 'A 135° linear gradient with three stops: #875cff, #e94e9b and #ff8958.'
			},
			{
				title: 'Conic accent ring',
				body: 'Use a conic gradient from 0deg with stops at 0%, 50% and 100% for a poster-like disc.'
			}
		],
		limitations: [
			'Gradient dithering, grain and mesh gradients are not part of CSS gradients; this tool outputs a single CSS gradient layer.',
			'Very old browsers may not support conic gradients or modern color syntax. Include a solid fallback background when needed.'
		],
		privacy:
			'Everything is generated locally in your browser. Gradients are not uploaded or saved on a server.',
		faq: [
			{
				question: 'Can I copy the CSS directly?',
				answer:
					'Yes. Copy CSS copies a complete background declaration using your current type, angle and stops.'
			},
			{
				question: 'Does the exported PNG include the background only?',
				answer:
					'Yes. The export renders the gradient itself at the selected size, without the editor controls.'
			}
		],
		relatedTools: ['tailwind-colors', 'color-converter', 'contrast-checker'],
		relatedSnippets: ['tailwind-theme-variables'],
		relatedGuides: ['tailwind-v4-theming', 'reusable-design-system']
	}),
	tool({
		slug: 'tailwind-colors',
		title: 'Tailwind Color Palette Generator',
		shortDescription:
			'Generate a perceptual 50–950 colour scale from any base colour with CSS and Tailwind exports.',
		description:
			'Enter a base colour to generate an eleven-step Tailwind-style palette using OKLCH. Inspect contrast guidance, adjust individual shades, copy HEX values, and export CSS variables, Tailwind v4 theme variables or JSON.',
		category: 'Design',
		tags: ['Tailwind CSS', 'Colors', 'OKLCH', 'Design System'],
		featured: true,
		seoTitle: 'Tailwind Color Palette Generator — 50 to 950',
		seoDescription:
			'Generate a perceptual Tailwind colour scale from a base colour with OKLCH, contrast guidance, editable shades and CSS, Tailwind v4 and JSON exports.',
		howItWorks: [
			'The base colour is converted from sRGB to OKLCH, then lightness and chroma are adjusted across the 50–950 steps while preserving hue.',
			'Each resulting OKLCH colour is converted back to sRGB with channel clipping for browser-compatible hex values.',
			'Contrast ratios use the WCAG relative luminance formula, and text guidance chooses black or white based on the higher ratio.'
		],
		instructions: [
			'Enter a hex colour or pick a base colour, then review the generated scale.',
			'Edit any HEX field to manually adjust a shade and use the Copy or Export buttons.'
		],
		examples: [
			{
				title: 'Brand scale',
				body: 'Start with #875cff to create a violet scale for buttons, borders and subtle surfaces.'
			},
			{
				title: 'Tailwind v4 theme',
				body: 'Export @theme variables such as --color-brand-500 that can be dropped into a stylesheet.'
			}
		],
		limitations: [
			'Generated shades are a perceptual starting point, not a guarantee of AAA contrast for every pair or brand requirement.',
			'Gamut mapping clips out-of-gamut OKLCH values to sRGB; wide-gamut P3 output is not generated.'
		],
		privacy: 'Colour processing happens in your browser; no colour values are uploaded.',
		faq: [
			{
				question: 'Why use OKLCH instead of simple HSL scaling?',
				answer:
					'OKLCH is designed around perceptual lightness and chroma, which usually produces more even-looking steps across a scale.'
			},
			{
				question: 'Is the output ready for Tailwind CSS v4?',
				answer:
					'Yes. The Tailwind v4 export uses @theme with --color-* variables; you can rename the prefix to suit your project.'
			}
		],
		relatedTools: ['gradient-generator', 'contrast-checker', 'color-converter'],
		relatedSnippets: ['tailwind-theme-variables'],
		relatedGuides: ['tailwind-v4-theming', 'reusable-design-system']
	}),
	tool({
		slug: 'meta-tag-generator',
		title: 'Meta Tag Generator',
		shortDescription:
			'Generate title, description, canonical, robots, Open Graph and Twitter metadata with live previews.',
		description:
			'Build complete head metadata for a page: title, description, canonical URL, author, robots directives, Open Graph and Twitter cards. See approximate search and social previews and copy escaped HTML.',
		category: 'SEO',
		tags: ['SEO', 'Metadata', 'Open Graph', 'HTML'],
		seoTitle: 'Meta Tag Generator — SEO, Open Graph & Twitter',
		seoDescription:
			'Generate escaped HTML meta tags for title, description, canonical, robots, Open Graph and Twitter cards with approximate search and social previews.',
		howItWorks: [
			'Form values are turned into standard meta and link elements with attribute values safely escaped.',
			'Search and social previews use approximate character and width estimates; they are visual guides rather than exact search-engine renders.'
		],
		instructions: [
			'Fill in the page title, description and URL, then optionally configure Open Graph and Twitter fields.',
			'Copy the generated HTML into your page head.'
		],
		examples: [
			{
				title: 'Article metadata',
				body: 'Use Open Graph type article with an absolute canonical URL and a 1200×630 social image.'
			},
			{
				title: 'Homepage metadata',
				body: 'A concise title, description, canonical URL, site name and locale are often enough.'
			}
		],
		limitations: [
			'Search result previews are estimates; Google may rewrite titles and descriptions based on page content.',
			'This tool generates tags only; it does not crawl a live URL or fetch existing metadata.'
		],
		privacy:
			'Generated metadata stays in your browser. Nothing is fetched or transmitted by this tool.',
		faq: [
			{
				question: 'Are previews exact?',
				answer:
					'No. Search engines and social networks crop and rewrite metadata differently; previews are approximate guidance.'
			},
			{
				question: 'Should I include an og:image dimensions?',
				answer:
					'Yes when you know the asset size. Dimensions help social crawlers reserve space and surface previews reliably.'
			}
		],
		relatedTools: ['og-preview', 'robots-generator', 'contrast-checker'],
		relatedGuides: ['react-router-seo']
	}),
	tool({
		slug: 'og-preview',
		title: 'Open Graph Preview',
		shortDescription:
			'Preview how a title, description and image look across social and messaging card layouts.',
		description:
			'Enter a title, description, domain and image URL to preview social cards in LinkedIn, Facebook, X and messaging-style layouts on desktop and mobile. Manual input is processed locally without fetching the URL.',
		category: 'SEO',
		tags: ['SEO', 'Open Graph', 'Social', 'Preview'],
		seoTitle: 'Open Graph Preview — Social Card Preview Tool',
		seoDescription:
			'Preview how a title, description and image appear in LinkedIn, Facebook, X and messaging-style social cards on desktop and mobile.',
		howItWorks: [
			'The image URL is loaded directly in the preview card and sized with a 1.91:1 recommendation check.',
			'Text truncation is approximated per platform using CSS line clamps and character guidance.'
		],
		instructions: [
			'Paste a title, description, domain and image URL, then switch between platform views and device sizes.',
			'Use the aspect ratio warning to check whether the image is close to 1200×630.'
		],
		examples: [
			{
				title: 'Blog article card',
				body: 'Check that the title fits in two or three lines and the image is at least 1200×630.'
			},
			{
				title: 'Project preview',
				body: 'Compare a wide screenshot against the messaging-style compact card.'
			}
		],
		limitations: [
			'This tool only previews manual inputs; it does not fetch or parse a live URL’s metadata.',
			'Platforms may crop images and truncate text differently from these approximations.'
		],
		privacy:
			'Preview inputs stay in your browser. The image is loaded from the URL you enter; no other request is made.',
		faq: [
			{
				question: 'Why is my image cropped?',
				answer:
					'Social networks crop images to different aspect ratios. Use a 1200×630 (1.91:1) image with important content away from the edges for best results.'
			},
			{
				question: 'Can it fetch metadata from a URL?',
				answer:
					'No. Fetching arbitrary URLs requires a secure server-side proxy with SSRF protections, so this tool stays in manual preview mode.'
			}
		],
		relatedTools: ['meta-tag-generator', 'aspect-ratio', 'image-resizer'],
		relatedGuides: ['react-router-seo']
	}),
	tool({
		slug: 'robots-generator',
		title: 'Robots.txt Generator',
		shortDescription:
			'Build valid robots.txt rules for multiple user-agent groups and sitemaps with safety warnings.',
		description:
			'Create a robots.txt file with multiple crawler groups, allow and disallow rules, and sitemap declarations. Validate syntax and catch accidental full-site blocking before copying or downloading the file.',
		category: 'SEO',
		tags: ['SEO', 'Robots', 'Crawlers', 'Files'],
		seoTitle: 'Robots.txt Generator — Safe Crawler Rules Builder',
		seoDescription:
			'Generate robots.txt for multiple user-agent groups with allow, disallow and sitemap rules, validation and full-site blocking warnings.',
		howItWorks: [
			'Each group is assembled into the standard User-agent, Allow, Disallow and Sitemap lines.',
			'The tool validates agent names, paths and sitemap URLs and warns when a wildcard agent is disallowed from the whole site.'
		],
		instructions: [
			'Add crawler groups and rules, then add the absolute sitemap URL if needed.',
			'Copy or download the generated robots.txt and review the warnings panel.'
		],
		examples: [
			{
				title: 'Standard public site',
				body: 'Allow all crawlers, disallow /api/ and declare the sitemap URL.'
			},
			{
				title: 'Staging protection',
				body: 'Disallow all user agents only for non-production staging hosts, never on the live site.'
			}
		],
		limitations: [
			'robots.txt only guides cooperative crawlers. It does not remove a page from search indexes; use noindex or authentication for that.',
			'Different crawlers support different directives; Crawl-delay is widely ignored and not included.'
		],
		privacy: 'Everything runs in your browser; generated files are never uploaded.',
		faq: [
			{
				question: 'Does Disallow remove a page from Google?',
				answer:
					'No. It stops crawling, not indexing. If a page is already indexed or linked elsewhere it may still appear without content; use noindex or remove access instead.'
			},
			{
				question: 'Where should robots.txt live?',
				answer: 'At the root of the hostname, for example https://www.example.com/robots.txt.'
			}
		],
		relatedTools: ['meta-tag-generator', 'og-preview'],
		relatedGuides: ['react-router-seo']
	}),
	tool({
		slug: 'cron-builder',
		title: 'Cron Expression Builder',
		shortDescription:
			'Build, explain and validate 5-field cron expressions with timezone-aware next runs.',
		description:
			'Create cron schedules visually or enter a raw 5-field expression. See a human-readable explanation and the next scheduled executions in UTC or a selected IANA timezone.',
		category: 'Utilities',
		tags: ['Cron', 'Scheduling', 'DevOps'],
		seoTitle: 'Cron Expression Builder & Next Run Calculator',
		seoDescription:
			'Build and validate 5-field cron expressions with a human-readable explanation, presets and next execution times in a chosen timezone.',
		howItWorks: [
			'Each field supports *, lists, ranges and steps, with ranges validated for standard 5-field cron.',
			'Next executions are calculated in the selected timezone and checked across daylight-saving offsets before display.'
		],
		instructions: [
			'Use the visual controls or edit the raw expression directly, then choose a timezone to preview upcoming runs.'
		],
		examples: [
			{ title: 'Weekday mornings', body: '0 9 * * 1-5 runs at 09:00 Monday through Friday.' },
			{
				title: 'Every five minutes',
				body: '*/5 * * * * runs at minutes 0, 5, 10 and so on every hour.'
			}
		],
		limitations: [
			'This tool uses standard 5-field cron (minute hour day-of-month month day-of-week) and does not support seconds, @reboot or vendor-specific extensions.',
			'If both day-of-month and day-of-week are restricted, standard cron matches when either condition is true.'
		],
		privacy: 'Expressions and timezone choices remain in your browser.',
		faq: [
			{
				question: 'What do the five fields mean?',
				answer:
					'Minute (0–59), hour (0–23), day of month (1–31), month (1–12) and day of week (0–7, where 0 and 7 are Sunday).'
			},
			{
				question: 'How are timezones handled?',
				answer:
					'Upcoming runs are calculated against the selected IANA timezone. Your scheduler must use the same timezone for the schedule to match.'
			}
		],
		relatedTools: ['timestamp-converter', 'json-formatter'],
		relatedSnippets: ['url-query-parameters']
	}),
	tool({
		slug: 'svg-optimizer',
		title: 'SVG Optimizer',
		shortDescription:
			'Clean and compress SVG markup locally with safe previews and before/after sizes.',
		description:
			'Paste or upload SVG markup to remove comments, metadata and unnecessary whitespace, with configurable options and a safe isolated preview. Compare original and optimized sizes before copying or downloading.',
		category: 'Design',
		tags: ['SVG', 'Images', 'Optimization', 'Design'],
		seoTitle: 'SVG Optimizer — Clean and Compress SVG Online',
		seoDescription:
			'Optimize SVG markup in your browser: remove metadata, comments and excess whitespace, compare sizes and preview safely before downloading.',
		howItWorks: [
			'The SVG is parsed with DOMParser, stripped of comments and optional metadata, and serialized back to XML.',
			'Dangerous elements and event attributes are removed, and previews render through an image source rather than injecting SVG into the page.'
		],
		instructions: [
			'Paste SVG markup or upload an .svg file, toggle the optimization options and inspect the preview.',
			'Copy or download the optimized SVG after checking the result visually.'
		],
		examples: [
			{
				title: 'Icon cleanup',
				body: 'Remove editor metadata, comments and redundant whitespace from an exported SVG icon.'
			},
			{
				title: 'ViewBox preservation',
				body: 'Keep the viewBox so the icon scales correctly inside buttons and layout containers.'
			}
		],
		limitations: [
			'Optimization is conservative and does not rewrite path data or convert embedded bitmaps.',
			'Some complex SVGs with scripts or filters may lose features; the tool removes scripts and unsafe attributes deliberately.'
		],
		privacy: 'SVG files are parsed in your browser only; they are never uploaded or stored.',
		faq: [
			{
				question: 'Is my SVG uploaded?',
				answer: 'No. Uploaded SVG files are read as text in the browser and processed locally.'
			},
			{
				question: 'Why was my preview blocked or stripped?',
				answer:
					'Scripts, event handlers and foreign objects are removed for safety. If an SVG relies on scripting, it is not suitable for direct embedding.'
			}
		],
		relatedTools: ['image-compressor', 'image-converter', 'image-resizer'],
		relatedSnippets: ['react-intersection-observer-hook']
	}),
	tool({
		slug: 'clamp-calculator',
		title: 'CSS Clamp Calculator',
		shortDescription:
			'Generate fluid clamp() expressions with live viewport and typography previews.',
		description:
			'Calculate fluid CSS clamp() values from minimum and maximum viewport widths and values. Supports pixels and rem, live viewport previews and copyable CSS for typography or spacing.',
		category: 'CSS',
		tags: ['CSS', 'Typography', 'Responsive', 'Clamp'],
		seoTitle: 'CSS Clamp Calculator — Fluid Typography & Spacing',
		seoDescription:
			'Generate fluid CSS clamp() expressions from minimum and maximum viewport widths and values, with pixel/rem support and a live responsive preview.',
		howItWorks: [
			'The preferred value is interpolated linearly between the min and max viewport sizes, then clamped to your minimum and maximum values.',
			'Rem inputs are converted using the chosen root font-size so the generated expression scales with user font settings.'
		],
		instructions: [
			'Enter viewport and value bounds, choose px or rem, then drag the viewport slider to preview the result.'
		],
		examples: [
			{
				title: 'Fluid heading',
				body: 'Between 320px and 1280px, scale a heading from 2rem to 4rem.'
			},
			{
				title: 'Section spacing',
				body: 'Scale vertical spacing from 48px to 96px without media queries.'
			}
		],
		limitations: [
			'Linear interpolation is simple and predictable; if you need non-linear scales, combine clamp() with additional breakpoints.',
			'Do not set a minimum font size that becomes too small on narrow screens.'
		],
		privacy: 'Calculation happens entirely in your browser.',
		faq: [
			{
				question: 'Should I use rem or px in clamp()?',
				answer:
					'Use rem for values that should respect user font-size preferences; px is convenient for pure spacing when the root size is stable.'
			},
			{
				question: 'Why is my clamp() larger than expected?',
				answer:
					'Check whether the viewport bounds and values are ordered correctly and whether the minimum viewport is narrower than the maximum.'
			}
		],
		relatedTools: ['css-unit-converter', 'easing-generator', 'grid-generator'],
		relatedSnippets: ['css-fluid-typography'],
		relatedGuides: ['fluid-typography-css']
	}),
	tool({
		slug: 'json-to-typescript',
		title: 'JSON to TypeScript',
		shortDescription:
			'Convert JSON sample data into TypeScript interfaces or type aliases with nested types.',
		description:
			'Turn JSON into clean TypeScript interfaces or type aliases. Handles nested objects, arrays, null and optional properties, with configurable root naming and exports. Results are a useful starting point based on sample data only.',
		category: 'TypeScript',
		tags: ['TypeScript', 'JSON', 'Types', 'Codegen'],
		seoTitle: 'JSON to TypeScript — Interface Generator',
		seoDescription:
			'Generate TypeScript interfaces or type aliases from JSON with nested objects, arrays, null handling, optional properties and copy/download output.',
		howItWorks: [
			'JSON is parsed, converted into an intermediate shape tree and merged across array items.',
			'Object shapes become named interfaces or type aliases; primitive unions and null values are preserved according to your options.'
		],
		instructions: [
			'Paste JSON, set the root type name and choose interface or type alias output.',
			'Copy or download the generated TypeScript and review inferred types before using them in production.'
		],
		examples: [
			{
				title: 'API response type',
				body: 'Paste a sample user object to generate a User interface with nested Address type.'
			},
			{
				title: 'Array payload',
				body: 'Paste a list of records to get a typed root alias or interface for the row shape.'
			}
		],
		limitations: [
			'Type inference only knows what appears in the sample. Optional fields, unions and nullability may change with other payloads.',
			'This tool does not validate runtime data; pair generated types with a runtime validator when needed.'
		],
		privacy: 'JSON is processed locally in your browser and never uploaded.',
		faq: [
			{
				question: 'Can I trust the generated types?',
				answer:
					'Treat them as a draft derived from one sample. Review unions, optional properties and runtime validation before relying on them.'
			},
			{
				question: 'Why is a field optional?',
				answer:
					'If a property is missing from some items in an array sample, it is marked optional so the type reflects the sample accurately.'
			}
		],
		relatedTools: ['json-formatter', 'query-parser', 'uuid-generator'],
		relatedGuides: ['typescript-project-architecture']
	}),
	tool({
		slug: 'timestamp-converter',
		title: 'Unix Timestamp Converter',
		shortDescription: 'Convert Unix timestamps and dates across UTC, local and custom timezones.',
		description:
			'Convert Unix timestamps in seconds or milliseconds to readable dates, or turn dates into timestamps. Shows UTC, local time, a selected IANA timezone, ISO 8601 and relative time.',
		category: 'Utilities',
		tags: ['Time', 'Unix', 'Dates', 'Timezone'],
		seoTitle: 'Unix Timestamp Converter — Seconds, Milliseconds & Dates',
		seoDescription:
			'Convert Unix timestamps and dates with seconds or milliseconds, UTC, local and custom IANA timezones, ISO 8601 and relative time output.',
		howItWorks: [
			'Unix timestamps are interpreted in seconds or milliseconds according to your selected unit and formatted with Intl.DateTimeFormat.',
			'Dates entered in the form are converted to the corresponding Unix epoch value.'
		],
		instructions: [
			'Choose seconds or milliseconds, paste a timestamp to convert it, or pick a date to get its timestamp.',
			'Select a custom timezone for an additional formatted output.'
		],
		examples: [
			{
				title: 'Debug an API timestamp',
				body: 'Paste 1798761600 to inspect UTC, local time and ISO output together.'
			},
			{
				title: 'Find a timestamp',
				body: 'Choose a date and time in the date field to see seconds and milliseconds.'
			}
		],
		limitations: [
			'Dates outside the browser Date range or with JavaScript-invalid values are rejected with an error.',
			'Relative time is a human-friendly approximation and depends on your device clock.'
		],
		privacy: 'Timestamps and dates stay in your browser; no timezone lookup requests are made.',
		faq: [
			{
				question: 'Are timestamps always UTC?',
				answer:
					'A Unix timestamp is a count from 1970-01-01T00:00:00Z, so it is timezone-independent; formatting is what changes with timezone.'
			},
			{
				question: 'How do I tell seconds from milliseconds?',
				answer:
					'Current Unix timestamps are around 10 digits in seconds and 13 digits in milliseconds. Use the unit selector if unsure.'
			}
		],
		relatedTools: ['cron-builder', 'jwt-decoder'],
		relatedSnippets: ['relative-date-formatting']
	}),
	tool({
		slug: 'contrast-checker',
		title: 'Color Contrast Checker',
		shortDescription: 'Check WCAG text contrast ratios and get accessible foreground suggestions.',
		description:
			'Compare foreground and background colours to check WCAG AA and AAA contrast thresholds for normal and large text. Get suggested accessible alternatives and copyable ratios.',
		category: 'Design',
		tags: ['Accessibility', 'WCAG', 'Color', 'Contrast'],
		featured: true,
		seoTitle: 'Color Contrast Checker — WCAG AA & AAA',
		seoDescription:
			'Check text and background colour contrast against WCAG AA and AAA thresholds with live preview and accessible colour guidance.',
		howItWorks: [
			'Relative luminance is calculated from linearised sRGB channels and combined into the WCAG contrast ratio (1:1 to 21:1).',
			'Thresholds are evaluated for normal text (4.5:1 / 7:1) and large text (3:1 / 4.5:1).'
		],
		instructions: [
			'Pick or enter a background and foreground colour, then review the ratio and pass/fail badges.',
			'Use the swap button to reverse colours and test light text on a dark surface.'
		],
		examples: [
			{
				title: 'Body text check',
				body: 'Compare #525252 on #ffffff to confirm it passes AA for normal text.'
			},
			{
				title: 'Button text',
				body: 'Check white text on a brand color before using it for a primary button.'
			}
		],
		limitations: [
			'Contrast calculations assume opaque backgrounds; semi-transparent colours and images need manual verification in context.',
			'WCAG AA/AAA labels are guidance only; ensure focus states and non-text contrast also meet WCAG requirements.'
		],
		privacy: 'Colour calculations happen locally in your browser.',
		faq: [
			{
				question: 'What ratio do I need?',
				answer:
					'WCAG AA requires 4.5:1 for normal text and 3:1 for large text (18pt regular or 14pt bold and above). AAA raises these to 7:1 and 4.5:1.'
			},
			{
				question: 'What counts as large text?',
				answer: 'Large text is typically 18pt (24px) regular or 14pt (18.66px) bold and larger.'
			}
		],
		relatedTools: ['color-converter', 'tailwind-colors', 'gradient-generator'],
		relatedSnippets: ['tailwind-theme-variables'],
		relatedGuides: ['reusable-design-system', 'accessible-react-components']
	}),
	tool({
		slug: 'css-unit-converter',
		title: 'CSS Unit Converter',
		shortDescription:
			'Convert pixels, rem, em, percentages and viewport units with context-aware formulas.',
		description:
			'Convert between px, rem, em and percentages using a configurable root or parent font size. Useful for accessible type scales and spacing decisions.',
		category: 'CSS',
		tags: ['CSS', 'Units', 'Pixels', 'rem'],
		seoTitle: 'CSS Unit Converter — px, rem, em, %',
		seoDescription:
			'Convert CSS px, rem, em and percentages with configurable root or parent font sizes and copyable results.',
		howItWorks: [
			'Pixel values are divided by the selected base font size for rem/em; percentages use the parent context you provide.',
			'Changing the base font size recalculates every output immediately.'
		],
		instructions: [
			'Enter a value, choose input and output units, and adjust root/parent size as needed.'
		],
		examples: [
			{ title: 'Convert 24px to rem', body: 'With a 16px root size, 24px equals 1.5rem.' },
			{
				title: 'Scale spacing',
				body: 'Convert a 20px gap to rem so spacing respects browser text zoom.'
			}
		],
		limitations: [
			'Viewport-unit conversion is not included because it depends on the actual viewport; use clamp() or CSS calc() for fluid values.',
			'Percentages are relative to the parent context, which CSS cannot infer automatically.'
		],
		privacy: 'All conversions happen locally in your browser.',
		faq: [
			{
				question: 'What base font size should I use?',
				answer:
					'Browsers default to 16px, so start with 16 unless your design explicitly changes the root font size.'
			},
			{
				question: 'Is rem always better than px?',
				answer:
					'rem respects user font-size preferences and is generally preferable for typography and scalable spacing.'
			}
		],
		relatedTools: ['clamp-calculator', 'aspect-ratio'],
		relatedSnippets: ['css-fluid-typography'],
		relatedGuides: ['fluid-typography-css']
	}),
	tool({
		slug: 'easing-generator',
		title: 'CSS Easing Playground',
		shortDescription: 'Design cubic-bezier easing curves visually, preview motion and copy CSS.',
		description:
			'Craft CSS cubic-bezier() easing functions with interactive control points, presets and a live motion preview. Compare the curve, timing and generated CSS for UI transitions and animations.',
		category: 'CSS',
		tags: ['CSS', 'Animation', 'Easing', 'Motion'],
		featured: true,
		seoTitle: 'CSS Easing Generator — Cubic Bezier Playground',
		seoDescription:
			'Create cubic-bezier CSS easing curves with draggable control points, presets, live animation preview and copyable CSS.',
		howItWorks: [
			'A cubic Bézier is defined by two control points between (0,0) and (1,1); the x values control timing and y values control progress.',
			'The preview animates a dot using the same cubic-bezier() function you copy, so the curve and motion stay in sync.'
		],
		instructions: [
			'Drag the two control points or edit x1, y1, x2, y2 values, then play the preview to compare timing.',
			'Use presets for common motion patterns and copy the CSS transition declaration.'
		],
		examples: [
			{
				title: 'Out-expo ease',
				body: 'cubic-bezier(0.16, 1, 0.3, 1) starts fast and settles gently.'
			},
			{
				title: 'Spring-like overshoot',
				body: 'cubic-bezier(0.34, 1.45, 0.64, 1) overshoots slightly for playful micro-interactions.'
			}
		],
		limitations: [
			'CSS cubic-bezier y values can exceed 0–1 for overshoot, but x values must remain between 0 and 1.',
			'This tool previews cubic-bezier timing only and does not replace full animation choreography testing.'
		],
		privacy: 'Easing calculations and previews run locally in your browser.',
		faq: [
			{
				question: 'What do the four numbers mean?',
				answer:
					'They are x1, y1, x2, y2 for the two control points of a cubic Bézier curve from (0,0) to (1,1). x values control timing; y values control progress.'
			},
			{
				question: 'Why does my ease look different in CSS?',
				answer:
					'Check that you use the same duration, property and starting values; easing only describes the timing curve, not distance.'
			}
		],
		relatedTools: ['gradient-generator', 'clamp-calculator', 'box-shadow-generator'],
		relatedSnippets: ['accessible-reduced-motion'],
		relatedGuides: ['accessible-react-components']
	}),
	tool({
		slug: 'box-shadow-generator',
		title: 'CSS Box Shadow Generator',
		shortDescription: 'Visually compose single and layered CSS box shadows with copyable code.',
		description:
			'Stack multiple CSS box shadows with offset, blur, spread, color and inset controls. Preview on a light or dark surface and copy the complete box-shadow declaration.',
		category: 'CSS',
		tags: ['CSS', 'Shadows', 'Design', 'UI'],
		seoTitle: 'CSS Box Shadow Generator — Layered Shadows',
		seoDescription:
			'Create single or layered CSS box-shadow values with offset, blur, spread, colour and inset controls and copyable CSS output.',
		howItWorks: [
			'Each shadow layer is compiled into the CSS box-shadow syntax in order, including optional inset keywords.',
			'The preview applies the exact generated declaration to a sample surface.'
		],
		instructions: ['Adjust the layer controls, add or remove layers, then copy the generated CSS.'],
		examples: [
			{
				title: 'Subtle card lift',
				body: 'Combine a crisp 1px border shadow with a soft 24px ambient shadow.'
			},
			{
				title: 'Inset field ring',
				body: 'Use an inset layer to create a focused input highlight without extra borders.'
			}
		],
		limitations: [
			'Very large blur radii can be expensive to render on low-end mobile devices.',
			'Box shadows follow the border box shape and do not support arbitrary SVG paths.'
		],
		privacy: 'All shadow data stays in your browser.',
		faq: [
			{
				question: 'Can I paste the output into Tailwind?',
				answer:
					'Yes, use an arbitrary value class or define it as a custom property; the copied value is plain CSS box-shadow syntax.'
			},
			{
				question: 'What does spread do?',
				answer:
					'Spread expands or contracts the shadow shape before blurring; negative values shrink it.'
			}
		],
		relatedTools: ['easing-generator', 'gradient-generator'],
		relatedSnippets: ['tailwind-theme-variables'],
		relatedGuides: ['reusable-design-system']
	}),
	tool({
		slug: 'grid-generator',
		title: 'CSS Grid Generator',
		shortDescription: 'Create CSS Grid layouts visually with columns, rows, gaps and code output.',
		description:
			'Build CSS Grid templates with adjustable columns, rows, gaps and track sizing. Preview the layout and copy clean `grid-template` CSS.',
		category: 'CSS',
		tags: ['CSS', 'Grid', 'Layout', 'Responsive'],
		seoTitle: 'CSS Grid Generator — Columns, Rows & Gaps',
		seoDescription:
			'Generate CSS Grid layout code with configurable columns, rows, track sizing and gaps and a live responsive preview.',
		howItWorks: [
			'Columns and rows are compiled into grid-template-columns/rows using your selected track units.',
			'The preview uses a CSS grid with the same values and optional gap.'
		],
		instructions: [
			'Set the number of columns and rows, choose track units and gap size, then copy the generated CSS.'
		],
		examples: [
			{
				title: 'Three-column card grid',
				body: 'grid-template-columns: repeat(3, minmax(0, 1fr)); with a 24px gap.'
			},
			{
				title: 'Sidebar layout',
				body: 'Use minmax(220px, 280px) for a sidebar and 1fr for content.'
			}
		],
		limitations: [
			'This generator outputs the grid container rules only; responsive breakpoints and item placement may need additional CSS.',
			'Complex masonry layouts are not supported by CSS Grid in all browsers.'
		],
		privacy: 'Layout configuration runs entirely in your browser.',
		faq: [
			{
				question: 'Why use minmax(0, 1fr)?',
				answer:
					'It prevents grid items with long content from forcing a column wider than its share.'
			},
			{
				question: 'Can I use auto-fit?',
				answer:
					'Yes; choose a track mode such as repeat(auto-fit, minmax(220px, 1fr)) when you want responsive wrapping without media queries.'
			}
		],
		relatedTools: ['box-shadow-generator', 'clamp-calculator', 'css-unit-converter'],
		relatedSnippets: ['css-responsive-grids'],
		relatedGuides: ['fluid-typography-css']
	}),
	tool({
		slug: 'aspect-ratio',
		title: 'Aspect Ratio Calculator',
		shortDescription:
			'Calculate dimensions and CSS aspect-ratio values from a known width or height.',
		description:
			'Find the missing width or height for a chosen aspect ratio, calculate simplified ratios from dimensions, and generate the CSS aspect-ratio property.',
		category: 'Utilities',
		tags: ['Images', 'CSS', 'Calculator', 'Layout'],
		seoTitle: 'Aspect Ratio Calculator — Dimensions & CSS',
		seoDescription:
			'Calculate width or height from an aspect ratio, simplify dimensions to a ratio and copy the CSS aspect-ratio value.',
		howItWorks: [
			'Enter a width and height or pick a preset ratio; the remaining dimension is solved with simple cross-multiplication.',
			'For CSS, the ratio is reduced by the greatest common divisor and output as a valid aspect-ratio value.'
		],
		instructions: [
			'Choose a preset or enter width and height, then edit either dimension to calculate the other.'
		],
		examples: [
			{
				title: 'Social image size',
				body: 'At 1200×630, the ratio simplifies to 40 / 21 (about 1.91:1).'
			},
			{ title: 'YouTube thumbnail', body: '16:9 at 1280 wide gives a height of 720px.' }
		],
		limitations: [
			'The calculator uses exact arithmetic; image files may have slightly different dimensions after export.',
			'CSS aspect-ratio works best when the element also has a width or height set by layout.'
		],
		privacy: 'Calculations run locally in the browser.',
		faq: [
			{
				question: 'What is a good Open Graph ratio?',
				answer: '1.91:1, commonly 1200×630, is a widely recommended social preview size.'
			},
			{
				question: 'How is the ratio simplified?',
				answer:
					'Both numbers are divided by their greatest common divisor, so 1920×1080 simplifies to 16 / 9.'
			}
		],
		relatedTools: ['image-resizer', 'clamp-calculator', 'og-preview'],
		relatedSnippets: ['css-responsive-grids']
	}),
	tool({
		slug: 'color-converter',
		title: 'Color Format Converter',
		shortDescription: 'Convert colors between HEX, RGB, HSL and OKLCH with live preview.',
		description:
			'Convert any colour between HEX, RGB, HSL and OKLCH formats. Pick a colour or paste a value, preview it and copy any output with one click.',
		category: 'Design',
		tags: ['Color', 'CSS', 'HEX', 'OKLCH'],
		seoTitle: 'Color Converter — HEX, RGB, HSL & OKLCH',
		seoDescription:
			'Convert colors between HEX, RGB, HSL and OKLCH with a live preview and copyable CSS values.',
		howItWorks: [
			'Input is parsed into sRGB and converted mathematically to HSL and OKLCH; each format can also be copied.',
			'OKLCH conversion uses linear-light sRGB and the OKLab transform for perceptual lightness and chroma.'
		],
		instructions: [
			'Pick a colour or type HEX, RGB or HSL in the input, then copy any converted value.'
		],
		examples: [
			{
				title: 'Convert brand purple',
				body: '#875cff becomes rgb(135, 92, 255), hsl(256 100% 68%) and an OKLCH value.'
			},
			{
				title: 'Design token check',
				body: 'Compare the same colour in HSL and OKLCH to reason about lightness for a scale.'
			}
		],
		limitations: [
			'Alpha transparency is not part of the hex/rgb/hsl/oklch outputs in this simplified converter.',
			'Out-of-gamut colors are clipped to sRGB for display and hex output.'
		],
		privacy: 'Conversions run locally in your browser.',
		faq: [
			{
				question: 'Why use OKLCH?',
				answer:
					'OKLCH separates perceived lightness from chroma and hue, making it easier to build consistent colour scales.'
			},
			{
				question: 'Does it support named CSS colors?',
				answer: 'Paste a hex, rgb() or hsl() value; named colors can be converted to hex first.'
			}
		],
		relatedTools: ['tailwind-colors', 'contrast-checker', 'gradient-generator'],
		relatedSnippets: ['tailwind-theme-variables']
	}),
	tool({
		slug: 'base64',
		title: 'Base64 Encoder and Decoder',
		shortDescription: 'Encode and decode UTF‑8 text to Base64 locally, including URL-safe mode.',
		description:
			'Encode plain text to Base64 or decode Base64 back to text. Handles Unicode via UTF‑8 and supports optional URL-safe Base64 output without padding.',
		category: 'Utilities',
		tags: ['Base64', 'Encoding', 'Text', 'Developer'],
		seoTitle: 'Base64 Encoder and Decoder — UTF-8 Online',
		seoDescription:
			'Encode UTF-8 text to Base64 or decode Base64 to text in your browser, with URL-safe mode and clear error handling.',
		howItWorks: [
			'Text is converted to UTF-8 bytes with TextEncoder and encoded using the browser’s btoa-compatible Base64 implementation.',
			'Decoding reverses the process with TextDecoder; malformed input returns a clear error.'
		],
		instructions: [
			'Type text or paste Base64, choose a mode and convert. Use swap to reverse input and output.'
		],
		examples: [
			{
				title: 'Encode Unicode text',
				body: 'Base64 encoding “Hello, world” produces SGVsbG8sIHdvcmxk.'
			},
			{
				title: 'URL-safe token segments',
				body: 'URL-safe mode replaces +/ with -_ and removes padding for use in URL segments.'
			}
		],
		limitations: [
			'This tool handles text, not arbitrary binary file uploads, and base64 output size is about 33% larger than input bytes.',
			'Base64 is encoding, not encryption. Do not use it to protect secrets.'
		],
		privacy: 'Encoding and decoding happen in your browser; input is not uploaded.',
		faq: [
			{
				question: 'Does Base64 encrypt my data?',
				answer:
					'No. Base64 is a reversible encoding; anyone can decode it. Use TLS and encryption for confidentiality.'
			},
			{
				question: 'Why does my Base64 decode fail?',
				answer:
					'Check for missing padding, whitespace or characters outside the Base64 alphabet; URL-safe mode uses -_ instead of +/.'
			}
		],
		relatedTools: ['url-encoder', 'jwt-decoder', 'json-formatter'],
		relatedSnippets: ['url-query-parameters']
	}),
	tool({
		slug: 'url-encoder',
		title: 'URL Encoder and Decoder',
		shortDescription:
			'Encode and decode URL components and full URLs with clear component-mode options.',
		description:
			'Encode text as a URL component or decode an encoded URL string. Supports full URI and component modes with immediate validation errors.',
		category: 'Utilities',
		tags: ['URL', 'Encoding', 'Query', 'Web'],
		seoTitle: 'URL Encoder & Decoder — encodeURIComponent Online',
		seoDescription:
			'Encode and decode URL components or full URLs in your browser, with clear handling of spaces, Unicode and malformed input.',
		howItWorks: [
			'Component mode uses encodeURIComponent-style escaping for values inside query strings and path segments.',
			'Full URL mode preserves reserved URL delimiters such as : / ? & = when encoding.'
		],
		instructions: ['Choose component or full URL mode, paste a value and encode or decode.'],
		examples: [
			{
				title: 'Query value',
				body: '“hello world & more” encodes to hello%20world%20%26%20more in component mode.'
			},
			{
				title: 'Decode a URL',
				body: 'Paste an encoded redirect URL to inspect the original destination.'
			}
		],
		limitations: [
			'Malformed percent-encoding produces a decode error instead of guesswork.',
			'Encoding does not validate whether a URL is safe to navigate to; always validate external URLs before redirecting.'
		],
		privacy: 'URL encoding and decoding happen locally in your browser.',
		faq: [
			{
				question: 'Component vs full URL encoding?',
				answer:
					'Use component encoding for individual query values or path segments; use full URL encoding when you need to preserve URL delimiters.'
			},
			{
				question: 'Should spaces be %20 or +?',
				answer:
					'In URL paths use %20. In application/x-www-form-urlencoded form data, spaces are sometimes represented by +. This tool uses standard URI percent-encoding.'
			}
		],
		relatedTools: ['base64', 'query-parser', 'json-formatter'],
		relatedSnippets: ['url-query-parameters']
	}),
	tool({
		slug: 'uuid-generator',
		title: 'UUID Generator',
		shortDescription: 'Generate random RFC 9562 UUID v4 values in bulk locally using Web Crypto.',
		description:
			'Generate one or many cryptographically random UUID version 4 values using the Web Crypto API. Copy individual values or the full list.',
		category: 'Utilities',
		tags: ['UUID', 'Identifiers', 'Crypto', 'Developer'],
		seoTitle: 'UUID Generator — Random UUID v4 Online',
		seoDescription:
			'Generate one or many cryptographically random UUID v4 values in your browser with bulk copy and download support.',
		howItWorks: [
			'UUIDs are generated with crypto.randomUUID() when available, falling back to crypto.getRandomValues() with RFC 4122 version and variant bits set.',
			'Generation runs locally and never contacts a server.'
		],
		instructions: [
			'Choose how many UUIDs you need and generate. Copy individual rows or the whole list.'
		],
		examples: [
			{
				title: 'Database identifiers',
				body: 'Generate five UUIDs to use as client-side correlation IDs before inserting records.'
			},
			{ title: 'Test fixtures', body: 'Generate a batch of 20 IDs for seeding test data.' }
		],
		limitations: [
			'UUID v4 values are random and not sortable; use UUID v7 or ULIDs if your system needs time-ordered identifiers.',
			'Random UUIDs are unique with overwhelming probability but should still be enforced by a unique constraint in storage.'
		],
		privacy: 'UUIDs are generated locally; no identifiers are sent to a server.',
		faq: [
			{
				question: 'Are these UUIDs cryptographically random?',
				answer: 'Yes, they use the browser Web Crypto API and follow UUID v4 formatting.'
			},
			{
				question: 'Can I use these as API keys?',
				answer:
					'No. UUIDs are identifiers, not secrets. Generate high-entropy random tokens for credentials.'
			}
		],
		relatedTools: ['json-formatter', 'query-parser'],
		relatedSnippets: ['url-query-parameters']
	}),
	tool({
		slug: 'query-parser',
		title: 'Query Parameter Parser',
		shortDescription:
			'Parse, decode and inspect URL query strings into a readable key-value table.',
		description:
			'Paste a URL or query string to parse parameters, inspect repeated keys, decoded values, counts and a clean JSON representation. Useful for debugging redirects, UTMs and API requests.',
		category: 'Data',
		tags: ['URL', 'Query', 'JSON', 'Debugging'],
		seoTitle: 'Query Parameter Parser — URL Query String Inspector',
		seoDescription:
			'Parse URL query strings into readable key-value tables and JSON, including repeated keys and percent-decoding.',
		howItWorks: [
			'The query string is parsed with URLSearchParams, which handles percent-decoding and repeated keys.',
			'Repeated keys are grouped in the table and represented as arrays in the JSON output.'
		],
		instructions: ['Paste a full URL or just the query string; results update immediately.'],
		examples: [
			{
				title: 'Inspect UTM parameters',
				body: 'Paste a campaign URL to verify utm_source, utm_medium and utm_campaign values.'
			},
			{
				title: 'Debug API query',
				body: 'Check whether a filter value was encoded correctly before sending the request.'
			}
		],
		limitations: [
			'Fragments (#hash) are shown separately and are not part of URLSearchParams.',
			'This parser does not validate parameter semantics or normalize duplicate keys beyond grouping them.'
		],
		privacy:
			'URLs may contain sensitive tokens; parsing runs locally and nothing is transmitted or persisted.',
		faq: [
			{
				question: 'How are repeated keys handled?',
				answer: 'They are grouped under one key and represented as an array in JSON output.'
			},
			{
				question: 'Can I paste just ?a=1&b=2?',
				answer: 'Yes. Both a full URL and a query string are accepted.'
			}
		],
		relatedTools: ['url-encoder', 'json-formatter', 'json-to-typescript'],
		relatedSnippets: ['url-query-parameters']
	}),
	tool({
		slug: 'markdown-preview',
		title: 'Markdown Preview',
		shortDescription: 'Write or paste Markdown and preview a safe rendered output locally.',
		description:
			'Write Markdown and preview a clean rendered version with headings, lists, links, inline formatting, blockquotes and code blocks. Raw HTML is escaped for safety.',
		category: 'Utilities',
		tags: ['Markdown', 'Preview', 'Writing', 'Docs'],
		seoTitle: 'Markdown Preview — Safe Online Markdown Editor',
		seoDescription:
			'Write Markdown and preview headings, lists, links, code blocks and blockquotes locally with raw HTML safely escaped.',
		howItWorks: [
			'Markdown is parsed by a small local renderer that escapes all raw HTML before applying formatting.',
			'Links are restricted to safe schemes and code blocks receive scrollable, keyboard-focusable markup.'
		],
		instructions: ['Type Markdown in the editor and inspect the rendered preview beside it.'],
		examples: [
			{
				title: 'README draft',
				body: 'Write headings, bullet lists and fenced code blocks to check structure quickly.'
			},
			{
				title: 'Note formatting',
				body: 'Preview blockquotes and inline code before pasting into documentation.'
			}
		],
		limitations: [
			'This is a practical Markdown subset, not a full CommonMark implementation; tables, footnotes and HTML pass-through are intentionally not supported.',
			'Raw HTML is escaped rather than rendered for safety.'
		],
		privacy: 'Markdown stays in your browser; nothing is uploaded.',
		faq: [
			{
				question: 'Can I paste HTML?',
				answer:
					'HTML is escaped and shown as text rather than executed, which prevents script injection.'
			},
			{
				question: 'Does it support GitHub-flavoured tables?',
				answer:
					'Not in this lightweight renderer. Use code blocks or view tables in your full Markdown toolchain.'
			}
		],
		relatedTools: ['diff-checker', 'word-counter', 'json-formatter'],
		relatedSnippets: ['typescript-utility-types']
	}),
	tool({
		slug: 'diff-checker',
		title: 'Text Difference Checker',
		shortDescription: 'Compare two blocks of text with a clear line-by-line diff.',
		description:
			'Compare original and changed text line by line. Additions and removals are highlighted with counts so you can review edits quickly.',
		category: 'Utilities',
		tags: ['Diff', 'Text', 'Compare', 'Developer'],
		seoTitle: 'Text Diff Checker — Compare Two Texts Line by Line',
		seoDescription:
			'Compare two text blocks with a line-by-line difference view, added and removed counts and a clean readable diff.',
		howItWorks: [
			'Lines are compared using a longest-common-subsequence matrix for clear additions and removals.',
			'For very large inputs the tool falls back to a linear comparison to stay responsive.'
		],
		instructions: [
			'Paste the original text in the left editor and the changed text in the right editor.'
		],
		examples: [
			{
				title: 'Config review',
				body: 'Compare two .env-style snippets before deploying a configuration change.'
			},
			{ title: 'Copy edit', body: 'Spot changed paragraphs in documentation before publishing.' }
		],
		limitations: [
			'The diff is line-based; changes inside a changed line are shown as one removal and one addition.',
			'Very large text inputs are capped by the browser textarea limits.'
		],
		privacy: 'Text comparison happens locally in your browser; nothing is uploaded.',
		faq: [
			{
				question: 'Does it compare words or lines?',
				answer: 'It compares lines. Inline word-level highlighting is not included.'
			},
			{
				question: 'Why are unchanged lines shown?',
				answer: 'Unchanged context lines help you understand where additions and removals occur.'
			}
		],
		relatedTools: ['markdown-preview', 'word-counter', 'case-converter'],
		relatedSnippets: ['typescript-utility-types']
	}),
	tool({
		slug: 'case-converter',
		title: 'Text Case Converter',
		shortDescription:
			'Convert text between camelCase, PascalCase, snake_case, kebab-case and more.',
		description:
			'Transform text into common programming and writing cases: lowercase, UPPERCASE, Title Case, sentence case, camelCase, PascalCase, snake_case, kebab-case and CONSTANT_CASE.',
		category: 'Utilities',
		tags: ['Text', 'Case', 'Naming', 'Developer'],
		seoTitle: 'Text Case Converter — camelCase, snake_case & More',
		seoDescription:
			'Convert text between camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE, Title Case and sentence case with copy support.',
		howItWorks: [
			'Input is split into words on whitespace, punctuation and camelCase boundaries, then reassembled in the selected case.',
			'Each conversion is available with a copy button.'
		],
		instructions: ['Paste text, choose a target case style and copy the result.'],
		examples: [
			{
				title: 'Variable naming',
				body: '“user profile name” becomes userProfileName in camelCase and user_profile_name in snake_case.'
			},
			{
				title: 'CSS class naming',
				body: '“Card Header Title” becomes card-header-title in kebab-case.'
			}
		],
		limitations: [
			'Acronyms and irregular compound words may need manual adjustment after conversion.',
			'Unicode case mapping depends on browser locale behavior.'
		],
		privacy: 'Text conversion runs locally in your browser.',
		faq: [
			{
				question: 'Does it preserve symbols?',
				answer:
					'Punctuation and symbols act as word separators in identifier cases; plain lower/upper/title modes preserve most punctuation.'
			},
			{
				question: 'Which case should I use for constants?',
				answer:
					'CONSTANT_CASE (also called SCREAMING_SNAKE_CASE) is conventional for module-level constants in many codebases.'
			}
		],
		relatedTools: ['word-counter', 'diff-checker', 'markdown-preview'],
		relatedSnippets: ['typescript-utility-types']
	}),
	tool({
		slug: 'word-counter',
		title: 'Word and Character Counter',
		shortDescription: 'Count words, characters, sentences, paragraphs and estimated reading time.',
		description:
			'Count words, characters with and without spaces, sentences, paragraphs and lines in any text. Shows a compact readability summary and estimated reading time.',
		category: 'Utilities',
		tags: ['Text', 'Writing', 'Counter', 'SEO'],
		seoTitle: 'Word and Character Counter — Free Online Tool',
		seoDescription:
			'Count words, characters, sentences, paragraphs and lines in your text with reading time and clean copy statistics.',
		howItWorks: [
			'Whitespace-separated tokens form the word count; characters are counted directly with and without whitespace.',
			'Reading time uses a 200 words-per-minute average, shown as an estimate rather than a precise prediction.'
		],
		instructions: ['Type or paste text to see counts update immediately.'],
		examples: [
			{
				title: 'Meta description length',
				body: 'Check character count while writing a search description.'
			},
			{
				title: 'Article length',
				body: 'Check word count and reading time before publishing a guide.'
			}
		],
		limitations: [
			'Word counting is whitespace-based and may differ from word processors for languages without spaces or with complex punctuation.',
			'Reading time is a rough estimate at 200 words per minute.'
		],
		privacy: 'All text stays in your browser and is never uploaded.',
		faq: [
			{
				question: 'How are words counted?',
				answer: 'Words are counted as non-empty whitespace-separated sequences.'
			},
			{
				question: 'Does it count HTML tags?',
				answer: 'Paste plain text or rendered copy; HTML tags would be counted as text.'
			}
		],
		relatedTools: ['case-converter', 'diff-checker', 'meta-tag-generator'],
		relatedSnippets: ['fluid-typography-css']
	}),
	tool({
		slug: 'image-compressor',
		title: 'Image Compressor',
		shortDescription:
			'Compress JPEG, WebP and PNG images locally in your browser with quality control.',
		description:
			'Compress images in the browser using the canvas encoder. Choose output format and quality, compare original and compressed sizes and download the result. Files never leave your device.',
		category: 'Utilities',
		tags: ['Images', 'Performance', 'Compression', 'WebP'],
		seoTitle: 'Image Compressor — Reduce Image Size Locally',
		seoDescription:
			'Compress JPEG, PNG and WebP images in your browser with quality controls, before/after size comparison and local download.',
		howItWorks: [
			'Your image is decoded by the browser, drawn to an offscreen canvas and encoded with canvas.toBlob at your chosen format and quality.',
			'Original and output file sizes are compared and a temporary object URL is used for the download button.'
		],
		instructions: [
			'Choose an image, pick output format and quality, then compress and download the result if the size improves.'
		],
		examples: [
			{
				title: 'WebP for the web',
				body: 'Compress a large PNG screenshot to WebP at 80% quality for a much smaller page asset.'
			},
			{
				title: 'Social image',
				body: 'Compress a JPEG before uploading it to keep page previews light.'
			}
		],
		limitations: [
			'PNG encoding in browsers is lossless; use WebP or JPEG when you need big size reductions on photos.',
			'Maximum file size is 20 MB to stay responsive on mobile devices.'
		],
		privacy:
			'Images are processed entirely inside your browser using canvas APIs. No upload occurs.',
		faq: [
			{
				question: 'Are my images uploaded?',
				answer: 'No. The file is read locally and encoded with the browser canvas API.'
			},
			{
				question: 'Why did my PNG get larger?',
				answer:
					'PNG is lossless and browser encoders may not optimise PNG as aggressively as dedicated tools; use WebP or JPEG for photos.'
			}
		],
		relatedTools: ['image-converter', 'image-resizer', 'svg-optimizer'],
		relatedSnippets: ['react-media-query-hook']
	}),
	tool({
		slug: 'image-converter',
		title: 'Image Format Converter',
		shortDescription: 'Convert images between PNG, JPEG and WebP formats locally.',
		description:
			'Convert an image file between JPEG, PNG and WebP in your browser. Handles transparency for PNG/WebP, lets you set JPEG/WebP quality and download the converted file.',
		category: 'Utilities',
		tags: ['Images', 'WebP', 'PNG', 'JPEG'],
		seoTitle: 'Image Format Converter — PNG, JPEG & WebP Online',
		seoDescription:
			'Convert PNG, JPEG and WebP images locally in your browser with quality control and instant download.',
		howItWorks: [
			'The image is decoded into a bitmap/canvas and encoded in the target format using canvas.toBlob.',
			'Transparency is preserved in PNG and WebP; JPEG output receives a white background where transparent pixels exist.'
		],
		instructions: ['Choose an image, pick output format and quality, then convert and download.'],
		examples: [
			{
				title: 'PNG to WebP',
				body: 'Convert a transparent PNG to WebP to reduce file size while keeping alpha.'
			},
			{ title: 'JPEG to PNG', body: 'Convert a JPEG when a lossless editable PNG is needed.' }
		],
		limitations: [
			'Browser canvas encoding supports common formats and may not preserve EXIF metadata or animation.',
			'Maximum file size is 20 MB.'
		],
		privacy: 'Conversion runs entirely in your browser; files are never uploaded.',
		faq: [
			{
				question: 'Will my transparency be preserved?',
				answer:
					'Yes for PNG and WebP. JPEG has no alpha channel, so transparent areas become white.'
			},
			{
				question: 'Why are animated GIFs not supported?',
				answer:
					'Canvas conversion handles a single frame; animated formats need a dedicated image pipeline.'
			}
		],
		relatedTools: ['image-compressor', 'image-resizer', 'svg-optimizer'],
		relatedSnippets: ['react-media-query-hook']
	}),
	tool({
		slug: 'image-resizer',
		title: 'Image Resizer',
		shortDescription:
			'Resize images locally by dimensions or percentage while preserving aspect ratio.',
		description:
			'Resize images in the browser using width, height or percentage controls. Preserve aspect ratio, preview original and output dimensions and download the resized image.',
		category: 'Utilities',
		tags: ['Images', 'Responsive', 'Resize', 'Canvas'],
		seoTitle: 'Image Resizer — Resize Images Locally in Browser',
		seoDescription:
			'Resize JPEG, PNG and WebP images by width, height or percentage in your browser while preserving aspect ratio.',
		howItWorks: [
			'The image is drawn onto a canvas at the target dimensions with high-quality smoothing enabled where supported.',
			'Output dimensions are locked to the original aspect ratio when the lock toggle is enabled.'
		],
		instructions: [
			'Load an image, set width or height (or percent), choose output format and download the resized result.'
		],
		examples: [
			{
				title: 'Social preview size',
				body: 'Resize to 1200×630 for Open Graph cards if the image matches the 1.91:1 ratio.'
			},
			{
				title: 'Thumbnail',
				body: 'Resize a large photo to 480px wide for a responsive preview card.'
			}
		],
		limitations: [
			'Upscaling cannot invent detail; keep output dimensions at or below the original when possible.',
			'Maximum file size is 20 MB and maximum output canvas dimension is limited by browser memory.'
		],
		privacy: 'Images are resized in your browser and never uploaded.',
		faq: [
			{
				question: 'Will resizing change quality?',
				answer:
					'Downscaling generally looks good with browser smoothing, while upscaling softens an image because no new detail is added.'
			},
			{
				question: 'Can I keep transparency?',
				answer: 'Yes if you output PNG or WebP; JPEG removes transparency.'
			}
		],
		relatedTools: ['image-compressor', 'image-converter', 'aspect-ratio'],
		relatedSnippets: ['react-media-query-hook']
	})
];

export const publishedTools = tools.filter((t) => t.status === 'published');
export const featuredTools = publishedTools.filter((t) => t.featured);
export const toolCategories = [
	'All',
	'Design',
	'CSS',
	'JavaScript',
	'TypeScript',
	'Data',
	'SEO',
	'Utilities'
] as const;
export type ToolCategory = (typeof toolCategories)[number];

export function getTool(slug: string): ToolDefinition | undefined {
	return publishedTools.find((item) => item.slug === slug);
}

export function toolsBySlugs(slugs: readonly string[] | undefined): ToolDefinition[] {
	if (!slugs) return [];
	return slugs.map((slug) => getTool(slug)).filter((t): t is ToolDefinition => Boolean(t));
}
