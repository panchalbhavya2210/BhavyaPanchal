<script lang="ts">
	import CopyButton from '$lib/components/resource/CopyButton.svelte';

	let mode = $state<'encode' | 'decode'>('encode');
	let urlSafe = $state(false);
	let input = $state('Hello, world 👋');

	const result = $derived.by(() => {
		if (input.length > 500_000)
			return { ok: false as const, value: '', error: 'Input exceeds the 500,000 character limit.' };
		try {
			if (mode === 'encode') {
				const bytes = new TextEncoder().encode(input);
				let binary = '';
				bytes.forEach((byte) => (binary += String.fromCharCode(byte)));
				let encoded = btoa(binary);
				if (urlSafe) encoded = encoded.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
				return { ok: true as const, value: encoded, error: '' };
			}
			let cleaned = input.trim().replace(/\s+/g, '');
			if (urlSafe) cleaned = cleaned.replace(/-/g, '+').replace(/_/g, '/');
			cleaned = cleaned.padEnd(Math.ceil(cleaned.length / 4) * 4, '=');
			const binary = atob(cleaned);
			const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
			const decoded = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
			return { ok: true as const, value: decoded, error: '' };
		} catch {
			return {
				ok: false as const,
				value: '',
				error:
					mode === 'decode'
						? 'Input is not valid Base64 (or is not valid UTF-8 text).'
						: 'Could not encode this input.'
			};
		}
	});

	function swap() {
		if (result.ok) input = result.value;
		mode = mode === 'encode' ? 'decode' : 'encode';
	}
</script>

<div class="tool-workspace">
	<div class="tool-panel">
		<div class="tool-panel__head">
			<div class="tool-segmented" role="group" aria-label="Base64 direction">
				<button type="button" class:is-active={mode === 'encode'} onclick={() => (mode = 'encode')}
					>Encode</button
				>
				<button type="button" class:is-active={mode === 'decode'} onclick={() => (mode = 'decode')}
					>Decode</button
				>
			</div>
			<div class="tool-row">
				<label class="tool-muted"><input type="checkbox" bind:checked={urlSafe} /> URL-safe</label>
				<button type="button" class="tool-btn tool-btn--sm tool-btn--ghost" onclick={swap}
					>Swap</button
				>
				<button
					type="button"
					class="tool-btn tool-btn--sm tool-btn--ghost"
					onclick={() => (input = '')}>Clear</button
				>
			</div>
		</div>
		<div class="tool-grid tool-grid--two" style="gap:12px;">
			<div class="tool-field">
				<label for="b64-input">{mode === 'encode' ? 'Plain text' : 'Base64 input'}</label>
				<textarea
					id="b64-input"
					class="tool-textarea tool-textarea--wrap"
					bind:value={input}
					spellcheck="false"
				></textarea>
			</div>
			<div class="tool-field">
				<span class="tool-label">{mode === 'encode' ? 'Base64 output' : 'Decoded text'}</span>
				{#if result.ok}
					<div class="tool-output" style="min-height:150px;">{result.value}</div>
					<div class="tool-row" style="margin-top:8px;">
						<CopyButton text={result.value} label="Copy output" resourceId="base64" />
					</div>
				{:else}
					<p class="tool-status tool-status--error" role="alert">{result.error}</p>
				{/if}
			</div>
		</div>
		<p class="tool-notice" style="margin-top:12px;">
			Base64 is encoding, not encryption. Do not use it to protect secrets or personal data.
		</p>
	</div>
</div>
