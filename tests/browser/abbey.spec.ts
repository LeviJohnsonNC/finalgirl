import { activeGame, test, expect, userId } from './fixtures';
import { openModule, undoLatestObservation, setTracker, saveResultOnly } from './play-helpers';
import { ABBEY, ABBEY_MODULE } from '../../supabase/functions/_shared/play/abbeyCatalog';

test.setTimeout(60000);
const draft = {
  ...activeGame,
  playMode: true,
  coreTrackersVersion: 1,
  abbeySetupVersion: 1,
  selection: {
    ...activeGame.selection,
    location: ABBEY,
    killer: 'Berith',
    finalGirl: 'Rita',
    filmId: 's4-demon-shadows',
    startingEvent: null,
  },
  playEvents: [],
};
test('an untracked Abbey stays unknown until a count is recorded and corrected', async ({
  page,
  archive,
}, info) => {
  archive.films.push('s4-demon-shadows');
  await archive.install(page, {
    draft: { ...draft, abbeySetupVersion: undefined, selection: { ...draft.selection, killer: 'Hans' } },
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'RESUME GAME', exact: true }).click();
  const panel = page.locator('[data-module=larmes-abbey]');
  const capture = async (name: string) => {
    if (!process.env.ABBEY_SHOTS) return;
    await panel.screenshot({
      path: process.env.ABBEY_SHOTS + '/' + info.project.name + '-' + name + '.png',
      scale: 'css',
      style: '.app-footer,[data-sonner-toaster]{visibility:hidden}',
    });
  };
  await expect(panel).toContainText('Malice unrecorded');
  await capture('collapsed');
  await openModule(page, ABBEY_MODULE);
  await expect(panel.getByRole('button', { name: '+1', exact: true })).toHaveCount(0);
  await capture('unknown');
  const click = (name: string) => panel.getByRole('button', { name, exact: true }).click();
  await click('Set count');
  await panel.getByLabel('Malice tokens').fill('14');
  await click('Apply count');
  await click('Remove several');
  await panel.getByLabel('Malice tokens').fill('3');
  await click('Remove tokens');
  await expect(panel).toContainText('11 / 14');
  await click('Set count');
  await panel.getByLabel('Malice tokens').fill('13');
  await click('Apply count');
  await click('+2');
  await click('Confirm Malice loss');
  await click('Review loss');
  await expect(page.getByRole('combobox', { name: 'Abbey loss' })).toContainText('Malice overflow');
  await saveResultOnly(page);
  await expect.poll(() => archive.history[0]?.outcome).toBe('lost');
});

test('Malice at capacity, overflow and undo', async ({ page, archive }, info) => {
  archive.films.push('s4-demon-shadows');
  await archive.install(page, { draft });
  await page.goto('/');
  await page.getByRole('button', { name: 'RESUME GAME', exact: true }).click();
  await openModule(page, ABBEY_MODULE);
  const panel = page.locator('.abbey-play'),
    track = panel.locator('.abbey-track');
  const click = (name: string) => panel.getByRole('button', { name, exact: true }).click();
  const shot = async (name: string) => {
    if (!process.env.ABBEY_SHOTS) return;
    await track
      .locator('img')
      .evaluateAll((imgs) => Promise.all(imgs.map((i) => (i as HTMLImageElement).decode())));
    await track.screenshot({
      scale: 'css',
      path: process.env.ABBEY_SHOTS + '/' + info.project.name + '-' + name + '.png',
      style: '.app-footer,[data-sonner-toaster]{visibility:hidden}',
    });
  };
  await expect(track).toContainText('4 / 14');
  await shot('start');
  await click('Set count');
  await track.getByLabel('Malice tokens').fill('0');
  await click('Apply count');
  await expect(track).toContainText('0 / 14');
  await shot('empty');
  await undoLatestObservation(page);
  await expect(track).toContainText('4 / 14');
  for (let n = 6; n <= 14; n += 2) {
    await click('+2');
    await expect(track).toContainText(n + ' / 14');
    if (n === 6 || n === 10) await shot('stage-' + n);
  }
  await shot('full');
  await click('Another token required');
  await click('Confirm Malice loss');
  await expect(track).toContainText('Malice overflow');
  await undoLatestObservation(page);
  await expect(track).toContainText('Another token required');
  await click('Remove one Malice');
  await click('+2');
  await shot('pair');
  await click('Confirm Malice loss');
  await undoLatestObservation(page);
  await expect(track).toContainText('13 / 14');
});

test('a rejected Malice write can be retried and undone after reload', async ({ page, archive }) => {
  archive.films.push('s4-demon-shadows');
  await archive.install(page, { draft });
  const resume = async () => {
    await page.goto('/');
    await page.getByRole('button', { name: 'RESUME GAME', exact: true }).click();
    await openModule(page, ABBEY_MODULE);
  };
  await resume();
  const panel = page.locator('.abbey-play');
  await panel.getByRole('button', { name: '+2', exact: true }).click();
  await setTracker(page, 'Killer health', 5);
  await page.evaluate((key) => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function (name, value) {
      if (name === key && JSON.parse(value).playEvents?.at(-1)?.abbeyAction?.command === 'remove') {
        Storage.prototype.setItem = original;
        throw new Error('Rejected test write');
      }
      return original.call(this, name, value);
    };
  }, 'final-girl-active-game-v1:' + userId);
  const remove = panel.getByRole('button', { name: 'Remove one Malice' });
  await remove.click();
  await expect(panel).toContainText('could not be saved');
  await expect(panel).toContainText('6 / 14');
  await remove.click();
  await expect(panel).toContainText('5 / 14');
  await resume();
  await expect(panel).toContainText('5 / 14');
  await undoLatestObservation(page);
  await expect(panel).toContainText('6 / 14');
});

test('the Abbey roster, Repentance, delayed curses and durable corrections', async ({
  page,
  archive,
}, info) => {
  archive.films.push('s4-demon-shadows');
  await archive.install(page, {
    draft: { ...draft, selection: { ...draft.selection, startingEvent: 'Sins of the Past' } },
  });
  const resume = async () => {
    await page.goto('/');
    await page.getByRole('button', { name: 'RESUME GAME', exact: true }).click();
    await openModule(page, ABBEY_MODULE);
  };
  await resume();
  const panel = page.locator('.abbey-play');
  const click = (name: string | RegExp) =>
    panel.getByRole('button', { name, exact: typeof name === 'string' }).click();
  const shot = async (id: string) => {
    if (!process.env.ABBEY_SHOTS) return;
    await panel.locator('img').evaluateAll((imgs) =>
      Promise.all(
        imgs.map((i) => {
          (i as HTMLImageElement).loading = 'eager';
          return (i as HTMLImageElement).decode();
        }),
      ),
    );
    await panel.screenshot({
      path: process.env.ABBEY_SHOTS + '/' + info.project.name + '-' + id + '.png',
      scale: 'css',
      style: '.app-footer,[data-sonner-toaster]{visibility:hidden}',
    });
  };
  await click(/Sins of the Past/);
  await click('Place Repentance');
  await expect(panel).toContainText('Ignore Blessed dice');
  await panel.locator('summary').click();
  await shot('options');
  for (const name of ['Father Damian', 'The Quebecer', 'The Abbess']) await click('Add ' + name);
  for (const name of ['Greed', 'Sloth', 'Envy', 'Wrath', 'Black Mass', 'Demonic Crocodile', 'St. Paul'])
    await click(new RegExp(name));
  await expect(panel).toContainText('Until next Terror draw');
  for (const [width, height] of info.project.name === 'mobile'
    ? [
        [390, 844],
        [320, 568],
      ]
    : [
        [1280, 640],
        [1366, 768],
        [1440, 900],
      ]) {
    await page.setViewportSize({ width, height });
    await shot('all-' + width);
    expect(
      await panel.evaluate(
        (el) =>
          el.scrollWidth <= el.clientWidth + 1 &&
          Array.from(el.querySelectorAll('button')).every(
            (b) => b.getBoundingClientRect().right <= el.getBoundingClientRect().right + 1,
          ),
      ),
    ).toBe(true);
  }
  await click('Mark Father Damian killed');
  await click(/Killed · Horror 3/);
  for (const name of ['The Quebecer', 'The Abbess']) await click('Mark ' + name + ' killed');
  await shot('killed');
  for (const name of ['Father Damian', 'The Quebecer', 'The Abbess'])
    await click('Mark ' + name + ' saved');
  await shot('saved');
  await click(/Repentance/);
  await click(/Demonic Crocodile/);
  await resume();
  await expect(panel.getByRole('button', { name: /Repentance/ })).toHaveCount(0);
  await expect(panel.getByRole('button', { name: /Wrath/ })).toHaveAttribute('aria-pressed', 'true');
  await expect(panel.locator('[data-state=saved].module-character')).toHaveCount(3);
});

test('Abbey loss while Ursula is unresolved keeps the Final Girl alive', async ({ page, archive }) => {
  archive.films.push('s4-demon-shadows');
  await archive.install(page, { draft });
  await page.goto('/');
  const click = (name: string) => page.getByRole('button', { name, exact: true }).click();
  await click('RESUME GAME');
  await openModule(page, 'berith');
  await page
    .locator('[data-module=berith]')
    .getByRole('button', { name: /Heavenly/ })
    .click();
  await setTracker(page, 'Killer health', 0);
  await click('Record Final Health');
  await click('Berith expelled');
  await openModule(page, ABBEY_MODULE);
  await page.locator('.abbey-play summary').click();
  await page.getByRole('button', { name: /Sins of the Past/ }).click();
  await click('Three stars · Lost');
  await click('Finish game');
  await expect(page.getByRole('button', { name: 'Won', exact: true })).toBeDisabled();
  await click('Lost');
  await expect(page.getByRole('combobox', { name: 'Abbey loss' })).toContainText('Sins of the Past');
  await click('Generate ending');
  await expect
    .poll(() => archive.generationRequests.find((r) => r.name === 'generate-ending')?.body.abbeyLoss)
    .toBe('sins');
  await expect
    .poll(() => archive.history[0])
    .toMatchObject({ outcome: 'lost', final_girl_health: 5, killer_health: 0, victims_killed: 0 });
  expect(archive.history).toHaveLength(1);
  expect(JSON.stringify(archive.history[0])).not.toContain('Ursula lost');
});

test('all five setups and Abbey-specific cards are searchable', async ({ page, archive }, info) => {
  archive.films = ['s4-demon-shadows'];
  await archive.install(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Rules', exact: true }).click();
  const search = page.getByRole('textbox', { name: 'Search rules', exact: true });
  await search.fill('Benediction');
  await page.getByRole('tab', { name: 'Special Rules', exact: true }).click();
  const rules = page.getByRole('tabpanel');
  await expect(rules).toContainText('Improvise');
  await expect(rules).toContainText('Padlock Key');
  await search.fill('Sunday Mass');
  await page.getByRole('tab', { name: 'Special Setup', exact: true }).click();
  await expect(rules).toContainText('Tourism Bus');
  await expect(rules).toContainText('Refectory 4');
  await expect(rules.getByAltText('The Donkey in the Cloister')).toBeVisible();
  if (process.env.ABBEY_SHOTS) {
    await rules
      .getByAltText('The Donkey in the Cloister')
      .evaluate((el) => (el as HTMLImageElement).decode());
    await rules.screenshot({
      path: process.env.ABBEY_SHOTS + '/' + info.project.name + '-setup.png',
      scale: 'css',
      style: '.app-footer,[data-sonner-toaster]{visibility:hidden}',
    });
  }
});

test('a physical Birds loss preserves unknown Health and reports the location', async ({
  page,
  archive,
}) => {
  archive.films.push('s4-demon-shadows', 's1-terror-from-above');
  await archive.install(page, {
    draft: {
      ...draft,
      playMode: false,
      selection: { ...draft.selection, killer: 'Birds', birdsRequired: 2 },
    },
  });
  await page.goto('/');
  const click = (name: string) => page.getByRole('button', { name, exact: true }).click();
  await click('RESUME GAME');
  await click('LOST');
  await click('Another Malice required with all 14 placed');
  await expect(page.getByRole('combobox', { name: 'Abbey loss' })).toContainText('Malice overflow');
  await saveResultOnly(page);
  await expect
    .poll(() => archive.history[0])
    .toMatchObject({
      outcome: 'lost',
      victims_saved: null,
      victims_killed: null,
      final_girl_health: null,
    });
  expect(archive.history).toHaveLength(1);
  expect(JSON.stringify(archive.history[0])).toContain('abbey-loss');
});
