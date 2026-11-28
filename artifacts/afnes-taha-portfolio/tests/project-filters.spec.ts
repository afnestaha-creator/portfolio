import { expect, test } from '@playwright/test';

const expectedProjectIds = {
  All: ['01', '02', '03', '04', '05'],
  Frontend: ['01', '02', '03', '04', '05'],
  'Full stack': ['01', '02', '04'],
  Freelance: ['01', '02', '03', '04', '05'],
} as const;

test('project filters keep the expected cards visible through the full sequence', async ({ page }) => {
  await page.goto('/');

  const projects = page.getByTestId('section-projects');
  await projects.scrollIntoViewIfNeeded();

  const expectProjectCards = async (filter: keyof typeof expectedProjectIds) => {
    const expectedIds = expectedProjectIds[filter];
    const cards = projects.locator('[data-testid^="card-project-"]');

    await expect(cards).toHaveCount(expectedIds.length);
    await expect.poll(async () =>
      cards.evaluateAll((elements) =>
        elements.map((element) => element.getAttribute('data-testid')?.replace('card-project-', '')),
      ),
    ).toEqual(expectedIds);

    for (const id of expectedIds) {
      const card = projects.getByTestId(`card-project-${id}`);
      await card.scrollIntoViewIfNeeded();
      await expect(card).toBeVisible();
      await expect(card).toHaveClass(/in-view/);
    }
  };

  await expectProjectCards('All');

  await projects.getByTestId('button-filter-frontend').click();
  await expectProjectCards('Frontend');

  await projects.getByTestId('button-filter-full-stack').click();
  await expectProjectCards('Full stack');

  await projects.getByTestId('button-filter-freelance').click();
  await expectProjectCards('Freelance');

  await projects.getByTestId('button-filter-all').click();
  await expectProjectCards('All');
});

test('project screenshots open their matching live websites', async ({ page }) => {
  await page.goto('/');

  const projects = page.getByTestId('section-projects');
  await projects.scrollIntoViewIfNeeded();

  const destinations = [
    ['01', 'https://qashta-w-qashtota.vercel.app/'],
    ['02', 'https://gateaux-cookies-jijel.vercel.app/'],
    ['03', 'https://fafitness-seven.vercel.app/'],
    ['04', 'https://hotpink-monkey-936011.hostingersite.com/'],
    ['05', 'https://travel-agency-afnes.vercel.app/'],
  ] as const;

  for (const [id, url] of destinations) {
    const previewLink = projects.getByTestId(`link-project-preview-${id}`);
    await expect(previewLink).toHaveAttribute('href', url);
    await expect(previewLink).toHaveAttribute('target', '_blank');

    const image = previewLink.locator('img');
    await expect(image).toBeVisible();
    await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0);
  }
});

test('updated contact and social links use the supplied details', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByTestId('link-brand').locator('img')).toBeVisible();
  await expect(page.getByTestId('link-email')).toHaveAttribute('href', 'mailto:afnestaha@gmail.com');
  await expect(page.getByTestId('link-phone')).toHaveAttribute('href', 'tel:+213780792320');
  await expect(page.getByTestId('link-whatsapp-contact')).toHaveAttribute('href', 'https://wa.me/213780792320');
  await expect(page.getByTestId('link-footer-whatsapp')).toHaveAttribute('href', 'https://wa.me/213780792320');
  await expect(page.getByTestId('link-facebook')).toHaveAttribute('href', 'https://www.facebook.com/share/1ABTZHeNmF/');
  await expect(page.getByTestId('link-instagram')).toHaveAttribute('href', 'https://www.instagram.com/affstaha2?cnvx=MXd4bWw5bGwzZG1s');
});