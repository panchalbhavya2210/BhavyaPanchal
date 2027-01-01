<script lang="ts">
	let title = $state('Bhavya Panchal — Full-Stack Developer in Ahmedabad');
	let description = $state(
		'Full-stack developer based in Ahmedabad, India, building web and mobile applications with React, TypeScript, Node.js and PostgreSQL.'
	);
	let domain = $state('www.bhavyapanchal.in');
	let image = $state('https://www.bhavyapanchal.in/og-image.png');
	let platform = $state<'linkedin' | 'facebook' | 'x' | 'messaging'>('linkedin');
	let device = $state<'desktop' | 'mobile'>('desktop');
	let imgDims = $state<{ w: number; h: number } | null>(null);
	let imgError = $state(false);

	const ratioWarning = $derived.by(() => {
		if (imgError) return 'Image could not be loaded. Check the URL, HTTPS and hotlink permissions.';
		if (!imgDims) return null;
		const ratio = imgDims.w / imgDims.h;
		if (Math.abs(ratio - 1.91) > 0.25)
			return `Image ratio is ${ratio.toFixed(2)}:1; 1.91:1 (for example 1200×630) is recommended for large social cards.`;
		if (imgDims.w < 1200 || imgDims.h < 630)
			return `Image is ${imgDims.w}×${imgDims.h}px; 1200×630px or larger is recommended.`;
		return null;
	});

	function onImageLoad(event: Event) {
		const img = event.currentTarget as HTMLImageElement;
		imgDims = { w: img.naturalWidth, h: img.naturalHeight };
		imgError = false;
	}

	const platforms = [
		{ id: 'linkedin', label: 'LinkedIn' },
		{ id: 'facebook', label: 'Facebook' },
		{ id: 'x', label: 'X' },
		{ id: 'messaging', label: 'Messaging' }
	] as const;
</script>

<div class="tool-workspace">
	<div class="tool-grid tool-grid--two">
		<div class="tool-panel">
			<div class="tool-panel__head"><span class="tool-panel__label">Manual card input</span></div>
			<div class="tool-stack">
				<div class="tool-field">
					<label for="og-title">Title</label>
					<input id="og-title" class="tool-input" bind:value={title} maxlength="140" />
				</div>
				<div class="tool-field">
					<label for="og-desc">Description</label>
					<textarea
						id="og-desc"
						class="tool-textarea tool-textarea--wrap"
						style="min-height:84px;"
						bind:value={description}
						maxlength="320"
					></textarea>
				</div>
				<div class="tool-field">
					<label for="og-domain">Website / domain</label>
					<input id="og-domain" class="tool-input" bind:value={domain} placeholder="example.com" />
				</div>
				<div class="tool-field">
					<label for="og-image-url">Image URL</label>
					<input
						id="og-image-url"
						class="tool-input"
						bind:value={image}
						placeholder="https://example.com/social.png"
						spellcheck="false"
						oninput={() => {
							imgDims = null;
							imgError = false;
						}}
					/>
				</div>
				<div class="tool-grid tool-grid--two" style="gap:10px;">
					<div class="tool-field">
						<label for="og-platform">Platform style</label>
						<select id="og-platform" class="tool-select" bind:value={platform}>
							{#each platforms as item (item.id)}
								<option value={item.id}>{item.label}</option>
							{/each}
						</select>
					</div>
					<div class="tool-field">
						<label for="og-device">Viewport</label>
						<select id="og-device" class="tool-select" bind:value={device}>
							<option value="desktop">Desktop</option>
							<option value="mobile">Mobile</option>
						</select>
					</div>
				</div>
				<div class="tool-notice">
					Manual preview mode: this tool previews the values you enter and loads the image from its
					URL. It does not fetch or parse metadata from a live page.
				</div>
			</div>
		</div>

		<div class="tool-stack">
			<div class="tool-panel">
				<div class="tool-panel__head">
					<span class="tool-panel__label">Preview · {platform} · {device}</span>
				</div>
				<div class="og-stage" class:og-stage--mobile={device === 'mobile'}>
					{#if platform === 'messaging'}
						<div class="og-msg-card">
							<div class="og-msg-img">
								{#if image}<img
										src={image}
										alt=""
										loading="lazy"
										onload={onImageLoad}
										onerror={() => (imgError = true)}
									/>{/if}
							</div>
							<div>
								<p class="og-domain">{domain}</p>
								<p class="og-title og-title--sm">{title}</p>
								<p class="og-desc og-desc--clamp">{description}</p>
							</div>
						</div>
					{:else if platform === 'x'}
						<div class="og-x-card">
							<div class="og-x-img">
								{#if image}<img
										src={image}
										alt=""
										loading="lazy"
										onload={onImageLoad}
										onerror={() => (imgError = true)}
									/>{/if}
							</div>
							<div class="og-x-body">
								<p class="og-domain">{domain}</p>
								<p class="og-title og-title--sm">{title}</p>
							</div>
						</div>
					{:else}
						<div class="og-card" class:og-card--fb={platform === 'facebook'}>
							<div class="og-card-img">
								{#if image}<img
										src={image}
										alt=""
										loading="lazy"
										onload={onImageLoad}
										onerror={() => (imgError = true)}
									/>{/if}
							</div>
							<div class="og-card-body">
								<span class="og-domain"
									>{platform === 'linkedin' ? `${domain} · Article` : domain}</span
								>
								<strong class="og-title">{title}</strong>
								<p class="og-desc og-desc--clamp">{description}</p>
							</div>
						</div>
					{/if}
				</div>
				<p class="tool-muted" style="margin-top:10px;">
					Platforms crop images and truncate text differently. Use this as a close approximation,
					not an exact render.
				</p>
			</div>
			<div class="tool-panel">
				<div class="tool-panel__head"><span class="tool-panel__label">Image guidance</span></div>
				<ul class="resource-prose" style="max-width:none;">
					<li>Recommended size: <strong>1200 × 630 pixels</strong> (1.91:1 ratio).</li>
					<li>Keep important text and faces away from the edges because cards crop differently.</li>
					<li>Use an absolute HTTPS URL and verify the social image returns HTTP 200.</li>
				</ul>
				{#if imgDims}
					<p class="tool-status" style="margin-top:10px;">
						Loaded image: {imgDims.w} × {imgDims.h}px · ratio {(imgDims.w / imgDims.h).toFixed(2)}:1
					</p>
				{/if}
				{#if ratioWarning}
					<p class="tool-status tool-status--warning" style="margin-top:10px;">{ratioWarning}</p>
				{/if}
			</div>
		</div>
	</div>
</div>

<style>
	.og-stage {
		display: flex;
		justify-content: center;
		padding: 12px;
		border: 1px solid var(--border);
		border-radius: 10px;
		background: color-mix(in srgb, var(--surface) 65%, transparent);
	}
	.og-stage--mobile {
		padding: 18px 12px;
	}
	.og-card,
	.og-x-card,
	.og-msg-card {
		width: 100%;
		max-width: 500px;
		overflow: hidden;
		border: 1px solid var(--border);
		border-radius: 10px;
		background: var(--canvas);
	}
	.og-stage--mobile .og-card,
	.og-stage--mobile .og-x-card {
		max-width: 330px;
	}
	.og-card-img,
	.og-x-img {
		aspect-ratio: 1.91;
		background: var(--surface);
		overflow: hidden;
	}
	.og-card-img img,
	.og-x-img img,
	.og-msg-img img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
	}
	.og-card-body,
	.og-x-body {
		display: flex;
		flex-direction: column;
		gap: 4px;
		padding: 12px;
	}
	.og-card--fb .og-card-body {
		background: #f0f2f5;
	}
	:root[data-theme='dark'] .og-card--fb .og-card-body {
		background: #18191a;
	}
	.og-domain {
		color: var(--text-muted);
		font-family: var(--font-mono);
		font-size: 10px;
		letter-spacing: 0.02em;
		text-transform: uppercase;
	}
	.og-title {
		color: var(--text);
		font-family: var(--font-body);
		font-size: 15px;
		font-weight: 600;
		line-height: 1.35;
	}
	.og-title--sm {
		font-size: 13.5px;
	}
	.og-desc {
		color: var(--text-secondary);
		font-size: 12.5px;
		line-height: 1.45;
	}
	.og-desc--clamp {
		display: -webkit-box;
		-webkit-line-clamp: 2;
		line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
	.og-msg-card {
		display: grid;
		grid-template-columns: 92px minmax(0, 1fr);
		gap: 10px;
		padding: 10px;
	}
	.og-msg-img {
		width: 92px;
		height: 92px;
		border-radius: 6px;
		overflow: hidden;
		background: var(--surface);
	}
	.og-x-card {
		border-radius: 14px;
	}
</style>
