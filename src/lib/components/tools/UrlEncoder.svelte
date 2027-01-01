<script lang="ts">
	import CopyButton from '$lib/components/resource/CopyButton.svelte';

	let mode = $state<'encode' | 'decode'>('encode');
	let scope = $state<'component' | 'full'>('component');
	let input = $state('hello world & more');

	const output = $derived.by(() => {
		if (!input) return { ok: true as const, value: '' };
		if (input.length > 200_000)
			return { ok: false as const, error: 'Input is too long for local conversion.' };
		try {
			if (mode === 'encode') {
				return {
					ok: true as const,
					value: scope === 'component' ? encodeURIComponent(input) : encodeURI(input)
				};
			}
			return {
				ok: true as const,
				value: scope === 'component' ? decodeURIComponent(input) : decodeURI(input)
			};
		} catch {
			return {
				ok: false as const,
				error:
					'Malformed percent-encoding. Check the input for incomplete sequences such as %2 or invalid escapes.'
			};
		}
	});

	function swap() {
		if (output.ok) input = output.value;
		mode = mode === 'encode' ? 'decode' : 'encode';
	}
</script>

<div class="tool-workspace">
	<div class="tool-panel">
		<div class="tool-panel__head">
			<div class="tool-segmented" role="group" aria-label="Encoding direction">
				<button type="button" class:is-active={mode === 'encode'} onclick={() => (mode = 'encode')}
					>Encode</button
				>
				<button type="button" class:is-active={mode === 'decode'} onclick={() => (mode = 'decode')}
					>Decode</button
				>
			</div>
			<div class="tool-row">
				<div class="tool-segmented" role="group" aria-label="Scope">
					<button
						type="button"
						class:is-active={scope === 'component'}
						onclick={() => (scope = 'component')}>Component</button
					>
					<button type="button" class:is-active={scope === 'full'} onclick={() => (scope = 'full')}
						>Full URL</button
					>
				</div>
				<button type="button" class="tool-btn tool-btn--sm tool-btn--ghost" onclick={swap}
					>Swap</button
				>
			</div>
		</div>
		<div class="tool-grid tool-grid--two" style="gap:12px;">
			<div class="tool-field">
				<label for="url-input"
					>{mode === 'encode' ? 'Text or URL' : 'Encoded URL / component'}</label
				>
				<textarea
					id="url-input"
					class="tool-textarea tool-textarea--wrap"
					bind:value={input}
					spellcheck="false"
				></textarea>
			</div>
			<div class="tool-field">
				<span class="tool-label">{mode === 'encode' ? 'Encoded output' : 'Decoded output'}</span>
				{#if output.ok}
					<div class="tool-output" style="min-height:150px;">{output.value}</div>
					<div class="tool-row" style="margin-top:8px;">
						<CopyButton text={output.value} label="Copy output" resourceId="url-encoder" />
					</div>
				{:else}
					<p class="tool-status tool-status--error" role="alert">{output.error}</p>
				{/if}
			</div>
		</div>
		<p class="tool-notice" style="margin-top:12px;">
			Use Component for query values and path segments; use Full URL when you need to keep URL
			delimiters such as <code>https://</code> and <code>?</code> readable.
		</p>
	</div>
</div>
