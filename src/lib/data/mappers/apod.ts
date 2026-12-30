import { stripHtml } from '#lib/utils/html.js';
import type { ApodItem } from '#lib/types/models.js';
import type { z } from 'zod';
import type { apodItemSchema } from '#lib/data/schemas/apod.js';

type ApodRow = z.infer<typeof apodItemSchema>;

export function mapApod(row: ApodRow): ApodItem {
	const imageUrl = row.hdurl || (row.media_type === 'image' ? row.url : null) || null;
	return {
		date: row.date,
		title: stripHtml(row.title) || 'Astronomy Picture of the Day',
		explanation: stripHtml(row.explanation),
		mediaType: row.media_type ?? 'image',
		imageUrl,
		pageUrl: row.permalink || row.url || 'https://science.nasa.gov/apod/',
		credit: stripHtml(row.credit) || null,
		copyright: stripHtml(row.copyright) || null,
		alt: stripHtml(row.alt) || null
	};
}
