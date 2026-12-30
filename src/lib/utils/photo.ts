export function captureScenePhoto(filename = 'cosmos-scene.png'): boolean {
	const canvas = document.querySelector('canvas');
	if (!(canvas instanceof HTMLCanvasElement)) return false;
	try {
		const link = document.createElement('a');
		link.href = canvas.toDataURL('image/png');
		link.download = filename;
		link.click();
		return true;
	} catch {
		return false;
	}
}
