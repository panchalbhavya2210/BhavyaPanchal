export type LoadedImage = {
	image: HTMLImageElement;
	width: number;
	height: number;
	name: string;
	size: number;
	type: string;
};

export const IMAGE_MAX_BYTES = 20 * 1024 * 1024;
export const ALLOWED_IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/webp'] as const;

export async function loadImageFile(file: File): Promise<LoadedImage> {
	if (!ALLOWED_IMAGE_TYPES.includes(file.type as (typeof ALLOWED_IMAGE_TYPES)[number])) {
		throw new Error('Choose a PNG, JPEG or WebP image.');
	}
	if (file.size > IMAGE_MAX_BYTES) {
		throw new Error('Image is larger than the 20 MB limit.');
	}
	const url = URL.createObjectURL(file);
	try {
		const image = new Image();
		image.decoding = 'async';
		await new Promise<void>((resolve, reject) => {
			image.onload = () => resolve();
			image.onerror = () => reject(new Error('Could not decode this image file.'));
			image.src = url;
		});
		return {
			image,
			width: image.naturalWidth,
			height: image.naturalHeight,
			name: file.name,
			size: file.size,
			type: file.type
		};
	} finally {
		URL.revokeObjectURL(url);
	}
}

export function createCanvas(width: number, height: number): HTMLCanvasElement {
	const canvas = document.createElement('canvas');
	canvas.width = Math.max(1, Math.round(width));
	canvas.height = Math.max(1, Math.round(height));
	return canvas;
}

export function encodeCanvas(
	canvas: HTMLCanvasElement,
	type: string,
	quality: number
): Promise<Blob> {
	return new Promise((resolve, reject) => {
		canvas.toBlob(
			(blob) => {
				if (blob) resolve(blob);
				else reject(new Error('The browser could not encode this image.'));
			},
			type,
			type === 'image/png' ? undefined : quality
		);
	});
}

export function drawImageToCanvas(
	image: HTMLImageElement,
	width: number,
	height: number,
	background?: string
): HTMLCanvasElement {
	const canvas = createCanvas(width, height);
	const ctx = canvas.getContext('2d');
	if (!ctx) throw new Error('Canvas 2D is not available in this browser.');
	if (background) {
		ctx.fillStyle = background;
		ctx.fillRect(0, 0, canvas.width, canvas.height);
	}
	ctx.imageSmoothingEnabled = true;
	ctx.imageSmoothingQuality = 'high';
	ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
	return canvas;
}
