import { activeGame, expect, test, userId } from './fixtures';

test('empty casting avoids fetching the cast, then loads previews and the selected photo', async ({ page, archive }) => {
  archive.films = ['s1-camp-happy-trails', 's3-terror-from-destiny', 's4-buddyland'];
  await archive.install(page);
  const requests: string[] = [];
  page.on('request', request => requests.push(new URL(request.url()).pathname));
  await page.goto('/');
  await page.getByRole('button', { name: 'Collection', exact: true }).click();
  await expect(page.locator('.collection-film').first()).toBeVisible();
  await page.locator('footer').getByRole('button', { name: 'Back', exact: true }).click();
  const offset = requests.length;
  await page.getByRole('button', { name: 'START THE TAPE', exact: true }).click();
  const slot = page.locator('.casting-slot--finalGirl');
  await expect(slot.locator('.casting-photo-placeholder')).toBeVisible();
  await slot.getByRole('button', { name: 'Choose', exact: true }).click();
  const girl = page.getByRole('dialog').getByRole('img', { name: 'Gabrielle' });
  await girl.evaluate((img: HTMLImageElement) => img.decode());
  expect(await girl.getAttribute('src')).toMatch(/\.webp$/);
  const fullCast = () => requests.slice(offset).filter(url => /\/(hans|camp-happy-trails|gabrielle|laurie|reiko|destiny)-[^/]+\.png$/.test(url));
  expect(fullCast()).toEqual([]);
  await girl.click();
  await slot.locator('.casting-photo-image').evaluate((img: HTMLImageElement) => img.decode());
  expect(fullCast()).toHaveLength(1);
  expect(fullCast()[0]).toContain('gabrielle-');
  await slot.getByRole('button', { name: 'Shuffle', exact: true }).click();
  await expect(slot.locator('.slot-reel img')).toHaveCount(23);
  expect(await slot.locator('.slot-reel img').evaluateAll(images => images.every(img => img.getAttribute('src')?.endsWith('.webp')))).toBe(true);
  await expect(slot.locator('.casting-photo-image')).toBeVisible();
  expect(requests.filter(url => url.endsWith('/user_image_settings'))).toHaveLength(1);
});

test('Play jumps preserve the roster, drafts and event log, and expose global navigation', async ({ page, archive }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const selection = { ...activeGame.selection, killer: 'Destiny', finalGirl: 'Gabrielle' };
  await archive.install(page, { draft: { ...activeGame, selection, playMode: true, coreTrackersVersion: 1 } });
  await page.goto('/');
  await page.getByRole('button', { name: 'RESUME GAME', exact: true }).click();
  await expect(page.locator('[data-module=destiny]')).toBeVisible();
  const log = () => page.evaluate(owner => JSON.parse(localStorage.getItem('final-girl-active-game-v1:' + owner)!).playEvents, userId);
  const nav = page.getByRole('navigation', { name: 'Play shortcuts' });
  const jump = (name: string) => nav.getByRole('button', { name, exact: true }).click();
  const before = await log();
  for (const [width, height] of [[390, 844], [320, 568]]) {
    await page.setViewportSize({ width, height });
    await jump('Killer · Destiny');
    const victim = page.getByRole('button', { name: /Varsity jacket · Unrecorded/i });
    await victim.evaluate(el => el.scrollIntoView({ block: 'center' }));
    const rosterPosition = await page.evaluate(() => scrollY);
    await jump('Trackers');
    await expect(page.locator('.play-state--bloodlust')).toBeInViewport({ ratio: 0.99 });
    const bar = await page.locator('.play-state--bloodlust').boundingBox();
    expect(bar!.y + bar!.height).toBeLessThan((await page.locator('.app-footer').boundingBox())!.y);
    await jump('Killer · Destiny');
    await expect.poll(() => page.evaluate(() => scrollY)).toBeCloseTo(rosterPosition, 0);
    await jump('Location · Camp Happy Trails');
    await expect(page.locator('[data-module=camp]')).toHaveAttribute('open', '');
    await jump('History');
    await expect(page.locator('.play-history-toggle')).toBeFocused();
    await expect(page.locator('.play-history-toggle')).toHaveAttribute('aria-expanded', 'true');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  expect(await log()).toEqual(before);
  await page.getByRole('button', { name: 'Other moment', exact: true }).click();
  const detail = page.getByRole('textbox', { name: 'Moment detail' });
  await detail.fill('At the camp gate');
  const editing = await log();
  await jump('Trackers');
  await expect(detail).toHaveValue('At the camp gate');
  expect(await log()).toEqual(editing);
  await jump('More');
  await expect(page.getByRole('button', { name: 'RULES', exact: true })).toBeVisible();
  await page.keyboard.press('Escape');
  await page.setViewportSize({ width: 1366, height: 768 });
  await expect(nav).toBeHidden();
  await expect(page.locator('footer').getByRole('button', { name: 'RULES', exact: true })).toBeVisible();
});

test('scrapbook uses a poster, then the opening still, then a local VHS sleeve', async ({ page, archive }) => {
  const image = 'https://example.test/scene.png';
  const poster = 'https://example.test/saved.png';
  const record = { timestamp: Date.now(), outcome: 'won', killer: 'Destiny', location: 'Camp Happy Trails', final_girl: 'Gabrielle' };
  archive.history = [
    { ...record, id: '11111111-1111-4111-8111-111111111111', poster_image_url: poster, scene_image_url: image },
    { ...record, id: '22222222-2222-4222-8222-222222222222', poster_image_url: 'https://example.test/gone.png', scene_image_url: image },
    { ...record, id: '33333333-3333-4333-8333-333333333333', killer: 'Mort the Teenage Dirtbag', final_girl: 'Veronica' },
  ];
  await archive.install(page);
  await page.route('https://example.test/*.png', route => route.request().url().includes('gone')
    ? route.fulfill({ status: 404 }) : route.fulfill({ path: 'src/assets/locations/ai/buddyland.png', contentType: 'image/png' }));
  await page.goto('/');
  await page.getByRole('button', { name: 'Scrapbooks', exact: true }).click();
  await page.locator('.scrapbook-cover-button').first().click();
  await expect(page.locator('.thumbnail-image')).toHaveCount(1);
  await expect(page.locator('.thumbnail-image')).toHaveAttribute('src', poster);
  await expect(page.locator('.scrapbook-thumbnail .case-still')).toHaveAttribute('src', image);
  const sleeve = page.locator('.scrapbook-thumbnail .case-cover').filter({ hasText: 'Veronica' });
  await sleeve.scrollIntoViewIfNeeded();
  await expect(sleeve).toContainText('Mort the Teenage Dirtbag');
  await expect(sleeve).toContainText('Camp Happy Trails');
  await expect(sleeve).toContainText('Won');
  await expect(sleeve.locator('img')).toHaveCount(3);
  await sleeve.locator('img').evaluateAll(photos => Promise.all(photos.map(photo => (photo as HTMLImageElement).decode())));
  await page.evaluate(() => document.fonts.ready);
  expect(await sleeve.locator('.case-cover-title strong').evaluate(title =>
    title.clientHeight <= parseFloat(getComputedStyle(title).lineHeight) + 1)).toBe(true);
  await sleeve.click();
  await expect(page.getByRole('button', { name: 'Generate poster picture' })).toBeEnabled();
  expect(archive.generationRequests).toEqual([]);
  expect(archive.history[0].poster_image_url).toBe(poster);
});
