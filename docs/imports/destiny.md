# Terror From Destiny and Gabrielle

**Implementation and verification record · 12 December 2026**

Season 3 vignette `s3-terror-from-destiny` · killer **Destiny** · Play ID `destiny` · Final Girl **Gabrielle**

Implemented on `work` from `f7b19c9924073b1eb17165cb673c27a78b38436e`. Original scope, physical evidence and acceptance criteria follow the implementation notes.

## Scenario and names update

- New Destiny games require the player to select the physical Death Order in Casting. The ID stays in the session selection alongside the separate Location setup, Event and optional mission. Older sessions without an Order stay playable. Double Trouble still leaves the original scenario intact.
- Play reuses the three D4 Order photographs from Rules with their printed symbol effects. The opening, ending and Gruesome Death use the avoided accident as backstory at the selected Location. Play still leaves hidden Death tokens and their order on the table.
- Dylan (Rebel), Raven (Black choker), June (Glasses), Tasha (Cheerleader) and Marcus (Varsity jacket) are companion names. The printed descriptions, token IDs and saved death roles retain their original values.
- Replaying a Rebel death against the pre-Destiny code reproduced a different fingerprint because that version omitted the Destiny tracker. Read compatibility accepts that exact older projection for a matching killed role, preserving Location state and all recorded death details. New scenes use the full fingerprint.
- Deploy `generate-death-scene` and `narrate-story` with the shared code before the frontend. The opening and ending use existing special rules fields. No database changes, storage uploads or new provider contracts.

## Implemented behavior

- Destiny and Gabrielle are independently castable with the existing Collection art and biography. Fresh Play starts at Horror 5 and Bloodlust 0. The unkillable opponent has no Health, revival or Finale. Gabrielle has her own starting and Ultimate reference, including the Finale peek for compatible opponents. A different Final Girl can face Destiny without the opening request casting Gabrielle alongside her.
- [The five portraits](../verification/destiny/friends.webp) take two taps for a confirmed save, death or Limbo. [Wrong order](../verification/destiny/wrong-order.webp) takes three. [One linked entry](../../supabase/functions/_shared/play/destiny.ts) changes both pictures and counts just the one death. [Gruesome Death](../verification/destiny/death.webp) stays available from [the aftermath](../verification/destiny/aftermath.webp). Challenge Fate replaces the rescue once. Corrections are status only. Nothing requires an entry for exits, hidden information, rolls or payments.
- [Powers on laptop](../verification/destiny/powers-1366.webp) and [phone](../verification/destiny/powers-390-phone.webp) share the usual reveal and correction controls. Both Minors can remain active. [Special Rules](../verification/destiny/orders.webp) and [phone reference](../verification/destiny/orders-phone.webp) show all three Orders. Lookup distinguishes five Fated Death variants and separates the two owners of Tragic Accident. The three-Hand requirement is confirmed. Only the result for a 6 on Challenge Fate still refers to the printed card.
- [Gabrielle](../verification/destiny/gabrielle.webp) and the [survival result](../verification/destiny/finish.webp) use the existing dossier and Finish flow. Story facts carry current observations separately from physical totals. Gruesome Death reconstructs the state at that death. The initial archive row, subsequent edits, Scrapbook display and ending requests suppress inapplicable Killer Health. Existing statistics read recorded totals and results, with no new scoring model.
- [All 20 portraits](../verification/destiny/portraits.webp) and [a phone close-up](../verification/destiny/limbo-phone.webp) illustrate the visual treatment. Each 1536×1024 contact sheet yields four native 756×500 frames after inset. The full profile is at most 506 CSS pixels wide. The delivered frames preserve their native detail in place of the proposed 1040×585 exports. [Photograph register](../../src/assets/play/photos/destiny/README.md) lists all 29 images and 23 small derivatives. The existing moon track spans all nine positions.

## Verification and release

[Domain checks](../../src/lib/play/destiny.test.ts) cover counts and source details, conditional rules, mixed Locations, duplicate and malformed actions, dependent Undo and restore, MegaBGCon legacy replay, card identity and historical scene context. [Browser journeys](../../tests/browser/destiny.spec.ts) exercise real production UI with synthetic accounts and mocked generation endpoints. This tests request contents and persistence without calling live providers. Laptop checks use 1280×640, 1366×768 and 1440×900. Phone checks use 320×568 and 390×844.

| Local check | Result |
| --- | --- |
| `npm run check` | TypeScript passed, lint reported ten existing warnings, 1,146 unit tests and 159 edge tests passed. |
| `npm run build`, `npm run check:assets`, `git diff --check` | Passed. Existing build warnings include bundle size and stale browser data. |
| Production build with Playwright and Chromium | 18 Destiny journeys passed across desktop and mobile. The paired action was checked again after adding Undo and restore around Camp's Dark Waters event. All 18 adjacent journeys passed across Birds, Mort, Podarchs, Collection, casting and death scenes. |
| Visual review | Reviewed all four states of every actor, the corrected victim label in the death editor, Rules, both active Minors, Dark Power, dossier and Finish. The small phone remained within the viewport. Profiles also passed reduced motion, keyboard focus return and action height checks. |
| Deno | The eight changed shared files passed Deno 2.9.9 type checking. The exact CI version 2.9.7 was unavailable in the npm registry. A separate check of the six full handlers could not fetch the standard library at `deno.land` through the network tunnel, including on retry. |

Local checks and screenshots cover this working tree. Final-head CI, publication and live generation smoke tests remain release steps. Ship compatible readers for `generate-death-scene`, `narrate-story`, `generate-ending`, `generate-scene-image`, `generate-story` and `generate-visual-bible` before releasing the client. No database change or private Item artwork is required.

## Approved plan and rationale

**Play should give the five Fated Victims faces the player will remember.** A player can finish a whole game without touching the Destiny panel. If they want to capture a save or a loss, they tap the person and the outcome. The picture changes and the shared total advances once. The most dramatic interaction is recording two different fates in one wrong-order rescue.

### What changed after review

| Finding and impact | Correction |
| --- | --- |
| The old plan required tracking exits, five token identities, two rows of cards and payments. Skipping one entry could make every later prediction wrong. | Drop the digital board and phase wizard. Record only memorable outcomes and Powers. Keep the procedure in searchable Rules. |
| A partial log cannot tell us that the board is empty, that a requirement is affordable or that the player won. A status-only portrait would also make a player enter a casualty twice to get a death scene. | Show only observed fates. Link a newly reported save or death to one shared event. Allow a status correction for someone already counted. Accept the player's result independently. |
| Existing casting and the unkillable flag suggest more support than Play has. The mocked game offered a killable opponent, generic Finale and wrong starting Horror. Hiding buttons leaves other write paths open. | Fix fresh defaults, both reveal paths, resumed-game actions, the first archive write and subsequent outputs. Preserve old observations. |
| Square-only portraits would lose the scene when opened wide. One identical picture for every unresolved state would waste the vignette's best visual moment. | Shoot a coherent sequence for each person. Prove the two-person reversal at actual sizes before producing the rest. |

### Comparison with existing Play

I opened existing games with synthetic saves in Chromium at 1366×768 and 390×844. Opening these panels added no gameplay entries. These observations establish the reference behavior for the proposed controls.

- [Mort](mort.md) fits five portraits across on laptop and two on phone. Selecting one opens a larger profile without a write. Use this for the roster and show actions for just the selected person.
- [Birds](birds.md) advanced the objective and added one shared saved event with **Record rescue**. Use that single-entry pattern. Destiny has no rescue quota.
- [The Podarchs](../verification/podarchs/assimilation-strip.webp) replaced the wide scene on one recorded assimilation and kept a small portrait. Their healthless Minor can sit alongside another. Give each recorded fate that photographic payoff and reuse the Minor interaction.
- [Hellscape](../verification/special-victims/saved-desktop.webp) keeps resolved people recognizable. [Evomorph](evomorph.md) removed routine Scan and Ambush bookkeeping. Follow the [approved Groves controls](../reference/module-standard/README.md) for equivalent interactions.

## Approved execution order and acceptance criteria

### 1. Establish the supported game and correct the defaults

- Keep the existing [film, casting and ownership IDs](../../src/types/gameData.ts), cover, scenery, image preferences, [biography](../../src/types/featureFilmDetails.ts), identity photos, health variants and opening reference. The box adds one independently castable killer and one Final Girl. Any supported Location can accompany them. Utopia is the printed example and currently has no dedicated Play panel. Keep eligible Location Events and Special Victims. Prevent them from replacing Fated Victims.
- In a mocked new Destiny / Gabrielle / Camp Happy Trails game, [Play](../../src/components/play/PlayScreen.tsx) currently shows just Camp, Killer Health 10, Horror 4, Bloodlust 0 and Gabrielle 5. The [outcome helper](../../src/data/killerHealth.ts) already classifies Destiny as unkillable. Align [defaults](../../src/lib/play/defaults.ts), first durable write, trackers, [active game actions](../../src/hooks/useActiveGame.ts) and mixed Location targeting. Start at Horror 5 and Bloodlust 0. Use the shared moon strip across positions 0–8. Omit Killer Health, Killer Returns and Finale. Keep the Final Girl's Second Wind. Preserve unknown, zero and historical values on resume.
- Add the verified four rewards, both Health values, Ultimate and extra-save reward to [the shared Final Girl catalog](../../supabase/functions/_shared/play/finalGirls.ts). Today's 5 is a fallback. Use the existing dossier and manual Ultimate observation. No personal Item is evidenced. Use the existing `personalItem: false` path. Update [the catalog count test](../../src/data/finalGirlReferences.test.ts) and [Collection's current no-dossier expectation](../../tests/browser/collection.spec.ts) for Gabrielle only.

**Pass when** fresh Play and its first persisted events agree, an old save opens without backfill, and Gabrielle's dossier works in Collection, casting and Play with a conventional killer. Her ability still mentions that killer's Finale. Opening a dossier or looking at a card never records a reveal.

### 2. Prove one enjoyable interaction before building the full set

Use [the D2 example](#evidence-ledger), the real shared log, the two pilot actors and Camp's independent panel. Put `DestinyControls` in `moduleDefinitions.tsx` above the Location. Use `ModulePanel`, `IllustratedTile`, `ModuleArtwork` and `useModuleRecord`. Follow Mort’s portrait interaction. The [generic character control](../../src/components/play/CharacterControl.tsx) would require adding people and offer Left play, neither of which fits these tokens.

Show five stable portraits in D7 order. Lead with **Fated Victims** and, after a record, a short summary such as **1 killed · 1 in Limbo · 3 unrecorded**. An unrecorded portrait supplies an identity only. Tapping a portrait opens a wide image with legal actions. Leave the changed shot visible after saving. No extra acknowledgement.

| What happened at the table | What the player does | What Play records |
| --- | --- | --- |
| Ordinary turn, placement, exit, peek or draw | Nothing required | No Destiny write. Exiting reserves a slot. It earns no save yet. |
| The matching Death token confirms a rescue | Portrait → **Saved** | Saved photograph and one shared save. No automatic rescue bonus. |
| A Fated Victim enters Limbo | Portrait → **Limbo** if worth remembering | A distinct unresolved picture. No death, Bloodlust or penalty inferred. |
| A death is confirmed, including a target already in Limbo | Portrait → **Killed** | Killed photograph and one shared casualty eligible for Gruesome Death. Use the already-counted path for a loss recorded earlier. |
| D2's rebel dies and the cheerleader goes to Limbo | Rebel → **Wrong order** → cheerleader. The last choice shows both consequences before committing. | A single casualty linked to both portraits. The player may log the death alone if preferred. |
| Challenge Fate reverses a save | Saved portrait → **Challenge Fate**, with the replacement explained | Update that person to Killed and add one death. The ordinary replacement keeps the shared saved total unchanged. |
| Catching up or correcting a portrait | Quiet **Correct record** including an already-counted outcome or clearing to unrecorded | Status only. No counters, rewards or new death. Use Undo to reverse a linked entry, including its count. |

Implement bounded owner-specific actions in `supabase/functions/_shared/play/destiny.ts`, with a thin frontend re-export. Extend shared `modules.ts` and [events.ts](../../supabase/functions/_shared/play/events.ts). A new save or death is one `saved` or `killed` event of quantity one with its portrait changes. A pure observation is a module event. Label counted actions **+1 saved** or **+1 killed**. The app cannot reliably match a generic count to a person. Make the already-counted path available before committing. Never auto-adjust Health, Horror, Bloodlust, cards, Time or Ultimate progress from a portrait.

Validate the owner, current state, distinct identities, legal transitions and exact linked changes on write and replay. Allow partial entry in any order, including a first observation late in the game. Block double saves, double deaths, self-pairing and a rescue from Limbo. For a wrong order, the second person must be different and still unresolved outside Limbo. Only Challenge Fate can reverse a confirmed save during ordinary play. Guard `decrementPlay`, `canChangeDeathCount` and [death details](../../src/components/play/DeathSceneDialog.tsx) against splitting a linked event or overwriting its victim. Keep Undo and restore atomic and protect later dependent observations.

**Pilot passes when** both exits require zero entries. The rebel can be the first recorded person. Three taps show his aftermath and the cheerleader in Limbo, one kill and no save. The physical card applies no Limbo penalty to him. When her own token appears, apply the Fated Death card's Limbo line at the table and record her death separately if desired. Reload, retry after a rejected write, rapid double click, cancel and Undo/restore preserve the correct totals and both portraits. Undo after an unrelated Camp change leaves Camp intact. Direct saves and kills take two taps from the open roster.

### 3. Complete Powers, Rules and card lookup

- Reuse `MinorPowerSection` and `HealthlessMinorControl` above [KillerCards](../../src/components/play/KillerCards.tsx). Allow both Minors together, each independently activated, discarded, corrected or unrecorded. Use inactive for a discard. The [shared editor](../../src/components/play/HealthlessMinorControl.tsx) also offers permanent removal. Hide that option for Destiny and preserve other owners’ defaults. Saving a person never discards a Minor automatically. A qualifying Premonition permits discarding one. No roll logging.
- In the panel and **Remember This**, support the same three primary Dark Powers, zero Finales, one permanent reveal, an unnamed reveal and **Clear card name**. Use small dim choices and one vivid wide photo after selection. Update the shared catalog, headings, moment ordering, write guards and [control contract](../../src/components/play/moduleControls.contract.test.tsx) specifically for Destiny. A peek or Premonition lookup never activates a power in Play. Let the player report the reveal.
- Build `destinyRules.ts` in [the Rules registry](../../src/data/rules/moduleRules.ts) from the [ledger below](#evidence-ledger). Keep the three Order paths and effects together as illustrated reference entries using the [Podarch photo layout](../../src/components/rules/RuleBlock.tsx). Trace START and each arrow from D4. Include the setup grid example, double draws, cancellation, worked mismatch and final checks. Replace misleading advice in [film themes](../../src/data/filmThemes.ts) and [killer guidance](../../src/data/killerSpecialRules.ts).
- Share stable owner, type and variant IDs across Rules, [card lookup](../../supabase/functions/_shared/play/catalog.ts) and death suggestions. The present name lookup takes the first match. Label the five **Fated Death** entries by effect. A title alone supplies only common facts. Keep **Tragic Accident** distinct from MegaBGCon's Event of the same name.

**Pass when** all D1–D8 components reconcile and search finds the specific rule or card. Two symbols, Double Trouble, a row reshuffle, a face revealed early and a completely empty board require zero new entries. No second Order selection or list of Unknowns is needed in Play. Verify the one outstanding D6 icon before calling exact card coverage complete.

### 4. Produce the photographs

Follow [the photographic direction](../IDENTITY_PHOTOS.md) and [shipped Play photos](../../src/assets/play/photos/README.md). Compare the original Inkanyamba jungle photograph and the existing [Destiny](../../src/assets/collection-portraits/ai/destiny.webp) and [Gabrielle](../../src/assets/collection-portraits/ai/gabrielle.webp) portraits before production. Aim for the split second a friend with a consumer 35mm camera caught something going wrong. Use practical light, real locations and materials, imperfect framing and restrained grain. Keep Destiny unseen and the pictured friends distinct from the selected Final Girl.

| Use | Shot direction and acceptance |
| --- | --- |
| Banner | Echo the current clock on wet asphalt. A cracked clock face catches ambulance light in a puddle, with the source of danger out of frame. Compose the action right of the title, clear of the chevron. Target 1500×518 with separate shallow crops as required. |
| Five friends | Match D7 in reading order by face, complexion, hair and wardrobe. Spiked hair and leather jacket, blunt bangs and choker, glasses and green vest, high ponytail and green/yellow sports top, close-cropped hair and varsity jacket. Use recognizable accessible labels without inventing names or backstories. |
| Four photographs per friend | Candid introduction, unsettled Limbo seen through reflected glass, unmistakable relief when Saved, restrained non-graphic aftermath when Killed. The rebel's jacket and the cheerleader's uniform should be recognizable across the paired change. Keep the same actor and wardrobe, with a different action and composition in each shot. Limbo alone implies no injury. |
| Three Powers and two Minors | Last grains of sand with an exit beyond, a seated figure frozen in daylight, two simultaneous hazards in a reflection, a dark mechanical opening, a face checking over one shoulder. Distinct readable compositions even in the dim chooser. |
| Three Death Orders in Rules | Coaster car cresting against empty sky, loose paper cup airborne over an aircraft aisle, brake lights flaring through rain. Put paths and effects in readable HTML alongside. These scenes never relocate the game. |

**Photo gate.** First review the rebel and cheerleader side by side in their introduction and wrong-order states, plus one Saved portrait. Compare with Mort's roster, [resolved portraits](../verification/special-victims/saved-phone.webp) and the Podarch wide image. Reject face drift, posed studio lighting, illustration, merely tinted duplicates or a crop that hides the key detail. Verify on phone and laptop before completing the other shots.

Use wide originals with enough room for individual face crops, targeting at least 1536×1024 for people. Derive 1040×585 profile images and approximately 420px square roster images from those originals. Use separate framing where the action would be lost. Load small derivatives in the roster and full images on demand. Target under 160 KiB per delivered wide WebP. Document native sizes, shot IDs, focal positions, derivatives, sizes and reviewed uses in `src/assets/play/photos/destiny/README.md`. Keep existing Collection images, track art and the ending poster medium.

### 5. Carry only reported facts through death, Finish and the archive

- Offer Gruesome Death for a recorded kill directly, without another death or a required card choice. Reconstruct context from the event prefix in [shared death logic](../../supabase/functions/_shared/play/death.ts). Later revelations, corrections and Finish must leave historical scenes, signatures and narration stable. Omit new fields for old records that lack evidence.
- Keep Destiny an unseen force in the chosen Location. Preserve the selected Final Girl and separate actors. Photographs establish no events. Avoid invented killers, boss fights, guaranteed casualties or claims that Destiny died.
- Use the existing Finish result with survival wording. No resource proof or minimum number of portraits. Preserve earlier losses and independent Location objectives, including Falconwood's mission. Do not infer success from the fifth token or death from zero Health awaiting Final Health. Respect confirmed survival in [story facts](../../supabase/functions/_shared/storyFacts.ts) even when stale Health would imply sacrifice.
- Check the first write in `Index.handleGameEnd`, then both Save and Generate in `GameOutcomeForm`, the ending snapshot, poster, Scrapbook and statistics. Filter historical Killer Health, revival and Finale from new Destiny outputs without rewriting archives. Preserve physical totals independently of portrait corrections.

**Pass when** untouched, partially tracked and fully recorded games can all finish. The initial archive row and subsequent views agree with the explicit result. The app never requires a complete board history.

### 6. Verify and release

| Gate | Evidence needed before calling the work complete |
| --- | --- |
| Source and shared tests | Compare all quantities, effects and conditional redraws with D1–D8. Check the five variant lookups, two identical Terror copies, nine Bloodlust positions, two Minors, zero Punishment, sequential costs including three Hands, and revival across consecutive Punishments. Test reference content for physical procedures and executable behavior for recorded changes. |
| Play and replay | Mock ownership, shuffle, both reveal paths, no-write inspection, an entire round with no Destiny input and a finish with no portraits. Exercise the pilot, match, Limbo, previously counted loss, Challenge Fate, malformed commands, failed save, retry, offline reload, Undo and restore. Verify death details, retry/cache, narration and ending. |
| Compatibility | Exercise the Location registry with Destiny. Check Camp, Location protection, Falconwood, Utopia without a custom panel, Gabrielle with a conventional killer and a different Final Girl with Destiny. In [MegaBGCon](../../supabase/functions/_shared/play/megabgcon.ts), prevent Medical Buggy targeting obsolete Killer Health and respect the new Bloodlust limit for new writes. Replay valid older logs unchanged. |
| Visual review | Capture actual laptop and phone panels before and after the paired change, all actor states, active Minors, both Power entry points, Rules, death and Finish. Compare at 1366×768 and 390×844 with the shipped examples. Check 1280×640, 1440×900 and 320×568 for clipping. Verify stable positions, readable labels, 44px targets, keyboard focus, reduced motion, contrast and no horizontal scrolling. |
| Delivery | Run focused domain and Playwright journeys, `npm run check`, `npm run check:assets`, `npm run build` and final-head CI. Record outcomes and screenshot links here. Check consumers of shared replay and story facts including `generate-death-scene`, `narrate-story`, `generate-ending`, `generate-scene-image`, `generate-story` and `generate-visual-bible`. Release compatible readers before the frontend and smoke-test the affected paths. |

**Remaining uncertainty.** D8 confirms the three-Hand Consequence. D6 shows a 4 beside the result for a roll of 6 on **Challenge Fate**, but the effect icon is indistinct. Check a closer source before publishing that exact effect. Until then direct that result to the physical card. The physical-card fallback is present in Rules and lookup. The pilot and subsequent tests used the existing JSON logs.

## Evidence ledger

The identifiers below refer to the owner's attachments in upload order. The component list on D1 sets expected quantities. D7 and D8 resolve details from the first six images. No original filenames were exposed. Keep raw photographs out of the app and Git. Standard printed setup and the stated easier option are in scope. No additional edition, Epic card or variant is assumed. Booklet credits Evan Derrick for design and Tyler Johnson for art.

| ID and identifying region | Expected and supplied coverage | Evidence and destination |
| --- | --- | --- |
| D1 · booklet, Components and Special Setup, Utopia example | Setup face, layout A–E5. Five rulers, five Death tokens and one arrow illustrated in use | Verified placement and order. No individual board geometry or physical token backs needed in Play. |
| D2 · booklet, Special Rules through Destiny phase | Rules face including mismatch example and final checks | Verified timing, exceptions and objective. Primary acceptance example in step 2. |
| D3 · joined track at left, Gabrielle above Thwart Destiny | 2/2 Bloodlust cards, 3/3 Dark Powers, 1/1 Thwart Destiny, 2/2 Premonition copies with one partly covered, Gabrielle's Ultimate | D7 clarifies Premonition. Use the shared healthless presentation and card references. |
| D4 · purple rows and three landscape cards | 10/10 Consequences, 3/3 Death Orders, partly cropped starting face | D7 supplies the complete face. D8 confirms the combined Item requirement. |
| D5 · two rows of four and bottom pair | 10/10 Punishments | Health loss distribution by face is 0 ×1, 1 ×1, 2 ×2, 3 ×3, 4 ×3. The blank face is a known zero. |
| D6 · Terror spread, rows of 6, 8 and 8 | 17/17 regular pool including two Minor Dark Powers, plus 5/5 Fated Death cards | Preserve duplicates, variants and conditional redraws. Check small die-result symbols against the source before publishing exact lookup text. |
| D7 · follow-up, full starting face beside five portraits and Premonition | 1/1 Gabrielle card across D3 and D7, 5/5 square Fated Victim tokens, one clear Premonition face | Four rescue spaces confirmed. Use D7 for visual identity. Players match square portraits to round Death tokens on the table. |
| D8 · owner's written clarification | D4 second row, leftmost Consequence | Items must require **at least three Hands combined**. Discard those Items now. |

### Facts the implementation must preserve

**Gabrielle.** 5 Health on both faces. In printed order the four one-use rescue choices are move one space, recover one Health, take a Search card, and reduce Horror by one. After four rescues her Ultimate permits a look once per Action phase at the top card of any deck, the Dark Power or the Finale. Each additional save gives one Time. Looking leaves the card's reveal state alone. Preserve the Finale option in her reference for other killers. Viewing her dossier, saving a victim or recording Ultimate use never turns up a card automatically.

**Setup.** Start Horror at 5 and Bloodlust at 0. Use the selected Location's setup without a killer figure, killer board, Killer Health or Finale. Shuffle the 17-card pool with the Location Terrors and draw eight. Reserve one for the top, shuffle the remaining seven with all five Fated Death cards and replace the reserved card. This gives 13 cards with a guaranteed ordinary opening draw. Randomly select one faceup Death Order, place the five shuffled Death tokens facedown, then independently deal five facedown Consequences over five facedown Punishments. Start the arrow at the left.

Place the five Fated Victims using the two ruler axes and two dice. At least half the space must fall in the rolled section. Exclude the Final Girl, exits and spaces with another Fated Victim. Ordinary Victims can share the space. Reroll an impossible placement. Fated Victims otherwise follow Victim rules and cannot be replaced by Special Victims. Keep eligible Location Events and people available.

**Bloodlust and symbols.** Read D3 upward from the bottom circle. Positions 0–8 show start, +1 Horror, reveal Dark Power, blank, Destiny, +2 Horror, Destiny, +1 Horror, blank. The repeat arrow above the track applies one Destiny symbol on overflow at most once per phase. Use the shared moon photographs across those nine values. Preserve outlying older values. An edit of the number never executes printed effects. Each Killer Action on a Terror card becomes one Destiny symbol. Ignore other killer-specific effects while retaining unrelated Location instructions.

| Card group | Rules and distinctions |
| --- | --- |
| Death Orders | **Deathcoaster** raises Horror by one. **Death at 30,000 Ft.** loses two Time. **Highway to Hell** discards a random Action from hand. Follow each printed START and arrows. The first through fifth Death tokens correspond to Consequences from left to right. |
| Actions | **Thwart Destiny** costs one Time and cancels one symbol in any phase. **Premonition** costs two Time. One, two or three stars reveal that many Unknowns. Failure raises Horror by one then loses one Time. Include one copy normally, both for easier play. Eligible targets include facedown tokens, Consequences, Punishments, Dark Power and other facedown cards such as deck tops. |
| Dark Powers | **Hourglass of Despair** costs three Time per Fated Victim exiting via an exit. **Existential Paralysis** requires discarding a chosen Action in Upkeep. **Double Trouble** adds a second distinct Order's symbol effect to each uncancelled symbol. Keep the original victim sequence. |
| Minor Dark Powers | **Maw of Fate** adds one Bloodlust per Victim death. **Extra Paranoia** requires an Upkeep Horror roll per on-board Fated Victim for zero, one or two panics on two or more, one or zero successes. At least two stars on Premonition can remove only one Minor per resolution. Both can be active. Neither has Health. |
| Consequences | Discard three or four Items, Items requiring at least three Hands in total, or Actions in hand worth ten or twelve Time. Other cards require assigning five or six saved **non-Fated** Victims, at least three saved Fated Victims, Horror at most one, or full Health. Use the resources remaining after earlier payments. |

**Fated Death.** Resolve even when an effect would discard the card. A Fated Victim leaving by an exit goes onto the first vacant remaining Death token. An earlier death for another reason sends the victim to Limbo and defers Bloodlust until the token comes up. Set aside the occupant of the next token and reveal that token if needed.

- On a match, take the immediate card benefit and put the person on the Final Girl card. The usual rescue benefit is optional at the start of the next Action phase.
- With no match or nobody waiting, find the pictured person wherever they are. Apply the Limbo line only if that person was already in Limbo. The target dies even under Location protection. Increase Bloodlust and place them on the indicated Consequence. A different occupant goes to Limbo. Other waiting people keep their places.
- Discard the Death token and advance the arrow once. Once no Fated Victim remains on the board, resolve two Terrors per subsequent Killer phase. People waiting on tokens, in Limbo, saved or on Consequences are all off the board.

**Destiny phase.** Immediately after the last Terror resolves, skip the Finale and check occupied Consequences left to right. Reveal as needed. If a requirement cannot be met, reveal the corresponding Punishment and lose that much Health, including any additional Final Health token effect from D6. Use the Final Girl's own Final Health normally. A revival ignores excess loss from that Punishment alone. Continue while alive. Surviving all applicable checks wins, subject to independent Location objectives.

**Fated Death variants**

| Variant | Immediate benefit on a match | Penalty if the target was already in Limbo |
| --- | --- | --- |
| Time | Gain four Time | Lose four Time |
| Health | Recover two Health | Lose two Health |
| Horror | Reduce Horror by two | Increase Horror by two |
| Item | Take the top card of any Item deck | Lose a random Item, or resolve a Destiny symbol if there is none |
| Action | Take an Action costing at most four Time into hand | Discard two random Actions |

**D6 reconciliation.** The 17-card pool includes **Destiny Is Mocking Us!** twice, the two Minors above and one copy of each of the following 13 titles. Give each Fated Death variant its own ID and effect label so a title lookup cannot return the wrong reward.

| Titles | Behaviors to cover in Rules and tests |
| --- | --- |
| Violent Paranoia, Death Is Coming for Us All!, No Escaping Fate, Mass Hysteria, Destiny Roulette, Tragic Accident | Preserve each eligibility and redraw condition, movement, repeated rolls, panic, exit and isolation checks, and Fated priority. |
| Nothing Is Safe, Nowhere Is Safe, Buffet of Existential Dread | Distinguish the two defendable attacks and their conditional follow-ups from printed Horror, Bloodlust and Destiny symbols. |
| The Ruthlessness of Destiny, The Cruelty of Destiny | If the affected row has faceup cards, reshuffle that row facedown, preserving victim positions. Otherwise resolve its Destiny symbol. |
| Challenge Fate | Redraw if no Fated Victim has been saved. Each saved Fated Victim allows an optional roll. On 1–2 replace that saved victim with an ordinary one and put the killed Fated Victim on the first free Consequence. This changes the rescue mix without adding a second rescue. On 3 take any Action, on 4 gain six Time and on 5 reveal three Unknowns. The icon beside 4 on the roll of 6 needs a sharper view before assigning its effect. |
| Death Craves Our Blood | Add a facedown Final Health token to each Punishment. These are revealable Unknowns. Their hearts add Health loss when that Punishment resolves. Keep the Final Girl's own Final Health token separate. |
