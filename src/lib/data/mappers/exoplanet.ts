import type { Exoplanet } from '#lib/types/models.js';
import type { z } from 'zod';
import type { exoplanetRowSchema } from '#lib/data/schemas/exoplanet.js';

type ExoplanetRow = z.infer<typeof exoplanetRowSchema>;

export function mapExoplanet(row: ExoplanetRow): Exoplanet {
	return {
		name: row.pl_name,
		host: row.hostname ?? 'Unknown host',
		discoveryYear: row.disc_year ?? null,
		method: row.discoverymethod ?? null,
		radiusEarth: row.pl_rade ?? null,
		massEarth: row.pl_bmasse ?? null,
		orbitalPeriodDays: row.pl_orbper ?? null,
		semiMajorAxisAu: row.pl_orbsmax ?? null,
		distancePc: row.sy_dist ?? null,
		stellarTempK: row.st_teff ?? null,
		spectralType: row.st_spectype ?? null,
		planetCount: row.sy_pnum ?? null
	};
}

export function exoplanetId(name: string): string {
	return `exoplanet:${name.toLowerCase().replace(/\s+/g, '-')}`;
}
