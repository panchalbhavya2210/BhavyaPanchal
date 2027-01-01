export type AnalyticsEvent =
	| 'tool_open'
	| 'tool_action'
	| 'tool_copy'
	| 'tool_download'
	| 'snippet_copy'
	| 'guide_view'
	| 'experiment_open'
	| 'resource_favorite'
	| 'site_search'
	| 'resume_download'
	| 'contact_click'
	| 'external_link_click';

type SafeParams = Record<string, string | number | boolean | undefined>;

/**
 * Send a small, privacy-safe GA4 event. Never pass inputs, outputs, search
 * queries, tokens, uploaded files or personal information here.
 */
export function trackEvent(name: AnalyticsEvent, params: SafeParams = {}): void {
	if (typeof window === 'undefined') return;
	const w = window as unknown as { gtag?: (...args: unknown[]) => void };
	if (typeof w.gtag !== 'function') return;
	const safe: Record<string, string | number | boolean> = {};
	for (const [key, value] of Object.entries(params)) {
		if (value !== undefined && /^[a-z0-9_]+$/i.test(key)) safe[key] = value;
	}
	w.gtag('event', name, safe);
}
