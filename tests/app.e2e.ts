import { expect, test } from '@playwright/test';

test('home page loads', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { name: 'COSMOS' })).toBeVisible();
});

test('core navigation works', async ({ page }) => {
	await page.goto('/');
	await page.getByRole('link', { name: 'Enter the Solar System' }).click();
	await expect(page.getByRole('heading', { name: 'Solar System' })).toBeVisible();
	await page.goto('/planet/mars');
	await expect(page.getByRole('heading', { name: 'Mars' })).toBeVisible();
	await page.goto('/exoplanets');
	await expect(page.getByRole('heading', { name: 'Exoplanet explorer' })).toBeVisible();
});

test('solar system can select an object from the list', async ({ page }) => {
	await page.goto('/solar-system');
	await expect(page.getByRole('heading', { name: 'Solar System' })).toBeVisible();
	await expect(async () => {
		await page.getByRole('button', { name: 'Mars' }).click();
		await expect(page.getByRole('heading', { name: 'Mars' })).toBeVisible();
	}).toPass();
});

test('favorites persist after reload', async ({ page }) => {
	await page.goto('/planet/earth');
	await page.getByRole('button', { name: 'Save Earth to favorites' }).click();
	await expect(page.getByRole('button', { name: 'Remove Earth from favorites' })).toBeVisible();
	await page.goto('/collection');
	await expect(page.getByRole('button', { name: 'Remove' })).toBeVisible();
	await page.reload();
	await expect(page.getByRole('button', { name: 'Remove' })).toBeVisible();
	await page.getByRole('button', { name: 'Remove' }).click();
	await expect(page.getByText('No favorites yet')).toBeVisible();
});

test('narrow viewport remains usable', async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto('/');
	await page.getByRole('button', { name: 'Open menu' }).click();
	await expect(page.getByRole('navigation', { name: 'Mobile' })).toBeVisible();
});

test('command search finds a planet', async ({ page }) => {
	await page.goto('/');
	await page.getByRole('button', { name: 'Search' }).click();
	await page.getByPlaceholder('Search planets, routes, and experiences').fill('Mars');
	await page
		.getByRole('button', { name: 'Mars A cold desert world with polar ice and ancient riverbeds' })
		.click();
	await expect(page.getByRole('heading', { name: 'Mars' })).toBeVisible();
});

test('exoplanet search and filters reduce the catalog', async ({ page }) => {
	await page.goto('/exoplanets');
	await expect(page.getByText(/matching planets/)).toBeVisible({ timeout: 15000 });
	await page.getByRole('textbox', { name: 'Search' }).fill('TRAPPIST-1');
	await expect(page.getByRole('heading', { name: /TRAPPIST-1/ }).first()).toBeVisible();
	const count = await page.getByText(/matching planets/).innerText();
	expect(count).not.toContain('6488');
});

test('gallery lightbox opens and closes with Escape', async ({ page }) => {
	await page.goto('/gallery');
	await page
		.getByRole('button', { name: /Nebula/ })
		.first()
		.click({ timeout: 15000 });
	await expect(page.getByRole('dialog')).toBeVisible();
	await page.keyboard.press('Escape');
	await expect(page.getByRole('dialog')).toHaveCount(0);
});

test('API failure keeps the home page usable', async ({ page }) => {
	await page.route('**/wp-json/wp/v2/apod-basic**', (route) => route.abort());
	await page.goto('/');
	await expect(page.getByRole('heading', { name: 'COSMOS' })).toBeVisible();
	await expect(page.getByText('Live APOD unavailable')).toBeVisible({ timeout: 15000 });
	await expect(page.getByRole('link', { name: 'Enter the Solar System' })).toBeVisible();
});

test('reduced motion preference keeps navigation available', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/solar-system');
	await expect(page.getByRole('heading', { name: 'Solar System' })).toBeVisible();
	await page.getByRole('button', { name: 'Pause' }).click();
	await expect(page.getByRole('button', { name: 'Play', exact: true })).toBeVisible();
});

test('deep space journey advances between labeled stops', async ({ page }) => {
	await page.goto('/journey');
	await expect(page.getByRole('heading', { name: 'Earth departure' })).toBeVisible();
	await page.getByRole('button', { name: 'Continue' }).click();
	await expect(page.getByRole('heading', { name: 'Inner Solar System' })).toBeVisible();
});

test('atlas search finds a moon', async ({ page }) => {
	await page.goto('/atlas');
	await page.getByRole('textbox', { name: 'Search' }).fill('Titan');
	await expect(page.getByRole('heading', { name: 'Titan' })).toBeVisible();
});

test('phenomena simulator distinguishes model from art', async ({ page }) => {
	await page.goto('/phenomena/black-hole');
	await expect(page.getByRole('heading', { name: 'Black hole' })).toBeVisible();
	await expect(page.getByText('Scientific model')).toBeVisible();
	await expect(page.getByText('Artistic representation')).toBeVisible();
});

test('time machine computes planetary distances', async ({ page }) => {
	await page.goto('/time-machine?date=2026-12-30');
	await expect(page.getByRole('heading', { name: 'Cosmic Time Machine' })).toBeVisible();
	await expect(page.getByText('Earth')).toBeVisible();
	await expect(page.getByText(/AU/).first()).toBeVisible();
});

test('earth observation page loads EPIC content or a labeled fallback', async ({ page }) => {
	await page.goto('/earth');
	await expect(page.getByRole('heading', { name: 'Earth from DSCOVR' })).toBeVisible();
	await expect(page.getByText(/Source:|sample/i).first()).toBeVisible({ timeout: 15000 });
});

test('missions can be created locally', async ({ page }) => {
	await page.goto('/missions');
	await page.getByLabel('Mission name').fill('Inner worlds');
	await page.getByLabel('Goal').fill('Visit rocky planets');
	await page.getByRole('button', { name: 'Create mission' }).click();
	await expect(page.getByRole('heading', { name: 'Inner worlds' })).toBeVisible();
});

test('compare page shows two worlds', async ({ page }) => {
	await page.goto('/compare?a=earth&b=mars');
	await expect(page.getByRole('heading', { name: 'Compare worlds' })).toBeVisible();
	await expect(page.getByRole('columnheader', { name: 'Earth' })).toBeVisible();
	await expect(page.getByRole('columnheader', { name: 'Mars' })).toBeVisible();
});

test('light-time travel shows a solar look-back time', async ({ page }) => {
	await page.goto('/light-time?object=sun');
	await expect(page.getByRole('heading', { name: 'Light-Time Travel' })).toBeVisible();
	await expect(page.getByText('8.32 minutes').first()).toBeVisible();
	await page.goto('/light-time?object=cmb');
	await expect(page.getByText(/billion years/).first()).toBeVisible();
	await expect(page.getByText(/Cosmological look-back/)).toBeVisible();
});

test('scale journey can jump to the milky way', async ({ page }) => {
	await page.goto('/scale');
	await expect(page.getByRole('heading', { name: 'Human scale' })).toBeVisible();
	await page.getByRole('button', { name: 'Milky Way' }).click();
	await expect(page.getByRole('heading', { name: 'Milky Way' })).toBeVisible();
});

test('physics playground classifies an orbit', async ({ page }) => {
	await page.goto('/playground');
	await expect(page.getByRole('heading', { name: 'Cosmic Physics Playground' })).toBeVisible();
	await expect(page.getByText(/Regime:/)).toBeVisible();
});

test('discovery radar loads sourced items or labeled fallbacks', async ({ page }) => {
	await page.goto('/radar');
	await expect(page.getByRole('heading', { name: 'Cosmic Discovery Radar' })).toBeVisible();
	await expect(page.getByText(/Last assembled/)).toBeVisible({ timeout: 20000 });
	await expect(page.getByRole('heading', { name: 'Cosmic Discovery Radar' })).toBeVisible();
});

test('observer mode shows approximate coordinates', async ({ page }) => {
	await page.goto('/observer?time=2026-12-30T12:00');
	await expect(page.getByRole('heading', { name: 'Observer Mode' })).toBeVisible();
	await expect(page.getByText(/Approx. RA/).first()).toBeVisible();
});

test('photographer and passport pages load', async ({ page }) => {
	await page.goto('/photographer?object=mars&preset=rim');
	await expect(page.getByRole('heading', { name: 'Frame a world' })).toBeVisible();
	await page.goto('/passport');
	await expect(page.getByRole('heading', { name: 'Exploration passport' })).toBeVisible();
});

test('command palette opens a new experience', async ({ page }) => {
	await page.goto('/');
	await expect(page.getByRole('heading', { name: 'COSMOS' })).toBeVisible();
	await expect(async () => {
		await page.keyboard.press('Control+K');
		await expect(page.getByPlaceholder('Search planets, routes, and experiences')).toBeVisible();
	}).toPass();
	await page.getByPlaceholder('Search planets, routes, and experiences').fill('light-time');
	await page.getByRole('button', { name: /Light-Time/ }).click();
	await expect(page.getByRole('heading', { name: 'Light-Time Travel' })).toBeVisible();
});

test('unsupported WebGL still shows a readable fallback', async ({ page }) => {
	await page.addInitScript(() => {
		HTMLCanvasElement.prototype.getContext = () => null;
	});
	await page.goto('/solar-system');
	await expect(page.getByRole('heading', { name: 'Solar System' })).toBeVisible();
	await expect(page.getByText(/WebGL|3D|unavailable|fallback/i).first()).toBeVisible();
});
