import { expect, test } from '@playwright/test';

test('all project preview videos resolve as WebM assets', async ({ page, request }) => {
  await page.goto('/');

  const mediaSources = await page.locator('[data-testid^="video-project-"] source').evaluateAll((sources) =>
    sources
      .map((source) => source.getAttribute('src'))
      .filter((source): source is string => Boolean(source)),
  );

  expect(mediaSources).toHaveLength(4);

  for (const mediaSource of mediaSources) {
    const response = await request.head(new URL(mediaSource, page.url()).toString());

    expect(response.status(), `${mediaSource} should resolve successfully`).toBe(200);
    expect(response.headers()['content-type'], `${mediaSource} should be served as WebM`).toContain('video/webm');
  }
});