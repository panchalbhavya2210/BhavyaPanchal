export type NavItem = {
	label: string;
	href: string;
};

/** Primary navigation. Resources groups tools, snippets, guides, lab and bookmarks. */
export const primaryNavigation: NavItem[] = [
	{ label: 'Home', href: '/' },
	{ label: 'Work', href: '/work' },
	{ label: 'About', href: '/about' },
	{ label: 'Experience', href: '/experience' },
	{ label: 'Blog', href: '/blog' },
	{ label: 'Resources', href: '/resources' },
	{ label: 'Contact', href: '/contact' }
];

/**
 * Home is active only at "/"; section routes remain active on nested paths
 * such as /work/recruitment-platform. Trailing slashes are tolerated.
 */
export function isNavItemActive(href: string, pathname: string): boolean {
	const normalize = (value: string) => (value.length > 1 ? value.replace(/\/+$/, '') : value);
	const current = normalize(pathname || '/');
	const target = normalize(href);
	if (target === '/') return current === '/';
	return current === target || current.startsWith(`${target}/`);
}
