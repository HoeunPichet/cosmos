import { z } from 'zod';

const nullableNumber = z.union([z.number(), z.null()]).optional();
const nullableString = z.union([z.string(), z.null()]).optional();

export const exoplanetRowSchema = z.object({
	pl_name: z.string(),
	hostname: z.string().optional().nullable(),
	disc_year: nullableNumber,
	discoverymethod: nullableString,
	pl_rade: nullableNumber,
	pl_bmasse: nullableNumber,
	pl_orbper: nullableNumber,
	pl_orbsmax: nullableNumber,
	sy_dist: nullableNumber,
	st_teff: nullableNumber,
	st_spectype: nullableString,
	sy_pnum: nullableNumber
});

export const exoplanetCatalogSchema = z.array(exoplanetRowSchema);
