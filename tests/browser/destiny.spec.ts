import { deathFacts, deathSignature } from '../../src/lib/play/death';
import { ORDERS } from '../../src/lib/play/destiny';
import { activeGame, expect, test, userId } from './fixtures';
import { openFromPlay, chooseKillerCard, searchPick, openHistory, openModule, openMinorPowers } from './play-helpers';
import { newPlayEvent, summarizePlay, type PlayEvent } from '../../src/lib/play/events';

const selection = {
  ...activeGame.selection,
  killer: 'Destiny',
  finalGirl: 'Gabrielle',
  filmId: 's3-terror-from-destiny',
};
const key = 'final-girl-active-game-v1:' + userId;

test('Fated Victims remember one wrong order across reload', async ({ page, archive }, info) => {
  test.setTimeout(145000);
  if (info.project.name === 'desktop') await page.setViewportSize({ width: 1366, height: 768 });
  const log = () =>
    page.evaluate((key) => JSON.parse(localStorage.getItem(key)!).playEvents as PlayEvent[], key);
  const shot = async (name: string) => {
    const area = page.locator('.destiny-profile[data-state=open]');
    const region = (await area.count()) ? area : page.locator('[data-module=destiny]');
    await region
      .locator('img:visible')
      .evaluateAll((list) => Promise.all(list.map((i) => (i as HTMLImageElement).decode())));
    await region.screenshot({
      path: info.outputPath(name + '.jpg'),
      animations: 'disabled',
      scale: 'css',
      style: '.app-footer{visibility:hidden}',
    });
  };
  await archive.install(page, {
    draft: { ...activeGame, selection, playMode: true, coreTrackersVersion: 1, playEvents: [] },
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'RESUME GAME', exact: true }).click();
  await expect(page.getByRole('group', { name: 'Killer Health tracker' })).toHaveCount(0);
  await page.locator('.play-module-stack').waitFor({ state: 'attached', timeout: 45000 });
  await openModule(page, 'destiny');
  const panel = page.locator('[data-module=destiny]');
  await expect(panel.locator('.destiny-face')).toHaveCount(5);
  await expect(panel.locator('.destiny-order')).toHaveCount(0);
  await shot('friends');
  await panel.getByRole('button', { name: /Rebel · Unrecorded/ }).click();
  const dialog = page.getByRole('dialog');
  await shot('rebel');
  await dialog.getByText('Wrong order').click();
  await dialog.getByText('Cancel').click();
  await dialog.getByText('Wrong order').click();
  const before = await log();
  // Two clicks arriving on the same choice before React redraws must count once.
  await dialog.getByText('Cheerleader').evaluate((el: HTMLElement) => {
    el.click();
    el.click();
  });
  await expect(dialog.getByRole('status')).toHaveText('Killed');
  await shot('aftermath');
  await page.keyboard.press('Escape');
  await expect(panel).toContainText('1 killed · 1 in Limbo · 3 unrecorded');
  await shot('wrong-order');
  const after = await log();
  expect(after.filter((e) => e.destinyAction)).toHaveLength(1);
  expect(summarizePlay(after)).toMatchObject({
    saved: 0,
    killed: 1,
    finalGirlHealth: 5,
    finalHorrorLevel: 5,
    bloodlust: 0,
  });
  expect(summarizePlay(after).killerHealth).toBeUndefined();
  expect(before.filter((e) => e.destinyAction)).toHaveLength(0);
  await openModule(page, 'camp');
  await page.getByRole('button', { name: 'Activate Dark Waters', exact: true }).click();
  const camp = (events: PlayEvent[]) =>
    summarizePlay(events).entries.filter((event) => event.moduleData?.module === 'camp');
  const independent = camp(await log());
  expect(independent.length).toBeGreaterThan(0);
  await openHistory(page);
  await page.getByRole('button', { name: /Undo Wrong order/ }).click();
  const undone = await log();
  expect(camp(undone)).toEqual(independent);
  expect(summarizePlay(undone).killed).toBe(0);
  await page.getByRole('button', { name: /Restore Wrong order/ }).click();
  expect(camp(await log())).toEqual(independent);
  // Simulate an unavailable cloud session reader while the installed client reopens locally.
  await page.route('**/rest/v1/play_sessions**', (route) => route.abort('internetdisconnected'));
  await page.reload();
  await page.getByRole('button', { name: 'RESUME GAME', exact: true }).click();
  await page.locator('.play-module-stack').waitFor({ state: 'attached', timeout: 45000 });
  await openModule(page, 'destiny');
  await panel.getByRole('button', { name: /Cheerleader · In Limbo/ }).click();
  await shot('limbo');
  await expect(dialog.getByText('+1 Saved')).toHaveCount(0);
  await page.keyboard.press('Escape');
  await panel.getByRole('button', { name: /Glasses · Unrecorded/ }).click();
  await dialog.getByText('+1 Saved').click();
  await expect(dialog.getByRole('status')).toHaveText('Saved');
  await page.keyboard.press('Escape');
  expect(summarizePlay(await log())).toMatchObject({ saved: 1, killed: 1, bloodlust: 0 });
});

test('Destiny photos, linked retry, correction and both Power entry points', async ({
  page,
  archive,
}, info) => {
  test.setTimeout(90000);
  const log = () => page.evaluate((k) => JSON.parse(localStorage.getItem(k)!).playEvents as PlayEvent[], key);
  await archive.install(page, {
    draft: {
      ...activeGame,
      selection: { ...selection, finalGirl: 'Laurie' },
      playMode: true,
      coreTrackersVersion: 1,
    },
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'RESUME GAME', exact: true }).click();
  await openModule(page, 'destiny');
  const panel = page.locator('[data-module=destiny]');
  const dialog = page.getByRole('dialog');
  await panel.getByRole('button', { name: /Rebel ·/ }).click();
  await page.evaluate((k) => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function (name, value) {
      if (name === k) {
        Storage.prototype.setItem = original;
        throw new Error('unavailable');
      }
      original.call(this, name, value);
    };
  }, key);
  await dialog.getByText('+1 Saved').click();
  await expect(dialog.getByRole('alert')).toContainText('could not be saved');
  await expect(dialog.getByRole('status')).toHaveText('Unrecorded');
  await dialog.getByText('+1 Saved').click();
  await expect(dialog.getByRole('status')).toHaveText('Saved');
  await dialog.getByText('Challenge Fate').click();
  await dialog.getByText('Replace rescue · +1 Killed').click();
  await page.keyboard.press('Escape');
  await expect(panel).toContainText('1 killed');
  await openHistory(page);
  await page.getByRole('button', { name: /Undo Challenge Fate/ }).click();
  await expect(panel).toContainText('1 saved');
  await page.getByRole('button', { name: /Restore Challenge Fate/ }).click();
  expect(summarizePlay(await log())).toMatchObject({ saved: 1, killed: 1 });
  await panel.getByRole('button', { name: /Black choker ·/ }).click();
  await dialog.getByText('Already counted or correcting?').click();
  await dialog.getByRole('button', { name: 'Saved', exact: true }).click();
  await expect(dialog.getByRole('status')).toHaveText('Saved');
  await page.keyboard.press('Escape');
  expect(summarizePlay(await log())).toMatchObject({ saved: 1, killed: 1 });
  await openMinorPowers(panel);
  await panel.getByRole('button', { name: 'Activate Maw of Fate' }).click();
  await panel.getByRole('button', { name: 'Add another Minor Power' }).click();
  await panel.getByRole('button', { name: 'Activate Extra Paranoia' }).click();
  await panel.locator('.module-card-section > summary').click();
  await chooseKillerCard(panel, 'Dark Power', 'Double Trouble');
  const remember = page.getByRole('region', { name: 'Remember this', exact: true });
  await expect(remember.getByRole('button', { name: /Finale|Killer Returns/ })).toHaveCount(0);
  await remember.getByRole('button', { name: 'Dark Power', exact: true }).click();
  await chooseKillerCard(remember, 'Dark Power', 'Hourglass of Despair');
  await remember.getByRole('button', { name: 'Record', exact: true }).click();
  await expect(panel.locator('.module-revealed-hero h4')).toHaveText('Hourglass of Despair');
  await expect(page.getByText(/This change could not be saved. Free device storage/)).toBeHidden();
  for (const [width, height] of info.project.name === 'desktop'
    ? [
        [1280, 640],
        [1366, 768],
        [1440, 900],
      ]
    : [
        [320, 568],
        [390, 844],
      ]) {
    await page.setViewportSize({ width, height });
    await panel.locator('img').evaluateAll((images) =>
      Promise.all(
        images.map(async (node) => {
          const image = node as HTMLImageElement;
          image.loading = 'eager';
          await image.decode();
        }),
      ),
    );
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
    await panel.screenshot({
      path: info.outputPath('powers-' + width + '.jpg'),
      animations: 'disabled',
      scale: 'css',
      style: '.app-footer{visibility:hidden}',
    });
  }
  await panel.getByRole('button', { name: 'End effect: Maw of Fate' }).click();
  await expect(panel.getByRole('button', { name: 'End effect: Extra Paranoia' })).toBeVisible();
  await panel.getByRole('button', { name: 'Clear Dark Power card name' }).click();
  await expect(panel.getByRole('button', { name: 'Choose Existential Paralysis' })).toBeVisible();
  expect((await log()).filter((e) => e.momentType === 'dark-power')).toHaveLength(1);
});

test('Resumed Destiny can finish directly and never archives obsolete killer Health', async ({
  page,
  archive,
}, info) => {
  const legacy = [
    newPlayEvent({ kind: 'start', round: 1, saved: 0, killed: 0 }),
    newPlayEvent({ kind: 'state', field: 'killerHealth', value: 10 }),
    newPlayEvent({ kind: 'moment', momentType: 'finale', text: 'Finale revealed', permanent: true }),
  ];
  await archive.install(page, { draft: { ...activeGame, selection, playMode: true, playEvents: legacy } });
  await page.goto('/');
  await page.getByRole('button', { name: 'RESUME GAME', exact: true }).click();
  await page.getByRole('button', { name: 'Next round', exact: true }).click();
  await page.getByRole('button', { name: 'Finish game', exact: true }).click();
  await page.getByRole('button', { name: 'Survived Destiny' }).click();
  await expect.poll(() => archive.history[0]?.killer_health).toBeNull();
  await expect(page.locator('[data-outcome="won"]')).toBeVisible();
  await page.screenshot({ path: info.outputPath('finish.jpg'), scale: 'css' });
  await page.getByRole('button', { name: 'Save record only' }).click();
  await expect.poll(() => archive.history[0]?.outcome).toBe('won');
  expect(archive.history[0].killer_health).toBeNull();
  const events = archive.history[0].play_events as PlayEvent[];
  expect(events.slice(0, legacy.length)).toEqual(legacy);
  expect(events.filter((e) => e.destinyAction)).toHaveLength(0);
  expect(summarizePlay(events).round).toBe(2);
});

test('A portrait death can be narrated and reopened without a second casualty', async ({
  page,
  archive,
}, info) => {
  archive.autoImages = true;
  await archive.install(page, {
    draft: { ...activeGame, selection: { ...selection, destinyOrder: 'highway' }, playMode: true, coreTrackersVersion: 1 },
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'RESUME GAME', exact: true }).click();
  await openModule(page, 'destiny');
  await expect(page.locator('.destiny-order')).toContainText('Highway to Hell');
  await page.getByRole('button', { name: /Marcus · Varsity jacket ·/ }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByText('+1 Killed').click();
  await dialog.getByRole('button', { name: 'Gruesome Death' }).click();
  await expect(dialog.getByRole('button', { name: 'Killer attack' })).toHaveCount(0);
  await expect(dialog.getByRole('button', { name: 'Add one victim to this death' })).toBeDisabled();
  await dialog.getByRole('button', { name: 'Terror card', exact: true }).click();
  await searchPick(page, 'Terror card', 'Fated Death · Time');
  await dialog.screenshot({ path: info.outputPath('death.jpg'), scale: 'css', animations: 'disabled' });
  archive.failDeaths = true;
  await dialog.getByRole('button', { name: 'Gruesome Death', exact: true }).click();
  await expect(dialog.getByRole('status').filter({ hasText: 'Scene unavailable.' })).toBeVisible();
  archive.failDeaths = false;
  if (info.project.name === 'mobile') {
    const log = await page.evaluate(k => JSON.parse(localStorage.getItem(k)!).playEvents as PlayEvent[], key);
    const facts = deathFacts(selection, log, log.find(e => e.kind === 'killed')!.id)!;
    // Simulate the pre-Destiny function, with no tracker data in its fingerprint.
    archive.deathSignatureOverride = await deathSignature({ ...facts, moduleContext: undefined });
  }
  await dialog.getByRole('button', { name: 'Gruesome Death', exact: true }).click();
  await expect(dialog.getByRole('region', { name: 'Generated death scene' })).toContainText(
    archive.deathText,
  );
  await expect(dialog).not.toContainText('different saved details');
  await dialog.getByRole('button', { name: 'Narrate death scene', exact: true }).click();
  await expect.poll(() => archive.calls.includes('narrate-story')).toBe(true);
  await dialog.getByRole('button', { name: 'Save and exit', exact: true }).click();
  await page.getByRole('button', { name: 'Latest death scene', exact: true }).click();
  await expect(page.getByRole('region', { name: 'Generated death scene' })).toContainText(archive.deathText);
  expect(archive.calls.filter((name) => name === 'generate-death-scene')).toHaveLength(2);
  await dialog.getByRole('button', { name: 'Save and exit', exact: true }).click();
  await page.getByRole('button', { name: 'Finish game', exact: true }).click();
  await page.getByRole('button', { name: 'Lost', exact: true }).click();
  await page.getByRole('button', { name: 'Generate ending', exact: true }).click();
  await expect
    .poll(() => archive.generationRequests.find((r) => r.name === 'generate-ending')?.body.playSummary)
    .toContain('Varsity jacket');
  const poster = () =>
    archive.generationRequests.find((r) => r.name === 'generate-scene-image' && r.body.sceneType === 'ending')
      ?.body;
  await expect.poll(() => poster()?.scenarioRules).toContain('Varsity jacket');
  expect(poster()?.killerHealth).toBeUndefined();
  archive.releaseImage?.();
  expect(archive.history[0]?.victims_killed).toBe(1);
});

test('Gabrielle can look at a Finale in another film without revealing it', async ({
  page,
  archive,
}, info) => {
  await archive.install(page, {
    draft: {
      ...activeGame,
      selection: { ...selection, killer: 'Hans' },
      playMode: true,
      coreTrackersVersion: 1,
    },
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'RESUME GAME', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Finale', exact: true })).toBeVisible();
  const log = () => page.evaluate((k) => JSON.parse(localStorage.getItem(k)!).playEvents as PlayEvent[], key);
  const before = await log();
  await page.getByRole('button', { name: 'View Gabrielle info', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await dialog.locator('.girl-ability > summary').click();
  await expect(dialog).toContainText('the Dark Power or the Finale card');
  await expect(dialog.locator('.girl-rescue-rewards li')).toHaveCount(4);
  await expect(dialog).toContainText('Take a Search card');
  await dialog.screenshot({ path: info.outputPath('gabrielle.jpg'), scale: 'css', animations: 'disabled' });
  await page.keyboard.press('Escape');
  expect(await log()).toEqual(before);
  await expect(page.locator('[data-module=destiny]')).toHaveCount(0);
});

test('Special Rules and lookup retain all three Orders outside Play', async ({ page, archive }, info) => {
  archive.films = ['s1-camp-happy-trails', selection.filmId];
  await archive.install(page, { draft: { ...activeGame, selection } });
  await page.goto('/');
  await page.getByRole('button', { name: 'RESUME GAME', exact: true }).click();
  await page.getByRole('button', { name: 'Special Rules', exact: true }).click();
  const dialog = page.getByRole('dialog', { name: 'Special Rules' });
  await expect(dialog).toContainText('13 cards');
  await dialog.getByRole('tab', { name: 'Rules', exact: true }).click();
  const photos = dialog.locator('.podarch-rule-stills');
  await photos.scrollIntoViewIfNeeded();
  await expect(photos.getByRole('figure')).toHaveCount(3);
  await photos
    .locator('img')
    .evaluateAll((nodes) => Promise.all(nodes.map((n) => (n as HTMLImageElement).decode())));
  await dialog.screenshot({ path: info.outputPath('orders.jpg'), scale: 'css', animations: 'disabled' });
  await expect(dialog).toContainText('at least 3 Hands combined');
  await page.keyboard.press('Escape');
  await openFromPlay(page, 'RULES');
  await page.getByRole('textbox', { name: 'Search rules', exact: true }).fill('Thwart Destiny');
  await page.getByRole('tab', { name: 'Special Rules', exact: true }).click();
  await expect(page.getByText(/Thwart Destiny costs/).first()).toBeVisible();
});

for (const girl of ['Gabrielle', 'Laurie'])
  test('Owned Destiny casts with ' + girl + ' and a shuffled Location', async ({ page, archive }) => {
    archive.films = ['s1-camp-happy-trails', selection.filmId];
    await archive.install(page);
    await page.goto('/');
    await page.getByRole('button', { name: 'START THE TAPE', exact: true }).click();
    await page.getByRole('button', { name: 'Shuffle', exact: true }).nth(1).click();
    await expect(page.getByRole('button', { name: /Choose .*: Camp Happy Trails/ })).toBeEnabled();
    for (const [slot, choice] of [
      [0, /Destiny/],
      [2, new RegExp(girl)],
    ] as const) {
      await page.getByRole('button', { name: 'Choose', exact: true }).nth(slot).click();
      await page.getByRole('dialog').getByRole('button', { name: choice }).click();
    }
    await page.getByRole('button', { name: 'View ' + girl + ' info', exact: true }).click();
    await expect(page.getByRole('dialog').locator('.girl-ability')).toHaveCount(1);
    await page.keyboard.press('Escape');
    const play = page.getByRole('button', { name: 'Press Play', exact: true });
    await expect(play).toBeDisabled();
    const order = girl === 'Laurie' ? ORDERS[1] : ORDERS[0];
    await page.getByRole('combobox', { name: 'Destiny scenario' }).click();
    await expect(page.getByRole('option')).toHaveCount(3);
    await page.getByRole('option', { name: order.name }).click();
    await play.click();
    await expect
      .poll(() => page.evaluate((k) => JSON.parse(localStorage.getItem(k)!)?.selection, key))
      .toMatchObject({ killer: 'Destiny', finalGirl: girl, location: 'Camp Happy Trails', destinyOrder: order.id });
    const opening = () => archive.generationRequests.find((r) => r.name === 'generate-story')?.body;
    await expect.poll(opening).toMatchObject({ killer: { name: 'Destiny' }, finalGirl: { name: girl } });
    expect(JSON.stringify(opening())).toContain(order.vision);
    if (girl === 'Laurie') expect(JSON.stringify(opening())).not.toContain('Gabrielle');
  });

test('All twenty portraits load at display size and corrections can leave totals untouched', async ({
  page,
  archive,
}, info) => {
  test.setTimeout(120000);
  if (info.project.name === 'desktop') await page.setViewportSize({ width: 1366, height: 768 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await archive.install(page, {
    draft: { ...activeGame, selection, playMode: true, coreTrackersVersion: 1 },
  });
  await page.goto('/');
  await page.getByRole('button', { name: 'RESUME GAME', exact: true }).click();
  await openModule(page, 'destiny');
  const roster = page.locator('.destiny-roster');
  const dialog = page.getByRole('dialog');
  const sources = new Set<string>();
  for (const state of ['Unrecorded', 'Saved', 'In Limbo', 'Killed']) {
    for (let i = 0; i < 5; i++) {
      const tile = roster.locator('button').nth(i);
      await tile.press('Enter');
      if (state !== 'Unrecorded') {
        await dialog.getByText('Already counted or correcting?').click();
        await dialog.getByRole('button', { name: state, exact: true }).click();
      }
      await expect(dialog.getByRole('status')).toHaveText(state);
      const shot = dialog.locator('img').first();
      sources.add(
        await shot.evaluate(async (el: HTMLImageElement) => {
          await el.decode();
          if (el.naturalWidth < el.width) throw new Error('Small image in full profile');
          return el.currentSrc;
        }),
      );
      expect(await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
      if (state === 'Unrecorded') {
        expect(
          await dialog
            .locator('.destiny-actions button')
            .evaluateAll((list) => list.every((b) => b.getBoundingClientRect().height >= 44)),
        ).toBe(true);
      }
      await page.keyboard.press('Escape');
      await expect(tile).toBeFocused();
    }
    await roster
      .locator('img')
      .evaluateAll((imgs) => Promise.all(imgs.map((i) => (i as HTMLImageElement).decode())));
    await roster.screenshot({
      path: info.outputPath('cast-' + state + '.jpg'),
      scale: 'css',
      animations: 'disabled',
      style: '.app-footer{visibility:hidden}',
    });
  }
  expect(sources.size).toBe(20);
  const log = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)!).playEvents as PlayEvent[], key);
  expect(summarizePlay(log)).toMatchObject({ saved: 0, killed: 0, bloodlust: 0 });
  await page.getByRole('button', { name: 'Finish game', exact: true }).click();
  await page.getByRole('button', { name: 'Survived Destiny' }).click();
  await expect.poll(() => archive.history[0]?.outcome).toBe('won');
});
