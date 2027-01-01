export type LegalSection = {
	id: string;
	title: string;
	paragraphs: readonly string[];
	points?: readonly string[];
};

export const privacyPolicyPage = {
	eyebrow: 'Legal',
	title: 'Privacy policy',
	description:
		'What this website currently does with data, what runs locally in your browser and which third parties are involved.',
	lastUpdated: '2027-01-01',
	reviewNote:
		'This policy reflects the implemented website behaviour as of the update date. It is plain-language operational documentation and should be reviewed for your jurisdiction before relying on it as formal legal advice.',
	sections: [
		{
			id: 'summary',
			title: 'Summary',
			paragraphs: [
				'This is a personal portfolio and developer resource website. There are no user accounts, newsletters or paid subscriptions.',
				'Developer tools and most interactive features run locally in your browser. Tool inputs such as JSON, JWTs, uploaded images or SVG files are not sent to this website’s server.'
			]
		},
		{
			id: 'analytics',
			title: 'Analytics',
			paragraphs: [
				'The site uses a single Google Analytics 4 property (G-LQJDCQ1ZPR). The analytics script is deferred and is loaded only after your first interaction or a short delay after load.',
				'Analytics is used to understand aggregate page usage. Tool inputs, search queries, tokens, uploaded files, JSON payloads, contact form contents and personal information are never sent as analytics event parameters.'
			],
			points: [
				'Safe event metadata may include a resource identifier (such as a tool slug), category or action type.',
				'Google Analytics may set cookies or process technical request data according to Google’s own policies.'
			]
		},
		{
			id: 'local-storage',
			title: 'Local storage',
			paragraphs: [
				'The site stores a small set of preferences in your browser’s localStorage: theme/palette setup, locally saved resource identifiers (tools, snippets and guides), and recently used tool identifiers.',
				'No tool input, output, token, uploaded file or search query is stored in localStorage. Saved and recent identifiers remain on your device and can be cleared in the interface or by clearing site data.'
			]
		},
		{
			id: 'developer-tools',
			title: 'Developer tools and uploaded files',
			paragraphs: [
				'JSON formatting, JWT decoding, colour calculations, cron calculation, SVG optimization, image compression/conversion/resizing, Markdown preview, text diffs and other utilities process data in your browser.',
				'Images and SVG files selected in browser tools are read locally using browser APIs. They are not uploaded to a server. Temporary object URLs are revoked after use.'
			]
		},
		{
			id: 'contact',
			title: 'Contact forms and email',
			paragraphs: [
				'Contact forms send the name, email address, inquiry type and message you submit to a serverless endpoint that delivers email through Zoho Mail SMTP.',
				'Messages are used to respond to your inquiry. Do not send sensitive personal, financial or confidential information through the contact form.',
				'The current contact form uses a honeypot field for basic spam reduction. Cloudflare Turnstile is not currently loaded on the site.'
			]
		},
		{
			id: 'third-parties',
			title: 'Third-party services and links',
			paragraphs: [
				'The site is hosted on Vercel, which processes technical request data such as IP address, headers and access logs to deliver and protect the website.',
				'External links (for example GitHub, LinkedIn and bookmarks) lead to third-party websites with their own privacy policies. The site does not embed third-party tracking widgets.'
			]
		},
		{
			id: 'retention',
			title: 'Data retention and choices',
			paragraphs: [
				'Contact emails remain in the owner’s mailbox for as long as needed to handle the inquiry, unless deleted earlier.',
				'You can block analytics by using a browser content blocker or privacy setting, and you can clear locally saved preferences in your browser settings.'
			]
		},
		{
			id: 'contact-owner',
			title: 'Contact',
			paragraphs: ['Questions about this policy can be sent to panchalbhavya2210@gmail.com.']
		}
	] satisfies readonly LegalSection[]
} as const;

export const termsPage = {
	eyebrow: 'Legal',
	title: 'Terms of use',
	description:
		'Plain-language terms for using the portfolio, developer tools, guides, snippets and external resources on this website.',
	lastUpdated: '2027-01-01',
	reviewNote:
		'These terms describe the practical use of the site and its resources. They are not formal legal advice and should be reviewed before relying on them as a contract.',
	sections: [
		{
			id: 'use-of-site',
			title: 'Using this site',
			paragraphs: [
				'This website provides a personal portfolio, developer utilities, code snippets, guides, experiments and curated external links. You may use the public resources for learning and development work.',
				'Do not attempt to disrupt the site, abuse the contact endpoint or use the site in a way that violates applicable law.'
			]
		},
		{
			id: 'tools-and-limitations',
			title: 'Developer tools and information',
			paragraphs: [
				'Tools and calculators are provided for convenience and educational use. They may contain limitations and should be verified before being used for critical work.',
				'Code snippets, guides and technical explanations are written carefully but are provided without any warranty of fitness for a particular purpose. You are responsible for testing code in your own environment.'
			]
		},
		{
			id: 'content-ownership',
			title: 'Content and linking',
			paragraphs: [
				'Portfolio text, branding and original visuals belong to Bhavya Panchal unless otherwise stated. You may quote short excerpts with attribution and link to pages on this site.',
				'Do not republish the site or its content wholesale as your own. Third-party names, trademarks and external resources remain the property of their respective owners.'
			]
		},
		{
			id: 'external-resources',
			title: 'External resources',
			paragraphs: [
				'Links to external websites, documentation and tools are provided for reference. External sites are not controlled by this website and may change or become unavailable.',
				'Bookmarks and related resources are not paid placements or endorsements unless explicitly stated.'
			]
		},
		{
			id: 'changes-and-contact',
			title: 'Changes and contact',
			paragraphs: [
				'These terms and the site’s features may change over time. The update date at the top of this page records the latest revision.',
				'Questions can be sent to panchalbhavya2210@gmail.com.'
			]
		}
	] satisfies readonly LegalSection[]
} as const;
