export type DiffLine = { type: 'same' | 'add' | 'remove'; text: string };

export function lineDiff(before: string, after: string): DiffLine[] {
	const a = before.replace(/\r\n/g, '\n').split('\n');
	const b = after.replace(/\r\n/g, '\n').split('\n');
	if (before === '' && after === '') return [];
	if (before === '') return b.map((text) => ({ type: 'add', text }));
	if (after === '') return a.map((text) => ({ type: 'remove', text }));

	// Keep memory bounded for huge inputs while still producing useful diffs.
	if (a.length * b.length > 6_000_000) {
		const max = Math.max(a.length, b.length);
		const fallback: DiffLine[] = [];
		for (let i = 0; i < max; i++) {
			if (i < a.length && i < b.length) {
				if (a[i] === b[i]) fallback.push({ type: 'same', text: a[i] });
				else {
					fallback.push({ type: 'remove', text: a[i] });
					fallback.push({ type: 'add', text: b[i] });
				}
			} else if (i < a.length) fallback.push({ type: 'remove', text: a[i] });
			else fallback.push({ type: 'add', text: b[i] });
		}
		return fallback;
	}

	const n = a.length;
	const m = b.length;
	const rows: Uint32Array[] = [];
	for (let i = 0; i <= n; i++) rows.push(new Uint32Array(m + 1));
	for (let i = n - 1; i >= 0; i--) {
		for (let j = m - 1; j >= 0; j--) {
			rows[i][j] =
				a[i] === b[j] ? rows[i + 1][j + 1] + 1 : Math.max(rows[i + 1][j], rows[i][j + 1]);
		}
	}
	const out: DiffLine[] = [];
	let i = 0;
	let j = 0;
	while (i < n && j < m) {
		if (a[i] === b[j]) {
			out.push({ type: 'same', text: a[i] });
			i++;
			j++;
		} else if (rows[i + 1][j] >= rows[i][j + 1]) {
			out.push({ type: 'remove', text: a[i] });
			i++;
		} else {
			out.push({ type: 'add', text: b[j] });
			j++;
		}
	}
	while (i < n) out.push({ type: 'remove', text: a[i++] });
	while (j < m) out.push({ type: 'add', text: b[j++] });
	return out;
}

export function diffStats(lines: readonly DiffLine[]): {
	added: number;
	removed: number;
	unchanged: number;
} {
	return lines.reduce(
		(acc, line) => {
			if (line.type === 'add') acc.added++;
			else if (line.type === 'remove') acc.removed++;
			else acc.unchanged++;
			return acc;
		},
		{ added: 0, removed: 0, unchanged: 0 }
	);
}
