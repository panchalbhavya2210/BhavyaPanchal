<script lang="ts">
	import { onMount } from 'svelte';
	import CopyButton from '$lib/components/resource/CopyButton.svelte';

	let unit = $state<'s' | 'ms'>('s');
	let timestamp = $state('');
	let dateInput = $state('');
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
		'America/Los_Angeles',
		'Australia/Sydney'
	]);
	let nowMs = $state(0);

	onMount(() => {
		try {
			const supported = (
				Intl as unknown as { supportedValuesOf?: (key: string) => string[] }
			).supportedValuesOf?.('timeZone');
			if (supported?.length) zones = ['UTC', ...supported.filter((z) => z !== 'UTC')];
		} catch {
			// fallback list
		}
		const now = new Date();
		nowMs = now.getTime();
		timestamp = String(Math.floor(now.getTime() / 1000));
		dateInput = toLocalInputValue(now);
		const timer = window.setInterval(() => (nowMs = Date.now()), 1000);
		return () => window.clearInterval(timer);
	});

	function toLocalInputValue(date: Date): string {
		const pad = (n: number) => String(n).padStart(2, '0');
		return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
	}

	const timestampDate = $derived.by(() => {
		const value = Number(timestamp.trim());
		if (!timestamp.trim() || !Number.isFinite(value)) return null;
		const ms = unit === 's' ? value * 1000 : value;
		const date = new Date(ms);
		return Number.isNaN(date.getTime()) ? null : date;
	});

	const dateInputMs = $derived.by(() => {
		if (!dateInput) return null;
		const date = new Date(dateInput);
		return Number.isNaN(date.getTime()) ? null : date.getTime();
	});

	function formatIn(date: Date, tz: string): string {
		try {
			return new Intl.DateTimeFormat('en-GB', {
				timeZone: tz,
				weekday: 'short',
				year: 'numeric',
				month: 'short',
				day: '2-digit',
				hour: '2-digit',
				minute: '2-digit',
				second: '2-digit',
				timeZoneName: 'short',
				hourCycle: 'h23'
			}).format(date);
		} catch {
			return 'Invalid timezone';
		}
	}

	const localZone = $derived(
		typeof Intl !== 'undefined' ? Intl.DateTimeFormat().resolvedOptions().timeZone : 'Local'
	);

	function relativeTime(date: Date): string {
		const diff = date.getTime() - nowMs;
		const abs = Math.abs(diff);
		const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' });
		const units: Array<[Intl.RelativeTimeFormatUnit, number]> = [
			['year', 365 * 24 * 3600 * 1000],
			['month', 30 * 24 * 3600 * 1000],
			['day', 24 * 3600 * 1000],
			['hour', 3600 * 1000],
			['minute', 60 * 1000],
			['second', 1000]
		];
		for (const [unitName, ms] of units) {
			if (abs >= ms || unitName === 'second') return rtf.format(Math.round(diff / ms), unitName);
		}
		return rtf.format(0, 'second');
	}

	function useCurrent() {
		const now = new Date();
		nowMs = now.getTime();
		unit = 's';
		timestamp = String(Math.floor(now.getTime() / 1000));
		dateInput = toLocalInputValue(now);
	}
</script>

<div class="tool-workspace">
	<div class="tool-panel">
		<div class="tool-panel__head">
			<span class="tool-panel__label">Current Unix timestamp</span>
			<button type="button" class="tool-btn tool-btn--sm tool-btn--ghost" onclick={useCurrent}
				>Use current time</button
			>
		</div>
		<div class="tool-grid tool-grid--two" style="gap:10px;">
			<div class="tool-field">
				<span class="tool-label">Seconds</span>
				<div class="tool-row">
					<code class="tool-code" style="flex:1; padding:9px 10px;"
						>{nowMs ? Math.floor(nowMs / 1000) : '—'}</code
					>
					<CopyButton
						text={() => String(Math.floor(nowMs / 1000))}
						label="Copy"
						resourceId="timestamp-converter"
					/>
				</div>
			</div>
			<div class="tool-field">
				<span class="tool-label">Milliseconds</span>
				<div class="tool-row">
					<code class="tool-code" style="flex:1; padding:9px 10px;">{nowMs || '—'}</code>
					<CopyButton text={() => String(nowMs)} label="Copy" resourceId="timestamp-converter" />
				</div>
			</div>
		</div>
	</div>

	<div class="tool-grid tool-grid--two">
		<div class="tool-panel">
			<div class="tool-panel__head"><span class="tool-panel__label">Timestamp → date</span></div>
			<div class="tool-grid tool-grid--two" style="gap:10px;">
				<div class="tool-field">
					<label for="ts-input">Timestamp</label>
					<input
						id="ts-input"
						class="tool-input"
						bind:value={timestamp}
						inputmode="numeric"
						spellcheck="false"
					/>
				</div>
				<div class="tool-field">
					<label for="ts-unit">Unit</label>
					<select id="ts-unit" class="tool-select" bind:value={unit}>
						<option value="s">Seconds</option>
						<option value="ms">Milliseconds</option>
					</select>
				</div>
			</div>
			<div class="tool-field" style="margin-top:10px;">
				<label for="ts-tz">Custom timezone</label>
				<select id="ts-tz" class="tool-select" bind:value={timezone}>
					{#each zones as zone (zone)}
						<option value={zone}>{zone}</option>
					{/each}
				</select>
			</div>
			{#if timestampDate}
				<div class="tool-stack" style="margin-top:14px;">
					<div class="tool-field">
						<span class="tool-label">UTC (ISO 8601)</span>
						<div class="tool-row">
							<code class="tool-code" style="flex:1; padding:8px 10px; overflow-wrap:anywhere;"
								>{timestampDate.toISOString()}</code
							><CopyButton
								text={timestampDate.toISOString()}
								label="Copy"
								resourceId="timestamp-converter"
							/>
						</div>
					</div>
					<div class="tool-field">
						<span class="tool-label">Local time ({localZone})</span>
						<div class="tool-row">
							<code class="tool-code" style="flex:1; padding:8px 10px;"
								>{formatIn(timestampDate, localZone)}</code
							><CopyButton
								text={formatIn(timestampDate, localZone)}
								label="Copy"
								resourceId="timestamp-converter"
							/>
						</div>
					</div>
					<div class="tool-field">
						<span class="tool-label">Selected timezone ({timezone})</span>
						<div class="tool-row">
							<code class="tool-code" style="flex:1; padding:8px 10px;"
								>{formatIn(timestampDate, timezone)}</code
							><CopyButton
								text={formatIn(timestampDate, timezone)}
								label="Copy"
								resourceId="timestamp-converter"
							/>
						</div>
					</div>
					<p class="tool-status">Relative: {relativeTime(timestampDate)}</p>
				</div>
			{:else}
				<p class="tool-status tool-status--error" style="margin-top:12px;" role="alert">
					Enter a valid numeric timestamp.
				</p>
			{/if}
		</div>

		<div class="tool-panel">
			<div class="tool-panel__head"><span class="tool-panel__label">Date → timestamp</span></div>
			<div class="tool-field">
				<label for="ts-date">Local date and time</label>
				<input
					id="ts-date"
					class="tool-input"
					type="datetime-local"
					step="1"
					bind:value={dateInput}
				/>
			</div>
			{#if dateInputMs !== null}
				<div class="tool-stack" style="margin-top:14px;">
					<div class="tool-field">
						<span class="tool-label">Unix seconds</span>
						<div class="tool-row">
							<code class="tool-code" style="flex:1; padding:8px 10px;"
								>{Math.floor(dateInputMs / 1000)}</code
							><CopyButton
								text={() => String(Math.floor(dateInputMs / 1000))}
								label="Copy"
								resourceId="timestamp-converter"
							/>
						</div>
					</div>
					<div class="tool-field">
						<span class="tool-label">Unix milliseconds</span>
						<div class="tool-row">
							<code class="tool-code" style="flex:1; padding:8px 10px;">{dateInputMs}</code
							><CopyButton
								text={() => String(dateInputMs)}
								label="Copy"
								resourceId="timestamp-converter"
							/>
						</div>
					</div>
					<p class="tool-status">ISO: {new Date(dateInputMs).toISOString()}</p>
				</div>
			{:else}
				<p class="tool-status tool-status--error" style="margin-top:12px;">
					Choose a valid date and time.
				</p>
			{/if}
			<p class="tool-muted" style="margin-top:12px;">
				Datetime-local inputs use your browser’s local timezone. Unix timestamps themselves are
				timezone-independent.
			</p>
		</div>
	</div>
</div>
