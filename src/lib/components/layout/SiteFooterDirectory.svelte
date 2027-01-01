<script lang="ts">
	const groups = [
		{
			title: 'Explore',
			links: [
				{ label: 'Work', href: '/work' },
				{ label: 'Experience', href: '/experience' },
				{ label: 'Services', href: '/services' },
				{ label: 'Résumé', href: '/resume' }
			]
		},
		{
			title: 'Resources',
			links: [
				{ label: 'Tools', href: '/tools' },
				{ label: 'Snippets', href: '/snippets' },
				{ label: 'Guides', href: '/guides' },
				{ label: 'Blog', href: '/blog' },
				{ label: 'Bookmarks', href: '/bookmarks' }
			]
		},
		{
			title: 'Connect',
			links: [
				{ label: 'GitHub', href: 'https://github.com/panchalbhavya2210', external: true },
				{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/bhavyapanchal', external: true },
				{ label: 'Email', href: 'mailto:panchalbhavya2210@gmail.com' },
				{ label: 'RSS', href: '/rss.xml' }
			]
		},
		{
			title: 'Legal',
			links: [
				{ label: 'Privacy', href: '/privacy-policy' },
				{ label: 'Terms', href: '/terms' },
				{ label: 'Sitemap', href: '/sitemap' }
			]
		}
	];
</script>

<nav class="footer-directory" aria-label="Site directory">
	{#each groups as group (group.title)}
		<div class="footer-directory__group">
			<h3>{group.title}</h3>
			<div class="footer-directory__links">
				{#each group.links as link (link.href)}
					<a
						href={link.href}
						target={link.external ? '_blank' : undefined}
						rel={link.external ? 'noopener noreferrer' : undefined}
						>{link.label}{#if link.external}<span class="visually-hidden">
								(opens in a new tab)</span
							>{/if}</a
					>
				{/each}
			</div>
		</div>
	{/each}
</nav>
