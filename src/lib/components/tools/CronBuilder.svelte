<script lang="ts">
	import { onMount } from 'svelte';
	import CopyButton from '$lib/components/resource/CopyButton.svelte';
	import {
		CRON_PRESETS,
		describeCron,
		formatCronDate,
		nextCronRuns,
		parseCron
	} from '$lib/tools/cron';

	const fieldLabels = ['Minute', 'Hour', 'Day of month', 'Month', 'Day of week'];
	const fieldHints = ['0–59', '0–23', '1–31', '1–12', '0–7 (Sun=0/7)'];
	const fieldPresets: readonly (readonly string[])[] = [
		['*', '*/5', '*/15', '0', '30'],
		['*', '*/2', '9', '12', '18'],
		['*', '1', '15', '28', '1,15'],
		['*', '1', '6', '12'],
		['*', '1-5', '1', '0', '6']
	];

	let expression = $state('0 9 * * 1-5');
	let timezone = $state('UTC');
	let zones = $state<string[]>([
		'UTC',
		'Asia/Kolkata',
		'Asia/Dubai',
		'Asia/Singapore',
		'Asia/Tokyo',
		'Europe/London',
		'Europe/Berlin',
		'America/New_York',
		'America/Chicago',
		'America/Los_Angeles',
		'Australia/Sydney'
	]);
	let fromMs = $state(0);

	onMount(() => {
		try {
			const supported = (
				Intl as unknown as { supportedValuesOf?: (key: string) => string[] }
			).supportedValuesOf?.('timeZone');
			if (supported?.length) zones = ['UTC', ...supported.filter((zone) => zone !== 'UTC')];
		} catch {
			// Keep the curated fallback list.
		}
		fromMs = Date.now();
	});

	const parts = $derived(expression.trim().split(/\s+/).filter(Boolean));
	const validation = $derived(parseCron(expression));
	const explanation = $derived(validation.valid ? describeCron(expression) : '');
	const runs = $derived.by(() => {
		if (!validation.valid || !fromMs) return { runs: [], truncated: false };
		return nextCronRuns(expression, new Date(fromMs), timezone, 5);
	});

	function setField(index: number, value: string) {
		const next = [...parts];
		while (next.length < 5) next.push('*');
		next[index] = value || '*';
		expression = next.slice(0, 5).join(' ');
	}

	function refresh() {
		fromMs = Date.now();
	}

	function applyPreset(value: string) {
		expression = value;
		refresh();
	}

	function clearField(index: number) {
		setField(index, '*');
		refresh();
	}
</script>

<div class="tool-workspace">
	<div class="tool-grid tool-grid--two">
		<div class="tool-panel">
			<div class="tool-panel__head">
				<span class="tool-panel__label">Visual editor</span>
				<button type="button" class="tool-btn tool-btn--sm tool-btn--ghost" onclick={refresh}
					>Refresh next runs</button
				>
			</div>
			<div class="tool-field" style="margin-bottom:12px;">
				<label for="cron-raw">Raw cron expression</label>
				<input
					id="cron-raw"
					class="tool-input"
					bind:value={expression}
					spellcheck="false"
					placeholder="* * * * *"
				/>
			</div>
			<div class="tool-stack">
				{#each fieldLabels as label, index (label)}
					<div class="tool-field">
						<label for={`cron-field-${index}`}>{label} · {fieldHints[index]}</label>
						<div class="tool-row">
							<input
								id={`cron-field-${index}`}
								class="tool-input"
								style="flex:1;"
								value={parts[index] ?? ''}
								placeholder="*"
								spellcheck="false"
								oninput={(event) => setField(index, event.currentTarget.value)}
							/>
							<button
								type="button"
								class="tool-btn tool-btn--sm tool-btn--ghost"
								onclick={() => clearField(index)}
								aria-label={`Reset ${label} to wildcard`}>*</button
							>
						</div>
						<div class="resource-search__filters" style="margin-top:4px;">
							{#each fieldPresets[index] as value (value)}
								<button
									type="button"
									class="resource-search__chip"
									class:is-active={(parts[index] ?? '*') === value}
									onclick={() => {
										setField(index, value);
										refresh();
									}}>{value}</button
								>
							{/each}
						</div>
					</div>
				{/each}
			</div>

			<div class="tool-field" style="margin-top:12px;">
				<label for="cron-preset">Common schedules</label>
				<select
					id="cron-preset"
					class="tool-select"
					onchange={(event) => applyPreset(event.currentTarget.value)}
				>
					<option value="">Choose a preset…</option>
					{#each CRON_PRESETS as preset (preset.expression)}
						<option value={preset.expression}>{preset.label} · {preset.expression}</option>
					{/each}
				</select>
			</div>
		</div>

		<div class="tool-stack">
			<div class="tool-panel">
				<div class="tool-panel__head">
					<span class="tool-panel__label">Results</span>
					<CopyButton text={expression} label="Copy expression" resourceId="cron-builder" />
				</div>
				{#if !validation.valid}
					<p class="tool-status tool-status--error" role="alert">{validation.error}</p>
				{:else}
					<p class="tool-status tool-status--success">Valid 5-field cron expression.</p>
					<p class="resource-prose" style="margin-top:12px;"><strong>{explanation}</strong></p>
					<div class="tool-field" style="margin-top:14px;">
						<label for="cron-tz">Timezone for next runs</label>
						<select id="cron-tz" class="tool-select" bind:value={timezone}>
							{#each zones as zone (zone)}
								<option value={zone}>{zone}</option>
							{/each}
						</select>
					</div>
					<div style="margin-top:14px;">
						<p class="tool-panel__label" style="margin-bottom:6px;">Next scheduled executions</p>
						{#if !fromMs}
							<p class="tool-muted">Calculating upcoming runs…</p>
						{:else if runs.runs.length}
							<ol class="cron-runs">
								{#each runs.runs as run (run.getTime())}
									<li class="tool-mono">{formatCronDate(run, timezone)}</li>
								{/each}
							</ol>
							{#if runs.truncated}<p
									class="tool-status tool-status--warning"
									style="margin-top:8px;"
								>
									No more matches were found within the search window.
								</p>{/if}
						{:else}
							<p class="tool-status tool-status--warning">
								No upcoming matches found within the search window for this expression.
							</p>
						{/if}
					</div>
				{/if}
				<p class="tool-notice" style="margin-top:12px;">
					Uses standard 5-field cron (minute hour day-of-month month day-of-week). Seconds, <code
						>@reboot</code
					> and vendor extensions are not supported. Upcoming runs are calculated in the selected IANA
					timezone; your scheduler must use the same timezone to match.
				</p>
			</div>
		</div>
	</div>
</div>

<style>
	.cron-runs {
		display: flex;
		flex-direction: column;
		gap: 6px;
		padding-left: 1.2em;
		list-style: decimal;
		color: var(--text);
	}
</style>
