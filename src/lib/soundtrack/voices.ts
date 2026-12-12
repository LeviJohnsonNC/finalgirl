// A small orchestra of short-lived Web Audio voices. All starts and releases
// use the audio clock, including the echoes between successive phrases.
export const pitch = (note: number) => 73.416 * 2 ** (note / 12);

export function instruments(ctx: AudioContext, output: AudioNode) {
  const harmonics = Float32Array.from({ length: 9 }, (_, n) => n ? 1 / n ** 1.7 : 0);
  const strings = ctx.createPeriodicWave(new Float32Array(harmonics.length), harmonics);
  const noise = ctx.createBuffer(1, ctx.sampleRate * 5, ctx.sampleRate);
  const samples = noise.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;

  const bus = (target: AudioNode = output) => {
    const node = ctx.createGain();
    node.connect(target);
    return node;
  };

  // A stereo room tail on the musical voices only. No feedback loop.
  const room = ctx.createConvolver();
  const impulse = ctx.createBuffer(2, Math.floor(ctx.sampleRate * 2.3), ctx.sampleRate);
  for (let channel = 0; channel < 2; channel++) {
    const side = impulse.getChannelData(channel);
    for (let i = 0; i < side.length; i++) {
      const t = i / ctx.sampleRate;
      side[i] = (Math.random() * 2 - 1) * Math.min(1, t * 28) * Math.exp(-t * 2.3);
    }
  }
  room.buffer = impulse;
  const wet = bus();
  wet.gain.value = 0.55;
  room.connect(wet);
  const music = bus();
  music.connect(room);

  function envelope(to: AudioNode, at: number, amp: number, attack: number, duration: number, pan: number) {
    const stereo = ctx.createStereoPanner();
    stereo.pan.value = pan;
    stereo.connect(to);
    const level = bus(stereo);
    level.gain.setValueAtTime(0, at);
    level.gain.linearRampToValueAtTime(amp, at + attack);
    const release = attack >= 0.5 ? 0.55 : 0.30;
    level.gain.exponentialRampToValueAtTime(amp * 0.28, at + attack + release * (duration - attack));
    level.gain.exponentialRampToValueAtTime(0.00001, at + duration);
    return level;
  }

  function tone(to: AudioNode, at: number, hz: number, amp: number, attack: number,
                duration: number, pan = 0, timbre: 'sine' | 'bow' | 'thump' = 'sine', endHz = hz) {
    const osc = ctx.createOscillator();
    if (timbre === 'bow') osc.setPeriodicWave(strings);
    if (timbre === 'thump') {
      osc.frequency.setValueAtTime(hz * 3, at);
      osc.frequency.exponentialRampToValueAtTime(hz, at + 0.055);
    } else {
      osc.frequency.setValueAtTime(hz, at);
      if (endHz !== hz) osc.frequency.exponentialRampToValueAtTime(endHz, at + duration);
    }
    osc.connect(envelope(to, at, amp, attack, duration, pan));
    osc.start(at);
    osc.stop(at + duration);
  }

  function air(to: AudioNode, at: number, hz: number, amp: number, attack: number,
               duration: number, pan: number, endHz = hz) {
    const source = ctx.createBufferSource();
    source.buffer = noise;
    source.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = 1.25;
    filter.frequency.setValueAtTime(hz, at);
    filter.frequency.exponentialRampToValueAtTime(endHz, at + duration);
    source.connect(filter);
    filter.connect(envelope(to, at, amp, attack, duration, pan));
    source.start(at, Math.random() * noise.duration);
    source.stop(at + duration);
  }

  function bell(to: AudioNode, at: number, note: number, amp: number, pan: number) {
    const hz = pitch(note);
    // Slightly out-of-tune partials make the decay shimmer.
    tone(to, at, hz, amp, 0.009, 7, pan);
    tone(to, at, hz * 1.002, amp * 0.37, 0.012, 6, -pan);
    tone(to, at, hz * 2.01, amp * 0.27, 0.004, 3, pan);
    tone(to, at, hz * 4.13, amp * 0.08, 0.003, 1.2, pan);
  }

  function chord(to: AudioNode, at: number, notes: number[], amp: number, duration: number) {
    notes.forEach((note, i) => {
      for (const side of [-1, 1]) {
        const hz = pitch(note);
        tone(to, at, hz * (1 + 0.0016 * side), amp / (1 + i * 0.5),
          duration * 0.22, duration, side * 0.65, 'bow', hz * (1 - 0.003 * side));
      }
    });
  }

  return { bus, music, tone, air, bell, chord };
}
