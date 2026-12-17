import { canUndoDestiny, canUndoBirds, canUndoCon, canUndoMort, canUndoWolfe } from '@/lib/play/events';
import { RATCHET_MODULE, ratchetParent } from '../../../supabase/functions/_shared/play/ratchetLady';
import {MALL_MODULE,mallParent} from '@/lib/play/sunnydaze';
import { canUndoAbbey, canUndoPesadilla, canUndoFalconwood, validPlayLog, canUndoSlayer, validSlayerHistory, canUndoHunter, validHunterHistory } from "@/lib/play/events";
import { WINGARD_MODULE } from '../../../supabase/functions/_shared/play/wingardCatalog';
import { wingardParent } from '../../../supabase/functions/_shared/play/wingardCottage';
import {INTRUDER_MODULE,intruderParent,resolveIntruderAction,sameIntruderChanges} from "@/lib/play/intruders";
import {moduleState} from "@/lib/play/modules";
import {canUndoIntruder} from "@/lib/play/events";
import { WOODS_MODULE, woodsParent } from "../../../supabase/functions/_shared/play/storybookWoods";
import {marrekParent} from '@/lib/play/marrekWarehouse';
import {canUndoMarrek} from '@/lib/play/events';
import {tormentorParent} from '@/lib/play/tormentor';
import {canUndoTormentor} from '@/lib/play/events';
import {shadyParent} from '@/lib/play/shadyAcres';
import {canUndoShady} from '@/lib/play/events';
import {grimlashParent} from '@/lib/play/grimlash';
import {konradParent} from '@/lib/play/konrad';
import {
  canUndoKonrad, canUndoGrimlash, newPlayEvent,
  describeEvent,
  summarizePlay,
  isPermanentMoment,
  isLockedPlayEvent,
  type PlayEvent,
} from "@/lib/play/events";
interface Props {
  events: PlayEvent[];
  onToggle?: (event: PlayEvent, undone: boolean) => void;
  onDeath?: (event: PlayEvent) => void;
  onMoment?: (event: PlayEvent) => void;
  limit?: number;
}
export function PlayTimeline({
  events,
  onToggle,
  onDeath,
  onMoment,
  limit = 100,
}: Props) {
  const summary = summarizePlay(events);
  const originals = events
    .filter((e) => (!["undo", "restore", "details"].includes(e.kind) || e.volkarCard===true))
    .filter((e) => !(e.permanent && !e.volkarCard && !e.ultimateFace && !summary.entries.some(entry => entry.id === e.id)))
    .slice(-limit)
    .reverse();
  return (
    <section aria-label="Game timeline" className="space-y-3">
      <h3 className="font-display uppercase text-secondary tracking-widest text-sm">
        The night so far
      </h3>
      {originals.length === 0 && (
        <p className="type-body-sm text-muted-foreground">
          Your first observation starts the tape.
        </p>
      )}
      <ol
        className="play-timeline-list space-y-3"
        tabIndex={0}
        aria-label="Timeline entries"
      >
        {originals.map((original) => {
          const entry =
            summary.entries.find((e) => e.id === original.id) ?? original;
          const undone = summary.inactive.has(original.id);
          const ratchetBlocked = original.moduleData?.module === RATCHET_MODULE && !!original.ratchetAction &&
            (undone ? !validPlayLog([...events, newPlayEvent({kind:'restore',target:original.id})])
              : ratchetParent(summary.entries) !== original.id);
          const falconwoodBlocked = original.moduleData?.module === 'falconwood' && (undone
            ? !validPlayLog([...events,newPlayEvent({kind:'restore',target:original.id})])
            : !canUndoFalconwood(events, original.id));
          const slayerBlocked = original.moduleData?.module === 'slayer' && (undone
            ? !validSlayerHistory([...events,newPlayEvent({kind:'restore',target:original.id})])
            : !canUndoSlayer(events,original.id));
          const hunterBlocked=original.moduleData?.module==='hunter'&&(undone
            ? !validHunterHistory([...events,newPlayEvent({kind:'restore',target:original.id})])
            : !canUndoHunter(events,original.id));
          const intruderAction=original.intruderAction;
          const restored=undone&&intruderAction
            ? resolveIntruderAction(intruderAction,moduleState(summary.entries,INTRUDER_MODULE),summary.entries)
            : undefined;
          const intruderBlocked=original.moduleData?.module===INTRUDER_MODULE&&
            (!intruderAction || (undone
              ? intruderParent(summary.entries)!==intruderAction.parent||!restored||!sameIntruderChanges(restored,original.moduleData.changes)
              : !canUndoIntruder(events,original.id)));
          const woodsBlocked = original.moduleData?.module === WOODS_MODULE &&
            woodsParent(summary.entries) !== (undone ? (original.woodsAction?.parent ?? "root") : original.id);
          const abbeyBlocked=original.moduleData?.module==="larmes-abbey"&&!canUndoAbbey(events,original,undone);
          const pesadillaBlocked=original.moduleData?.module==="pesadilla-verde" && !canUndoPesadilla(events,original,undone);
          const mallBlocked=original.moduleData?.module===MALL_MODULE&&(!original.mallAction||mallParent(summary.entries)!==(undone?original.mallAction.parent:original.id));
          const wingardBlocked=original.moduleData?.module===WINGARD_MODULE &&
            (!original.wingardAction || wingardParent(summary.entries)!==(undone?original.wingardAction.parent:original.id));
          const marrekBlocked=original.moduleData?.module==='marrek'&&(undone?marrekParent(summary.entries)!==(original.marrekAction?.parent??'root'):!canUndoMarrek(events,original.id));
          const laterWarehouse=summary.entries.some(e=>e.moduleData?.module==='marrek'&&e.marrekAction&&events.findIndex(x=>x.id===e.id)>events.findIndex(x=>x.id===original.id));
          const tormentorBlocked=original.moduleData?.module==='tormentor'&&(undone?laterWarehouse||tormentorParent(summary.entries)!==(original.tormentorAction?.parent??'root'):!canUndoTormentor(events,original.id));
          const shadyBlocked=original.moduleData?.module==='shady-acres'&&(undone?shadyParent(summary.entries)!==(original.shadyAction?.parent??'root'):!canUndoShady(events,original.id));
          const konradBlocked=original.moduleData?.module==='konrad'&&(undone?konradParent(summary.entries)!==(original.konradAction?.parent??'root'):!canUndoKonrad(events,original.id));
          const grimlashBlocked=original.moduleData?.module==='grimlash'&&(undone?grimlashParent(summary.entries)!==(original.grimlashAction?.parent??'root'):!canUndoGrimlash(events,original.id));
          const berithBlocked=original.moduleData?.module==='berith' && !validPlayLog([...events,newPlayEvent({kind:undone?'restore':'undo',target:original.id})]);
          const destinyBlocked=Boolean(original.destinyAction && !canUndoDestiny(events,original.id,undone));
          const birdsBlocked=Boolean(original.birdsAction && !canUndoBirds(events,original.id,undone));
          const mortBlocked=!canUndoMort(events,original.id,undone);
          const wolfeBlocked=!canUndoWolfe(events,original.id,undone) || !canUndoCon(events,original.id,undone);
          const round = "currentRound" in entry ? entry.currentRound : null;
          return (
            <li
              key={entry.id}
              className={`border-l-2 pl-3 ${undone ? "border-border text-muted-foreground" : entry.kind === "killed" ? "border-primary/60" : "border-secondary/40"}`}
            >
              <p className="type-caption text-muted-foreground">
                {typeof round === "number"
                  ? `ROUND ${round.toString().padStart(2, "0")}`
                  : undone
                    ? "UNDONE"
                    : "ROUND ?"}
              </p>
              <p
                className={`type-body-sm ${undone ? "line-through opacity-60" : "text-foreground"}`}
              >
                {describeEvent(entry)}
              </p>
              <div className="flex items-center gap-3 flex-wrap">
                {onToggle && entry.kind !== "start" && (!isPermanentMoment(entry) || entry.volkarCard || entry.ultimateFace) && !isLockedPlayEvent(entry) && (
                  <button
                    type="button"
                    disabled={abbeyBlocked||berithBlocked||destinyBlocked||birdsBlocked||mortBlocked||wolfeBlocked||ratchetBlocked||falconwoodBlocked||mallBlocked||pesadillaBlocked||slayerBlocked||hunterBlocked||wingardBlocked||intruderBlocked||woodsBlocked||marrekBlocked||tormentorBlocked||shadyBlocked||konradBlocked||grimlashBlocked}
                    title={abbeyBlocked?"Undo later Abbey changes first":berithBlocked?"Undo dependent Divine Blessings records first":destinyBlocked?"Undo dependent fate records first":birdsBlocked?"Undo or correct dependent Birds observations first":mortBlocked?"Undo or restore dependent Mort observations first":wolfeBlocked?"Undo or restore intervening Wolfe observations first":ratchetBlocked?"Undo or restore intervening Maniac observations first":falconwoodBlocked?"Undo or restore intervening Falconwood observations first":slayerBlocked?"Undo or restore intervening Slayer observations first":pesadillaBlocked?"Undo or restore intervening Pesadilla Verde observations first":mallBlocked?"Undo or restore intervening Mall observations first":hunterBlocked?"Undo or restore intervening Hunter observations first":wingardBlocked?"Resolve intervening Cottage observations first":intruderBlocked?"Resolve intervening Intruder observations first":woodsBlocked?"Undo or restore intervening Storybook Woods observations first":marrekBlocked?'Undo or restore intervening Warehouse/Tormentor observations first':tormentorBlocked?'Undo or restore intervening Tormentor observations first':shadyBlocked?'Undo or restore the intervening Shady Acres observations first':grimlashBlocked?'Undo or restore the intervening Grimlash observations first':konradBlocked?"Undo or restore the intervening USS Konrad observations first":undefined}
                    onClick={() => onToggle(original, undone)}
                    className="type-caption underline text-muted-foreground hover:text-foreground min-h-[44px]"
                  >
                    {undone ? "Restore" : "Undo"}
                    <span className="sr-only"> {describeEvent(entry)}</span>
                  </button>
                )}
                {onMoment && entry.kind === "moment" && !undone && (
                  <button
                    type="button"
                    className="type-caption underline min-h-[44px]"
                    onClick={() => onMoment(entry)}
                  >
                    Edit detail
                  </button>
                )}
                {onDeath && entry.kind === "killed" && !undone && (
                  <button
                    type="button"
                    onClick={() => onDeath(entry)}
                    className="type-caption underline text-primary min-h-[44px]"
                  >
                    Death details
                  </button>
                )}
              </div>
            </li>
          );
        })}
      </ol>
      {events.length > 100 && limit === 100 && (
        <p className="type-caption text-muted-foreground">
          Showing the latest 100 observations. The complete log remains saved.
        </p>
      )}
    </section>
  );
}
