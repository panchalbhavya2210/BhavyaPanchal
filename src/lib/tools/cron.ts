export type CronField = {
	raw: string;
	values: Set<number>;
	restricted: boolean;
	label: string;
};

export type ParsedCron = {
	minute: CronField;
	hour: CronField;
	dayOfMonth: CronField;
	month: CronField;
	dayOfWeek: CronField;
};

export type CronValidation = { valid: true; parsed: ParsedCron } | { valid: false; error: string };

const MONTH_NAMES: Record<string, number> = {
	JAN: 1,
	FEB: 2,
	MAR: 3,
	APR: 4,
	MAY: 5,
	JUN: 6,
	JUL: 7,
	AUG: 8,
	SEP: 9,
	OCT: 10,
	NOV: 11,
	DEC: 12
};
const DOW_NAMES: Record<string, number> = {
	SUN: 0,
	MON: 1,
	TUE: 2,
	WED: 3,
	THU: 4,
	FRI: 5,
	SAT: 6
};

function parseAtom(token: string, names?: Record<string, number>): number | null {
	const upper = token.toUpperCase();
	if (names && upper in names) return names[upper];
	if (!/^\d+$/.test(token)) return null;
	return Number(token);
}

function parseField(
	raw: string,
	min: number,
	max: number,
	names?: Record<string, number>,
	options?: { allowSevenAsSunday?: boolean }
): CronField | string {
	const trimmed = raw.trim();
	if (!trimmed) return 'Field cannot be empty.';
	const values = new Set<number>();
	const parts = trimmed.split(',');
	for (const part of parts) {
		if (!part) return `Empty list item in "${trimmed}".`;
		const [rangePart, stepPart] = part.split('/');
		if (part.split('/').length > 2) return `Invalid step syntax "${part}".`;
		let step = 1;
		if (stepPart !== undefined) {
			if (!/^\d+$/.test(stepPart) || Number(stepPart) < 1) return `Invalid step "${stepPart}".`;
			step = Number(stepPart);
		}
		let start: number;
		let end: number;
		if (rangePart === '*') {
			start = min;
			end = max;
		} else if (rangePart.includes('-')) {
			const bounds = rangePart.split('-');
			if (bounds.length !== 2) return `Invalid range "${rangePart}".`;
			const parsedStart = parseAtom(bounds[0], names);
			const parsedEnd = parseAtom(bounds[1], names);
			if (parsedStart === null || parsedEnd === null) return `Invalid range value in "${part}".`;
			start = parsedStart;
			end = options?.allowSevenAsSunday && parsedEnd === 7 ? 7 : parsedEnd;
		} else {
			const parsed = parseAtom(rangePart, names);
			if (parsed === null) return `Invalid value "${rangePart}".`;
			start = parsed;
			end = parsed;
		}
		if (start < min || end > max || start > end)
			return `Value out of range in "${part}" (allowed ${min}-${max}).`;
		for (let val = start; val <= end; val += step) {
			values.add(options?.allowSevenAsSunday && val === 7 ? 0 : val);
		}
	}
	if (!values.size) return `No values produced for "${trimmed}".`;
	return { raw: trimmed, values, restricted: trimmed !== '*', label: trimmed };
}

export function parseCron(expression: string): CronValidation {
	const fields = expression.trim().split(/\s+/);
	if (fields.length !== 5) {
		return {
			valid: false,
			error: 'Use exactly 5 fields: minute hour day-of-month month day-of-week.'
		};
	}
	const minute = parseField(fields[0], 0, 59);
	const hour = parseField(fields[1], 0, 23);
	const dayOfMonth = parseField(fields[2], 1, 31);
	const month = parseField(fields[3], 1, 12, MONTH_NAMES);
	const dayOfWeek = parseField(fields[4], 0, 7, DOW_NAMES, { allowSevenAsSunday: true });
	for (const [label, field] of [
		['minute', minute],
		['hour', hour],
		['day-of-month', dayOfMonth],
		['month', month],
		['day-of-week', dayOfWeek]
	] as const) {
		if (typeof field === 'string') return { valid: false, error: `${label}: ${field}` };
	}
	return {
		valid: true,
		parsed: {
			minute: minute as CronField,
			hour: hour as CronField,
			dayOfMonth: dayOfMonth as CronField,
			month: month as CronField,
			dayOfWeek: dayOfWeek as CronField
		}
	};
}

const DOW_LABELS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTH_LABELS = [
	'January',
	'February',
	'March',
	'April',
	'May',
	'June',
	'July',
	'August',
	'September',
	'October',
	'November',
	'December'
];

function listValues(set: Set<number>): string {
	return [...set].sort((a, b) => a - b).join(', ');
}

export function describeCron(expression: string): string {
	const check = parseCron(expression);
	if (!check.valid) return check.error;
	const { minute, hour, dayOfMonth, month, dayOfWeek } = check.parsed;
	if (
		!minute.restricted &&
		!hour.restricted &&
		!dayOfMonth.restricted &&
		!month.restricted &&
		!dayOfWeek.restricted
	) {
		return 'Every minute';
	}
	if (
		minute.raw.startsWith('*/') &&
		!hour.restricted &&
		!dayOfMonth.restricted &&
		!month.restricted &&
		!dayOfWeek.restricted
	) {
		return `Every ${minute.raw.slice(2)} minutes`;
	}
	if (minute.values.size === 1 && hour.values.size === 1) {
		const h = [...hour.values][0];
		const m = [...minute.values][0];
		const time = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
		let suffix = '';
		if (month.restricted)
			suffix += ` in ${[...month.values]
				.sort((a, b) => a - b)
				.map((v) => MONTH_LABELS[v - 1])
				.join(', ')}`;
		if (dayOfMonth.restricted) suffix += ` on day ${listValues(dayOfMonth.values)} of the month`;
		if (dayOfWeek.restricted)
			suffix += ` on ${[...dayOfWeek.values]
				.sort((a, b) => a - b)
				.map((v) => DOW_LABELS[v])
				.join(', ')}`;
		return `At ${time}${suffix}`;
	}
	if (
		minute.restricted &&
		minute.values.size === 1 &&
		!month.restricted &&
		!dayOfMonth.restricted &&
		!dayOfWeek.restricted
	) {
		const m = [...minute.values][0];
		if (!hour.restricted) {
			return hour.raw.startsWith('*/')
				? `At minute ${m} every ${hour.raw.slice(2)} hours`
				: `At minute ${m} past hours ${listValues(hour.values)}`;
		}
		return `At minute ${m} past hours ${listValues(hour.values)}`;
	}
	const parts = [
		`minute ${minute.restricted ? listValues(minute.values) : 'every'}`,
		`hour ${hour.restricted ? listValues(hour.values) : 'every'}`,
		`day-of-month ${dayOfMonth.restricted ? listValues(dayOfMonth.values) : 'every'}`,
		`month ${month.restricted ? listValues(month.values) : 'every'}`,
		`day-of-week ${
			dayOfWeek.restricted
				? [...dayOfWeek.values]
						.sort((a, b) => a - b)
						.map((v) => DOW_LABELS[v])
						.join(', ')
				: 'every'
		}`
	];
	return `Run when ${parts.join('; ')}`;
}

type ZonedParts = {
	year: number;
	month: number;
	day: number;
	hour: number;
	minute: number;
	weekday: number;
};

function getZonedParts(date: Date, timeZone: string): ZonedParts {
	const fmt = new Intl.DateTimeFormat('en-US', {
		timeZone,
		year: 'numeric',
		month: '2-digit',
		day: '2-digit',
		hour: '2-digit',
		minute: '2-digit',
		weekday: 'short',
		hourCycle: 'h23'
	});
	const parts = Object.fromEntries(fmt.formatToParts(date).map((p) => [p.type, p.value]));
	const weekdays: Record<string, number> = {
		Sun: 0,
		Mon: 1,
		Tue: 2,
		Wed: 3,
		Thu: 4,
		Fri: 5,
		Sat: 6
	};
	return {
		year: Number(parts.year),
		month: Number(parts.month),
		day: Number(parts.day),
		hour: Number(parts.hour),
		minute: Number(parts.minute),
		weekday: weekdays[parts.weekday] ?? 0
	};
}

/** Milliseconds that must be added to UTC to represent wall-clock time in timeZone. */
function timeZoneOffsetMs(date: Date, timeZone: string): number {
	const parts = getZonedParts(date, timeZone);
	const asUtc = Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute);
	return asUtc - (date.getTime() - (date.getTime() % 60000));
}

function wallClockToInstant(wallUtcMs: number, timeZone: string): Date {
	let guess = new Date(wallUtcMs);
	const offset1 = timeZoneOffsetMs(guess, timeZone);
	guess = new Date(wallUtcMs - offset1);
	const offset2 = timeZoneOffsetMs(guess, timeZone);
	if (offset2 !== offset1) guess = new Date(wallUtcMs - offset2);
	return guess;
}

export function nextCronRuns(
	expression: string,
	from: Date,
	timeZone: string,
	count = 5
): { runs: Date[]; truncated: boolean; error?: string } {
	const check = parseCron(expression);
	if (!check.valid) return { runs: [], truncated: false, error: check.error };
	const { minute, hour, dayOfMonth, month, dayOfWeek } = check.parsed;
	let actualStart: Date;
	try {
		actualStart = new Date(from.getTime());
		if (Number.isNaN(actualStart.getTime())) throw new Error('Invalid date');
		// Validate timezone
		new Intl.DateTimeFormat('en-US', { timeZone }).format(actualStart);
	} catch {
		return { runs: [], truncated: false, error: 'Invalid timezone.' };
	}
	const startParts = getZonedParts(actualStart, timeZone);
	// start at next wall-clock minute
	let wall = Date.UTC(
		startParts.year,
		startParts.month - 1,
		startParts.day,
		startParts.hour,
		startParts.minute + 1,
		0
	);
	const runs: Date[] = [];
	let iterations = 0;
	const MAX_ITER = 1_600_000;
	let truncated = false;
	while (runs.length < count && iterations < MAX_ITER) {
		iterations++;
		const d = new Date(wall);
		const year = d.getUTCFullYear();
		const mon = d.getUTCMonth() + 1;
		const dom = d.getUTCDate();
		const dow = d.getUTCDay();
		const manDayOk = dom === 1 && !dayOfMonth.restricted ? true : dayOfMonth.values.has(dom);
		const dowOk = dayOfWeek.values.has(dow);
		let dayOk: boolean;
		if (!dayOfMonth.restricted && !dayOfWeek.restricted) dayOk = true;
		else if (dayOfMonth.restricted && dayOfWeek.restricted) dayOk = manDayOk || dowOk;
		else if (dayOfMonth.restricted) dayOk = dayOfMonth.values.has(dom);
		else dayOk = dowOk;
		if (
			dayOk &&
			month.values.has(mon) &&
			hour.values.has(d.getUTCHours()) &&
			minute.values.has(d.getUTCMinutes())
		) {
			const instant = wallClockToInstant(wall, timeZone);
			// Verify the instant maps back to the same wall-clock time (DST edge guard)
			const back = getZonedParts(instant, timeZone);
			if (
				back.year === year &&
				back.month === mon &&
				back.day === dom &&
				back.hour === d.getUTCHours() &&
				back.minute === d.getUTCMinutes()
			) {
				if (instant.getTime() > from.getTime()) runs.push(instant);
			}
		}
		if (runs.length >= count) break;
		wall += 60_000;
	}
	if (runs.length < count) truncated = true;
	return { runs, truncated };
}

export function formatCronDate(date: Date, timeZone: string): string {
	return new Intl.DateTimeFormat('en-GB', {
		timeZone,
		weekday: 'short',
		year: 'numeric',
		month: 'short',
		day: '2-digit',
		hour: '2-digit',
		minute: '2-digit',
		hourCycle: 'h23',
		timeZoneName: 'short'
	}).format(date);
}

export const CRON_PRESETS: readonly { label: string; expression: string }[] = [
	{ label: 'Every minute', expression: '* * * * *' },
	{ label: 'Every 5 minutes', expression: '*/5 * * * *' },
	{ label: 'Every hour', expression: '0 * * * *' },
	{ label: 'Daily at 09:00', expression: '0 9 * * *' },
	{ label: 'Weekdays at 09:00', expression: '0 9 * * 1-5' },
	{ label: 'Weekly Monday 08:30', expression: '30 8 * * 1' },
	{ label: 'First day of month', expression: '0 0 1 * *' }
];
