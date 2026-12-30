import { describe, expect, it } from 'vitest';
import { parseNasaRss } from './nasa-news';

describe('parseNasaRss', () => {
	it('extracts titles, links, and publication dates', () => {
		const xml = `
			<item>
				<title>APOD: Test sky</title>
				<link>https://science.nasa.gov/example</link>
				<pubDate>Wed, 30 Dec 2026 05:05:00 +0000</pubDate>
			</item>
		`;
		expect(parseNasaRss(xml)).toEqual([
			{
				title: 'APOD: Test sky',
				href: 'https://science.nasa.gov/example',
				publishedAt: 'Wed, 30 Dec 2026 05:05:00 +0000'
			}
		]);
	});
});
