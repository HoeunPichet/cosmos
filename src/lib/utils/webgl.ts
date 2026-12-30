export function canUseWebGL(): boolean {
	if (typeof document === 'undefined') return false;
	try {
		const canvas = document.createElement('canvas');
		return Boolean(canvas.getContext('webgl2') ?? canvas.getContext('webgl'));
	} catch {
		return false;
	}
}

export function detectDefaultQuality(): 'low' | 'medium' | 'high' {
	if (typeof window === 'undefined') return 'medium';
	const mobile = window.matchMedia('(max-width: 768px)').matches;
	const cores = navigator.hardwareConcurrency ?? 4;
	if (mobile || cores <= 4) return 'low';
	if (cores <= 8) return 'medium';
	return 'high';
}
