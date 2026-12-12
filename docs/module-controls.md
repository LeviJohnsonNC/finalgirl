# Play module control contracts

Read the [approved module standard](MODULE_STANDARD.md) and [actual UI references](reference/module-standard/README.md) first. This page describes current reusable components and necessary exceptions. Earlier migration notes are [historical](history/module-controls_2026-10-27.md).

## Shared capabilities

| Component / operation                                    | Contract                                                                                                                                                                                                                                                           |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `ModulePanel`                                            | Owner-specific photographic header, compact summary, killer before location. The adjacent Special Rules trigger opens that owner’s Rules tab. Lookups and expansion preferences never create Play events.                                                                                                                                       |
| `KillerCards` / `RevealedCard`                           | Both reveal entry points use small dim photographic choices and a single wide selected hero; hide unused choices after naming. One permanent reveal per kind; changing/clearing a name does not undo the reveal. No card-rules block.                              |
| Primary Dark Power correction                            | Left-aligned **Clear card name**; no Change Dark Power button. Finale uses the same left-aligned **Clear card name** action; no Change Finale button. Hans's second Power has its own rule-specific workflow.                                                                                                           |
| `MinorPowerGroup` / `MinorPowerControl` / `HealthTokens` | Before Power/Finale in a shared section that starts collapsed, including healthless powers. Unrecorded choices are small and muted; positive health shows a wide photo and live hearts. Zero means Removed, with restore hearts. Unknown is explicit. Quiet **Clear record** replaces Details/Corrections. Each heart changes one health. `HealthTokens` supplies the shared transparent anatomical heart pair for Minors. Counts are announced to screen readers, with a visual count badge for growing health. |
| Multiple Minor Powers                                    | Retain every recorded power, including zero/unknown records. Hide unused alternatives; **Add another Minor Power** exposes them without writing gameplay. Do not impose a one-power limit.                                                                         |
| `EventControl` independent toggle                        | Clicking the picture toggles presence. Show title/state and clear inactive dimming, without auxiliary Rules, reminders or End/Change controls. Placement, linked or multi-step Events retain required workflows.                                                   |
| `CharacterControl`                                       | Unknown portrait offers Add; clicking a grey Left play/Away portrait restores its present state. A present character offers legal outcomes. Correction is separate from outcome resolution and must not repeat effects. Special-victim portraits do not need a Rules block; preserve genuine character-specific actions.               |
| `IllustratedTile` / `ModuleArtwork`                      | Component names do not dictate art medium. Current photo defaults are in the standard. Keep labels/state/actions in HTML, valid keyboard semantics and real crop metadata; no nested interactive elements.                                                         |
| `useModuleRecord`                                        | Save linked observations atomically; prevent stale/double transitions. A rejected durable write leaves the displayed state unchanged and retryable. Undo restores the whole linked observation.                                                                    |

Reveal choices show the card name and any Epic badge. An unnamed reveal shows **Revealed** beside the section heading and leaves the choices available. Show **Clear card name** when the reveal has a recorded name. Group headings supply the card category for the pictures beneath them.

For new imports, enable `CharacterControl` outcome corrections where these outcomes apply, keeping correction separate from effect resolution. The component restores Left play aliases through `onChange(present)`; custom rosters must provide the same behavior. Preserve the existing owner's legal states and linked effects. Inactive/left artwork is grey, active artwork is in color, and saved/killed photos retain identity. Person card dimensions stay stable across states. See the [standard](MODULE_STANDARD.md) for complete state-art and responsive-layout expectations.

Before adding an editor, inspect whether the shared picture interaction, standard numeric strip, quiet action, or existing owner-specific clickable task/checkpoint already provides the operation. A domain field is not a requirement to expose a form. Keep necessary linked previews and explicit correction semantics; do not convert outcome resolution into an automatic presence toggle.

## Core trackers

Health, Killer Health, Bloodlust and Horror are always visible; no + Track or Stop tracking/× action. Preserve the bottom artwork strips, manual numeric editing and current health caps. New sessions carry `coreTrackersVersion:1` and initialize existing starting values atomically with their first Play write. Do not backfill or reset resumed logs: unknown values stay editable as ?; zero remains zero, Undo remains unknown, and Poltergeist has no Killer Health card. Old null/stop observations and the legacy Evomorph tracking flag remain valid historical data; they no longer hide cards.

## Existing mechanic-specific exceptions

Reuse operations only where their semantics match. Audit the owner domain and Rules before adapting any example below.

- Independent picture toggles include Groves' ongoing Fickleness and applicable ongoing effects, Camp's ordinary ongoing Events and Maple's Friendly Neighbors. Secret Tunnel needs endpoints; Groves' placement/allocation actions and Carnival's linked/lasting effects retain their specific workflows.
- Billy's buddy sources are independent; optional five-source setup is explicit. Buddies have their own states and do not imply victim casualties. Puppets are reusable ready/on-board/exhausted pieces, not Victims.
- Carnival traps remain placed; repeatable Item-trap records are not inferred inventory. Werewolf outcomes are not generic saved/killed actions. Zappo/Golf Cart are linked workflows; lasting Junk is not erased simply because its Event ends.
- Hans's second Power exists only for the verified Dark, Darker, Darkest condition; do not duplicate the first Power or permit a blocked second choice.
- Maple house search corrections preserve unknown states. A burning house blocks a new search, without preventing correction of an existing observation. Fright's saved-slide gating and manual reset, and the Final Girl-only Awake status, keep their own rules.
- Groves' special-Victim outcome preview retains required linked Wrath choices. The Holy Man allocation without Inkanyamba is a **provisional owner-specific interpretation**, not an official or shared rule; see the [Groves import record](imports/sacred-groves.md).

- Poltergeist has healthless ongoing Minor effects: reuse the Minor frame, muted choices and wide active photo, but no hearts or zero-health mapping. An active picture ends an effect; explicit correction preserves unknown/removed states. Its Carolyn/Mr. Floppy objective uses explicit source-backed actions; Carolyn joining plus permanent Minor removal is one durable observation and one Undo. No ordinary Victim totals or inferred win. See the [Poltergeist import record](imports/poltergeist.md).

- Evomorph Play tracks visibility through one picture toggle for Youngling and Adult. Hatchling has no ordinary toggle; unknown stage remains explicit. Showing the killer records visibility only: no inferred return space, Scan removal, phase skip, entry effects or casualties. Scan/Ambush/Power-entry bookkeeping is intentionally absent from Play; existing immutable observations, Rules, replay and historical context remain supported.

## Groves reference mechanics

These are visual examples, not a specification for Creech Manor or other owners.

- Killer and Divine Wrath have ten physical levels and five two-level backgrounds with distinct themes. Killer Wrath uses the approved photographs; Divine Wrath retains its approved artwork. Preserve unknown state and required active modifiers. Wrath reference/Unleash tables are omitted from Play; changing the track does not resolve an effect.
- Sacred spaces normally cycle clear → Closed → Fire & Brimstone → Hallowed → clear. Token uniqueness moves positions atomically. Unknown and combined states keep the explicit editor so a click cannot silently discard information. The eight sites have state-specific environmental images with retained landmarks. Known empty omits “no tokens”; unknown remains visible.
- Removed Atonement/count/connection/setup and duplicate Bloodlust/Finale reference UI must not return merely because it exists in older documentation. Verified rules and legacy observations remain available in their proper surfaces.
- Shared Bloodlust art follows the [audited board ranges and mapping](../src/assets/play/bloodlust/README.md). An unverified maximum uses the documented fallback; the application's numeric cap is not a physical board maximum. Preserve saved high values.

## Registration and styling

Register owner ID, match name, banner, summary, capabilities and Controls in `src/components/play/moduleDefinitions.tsx`. `data-module-control` markers represent actual shared capabilities; declare only implemented operations. Registry tests reject duplicate owners/matches, missing declared controls and incomplete reveal-art catalogs. Map card art before display sorting.

`illustrated-tile.css` owns caption structure; `play-controls.css` owns shared outcomes/hearts/corrections; `cinematic-controls.css` owns cinematic reveals/Minors/opt-in picture toggles. Owner CSS handles unique mechanics and positioning. Scope custom selectors so they cannot override shared controls. Keep stable ordering, accessible names, visible focus, readable contrast and at least 44px targets; respect reduced motion and 320px bounds.

## Persistent state and verification

Preserve immutable event IDs, explicit fresh-session provenance, mixed killer/location ownership and separate victim totals. Render/expand/catalog access never writes gameplay. Unknown is not zero, absent, depleted or unrevealed. Decorative art does not record damage, movement, victims, costs, inventory or outcomes.

Domain code shared with edge functions lives in `supabase/functions/_shared/play/`; frontend `src/lib/play/` modules re-export it. Validate new observations on both sides. Death facts use the historical log at that event; keep unaffected cache signatures compatible and both owners represented within narrative budgets.

For a control change, run applicable domain and `moduleControls.contract.test.tsx` tests, actual browser journeys (including starting Events and both reveal entry points), mixed-owner isolation, failure/retry, Undo and reload checks. Inspect the loaded UI in selected/unselected, active/depleted/unknown and combined states on laptop and phone. The [import playbook](MODULE_IMPORT_PLAYBOOK.md) defines completion and release checks. Never describe mocked screenshots as live provider or production verification.


### USS Konrad picture controls

The current Konrad Play surface records maintenance systems, shafts, Remote Beacon and Hull breach with one dim-off/vivid-on picture button each. Unknown legacy observations remain visibly unrecorded until clicked. A switch records presence/state only: no Keycard payment, token quantity, movement, decompression, countdown advance, casualty or ending is inferred. Detailed earlier observations remain in immutable history; explicitly replacing a system or shaft observation retires only its current detailed funding/quantity knowledge, and Undo restores it atomically.

Crew portraits add people, including from their starting Events. Saved and Killed use separate identity-consistent photographs; Left play dims the original portrait and permits adding that person again. There are no status/location correction forms. The Super Loader portrait activates tracking, then offers Parked, Powered, Equipped, Lost and Not in play, with a distinct photograph for each physical state. Selecting a state does not invent a location. Slippery retains the shared live health graphics. These owner-requested compact controls supersede the older Konrad workbench UI exceptions; verified physical rules remain available under Rules.

### Shady Acres picture controls

The user-requested compact Play surface omits sacrifice markers, Raven marker editors, linked Combine/harvest bookkeeping and the general location-correction panel. Ancient Curses keeps its own Record revealed Curse chooser; observing a Curse no longer offers sacrifice-marker clearing. Ravens is a presence picture toggle.

Each of the eight terrain pictures toggles effective Field presence, with vivid On/dim Off labels and an explicit unrecorded legacy state. A toggle preserves recorded added/harvested flags; it does not infer physical harvesting, token placement or regrowth. The existing canonical terrain command, owner-ordered Undo and rejected-save behavior govern persistence. Earlier detailed token/marker observations remain compatible and historical facts retain them. Shared narrative/death facts include explicit current Field deviations from the natural default.

Shady Acres explicitly enables correction through the three compact person outcome buttons after Saved, Killed or Left play. The shared CharacterControl default stays unchanged for other owners; unknown/not-in-play states do not become outcomes implicitly. Repeating the current outcome is a domain no-op and corrections preserve separate victim totals. Active Curse pictures expose a quiet underlined `remove` action; removed records persist but their pictures disappear until Undo restores presence. Quiet text actions preserve native button semantics, visible focus and 44px hit targets.

## Tormentor / Warehouse playtest refinements

Tormentor task rows and countdown checkpoints are directly clickable; task corrections preserve ordered completion prefixes. Completed and sprung traps remain illustrated, with a custom vector skull at Killed and person-free state photos. Creation omits optional space/name fields and places Subject below the photos. No progress forecast or separate Correct trap record editor. Actual task completion and quiet corrections retain distinct effect semantics and immutable Undo/replay.

Warehouse Plank tracks presence via a simple image toggle; no mandatory endpoint selectors or availability/placement clear links. Old detailed endpoint observations remain valid. Exit correction editors, token-count correction dropdown and per-Dock delivery editors are omitted; retain direct controls, known atomic arrivals and Undo. These are presentation/state-scope refinements, not changes to physical rules.
