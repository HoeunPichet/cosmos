export function formatNumber(value: number | null | undefined, digits = 1): string {
	if (value === null || value === undefined || Number.isNaN(value)) return 'Unavailable';
	return new Intl.NumberFormat('en-US', { maximumFractionDigits: digits }).format(value);
}

export function formatKm(value: number | null | undefined): string {
	if (value === null || value === undefined) return 'Unavailable';
	if (value >= 1_000_000) return `${formatNumber(value / 1_000_000, 2)} million km`;
	if (value >= 1000) return `${formatNumber(value, 0)} km`;
	return `${formatNumber(value, 1)} km`;
}

export function formatMass(value: number | null | undefined): string {
	if (value === null || value === undefined || Number.isNaN(value)) return 'Unavailable';
	if (value === 0) return '0 kg';
	const exponent = Math.floor(Math.log10(Math.abs(value)));
	const mantissa = value / 10 ** exponent;
	return `${formatNumber(mantissa, 3)} × 10^${exponent} kg`;
}

export function formatDate(value: string | null | undefined): string {
	if (!value) return 'Unavailable';
	const date = new Date(value);
	if (Number.isNaN(date.getTime())) return value;
	return new Intl.DateTimeFormat('en-US', { dateStyle: 'medium' }).format(date);
}

export function missingLabel(value: unknown): string {
	if (value === null || value === undefined || value === '') return 'Not reported';
	if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
		return String(value);
	}
	return 'Not reported';
}
