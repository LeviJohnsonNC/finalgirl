import { activeGame, expect, installTestAudio, test, userId } from './fixtures';
import { openFromPlay, undoLatestObservation } from './play-helpers';

const draft = {
  ...activeGame, playMode: true, coreTrackersVersion: 1,
  selection: { ...activeGame.selection, killer: 'Destiny', finalGirl: 'Gabrielle' },
};

test('the score follows Play, rescue, Undo and resume without writing to the game', async ({ page, archive }, info) => {
  await archive.install(page, { draft });
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  const log = () => page.evaluate(owner =>
    JSON.parse(localStorage.getItem('final-girl-active-game-v1:' + owner)!).playEvents, userId);
  await page.goto('/');
  await button('RESUME GAME').click();
  await button('Other moment').click();
  await page.getByRole('textbox', { name: 'Moment detail' }).fill('Cabin 4');
  const before = await log();
  await button('Play soundtrack').click();
  const deck = page.getByRole('region', { name: 'Soundtrack' });
  await expect(deck).toContainText('Cabin lights');
  await expect(deck).not.toContainText('Rescue');
  const volume = page.getByRole('slider', { name: 'Soundtrack volume' });
  await volume.fill('24');
  await expect(volume).toHaveAttribute('aria-valuetext', '24%');
  await button('Stop soundtrack').click();
  await button('Play soundtrack').click();
  await expect(volume).toHaveValue('24');
  expect(await log()).toEqual(before);
  await button('Record').click();
  await button('Set Final Girl health').click();
  await page.getByRole('textbox', { name: 'Final Girl health value' }).fill('1');
  await button('Set').click();
  await expect(deck).toContainText('Critical');
  await button('Save one victim').click();
  await expect(deck).toContainText('Rescue');
  await button('Decrease saved').click();
  await expect(deck).toContainText('Critical');
  await button('Increase Final Girl health').click();
  await expect(deck).toContainText('Low health');
  await undoLatestObservation(page);
  await expect(deck).toContainText('Critical');
  await button('Save one victim').click();
  await expect(deck).toContainText('Rescue');
  await page.reload();
  await button('RESUME GAME').click();
  await expect(volume).toHaveCount(0);
  await button('Play soundtrack').click();
  await expect(deck).toContainText('Critical');
  if (info.project.name === 'mobile') await page.setViewportSize({ width: 320, height: 568 });
  await expect(volume).toBeInViewport({ ratio: 1 });
  await expect(page.locator('.play-heading')).toBeInViewport();
  await page.locator('.play-heading').screenshot({ path: info.outputPath('soundtrack.png') });
  expect(archive.generationRequests).toEqual([]);
});

test('real Web Audio is opt-in, ducks for narration, suspends offscreen and closes on exit', async ({ page, archive }) => {
  await archive.install(page, { draft: { ...draft, selection: { ...activeGame.selection, location: 'USS Konrad' } } });
  await installTestAudio(page);
  // Observe the rendered signal without replacing the Web Audio implementation.
  await page.addInitScript(() => {
    const outputs: AnalyserNode[] = [];
    const create = AudioContext.prototype.createDynamicsCompressor;
    AudioContext.prototype.createDynamicsCompressor = function () {
      const node = create.call(this);
      const analyser = this.createAnalyser();
      node.connect(analyser);
      outputs.push(analyser);
      return node;
    };
    Object.defineProperty(window, 'scoreProbe', { value: () => outputs.map(node => {
      const samples = new Float32Array(node.fftSize);
      node.getFloatTimeDomainData(samples);
      return { state: node.context.state, peak: Math.max(...samples.map(Math.abs)) };
    }) });
  });
  const probe = () => page.evaluate(() => (window as unknown as {
    scoreProbe: () => { state: string; peak: number }[]
  }).scoreProbe());
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  await page.goto('/');
  await button('RESUME GAME').click();
  await button('Play soundtrack').waitFor();
  expect(await probe()).toEqual([]);
  await button('Play soundtrack').click();
  const deck = page.getByRole('region', { name: 'Soundtrack' });
  await expect(deck).toContainText('Night shift');
  await expect.poll(async () => (await probe())[0]?.peak).toBeGreaterThan(0.005);
  const volume = page.getByRole('slider', { name: 'Soundtrack volume' });
  await volume.fill('0');
  await expect.poll(async () => (await probe())[0].peak).toBeLessThan(0.00001);
  await volume.fill('60');
  await button('Narrate introduction').click();
  await expect(deck).toContainText('Narration');
  await button('Pause narration').click();
  await expect(deck).not.toContainText('Narration');
  await button('Resume narration').click();
  await expect(deck).toContainText('Narration');
  await button('Stop introduction').click();
  await expect(deck).not.toContainText('Narration');
  await openFromPlay(page, 'RULES');
  await expect.poll(async () => (await probe())[0].state).toBe('suspended');
  await page.locator('footer').getByRole('button', { name: 'Back', exact: true }).click();
  await expect.poll(async () => (await probe())[0].state).toBe('running');
  await button('Stop soundtrack').click();
  await expect.poll(async () => (await probe())[0].state).toBe('closed');
  await button('Play soundtrack').click();
  await button('Read story').click();
  await expect.poll(async () => (await probe()).map(output => output.state)).toEqual(['closed', 'closed']);
});

test('unavailable audio leaves Play usable and allows a retry', async ({ page, archive }) => {
  await archive.install(page, { draft });
  await page.goto('/');
  const button = (name: string) => page.getByRole('button', { name, exact: true });
  await button('RESUME GAME').click();
  await page.evaluate(() => {
    const native = window.AudioContext;
    window.AudioContext = new Proxy(native, {
      construct() {
        window.AudioContext = native;
        throw new Error('Audio is blocked');
      },
    });
  });
  await button('Play soundtrack').click();
  await expect(page.getByText(/Soundtrack unavailable/).first()).toBeVisible();
  await button('Save one victim').click();
  await button('Play soundtrack').click();
  await expect(button('Stop soundtrack')).toBeVisible();
  await expect(button('Stop soundtrack')).not.toContainText('Rescue');
});
