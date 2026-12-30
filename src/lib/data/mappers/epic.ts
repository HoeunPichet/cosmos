import { EPIC_ARCHIVE } from '#lib/constants/site.js';
import type { EarthImage } from '#lib/types/models.js';
import type { z } from 'zod';
import type { epicImageSchema } from '#lib/data/schemas/epic.js';

type EpicRow = z.infer<typeof epicImageSchema>;

export function mapEpicImage(row: EpicRow): EarthImage {
	const day = row.date.slice(0, 10);
	const [year, month, date] = day.split('-');
	return {
		id: row.identifier,
		caption: row.caption,
		date: row.date,
		imageUrl: `${EPIC_ARCHIVE}/${year}/${month}/${date}/jpg/${row.image}.jpg`,
		thumbUrl: `${EPIC_ARCHIVE}/${year}/${month}/${date}/thumbs/${row.image}.jpg`,
		lat: row.centroid_coordinates?.lat ?? null,
		lon: row.centroid_coordinates?.lon ?? null,
		source: 'NASA/NOAA DSCOVR EPIC'
	};
}
