import { z } from 'zod';

export const kpRowSchema = z.object({
	time_tag: z.string(),
	Kp: z.number(),
	a_running: z.number().optional(),
	station_count: z.number().optional()
});

export const kpCatalogSchema = z.array(kpRowSchema);

export const xrayRowSchema = z.object({
	time_tag: z.string(),
	satellite: z.number().optional(),
	flux: z.number(),
	observed_flux: z.number().optional(),
	energy: z.string()
});

export const xrayCatalogSchema = z.array(xrayRowSchema);
