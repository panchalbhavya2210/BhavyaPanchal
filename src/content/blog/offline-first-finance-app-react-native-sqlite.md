Wallnut is an offline-first personal finance app for Android. Accounts, budgets, goals, debts and every transaction live in a single SQLite database on the phone, and a local financial engine turns those records into the numbers people actually open a finance app for: what is my net worth, and how much can I safely spend before payday?

I built it with React Native, Expo, expo-sqlite and Drizzle. This note is about the decisions that mattered most — the ones that made the numbers trustworthy and kept the app usable as the ledger grew.

## Start with the ledger, not the screens

Money bugs are rarely UI bugs. They start with vague rules about what a row means. In Wallnut, money is stored as integer minor units (paise) and every transaction amount is signed from the perspective of the account it belongs to. One pure function owns the sign convention for every write:

```ts
export function normalizeTransactionAmount(type: TransactionType, amount: number) {
	const rounded = Math.round(amount);
	switch (type) {
		case 'expense':
		case 'transfer':
		case 'lending':
			return -Math.abs(rounded);
		case 'income':
		case 'refund':
		case 'borrowing':
			return Math.abs(rounded);
		default:
			// debt_payment and adjustment keep the signed value they were given
			return rounded;
	}
}
```

A refund is positive cash, but it is not income: reports net it against the expense it reverses. Lending, borrowing and debt repayments move cash without counting as income or spending. Those rules live in one pure module with unit tests, so the transaction form, statement import and reports cannot disagree about what a row means.

Split transactions get their own table, and a SQL view called `effective_ledger` expands each split into one row per category while passing non-split transactions through untouched. Analytics queries read from that view, so none of them has to special-case splits.

## One row per transfer

Moving ₹10,000 from a bank account to a wallet should change account balances and nothing else. Plenty of simple trackers store a transfer as two rows — an expense and an income — and then have to remember to exclude both from every report. That works until one report forgets.

Wallnut stores one row: a negative amount on the source account and a `transfer_account_id` pointing at the destination.

```ts
// ₹10,000 moves from a bank account to Cash. Amounts are integer paise.
{
  type: 'transfer',
  amount: -1_000_000,
  accountId: 'acc_kotak',
  transferAccountId: 'acc_cash',
  isTransfer: true,
}
```

Writing the row applies two balance updates inside the same SQLite transaction — source plus the negative amount, destination minus that amount. The insert and both updates succeed or roll back together, so balances cannot drift from the ledger. Editing or deleting a transfer reverses both effects through the same helper, and self-transfers are rejected upfront, including during bulk edits.

Every summary and analytics query excludes transfer rows from income, spending and net-worth movement. Transfers still appear in Records and in each account's history, because cash did move — they just never count as spending twice.

## Define net worth once

Different screens computing net worth independently is a subtle way to lose people's trust. Home, Accounts, Insights, Financial Health and the drawer all read the same aggregation:

- **Assets** = non-liability account balances (respecting each account's include-in-net-worth flag) + money owed to you from open receivables
- **Liabilities** = credit card, loan and mortgage balances + money you owe from open payables
- **Net worth** = assets + liabilities, where liability balances are stored negative

Receivables and payables are included because lending money moves cash out of a bank account and creates something owed back to you; borrowing does the opposite. Including both halves means lending or borrowing does not change net worth — only real income, spending or adjustments do. Shared-expense balances are computed separately and never stored as debt rows, so the two systems cannot double-count each other.

The arithmetic itself lives in a pure `netWorthParts()` function that takes plain account rows and debt totals. The service layer only fetches data and hands it over. History is rebuilt the same way from dated movements — non-transfer transactions on counted accounts, debt principal and payments, and shared movements — so the chart at a past date stays consistent with the ledger underneath it.

## Safe to Spend is a budget decision

Safe to Spend is the number Wallnut opens on. It is deliberately not the account balance. It is what remains from spendable cash after the money already promised is set aside:

- available cash in spendable accounts
- plus confirmed income expected before the next payday
- minus your emergency reserve
- minus upcoming bills until that payday
- minus credit-card balances due in that window
- minus planned goal contributions
- minus remaining budget commitments

Then the result is clamped at zero and divided by the days left to give a daily amount. The horizon is the next payday — the future, active income schedule with the largest monthly equivalent, with the earliest date breaking ties — falling back to the end of the current budget month if there is no income schedule.

Two details keep it honest. First, only auto-post income landing before the horizon counts; manual-confirm income and money arriving on payday itself are excluded because that cash is not available before the boundary. Second, the calculation is a pure function that returns every input alongside the result. The calculation sheet in the app lists each row, so the breakdown always adds up to the headline — and when a reserve covers all available cash, the app shows ₹0 and explains why rather than showing a negative number.

## Why SQLite, and where it gets hard

Wallnut has no backend. Privacy is a product requirement rather than a setting, and the ledger is relational: splits, transfers, budgets and shared expenses are joins, not synced blobs. SQLite gave me atomic multi-row writes, real transactions, foreign keys and versioned migrations through Drizzle, with no account system or server to secure.

The trade-off is that the client carries the whole data layer. A finance app that feels fast with fifty transactions has to stay honest with a hundred thousand. I instrumented the query paths, built a synthetic benchmark account and worked from query plans instead of guesses:

- **Keyset pagination for Records.** `OFFSET` makes SQLite walk and discard earlier rows. Walking a covering `(date, created_at, id)` index with a cursor keeps deep pages cheap and deterministic even when timestamps collide.
- **A virtualised ledger.** Group headers and rows are flattened into one `FlatList`, so only visible rows render.
- **Scoped invalidation and a bounded cache.** Writes announce which data domains changed and queries subscribe to the scopes they read; a tag edit no longer re-runs budgets or Home.
- **One index-only migration.** Two new indexes helped read plans; wider covering indexes were prototyped, measured and dropped because they slowed bulk inserts.

In a same-run benchmark at 100,000 synthetic rows, a deep Records page took about 7 ms with a keyset cursor versus about 469 ms with `OFFSET`. In an in-process SQLite A/B test, an account-filtered first page dropped from about 27 ms to under 1 ms. Those are synthetic, headless measurements — not phone timings. Android profiling is still on the list, and some bottlenecks remain: analytics still aggregates from the effective ledger on each query, and search still uses `LIKE` rather than an FTS index. Being explicit about what is measured and what is not is part of the engineering.

## What I would do again

Put the rules in pure functions before building screens around them. Store money as integers. Make transfers one row. Show the breakdown next to the result, not behind an info icon. And measure before optimising, then state the conditions under which the numbers were collected.

You can see the result, with real app screens and the full architecture, in the [Wallnut case study](/work/wallnut). If you want to talk through local-first data modelling, [send me an email](mailto:panchalbhavya2210@gmail.com).
