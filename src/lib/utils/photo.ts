export function captureScenePhoto(filename = 'cosmos-scene.png', scale = 1): boolean {
	const canvas = document.querySelector('canvas');
	if (!(canvas instanceof HTMLCanvasElement)) return false;
	try {
		const output = scale > 1 ? scaleCanvas(canvas, Math.min(scale, 2)) : canvas;
		const link = document.createElement('a');
		link.href = output.toDataURL('image/png');
		link.download = filename;
		link.click();
		return true;
	} catch {
		return false;
	}
}

export function captureDiscoveryCard(options: {
	title: string;
	subtitle: string;
	filename?: string;
}): boolean {
	const canvas = document.querySelector('canvas');
	if (!(canvas instanceof HTMLCanvasElement)) return false;
	try {
		const card = document.createElement('canvas');
		card.width = 1400;
		card.height = 900;
		const ctx = card.getContext('2d');
		if (!ctx) return false;
		ctx.fillStyle = '#08090d';
		ctx.fillRect(0, 0, card.width, card.height);
		ctx.drawImage(canvas, 0, 0, card.width, 720);
		ctx.fillStyle = '#e8ecf5';
		ctx.font = '600 42px Inter, sans-serif';
		ctx.fillText(options.title, 48, 800);
		ctx.fillStyle = '#9aa6bf';
		ctx.font = '24px Inter, sans-serif';
		ctx.fillText(options.subtitle, 48, 848);
		const link = document.createElement('a');
		link.href = card.toDataURL('image/png');
		link.download = options.filename ?? 'cosmos-discovery-card.png';
		link.click();
		return true;
	} catch {
		return false;
	}
}

function scaleCanvas(source: HTMLCanvasElement, scale: number): HTMLCanvasElement {
	const output = document.createElement('canvas');
	output.width = Math.round(source.width * scale);
	output.height = Math.round(source.height * scale);
	const ctx = output.getContext('2d');
	if (!ctx) return source;
	ctx.imageSmoothingEnabled = true;
	ctx.drawImage(source, 0, 0, output.width, output.height);
	return output;
}
