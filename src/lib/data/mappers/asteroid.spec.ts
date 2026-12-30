import { describe, expect, it } from 'vitest';
import { mapNeoFeed } from './asteroid';

describe('mapNeoFeed', () => {
	it('converts numeric strings and sorts by miss distance', () => {
		const items = mapNeoFeed({
			near_earth_objects: {
				'2026-12-30': [
					{
						id: '2',
						name: 'Far',
						is_potentially_hazardous_asteroid: false,
						is_sentry_object: false,
						close_approach_data: [
							{
								close_approach_date: '2026-12-30',
								relative_velocity: { kilometers_per_second: '10' },
								miss_distance: { kilometers: '9000', lunar: '2' }
							}
						]
					},
					{
						id: '1',
						name: 'Near',
						is_potentially_hazardous_asteroid: true,
						is_sentry_object: false,
						estimated_diameter: {
							meters: { estimated_diameter_min: 10, estimated_diameter_max: 20 }
						},
						close_approach_data: [
							{
								close_approach_date: '2026-12-30',
								relative_velocity: { kilometers_per_second: '4.5' },
								miss_distance: { kilometers: '1000', lunar: '0.2' }
							}
						]
					}
				]
			}
		});
		expect(items[0]?.name).toBe('Near');
		expect(items[0]?.velocityKms).toBe(4.5);
		expect(items[0]?.diameterMinM).toBe(10);
	});
});
