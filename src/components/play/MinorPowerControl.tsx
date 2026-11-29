import { HealthTokens } from "./HealthTokens";
import { ModuleArtwork, type ModuleArt } from "./ModuleArtwork";
import "@/styles/play-controls.css";
import "@/styles/cinematic-controls.css";

type MinorPowerProps = {
  name: string;
  disabled?: boolean;
  heroArt?: ModuleArt;
  choiceArt?: ModuleArt;
  className?: string;
} & (
  | {
      mode?: "health";
      health?: number;
      maxHealth?: number;
      growing?: boolean;
      art: (health: number) => ModuleArt;
      onChange: (health: number | null) => unknown;
      previouslyRevealed?: boolean;
      observation?: string;
    }
  | {
      mode: "presence";
      active: boolean;
      art: ModuleArt;
      onChange: (active: boolean) => unknown;
    }
);

export function MinorPowerControl(props: MinorPowerProps) {
  const { name, heroArt, choiceArt, className = "", disabled = false } = props;
  const presence = props.mode === "presence";
  const health = presence ? undefined : props.health;
  const maxHealth = (!presence ? props.maxHealth : undefined) ?? 2;
  const previouslyRevealed = !presence && props.previouslyRevealed;
  const active = presence ? props.active : health !== undefined && health > 0;
  const showScene = active || health !== undefined;
  const unrecorded = previouslyRevealed ? "Revealed earlier · health not recorded" : "Not recorded";
  const growing = !presence && props.growing;
  const recordLabel = presence ? "Discard" : "Clear record";
  const reveal = () => presence ? props.onChange(true) : props.onChange(maxHealth);
  const clear = () => presence ? props.onChange(false) : props.onChange(null);
  const picture = (
    <ModuleArtwork
      art={heroArt ?? (presence ? props.art : { ...props.art(health ?? maxHealth), fit: "meet" })}
    />
  );
  return (
    <article
      aria-label={name}
      data-module-control="minor-power"
      className={`module-minor module-cinematic-minor ${className}`}
      data-active={active}
      data-state={
        presence && active ? "active" : health === undefined
          ? "unrecorded"
          : health === 0
            ? "removed"
            : health < maxHealth
              ? "weakened"
              : "full"
      }
    >
      {!showScene ? (
        <button
          type="button"
          className="module-minor-choice"
          disabled={disabled}
          aria-label={`${previouslyRevealed ? "Record full health for" : "Reveal"} ${name}`}
          onClick={reveal}
        >
          <span className="module-minor-art">{choiceArt ? <ModuleArtwork art={choiceArt} /> : picture}</span>
          <span className="module-minor-choice-copy">
            <span className="cinematic-eyebrow">Minor Dark Power</span>
            <strong>{name}</strong>
            <span className="module-health-status">{unrecorded}</span>
            <span className="module-minor-action">
              {previouslyRevealed ? "Record health" : "Reveal power"} →
            </span>
          </span>
        </button>
      ) : (
        <div className="module-minor-scene">
          <div className="module-minor-art">{picture}</div>
          <div className="module-minor-body">
            <span className="cinematic-eyebrow">Minor Dark Power</span>
            <h3>{name}</h3>
            {!presence && props.observation && (
              <p className="module-health-status">{props.observation}</p>
            )}
            {presence && <p className="module-health-status">Active</p>}
            {health === 0 && <p className="module-health-status">Removed</p>}
            {!presence && health !== undefined && (
              <>
                <p className="sr-only" aria-live="polite">
                  {growing ? `${health} health` : `${health}/${maxHealth} health`}
                </p>
                <HealthTokens
                  name={name}
                  health={health}
                  maxHealth={maxHealth}
                  growing={growing}
                  variant="minor"
                  disabled={disabled}
                  onChange={props.onChange}
                />
              </>
            )}
          </div>
        </div>
      )}
      {(!presence || active) && (
        <button
          type="button"
          className="module-minor-clear"
          disabled={disabled}
          aria-label={presence ? `Discard ${name}` : `Clear record: ${name}`}
          onClick={clear}
        >
          {recordLabel}
        </button>
      )}
    </article>
  );
}
