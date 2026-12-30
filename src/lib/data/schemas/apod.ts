import { z } from 'zod';

export const apodItemSchema = z.object({
	date: z.string(),
	title: z.string(),
	explanation: z.string().optional().default(''),
	media_type: z.string().optional().default('image'),
	url: z.string().optional().nullable(),
	hdurl: z.string().optional().nullable(),
	permalink: z.string().optional().nullable(),
	credit: z.string().optional().nullable(),
	copyright: z.string().optional().nullable(),
	alt: z.string().optional().nullable()
});

export const apodResponseSchema = z.union([apodItemSchema, z.array(apodItemSchema)]);
