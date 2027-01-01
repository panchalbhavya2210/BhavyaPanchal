<script lang="ts">
	import CopyButton from '$lib/components/resource/CopyButton.svelte';

	let title = $state('Bhavya Panchal — Full-Stack Developer in Ahmedabad');
	let description = $state(
		'Full-stack developer based in Ahmedabad, India, building web and mobile applications with React, TypeScript, Node.js and PostgreSQL.'
	);
	let canonical = $state('https://www.bhavyapanchal.in/');
	let author = $state('Bhavya Panchal');
	let robots = $state('index, follow');
	let siteName = $state('Bhavya Panchal');
	let locale = $state('en_IN');
	let ogType = $state<'website' | 'article' | 'profile'>('website');
	let ogTitle = $state('');
	let ogDescription = $state('');
	let ogImage = $state('https://www.bhavyapanchal.in/og-image.png');
	let twitterCard = $state<'summary_large_image' | 'summary'>('summary_large_image');
	let twitterTitle = $state('');
	let twitterDescription = $state('');
	let twitterImage = $state('');

	function escapeAttr(value: string): string {
		return value
			.replace(/&/g, '&amp;')
			.replace(/"/g, '&quot;')
			.replace(/</g, '&lt;')
			.replace(/>/g, '&gt;');
	}

	const finalOgTitle = $derived(ogTitle || title);
	const finalOgDescription = $derived(ogDescription || description);
	const finalTwitterTitle = $derived(twitterTitle || finalOgTitle);
	const finalTwitterDescription = $derived(twitterDescription || finalOgDescription);
	const finalTwitterImage = $derived(twitterImage || ogImage);

	const output = $derived.by(() => {
		const lines: string[] = [];
		lines.push(`<title>${escapeAttr(title)}</title>`);
		lines.push(`<meta name="description" content="${escapeAttr(description)}" />`);
		if (canonical.trim())
			lines.push(`<link rel="canonical" href="${escapeAttr(canonical.trim())}" />`);
		if (author.trim()) lines.push(`<meta name="author" content="${escapeAttr(author.trim())}" />`);
		if (robots.trim()) lines.push(`<meta name="robots" content="${escapeAttr(robots)}" />`);
		lines.push(`<meta property="og:type" content="${escapeAttr(ogType)}" />`);
		if (siteName.trim())
			lines.push(`<meta property="og:site_name" content="${escapeAttr(siteName.trim())}" />`);
		if (locale.trim())
			lines.push(`<meta property="og:locale" content="${escapeAttr(locale.trim())}" />`);
		lines.push(`<meta property="og:title" content="${escapeAttr(finalOgTitle)}" />`);
		lines.push(`<meta property="og:description" content="${escapeAttr(finalOgDescription)}" />`);
		if (canonical.trim())
			lines.push(`<meta property="og:url" content="${escapeAttr(canonical.trim())}" />`);
		if (ogImage.trim())
			lines.push(`<meta property="og:image" content="${escapeAttr(ogImage.trim())}" />`);
		lines.push(`<meta name="twitter:card" content="${escapeAttr(twitterCard)}" />`);
		lines.push(`<meta name="twitter:title" content="${escapeAttr(finalTwitterTitle)}" />`);
		lines.push(
			`<meta name="twitter:description" content="${escapeAttr(finalTwitterDescription)}" />`
		);
		if (finalTwitterImage.trim())
			lines.push(`<meta name="twitter:image" content="${escapeAttr(finalTwitterImage.trim())}" />`);
		return lines.join('\n');
	});

	const titleWidth = $derived(Math.round(title.length * 8.8));
	const descWidth = $derived(Math.round(description.length * 6.6));
	const imageValid = $derived(/^https?:\/\//.test(ogImage.trim()));
</script>

<div class="tool-workspace">
	<div class="tool-grid tool-grid--two">
		<div class="tool-panel">
			<div class="tool-panel__head"><span class="tool-panel__label">Page metadata</span></div>
			<div class="tool-stack">
				<div class="tool-field">
					<label for="meta-title"
						>Page title · {title.length} chars · ~{titleWidth}px (estimate)</label
					>
					<input id="meta-title" class="tool-input" bind:value={title} maxlength="120" />
				</div>
				<div class="tool-field">
					<label for="meta-desc"
						>Meta description · {description.length} chars · ~{descWidth}px (estimate)</label
					>
					<textarea
						id="meta-desc"
						class="tool-textarea tool-textarea--wrap"
						style="min-height:90px;"
						bind:value={description}
						maxlength="320"
					></textarea>
				</div>
				<div class="tool-grid tool-grid--two" style="gap:10px;">
					<div class="tool-field">
						<label for="meta-canonical">Canonical URL</label>
						<input
							id="meta-canonical"
							class="tool-input"
							bind:value={canonical}
							placeholder="https://example.com/page"
							spellcheck="false"
						/>
					</div>
					<div class="tool-field">
						<label for="meta-author">Author</label>
						<input id="meta-author" class="tool-input" bind:value={author} />
					</div>
				</div>
				<div class="tool-grid tool-grid--two" style="gap:10px;">
					<div class="tool-field">
						<label for="meta-robots">Robots directives</label>
						<select id="meta-robots" class="tool-select" bind:value={robots}>
							<option value="index, follow">index, follow</option>
							<option value="index, follow, max-image-preview:large"
								>index, follow, max-image-preview:large</option
							>
							<option value="noindex, follow">noindex, follow</option>
							<option value="index, nofollow">index, nofollow</option>
							<option value="noindex, nofollow">noindex, nofollow</option>
						</select>
					</div>
					<div class="tool-field">
						<label for="meta-type">Open Graph type</label>
						<select id="meta-type" class="tool-select" bind:value={ogType}>
							<option value="website">website</option>
							<option value="article">article</option>
							<option value="profile">profile</option>
						</select>
					</div>
				</div>
				<div class="tool-grid tool-grid--two" style="gap:10px;">
					<div class="tool-field">
						<label for="meta-site">Site name</label>
						<input id="meta-site" class="tool-input" bind:value={siteName} />
					</div>
					<div class="tool-field">
						<label for="meta-locale">Locale</label>
						<input id="meta-locale" class="tool-input" bind:value={locale} placeholder="en_IN" />
					</div>
				</div>
				<div class="tool-field">
					<label for="meta-og-title">Open Graph title (optional override)</label>
					<input id="meta-og-title" class="tool-input" bind:value={ogTitle} placeholder={title} />
				</div>
				<div class="tool-field">
					<label for="meta-og-desc">Open Graph description (optional override)</label>
					<textarea
						id="meta-og-desc"
						class="tool-textarea tool-textarea--wrap"
						style="min-height:70px;"
						bind:value={ogDescription}
						placeholder={description}
					></textarea>
				</div>
				<div class="tool-field">
					<label for="meta-og-image">Social image URL</label>
					<input
						id="meta-og-image"
						class="tool-input"
						bind:value={ogImage}
						placeholder="https://example.com/og.png"
						spellcheck="false"
					/>
				</div>
				<div class="tool-field">
					<label for="meta-twitter-card">Twitter card</label>
					<select id="meta-twitter-card" class="tool-select" bind:value={twitterCard}>
						<option value="summary_large_image">summary_large_image</option>
						<option value="summary">summary</option>
					</select>
				</div>
			</div>
		</div>

		<div class="tool-stack">
			<div class="tool-panel">
				<div class="tool-panel__head">
					<span class="tool-panel__label">Search result preview (estimate)</span>
				</div>
				<div class="meta-preview">
					<p class="meta-preview__url">{canonical || 'https://example.com'}</p>
					<p class="meta-preview__title">{title || 'Page title'}</p>
					<p class="meta-preview__desc">{description || 'Meta description preview.'}</p>
				</div>
				<p class="tool-muted" style="margin-top:10px;">
					Search engines crop and rewrite titles and descriptions. Character counts and pixel widths
					are approximate guidance only.
				</p>
			</div>
			<div class="tool-panel">
				<div class="tool-panel__head">
					<span class="tool-panel__label">Social card preview (estimate)</span>
				</div>
				<div class="meta-card">
					<div class="meta-card__image">
						{#if imageValid}
							<img
								src={ogImage}
								alt=""
								loading="lazy"
								onerror={(event) =>
									((event.currentTarget as HTMLImageElement).style.display = 'none')}
							/>
						{:else}
							<span class="tool-muted">Enter an absolute https:// image URL</span>
						{/if}
					</div>
					<div class="meta-card__body">
						<span class="meta-card__domain">{siteName || 'example.com'}</span>
						<strong class="meta-card__title">{finalOgTitle || 'Page title'}</strong>
						<span class="meta-card__desc">{finalOgDescription || 'Description preview.'}</span>
					</div>
				</div>
			</div>
			<div class="tool-panel">
				<div class="tool-panel__head">
					<span class="tool-panel__label">Generated HTML</span>
					<CopyButton text={output} label="Copy metadata" resourceId="meta-tag-generator" />
				</div>
				<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
				<pre class="tool-output" tabindex="0">{output}</pre>
			</div>
		</div>
	</div>
</div>

<style>
	.meta-preview {
		padding: 14px;
		border: 1px solid var(--border);
		border-radius: 10px;
		background: var(--canvas);
	}
	.meta-preview__url {
		font-family: var(--font-mono);
		font-size: 11px;
		color: var(--text-secondary);
		overflow-wrap: anywhere;
	}
	.meta-preview__title {
		margin-top: 4px;
		color: var(--link-accent);
		font-family: Arial, sans-serif;
		font-size: 18px;
		line-height: 1.3;
	}
	.meta-preview__desc {
		margin-top: 4px;
		color: var(--text-secondary);
		font-size: 12.5px;
		line-height: 1.5;
	}
	.meta-card {
		border: 1px solid var(--border);
		border-radius: 10px;
		overflow: hidden;
		background: var(--canvas);
	}
	.meta-card__image {
		aspect-ratio: 1.91;
		background: var(--surface);
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
	}
	.meta-card__image img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.meta-card__body {
		display: flex;
		flex-direction: column;
		gap: 3px;
		padding: 10px 12px;
	}
	.meta-card__domain {
		font-family: var(--font-mono);
		font-size: 10px;
		color: var(--text-muted);
		text-transform: uppercase;
	}
	.meta-card__title {
		font-size: 14px;
		line-height: 1.35;
		color: var(--text);
	}
	.meta-card__desc {
		font-size: 12px;
		line-height: 1.45;
		color: var(--text-secondary);
		display: -webkit-box;
		-webkit-line-clamp: 2;
		line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
</style>
