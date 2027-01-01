export type JsonIssue = { line: number; column: number; position: number; message: string };
export type JsonParseResult =
	| { ok: true; value: unknown; unsafeNumber: boolean }
	| { ok: false; error: JsonIssue };

const MAX_JSON_CHARS = 2_000_000;

/** Detect numeric tokens outside strings that exceed JavaScript's safe integer range. */
export function hasUnsafeInteger(raw: string): boolean {
	let inString = false;
	let escaped = false;
	let i = 0;
	while (i < raw.length) {
		const ch = raw[i];
		if (inString) {
			if (escaped) escaped = false;
			else if (ch === '\\') escaped = true;
			else if (ch === '"') inString = false;
			i++;
			continue;
		}
		if (ch === '"') {
			inString = true;
			i++;
			continue;
		}
		if (ch === '-' || (ch >= '0' && ch <= '9')) {
			let j = i;
			if (raw[j] === '-') j++;
			let digits = '';
			while (j < raw.length && raw[j] >= '0' && raw[j] <= '9') {
				digits += raw[j];
				j++;
			}
			if (j < raw.length && raw[j] === '.') {
				// floating-point token — skip it
				j++;
				while (j < raw.length && /[0-9eE+\-.]/.test(raw[j])) j++;
				i = j;
				continue;
			}
			if (j < raw.length && (raw[j] === 'e' || raw[j] === 'E')) {
				j++;
				if (raw[j] === '+' || raw[j] === '-') j++;
				while (j < raw.length && /[0-9]/.test(raw[j])) j++;
				i = j;
				continue;
			}
			const trimmed = digits.replace(/^0+/, '') || '0';
			if (trimmed.length > 15) return true;
			const value = Number(raw.slice(i, j));
			if (!Number.isSafeInteger(value)) return true;
			i = j;
			continue;
		}
		i++;
	}
	return false;
}

function lineColumnAt(raw: string, position: number): { line: number; column: number } {
	const before = raw.slice(0, Math.max(0, position));
	const lines = before.split(/\r\n|\r|\n/);
	return { line: lines.length, column: lines[lines.length - 1].length + 1 };
}

export function parseJson(raw: string): JsonParseResult {
	if (raw.length > MAX_JSON_CHARS) {
		return {
			ok: false,
			error: {
				line: 1,
				column: 1,
				position: 0,
				message: `Input exceeds the ${(MAX_JSON_CHARS / 1_000_000).toFixed(0)} million character limit.`
			}
		};
	}
	try {
		const value = JSON.parse(raw);
		return { ok: true, value, unsafeNumber: hasUnsafeInteger(raw) };
	} catch (error) {
		const message = error instanceof Error ? error.message : 'Invalid JSON';
		const positionMatch = message.match(/position\s+(\d+)/i);
		const lineColMatch = message.match(/line\s+(\d+)\s+column\s+(\d+)/i);
		let position = positionMatch ? Number(positionMatch[1]) : Math.max(0, raw.length - 1);
		let line: number;
		let column: number;
		if (lineColMatch) {
			line = Number(lineColMatch[1]);
			column = Number(lineColMatch[2]);
		} else {
			const lc = lineColumnAt(raw, position);
			line = lc.line;
			column = lc.column;
		}
		if (position < 0) position = 0;
		return { ok: false, error: { line, column, position, message } };
	}
}

export function formatJson(value: unknown, indent: number | '\t'): string {
	return JSON.stringify(value, null, indent === '\t' ? '\t' : Math.max(0, Math.min(10, indent)));
}
