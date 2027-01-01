<script lang="ts">
	import { onMount } from 'svelte';
	import CopyButton from '$lib/components/resource/CopyButton.svelte';
	import { downloadText } from '$lib/tools/format';
	import { trackEvent } from '$lib/analytics';

	let count = $state(5);
	let values = $state<string[]>([]);
	let error = $state('');

	function fallbackUuid(): string {
		const bytes = new Uint8Array(16);
		crypto.getRandomValues(bytes);
		bytes[6] = (bytes[6] & 0x0f) | 0x40;
		bytes[8] = (bytes[8] & 0x3f) | 0x80;
		const hex = [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
		return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
	}

	function generate() {
		const n = Math.round(Number(count));
		if (!Number.isFinite(n) || n < 1 || n > 250) {
			error = 'Choose a count between 1 and 250.';
			return;
		}
		error = '';
		const list: string[] = [];
		for (let i = 0; i < n; i++) {
			const value = typeof crypto.randomUUID === 'function' ? crypto.randomUUID() : fallbackUuid();
			list.push(value);
		}
		values = list;
		trackEvent('tool_action', { tool: 'uuid-generator', action: 'generate' });
	}

	function download() {
		if (!values.length) return;
		downloadText(values.join('\n') + '\n', 'uuids.txt');
		trackEvent('tool_download', { tool: 'uuid-generator', action: 'download' });
	}

	onMount(() => generate());
</script>

<div class="tool-workspace">
	<div class="tool-panel">
		<div class="tool-panel__head">
			<span class="tool-panel__label">Generate UUID v4 values</span>
		</div>
		<div class="tool-row">
			<label class="tool-muted" for="uuid-count">Count</label>
			<input
				id="uuid-count"
				class="tool-input"
				style="width:100px;"
				type="number"
				min="1"
				max="250"
				bind:value={count}
			/>
			<button type="button" class="tool-btn tool-btn--primary" onclick={generate}>Generate</button>
			<button
				type="button"
				class="tool-btn tool-btn--ghost"
				onclick={download}
				disabled={!values.length}>Download .txt</button
			>
			<CopyButton text={() => values.join('\n')} label="Copy all" resourceId="uuid-generator" />
		</div>
		{#if error}<p class="tool-status tool-status--error" style="margin-top:10px;" role="alert">
				{error}
			</p>{/if}
		<ul class="uuid-list" style="margin-top:14px;">
			{#each values as value (value)}
				<li class="uuid-row">
					<code class="tool-mono">{value}</code>
					<CopyButton text={value} label="Copy" resourceId="uuid-generator" />
				</li>
			{/each}
		</ul>
		<p class="tool-notice" style="margin-top:12px;">
			Generated locally with the Web Crypto API. UUIDs are identifiers, not secrets — use
			cryptographically random tokens for credentials.
		</p>
	</div>
</div>

<style>
	.uuid-list {
		display: flex;
		flex-direction: column;
		gap: 6px;
		max-height: 380px;
		overflow: auto;
	}
	.uuid-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 12px;
		padding: 8px 10px;
		border: 1px solid var(--border);
		border-radius: 8px;
		background: var(--canvas);
		overflow-wrap: anywhere;
	}
</style>
