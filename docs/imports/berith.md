# Berith the Fallen Angel, Lindi and Rita

## Scope and current status

Implemented against main at `d3542b9b` (PR #261). The approved scope extends the existing Series 4 *A Demon in the Shadows* film (`s4-demon-shadows`). Use `Berith` for the cast key, `berith` for the killer module and **Berith the Fallen Angel** for the full title. Ursula is the possessed person represented by the killer piece. She is never a fourth cast choice or a Special Victim. Include both sides of Divine Blessings, both Epic cards and both Final Girl dossiers. No location rules, Extreme Horror board or private item import in this batch.

The film was a disabled teaser in [gameData](../../src/types/gameData.ts), [FilmToggle](../../src/components/FilmToggle.tsx) and the Collection art/blurb catalogs. Retain its purple/gold theme and stable ownership key. [GameOutcomeForm](../../src/components/GameOutcomeForm.tsx) now uses the recorded outcome or a physical result confirmation. Its independent Abbey field remains separate. [Legacy Health](../../src/data/finalGirlHealth.ts) gives Lindi 6 and Rita 5. Preserve that fallback for historical records without snapshots. New references give both 5.

### Recent examples to follow

- [Podarchs](podarchs.md), PRs #241–246. Keep one distinctive action on the photograph with the current state beside it. Use the [recent crops](../verification/podarchs/play-crops.webp), [phone progression](../verification/podarchs/assimilation-strip-phone.webp), [Joan dossier](../verification/podarchs/joan.webp) and illustrated Terror gallery as comparisons. Berith's objective persists across all Finales, so it belongs above the cards. Seven fixed spaces make the order visible without a scrolling history.
- [Razorface](razorface.md), PRs #234 and #237. Confirm a physical Final Health result and support correction, recovery and Finish with a sparse log. Berith needs a second check after defeat. Ordinary Health and Horror edits stay on the core trackers.
- [Groves standard](../MODULE_STANDARD.md), [shared contracts](../module-controls.md) and PR #247. Keep headings short, hide unused choices after selection, align card rows and omit repeated captions. Follow PR #236 for clearly identified app-original biographies where no printed biography is available.

## Evidence ledger

B1–B5 identify the five original owner photographs in attachment order. B6 is the later supplied three-quarter box image. The unique face and position descriptions below identify each one without local filenames. Preserve the factual ledger. Keep raw photographs out of the public build. Design credit Mike Martins, art Lars Krause (B2). Use the photographed standard side.

| ID and region | Expected and visible | Status and destination |
| --- | --- | --- |
| B1, open board, upper left and right track | One board, one full face, two Minor spaces and ten Bloodlust positions | Verified starts, progression and overflow for Rules and trackers. The underlying Finale slot shows the killer marker. See B7 for the opening action. |
| B2, black Heavenly sheet left, component checklist and lore right | Seven rows, all listed quantities and credits | Verified. Use as the inventory and source for Berith's lore. |
| B3, red Hellish sheet left, setup, possession and winning rules right | Reverse of the same seven-row sheet and booklet | Verified. Choose the side at setup, add both Actions and resolve the two distinct Final Health checks below. |
| B4, top row | Lindi and Rita fronts, two Expel Demon copies, front copy readable | Verified. B5 top left shows both Ultimate faces. Four Final Girl faces in total. |
| B4, middle and lower rows | Three regular Dark Powers and one Epic, three regular Finales and one Epic | All eight named faces present. Cross-check small targeting icons against the core key before publishing. |
| B5, top right through bottom row | 16 Terror deck cards, 14 ordinary copies across ten titles plus two Minors | Count matches B2. Keep repeated copies in the catalog and one Rules picture per distinct title. |
| B6, complete box, left spine and front | One owner-selected cover with Lindi in white and possessed Ursula behind her | Verified visually. Preserve this exact version in both Collection modes. Source PNG preserved and registered as the official cover. |

**B7 · owner confirmation in the implementation request.** Before the Finale, target the Final Girl or a Victim. Make one attack without movement. This is independent of the printed Movement stat and the revealed Finales.

No separate character biographies, secret item faces or location components appear in this batch. Keep location content independent and preserve private item behavior.

## Verified mechanics and corrections

### B1 board

Start at Horror 3, Killer Health 7 and Bloodlust 0. Read upwards from the circle below the divider. Use the existing Bloodlust photographs mapped across 0–9. Keep old higher values readable. The table belongs in Rules. Editing a tracker does not resolve the printed effects.

| Bloodlust | Attack | Move | Entry |
| --- | --- | --- | --- |
| 0 | 1 | 1 | Start |
| 1 | 1 | 1 | Horror +1 |
| 2 | 2 | 2 | — |
| 3 | 2 | 2 | Horror +1 |
| 4 | 3 | 2 | Dark Power |
| 5 | 3 | 3 | Recover 1 Health |
| 6 | 3 | 3 | Horror +1 |
| 7 | 4 | 3 | Recover 2 Health |
| 8 | 4 | 4 | Horror +1 |
| 9 | 5 | 4 | Recover 2 Health. Further increases discard the next Terror card. |

### B2–B4 Divine Blessings

A dove places one available black Final Health token face down in the first open space, then resolves that row. Reserved and removed tokens limit supply. Keep tokens hidden and fixed unless a rule permits a peek or reveal. Seven is capacity. A partially filled sheet can save Ursula.

| In order | Heavenly, normal | Hellish, hard |
| --- | --- | --- |
| Wisdom | Take an Action costing up to 3 Time | Discard an Action from hand if able |
| Understanding | Reveal the top Terror and put it on top or bottom | Discard the next Terror |
| Counsel | Take any top Item | Discard an Item if able |
| Fortitude | Lower Horror by 1 | Raise Horror by 1 |
| Knowledge | Peek at one token on the sheet | Peek at one in the general pool |
| Piety | Recover 2 Health | Lose 2 Health |
| Fear of the Lord | Replace the killer's black Final Health token with white | Replace the Final Girl's black Final Health token with white |

**Expel Demon** costs 2 Time to purchase. Play only in Ursula's space. Resolve in printed order. Three successes give two doves then lose 1 Time. Two give one dove then lose 1 Time. One gives a dove, then a choice of losing 1 Health or increasing Horror by 1, then lose 1 Time. Failure gives a dove, loses 1 Health, increases Horror by 1 and loses 2 Time. A dove can also come from Terror. The physical roll, card choices and token faces stay at the table.

### B4 powers and Finales

| Card | Timing and effect for the shared catalog |
| --- | --- |
| Lamb to the Slaughter | In Upkeep place the most distant Victim in Ursula's space. |
| Keeping Ursula Alive | In Upkeep Ursula recovers 1 Health. If already full, raise Horror by 1 instead. |
| Rejecting God | Lose 2 Time for each dove resolved, including each of two on one Action. |
| Satanic Influence, Epic | In Upkeep take damage equal to the normal Victims in your space. |
| Spiritual Attack | Target nearest Victim or Final Girl, move, attack. If Ursula attacks you, lose 1 Health after the attack. |
| Hell on Earth | Maximize Bloodlust on reveal. Target nearest Victim or Final Girl, move, attack. |
| It Wants You! | Target the Final Girl, move, attack twice. |
| Legions of Hell, Epic | Two successive nearest-target, move, attack sequences. Raise Horror on each Victim kill. |

### B5 Terror deck

| Printed title | Copies | Effect to preserve |
| --- | ---: | --- |
| Leave Her! Take Me! | 1 | Place Ursula with you. At 3 or more Health you may drop to 1 for a dove. |
| This Is Hell! | 2 | Resolve two nearest-target, move, attack sequences, retargeting each time. |
| You Don't Belong Here. | 2 | Redraw if no Victims. Otherwise target a Victim, move and attack. Raise Bloodlust if none died. |
| What a Fantastic Day for an Exorcism! | 1 | Nearest-target move and attack, Victim-target move and attack, then move toward the Final Girl. |
| You're Going to Die. | 1 | Nearest-target move and attack. Stop if no Victims remain. Otherwise place Ursula with the furthest Victim and target and attack a Victim. |
| Your Mother Is in Hell. | 2 | Increase Horror then nearest-target move and attack. |
| The Demon Is a Liar. Don't Listen. | 2 | Redraw without Victims. Otherwise move each Victim one space toward Ursula, then target a Victim, move and attack twice. |
| Serpents Are a Symbol of Satan. | 1 | Temporary 1-Health Serpent. Permit damaging Actions. If alive it deals Ursula's Attack minus 1, minimum 1, with normal defense. Raise Bloodlust for damage taken. Serpent disappears. |
| God Exists, and So Does Satan. | 1 | Bring Ursula to you. Hand limit may be exceeded through the next Action phase. Take Expel Demon and choose Guard, Furious Strike or lower Horror. Then attack the Final Girl. |
| I Know Your Name, Demon! | 1 | Bring Ursula to you and make a Horror Roll. Two stars give a dove, one does nothing, failure attacks you. Raise Bloodlust if you were not attacked. |
| Demonic Curse, Minor | 1 | 1 Health. Hand limit 6, discard down immediately. |
| Blasphemy, Minor | 1 | 2 Health. Prevents resolving Expel Demon. Other dove sources remain possible. |

### B4–B5 Final Girls

Use the shared [Final Girl catalog](../../supabase/functions/_shared/play/finalGirls.ts) and [dossier](../../src/components/FinalGirlReference.tsx) across Collection, casting and Play. Both faces show 5 Health. Use the existing optional `startingRule` with `dossierRescues` and the printed rewards. When a custom rescue rule is present for these dossiers, render it once in place of the generic instruction, with Rita's A and B choices visibly grouped. Keep the existing manual Ultimate observation and any explicit location exceptions, including the [Sunnydaze Mall unlock](../../supabase/functions/_shared/play/finalGirls.ts). No automatic rewards, die roller or rescue counters. Preserve private unlock boundaries.

| Girl | Rescue before flip | Upkeep after flip | Each additional rescue |
| --- | --- | --- | --- |
| Lindi | Roll before covering one of four rewards. Flip when all four are covered. On 1–2 cover it without a reward, 3–4 gain it once, 5–6 twice. Choices are lower Horror, gain 1 Time, move one space or recover 1 Health. | 1–2 nothing, 3–5 recover 1 Health, 6 recover 3 Health | Recover 1 Health |
| Rita | Place the saved Victim first. On 1–2 no reward, 3–4 choose one from A, 5–6 one each from A and B. A offers 1 Health or 1 Time. B offers one space of movement or lower Horror by 1. Flip at six Victims. | 1–2 nothing, 3–5 lower Horror by 1, 6 lower it by 3 | Lower Horror by 1 |

## Interaction and state map

Build the **Divine Blessings and Ursula** interaction first. Compare it loaded beside the recent Podarch and Razorface panels on laptop and phone before producing the full photo set. Keep one integrated scene with the side, seven ordered token positions and the next printed blessing, for example **Heavenly · 3/7** and **Add Fortitude**. Keep the seven positions as a single progress display with one accessible next action. Show the next effect in one line. At capacity show the filled strip and keep the fight available. Never require selecting an Action or Terror title to record a dove.

| Table moment | What the player sees and records | Boundaries and corrections |
| --- | --- | --- |
| Choose a sheet (B3) | Select Heavenly or Hellish once. Fresh sessions start empty. A resumed game can confirm the current side and count, including zero. | Unrecorded stays distinct from empty. Opening the panel never writes. Quiet corrections preserve progress without replaying effects. |
| Place a token (B2–B5) | Tap to record one already resolved placement. For a double dove, offer a compact two-placement action showing both rows in order. Save the pair as one observation only if both were actually resolved. A single placement stays available if the second was interrupted. | Cap at seven. At six offer only one. The table determines remaining supply, including tokens set aside by other owners. No automatic costs, random pool or secret faces. Blasphemy blocks Expel Demon only. The generic single-dove action remains available. |
| Resolve the killer token (B3) | Near the last Health, offer **Record Final Health**. If possessed Ursula revives, record restored Health and continue the fight. After actual defeat, show **Berith expelled** and the sheet check. | Record the resulting total on the physical tracker, distinguishing the white token from the icons on the black token. Do not infer a draw from zero. Revival and reported Health share one Undo. Remember this also opens the same revival choices through Back from the dead. |
| Check Ursula (B3) | After defeat, reveal the actual placed tokens at the table. Confirm any Health for **Ursula restored** and victory, or no Health for **Ursula lost** and defeat. A known empty sheet cannot restore her. | The rescue check never revives the killer. Preserve other losses, including a living Final Girl who lost. Keep Ursula out of ordinary Victim totals. Undo of the outcome returns to the pending sheet check. |
| Reveal or correct a card (B4–B5) | Shared ModulePanel, MinorPowerGroup, MinorPowerControl, HealthTokens and KillerCards. Minor section first among cards. Both panel and Remember This share the permanent reveal and wide selected picture. | Support unnamed, named, Epic, Clear card name, both Minors together, unknown Health, zero, restore and Clear record. No automatic Bloodlust jump on naming a card. No permanent Serpent roster or combat simulator. |

### Final Health and result invariants

- Separate side and count from the physical killer token and the fate of Ursula. Unknown, known empty and a partly tracked game are distinct. Follow [core Final Health](../../src/data/rules/coreRules.ts) for possessed Ursula, then B3 for the rescue. Damage reaching a black token can return her to combat with a white token plus the printed Health markers. A blank black token or removal of the white token ends possession. Do not record another black revival after that token was spent. Allow explicit correction of missing history.
- The seventh resolved row replaces the killer token on Heavenly or the Final Girl token on Hellish. Retain the affected side with that observation. Suppress a contradictory new black-token revival for that person while the white replacement is known. Keep prior revivals intact. Side or count correction cannot silently replay an effect or invalidate a later dependent result. Check both `killer-revived` and `girl-revived` in [Remember This](../../src/components/play/PlayScreen.tsx). Preserve legitimate old history and other killers.
- Use one outcome decision shared by [Finish and persistence](../../src/pages/Index.tsx) and [review](../../src/components/GameOutcomeForm.tsx). Evaluate before the first `recordGame`, again on draft changes, and before either Save Only or Generate. Replace the optional win checkbox. Require an explicit restoration for a Berith win, allow a reported off-app restoration without inventing a count, and reject a win with a confirmed empty sheet until corrected. Never require seven tokens. The defeat review lets the player report that Berith was defeated and Ursula died without recovering Health. Leave her fate unrecorded for a loss that never reached the sheet check. A missing observation is no evidence of a blank reveal.
- Do not bypass mandatory location outcomes, including the Mall Savior's death, USS Konrad fatal outcomes and Falconwood mission confirmation. Never resolve conflicting facts by silently changing the other owner's log. Preserve the selected Final Girl's independent fate and report killer Health zero after confirmed expulsion. Keep older highlights readable without creating new history from text.
- Make a tabletop confirmation retry-safe. In a game without a Play log, save only the reported outcome facts without seeding unrelated trackers, a fresh empty sheet or starting Events. Re-read the saved game before recording the result. A failed write must leave Finish open and retryable. A resumed draft, duplicate click or retry after a failed checkpoint must neither duplicate the outcome nor change the game ID.

## Integration and implementation order

Implementation checklist. The verification record below distinguishes tested paths from release checks.

1. **Register this cast.** Keep the full film classification, two Final Girls and existing ID. Use an explicit pending-location flag with an empty location string and no fabricated location detail. The existing [ownership selector](../../src/types/gameData.ts) drops empty strings but would offer a literal TBD. Show a pending location on the shelf and keep the unavailable location out of Rules, picker and shuffle. Update the film and detail tests to permit only an explicit pending location on a full film. Keep ordinary films and single-girl vignettes covered. Without another owned location, make the missing requirement clear in [casting](../../src/pages/CastingRoom.tsx) and leave Play unavailable. No Abbey module in this batch.
2. **Share the game facts.** Put board values, both sheets, Actions, powers, Finales and Terror in `supabase/functions/_shared/play/berith.ts`. Register in the shared modules, catalog, validation and event replay, with frontend re-exports. Bind [Play defaults](../../src/lib/play/defaults.ts) and [review Health](../../src/data/killerHealth.ts) to the same values. Current fallbacks would start at 10 Health and Horror 4, then show a review maximum of 9. Use 7 and 3, Bloodlust 0 at start, maximum 9 in [Play](../../src/components/play/PlayScreen.tsx), [new writes](../../src/hooks/useActiveGame.ts) and [art mapping](../../src/components/play/bloodlustPresentation.ts). Register searchable setup, both sheets, action lines, credits, card counts, suggestions and Rules gallery. Keep the missing pre-Finale line isolated until verified.
3. **Pilot the objective and Finish together.** Register `BerithControls` in `moduleDefinitions.tsx` for objective, reveals and Minor Powers. Use genuine fresh-session provenance on the first durable Play write. Do not choose the mode by default. Use `useModuleRecord`, validate dependent actions against the latest relevant observation and enforce owner checks during local writes, resume, cloud restore and Edge replay. Keep state changes atomic, including a double placement, revival or confirmed defeat. Allow Undo across unrelated location activity. Confirm the state map above on laptop and phone before producing all remaining art.
4. **Complete both dossiers and the art set.** Register portraits, descriptions, printed references, session Health and Collection derivatives. Use clearly attributed app-original backstories for the missing biographies as in PR #236. Preserve existing image preferences, selected custom portraits and private unlock behavior. Confirm the B6 source file matches the supplied rendering before processing the shelf thumbnail.
5. **Death and story.** [Gruesome Death](../../src/components/play/DeathSceneDialog.tsx) records Victim deaths. Use an explicit [suggestion filter](../../supabase/functions/_shared/play/catalog.ts) for six B5 titles with Victim-capable attacks, from This Is Hell! through The Demon Is a Liar in the table above. Keep the other four ordinary titles searchable in Rules. The Serpent damages the Final Girl only. Preserve free text and location causes. Use the historical event prefix in [death context](../../supabase/functions/_shared/play/death.ts), so later blessings, corrections and outcomes cannot alter a saved death. Preserve unaffected cache signatures and both owners. Carry the selected cast and confirmed result through the opening, ending, poster, scrapbook and statistics. Never assume an Abbey setting, a casualty, or that a lost game killed the Final Girl.
6. **Verify and prepare release.** Record actual test results, screenshot links and unresolved evidence here. Keep implementation readiness distinct from release status.

## Artwork direction and actual exports

See the [delivered artwork ledger](../../src/assets/play/photos/berith/README.md) for actual exports, dimensions and checksums. The following table records the original targets.

Use [identity direction](../IDENTITY_PHOTOS.md), the [Collection guide](../COLLECTION_CARDS.md) and [Podarch asset ledger](../../src/assets/play/photos/podarchs/README.md). Plan separate high-resolution masters, optimized WebP derivatives, live labels and focal points. Record source, dimensions, budget, order and reviewed crops in `src/assets/play/photos/berith/README.md` during implementation.

| Surface | Planned images and trigger | Framing and review |
| --- | --- | --- |
| Cast and Health | Three candid 1980s photographic portraits. Possessed Ursula in a dark habit with pale wimple, Lindi in white with a gold cross, Rita with swept silver hair and a lace collar. Healthy and critical variants for each girl in addition to her original. | 2:3 portraits, target 1024×1536. Check faces in picker, dossier, shelf, narrow Health strips and trusted opening references. |
| Collection | Replace teaser scenery with bespoke print art. Preserve the live gothic title. Register B6 once under official box art, leaving the AI override unset like [Terror From Beyond](../../src/data/collectionArt.test.ts). Only trim empty margins in the derivative. Check the full spine, title and credits in both modes. | Scene up to 960px wide and 200 KiB, full cover thumbnail up to 384×576 and 96 KiB, portrait thumbnails up to 30 KiB. |
| Killer and objective | Wide possessed Ursula banner. Heavenly and Hellish scenes with seven physical-looking face-down markers overlaid in order. Separate expelled, restored and lost stills of the same Ursula. Undo restores prior scene and occupied positions. | Target 1536×768 source, right-side focus and dark room for controls. Fit seven noninteractive markers on a phone. Give each action at least a 44px hit area. Never depict hidden values. |
| Card art and Rules | Four Powers, four Finales, two Minors, ten unique Terror scenes and an Expel Demon reference. Reuse duplicate title art. Preserve Epic distinction and the shared Minor hearts. | Target 1536×1024 masters, wide selected crops, 288×162 choices and 4:3 Rules crops. Aim for 96 KiB per scene and 24 KiB per choice. Check shallow death tiles, captions and both reveal paths. Retain the existing lake progression and painted ending poster treatment. |

## Completion criteria

The table is the acceptance matrix. See the evidence below for coverage and remaining gaps. Review evidence against the photos and current shipped examples, independently of the new constants.

| Area | Passing evidence |
| --- | --- |
| Sources and Rules | B1–B6 accounted for. Verify the pre-Finale sequence separately. Search by Berith, Ursula, both girls, Expel Demon, each blessing and card. Check ten board rows, 14 blessing effects, four Action outcomes, 4 Powers, 4 Finales, 14 ordinary Terror copies plus 2 Minors, and four character faces. Confirm the six Victim-capable Terror suggestions and four exclusions. |
| Collection and casting | B6 is the same complete box in both art modes. Check owned, unowned and offline reload. This film alone offers Berith and two girls but no playable location. Adding Buddyland supplies only Buddyland in picker and shuffle. Cover every supported location in the mixed-owner matrix and each girl with another killer. Never expose a placeholder or enable another teaser. |
| Dossiers and trackers | Check the roll bands, order of roll and placement, four versus six rescues, Upkeep and later rewards at all three entry points. Confirm both girls start and flip at 5, old Lindi denominators survive, and Joan's ordinary rescue text is unchanged. Check a new Berith game at 7 Health, 3 Horror and 0 Bloodlust, Dark Power at 4, strongest art at 9, overflow text and historical high values. Resumed unknowns remain unset. |
| Interaction and recovery | Test both modes, one and two doves, insufficient physical tokens, six to seven, no eighth, unknown versus zero, simultaneous Minors, both reveal paths, unnamed and Epic choices, zero and restored hearts. Exercise Blasphemy with a Terror dove and Rejecting God with a pair. Start at three blessings, record two, change a location control, reload, undo the pair and restore. Expect 3 then 5 with the location change intact and no Victim delta. Test offline reload, duplicate taps, rejected writes, retry, stale Restore, wrong-owner logs and read-only expansion. |
| Final Health and outcomes | Test an ordinary revival, then actual defeat, both seventh-row replacements, and zero Health pending confirmation. Verify one token showing Health can save Ursula, blanks lose and unknown never means blank. Test a sparse tabletop win, an earlier loss, a fatal location and a required mission. Reopen a draft, change the result, fail and retry the final save. Check both save paths, a single archive row, correct totals and no duplicate revival or ending. |
| Story and images | Record a Victim death mid-game, change blessings and undo an earlier observation, then reopen the saved take. Confirm the original historical facts, location context, cache and narration survive. Confirm a restored Ursula never returns as the killer and a loss with positive Final Girl Health preserves her survival. Verify each opening uses the selected identities in a mixed location. |
| Visual quality | Compare the actual populated UI to the linked Groves and Podarch screenshots at 1280×640, 1366×768, 1440×900, 320×568 and 390×844. Check every distinct photo, controls, both reveal paths, accessible names, keyboard, reduced motion, internal clipping, source cover, dossier scroll, shallow death tiles and complete ending poster. Save representative laptop and phone evidence after fixes. |

### Release dependencies

- Extend [the opening reference builder](../../scripts/opening-references.mjs). It discovers girls from the registry but explicitly lists eligible killers, and only some portraits are copied to the reviewed asset directory. Include Berith and stage fixed-key JPEGs for all three. Verify the manifest, identity text, ordered attachments, digests and existing entries. Confirm missing or mismatched objects fail closed. Check all private Storage objects before enabling the renderer.
- Run focused domain, shared module, Edge, browser and asset tests, then `npm run check`, `npm run check:assets`, `npm run build` and final-head Reliability CI. Document failures or skips. Check shared readers and bundle sizes for `generate-scene-image`, `generate-story`, `generate-visual-bible`, `generate-ending`, `generate-death-scene` and `narrate-story`. Use existing events and result storage if validation and round-trip checks pass. No SQL change assumed necessary without evidence.
- When authorized, verify Storage, deploy affected functions before the frontend, then smoke-test a signed-in mixed game, reload, saved narration and result. Report mocks, CI, deployed revisions and live checks separately. No production changes are included in the code review.

## Verification record

The [shared tests](../../src/lib/play/berith.test.ts) cover the owner-confirmed opening, inventory, board, cast, legacy Health, replay, both seventh-row effects, mixed locations, sparse results and historical death signatures. A separate Edge test replays a death after a JSON round trip. Both mocked Edge readers now load the shared Berith module.

The [browser journeys](../../tests/browser/berith.spec.ts) use real Chromium with the repository's mock archive. They passed on desktop and phone, along with the updated Collection shelf test. They exercise both sheets, single and double placements, a failed local write and retry, revival and Undo, an empty sheet, both Epic reveals, Minor hearts, restoration and reload, sparse victory and a loss that preserves positive Final Girl Health. They also cover Rules search and both dossiers. The shared Play screen seeds core trackers on first entry. The off-app victory test deliberately stays on Now Playing to verify that only the reported result is recorded.

Reviewed UI captures include the [cover](../verification/berith/desktop-film.webp), [Lindi](../verification/berith/desktop-Lindi.webp), [Rita](../verification/berith/mobile-Rita.webp), [sheet picker](../verification/berith/mobile-sides.webp), [Heavenly](../verification/berith/desktop-three.webp), [restoration](../verification/berith/desktop-saved.webp) and the full Hellish panel on [laptop](../verification/berith/desktop-hellish.webp) and [phone](../verification/berith/mobile-hellish.webp). The shot helper also checks the wide layout. Set `BERITH_SHOTS` to a writable directory when running the spec to refresh captures.

The broader acceptance matrix includes manual checks beyond this automated coverage. A live account, private Storage, generated audio and posters, deployed function versions, device-specific offline play and every possible mixed-film ending were not exercised here. No new database columns or migrations are required. Before deployment, verify the three versioned opening references in the [art ledger](../../src/assets/play/photos/berith/README.md) and roll out shared Edge readers before the web build. No secrets or private item data are included.
