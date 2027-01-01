import { workPage } from './work';

export type StandardSectionId =
	| 'overview'
	| 'problem'
	| 'design-decisions'
	| 'architecture'
	| 'lessons';

export type StandardSectionDef = {
	id: StandardSectionId;
	label: string;
};

export const standardSectionDefs: readonly StandardSectionDef[] = [
	{ id: 'overview', label: 'Overview' },
	{ id: 'problem', label: 'The problem' },
	{ id: 'design-decisions', label: 'Design decisions' },
	{ id: 'architecture', label: 'Architecture' },
	{ id: 'lessons', label: 'Lessons' }
] as const;

export type CaseStudySectionContent = {
	title: string;
	paragraphs: readonly string[];
	points?: readonly string[];
};

export type CaseStudyFigure = {
	alt: string;
	width: number;
	height: number;
	avif: string;
	webp: string;
	caption?: string;
};

export type CaseStudyCalcRow = {
	label: string;
	value: string;
	kind?: 'plus' | 'minus' | 'total';
};

export type CaseStudyBlock =
	| { type: 'points'; title?: string; items: readonly string[] }
	| {
			type: 'metrics';
			items: readonly { value: string; label: string; note?: string }[];
	  }
	| {
			type: 'steps';
			title?: string;
			items: readonly { title: string; body: string }[];
	  }
	| {
			type: 'calculation';
			title?: string;
			rows: readonly CaseStudyCalcRow[];
			note?: string;
	  }
	| { type: 'code'; title?: string; language?: string; code: string }
	| {
			type: 'flow';
			title?: string;
			items: readonly { label: string; body: string }[];
	  }
	| {
			type: 'figures';
			items: readonly CaseStudyFigure[];
			layout?: 'screens' | 'wide';
	  }
	| { type: 'note'; title: string; body: string };

export type CaseStudySection = {
	id: string;
	label: string;
	title: string;
	paragraphs?: readonly string[];
	points?: readonly string[];
	blocks?: readonly CaseStudyBlock[];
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
	/** Keyword-led title fragment used as `${seoTitle} | ${site.name}`. */
	seoTitle: string;
	summary: string;
	meta: readonly { label: string; value: string }[];
	keywords: readonly string[];
	seoDescription: string;
	hero?: CaseStudyHeroOverride;
	sections: readonly CaseStudySection[];
};

/** Build the standard five-section outline shared by the non-Wallnut studies. */
function standardSections(
	sections: Record<StandardSectionId, CaseStudySectionContent>
): readonly CaseStudySection[] {
	return standardSectionDefs.map((def) => ({
		id: def.id,
		label: def.label,
		...sections[def.id]
	}));
}

/** A real Wallnut app screenshot (390 × 804 logical px). */
function wallnutScreen(key: string, alt: string): CaseStudyFigure {
	return {
		alt,
		width: 390,
		height: 804,
		avif: `/images/work/wallnut/${key}.avif`,
		webp: `/images/work/wallnut/${key}.webp`
	};
}

function withCaption(figure: CaseStudyFigure, caption: string): CaseStudyFigure {
	return { ...figure, caption };
}

export const caseStudies: Record<string, CaseStudyContent> = {
	wallnut: {
		number: '01',
		kind: 'Personal project',
		summary:
			'I built an offline-first Android finance app around one SQLite ledger — including the net worth engine, transfer-safe accounting and the daily Safe to Spend number.',
		meta: [
			{ label: 'Role', value: 'Design & development' },
			{ label: 'Platform', value: 'Android' },
			{ label: 'Stack', value: 'React Native, Expo, SQLite, TypeScript' }
		],
		keywords: [
			'Wallnut',
			'offline finance app',
			'Android expense tracker',
			'React Native',
			'Expo',
			'SQLite',
			'local-first app',
			'net worth engine',
			'Safe to Spend',
			'SQLite performance'
		],
		seoTitle: 'Wallnut — Offline Personal Finance Android App',
		seoDescription:
			'Wallnut case study — how I built an offline-first Android finance app on SQLite, from the net worth engine and transfer-safe ledger to Safe to Spend and 100k-row performance work.',
		hero: {
			alt: 'Two real Wallnut Android app screens: Home with the Safe to Spend card and Accounts with the net worth breakdown.',
			width: 1200,
			height: 900,
			avif: '/images/work/wallnut-case.avif',
			webp: '/images/work/wallnut-case.webp'
		},
		sections: [
			{
				id: 'overview',
				label: 'Overview',
				title: 'Overview',
				paragraphs: [
					'Wallnut is an offline-first personal finance app for Android. Accounts, budgets, goals, debts, recurring bills and a full transaction ledger stay on the device, and a local financial engine turns them into the answers people open a finance app for: what is my net worth, and how much can I safely spend before payday?',
					'I designed and built the product end to end — interface, data model, financial maths and performance work — with React Native, Expo and SQLite. Nothing in the ledger needs a server, an account or a connection.'
				],
				blocks: [
					{
						type: 'metrics',
						items: [
							{
								value: 'On-device',
								label: 'Local-first ledger',
								note: 'No backend, no account, no sync'
							},
							{
								value: 'Pure maths',
								label: 'Database-free engines',
								note: 'Net worth, Safe to Spend and ledger rules'
							},
							{
								value: '377 tests',
								label: 'Automated checks',
								note: 'Maths, analytics parity, pagination, migrations'
							},
							{
								value: '100k rows',
								label: 'Synthetic benchmark',
								note: 'Records, inbox, analytics and startup'
							}
						]
					}
				]
			},
			{
				id: 'problem',
				label: 'The problem',
				title: 'The problem',
				paragraphs: [
					'Tracking spending across accounts usually depends on cloud services, bank sync and a steady internet connection. I wanted to log and review expenses reliably without sending personal financial data to a third party.',
					'Most budgeting apps also stop at charts. Knowing a balance is easy; knowing what is actually safe to spend after rent, bills, card dues and savings is the harder question. Wallnut was built around that gap.'
				]
			},
			{
				id: 'design',
				label: 'Design',
				title: 'Design decisions',
				paragraphs: [
					'Wallnut is designed as a carefully typeset ledger, not a dashboard. A calm paper surface, one deep petrol accent and aligned figures carry the interface; colour is spent sparingly so an overdue bill or an over-budget category is immediately obvious.',
					'The home screen opens on one focal answer — Safe to Spend, its time basis and the daily amount — followed only by upcoming obligations and recent activity. Records groups the ledger by week with running subtotals and right-aligned amounts, and Insights leads with a plain-language answer before any chart.'
				],
				points: [
					'One primary question and one focal surface per screen',
					'Refunds net against spending instead of inflating income',
					'Privacy Mode masks every amount, chart and accessibility label before rendering'
				],
				blocks: [
					{
						type: 'figures',
						items: [
							withCaption(
								wallnutScreen(
									'home',
									'Wallnut Home screen showing Safe to spend of ₹1,81,417 until 1 January, with upcoming bills below.'
								),
								'Home · Safe to Spend first'
							),
							withCaption(
								wallnutScreen(
									'records',
									'Wallnut Records screen showing 46 transactions grouped by week, with daily subtotals and category icons.'
								),
								'Records · a grouped weekly ledger'
							),
							withCaption(
								wallnutScreen(
									'insights',
									'Wallnut Insights screen showing a plain-language spending summary for December with total spending and income.'
								),
								'Insights · the answer before the chart'
							)
						]
					}
				]
			},
			{
				id: 'net-worth',
				label: 'Net worth',
				title: 'The net worth engine',
				paragraphs: [
					'Every surface that shows net worth — Home, Accounts, Insights, Financial Health and the drawer — reads the same aggregation instead of summing balances in each screen. It has to account for more than account balances: lending money moves cash out of a bank account while creating something owed back to you, and borrowing does the reverse.',
					'Wallnut treats both sides as one number. Loans and cards are stored as negative balances; money lent and shared-expense credit are open receivables; money borrowed and shared-expense debt are open payables. Including both halves means lending or borrowing leaves net worth unchanged, and only real income, spending or adjustments move it.'
				],
				blocks: [
					{
						type: 'calculation',
						title: 'Net worth · demo ledger',
						rows: [
							{
								label: 'Assets · account balances + money owed to you',
								value: '+₹3,08,579',
								kind: 'plus'
							},
							{
								label: 'Liabilities · card & loan balances + money you owe',
								value: '−₹69,622',
								kind: 'minus'
							},
							{ label: 'Net worth', value: '₹2,38,957', kind: 'total' }
						],
						note: 'From the demo ledger shown in Accounts. Accounts can opt out with a visibility flag; archived accounts still count. Shared-expense balances are added once and never stored as debt rows, so they cannot be double-counted.'
					},
					{
						type: 'steps',
						title: 'One number, four steps',
						items: [
							{
								title: 'Read every account',
								body: 'Net worth queries all accounts, including archived ones, and respects each account’s include-in-net-worth flag.'
							},
							{
								title: 'Add the other side of debt',
								body: 'Open receivables and payables are summed from manual debts, and shared-expense balances are computed separately. Both are returned alongside account balances from one call.'
							},
							{
								title: 'Combine in a pure function',
								body: 'netWorthParts() takes plain account rows and debt totals and returns assets, liabilities and net worth. No database, no UI — and unit tests pin the cases that are easy to get wrong.'
							},
							{
								title: 'Render the same breakdown everywhere',
								body: 'getNetWorthBreakdown() feeds Home, Accounts, Insights and Health, so the headline, the assets and the liabilities on every screen can never disagree.'
							}
						]
					},
					{
						type: 'figures',
						items: [
							withCaption(
								wallnutScreen(
									'accounts',
									'Wallnut Accounts screen showing a net worth of ₹2,38,957, split into assets of ₹3,08,579, liabilities of −₹69,622 and spendable cash of ₹1,96,579.'
								),
								'Accounts — the breakdown as the focal panel, with the ledger underneath'
							)
						]
					},
					{
						type: 'note',
						title: 'History is rebuilt, not stored as a running total',
						body: 'For the net-worth trend, daily movements combine non-transfer transactions on counted accounts with dated debt principal, payments and shared movements. The chart at any past date is therefore consistent with the ledger below it, and transfers never move it.'
					}
				]
			},
			{
				id: 'transfers',
				label: 'Transfers',
				title: 'Transfers that never double-count',
				paragraphs: [
					'Moving ₹10,000 from a bank account to a wallet should not change income, spending or net worth. Plenty of simple trackers store a transfer as two rows — an expense and an income — and then have to remember to exclude both from every report.',
					'Wallnut stores one row: a negative amount on the source account plus a transfer_account_id pointing at the destination. Every analytics query reads the effective ledger with transfers excluded from income and spending, and net-worth history skips them entirely.'
				],
				blocks: [
					{
						type: 'code',
						title: 'One transfer row instead of two entries',
						language: 'ts',
						code: `// ₹10,000 moves from a bank account to Cash. Amounts are integer paise.
{
  type: 'transfer',
  amount: -1_000_000,
  accountId: 'acc_kotak',
  transferAccountId: 'acc_cash',
  isTransfer: true,
}`
					},
					{
						type: 'steps',
						title: 'How a transfer moves through the ledger',
						items: [
							{
								title: 'Validate',
								body: 'A transfer must have a destination, and the destination must differ from the source. Bulk edits that would create a self-transfer are refused upfront instead of writing an inconsistent ledger.'
							},
							{
								title: 'Write once, move both sides',
								body: 'The transaction insert and two balance updates — source + amount, destination − amount — run inside one SQLite transaction, so account balances cannot drift from the ledger.'
							},
							{
								title: 'Keep it out of the numbers',
								body: 'summarizeMovements() and every analytics query ignore transfers for income, spending and net-worth delta. The transfer still appears in Records and in each account’s history, because cash did move.'
							},
							{
								title: 'Reverse cleanly',
								body: 'Editing or deleting the row reverses both balance effects through the same shared helper. A transfer is never half-undone.'
							}
						]
					},
					{
						type: 'figures',
						items: [
							withCaption(
								wallnutScreen(
									'cashflow',
									'Wallnut Cash flow screen showing a net cash change of −₹20,743 for December and the footnote that transfers between your own spendable accounts never appear here.'
								),
								'Cash flow — transfers are excluded from the statement and called out in plain language'
							)
						]
					},
					{
						type: 'note',
						title: 'Refunds and debt payments follow the same rulebook',
						body: 'A refund is money back, not income: it nets against the expense it reverses. Lending, borrowing and debt repayments move cash, so they change account balances and appear in the ledger — but never as income or expense. One pure function owns those rules for every write and every report.'
					}
				]
			},
			{
				id: 'safe-to-spend',
				label: 'Safe to Spend',
				title: 'How Safe to Spend is calculated',
				paragraphs: [
					'Safe to Spend is the number Wallnut opens on. It is deliberately not the account balance: it is what remains from spendable cash after the money already promised — reserve, bills, card dues, goal contributions and budget commitments — is set aside, with the horizon ending on the next payday.',
					'Every row in the breakdown comes from the same pure function that produces the headline. The calculation sheet in the app lists each input, so the figure never has to be taken on trust.'
				],
				blocks: [
					{
						type: 'calculation',
						title: 'Safe to Spend · demo ledger',
						rows: [
							{
								label: 'Available cash · spendable accounts',
								value: '+₹1,96,429',
								kind: 'plus'
							},
							{ label: 'Budget commitments', value: '−₹15,162', kind: 'minus' },
							{ label: 'Safe to spend · 11 days until payday', value: '₹1,81,267', kind: 'total' }
						],
						note: '₹1,81,267 ÷ 11 days = ₹16,478.82 per day. This example has no reserve, expected income, upcoming bills, card dues or goal contributions; when present, each gets its own signed row.'
					},
					{
						type: 'steps',
						title: 'The rules behind the number',
						items: [
							{
								title: 'Pick the horizon',
								body: 'The next payday is the future, active income schedule with the largest monthly equivalent — the earliest date breaks ties, then the schedule id. With no income schedule, the horizon falls back to the end of the current budget month.'
							},
							{
								title: 'Count only confirmed income',
								body: 'Auto-post income schedules landing before the horizon are added. Manual-confirm income and income landing on payday itself are not, because that cash is not available before the boundary.'
							},
							{
								title: 'Set money aside',
								body: 'Subtract the emergency reserve, every upcoming bill up to the horizon, full credit-card balances whose payment day falls inside it, planned goal contributions, and the remaining amount of every budget.'
							},
							{
								title: 'Clamp, then divide by the days left',
								body: 'available + expected income − reserve − bills − card dues − goal savings − budget commitments, clamped at zero and divided by the days remaining. When reserve and commitments cover all available cash, the app says so plainly and shows ₹0 rather than a negative number.'
							}
						]
					},
					{
						type: 'figures',
						items: [
							withCaption(
								wallnutScreen(
									'safe-to-spend',
									'Wallnut Safe to spend calculation sheet: available cash ₹1,96,429 minus budget commitments ₹15,162 equals safe to spend ₹1,81,267, or ₹16,478.82 per day for 11 days.'
								),
								'Every input is shown in the sheet that opens from Home'
							),
							withCaption(
								wallnutScreen(
									'safe-to-spend-reserve',
									'The same calculation with a ₹5,00,000 emergency reserve: safe to spend is clamped to ₹0, with an explanation that the reserve and commitments cover available cash for this period.'
								),
								'With a reserve set, the same maths clamps to ₹0 and explains why'
							)
						]
					}
				]
			},
			{
				id: 'sqlite',
				label: 'Why SQLite',
				title: 'Why SQLite',
				paragraphs: [
					'Wallnut has no backend. Accounts, categories, transactions, splits, budgets, recurring schedules, debts, shared expenses, import staging and home-screen widget snapshots live in one SQLite database on the phone, accessed through expo-sqlite and Drizzle.',
					'SQLite was the right default because the ledger is relational, the maths needs atomic writes, and privacy is a product requirement rather than a setting. A server database would have added an account, a sync problem and a place for financial data to leak — with no user benefit.'
				],
				blocks: [
					{
						type: 'flow',
						title: 'How a tap moves through Wallnut',
						items: [
							{
								label: 'Screens',
								body: 'React Native screens — Home, Accounts, Records, Insights, Review — render state and dispatch user actions.'
							},
							{
								label: 'Services + pure engines',
								body: 'Services validate, read and write through SQL. Net worth, Safe to Spend and ledger rules stay in pure, unit-tested functions.'
							},
							{
								label: 'SQLite on device',
								body: 'One expo-sqlite database managed by Drizzle migrations; effective_ledger exposes splits to every analytics query.'
							}
						]
					},
					{
						type: 'points',
						title: 'What that buys',
						items: [
							'Offline by default — reads and writes are local, so nothing in the ledger waits on a connection.',
							'Atomic ledger writes — inserting a transaction and updating account balances happen in the same SQLite transaction.',
							'Relational modelling — splits, transfers, budgets and shared expenses are joins, not blobs, with foreign keys switched on.',
							'Versioned migrations — schema changes ship as generated SQL migrations, bundled into the app and covered by migration tests.',
							'No analytics SDK and no account system — optional AI explanations are the only feature that can leave the device, and only when you enable them.'
						]
					},
					{
						type: 'code',
						title: 'effective_ledger — splits expanded once, for every analytics query',
						language: 'sql',
						code: `CREATE VIEW effective_ledger AS
  SELECT t.id AS transaction_id, t.date, t.account_id,
         t.type, s.category_id, s.amount
  FROM transactions t
  JOIN transaction_splits s ON s.transaction_id = t.id
  UNION ALL
  SELECT t.id, t.date, t.account_id,
         t.type, t.category_id, t.amount
  FROM transactions t
  WHERE NOT EXISTS (
    SELECT 1 FROM transaction_splits s
    WHERE s.transaction_id = t.id
  );`
					},
					{
						type: 'note',
						title: 'The trade-off',
						body: 'Local-first pushes responsibilities to the client: migrations must be safe on existing data, the database runs on a phone rather than a managed server, and performance work has to start in SQLite query plans. That is the trade I chose — and the reason the next section exists.'
					}
				]
			},
			{
				id: 'performance',
				label: 'Performance',
				title: 'Performance: what changed at 100,000 rows',
				paragraphs: [
					'A finance app that feels fast with fifty transactions has to stay honest with a hundred thousand. I added a dev-only timing registry, built a synthetic benchmark account and worked from query plans and repeated timings instead of guesses.',
					'Every figure below is from an in-process SQLite A/B benchmark or a headless web build on synthetic data — not a physical Android device. No financial maths changed during the pass, and parity is covered by tests.'
				],
				blocks: [
					{
						type: 'metrics',
						items: [
							{
								value: '~65×',
								label: 'Faster deep page',
								note: 'At 100k rows: keyset cursor 7.2 ms vs OFFSET 468.8 ms, same-run web benchmark'
							},
							{
								value: '~330×',
								label: 'Faster filtered first page',
								note: 'At 100k rows: 26.57 ms → 0.08 ms, in-process SQLite A/B'
							},
							{
								value: '~6×',
								label: 'Faster urgent Home notice',
								note: 'At 100k rows: 2 queries, 96.6 ms vs 578.6 ms for the full inbox'
							},
							{
								value: '377',
								label: 'Tests passing',
								note: 'Ledger, analytics parity, pagination, invalidation and migration safety'
							}
						]
					},
					{
						type: 'steps',
						title: 'The changes that mattered',
						items: [
							{
								title: 'Keyset pagination for Records',
								body: 'OFFSET makes SQLite walk and discard every earlier row. Records now walks a covering (date, created_at, id) index with a cursor, so page 100 costs about the same as page 1. Deterministic tie-breakers stop equal timestamps from repeating or skipping rows.'
							},
							{
								title: 'One virtualised list',
								body: 'Group headers and rows are flattened into a single FlatList with memoised row components; only visible rows render, instead of a ScrollView wrapping a mapped list for every day.'
							},
							{
								title: 'Scoped invalidation and a bounded cache',
								body: 'Writes announce which data domains changed — with one-level dependency expansion and per-tick coalescing — and queries subscribe to the scopes they read, so a tag edit no longer re-runs budgets or Home. A 120-entry LRU cache dedupes in-flight queries and discards stale responses.'
							},
							{
								title: 'An index-only migration',
								body: 'Migration 0013 adds exactly two indexes: transactions_date_order_idx (date, created_at, id) and transactions_reviewed_date_idx (is_reviewed, date). Wider covering indexes were prototyped and measured, then dropped because they slowed bulk inserts.'
							},
							{
								title: 'Better questions, fewer queries',
								body: 'Home asks for urgent review items only — two queries instead of an eight-branch inbox scan. Duplicate-twin lookups became one batched query and an in-memory map. Merchant aggregation moved from a correlated alias subquery per row to one SQL group plus a pure JavaScript alias merge, and independent category reads run in parallel.'
							},
							{
								title: 'Startup and modules',
								body: 'Notification sync, widget placement and dashboard tidy-ups now run after the first ready frame. AI composer and backup/export modules are imported on demand, and simultaneous notification syncs share one in-flight promise.'
							}
						]
					},
					{
						type: 'code',
						title: 'The keyset predicate',
						language: 'sql',
						code: `-- keyset page: stop after the page fills instead of scanning past rows
WHERE date < ?
   OR (date = ? AND (created_at < ? OR (created_at = ? AND id < ?)))
ORDER BY date DESC, created_at DESC, id DESC
LIMIT 50;`
					},
					{
						type: 'note',
						title: 'What I did not fix — and did not hide',
						body: 'Analytics still aggregates from effective_ledger on every query, and search still uses LIKE without FTS. The two new indexes add roughly 29–84% bulk-insert time in an in-process test at 10k–100k rows, so import throughput on a real phone still needs measuring. Android cold-start, frame pacing and memory numbers remain unverified — the instrumentation is in place for a profiling build.'
					}
				]
			},
			{
				id: 'lessons',
				label: 'Lessons',
				title: 'Lessons',
				paragraphs: [
					'Wallnut taught me that the hard part of a finance app is not the screens — it is agreeing on what each number means and making every screen derive it the same way. Once net worth, transfers and Safe to Spend were pure, unit-tested functions, the interface became easier to trust and change.',
					'The performance pass changed how I work too: scope data changes, read query plans, compare alternatives in the same run instead of trusting a stopwatch, and say plainly what was measured on a device and what was not.'
				]
			}
		]
	},
	'recruitment-platform': {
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
			'Recruitment Platform',
			'recruitment software',
			'hiring pipeline',
			'recruiting dashboard',
			'candidate tracking',
			'React',
			'TypeScript'
		],
		seoTitle: 'Recruitment Platform — Applicant Tracking & Hiring Software',
		seoDescription:
			'Recruitment Platform case study — a recruitment management platform that helps hiring teams track candidates, interviews and offers in a shared pipeline.',
		sections: standardSections({
			overview: {
				title: 'Overview',
				paragraphs: [
					'Recruitment Platform is a shared hiring workspace for recruiters, candidates and consultants. It gives every open role a visual pipeline so the team can see where each candidate stands without digging through spreadsheets or email threads.',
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
		})
	},
	'content-publishing-platform': {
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
			'Content Publishing Platform',
			'content publishing platform',
			'blog editor',
			'writing workspace',
			'publishing workflow',
			'headless CMS',
			'SvelteKit'
		],
		seoTitle: 'Content Publishing Platform — AI Content Publishing Software',
		seoDescription:
			'Content Publishing Platform case study — a content publishing workspace for drafting, organising and scheduling posts in a focused editor, built by Bhavya Panchal.',
		sections: standardSections({
			overview: {
				title: 'Overview',
				paragraphs: [
					'A content publishing workspace for planning, writing and managing articles. It combines a distraction-free editor with a simple publishing workflow so a small team can move from first draft to scheduled post without leaving one workspace.'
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
		})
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
		seoTitle: 'Delivery Planner — Delivery Route Planning & Optimization Software',
		seoDescription:
			'Delivery Planner case study — a logistics planning dashboard pairing an optimised delivery route on a map with a clear stop-by-stop itinerary.',
		sections: standardSections({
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
		})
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
		seoTitle: 'SourceIN — Corporate Website Design & Development',
		seoDescription:
			'SourceIN case study — a corporate website for a sourcing and business growth company, designed for clarity and built with Next.js and TypeScript.',
		sections: standardSections({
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
		})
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
		seoTitle: 'FII/FPI Tracker — Market Analytics & Investment Flow Dashboard',
		seoDescription:
			'FII/FPI Tracker case study — a market analytics dashboard presenting net institutional investment flows with summary cards and a clear bar chart.',
		sections: standardSections({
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
		})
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
		seoTitle: 'AuthENTiC ENT — Healthcare & ENT Clinic Website',
		seoDescription:
			'AuthENTiC ENT case study — a calm healthcare website for an ENT clinic with clear services, clinician information and simple appointment booking.',
		sections: standardSections({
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
		})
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
