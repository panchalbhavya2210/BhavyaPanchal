<script lang="ts">
	import CopyButton from '$lib/components/resource/CopyButton.svelte';
	import { downloadText } from '$lib/tools/format';
	import { trackEvent } from '$lib/analytics';

	type Group = { id: string; userAgent: string; allow: string[]; disallow: string[] };
	const ruleTypes: readonly ('allow' | 'disallow')[] = ['allow', 'disallow'];

	let groups = $state<Group[]>([{ id: 'main', userAgent: '*', allow: ['/'], disallow: ['/api/'] }]);
	let sitemap = $state('https://www.bhavyapanchal.in/sitemap.xml');
	let newRule = $state<Record<string, string>>({});

	function newId() {
		return Math.random().toString(36).slice(2, 8);
	}

	function addGroup() {
		groups = [...groups, { id: newId(), userAgent: '*', allow: [], disallow: [] }];
	}

	function removeGroup(id: string) {
		if (groups.length <= 1) return;
		groups = groups.filter((group) => group.id !== id);
	}

	function addRule(groupId: string, type: 'allow' | 'disallow') {
		const value = (newRule[groupId + type] ?? '').trim();
		if (!value) return;
		groups = groups.map((group) =>
			group.id === groupId ? { ...group, [type]: [...group[type], value] } : group
		);
		newRule = { ...newRule, [groupId + type]: '' };
	}

	function removeRule(groupId: string, type: 'allow' | 'disallow', index: number) {
		groups = groups.map((group) =>
			group.id === groupId ? { ...group, [type]: group[type].filter((_, i) => i !== index) } : group
		);
	}

	const validation = $derived.by(() => {
		const errors: string[] = [];
		const warnings: string[] = [];
		const seenAgents: string[] = [];
		groups.forEach((group, index) => {
			const agent = group.userAgent.trim();
			if (!agent) errors.push(`Group ${index + 1}: user-agent cannot be empty.`);
			if (seenAgents.includes(agent.toLowerCase()))
				warnings.push(`Group ${index + 1}: duplicate user-agent "${agent}".`);
			seenAgents.push(agent.toLowerCase());
			for (const rule of [...group.allow, ...group.disallow]) {
				if (!rule.startsWith('/') && !rule.startsWith('*'))
					errors.push(`Rule "${rule}" should start with / or *.`);
				if (/\s/.test(rule)) errors.push(`Rule "${rule}" cannot contain spaces.`);
			}
			const blocksAll = group.disallow.some((rule) => rule === '/' || rule === '/*');
			const allowsRoot = group.allow.some((rule) => rule === '/' || rule === '/*');
			if (blocksAll && !allowsRoot)
				warnings.push(
					`Group "${agent || 'empty'}" disallows the whole site (/). This can make the site uncrawlable.`
				);
		});
		if (sitemap.trim() && !/^https?:\/\//i.test(sitemap.trim()))
			errors.push('Sitemap must be an absolute http(s) URL.');
		return { errors, warnings };
	});

	const output = $derived.by(() => {
		const blocks = groups.map((group) => {
			const lines = [
				`User-agent: ${group.userAgent.trim() || '*'}`,
				...group.allow.map((rule) => `Allow: ${rule}`),
				...group.disallow.map((rule) => `Disallow: ${rule}`)
			];
			return lines.join('\n');
		});
		if (sitemap.trim()) blocks.push(`Sitemap: ${sitemap.trim()}`);
		return blocks.join('\n\n') + '\n';
	});

	function loadExample(name: string) {
		if (name === 'public') {
			groups = [{ id: newId(), userAgent: '*', allow: ['/'], disallow: ['/api/'] }];
			sitemap = 'https://www.bhavyapanchal.in/sitemap.xml';
		} else if (name === 'allow-all') {
			groups = [{ id: newId(), userAgent: '*', allow: ['/'], disallow: [] }];
			sitemap = '';
		} else if (name === 'block-all') {
			groups = [{ id: newId(), userAgent: '*', allow: [], disallow: ['/'] }];
			sitemap = '';
		} else {
			groups = [
				{ id: newId(), userAgent: 'Googlebot', allow: ['/'], disallow: [] },
				{ id: newId(), userAgent: 'Bingbot', allow: ['/'], disallow: [] }
			];
			sitemap = 'https://www.bhavyapanchal.in/sitemap.xml';
		}
	}

	function download() {
		downloadText(output, 'robots.txt', 'text/plain;charset=utf-8');
		trackEvent('tool_download', { tool: 'robots-generator', action: 'download' });
	}
</script>

<div class="tool-workspace">
	<div class="tool-grid tool-grid--two">
		<div class="tool-panel">
			<div class="tool-panel__head">
				<span class="tool-panel__label">Crawler groups</span>
				<div class="tool-row">
					<button type="button" class="tool-btn tool-btn--sm" onclick={addGroup}>Add group</button>
				</div>
			</div>
			<div class="tool-row" style="margin-bottom:12px;">
				<span class="tool-muted">Examples:</span>
				<button
					type="button"
					class="tool-btn tool-btn--sm tool-btn--ghost"
					onclick={() => loadExample('public')}>Public site</button
				>
				<button
					type="button"
					class="tool-btn tool-btn--sm tool-btn--ghost"
					onclick={() => loadExample('allow-all')}>Allow all</button
				>
				<button
					type="button"
					class="tool-btn tool-btn--sm tool-btn--ghost"
					onclick={() => loadExample('block-all')}>Block all</button
				>
				<button
					type="button"
					class="tool-btn tool-btn--sm tool-btn--ghost"
					onclick={() => loadExample('agents')}>Googlebot + Bingbot</button
				>
			</div>

			<div class="tool-stack">
				{#each groups as group, index (group.id)}
					<div class="tool-panel" style="padding:12px;">
						<div class="tool-field">
							<label for={`agent-${group.id}`}>User-agent group {index + 1}</label>
							<div class="tool-row">
								<input
									id={`agent-${group.id}`}
									class="tool-input"
									value={group.userAgent}
									oninput={(event) =>
										(groups = groups.map((g) =>
											g.id === group.id ? { ...g, userAgent: event.currentTarget.value } : g
										))}
									placeholder="* or Googlebot"
									spellcheck="false"
								/>
								<button
									type="button"
									class="tool-btn tool-btn--sm tool-btn--ghost tool-btn--danger"
									onclick={() => removeGroup(group.id)}
									disabled={groups.length <= 1}>Remove</button
								>
							</div>
						</div>

						{#each ruleTypes as type (type)}
							<div style="margin-top:10px;">
								<p class="tool-panel__label" style="margin-bottom:6px;">
									{type} ({group[type].length})
								</p>
								<div class="tool-row">
									{#each group[type] as rule, ruleIndex (rule + ruleIndex)}
										<span class="resource-tag" style="padding:6px 9px;">
											{rule}
											<button
												type="button"
												class="og-inline-remove"
												onclick={() => removeRule(group.id, type, ruleIndex)}
												aria-label={`Remove ${type} rule ${rule}`}>×</button
											>
										</span>
									{/each}
								</div>
								<div class="tool-row" style="margin-top:6px;">
									<input
										class="tool-input tool-input--sm"
										style="flex:1;"
										placeholder={type === 'allow' ? '/public/' : '/api/'}
										value={newRule[group.id + type] ?? ''}
										oninput={(event) =>
											(newRule = { ...newRule, [group.id + type]: event.currentTarget.value })}
										onkeydown={(event) => {
											if (event.key === 'Enter') {
												event.preventDefault();
												addRule(group.id, type);
											}
										}}
										spellcheck="false"
									/>
									<button
										type="button"
										class="tool-btn tool-btn--sm tool-btn--ghost"
										onclick={() => addRule(group.id, type)}>Add {type}</button
									>
								</div>
							</div>
						{/each}
					</div>
				{/each}
				<div class="tool-field">
					<label for="robots-sitemap">Sitemap URL (optional)</label>
					<input
						id="robots-sitemap"
						class="tool-input"
						bind:value={sitemap}
						placeholder="https://example.com/sitemap.xml"
						spellcheck="false"
					/>
				</div>
			</div>
		</div>

		<div class="tool-stack">
			<div class="tool-panel">
				<div class="tool-panel__head">
					<span class="tool-panel__label">Generated robots.txt</span>
					<div class="tool-row">
						<CopyButton text={output} label="Copy" resourceId="robots-generator" />
						<button type="button" class="tool-btn tool-btn--sm tool-btn--ghost" onclick={download}
							>Download</button
						>
					</div>
				</div>
				{#if validation.errors.length}
					<div class="tool-status tool-status--error" role="alert">
						{#each validation.errors as item (item)}<div>{item}</div>{/each}
					</div>
				{/if}
				{#if validation.warnings.length}
					<div class="tool-status tool-status--warning" style="margin-top:8px;">
						{#each validation.warnings as item (item)}<div>{item}</div>{/each}
					</div>
				{/if}
				<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
				<pre class="tool-output" tabindex="0" style="margin-top:10px;">{output}</pre>
				<p class="tool-notice" style="margin-top:12px;">
					robots.txt guides cooperative crawlers. It does <strong>not</strong> guarantee a page is
					removed from search results or prevent other sites from linking to it. Use authentication
					or <code>noindex</code> when content must stay out of the index.
				</p>
			</div>
		</div>
	</div>
</div>

<style>
	.og-inline-remove {
		margin-left: 4px;
		border: 0;
		background: transparent;
		color: inherit;
		cursor: pointer;
		font-size: 13px;
		line-height: 1;
	}
</style>
