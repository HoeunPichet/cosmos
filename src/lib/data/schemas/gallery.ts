import { z } from 'zod';

const galleryLinkSchema = z.object({
	href: z.string(),
	rel: z.string().optional(),
	render: z.string().optional()
});

const galleryDataSchema = z.object({
	nasa_id: z.string(),
	title: z.string().optional().default('Untitled NASA image'),
	description: z.string().optional().nullable(),
	date_created: z.string().optional().nullable(),
	center: z.string().optional().nullable(),
	secondary_creator: z.string().optional().nullable(),
	photographer: z.string().optional().nullable(),
	keywords: z.array(z.string()).optional().default([])
});

export const gallerySearchSchema = z.object({
	collection: z.object({
		items: z
			.array(
				z.object({
					data: z.array(galleryDataSchema).optional().default([]),
					links: z.array(galleryLinkSchema).optional().default([])
				})
			)
			.optional()
			.default([]),
		metadata: z
			.object({
				total_hits: z.number().optional()
			})
			.optional()
	})
});
