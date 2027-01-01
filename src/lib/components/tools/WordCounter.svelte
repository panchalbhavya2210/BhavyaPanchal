<script lang="ts">
	let source = $state('The quick brown fox jumps over the lazy dog. 0123456789.');
	let copied = $state(false);

	const counts = $derived.by(() => {
		const text = source;
		const words = text.trim() ? text.trim().split(/\s+/).length : 0;
		const chars = [...text].length;
		const charsNoSpace = [...text.replace(/\s/g, '')].length;
		const sentences = (text.match(/[.!?]+(?=\s|$)/g) ?? []).length;
		const paragraphs = text.trim()
			? text
					.trim()
					.split(/\n\s*\n/)
					.filter(Boolean).length
			: 0;
		const lines = text ? text.split(/\r\n|\r|\n/).length : 0;
		return { words, chars, charsNoSpace, sentences, paragraphs, lines, reading: words / 200 };
	});
</script>

<div class="tool-workspace">
	<div class="tool-panel">
		<div class="tool-panel__head">
			<span class="tool-panel__label">Text input</span>
			<div class="tool-row">
				<button
					type="button"
					class="tool-btn tool-btn--sm tool-btn--ghost"
					onclick={() => (source = '')}>Clear</button
				>
				<button
					type="button"
					class="tool-btn tool-btn--sm tool-btn--ghost"
					onclick={async () => {
						await navigator.clipboard?.writeText(source);
						copied = true;
						setTimeout(() => (copied = false), 1500);
					}}>{copied ? 'Copied' : 'Copy text'}</button
				>
			</div>
		</div>
		<label class="visually-hidden" for="wc-input">Text to count</label>
		<textarea
			id="wc-input"
			class="tool-textarea tool-textarea--wrap"
			style="min-height: 260px;"
			bind:value={source}
			placeholder="Paste text..."
		></textarea>
	</div>
	<div class="tool-panel">
		<div class="tool-panel__head"><span class="tool-panel__label">Counts</span></div>
		<div class="tool-wc-grid">
			<div class="tool-wc-stat">
				<span class="tool-wc-value">{counts.words.toLocaleString()}</span><span
					class="tool-wc-label">Words</span
				>
			</div>
			<div class="tool-wc-stat">
				<span class="tool-wc-value">{counts.chars.toLocaleString()}</span><span
					class="tool-wc-label">Characters</span
				>
			</div>
			<div class="tool-wc-stat">
				<span class="tool-wc-value">{counts.charsNoSpace.toLocaleString()}</span><span
					class="tool-wc-label">Characters (no spaces)</span
				>
			</div>
			<div class="tool-wc-stat">
				<span class="tool-wc-value">{counts.sentences.toLocaleString()}</span><span
					class="tool-wc-label">Sentences</span
				>
			</div>
			<div class="tool-wc-stat">
				<span class="tool-wc-value">{counts.paragraphs.toLocaleString()}</span><span
					class="tool-wc-label">Paragraphs</span
				>
			</div>
			<div class="tool-wc-stat">
				<span class="tool-wc-value">{counts.lines.toLocaleString()}</span><span
					class="tool-wc-label">Lines</span
				>
			</div>
			<div class="tool-wc-stat">
				<span class="tool-wc-value"
					>{counts.reading < 1
						? `${Math.round(counts.reading * 60)}s`
						: `${counts.reading.toFixed(1)}m`}</span
				><span class="tool-wc-label">Reading time (200 wpm)</span>
			</div>
		</div>
		<p class="tool-muted" style="margin-top:14px;">
			Word count is whitespace-based; reading time is an estimate.
		</p>
	</div>
</div>

<style>
	.tool-wc-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1px;
		border: 1px solid var(--border);
		border-radius: 10px;
		overflow: hidden;
		background: var(--border);
	}
	.tool-wc-stat {
		display: flex;
		flex-direction: column;
		gap: 4px;
		padding: 14px;
		background: var(--canvas);
	}
	.tool-wc-value {
		color: var(--text);
		font-family: var(--font-display);
		font-size: clamp(26px, 4vw, 40px);
		font-weight: 500;
		line-height: 1;
		letter-spacing: -0.04em;
	}
	.tool-wc-label {
		color: var(--text-secondary);
		font-family: var(--font-mono);
		font-size: 10.5px;
		line-height: 1.4;
		letter-spacing: 0.04em;
		text-transform: uppercase;
	}
	@media (min-width: 48rem) {
		.tool-wc-grid {
			grid-template-columns: repeat(3, minmax(0, 1fr));
		}
	}
</style>
