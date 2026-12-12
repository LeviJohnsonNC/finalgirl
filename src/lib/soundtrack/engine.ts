import { arrangement, scoreMix } from './score';
import { instruments, pitch } from './voices';

type Mix = ReturnType<typeof scoreMix>;
type Arrangement = ReturnType<typeof arrangement>;

const chords = [[0, 7, 14, 19], [-2, 7, 12, 15], [0, 7, 12, 14], [-5, 5, 10, 17], [0, 3, 10, 19]];
const pulse = (beat: number) => 0.82 + 0.18 * Math.cos(beat * Math.PI / 2);

export function createScore(ctx: AudioContext, { scene, theme }: Arrangement) {
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -12;
  limiter.ratio.value = 6;
  limiter.knee.value = 8;
  limiter.connect(ctx.destination);
  // Leave room below the synth bass and keep water, bells and footfalls
  // intelligible on a phone speaker.
  const presence = ctx.createBiquadFilter();
  presence.type = 'highshelf';
  presence.frequency.value = 680;
  presence.gain.value = 3;
  presence.connect(limiter);
  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(presence);
  const { bus, music, tone, air, bell, chord } = instruments(ctx, master);
  const duck = bus(music);
  const landscape = bus(duck);
  const score = bus(duck);
  const rhythm = bus(score);
  const heartbeat = bus(score);
  const signature = bus(score);
  const shadow = bus(score);
  let relief: GainNode | undefined;
  let step = 0;
  let next = ctx.currentTime + 0.08;
  let timer: number | undefined;
  let mix: Mix;
  const fade = (node: GainNode, level: number, seconds: number) => {
    node.gain.setTargetAtTime(level, ctx.currentTime, seconds / 3);
  };

  function setMix(value: Mix) {
    if (mix && value.shadow > mix.shadow) {
      const at = ctx.currentTime + 0.02;
      air(shadow, at, 290, 0.22, 0.8, 3.2, -0.3, 1850);
      tone(shadow, at + 0.5, 155, 0.14, 0.3, 4.5, 0.3, 'bow', 74);
    }
    mix = value;
    fade(rhythm, mix.pulse, 1.3);
    fade(heartbeat, mix.heart, 0.65);
    fade(signature, mix.clock, 0.85);
    fade(shadow, mix.shadow, 1.6);
  }

  function rescue(active: boolean) {
    // Each cue gets its own gain. Fading a cancelled cue also silences
    // its future notes, even if another save immediately follows Undo.
    if (relief) fade(relief, 0, 0.28);
    relief = undefined;
    fade(score, active ? 0.09 : 1, active ? 0.42 : 1.6);
    if (!active) return;
    relief = bus(duck);
    const at = ctx.currentTime + 0.5;
    chord(relief, at, [3, 10, 19, 24], 0.079, 9);
    [36, 31, 34, 27].forEach((note, i) =>
      bell(relief, at + [0, 1.8, 3.1, 4.6][i], note, 0.064, i % 2 ? -0.35 : 0.35));
  }

  function atmosphere(at: number) {
    const side = step % 16 ? 0.78 : -0.78;
    const f = scene.air * (0.8 + Math.random() * 0.4);
    air(landscape, at, f, 0.105, 1.6, 13, side, f * 1.4);
    switch (scene.texture) {
      case 'ship':
        tone(landscape, at, 55 + side * 0.31, 0.062, 1.2, 14, side, 'bow');
        tone(landscape, at, 110 + side, 0.028, 1.9, 10, -side);
        if (step % 40 === 0) air(landscape, at + 2, 1850, 0.072, 0.25, 3.6, -side, 330);
        break;
      case 'lake':
      case 'woods': {
        // Small waves or leaves, then an off-grid insect trill.
        for (let i = 0; i < 6; i++) {
          air(landscape, at + Math.random() * 4, 450 + Math.random() * 550,
            0.043, 0.16, 1.65, Math.random() * 1.8 - 0.9, 1250);
        }
        const insect = 3100 + Math.random() * 800;
        for (let i = 0; i < 7; i++) {
          tone(landscape, at + 0.8 + i * 0.055, insect, 0.008 - i * 0.0008, 0.009, 0.055, -side, 'sine', insect + 65);
        }
        if (scene.texture === 'lake' && step % 56 === 8) {
          tone(landscape, at + 1.5, 390, 0.017, 0.16, 0.86, side, 'bow', 214);
        }
        break;
      }
      case 'wind':
        air(landscape, at, f, 0.14, 2.7, 10, -side, 175);
        tone(landscape, at, 215, 0.012, 2, 8, side, 'sine', 138);
        break;
      case 'fair':
        bell(landscape, at + 1, 31, 0.018, side);
        bell(landscape, at + 1.7, step % 24 ? 27 : 25, 0.014, side);
        break;
      case 'halls':
        tone(landscape, at, 110 + side * 0.28, 0.033, 1, 12, side, 'bow');
        air(landscape, at + 2, 240, 0.14, 0.01, 1.6, -side);
        break;
      case 'rain':
        air(landscape, at, 2200, 0.061, 1.8, 12, -side);
        for (let i = 0; i < 9; i++) air(landscape, at + Math.random() * 4, f, 0.072, 0.003, 0.18, side);
    }
  }

  function motif(at: number, hz: number) {
    const side = step % 4 ? 0.42 : -0.42;
    switch (theme.voice) {
      case 'clock': {
        const tick = step % 4 ? 1670 : 1250;
        tone(signature, at, tick, 0.061, 0.001, 0.068, side);
        tone(signature, at, tick * 1.62, 0.025, 0.001, 0.052, side);
        air(signature, at, 3100, 0.09, 0.001, 0.072, side);
        break;
      }
      case 'steps':
        air(signature, at, 210, 0.4, 0.009, 0.59, side, 80);
        air(signature, at + 0.08, 1150, 0.083, 0.01, 0.35, side, 450);
        tone(signature, at, 68, 0.105, 0.012, 0.48, side, 'thump');
        break;
      case 'metal':
        tone(signature, at, hz * 2.03, 0.038, 0.014, 1.24, side, 'sine', hz * 1.85);
        air(signature, at, 915, 0.18, 0.004, 0.37, side);
        break;
      case 'glass':
        bell(signature, at, 12 + theme.notes[step / 2 % theme.notes.length], 0.024, side);
        break;
      case 'strings':
        tone(signature, at, hz, 0.041, 0.36, 2.8, side, 'bow', hz * 0.978);
        break;
      case 'machine':
        tone(signature, at, hz, 0.087, 0.007, 0.19, side, 'bow');
        tone(signature, at + 0.15, hz * 2, 0.036, 0.005, 0.1, side, 'bow');
    }
  }

  function playStep(at: number) {
    // The air, chords, upper melody and killer figure have independent
    // periods. Leave whole measures of space in quieter stretches.
    const { beat, notes } = theme;
    const breakBar = Math.floor(step / 16) % 7 === 5;
    const quiet = breakBar || (step % 96 >= 64 && mix.pulse < 0.38);
    if (step % 8 === 0) atmosphere(at);
    if (step % 16 === 0 && !breakBar) {
      const bar = step / 16;
      const shape = chords[bar % chords.length];
      chord(score, at, shape, 0.072, beat * 31);
      if (bar % 3 === 2) {
        tone(score, at, pitch(shape[1] + 12), 0.031, 2.1, 9, -0.48, 'bow', pitch(shape[1] + 11.8));
      }
    }
    if (!breakBar && step % 6 === 2 && step % 32 < 23 && (step < 18 || Math.random() < 0.66)) {
      const index = Math.floor(step / 6);
      bell(score, at, scene.bells[index % scene.bells.length], 0.061, Math.sin(index * 1.7) * 0.45);
    }
    if (!breakBar && step % 8 === 0 && mix.shadow) {
      chord(shadow, at, step % 24 ? [-6, 6, 13] : [0, 12, 13], 0.065, beat * 18);
    }
    const hz = pitch(notes[step % notes.length]);
    if (!quiet && mix.pulse && (mix.pulse > 0.38 || step % 16 < 8)) {
      tone(rhythm, at, hz, 0.19 * pulse(step), 0.013, 0.65, step % 2 ? -0.16 : 0.16, 'bow');
    }
    if (step % 2 === 0) {
      if (!quiet && (step % 32 < 24 || mix.pulse > 0.38)) motif(at, hz);
      if (!breakBar && mix.heart) {
        tone(heartbeat, at, 54, 0.24, 0.006, 0.56, 0, 'thump');
        tone(heartbeat, at + 0.19, 65, 0.11, 0.008, 0.36, 0, 'thump');
      }
    }
  }

  function schedule() {
    const now = ctx.currentTime;
    // After a main thread stall skip missed beats, never play a backlog.
    if (next < now) next = now + 0.04;
    while (next < now + 0.85) {
      playStep(next);
      next += theme.beat;
      step++;
    }
  }

  return {
    setMix, rescue,
    volume: (percent: number) => fade(master, percent / 100, 0.16),
    narrating: (active: boolean) => fade(duck, active ? 0.15 : 1, active ? 0.09 : 0.9),
    start() {
      schedule();
      timer = window.setInterval(schedule, 240);
    },
    stop() {
      window.clearInterval(timer);
      master.disconnect();
    },
  };
}
