<script lang="ts">
	import type { Snippet } from 'svelte';
	import { onMount } from 'svelte';
	import Seo from '$lib/components/seo/Seo.svelte';
	import Breadcrumbs from '$lib/components/resource/Breadcrumbs.svelte';
	import { getService } from '$lib/content/services';
	import {
		absoluteUrl,
		breadcrumbSchema,
		personSchema,
		site,
		webPageSchema,
		webSiteSchema
	} from '$lib/seo';
	import { trackEvent } from '$lib/analytics';

	let { slug, children }: { slug: string; children?: Snippet } = $props();
	const service = $derived(getService(slug));
	const path = $derived(`/services/${slug}`);
	const title = $derived(`${service?.seoTitle ?? 'Service'} | ${site.name}`);
	const description = $derived(service?.seoDescription ?? '');
	const image = $derived(
		service
			? {
					src: service.socialImage,
					width: 1200,
					height: 630,
					alt: `${service.title} — ${site.name}`
				}
			: undefined
	);

	onMount(() => {
		if (service) trackEvent('contact_click', { placement: 'service_view', service: service.slug });
	});

	const schemas = $derived.by(() => {
		if (!service) return [];
		const url = absoluteUrl(path);
		return [
			personSchema(),
			webSiteSchema(),
			webPageSchema({
				type: 'WebPage',
				name: title,
				description,
				path,
				image: absoluteUrl(service.socialImage)
			}),
			{
				'@context': 'https://schema.org',
				'@type': 'Service',
				'@id': `${url}#service`,
				url,
				name: service.shortTitle,
				description: service.description,
				serviceType: service.shortTitle,
				areaServed: { '@type': 'Country', name: 'India' },
				provider: { '@id': `${site.url}/#person` },
				mainEntityOfPage: { '@id': `${url}#webpage` }
			},
			breadcrumbSchema([
				{ name: 'Home', path: '/' },
				{ name: 'Services', path: '/services' },
				{ name: service.title, path }
			])
		];
	});
</script>

{#if service}
	<Seo
		{title}
		{description}
		{path}
		keywords={[
			service.title,
			service.shortTitle,
			...service.technologies,
			'freelance developer Ahmedabad',
			'Bhavya Panchal'
		]}
		{image}
		{schemas}
	/>

	<section class="resource-page">
		<div class="site-container">
			<Breadcrumbs
				items={[
					{ label: 'Home', href: '/' },
					{ label: 'Services', href: '/services' },
					{ label: service.title }
				]}
			/>
			<header class="resource-hero resource-hero--split">
				<div>
					<p class="resource-eyebrow">
						<span class="resource-eyebrow__line" aria-hidden="true"></span>Service · {service.shortTitle}
					</p>
					<h1 class="resource-title">
						{service.title}<span class="gradient-text" aria-hidden="true">.</span>
					</h1>
				</div>
				<p class="resource-lead">{service.description}</p>
			</header>

			<div class="resource-section resource-grid--two service-columns">
				<div class="resource-prose">
					<h2 class="resource-section-title">Problems addressed</h2>
					<ul>
						{#each service.problems as item (item)}<li>{item}</li>{/each}
					</ul>
					<h2 class="resource-section-title">What you get</h2>
					<ul>
						{#each service.deliverables as item (item)}<li>{item}</li>{/each}
					</ul>
				</div>
				<div class="resource-prose">
					<h2 class="resource-section-title">Engineering approach</h2>
					<ol>
						{#each service.approach as item (item)}<li>{item}</li>{/each}
					</ol>
					<h2 class="resource-section-title">Technologies</h2>
					<div class="resource-tags">
						{#each service.technologies as tech (tech)}<span class="resource-tag">{tech}</span
							>{/each}
					</div>
				</div>
			</div>

			{@render children?.()}

			<section class="resource-section" aria-labelledby="service-work-title">
				<div class="resource-section-head">
					<h2 id="service-work-title" class="resource-section-title">Relevant work</h2>
				</div>
				<div class="resource-link-list">
					{#each service.relatedWork as work (work.href)}
						<a class="resource-link-row" href={work.href}>
							<span
								><span class="resource-link-row__title">{work.title}</span><br /><span
									class="tool-muted">{work.note}</span
								></span
							>
							<span class="resource-link-row__meta">Case study →</span>
						</a>
					{/each}
				</div>
			</section>

			{#if service.faq.length}
				<section class="resource-section" aria-labelledby="service-faq-title">
					<div class="resource-section-head">
						<h2 id="service-faq-title" class="resource-section-title">Questions</h2>
					</div>
					<div class="tool-faq">
						{#each service.faq as item (item.question)}
							<details>
								<summary>{item.question}</summary>
								<p>{item.answer}</p>
							</details>
						{/each}
					</div>
				</section>
			{/if}

			<section class="resource-section resource-section--tight">
				<div class="service-cta">
					<div>
						<p class="resource-section-kicker">Start a conversation</p>
						<h2 class="resource-section-title">Have a project in mind?</h2>
					</div>
					<a class="tool-btn tool-btn--primary" href="/contact">Contact Bhavya</a>
				</div>
			</section>
		</div>
	</section>
{/if}

<style>
	.service-columns {
		align-items: start;
	}
	.service-columns :global(h2:not(:first-child)) {
		margin-top: 30px;
	}
	.service-cta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 18px;
		padding: 22px 24px;
		border: 1px solid var(--border);
		border-radius: 14px;
		background: color-mix(in srgb, var(--surface) 45%, transparent);
	}
</style>
