<script lang="ts">
	import { onMount } from 'svelte';
	import Bookmark from '@lucide/svelte/icons/bookmark';
	import { trackEvent } from '$lib/analytics';
	import { isFavorite, subscribeStorage, toggleFavorite, type FavoriteKind } from '$lib/storage';

	let {
		kind,
		slug,
		compact = false
	}: { kind: FavoriteKind; slug: string; compact?: boolean } = $props();

	let saved = $state(false);

	onMount(() => {
		saved = isFavorite(kind, slug);
		return subscribeStorage(() => {
			saved = isFavorite(kind, slug);
		});
	});

	function toggle() {
		saved = toggleFavorite(kind, slug);
		trackEvent('resource_favorite', { resource: slug, resource_type: kind, active: saved });
	}
</script>

<button
	type="button"
	class="favorite-button"
	aria-pressed={saved}
	aria-label={saved ? `Remove ${slug} from saved resources` : `Save ${slug} to local favourites`}
	onclick={toggle}
>
	<Bookmark size={13} strokeWidth={1.8} aria-hidden="true" fill={saved ? 'currentColor' : 'none'} />
	{#if !compact}
		<span>{saved ? 'Saved' : 'Save'}</span>
	{/if}
</button>
