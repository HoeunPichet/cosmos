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
