import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { History, MapPin, Skull, SlidersHorizontal } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import '@/styles/play-navigation.css';

type Section = 'trackers' | 'killer' | 'location' | 'history';

const links = [
  { id: 'trackers', label: 'Trackers', icon: SlidersHorizontal },
  { id: 'killer', label: 'Killer', icon: Skull },
  { id: 'location', label: 'Location', icon: MapPin },
  { id: 'history', label: 'History', icon: History },
] as const;

/** Keep the mounted Play controls, their drafts and their expansion state intact. */
export function PlayNavigation({ killer, location, openHistory }: {
  killer: string; location: string; openHistory: () => void;
}) {
  const mobile = useIsMobile();
  const [mount, setMount] = useState<{ host: HTMLElement; panels: Map<Section, HTMLElement> } | null>(null);
  const [current, setCurrent] = useState<Section | null>(null);
  const offsets = useRef(new Map<Section, number>());
  const frame = useRef(0);

  useLayoutEffect(() => {
    const host = mobile ? document.getElementById('play-shortcuts') : null;
    const panels = new Map<Section, HTMLElement>();
    if (host) {
      for (const { id } of links) {
        const panel = document.querySelector<HTMLElement>(`[data-play-section="${id}"]`);
        if (panel) panels.set(id, panel);
      }
    }
    setMount(host ? { host, panels } : null);
    return () => cancelAnimationFrame(frame.current);
  }, [mobile, killer, location]);

  useEffect(() => {
    if (!mount) return;
    const { host, panels } = mount;
    const sync = () => {
      const middle = host.getBoundingClientRect().top / 2;
      const active = links.find(({ id }) => {
        const section = panels.get(id);
        if (!section) return false;
        const { top, bottom } = section.getBoundingClientRect();
        return top <= middle && bottom >= middle;
      });
      setCurrent(active?.id ?? null);
    };
    sync();
    window.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    return () => {
      window.removeEventListener('scroll', sync);
      window.removeEventListener('resize', sync);
    };
  }, [mount]);

  if (!mount) return null;
  const { host, panels } = mount;
  const jump = (section: Section) => {
    const target = panels.get(section);
    if (!target) return;
    // Store a panel-relative offset so expanding something above it cannot
    // move the player away from the portrait they were looking at.
    for (const owner of ['killer', 'location'] as const) {
      const panel = panels.get(owner);
      if (!panel?.matches('details[open]')) continue;
      const { top, bottom } = panel.getBoundingClientRect();
      if (top < host.getBoundingClientRect().top / 2 && bottom > 0) {
        offsets.current.set(owner, -top);
      }
    }
    const summary = target.querySelector<HTMLElement>(':scope > summary');
    if (summary && !target.hasAttribute('open')) {
      offsets.current.delete(section);
      summary.click();
    }
    if (section === 'history') openHistory();
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const focus = summary ?? target.querySelector<HTMLElement>('.play-history-toggle') ?? target;
      focus.focus({ preventScroll: true });
      const available = host.getBoundingClientRect().top;
      const rect = target.getBoundingClientRect();
      let offset = Math.min(offsets.current.get(section) ?? -12, Math.max(0, rect.height - available / 2));
      if (section === 'trackers') {
        // Prefer showing the entire grid. When stacked, keep Bloodlust in reach.
        const card = target.querySelector('.play-state--bloodlust')?.getBoundingClientRect();
        if (card) offset = Math.max(-12, card.bottom - rect.top - available + 16);
      }
      window.scrollBy({ top: rect.top + offset, behavior: 'instant' });
      setCurrent(section);
    });
  };

  return createPortal(links.map(({ id, label, icon: Icon }) => {
    if (!panels.get(id)) return null;
    const name = id === 'killer' ? killer : id === 'location' ? location : null;
    return <button key={id} type="button" title={name ?? undefined} aria-label={name ? `${label} · ${name}` : label}
      onPointerDown={event => event.currentTarget.focus({ preventScroll: true })}
      aria-current={current === id ? 'location' : undefined} onClick={() => jump(id)}>
      <Icon size={19} aria-hidden="true" />{label}
    </button>;
  }), host);
}
