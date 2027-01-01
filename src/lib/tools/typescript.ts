export type TsGenOptions = {
	rootName: string;
	exportKeyword: boolean;
	useTypeAliases: boolean;
	optionalNullish: boolean;
};

const IDENTIFIER = /^[A-Za-z_$][A-Za-z0-9_$]*$/;

type Shape =
	| { kind: 'object'; props: Record<string, Shape>; optional: Set<string> }
	| { kind: 'array'; items: Shape[] }
	| { kind: 'primitive'; type: string };

function pascalCase(input: string): string {
	const cleaned = input.replace(/[^A-Za-z0-9]+/g, ' ').trim();
	if (!cleaned) return 'Root';
	return cleaned
		.split(/\s+/)
		.map((part) => part.charAt(0).toUpperCase() + part.slice(1))
		.join('');
}

function propertyKey(key: string): string {
	return IDENTIFIER.test(key) ? key : JSON.stringify(key);
}

function valueToShape(value: unknown): Shape {
	if (value === null) return { kind: 'primitive', type: 'null' };
	if (Array.isArray(value)) {
		return { kind: 'array', items: value.map(valueToShape) };
	}
	const type = typeof value;
	if (type === 'string') return { kind: 'primitive', type: 'string' };
	if (type === 'number') return { kind: 'primitive', type: 'number' };
	if (type === 'boolean') return { kind: 'primitive', type: value ? 'true' : 'false' };
	if (type === 'object') {
		const props: Record<string, Shape> = {};
		for (const [key, child] of Object.entries(value as Record<string, unknown>))
			props[key] = valueToShape(child);
		return { kind: 'object', props, optional: new Set() };
	}
	return { kind: 'primitive', type: 'unknown' };
}

export function jsonToTypeScript(input: unknown, options: TsGenOptions): string {
	const root = valueToShape(input);
	const declarations: string[] = [];
	const usedNames = new Set<string>();
	let rootTypeName = pascalCase(options.rootName);

	function uniqueTypeName(base: string): string {
		let name = base;
		let i = 2;
		while (usedNames.has(name)) name = `${base}${i++}`;
		usedNames.add(name);
		return name;
	}

	function renderInline(shape: Shape, hint: string): string {
		if (shape.kind === 'primitive') return shape.type;
		if (shape.kind === 'array') {
			const item = shape.items[0] ?? { kind: 'primitive', type: 'unknown' };
			return `Array<${renderInline(item, `${hint}Item`)}>`;
		}
		const name = uniqueTypeName(pascalCase(hint));
		emitObject(name, shape);
		return name;
	}

	function emitObject(name: string, shape: Extract<Shape, { kind: 'object' }>) {
		const lines: string[] = [];
		for (const [key, propShape] of Object.entries(shape.props)) {
			const optionalMarker = options.optionalNullish && shape.optional.has(key) ? '?' : '';
			let propType = renderInline(propShape, `${name} ${key}`);
			if (propShape.kind === 'primitive' && propShape.type.includes('null')) {
				if (options.optionalNullish)
					propType =
						propShape.type.replace(/\s*\|\s*null/, '').replace(/null\s*\|\s*/, '') || 'unknown';
				else propType = propShape.type;
				if (options.optionalNullish && !optionalMarker) {
					// make property optional if it can be null
					lines.push(`\t${propertyKey(key)}?: ${propType};`);
					continue;
				}
			}
			lines.push(`\t${propertyKey(key)}${optionalMarker}: ${propType};`);
		}
		if (!lines.length) lines.push('\t[key: string]: unknown;');
		const exportKw = options.exportKeyword ? 'export ' : '';
		declarations.push(
			options.useTypeAliases
				? `${exportKw}type ${name} = {\n${lines.join('\n')}\n};`
				: `${exportKw}interface ${name} {\n${lines.join('\n')}\n}`
		);
	}

	// root naming: if rootName already ends with Interface? keep simple
	if (root.kind === 'object') {
		const rootName = uniqueTypeName(rootTypeName);
		emitObject(rootName, root);
	} else {
		rootTypeName = uniqueTypeName(rootTypeName);
		const exportKw = options.exportKeyword ? 'export ' : '';
		declarations.push(`${exportKw}type ${rootTypeName} = ${renderInline(root, rootTypeName)};`);
	}

	return `${declarations.reverse().join('\n\n')}\n`;
}

export function parseJsonInput(
	raw: string
): { ok: true; value: unknown } | { ok: false; error: string } {
	try {
		return { ok: true, value: JSON.parse(raw) };
	} catch (error) {
		return { ok: false, error: error instanceof Error ? error.message : 'Invalid JSON' };
	}
}
