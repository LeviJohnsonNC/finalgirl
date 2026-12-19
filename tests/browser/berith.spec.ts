import { test, activeGame, expect, userId } from './fixtures';
import {
  openModule,
  chooseKillerCard,
  openMinorPowers,
  statusPick,
  saveResultOnly,
  undoLatestObservation,
} from './play-helpers';
import { newPlayEvent } from '../../src/lib/play/events';
test.setTimeout(45000);
const key = 'final-girl-active-game-v1:' + userId;
const selection = {
  ...activeGame.selection,
  killer: 'Berith',
  finalGirl: 'Lindi',
  filmId: 's4-demon-shadows',
};
const draft = { ...activeGame, selection, playMode: true, coreTrackersVersion: 1 };
test('Divine Blessings and the two Final Health checks', async ({ page, archive }, info) => {
  if (process.env.BERITH_SHOTS) test.setTimeout(90000);
  archive.films.push('s4-demon-shadows');
  await archive.install(page, {
    draft: {
      ...draft,
      playEvents: [
        newPlayEvent({ kind: 'start', saved: 0, killed: 0, round: 1 }),
        newPlayEvent({ kind: 'state', field: 'killerHealth', value: 1 }),
      ],
    },
  });
  const resume = async () => {
    await page.goto('/');
    await page.getByRole('button', { name: 'RESUME GAME', exact: true }).click();
    await openModule(page, 'berith');
  };
  await resume();
  const panel = page.locator('[data-module=berith]');
  const objective = panel.locator('.berith-objective');
  const click = (name: string) => panel.getByRole('button', { name, exact: true }).click();
  const shot = async (name: string) => {
    if (!process.env.BERITH_SHOTS) return;
    await objective
      .locator('img')
      .evaluateAll((images) => Promise.all(images.map((i) => (i as HTMLImageElement).decode())));
    await objective.screenshot({
      animations: 'disabled',
      scale: 'css',
      style: '.app-footer, [data-sonner-toaster] {visibility:hidden}',
      path: process.env.BERITH_SHOTS + '/' + info.project.name + '-' + name + '.png',
    });
  };
  await shot('sides');
  await panel.getByRole('button', { name: /Heavenly/ }).click();
  await click('Add Wisdom');
  await click('Add two');
  await click('Record both');
  await expect(panel).toContainText('Heavenly · 3/7');
  await shot('three');
  if (process.env.BERITH_SHOTS && info.project.name === 'desktop') {
    await page.setViewportSize({ width: 1440, height: 900 });
    await shot('wide');
  }
  const moments = page.getByRole('region', { name: 'Remember this' });
  const back = moments.getByRole('button', { name: 'Back from the dead', exact: true });
  const tracker = page.getByRole('group', { name: 'Killer Health tracker', exact: true });
  const readLog = () => page.evaluate((k) => JSON.parse(localStorage.getItem(k)!).playEvents, key);
  await click('Record Final Health');
  await expect(panel.getByRole('button', { name: 'Revived with 3 Health' })).toBeVisible();
  await click('Cancel');
  await panel.locator(':scope > summary').click();
  const beforeRevival = await readLog();
  await back.click();
  const revival = moments.getByRole('group', { name: 'Possessed Ursula’s Final Health' });
  await expect(revival).toBeVisible();
  expect(await readLog()).toEqual(beforeRevival);
  if (process.env.BERITH_SHOTS) {
    await moments.screenshot({
      scale: 'css',
      style: '.app-footer, [data-sonner-toaster] {visibility:hidden}',
      path: process.env.BERITH_SHOTS + '/' + info.project.name + '-revival.png',
    });
  }
  await revival.getByRole('button', { name: 'Revived with 3 Health' }).click();
  await expect(tracker.getByRole('button', { name: 'Set Killer health' })).toHaveText('3');
  await expect(back).toBeDisabled();
  await expect(back).toContainText('Returned');
  expect(await readLog()).toEqual([...beforeRevival, expect.objectContaining({
    kind: 'module',
    moduleData: { module: 'berith', changes: { revived: 3 } },
  })]);
  await expect(panel).not.toContainText('Ursula restored');
  await undoLatestObservation(page);
  await expect(tracker.getByRole('button', { name: 'Set Killer health' })).toHaveText('1');
  await expect(back).toBeEnabled();
  await openModule(page, 'berith');
  await click('Correct sheet');
  await statusPick(page, panel.getByRole('combobox', { name: 'Tokens already on the sheet' }), '7');
  await panel.getByRole('button', { name: /Heavenly/ }).click();
  await expect(back).toBeDisabled();
  await expect(back).toContainText('White token');
  await expect(moments.getByRole('button', { name: 'Second wind' })).toBeEnabled();
  await click('Record defeat');
  await expect(panel.getByRole('button', { name: 'Revived with 3 Health' })).toHaveCount(0);
  await click('Berith expelled');
  await click('Ursula restored');
  await shot('saved');
  await expect(panel).toContainText('Ursula restored');

  await resume();
  await expect(panel).toContainText('Ursula restored');
});

test('Hellish, rejected write, full sheet, both Minors and Epic reveals', async ({
  page,
  archive,
}, info) => {
  test.setTimeout(50000);
  await archive.install(page, { draft: { ...draft, selection: { ...selection, finalGirl: 'Rita' } } });
  await page.goto('/');
  await page.getByRole('button', { name: 'RESUME GAME', exact: true }).click();
  await page.setViewportSize(
    info.project.name === 'mobile' ? { width: 320, height: 568 } : { width: 1280, height: 640 },
  );
  await openModule(page, 'berith');
  const panel = page.locator('[data-module=berith]');
  const click = (name: string) => panel.getByRole('button', { name, exact: true }).click();
  await click('Resume from board');
  await statusPick(page, panel.getByRole('combobox', { name: 'Tokens already on the sheet' }), '6');
  await panel.getByRole('button', { name: /Hellish/ }).click();
  await expect(panel).toContainText('Hellish · 6/7');
  await expect(panel.getByRole('button', { name: 'Add two' })).toHaveCount(0);
  await page.evaluate((k) => {
    const original = Storage.prototype.setItem;
    Storage.prototype.setItem = function (name, value) {
      if (name === k && JSON.parse(value).playEvents?.at(-1)?.moduleData?.changes.count === 7) {
        Storage.prototype.setItem = original;
        throw new Error('Rejected test write');
      }
      return original.call(this, name, value);
    };
  }, key);
  await click('Add Fear of the Lord');
  await expect(panel).toContainText('could not be saved');
  await expect(panel).toContainText('Hellish · 6/7');
  await click('Add Fear of the Lord');
  await expect(panel).toContainText('Hellish · 7/7');
  const moments = page.getByRole('region', { name: 'Remember this' });
  await expect(moments.getByRole('button', { name: 'Back from the dead' })).toBeEnabled();
  await expect(moments.getByRole('button', { name: 'Second wind' })).toHaveCount(0);
  await expect(panel.locator('.berith-add')).toHaveCount(0);
  await openMinorPowers(panel);
  await click('Reveal Blasphemy');
  await click('Add another Minor Power');
  await click('Reveal Demonic Curse');
  await expect(panel.locator('.module-minor[data-active=true]')).toHaveCount(2);
  await panel.getByRole('button', { name: /Remove one Demonic Curse health/ }).click();
  await expect(panel.locator('[aria-label="Demonic Curse"]')).toContainText('Removed');
  await panel.locator('.module-card-section > summary').click();
  await chooseKillerCard(panel, 'Dark Power', 'Satanic Influence');
  await page.getByRole('button', { name: 'Finale', exact: true }).click();
  await chooseKillerCard(page.locator('.play-moment-editor'), 'Finale', 'Legions of Hell');
  await expect(panel.locator('.module-revealed-hero')).toHaveCount(2);
  if (process.env.BERITH_SHOTS)
    await panel.screenshot({
      scale: 'css',
      animations: 'disabled',
      style: '.app-footer, [data-sonner-toaster] {visibility:hidden}',
      path: process.env.BERITH_SHOTS + '/' + info.project.name + '-hellish.png',
    });
});

test('a sparse tabletop win requires explicit confirmation and saves exactly once', async ({
  page,
  archive,
}) => {
  await archive.install(page, { draft: { ...draft, playMode: false } });
  await page.goto('/');
  const click = (name: string) => page.getByRole('button', { name, exact: true }).click();
  await click('RESUME GAME');
  await click('WON');
  await expect(page.getByRole('alertdialog')).toContainText('Divine Blessings');
  expect(archive.history).toHaveLength(0);
  await click('Ursula restored');
  await expect(page.getByRole('combobox', { name: 'Game result' })).toHaveText('Won');
  await expect(page.getByText('Ursula restored · Killer Health 0')).toBeVisible();
  const log = await page.evaluate((k) => JSON.parse(localStorage.getItem(k)!).playEvents, key);
  expect(log).toHaveLength(1);
  expect(log[0].moduleData.changes).toEqual({ fate: 'restored' });
  await saveResultOnly(page);
  await expect
    .poll(() => archive.history[0])
    .toMatchObject({ outcome: 'won', victims_saved: null, victims_killed: null, killer_health: 0 });
  expect(archive.history).toHaveLength(1);
});

test('Collection shows both app-original biographies and the distinct rescue instructions', async ({
  page,
  archive,
}, info) => {
  await archive.install(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Collection', exact: true }).click();
  const film = page.locator('[data-film-id=s4-demon-shadows]');
  await expect(film).toContainText("L'Armes Abbey");
  await film.scrollIntoViewIfNeeded();
  await film
    .locator('img')
    .evaluateAll((images) => Promise.all(images.map((i) => (i as HTMLImageElement).decode())));
  await film.getByRole('switch').click();
  await expect(film.getByRole('switch')).toBeChecked();
  if (process.env.BERITH_SHOTS)
    await film.screenshot({
      scale: 'css',
      path: process.env.BERITH_SHOTS + '/' + info.project.name + '-film.png',
    });
  for (const name of ['Lindi', 'Rita']) {
    await film.getByRole('button', { name: 'View ' + name + ' info' }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog).toContainText('App original');
    await dialog.getByText('Ultimate ability', { exact: true }).click();
    await expect(dialog).toContainText(
      name === 'Rita' ? 'Place the saved Victim on the card, then roll' : 'Roll one die, then place',
    );
    await expect(dialog.locator('.girl-rescue-rewards li')).toHaveCount(name === 'Rita' ? 2 : 4);
    if (process.env.BERITH_SHOTS)
      await dialog.screenshot({
        scale: 'css',
        path: process.env.BERITH_SHOTS + '/' + info.project.name + '-' + name + '.png',
      });
    await page.keyboard.press('Escape');
  }
});

test('searchable Rules include the opening attack and illustrated reference', async ({
  page,
  archive,
}) => {
  archive.films.push('s4-demon-shadows');
  await archive.install(page);
  await page.goto('/');
  await page.getByRole('button', { name: 'Rules', exact: true }).click();
  await page.getByRole('textbox', { name: 'Search rules' }).fill('Expel Demon');
  await page.getByRole('tab', { name: 'Special Rules' }).click();
  const rules = page.getByRole('tabpanel');
  await expect(rules).toContainText('Ursula does not move');
  await expect(rules).toContainText('Fear of the Lord');
  await expect(rules).toContainText('Legions of Hell');
  await expect(rules.locator('.podarch-rule-stills img')).toHaveCount(21);
});

const failedRescue = 'Berith defeated · Ursula died without recovering Health';

test('the defeat review can record that the sheet failed to restore Ursula', async ({ page, archive }, info) => {
  await archive.install(page, {
    draft: {
      ...draft,
      playEvents: [
        newPlayEvent({ kind: 'start', round: 1, saved: 1, killed: 0 }),
        newPlayEvent({ kind: 'state', field: 'killerHealth', value: 0 }),
        newPlayEvent({ kind: 'state', field: 'finalGirlHealth', value: 3 }),
      ],
    },
  });
  await page.goto('/');
  const click = (name: string) => page.getByRole('button', { name, exact: true }).click();
  await click('RESUME GAME');
  await openModule(page, 'berith');
  const panel = page.locator('[data-module=berith]');
  await panel.getByRole('button', { name: /Heavenly/ }).click();
  await click('Record Final Health');
  await click('Berith expelled');
  await expect(panel.getByRole('button', { name: 'Ursula restored' })).toHaveCount(0);
  await click('Finish game');
  await expect(page.getByRole('button', { name: 'Won', exact: true })).toBeDisabled();
  await click('Lost');
  await expect(page.getByRole('alertdialog')).toHaveCount(0);
  await page.getByText(failedRescue, { exact: true }).click();
  await expect(page.getByRole('radio', { name: failedRescue })).toBeChecked();
  await expect(page.getByRole('combobox', { name: 'Game result' })).toHaveText('Lost');
  await expect(page.getByText('Ursula lost · Killer Health 0')).toBeVisible();
  if (process.env.BERITH_SHOTS) {
    await page.getByRole('region', { name: 'Game result' }).screenshot({
      scale: 'css',
      style: '.app-footer, [data-sonner-toaster] {visibility:hidden}',
      path: process.env.BERITH_SHOTS + '/' + info.project.name + '-ursula-loss.png',
    });
  }
  await click('Generate ending');
  await expect
    .poll(() => archive.generationRequests.find((r) => r.name === 'generate-ending')?.body.playSummary)
    .toContain('could not be restored');
  await expect
    .poll(() => archive.history[0])
    .toMatchObject({
      outcome: 'lost',
      victims_saved: 1,
      victims_killed: 0,
      killer_health: 0,
      final_girl_health: 3,
    });
  expect(archive.history[0].play_events).toEqual(expect.arrayContaining([
    expect.objectContaining({ moduleData: { module: 'berith', changes: { fate: 'lost' } } }),
  ]));
});

test('an untracked defeat can record Ursula’s death without seeding Play', async ({ page, archive }) => {
  await archive.install(page, { draft: { ...draft, playMode: false } });
  await page.goto('/');
  await page.getByRole('button', { name: 'RESUME GAME', exact: true }).click();
  await page.getByRole('button', { name: 'LOST', exact: true }).click();
  const fate = page.getByRole('group', { name: 'Ursula’s fate' });
  await expect(fate.getByRole('radio', { name: 'Not recorded' })).toBeChecked();
  await fate.getByText(failedRescue, { exact: true }).click();
  await page.reload();
  await page.getByRole('button', { name: 'RESUME GAME', exact: true }).click();
  await expect(fate.getByRole('radio', { name: failedRescue })).toBeChecked();
  await saveResultOnly(page);
  await expect.poll(() => archive.history[0]).toMatchObject({
    outcome: 'lost',
    killer_health: 0,
    final_girl_health: null,
    victims_saved: null,
    victims_killed: null,
    play_events: [
      expect.objectContaining({ moduleData: { module: 'berith', changes: { fate: 'lost' } } }),
    ],
  });
  expect(archive.history).toHaveLength(1);
});
