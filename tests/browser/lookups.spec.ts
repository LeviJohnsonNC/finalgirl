import { activeGame, expect, test, userId } from './fixtures';
import { openFromPlay } from './play-helpers';

test('Play rule lookups preserve the open roster, draft, focus and event history', async ({ page, archive }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const selection = { ...activeGame.selection, killer: 'Destiny', finalGirl: 'Gabrielle' };
  await archive.install(page, { draft: { ...activeGame, selection, playMode: true, coreTrackersVersion: 1 } });
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  const log = () => page.evaluate(owner => JSON.parse(localStorage.getItem('final-girl-active-game-v1:' + owner)!).playEvents, userId);
  await page.goto('/');
  await button('RESUME GAME').click();
  const panel = page.locator('[data-module=destiny]');
  await panel.locator(':scope > summary').click();
  await button('Other moment').click();
  const draft = page.getByRole('textbox', { name: 'Moment detail' });
  await draft.fill('At the camp gate');
  const events = await log();
  const reader = page.getByRole('dialog', { name: 'Special Rules' });
  const rules = reader.getByRole('tab', { name: 'Rules' });
  const destiny = button('Rules for Destiny');
  await panel.evaluate(element => element.scrollIntoView({ block: 'start' }));
  await page.evaluate(() => document.fonts.ready);
  const position = await page.evaluate(() => scrollY);
  expect(position).toBeGreaterThan(0);
  for (let lookup = 0; lookup < 2; lookup++) {
    await destiny.click();
    await expect(reader.getByRole('button', { name: 'Destiny' })).toHaveAttribute('aria-pressed', 'true');
    await expect(rules).toHaveAttribute('aria-selected', 'true');
    await reader.getByRole('tab', { name: 'Setup' }).click();
    await reader.getByRole('button', { name: 'Camp Happy Trails' }).click();
    await page.keyboard.press('Escape');
    await expect(destiny).toBeFocused();
    // The overlay can still be fading out after focus returns. Wait until a
    // second tap will reach the trigger without Playwright scrolling to retry.
    await expect.poll(() => destiny.evaluate(button => {
      const box = button.getBoundingClientRect();
      return button.contains(document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2));
    })).toBe(true);
    await expect(panel).toHaveAttribute('open', '');
    await expect.poll(() => page.evaluate(() => scrollY)).toBeCloseTo(position, 0);
  }
  await expect(draft).toHaveValue('At the camp gate');
  expect(await log()).toEqual(events);
  await openFromPlay(page, 'RULES');
  await expect(page.getByRole('textbox', { name: 'Search rules' })).toBeVisible();
  await expect(panel).toBeHidden();
  await page.locator('footer').getByRole('button', { name: 'Back', exact: true }).click();
  await expect(panel).toHaveAttribute('open', '');
  await expect.poll(() => page.evaluate(() => scrollY)).toBeCloseTo(position, 0);
  await expect(draft).toHaveValue('At the camp gate');
  const camp = button('Rules for Camp Happy Trails');
  await camp.scrollIntoViewIfNeeded();
  await camp.evaluate(el => el.scrollIntoView({ block: 'center' }));
  await camp.click();
  await expect(reader.getByRole('button', { name: 'Camp Happy Trails' })).toHaveAttribute('aria-pressed', 'true');
  await page.keyboard.press('Escape');
  await expect(camp).toBeFocused();
  await expect(page.locator('[data-module=camp]')).not.toHaveAttribute('open', '');
  expect(await log()).toEqual(events);
  expect(archive.generationRequests).toEqual([]);
});

test('both Scrapbooks search summaries and restore the exact cover after reading', async ({ page, archive, isMobile }) => {
  archive.history = Array.from({ length: 57 }, (_, i) => ({
    id: '11111111-1111-4111-8111-' + String(i + 1).padStart(12, '0'),
    timestamp: Date.UTC(2026, 11, 11 - i, 12), final_girl: i === 50 || i === 56 ? 'Gabrielle' : 'Laurie',
    killer: i === 50 ? 'Destiny' : 'Hans', location: 'Camp Happy Trails', outcome: i === 56 ? 'lost' : 'won',
    ending_narration: 'Recorded ending ' + i,
  }));
  await archive.install(page);
  const reads: string[] = [];
  page.on('request', request => {
    const url = new URL(request.url());
    if (url.pathname.endsWith('/game_history') && request.method() === 'GET') reads.push(url.searchParams.get('id')!);
  });
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  await page.goto('/');
  await button('Scrapbooks').click();
  await page.locator('.scrapbook-cover-button').first().click();
  await expect(page.locator('.scrapbook-pages')).toHaveCSS('opacity', '1');
  const covers = page.locator('.scrapbook-thumbnail');
  const search = page.getByRole('searchbox');
  const scroll = () => page.locator('.scrapbook-scroll').evaluate(list => list.scrollTop);
  await expect(button('Wins')).toHaveAttribute('aria-pressed', 'true');
  await expect(covers).toHaveCount(12);
  for (let i = 0; i < 4; i++) await button('Load more recovered photos').click();
  await expect(covers).toHaveCount(56);
  const target = covers.nth(50);
  await target.evaluate(el => el.scrollIntoView({ block: 'center' }));
  const top = await scroll();
  expect(top).toBeGreaterThan(0);
  expect(reads).toEqual([]);
  await target.click();
  await expect(button('Back to Grid')).toBeFocused();
  await expect(page.getByText('Recorded ending 50')).toBeVisible();
  await button('Back to Grid').click();
  await expect(covers).toHaveCount(56);
  await expect(target).toBeFocused();
  await expect.poll(scroll).toBeCloseTo(top, 0);
  await button('Both books').click();
  await search.fill('Gabrielle Camp Happy Trails');
  await expect(covers).toHaveCount(2);
  await search.fill('Gabrielle Camp Happy Trails October 22');
  await expect(covers).toHaveCount(1);
  await expect(covers).toContainText('Destiny');
  if (!isMobile) await expect(page.locator('.scrapbook-preview figcaption')).toContainText('Oct 22, 2026');
  expect(reads).toEqual(['eq.' + archive.history[50].id]);
  await covers.click();
  await expect(page.getByRole('heading', { name: 'THE ESCAPE' })).toBeVisible();
  await button('Back to Grid').click();
  await expect(covers).toBeFocused();
  await expect(search).toHaveValue('Gabrielle Camp Happy Trails October 22');
  await expect(button('Both books')).toHaveAttribute('aria-pressed', 'true');
  await button('Losses').click();
  await expect(page.getByText(/No stories found/)).toBeVisible();
  await button('Clear search').click();
  await expect(covers).toHaveCount(1);
  await covers.click();
  await expect(page.getByRole('heading', { name: 'THE END' })).toBeVisible();
  await expect(page.locator('.scrapbook-theme-killer')).toBeVisible();
  await button('Back to Grid').click();
  await expect(button('Losses')).toHaveAttribute('aria-pressed', 'true');
  await expect(covers).toBeFocused();
  expect(reads).toEqual([50, 50, 56].map(i => 'eq.' + archive.history[i].id));
  expect(archive.generationRequests).toEqual([]);
});

test('removing the only match returns focus to search in the same book', async ({ page, archive }) => {
  archive.history = ['Destiny', 'Hans'].map((killer, index) => ({
    id: '11111111-1111-4111-8111-00000000000' + index, killer, timestamp: Date.now() - index,
    final_girl: 'Gabrielle', location: 'Camp Happy Trails', outcome: 'lost',
  }));
  await archive.install(page);
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  await page.goto('/');
  await button('Scrapbooks').click();
  await page.getByRole('button', { name: /Killer Scrapbook/ }).click();
  await expect(button('Losses')).toHaveAttribute('aria-pressed', 'true');
  const search = page.getByRole('searchbox');
  await search.fill('Destiny');
  await button('Open Gabrielle story').click();
  await button('Delete').click();
  const confirm = page.getByRole('alertdialog');
  await confirm.getByRole('textbox').fill('DELETE');
  await button('Delete Forever').click();
  await expect(confirm).toBeHidden();
  await expect(search).toBeFocused();
  await expect(search).toHaveValue('Destiny');
  await expect(page.getByText(/No stories found/)).toBeVisible();
  await button('Clear search').click();
  await expect(page.locator('.scrapbook-thumbnail')).toContainText('Hans');
  expect(archive.calls).toEqual(['discard-game']);
});
