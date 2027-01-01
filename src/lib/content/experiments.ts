import { socialImageFor, type ExperimentDefinition } from './resources';

type ExperimentInput = Omit<
	ExperimentDefinition,
	'kind' | 'publishedAt' | 'updatedAt' | 'status' | 'socialImage'
>;

function experiment(input: ExperimentInput): ExperimentDefinition {
	return {
		...input,
		kind: 'experiment',
		publishedAt: '2027-01-01',
		updatedAt: '2027-01-01',
		status: 'published',
		socialImage: socialImageFor('lab', input.slug)
	};
}

export const experiments: readonly ExperimentDefinition[] = [
	experiment({
		slug: 'interactive-gradient-field',
		title: 'Interactive gradient field',
		shortDescription:
			'A drifting mesh-like field of layered gradients that reacts to pointer movement.',
		description:
			'Layered radial gradients drift slowly and lean toward the pointer, creating a soft interactive colour field.',
		concept:
			'Explore how a small number of radial gradients can feel like a moving colour field when their positions are animated subtly.',
		category: 'Color',
		tags: ['CSS', 'Gradients', 'Pointer', 'Color'],
		featured: true,
		seoTitle: 'Interactive Gradient Field — Creative Coding Experiment',
		seoDescription:
			'An interactive CSS and pointer-driven gradient field experiment with reduced-motion fallback.',
		technology: ['CSS gradients', 'Pointer events', 'requestAnimationFrame'],
		controls: ['Move pointer to steer the field', 'Toggle motion', 'Reset position'],
		relatedTools: ['gradient-generator', 'tailwind-colors'],
		relatedExperiments: ['noise-gradients', 'generative-color']
	}),
	experiment({
		slug: 'magnetic-typography',
		title: 'Magnetic typography',
		shortDescription: 'Each letter leans toward the pointer and springs back when it leaves.',
		description:
			'Letters respond independently to pointer distance with a restrained magnetic pull and spring reset.',
		concept: 'Type can behave like a physical material without losing readability.',
		category: 'Typography',
		tags: ['Typography', 'Pointer', 'CSS transforms', 'Motion'],
		featured: true,
		seoTitle: 'Magnetic Typography — Interactive Type Experiment',
		seoDescription:
			'An interactive typography experiment where letters pull toward the pointer with a reduced-motion fallback.',
		technology: ['CSS transforms', 'Pointer events', 'requestAnimationFrame'],
		controls: ['Move pointer over the word', 'Reset'],
		relatedTools: ['easing-generator', 'gradient-generator'],
		relatedExperiments: ['variable-font', 'typography-distortion']
	}),
	experiment({
		slug: 'fluid-cursor',
		title: 'Fluid cursor',
		shortDescription: 'A soft trail of colour follows the pointer like a slow liquid brush.',
		description:
			'A canvas trail with additive fading blobs follows pointer movement and slowly diffuses over time.',
		concept: 'Motion trails make pointer input feel continuous rather than discrete.',
		category: 'Motion',
		tags: ['Canvas', 'Pointer', 'Motion', 'Color'],
		seoTitle: 'Fluid Cursor — Canvas Motion Experiment',
		seoDescription:
			'A pointer-driven fluid cursor trail rendered on canvas with cleanup and reduced-motion fallback.',
		technology: ['Canvas 2D', 'Pointer events', 'requestAnimationFrame'],
		controls: ['Move pointer or drag on touch', 'Adjust trail size', 'Reset'],
		relatedTools: ['gradient-generator'],
		relatedExperiments: ['particle-field', 'magnetic-typography']
	}),
	experiment({
		slug: 'noise-gradients',
		title: 'Noise-based gradients',
		shortDescription:
			'Generated grain modulates gradient colour for a tactile, print-like surface.',
		description:
			'A small procedural noise pass modulates broad gradient fields, showing how grain changes the feel of digital colour.',
		concept:
			'Subtle noise can turn a smooth CSS gradient into a textured surface without image assets.',
		category: 'Color',
		tags: ['Canvas', 'Noise', 'Gradients', 'Generative'],
		seoTitle: 'Noise-Based Gradients — Generative Surface Experiment',
		seoDescription:
			'A canvas experiment combining procedural noise and gradients with adjustable scale and seed.',
		technology: ['Canvas 2D', 'Deterministic value noise'],
		controls: ['Grain scale', 'Noise amount', 'Regenerate seed', 'Reset'],
		relatedTools: ['gradient-generator', 'color-converter'],
		relatedExperiments: ['interactive-gradient-field', 'generative-color']
	}),
	experiment({
		slug: 'typography-distortion',
		title: 'Typography distortion',
		shortDescription: 'SVG displacement bends a headline around the pointer.',
		description:
			'An SVG turbulence displacement filter bends large type near the pointer while keeping crisp fallback text.',
		concept:
			'Filters can animate letterforms without shipping a custom font or heavy rendering engine.',
		category: 'Typography',
		tags: ['SVG', 'Filters', 'Typography', 'Pointer'],
		seoTitle: 'Interactive Typography Distortion Experiment',
		seoDescription:
			'An interactive SVG filter typography distortion experiment with keyboard-accessible controls and reduced-motion fallback.',
		technology: ['SVG filters', 'CSS variables', 'Pointer events'],
		controls: ['Move pointer across the type', 'Displace amount', 'Reset'],
		relatedTools: ['easing-generator'],
		relatedExperiments: ['magnetic-typography', 'variable-font']
	}),
	experiment({
		slug: 'scroll-driven-typography',
		title: 'Scroll-driven typography',
		shortDescription:
			'Headline scale and tracking shift as the section moves through the viewport.',
		description:
			'A sticky typographic composition changes scale, weight and spacing based on scroll progress while remaining readable.',
		concept:
			'Scroll can act as a timeline for hierarchy and emphasis without hijacking native scrolling.',
		category: 'Typography',
		tags: ['Scroll', 'Typography', 'CSS', 'Motion'],
		seoTitle: 'Scroll-Driven Typography Experiment',
		seoDescription:
			'A scroll-driven typography experiment using native scrolling and a sticky composition with reduced-motion fallback.',
		technology: ['Native scroll', 'CSS transforms', 'requestAnimationFrame'],
		controls: ['Scroll through the stage', 'Reset to start'],
		relatedTools: ['clamp-calculator', 'css-unit-converter'],
		relatedExperiments: ['variable-font', 'swiss-grid']
	}),
	experiment({
		slug: 'particle-field',
		title: 'Particle field',
		shortDescription: 'A quiet field of drifting particles connects nearby points with fine lines.',
		description:
			'Particles drift across a canvas; nearby points link with thin lines while the pointer gently repels them.',
		concept:
			'Simple local rules create complex, calm movement that still respects performance constraints.',
		category: 'Motion',
		tags: ['Canvas', 'Particles', 'Motion', 'Generative'],
		seoTitle: 'Particle Field — Canvas Creative Coding Experiment',
		seoDescription:
			'A canvas particle field with proximity lines, pointer repulsion, adjustable density and reduced-motion fallback.',
		technology: ['Canvas 2D', 'Pointer events', 'requestAnimationFrame'],
		controls: ['Move pointer', 'Density', 'Connection distance', 'Reset'],
		relatedTools: ['easing-generator'],
		relatedExperiments: ['fluid-cursor', 'geometric-grid']
	}),
	experiment({
		slug: 'ascii-typography',
		title: 'ASCII typography',
		shortDescription: 'A text word rendered as a reactive field of characters.',
		description:
			'Generates a character grid representing a word shape, with subtle pointer-driven character transitions.',
		concept: 'Text grids can be playful and expressive while staying lightweight and selectable.',
		category: 'Typography',
		tags: ['ASCII', 'Typography', 'Canvas', 'Pointer'],
		seoTitle: 'ASCII Typography — Text Grid Experiment',
		seoDescription:
			'An ASCII typography experiment that maps a headline to a character grid with pointer interaction and reduced-motion fallback.',
		technology: ['Canvas offscreen sampling', 'DOM text grid'],
		controls: ['Move pointer over the grid', 'Character set', 'Reset'],
		relatedTools: ['word-counter', 'case-converter'],
		relatedExperiments: ['typography-distortion', 'variable-font']
	}),
	experiment({
		slug: 'geometric-grid',
		title: 'Animated geometric grid',
		shortDescription: 'A modular field of squares turns, scales and fades in a slow wave.',
		description:
			'A grid of geometric cells animates opacity and rotation based on distance and time.',
		concept: 'Modular systems create rhythm from repetition and small variations.',
		category: 'Generative',
		tags: ['Grid', 'Geometry', 'Canvas', 'Motion'],
		seoTitle: 'Animated Geometric Grid Experiment',
		seoDescription:
			'An animated geometric grid experiment exploring repetition, rotation and opacity with performance-conscious rendering.',
		technology: ['Canvas 2D', 'requestAnimationFrame'],
		controls: ['Move pointer', 'Grid density', 'Speed', 'Reset'],
		relatedTools: ['grid-generator', 'aspect-ratio'],
		relatedExperiments: ['particle-field', 'swiss-grid']
	}),
	experiment({
		slug: 'generative-color',
		title: 'Generative color compositions',
		shortDescription: 'Seeded compositions of colour blocks and circles generated in the browser.',
		description:
			'A seeded composition generator produces poster-like arrangements from the current palette language.',
		concept: 'Deterministic randomness lets an exploration be shareable and repeatable.',
		category: 'Color',
		tags: ['Generative', 'Color', 'Canvas', 'Seed'],
		seoTitle: 'Generative Color Compositions Experiment',
		seoDescription:
			'A seeded generative colour composition experiment with poster-like shapes and one-click regeneration.',
		technology: ['Canvas 2D', 'Seeded PRNG'],
		controls: ['Regenerate composition', 'Shape count', 'Palette mode', 'Reset'],
		relatedTools: ['gradient-generator', 'tailwind-colors', 'color-converter'],
		relatedExperiments: ['interactive-gradient-field', 'noise-gradients']
	}),
	experiment({
		slug: 'image-displacement',
		title: 'Image displacement effects',
		shortDescription: 'An SVG displacement filter warps a generated pattern around the pointer.',
		description:
			'A generated geometric texture is warped using an SVG displacement map controlled by pointer proximity.',
		concept: 'Displacement maps can create liquid distortions without a WebGL pipeline.',
		category: 'Motion',
		tags: ['SVG', 'Filters', 'Displacement', 'Pointer'],
		seoTitle: 'Image Displacement Effect Experiment',
		seoDescription:
			'An SVG displacement filter experiment warping a generated pattern around the pointer with reduced-motion fallback.',
		technology: ['SVG filters', 'Canvas-generated data URL', 'Pointer events'],
		controls: ['Move pointer', 'Displacement strength', 'Reset'],
		relatedTools: ['svg-optimizer', 'image-compressor'],
		relatedExperiments: ['typography-distortion', 'fluid-cursor']
	}),
	experiment({
		slug: 'swiss-grid',
		title: 'Interactive Swiss grid',
		shortDescription: 'Hover or tap cells to reveal a typographic grid composition.',
		description:
			'A strict modular grid reveals colour, rules and type as cells are hovered or focused.',
		concept: 'The grid itself becomes the interaction surface while keeping the layout rigorous.',
		category: 'Grid',
		tags: ['CSS Grid', 'Typography', 'Interaction'],
		seoTitle: 'Interactive Swiss Grid Experiment',
		seoDescription:
			'An interactive CSS grid experiment with keyboard-focusable cells and Swiss-inspired typographic layout.',
		technology: ['CSS Grid', 'Pointer events', 'Keyboard focus'],
		controls: ['Hover, focus or tap cells', 'Reset grid'],
		relatedTools: ['grid-generator', 'box-shadow-generator'],
		relatedExperiments: ['geometric-grid', 'scroll-driven-typography']
	}),
	experiment({
		slug: 'day-palette',
		title: 'Dynamic day-based color system',
		shortDescription: 'Preview the portfolio’s seven weekday palettes and gradient treatments.',
		description:
			'Switch between the seven daily palettes used by the portfolio and see how one gradient system adapts to text and surfaces.',
		concept: 'One structured palette system creates daily variety without ad-hoc colours.',
		category: 'Color',
		tags: ['Color System', 'Palettes', 'Daily Palette'],
		seoTitle: 'Dynamic Day-Based Color System Experiment',
		seoDescription:
			'Preview the palette system used across the portfolio with seven weekday gradients and text-safe stops.',
		technology: ['CSS custom properties', 'Shared palette data'],
		controls: ['Select weekday', 'Reset'],
		relatedTools: ['gradient-generator', 'tailwind-colors', 'contrast-checker'],
		relatedExperiments: ['interactive-gradient-field', 'generative-color']
	}),
	experiment({
		slug: 'easing-visualizer',
		title: 'Custom easing visualizer',
		shortDescription: 'Compare cubic-bezier motion curves with a live dot and progress bars.',
		description:
			'A visual playground for cubic-bezier curves: drag or edit control points, play motion and compare timing.',
		concept: 'Seeing distance and timing together makes easing decisions clearer.',
		category: 'Motion',
		tags: ['CSS', 'Easing', 'Animation', 'Motion'],
		featured: true,
		seoTitle: 'Custom Easing Visualizer Experiment',
		seoDescription:
			'A cubic-bezier easing visualizer with draggable control points, motion preview and CSS output.',
		technology: ['SVG', 'CSS cubic-bezier', 'Pointer events'],
		controls: ['Drag control points', 'Play motion', 'Preset curves', 'Reset'],
		relatedTools: ['easing-generator', 'box-shadow-generator'],
		relatedExperiments: ['magnetic-typography', 'particle-field']
	}),
	experiment({
		slug: 'variable-font',
		title: 'Variable font playground',
		shortDescription: 'Adjust variable font weight, size, spacing and width settings on live text.',
		description:
			'Explore variable font settings using the locally hosted Space Grotesk and Inter variable fonts with live text and layout controls.',
		concept:
			'Variable fonts compress a type family into one file and expose continuous axes for expressive typography.',
		category: 'Typography',
		tags: ['Typography', 'Variable Fonts', 'CSS', 'Fonts'],
		featured: true,
		seoTitle: 'Variable Font Playground Experiment',
		seoDescription:
			'A variable font playground using local fonts to explore weight, size, letter spacing and line height.',
		technology: ['CSS font-variation-settings', 'Local WOFF2 fonts'],
		controls: ['Weight', 'Font size', 'Letter spacing', 'Line height', 'Text input', 'Reset'],
		relatedTools: ['clamp-calculator', 'css-unit-converter', 'contrast-checker'],
		relatedExperiments: ['magnetic-typography', 'typography-distortion', 'scroll-driven-typography']
	})
];

export const publishedExperiments = experiments.filter((item) => item.status === 'published');
export const experimentCategories = Array.from(
	new Set(publishedExperiments.map((item) => item.category))
);

export function getExperiment(slug: string): ExperimentDefinition | undefined {
	return publishedExperiments.find((item) => item.slug === slug);
}

export function experimentsBySlugs(slugs: readonly string[] | undefined): ExperimentDefinition[] {
	if (!slugs) return [];
	return slugs
		.map((slug) => getExperiment(slug))
		.filter((item): item is ExperimentDefinition => Boolean(item));
}
