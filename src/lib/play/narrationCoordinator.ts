/** A single active narrator across intro, ending, and all death panels. */
let current: { token: symbol; stop: () => void; paused: boolean } | null = null;
const listeners = new Set<() => void>();

export function subscribeToNarration(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export const narrationActive = () => !!current && !current.paused;
const notify = () => listeners.forEach(listener => listener());

export function setNarratorPaused(stop: () => void, paused: boolean) {
  if (current?.stop !== stop || current.paused === paused) return;
  current.paused = paused;
  notify();
}

export function claimNarrator(stop: () => void) {
  const previous = current;
  current = null;
  previous?.stop();
  const token = Symbol('narrator');
  current = { token, stop, paused: false };
  notify();
  return () => {
    if (current?.token !== token) return;
    current = null;
    notify();
  };
}
