import { expect, test } from '@playwright/test';

async function waitForVisibleChrome(page: import('@playwright/test').Page) {
	await expect(page.locator('#main')).toHaveCSS('opacity', '1');
}

test('home chrome remains visually stable', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/');
	await expect(page.getByRole('heading', { name: 'COSMOS' })).toBeVisible();
	await expect(page.getByText('Loading today’s NASA Science APOD…')).toHaveCount(0);
	await waitForVisibleChrome(page);
	await expect(page.locator('header')).toHaveScreenshot('home-header.png', {
		maxDiffPixelRatio: 0.04
	});
	await expect(page.locator('.fade-up').first()).toHaveScreenshot('home-hero-copy.png', {
		maxDiffPixelRatio: 0.04
	});
});

test('atlas chrome remains visually stable', async ({ page }) => {
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/atlas');
	await expect(page.getByRole('heading', { name: 'Cosmic Atlas' })).toBeVisible();
	await waitForVisibleChrome(page);
	await expect(page).toHaveScreenshot('atlas-chrome.png', {
		maxDiffPixelRatio: 0.04
	});
});
