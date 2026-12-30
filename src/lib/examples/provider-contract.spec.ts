import { describe, expect, it } from 'vitest';
import { describeProvider } from './provider-contract';
import { ok } from '#lib/utils/result.js';

describe('provider contract', () => {
	it('describes a provider without a plugin framework', () => {
		const provider = {
			id: 'example',
			attribution: 'Example source',
			load: () => Promise.resolve(ok({ value: 1 }, 'live', 'Example source'))
		};
		expect(describeProvider(provider)).toBe('example: Example source');
	});
});
