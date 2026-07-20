const OUTPUT_SIZE = 1024;
const CONTENT_RATIO = 0.9;
const ALPHA_THRESHOLD = 16;
const NEAR_WHITE_THRESHOLD = 245;
const MIN_CONTENT_AREA_RATIO = 0.01;

interface ContentBounds {
	left: number;
	top: number;
	width: number;
	height: number;
}

async function decodeImage(file: File): Promise<ImageBitmap | HTMLImageElement> {
	if (typeof createImageBitmap === "function") {
		try {
			return await createImageBitmap(file);
		} catch {
			// Fall through to the <img> decode path below.
		}
	}
	const url = URL.createObjectURL(file);
	try {
		const image = new Image();
		image.src = url;
		await image.decode();
		return image;
	} finally {
		URL.revokeObjectURL(url);
	}
}

/**
 * Finds the bounding box of "content" pixels — anything that is neither
 * transparent nor near-white, so both transparent-PNG margins and
 * white-background JPEG margins get trimmed.
 */
function findContentBounds(data: Uint8ClampedArray, width: number, height: number): ContentBounds | null {
	let minX = width;
	let minY = height;
	let maxX = -1;
	let maxY = -1;

	for (let y = 0; y < height; y++) {
		for (let x = 0; x < width; x++) {
			const i = (y * width + x) * 4;
			const red = data[i] ?? 255;
			const green = data[i + 1] ?? 255;
			const blue = data[i + 2] ?? 255;
			const alpha = data[i + 3] ?? 0;
			const isTransparent = alpha < ALPHA_THRESHOLD;
			const isNearWhite = red >= NEAR_WHITE_THRESHOLD && green >= NEAR_WHITE_THRESHOLD && blue >= NEAR_WHITE_THRESHOLD;
			if (isTransparent || isNearWhite) continue;
			if (x < minX) minX = x;
			if (x > maxX) maxX = x;
			if (y < minY) minY = y;
			if (y > maxY) maxY = y;
		}
	}

	if (maxX < minX || maxY < minY) return null;

	const bounds = { left: minX, top: minY, width: maxX - minX + 1, height: maxY - minY + 1 };
	// A near-empty box is likely noise (e.g. a stray watermark pixel) — keep the full image instead.
	if (bounds.width * bounds.height < width * height * MIN_CONTENT_AREA_RATIO) return null;
	return bounds;
}

function canvasToPngFile(canvas: HTMLCanvasElement, originalName: string): Promise<File | null> {
	return new Promise((resolve) => {
		canvas.toBlob((blob) => {
			if (!blob) {
				resolve(null);
				return;
			}
			const baseName = originalName.replace(/\.[^.]+$/, "") || "image";
			resolve(new File([blob], `${baseName}.png`, { type: "image/png" }));
		}, "image/png");
	});
}

/**
 * Normalizes a product image so every upload renders at the same visual size:
 * trims transparent/near-white margins, then centers the content on a fixed
 * square transparent canvas with a consistent margin. Returns the original
 * file unchanged if the image can't be processed — never blocks an upload.
 */
export async function normalizeImage(file: File): Promise<File> {
	try {
		const source = await decodeImage(file);
		const sourceWidth = source.width;
		const sourceHeight = source.height;
		if (!sourceWidth || !sourceHeight) return file;

		const readCanvas = document.createElement("canvas");
		readCanvas.width = sourceWidth;
		readCanvas.height = sourceHeight;
		const readContext = readCanvas.getContext("2d", { willReadFrequently: true });
		if (!readContext) return file;
		readContext.drawImage(source, 0, 0);

		const { data } = readContext.getImageData(0, 0, sourceWidth, sourceHeight);
		const bounds = findContentBounds(data, sourceWidth, sourceHeight) ?? {
			left: 0,
			top: 0,
			width: sourceWidth,
			height: sourceHeight,
		};

		const scale = (OUTPUT_SIZE * CONTENT_RATIO) / Math.max(bounds.width, bounds.height);
		const drawWidth = bounds.width * scale;
		const drawHeight = bounds.height * scale;

		const outputCanvas = document.createElement("canvas");
		outputCanvas.width = OUTPUT_SIZE;
		outputCanvas.height = OUTPUT_SIZE;
		const outputContext = outputCanvas.getContext("2d");
		if (!outputContext) return file;
		outputContext.drawImage(
			readCanvas,
			bounds.left,
			bounds.top,
			bounds.width,
			bounds.height,
			(OUTPUT_SIZE - drawWidth) / 2,
			(OUTPUT_SIZE - drawHeight) / 2,
			drawWidth,
			drawHeight
		);

		return (await canvasToPngFile(outputCanvas, file.name)) ?? file;
	} catch {
		return file;
	}
}
