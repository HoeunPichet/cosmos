import { stripHtml } from '#lib/utils/html.js';
import type { GalleryItem } from '#lib/types/models.js';
import type { z } from 'zod';
import type { gallerySearchSchema } from '#lib/data/schemas/gallery.js';

type GalleryResponse = z.infer<typeof gallerySearchSchema>;

export function mapGallery(response: GalleryResponse): GalleryItem[] {
	return response.collection.items.flatMap((item) => {
		const data = item.data[0];
		if (!data) return [];
		const preview =
			item.links.find((link) => link.rel === 'preview')?.href ?? item.links[0]?.href ?? null;
		const large =
			item.links.find((link) => link.href.includes('~large') || link.href.includes('~orig'))
				?.href ?? preview;
		return [
			{
				id: `gallery:${data.nasa_id}`,
				title: stripHtml(data.title),
				description: stripHtml(data.description),
				date: data.date_created ?? null,
				thumbUrl: preview,
				imageUrl: large,
				center: data.center ?? null,
				credit: data.photographer || data.secondary_creator || data.center || 'NASA',
				keywords: data.keywords ?? [],
				nasaId: data.nasa_id,
				href: `https://images.nasa.gov/details/${encodeURIComponent(data.nasa_id)}`
			}
		];
	});
}
