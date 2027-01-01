<script lang="ts">
	import CopyButton from '$lib/components/resource/CopyButton.svelte';

	let input = $state(
		'https://example.com/products?category=books&sort=price&tag=react&tag=typescript'
	);
	let parsed = $state<{
		params: Array<{ key: string; values: string[] }>;
		origin: string;
		pathname: string;
		hash: string;
		json: string;
		error: string;
	}>({
		params: [],
		origin: '',
		pathname: '',
		hash: '',
		json: '{}',
		error: ''
	});

	function parseUrl() {
		const raw = input.trim();
		if (!raw) {
			parsed = {
				params: [],
				origin: '',
				pathname: '',
				hash: '',
				json: '{}',
				error: 'Paste a URL or query string.'
			};
			return;
		}
		try {
			let url: URL;
			if (raw.startsWith('?')) url = new URL('https://example.invalid/' + raw);
			else if (raw.includes('=') && !raw.includes('://') && !raw.startsWith('/'))
				url = new URL('https://example.invalid/?' + raw);
			else url = new URL(raw);
			const params: Array<{ key: string; values: string[] }> = [];
			for (const [key, value] of url.searchParams.entries()) {
				let entry = params.find((item) => item.key === key);
				if (!entry) {
					entry = { key, values: [] };
					params.push(entry);
				}
				entry.values.push(value);
			}
			const jsonObj = Object.create(null) as Record<string, string | string[]>;
			for (const { key, values } of params) jsonObj[key] = values.length === 1 ? values[0] : values;
			parsed = {
				params,
				origin:
					raw.startsWith('?') || (!raw.includes('://') && !raw.startsWith('/')) ? '—' : url.origin,
				pathname:
					raw.startsWith('?') || (!raw.includes('://') && !raw.startsWith('/'))
						? '—'
						: url.pathname,
				hash: url.hash || '—',
				json: JSON.stringify(jsonObj, null, 2),
				error: ''
			};
		} catch {
			parsed = {
				params: [],
				origin: '',
				pathname: '',
				hash: '',
				json: '{}',
				error: 'Could not parse this URL or query string. Check the format.'
			};
		}
	}

	$effect(() => {
		parseUrl();
	});
</script>

<div class="tool-workspace">
	<div class="tool-panel">
		<div class="tool-panel__head"><span class="tool-panel__label">URL or query string</span></div>
		<label class="visually-hidden" for="qp-input">URL or query string</label>
		<textarea
			id="qp-input"
			class="tool-textarea tool-textarea--wrap"
			style="min-height:80px;"
			bind:value={input}
			spellcheck="false"
			placeholder="https://example.com/?a=1&b=2"
		></textarea>
		{#if parsed.error}<p
				class="tool-status tool-status--error"
				style="margin-top:10px;"
				role="alert"
			>
				{parsed.error}
			</p>{/if}
		{#if !parsed.error}
			<div class="tool-grid tool-grid--two" style="gap:10px; margin-top:12px;">
				<p class="tool-status"><strong>Origin:</strong> {parsed.origin}</p>
				<p class="tool-status"><strong>Path:</strong> {parsed.pathname}</p>
			</div>
			{#if parsed.hash !== '—'}<p class="tool-status" style="margin-top:10px;">
					<strong>Hash:</strong>
					{parsed.hash}
				</p>{/if}
		{/if}
	</div>

	<div class="tool-grid tool-grid--two">
		<div class="tool-panel">
			<div class="tool-panel__head">
				<span class="tool-panel__label">Parameters · {parsed.params.length}</span>
			</div>
			{#if parsed.params.length}
				<div class="tool-stack">
					{#each parsed.params as param (param.key)}
						<div class="qp-row">
							<code class="tool-mono" style="color:var(--text);">{param.key}</code>
							<div class="tool-row">
								{#each param.values as value, index (index)}
									<span class="resource-tag" style="padding:5px 8px; white-space:normal;"
										>{value || '(empty)'}</span
									>
								{/each}
							</div>
						</div>
					{/each}
				</div>
			{:else}
				<p class="tool-muted">No query parameters found.</p>
			{/if}
		</div>
		<div class="tool-panel">
			<div class="tool-panel__head">
				<span class="tool-panel__label">JSON representation</span>
				<CopyButton text={parsed.json} label="Copy JSON" resourceId="query-parser" />
			</div>
			<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
			<pre class="tool-output" tabindex="0">{parsed.json}</pre>
		</div>
	</div>
</div>

<style>
	.qp-row {
		display: flex;
		flex-direction: column;
		gap: 5px;
		padding-bottom: 10px;
		border-bottom: 1px solid var(--border);
	}
	.qp-row:last-child {
		border-bottom: 0;
		padding-bottom: 0;
	}
</style>
