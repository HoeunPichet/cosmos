import { describe, expect, it } from 'vitest';
import { stripHtml } from './html';
import { formatKm } from './format';
import { searchLocal } from '#lib/data/search.js';

describe('stripHtml', () => {
	it('removes tags and decodes entities', () => {
		expect(stripHtml('A &amp; B <em>C</em>')).toBe('A & B C');
	});
});

describe('formatKm', () => {
	it('formats large distances', () => {
		expect(formatKm(2_500_000)).toContain('million km');
	});
});

describe('searchLocal', () => {
	it('finds planets by name', () => {
		expect(searchLocal('mars').some((hit) => hit.href === '/planet/mars')).toBe(true);
	});
});
