import { expect, test } from '@playwright/test';

const expectedProjectIds = {
  All: ['01', '02', '03', '04'],
  Frontend: ['01', '04'],
  'Full stack': ['02'],
  Freelance: ['03'],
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