import { describe, expect, it } from 'vitest';
import { mapApod } from './apod';

describe('mapApod', () => {
	it('strips HTML and maps image fields', () => {
		const item = mapApod({
			date: '2026-12-30',
			title: 'Geminids',
			explanation: '<strong>Explanation:</strong> Meteors',
			media_type: 'image',
			url: 'https://example.com/page',
			hdurl: 'https://example.com/image.jpg',
			permalink: 'https://science.nasa.gov/example',
			credit: '<a href="mailto:x">Likai Lin</a>',
			copyright: null,
			alt: 'Night sky'
		});
		expect(item.explanation).toBe('Explanation: Meteors');
		expect(item.credit).toBe('Likai Lin');
		expect(item.imageUrl).toBe('https://example.com/image.jpg');
	});
});
