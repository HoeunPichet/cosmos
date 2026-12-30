import { z } from 'zod';

const diameterSchema = z.object({
	estimated_diameter_min: z.number(),
	estimated_diameter_max: z.number()
});

export const neoFeedSchema = z.object({
	element_count: z.number().optional(),
	near_earth_objects: z.record(
		z.string(),
		z.array(
			z.object({
				id: z.string(),
				name: z.string(),
				nasa_jpl_url: z.string().optional().nullable(),
				is_potentially_hazardous_asteroid: z.boolean().optional().default(false),
				is_sentry_object: z.boolean().optional().default(false),
				estimated_diameter: z
					.object({
						meters: diameterSchema.optional()
					})
					.optional(),
				close_approach_data: z
					.array(
						z.object({
							close_approach_date: z.string(),
							close_approach_date_full: z.string().optional().nullable(),
							orbiting_body: z.string().optional().nullable(),
							relative_velocity: z
								.object({
									kilometers_per_second: z.string().optional()
								})
								.optional(),
							miss_distance: z
								.object({
									kilometers: z.string().optional(),
									lunar: z.string().optional()
								})
								.optional()
						})
					)
					.optional()
					.default([])
			})
		)
	)
});
