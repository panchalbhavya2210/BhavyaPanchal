<script lang="ts">
	import Seo from '$lib/components/seo/Seo.svelte';
	import Breadcrumbs from '$lib/components/resource/Breadcrumbs.svelte';
	import { services, servicesOverview } from '$lib/content/services';
	import {
		absoluteUrl,
		breadcrumbSchema,
		personSchema,
		site,
		webPageSchema,
		webSiteSchema
	} from '$lib/seo';

	const title = `Services — Freelance React & Full-Stack Development | ${site.name}`;
	const description =
		'Freelance React development, full-stack web applications and website performance optimization by Bhavya Panchal in Ahmedabad and remotely.';
	const path = '/services';

	const collectionSchema = {
		...webPageSchema({ type: 'CollectionPage', name: title, description, path }),
		about: { '@id': `${site.url}/#person` },
		mainEntity: {
			'@type': 'ItemList',
			itemListOrder: 'https://schema.org/ItemListOrderAscending',
			numberOfItems: services.length,
			itemListElement: services.map((service, index) => ({
				'@type': 'ListItem',
				position: index + 1,
				name: service.title,
				url: absoluteUrl(`/services/${service.slug}`)
			}))
		}
	};
</script>

<Seo
	{title}
	{description}
	{path}
	keywords={[
		'freelance developer Ahmedabad',
		'React developer Ahmedabad',
		'full-stack developer Ahmedabad',
		'TypeScript developer',
		'website performance optimization',
		'Bhavya Panchal'
	]}
	image={{
		src: '/og/pages/services.png',
		width: 1200,
		height: 630,
		alt: `Services by ${site.name}`
	}}
	schemas={[
		personSchema(),
		webSiteSchema(),
		collectionSchema,
		breadcrumbSchema([
			{ name: 'Home', path: '/' },
			{ name: 'Services', path: '/services' }
		])
	]}
/>

<section class="resource-page">
	<div class="site-container">
		<Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Services' }]} />
		<header class="resource-hero resource-hero--split">
			<div>
				<p class="resource-eyebrow">
					<span class="resource-eyebrow__line" aria-hidden="true"></span>{servicesOverview.eyebrow}
				</p>
				<h1 class="resource-title">
					{servicesOverview.title}<span class="gradient-text" aria-hidden="true">.</span>
				</h1>
			</div>
			<p class="resource-lead">{servicesOverview.description}</p>
		</header>

		<p class="tool-notice" style="margin-top:14px;">{servicesOverview.note}</p>

		<div class="resource-grid service-list resource-section">
			{#each services as service, index (service.slug)}
				<a class="resource-index-link resource-index-item" href={`/services/${service.slug}`}>
					<div class="resource-index-meta">
						<span>{String(index + 1).padStart(2, '0')}</span><span>Service</span>
					</div>
					<div>
						<h2 class="resource-index-title">{service.title}</h2>
						<p class="resource-index-desc">{service.shortDescription}</p>
						<div class="resource-tags" style="margin-top:12px;">
							{#each service.technologies.slice(0, 5) as tech (tech)}<span class="resource-tag"
									>{tech}</span
								>{/each}
						</div>
					</div>
				</a>
			{/each}
		</div>

		<section class="resource-section resource-section--tight">
			<div class="service-cta">
				<div>
					<p class="resource-section-kicker">Next step</p>
					<h2 class="resource-section-title">Tell me about the project</h2>
					<p class="resource-lead" style="margin-top:8px; font-size:16px;">
						Share the problem, scope and timeline. I usually reply by email.
					</p>
				</div>
				<a class="tool-btn tool-btn--primary" href="/contact">{servicesOverview.ctaLabel}</a>
			</div>
		</section>
	</div>
</section>

<style>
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
