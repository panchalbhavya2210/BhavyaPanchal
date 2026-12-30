export type SectionId = 'overview' | 'problem' | 'design-decisions' | 'architecture' | 'lessons';

export type CaseStudySectionDef = {
	id: SectionId;
	label: string;
};

export const caseStudySections: readonly CaseStudySectionDef[] = [
	{ id: 'overview', label: 'Overview' },
	{ id: 'problem', label: 'The problem' },
	{ id: 'design-decisions', label: 'Design decisions' },
	{ id: 'architecture', label: 'Architecture' },
	{ id: 'lessons', label: 'Lessons' }
] as const;

export type CaseStudySection = {
	title: string;
	paragraphs: readonly string[];
	points?: readonly string[];
};

export type CaseStudyHeroOverride = {
	alt: string;
	width: number;
	height: number;
	avif: string;
	webp: string;
};

export type CaseStudyContent = {
	number: string;
	kind: string;
	summary: string;
	meta: readonly { label: string; value: string }[];
	keywords: readonly string[];
	seoDescription: string;
	hero?: CaseStudyHeroOverride;
	sections: Record<SectionId, CaseStudySection>;
};

import { workPage } from './work';

export const caseStudies: Record<string, CaseStudyContent> = {
	wallnut: {
		number: '01',
		kind: 'Personal project',
		summary: "I built an Android app to track my spending across accounts, even when I'm offline.",
		meta: [
			{ label: 'Role', value: 'Design & development' },
			{ label: 'Platform', value: 'Android' },
			{ label: 'Stack', value: 'React Native, Expo, SQLite' }
		],
		keywords: [
			'Wallnut',
			'offline finance app',
			'Android expense tracker',
			'React Native',
			'Expo',
			'SQLite',
			'local-first app'
		],
		seoDescription:
			'Wallnut case study — an offline-first Android app for tracking spending across accounts, built with React Native, Expo and SQLite by Bhavya Panchal.',
		hero: {
			alt: 'Wallnut app screens showing a total balance of ₹42,850, a monthly spending chart and a transaction list on two Android phones.',
			width: 941,
			height: 644,
			avif: '/images/work/wallnut-case.avif',
			webp: '/images/work/wallnut-case.webp'
		},
		sections: {
			overview: {
				title: 'Overview',
				paragraphs: [
					'Wallnut is an offline-first personal finance app for Android. It brings balances, spending trends and transaction history into one calm, private interface that keeps working without a connection.',
					'The app is designed around quick daily check-ins: open it, see where your money stands and understand where it went.'
				]
			},
			problem: {
				title: 'The problem',
				paragraphs: [
					'Tracking spending across accounts usually depends on cloud services, bank sync and a steady internet connection. I wanted a simpler way to record and review expenses reliably without sending personal financial data to a third party.',
					'Existing apps often bury the essentials under dashboards and categories. The goal was a focused tool that still makes monthly patterns visible.'
				]
			},
			'design-decisions': {
				title: 'Design decisions',
				paragraphs: [
					'The home screen leads with the total balance in a high-contrast card, followed by a monthly trend chart and recent expenses. A dedicated transactions screen groups entries by category with clear amounts and timestamps.',
					'Soft tinted category icons keep the list scannable without adding visual noise, while the purple accent ties the balance card and chart together.'
				],
				points: [
					'Balance, chart and recent activity in one glanceable flow',
					'Category icons and consistent amounts for fast scanning',
					'Quiet surface colours so the numbers stay the focus'
				]
			},
			architecture: {
				title: 'Architecture',
				paragraphs: [
					'Built with React Native and Expo for a single Android codebase. SQLite stores accounts, categories and transactions locally, so reads and writes happen on-device and the UI stays usable offline.',
					'The data layer is kept separate from screens so new views can read the same local records without duplicating logic.'
				]
			},
			lessons: {
				title: 'Lessons',
				paragraphs: [
					'Designing offline-first makes the app fast and predictable. Keeping financial interfaces readable at a glance matters as much as the storage layer behind them.',
					'I came away with a stronger appreciation for local-first data modelling and for designing features around the moment a person opens the app.'
				]
			}
		}
	},
	'ats-platform': {
		number: '02',
		kind: 'Recruitment platform',
		summary:
			'I built a recruitment platform that helps hiring teams track candidates, interviews and offers in one shared pipeline.',
		meta: [
			{ label: 'Role', value: 'Full-stack development' },
			{ label: 'Platform', value: 'Web' },
			{ label: 'Stack', value: 'React, TypeScript, Node.js' }
		],
		keywords: [
			'ATS Platform',
			'recruitment software',
			'hiring pipeline',
			'recruiting dashboard',
			'candidate tracking',
			'React',
			'TypeScript'
		],
		seoDescription:
			'ATS Platform case study — a recruitment management platform that helps hiring teams track candidates, interviews and offers in a shared pipeline.',
		sections: {
			overview: {
				title: 'Overview',
				paragraphs: [
					'ATS Platform is a recruitment management workspace for recruiters, candidates and consultants. It gives every open role a visual pipeline so the team can see where each candidate stands without digging through spreadsheets or email threads.',
					'The product centres on a hiring dashboard that moves applications from first review through interview and offer.'
				]
			},
			problem: {
				title: 'The problem',
				paragraphs: [
					'Hiring teams often juggle applications across inboxes, spreadsheets and messaging tools. The challenge was to replace that patchwork with one board that keeps candidate stages visible and makes hand-offs between recruiters and hiring managers straightforward.'
				]
			},
			'design-decisions': {
				title: 'Design decisions',
				paragraphs: [
					'The pipeline uses kanban-style columns for stages such as Applied, In Review, Interview and Offer, with compact candidate cards showing role and current status.',
					'A calm light interface with colour-coded stage accents keeps scanning fast, while navigation stays minimal so the pipeline remains the focus.'
				],
				points: [
					'Stage columns with visible counts for each step',
					'Compact candidate cards with role and status context',
					'Clear primary navigation across jobs, candidates, pipeline and reports'
				]
			},
			architecture: {
				title: 'Architecture',
				paragraphs: [
					'The dashboard is built as a responsive web app with reusable components for columns, candidate cards and stage summaries. Data is organised around roles and applications so views stay consistent as candidates move between stages.'
				]
			},
			lessons: {
				title: 'Lessons',
				paragraphs: [
					'A pipeline works best when state changes are obvious and the interface stays out of the way. Building this project reinforced the value of clear data states and reusable UI components in recruitment tools.'
				]
			}
		}
	},
	kreonow: {
		number: '03',
		kind: 'Content platform',
		summary:
			'I built a content publishing workspace that lets writers draft, organise and schedule posts in a focused editor.',
		meta: [
			{ label: 'Role', value: 'Full-stack development' },
			{ label: 'Platform', value: 'Web' },
			{ label: 'Stack', value: 'SvelteKit, TypeScript, Headless CMS' }
		],
		keywords: [
			'KreoNow',
			'content publishing platform',
			'blog editor',
			'writing workspace',
			'publishing workflow',
			'headless CMS',
			'SvelteKit'
		],
		seoDescription:
			'KreoNow case study — a content publishing workspace for drafting, organising and scheduling posts in a focused editor, built by Bhavya Panchal.',
		sections: {
			overview: {
				title: 'Overview',
				paragraphs: [
					'KreoNow is a content publishing platform for planning, writing and managing articles. It combines a distraction-free editor with a simple publishing workflow so a small team can move from first draft to scheduled post without leaving one workspace.'
				]
			},
			problem: {
				title: 'The problem',
				paragraphs: [
					'Publishing regularly means managing drafts, tags, media and schedules across several tools. The goal was to give writers a calm editing surface while keeping post status and publishing details easy to find.'
				]
			},
			'design-decisions': {
				title: 'Design decisions',
				paragraphs: [
					'Text formatting stays close to the selection with a compact toolbar, while a side panel groups status, publish date and tags.',
					'The layout keeps the writing canvas dominant, uses warm neutral surfaces with a coral accent for primary actions, and makes draft state clear at a glance.'
				],
				points: [
					'Writing canvas first, with formatting kept close',
					'Publishing details grouped beside the draft',
					'Draft, published and scheduled counts in the sidebar'
				]
			},
			architecture: {
				title: 'Architecture',
				paragraphs: [
					'The interface is a component-driven web app with a decoupled content model: posts, tags, media and publishing state flow through one content layer so the editor and post lists stay in sync.',
					'The layout is responsive and adapts cleanly to tablet and mobile.'
				]
			},
			lessons: {
				title: 'Lessons',
				paragraphs: [
					'A good editor is mostly about restraint — fewer controls, clear hierarchy and predictable status states. This project sharpened my approach to content modelling and editor UX.'
				]
			}
		}
	},
	'delivery-planner': {
		number: '04',
		kind: 'Logistics tool',
		summary:
			'I built a logistics planning dashboard that turns a list of deliveries into a clear, optimised route on a map.',
		meta: [
			{ label: 'Role', value: 'Design & development' },
			{ label: 'Platform', value: 'Web' },
			{ label: 'Stack', value: 'React, TypeScript, Mapping APIs' }
		],
		keywords: [
			'Delivery Planner',
			'route planning dashboard',
			'logistics software',
			'delivery route map',
			'dispatch planning',
			'React',
			'TypeScript'
		],
		seoDescription:
			'Delivery Planner case study — a logistics planning dashboard pairing an optimised delivery route on a map with a clear stop-by-stop itinerary.',
		sections: {
			overview: {
				title: 'Overview',
				paragraphs: [
					'Delivery Planner is a route-planning interface for dispatchers and drivers. It pairs a step-by-step delivery plan with a map view so stops, route order and timing can be understood together before a shift begins.'
				]
			},
			problem: {
				title: 'The problem',
				paragraphs: [
					'Planning multiple stops manually is slow and error-prone. Dispatchers need to see a route’s shape and stop order quickly, then adjust plans without losing track of each delivery.'
				]
			},
			'design-decisions': {
				title: 'Design decisions',
				paragraphs: [
					'The screen splits into a control panel on the left and a full-bleed map on the right. The schedule lists the depot, stops and arrival times in a compact vertical timeline, while numbered stops on the map match route legs.',
					'A single strong blue accent identifies active controls and the route line.'
				],
				points: [
					'Plan, routes and stops organised as top-level views',
					'One-tap optimize route action with daily distance summary',
					'Timeline and map share the same stop order'
				]
			},
			architecture: {
				title: 'Architecture',
				paragraphs: [
					'The planner is structured as a map-centric web app: stop data drives both the itinerary list and map markers from the same route model, so reordering stops updates the view consistently.',
					'The layout is responsive with the plan panel docking above the map on narrow screens.'
				]
			},
			lessons: {
				title: 'Lessons',
				paragraphs: [
					'Map interfaces need strong visual hierarchy so data never fights the geography. Building this sharpened my sense of spatial UI, state synchronisation and compact control panels.'
				]
			}
		}
	},
	sourcein: {
		number: '05',
		kind: 'Corporate website',
		summary:
			'I designed and built a corporate website that communicates a sourcing company’s capability with a clear, confident first impression.',
		meta: [
			{ label: 'Role', value: 'Frontend development' },
			{ label: 'Platform', value: 'Web' },
			{ label: 'Stack', value: 'Next.js, TypeScript, Tailwind CSS' }
		],
		keywords: [
			'SourceIN',
			'corporate website',
			'sourcing company website',
			'business website design',
			'Next.js',
			'TypeScript',
			'responsive web design'
		],
		seoDescription:
			'SourceIN case study — a corporate website for a sourcing and business growth company, designed for clarity and built with Next.js and TypeScript.',
		sections: {
			overview: {
				title: 'Overview',
				paragraphs: [
					'SourceIN is a corporate website for a sourcing and business growth company. The site introduces services, industries and company information through a concise narrative and strong hero imagery.'
				]
			},
			problem: {
				title: 'The problem',
				paragraphs: [
					'The company needed a credible digital home that quickly explains what it does and makes it easy for prospective clients to get in touch. The challenge was communicating a broad service offering without overwhelming visitors.'
				]
			},
			'design-decisions': {
				title: 'Design decisions',
				paragraphs: [
					'The home page leads with a bold typographic statement — Talent. Technology. Business Growth. — paired with architecture photography.',
					'A deep blue palette communicates trust, while a small coral accent adds energy to calls to action and links.'
				],
				points: [
					'Confident hero statement with a single primary action',
					'Simple top-level navigation for solutions, industries and company',
					'Deep blue palette with restrained coral accents'
				]
			},
			architecture: {
				title: 'Architecture',
				paragraphs: [
					'The site is built as a responsive marketing website with shared header, hero and section components. Content sections stay modular so the team can rearrange services and industry blocks without redesigning layouts.'
				]
			},
			lessons: {
				title: 'Lessons',
				paragraphs: [
					'Corporate sites benefit from one clear message repeated with restraint. This project reinforced my focus on typography, image direction and straightforward navigation.'
				]
			}
		}
	},
	'fii-fpi-tracker': {
		number: '06',
		kind: 'Market analytics tool',
		summary:
			'I built an investment analytics dashboard that presents FII/FPI flows through clear summary cards and a visual chart.',
		meta: [
			{ label: 'Role', value: 'Frontend development' },
			{ label: 'Platform', value: 'Web' },
			{ label: 'Stack', value: 'React, TypeScript, Data visualization' }
		],
		keywords: [
			'FII FPI Tracker',
			'investment analytics dashboard',
			'FII FPI data',
			'market flow tracker',
			'financial dashboard',
			'data visualization',
			'React'
		],
		seoDescription:
			'FII/FPI Tracker case study — a market analytics dashboard presenting net institutional investment flows with summary cards and a clear bar chart.',
		sections: {
			overview: {
				title: 'Overview',
				paragraphs: [
					'FII/FPI Tracker is a market analytics tool that tracks foreign institutional investment flows. It puts net figures, time-range filters and a visual history on one screen so trends are easy to read at a glance.'
				]
			},
			problem: {
				title: 'The problem',
				paragraphs: [
					'Investment flow data is often buried in dense tables or scattered across reports. The challenge was to make daily net figures and changes over time approachable for quick market checks.'
				]
			},
			'design-decisions': {
				title: 'Design decisions',
				paragraphs: [
					'Three summary cards present FII Net, FPI Net and total net flows. Below them, a compact bar chart shows positive and negative periods with a clear zero baseline.',
					'Time-range controls from 1D to 1Y sit in the header, with the active selection highlighted in green against a dark interface.'
				],
				points: [
					'Three headline net-flow cards above the chart',
					'Time-range switcher from 1D through 1Y',
					'Dark surface with accessible green data emphasis'
				]
			},
			architecture: {
				title: 'Architecture',
				paragraphs: [
					'The dashboard is a data-driven web interface with reusable chart and summary components. A consistent data lookup feeds the cards and chart, and the layout adapts from wide desktop panels to stacked mobile sections.'
				]
			},
			lessons: {
				title: 'Lessons',
				paragraphs: [
					'Financial dashboards succeed when numbers are readable before details are. This project strengthened my approach to data visualisation, typography and colour-coded states.'
				]
			}
		}
	},
	'authentic-ent': {
		number: '07',
		kind: 'Healthcare website',
		summary:
			'I built a calm healthcare website for an ENT clinic, making services easy to understand and appointments simple to book.',
		meta: [
			{ label: 'Role', value: 'Web development' },
			{ label: 'Platform', value: 'Web' },
			{ label: 'Stack', value: 'React, TypeScript, Tailwind CSS' }
		],
		keywords: [
			'AuthENTiC ENT',
			'ENT clinic website',
			'healthcare website',
			'clinic appointment booking',
			'medical website design',
			'React',
			'TypeScript'
		],
		seoDescription:
			'AuthENTiC ENT case study — a calm healthcare website for an ENT clinic with clear services, clinician information and simple appointment booking.',
		sections: {
			overview: {
				title: 'Overview',
				paragraphs: [
					'AuthENTiC ENT is a clinic website that introduces ear, nose and throat services, doctors and appointment booking. The design uses soft aqua tones and clear sections to make healthcare information feel welcoming.'
				]
			},
			problem: {
				title: 'The problem',
				paragraphs: [
					'Patients often visit clinic sites on mobile while looking for a specific service or a way to book. The site needed to answer those questions quickly and present a professional, reassuring experience.'
				]
			},
			'design-decisions': {
				title: 'Design decisions',
				paragraphs: [
					'The hero makes the promise clear — Expert ENT Care for a Healthier You — alongside a bright consultation room image.',
					'Navigation stays simple with Home, Services, Doctors and Contact, while a prominent Book Appointment button anchors the top right.'
				],
				points: [
					'Reassuring hero copy with a clear primary action',
					'Services, doctors and contact one tap away',
					'Soft aqua palette with accessible contrast'
				]
			},
			architecture: {
				title: 'Architecture',
				paragraphs: [
					'The site is a modular marketing front end with reusable navigation, hero and service blocks. Content is organised around services and clinicians so new pages can be added without changing the design system.'
				]
			},
			lessons: {
				title: 'Lessons',
				paragraphs: [
					'Healthcare design benefits from warmth and restraint. This project sharpened my ability to balance imagery, accessibility and clear calls to action.'
				]
			}
		}
	}
};

export function getCaseStudy(slug: string) {
	const project = workPage.projects.find((entry) => entry.slug === slug);
	const content = caseStudies[slug];
	if (!project || !content) return null;

	const hero = content.hero ?? {
		alt: project.media.alt,
		width: project.media.width,
		height: project.media.height,
		avif: project.media.avif.large,
		webp: project.media.webp.large
	};

	return { project, content, hero };
}
