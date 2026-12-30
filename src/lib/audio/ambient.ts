let context: AudioContext | null = null;
let master: GainNode | null = null;
let started = false;

export async function startAmbient(volume: number): Promise<void> {
	if (typeof window === 'undefined') return;
	context ??= new AudioContext();
	if (context.state === 'suspended') await context.resume();
	if (!started) {
		master = context.createGain();
		master.connect(context.destination);
		const oscillator = context.createOscillator();
		oscillator.type = 'sine';
		oscillator.frequency.value = 82;
		const filter = context.createBiquadFilter();
		filter.type = 'lowpass';
		filter.frequency.value = 240;
		const gain = context.createGain();
		gain.gain.value = 0.18;
		oscillator.connect(filter);
		filter.connect(gain);
		gain.connect(master);
		oscillator.start();
		started = true;
	}
	setAmbientVolume(volume);
}

export function setAmbientVolume(volume: number): void {
	if (!master || !context) return;
	master.gain.setTargetAtTime(Math.max(0, Math.min(1, volume)), context.currentTime, 0.05);
}

export function stopAmbient(): void {
	if (!master || !context) return;
	master.gain.setTargetAtTime(0, context.currentTime, 0.05);
}
