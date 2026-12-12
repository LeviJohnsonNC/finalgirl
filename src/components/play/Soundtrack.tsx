import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { CassetteTape, Play, Square, Volume1 } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '@/hooks/useAuth';
import { narrationActive, subscribeToNarration } from '@/lib/play/narrationCoordinator';
import { arrangement, scoreMix, type ScoreState } from '@/lib/soundtrack/score';
import { createScore } from '@/lib/soundtrack/engine';
import '@/styles/soundtrack.css';

interface Props extends ScoreState {
  killer: string;
  location: string;
  hidden?: boolean;
  rescueId?: string;
  rescueActive: boolean;
}

interface Player {
  ctx: AudioContext;
  score: ReturnType<typeof createScore>;
  lastRescue?: string;
}

function dispose(player: Player) {
  player.score.stop();
  void player.ctx.close().catch(() => {});
}

export function Soundtrack(props: Props) {
  const { user } = useAuth();
  return <Deck key={JSON.stringify([user?.id, props.killer, props.location])} {...props} />;
}

function Deck({ killer, location, hidden, rescueId, rescueActive, health, horror, darkPower, finale }: Props) {
  const [player, setPlayer] = useState<Player>();
  const current = useRef<Player>();
  const [volume, setVolume] = useState(55);
  const [relief, setRelief] = useState(false);
  const narrating = useSyncExternalStore(subscribeToNarration, narrationActive);
  const track = useMemo(() => arrangement(killer, location), [killer, location]);
  const mix = useMemo(() => scoreMix({ health, horror, darkPower, finale }), [health, horror, darkPower, finale]);

  const stop = useCallback(() => {
    if (current.current) dispose(current.current);
    current.current = undefined;
    setPlayer(undefined);
    setRelief(false);
  }, []);

  const failed = useCallback(() => {
    stop();
    toast.error('Soundtrack unavailable. Check your browser audio settings and try again.');
  }, [stop]);

  function toggle() {
    if (current.current) return stop();
    let ctx: AudioContext | undefined;
    try {
      // Keep context creation and resume in the initiating tap for iOS.
      ctx = new AudioContext();
      void ctx.resume().catch(() => { if (current.current?.ctx === ctx) failed(); });
      const score = createScore(ctx, track);
      current.current = { ctx, score, lastRescue: rescueId };
      score.setMix(mix);
      score.volume(volume);
      score.narrating(narrating);
      score.start();
      setPlayer(current.current);
    } catch {
      if (ctx && !current.current) void ctx.close().catch(() => {});
      failed();
    }
  }

  useEffect(() => () => {
    if (current.current) dispose(current.current);
    current.current = undefined;
  }, []);
  useEffect(() => { player?.score.setMix(mix); }, [player, mix]);
  useEffect(() => { player?.score.volume(volume); }, [player, volume]);
  useEffect(() => { player?.score.narrating(narrating); }, [player, narrating]);

  useEffect(() => {
    if (!player) return;
    if (!rescueActive || !rescueId || player.lastRescue === rescueId) return;
    player.lastRescue = rescueId;
    player.score.rescue(true);
    setRelief(true);
    const end = () => {
      player.score.rescue(false);
      setRelief(false);
    };
    const timer = window.setTimeout(end, 8500);
    return () => {
      window.clearTimeout(timer);
      end();
    };
  }, [player, rescueId, rescueActive]);

  useEffect(() => {
    if (!player) return;
    const { ctx } = player;
    let timeout: number;
    const check = () => {
      if (player === current.current && !hidden && !document.hidden && ctx.state !== 'running') failed();
    };
    const monitor = () => {
      window.clearTimeout(timeout);
      if (ctx.state !== 'running' && !hidden && !document.hidden) timeout = window.setTimeout(check, 3000);
    };
    const visibility = (event?: Event) => {
      const pause = hidden || document.hidden || event?.type === 'pagehide';
      window.clearTimeout(timeout);
      if (!pause) timeout = window.setTimeout(check, 3000);
      void (pause ? ctx.suspend() : ctx.resume()).catch(() => {
        if (player === current.current) failed();
      });
    };
    ctx.addEventListener('statechange', monitor);
    document.addEventListener('visibilitychange', visibility);
    window.addEventListener('pagehide', visibility);
    window.addEventListener('pageshow', visibility);
    visibility();
    return () => {
      window.clearTimeout(timeout);
      ctx.removeEventListener('statechange', monitor);
      document.removeEventListener('visibilitychange', visibility);
      window.removeEventListener('pagehide', visibility);
      window.removeEventListener('pageshow', visibility);
    };
  }, [player, hidden, failed]);

  return (
    <section className="play-score" aria-label="Soundtrack" data-active={!!player}>
      <button type="button" onClick={toggle} aria-label={player ? 'Stop soundtrack' : 'Play soundtrack'}
        onPointerDown={event => event.currentTarget.focus({ preventScroll: true })}>
        <CassetteTape size={22} strokeWidth={1.6} aria-hidden />
        {player ? (
          <span className="score-title">
            {track.scene.title}
            <small>{!volume ? 'Muted' : narrating ? 'Narration' : relief ? 'Rescue' : mix.label}</small>
          </span>
        ) : 'Soundtrack'}
        {player ? <Square size={12} fill="currentColor" aria-hidden /> : <Play size={12} fill="currentColor" aria-hidden />}
      </button>
      {player && (
        <label>
          <Volume1 size={18} aria-hidden />
          <input type="range" aria-label="Soundtrack volume" min="0" max="100" value={volume}
            aria-valuetext={volume + '%'} onChange={event => setVolume(event.currentTarget.valueAsNumber)} />
        </label>
      )}
    </section>
  );
}
