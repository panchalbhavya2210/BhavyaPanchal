<script lang="ts">
	import CodeBlock from '$lib/components/resource/CodeBlock.svelte';
	import { parseJson, formatJson } from '$lib/tools/json';
	import { downloadText } from '$lib/tools/format';
	import { trackEvent } from '$lib/analytics';

	const sample = `{
  "name": "Bhavya Panchal",
  "role": "Full-Stack Developer",
  "location": "Ahmedabad, India",
  "skills": ["React", "TypeScript", "Node.js", "PostgreSQL"],
  "availableForFreelance": true
}`;

	let raw = $state(sample);
	let indent = $state('2');
	let output = $state('');
	let error = $state('');
	let warning = $state('');
	let status = $state('');
	let fileName = $state('');

	function parseCurrent() {
		const result = parseJson(raw);
		if (!result.ok) {
			error = `Line ${result.error.line}, column ${result.error.column}: ${result.error.message}`;
			warning = '';
			return null;
		}
		error = '';
		warning = result.unsafeNumber
			? 'Unsafe integer detected. JavaScript numbers can only represent integers up to 2^53 − 1 exactly; the formatted value may round large numbers.'
			: '';
		return result;
	}

	function format() {
		const result = parseCurrent();
		if (!result) {
			output = '';
			return;
		}
		const value = formatJson(result.value, indent === 'tab' ? '\t' : Number(indent));
		if (result.unsafeNumber) {
			error =
				'Formatting stopped: the input contains an integer outside JavaScript’s safe integer range, so output would not be exact. Remove or quote the large number first.';
			warning = '';
			output = '';
			return;
		}
		output = value;
		status = 'Valid JSON formatted.';
		trackEvent('tool_action', { tool: 'json-formatter', action: 'format' });
	}

	function validate() {
		const result = parseCurrent();
		if (!result) {
			output = '';
			status = '';
			return;
		}
		output = JSON.stringify(result.value);
		status = `Valid JSON.${warning ? ' Large integer warning shown above.' : ''}`;
		trackEvent('tool_action', { tool: 'json-formatter', action: 'validate' });
	}

	function minify() {
		const result = parseCurrent();
		if (!result) {
			output = '';
			return;
		}
		if (result.unsafeNumber) {
			error =
				'Minification stopped: the input contains an integer outside JavaScript’s safe integer range.';
			warning = '';
			output = '';
			return;
		}
		output = JSON.stringify(result.value);
		status = 'Valid JSON minified.';
		trackEvent('tool_action', { tool: 'json-formatter', action: 'minify' });
	}

	function clearAll() {
		raw = '';
		output = '';
		error = '';
		warning = '';
		status = '';
		fileName = '';
	}

	async function onFile(event: Event) {
		const input = event.currentTarget as HTMLInputElement;
		const file = input.files?.[0];
		input.value = '';
		if (!file) return;
		if (file.size > 2_000_000) {
			error = 'File is larger than the 2 MB input limit.';
			return;
		}
		fileName = file.name;
		raw = await file.text();
		output = '';
		error = '';
		status = '';
		warning = '';
	}

	function download() {
		if (!output) return;
		downloadText(output, 'formatted.json', 'application/json');
		trackEvent('tool_download', { tool: 'json-formatter', action: 'download' });
	}
</script>

<div class="tool-workspace">
	<div class="tool-grid tool-grid--two">
		<div class="tool-panel">
			<div class="tool-panel__head">
				<span class="tool-panel__label">Input JSON</span>
				<div class="tool-row">
					<label class="tool-btn tool-btn--sm tool-btn--ghost" for="json-file"> Upload file </label>
					<input
						id="json-file"
						type="file"
						accept=".json,application/json,text/plain"
						class="visually-hidden"
						onchange={onFile}
					/>
					<button
						type="button"
						class="tool-btn tool-btn--sm tool-btn--ghost"
						onclick={() => (raw = sample)}>Sample</button
					>
				</div>
			</div>
			{#if fileName}<p class="tool-muted">Loaded: {fileName}</p>{/if}
			<label class="visually-hidden" for="json-input">JSON input</label>
			<textarea
				id="json-input"
				class="tool-textarea"
				style="min-height: 300px;"
				bind:value={raw}
				spellcheck="false"
				placeholder="Paste JSON here..."
			></textarea>
			{#if error}<p class="tool-status tool-status--error" role="alert" style="margin-top:10px;">
					{error}
				</p>{/if}
			{#if warning}<p class="tool-status tool-status--warning" style="margin-top:10px;">
					{warning}
				</p>{/if}
			<p class="tool-status tool-status--success" aria-live="polite" style="margin-top:10px;">
				{status}
			</p>
			<div class="tool-row" style="margin-top:12px;">
				<button type="button" class="tool-btn tool-btn--primary" onclick={format}>Format</button>
				<button type="button" class="tool-btn" onclick={minify}>Minify</button>
				<button type="button" class="tool-btn" onclick={validate}>Validate</button>
				<button type="button" class="tool-btn tool-btn--ghost" onclick={clearAll}>Clear</button>
			</div>
		</div>

		<div class="tool-panel">
			<div class="tool-panel__head">
				<span class="tool-panel__label">Output</span>
				<div class="tool-row">
					<label class="tool-muted" for="json-indent">Indent</label>
					<select
						id="json-indent"
						class="tool-select"
						style="width:auto; min-height:32px; padding:4px 8px;"
						bind:value={indent}
					>
						<option value="2">2 spaces</option>
						<option value="4">4 spaces</option>
						<option value="tab">Tabs</option>
					</select>
					<button
						type="button"
						class="tool-btn tool-btn--sm tool-btn--ghost"
						onclick={download}
						disabled={!output}>Download</button
					>
				</div>
			</div>
			{#if output}
				<CodeBlock code={output} language="json" title="JSON output" resourceId="json-formatter" />
			{:else}
				<div class="tool-output">Formatted or minified JSON will appear here.</div>
			{/if}
		</div>
	</div>
</div>
