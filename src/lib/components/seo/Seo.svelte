<script lang="ts">
	import { absoluteUrl, site } from '$lib/seo';

	type SeoImage = {
		src: string;
		width?: number;
		height?: number;
		alt?: string;
	};

	let {
		title,
		description,
		path,
		type = 'website',
		image = {
			src: site.ogImage,
			width: 1200,
			height: 630,
			alt: `${site.name} — ${site.role}`
		},
		keywords = [],
		schemas = []
	}: {
		title: string;
		description: string;
		path: string;
		type?: 'website' | 'article';
		image?: SeoImage;
		keywords?: readonly string[];
		schemas?: readonly Record<string, unknown>[];
	} = $props();

	const canonical = $derived(absoluteUrl(path));
	const imageUrl = $derived(image.src.startsWith('http') ? image.src : absoluteUrl(image.src));
	const imageAlt = $derived(image.alt ?? `${site.name} — ${site.role}`);
	const imageType = $derived.by(() => {
		const src = image.src.split('?')[0].toLowerCase();
		if (src.endsWith('.webp')) return 'image/webp';
		if (src.endsWith('.avif')) return 'image/avif';
		if (src.endsWith('.jpg') || src.endsWith('.jpeg')) return 'image/jpeg';
		if (src.endsWith('.svg')) return 'image/svg+xml';
		return 'image/png';
	});
	const keywordsContent = $derived(keywords.length > 0 ? keywords.join(', ') : undefined);

	const structuredData = $derived.by(() => {
		const graph = schemas.map((schema) => {
			const copy = { ...schema };
			delete copy['@context'];
			return copy;
		});
		return JSON.stringify({
			'@context': 'https://schema.org',
			'@graph': graph
		}).replace(/</g, '\\u003c');
	});

	// JSON-LD is assembled from characters so the source never contains literal
	// script tag sequences (which would terminate this component's script block).
	const lt = String.fromCharCode(60);
	const jsonLd = $derived(
		lt + 'script type="application/ld+json">' + structuredData + lt + '/script>'
	);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonical} />
	<meta
		name="robots"
		content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
	/>
	<meta name="googlebot" content="index, follow" />
	<meta name="author" content={site.name} />
	{#if keywordsContent}
		<meta name="keywords" content={keywordsContent} />
	{/if}

	<meta property="og:type" content={type} />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:locale" content="en_IN" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:image" content={imageUrl} />
	<meta property="og:image:type" content={imageType} />
	{#if image.width}
		<meta property="og:image:width" content={String(image.width)} />
	{/if}
	{#if image.height}
		<meta property="og:image:height" content={String(image.height)} />
	{/if}
	<meta property="og:image:alt" content={imageAlt} />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={imageUrl} />
	<meta name="twitter:image:alt" content={imageAlt} />

	<!-- eslint-disable-next-line svelte/no-at-html-tags -- markup is built from JSON.stringify of hard-coded schema data, never user input -->
	{@html jsonLd}
</svelte:head>
