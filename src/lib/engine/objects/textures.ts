import {
	CanvasTexture,
	Color,
	LinearFilter,
	RepeatWrapping,
	SRGBColorSpace,
	type Texture
} from 'three';
import type { PlanetTextureKind } from '#lib/types/models.js';

const cache = new Map<PlanetTextureKind, Texture>();

export function getProceduralTexture(kind: PlanetTextureKind): Texture {
	const existing = cache.get(kind);
	if (existing) return existing;
	const canvas = document.createElement('canvas');
	canvas.width = 512;
	canvas.height = 256;
	const ctx = canvas.getContext('2d');
	if (!ctx) {
		const fallback = new CanvasTexture(canvas);
		cache.set(kind, fallback);
		return fallback;
	}
	paint(ctx, kind, canvas.width, canvas.height);
	const texture = new CanvasTexture(canvas);
	texture.colorSpace = SRGBColorSpace;
	texture.anisotropy = 4;
	texture.minFilter = LinearFilter;
	texture.wrapS = RepeatWrapping;
	cache.set(kind, texture);
	return texture;
}

export function getRingTexture(): Texture {
	const canvas = document.createElement('canvas');
	canvas.width = 512;
	canvas.height = 64;
	const ctx = canvas.getContext('2d');
	if (ctx) {
		const gradient = ctx.createLinearGradient(0, 0, 512, 0);
		gradient.addColorStop(0, 'rgba(230,220,190,0)');
		gradient.addColorStop(0.18, 'rgba(230,220,190,0.15)');
		gradient.addColorStop(0.35, 'rgba(245,232,196,0.85)');
		gradient.addColorStop(0.5, 'rgba(180,160,120,0.25)');
		gradient.addColorStop(0.68, 'rgba(236,220,180,0.7)');
		gradient.addColorStop(1, 'rgba(230,220,190,0)');
		ctx.fillStyle = gradient;
		ctx.fillRect(0, 0, 512, 64);
	}
	const texture = new CanvasTexture(canvas);
	texture.colorSpace = SRGBColorSpace;
	return texture;
}

function paint(
	ctx: CanvasRenderingContext2D,
	kind: PlanetTextureKind,
	width: number,
	height: number
): void {
	const palettes: Record<PlanetTextureKind, [string, string, string]> = {
		sun: ['#ffdd88', '#ff9a3c', '#ff5a1f'],
		mercury: ['#8d8a86', '#cfc8be', '#5c5854'],
		venus: ['#d8b56a', '#f0d7a2', '#a67c3d'],
		earth: ['#1d4f91', '#2f8f5b', '#d9e7f5'],
		mars: ['#8a3414', '#c45a2a', '#e0a070'],
		jupiter: ['#c9a27a', '#efe0c4', '#8a5a3a'],
		saturn: ['#dcc89a', '#f3e6c4', '#b89a68'],
		uranus: ['#8fd4dc', '#c8f1f4', '#5aa8b4'],
		neptune: ['#2a4ecf', '#5d86ff', '#1a2f86'],
		moon: ['#8d8a84', '#d5d1c8', '#5c5954'],
		ice: ['#cfe8ee', '#f4fbff', '#8fb8c4'],
		rock: ['#6d6258', '#b3a394', '#3f3832']
	};
	const [a, b, c] = palettes[kind];
	const gradient = ctx.createLinearGradient(0, 0, 0, height);
	gradient.addColorStop(0, a);
	gradient.addColorStop(0.5, b);
	gradient.addColorStop(1, c);
	ctx.fillStyle = gradient;
	ctx.fillRect(0, 0, width, height);
	speckle(ctx, width, height, kind === 'sun' ? 0.08 : 0.12);

	if (kind === 'jupiter' || kind === 'saturn' || kind === 'venus') {
		for (let y = 0; y < height; y += 7) {
			ctx.fillStyle = y % 14 === 0 ? 'rgba(255,255,255,0.12)' : 'rgba(40,20,10,0.12)';
			ctx.fillRect(0, y, width, 4);
		}
	}

	if (kind === 'earth') {
		ctx.fillStyle = '#1f7a4d';
		blob(ctx, 78, 92, 62, 38);
		blob(ctx, 118, 128, 34, 48);
		blob(ctx, 246, 108, 78, 46);
		blob(ctx, 292, 148, 40, 28);
		blob(ctx, 404, 78, 54, 32);
		blob(ctx, 430, 150, 28, 22);
		ctx.fillStyle = '#c9a36a';
		blob(ctx, 250, 96, 36, 18);
		ctx.fillStyle = 'rgba(236,244,255,0.82)';
		ctx.fillRect(0, 0, width, 18);
		ctx.fillRect(0, height - 20, width, 20);
		ctx.fillStyle = 'rgba(255,255,255,0.42)';
		blob(ctx, 160, 46, 90, 16);
		blob(ctx, 330, 176, 78, 14);
		blob(ctx, 40, 160, 50, 12);
	}

	if (kind === 'mars' || kind === 'mercury' || kind === 'moon' || kind === 'rock') {
		for (let i = 0; i < 80; i += 1) {
			ctx.fillStyle = `rgba(0,0,0,${0.08 + Math.random() * 0.12})`;
			ctx.beginPath();
			ctx.arc(Math.random() * width, Math.random() * height, 2 + Math.random() * 8, 0, Math.PI * 2);
			ctx.fill();
		}
	}

	if (kind === 'sun') {
		for (let i = 0; i < 40; i += 1) {
			ctx.fillStyle = `rgba(255,255,220,${0.08 + Math.random() * 0.12})`;
			blob(ctx, Math.random() * width, Math.random() * height, 30, 12);
		}
	}

	if (kind === 'jupiter') {
		ctx.fillStyle = '#b5523a';
		ctx.beginPath();
		ctx.ellipse(340, 150, 28, 16, 0.2, 0, Math.PI * 2);
		ctx.fill();
	}

	void Color;
}

function blob(ctx: CanvasRenderingContext2D, x: number, y: number, rx: number, ry: number): void {
	ctx.beginPath();
	ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
	ctx.fill();
}

function speckle(
	ctx: CanvasRenderingContext2D,
	width: number,
	height: number,
	alpha: number
): void {
	for (let i = 0; i < 900; i += 1) {
		ctx.fillStyle = `rgba(255,255,255,${Math.random() * alpha})`;
		ctx.fillRect(Math.random() * width, Math.random() * height, 1.4, 1.4);
	}
}
