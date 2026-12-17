# L’Armes Abbey

Standard Series 4 location for *A Demon in the Shadows*. This import completes the film added in [PR #262](https://github.com/LeviJohnsonNC/finalgirl/pull/262). The film ID remains `s4-demon-shadows`. The catalog uses `L'Armes Abbey` and the Play module uses `larmes-abbey`. The existing box and Collection artwork stay in place.

## What changed after review

| Finding | Impact and correction |
| --- | --- |
| A2 distinguishes a full supply on the board from a failed placement. A4 allows an immediate loss on the very first Event. | A count or a generic Lost button cannot preserve the cause. Record a confirmed Abbey loss independently and let both Play and a player using only physical components report it before killer-specific questions. |
| A4 gives Father Damian three Horror icons. The recent Weathers control handles two. | Copying its threshold would allow Horror 8 or silently drop overflow. Preview the exact change only where safe, with one reversible record and a tabletop path otherwise. |
| The Abbey’s three people compete with two killers’ special meeples. Casting, recovery and card suggestions use different checks. | Use the same Abbey eligibility decision in each path. Explicitly filter death suggestions so harmless Events stay out. |
| A6 lets the Donkey move with you. A2 and A6 give no permanent release or possession sequence. | Remove the proposed tethered/traveling/left-behind workflow. Keep a useful illustrated Key reference and reserve Play controls for changes worth remembering. |
| The component count checks out, but a correct total cannot establish the five maps. | A7 confirms the setup markers and room counts. Tests use an independent reading of all 19 spaces per card. |

## What the player sees

Open the location panel below the killer. A wide photograph looks across the Cloister toward the Sanctuary. **Malice 4 / 14** and **10 remaining** appear together at setup. Put the count and controls in a stable strip along the bottom of the photograph. The same courtyard grows more sinister as tokens spread. Below it, the player sees ongoing effects and people encountered in this game. An ordinary turn can pass without opening the panel.

Use [Pesadilla Verde’s populated laptop](pesadilla-evidence/play-laptop.jpg) and [phone](pesadilla-evidence/play-phone.jpg) for the hierarchy, [Hellscape](hellscape.md) for keeping movement and dice on the physical board, [MegaBGCon](megabgcon.md) for independent Event controls, and [Sacred Groves](../reference/module-standard/README.md) for matched environmental photographs. Follow the [shared controls](../module-controls.md) and [approved standard](../MODULE_STANDARD.md).

| Tabletop moment | Action in Play | What persists |
| --- | --- | --- |
| A Terror adds one or two tokens | Use **+1** or **+2** for the number of required placements, even if the supply runs out during the second one. At 13, preview the consequence of a required pair. At 14, show **Another token required**. Confirm the loss before recording it. | Placed count, bounded 0–14, with supply derived from it. At 13 plus two, record the last placement and the failed second placement together. Fourteen by itself is legal. |
| Benediction, Father Damian or Holy Water removes tokens | One tap for **−1**. For several, **Remove** takes the number actually returned, bounded by the count. Quiet **Set count** covers an untracked board or correction. | One observation per resolution. Undo restores the previous count and photograph. Correcting to 14 never causes defeat. Placement, adjacency and eligibility stay on the board. |
| Black Mass is active | Tap its photograph to record or end it. The active caption reads “Upkeep · +1 if none added this turn”. Use the same +1 if required. | Presence only. Adding and later removing a token still counts as having added one. The app cannot establish a complete turn from a net count or a partial log. |
| A sin changes future rolls | Turn on the corresponding picture, with its affected rolls and expiry visible. Tap again when the printed boundary occurs. Keep simultaneous effects in a fixed order. | Greed, Sloth, Envy and Wrath separately. No timer, automatic turn advancement or inference from a death suggestion. |
| Sins of the Past is drawn | Offer **Repentance in the Sanctuary** or **Three stars · lost** after the physical roll. For Repentance, show that Blessed die icons are ignored. Tap to clear after paying 3 Time there. | Pending roll, active token, resolved removal or explicit immediate loss. Removing the token ends the Event in one change. Never suppress Berith’s dove effects. |
| Father Damian, the Quebecer or the Abbess appears | Add the person from the Event or starting selection once. Use the shared portrait actions **Saved**, **Killed**, **Left play**. Restore from Left play on the portrait. | One record per person. For a newly killed Damian ask whether he was in your space. Apply the confirmed +3 only under the conditions below. Allow already applied, elsewhere and unknown. Corrections never replay the penalty. |
| The Crocodile appears or is killed | Show it in the Museum on entry. A direct kill action removes both the token and the ongoing Event. | Independent hazard. Never count it as a Victim or change killer Health. The picture illustrates its origin, not its current position. |
| St. Paul’s Chains are discarded after damaging an Enemy | Activate the Chain picture after placing the token. Clear it when that Enemy’s next attack is ignored. | One pending effect. The tabletop token identifies the Enemy. An Item find or a different Enemy attacking cannot spend the Chain. |

Keep dormant options in a compact disclosure, with active effects and Saved/Killed portraits easy to find. Use existing picture toggles and quiet corrections. A location Rules button works independently of expansion. No second board, mandatory per-space taps, die roller, Item inventory, Enemy movement system, turn log or duplicate Victim counters. The Donkey appears in the illustrated Cloister setup and the Padlock Key entry. Search for either name to see the movement roll and once-per-Action-phase attack. Finding the Key records no movement, unlock or damage.

### Malice and losses

| Observed action | Expected result |
| --- | --- |
| Known 12, require two, or known 13, require one | 14 placed, zero remaining. Play continues. Removing one is legal. |
| Known 13, require two | Preview the last successful placement and the failed placement. On confirmation record 14 and Malice overflow together. Undo restores 13 and clears this loss. |
| Known 14, require another | The first failed placement ends the game. Leave 14, record overflow once and stop. Undo restores legal 14. |
| Correct to 14, or cancel a preview | A correction changes only the count. Cancel leaves the entire log untouched. A count edit never silently sets or clears an existing loss. |
| Unknown board | Offer **Set count**. No arithmetic from an assumed four or zero. A physical overflow may be confirmed directly without inventing a prior count. |
| Sins of the Past, including as starting Event | Show the unresolved roll until the player confirms the printed result. Three stars record a Sins loss without changing Malice. The other branch places Repentance. Undo returns to the actual prior state. |

Use the existing finish path after a successful write. Surface the cause and disable Won while it applies. Permit Undo or explicit correction. Do not auto-submit the archive or allow additional placements to erase a terminal result. No loss alone changes Health, Victim totals, Bloodlust or Ursula’s fate.

### Father Damian

[Core Horror rules](../../src/data/rules/coreRules.ts) send excess increases to Bloodlust. The [Play log](../../supabase/functions/_shared/play/events.ts) accepts Horror 0–7. The [Weathers preview](../../src/components/play/PesadillaControls.tsx) is a useful interaction reference. For Damian, use the following boundaries.

- Only a newly resolved death in your space offers the increase. On the standard track with known Horror 0–4 and no applicable replacement, show the before and after values. One confirmation stores the outcome and the agreed tracker effect atomically. Use the current value at confirmation and reject a stale preview.
- For 5–7, unknown Horror, a changed track or an applicable exception, explain the three increases and let the player resolve the actual consequences at the table. At 6 the ordinary track has room for one increase, with two excess increases. Use existing trackers for the observed result. Never silently clamp or guess a Bloodlust cascade.
- Record the portrait alone when the effect is already accounted for, he died elsewhere or the location is uncertain. Do not count the death a second time in Victim totals. Correcting the portrait never awards or charges Horror again. Undo of the linked observation cancels its contribution while retaining subsequent unrelated edits.

## Source ledger

A1–A6 refer to the original six photographs. A7 is the follow-up close-up. The inventory reconciles at component level. Use the printed card faces for effects and the component sheet for quantities. Keep raw photos out of Git.

| Photo | Expected and visible | Destination |
| --- | --- | --- |
| A1 · component sheet | One board, 10 Events, 5 Setups, 18 Items, 8 Terrors, 2 Actions, 18 tokens, one Blessed and one Cursed die. Both six-face charts visible. | Credits, lore, checklist and dice reference. Token accounting from A1–A6 is 14 Malice, Donkey, Chain, Repentance and Crocodile. Individual loose token backs are not shown. |
| A2 · special setup and rules | Four starting Malice, Donkey, Benediction, die substitution, placement exceptions, supply and loss condition. | Setup, Rules and Play limits. |
| A3 · board | One map with three Search piles, three green Exits, labeled and unlabeled areas and directional Panic ranges. | Board-oriented setup key, Rules and scene locations. |
| A4 · Events, Setups and Actions | Ten distinct Events, all five rotated Setups, two overlapping copies of Benediction with one full face. | Casting, Rules, starting state, ongoing effects and people. |
| A5 · Terrors | Seven sins and Witch’s Totem. All eight can kill a Victim. | Ordered card entries, death suggestions and temporary curses. No location Minor Dark Power. |
| A6 · Items | 18 faces, 16 names. Two Holy Waters and two Rosaries. | Searchable effects and Item suggestions. Preserve physical quantities while deduplicating suggestions. |
| A7 · Setup close-up | All five cards in portrait orientation, with the long pews and two courts visible. | Verified room fixtures and Setup text. |

**Identity.** Credit Mike Martins for design and Lars Krause for art. Use Amelie Rosier’s account of the abandoned, war-ravaged town, its uncertain weapons or tears etymology and the Ursuline abbey built in hopes of conversion. Preserve the ambiguity. The photographs establish roles and landmarks. They do not supply official portraits of the three Special Victims.

### Board and setup

Orient the title at the top. Read the small Setup diagrams a quarter-turn counterclockwise. Use the printed names Sanctuary, Sacristy, Chapter Room, Abbess’ Office, Dormitory, Cemetery, Scriptorium, Library, Cloister, Refectory, Kitchen, Museum, Hospitium and Entry Hall. Use positional descriptions for the unnamed church spaces, the lower court and the southwest Exit. Keep the two sides of the church and the two courtyard spaces distinct. The Donkey starts in the labeled Cloister. Search at **Sacristy, Museum, Kitchen**. Exits are **Abbess’ Office, Entry Hall and the unnamed southwest space**.

**Placement verification.** Orient A7 against A3 using the three orange Search spaces and three green Exits. The [fixture](../../src/lib/play/abbey.test.ts) reads all 19 spaces in card order, including zeroes. The [catalog](../../supabase/functions/_shared/play/abbeyCatalog.ts) lists occupied spaces by name for Casting and Rules. Each setup places 12 Victims. The player resolves Panic and movement on the board.

| Setup | Killer marker | Final Girl |
| --- | --- | --- |
| Sunday Mass | Southwest Exit | Sanctuary |
| Reflection & Meditation | Museum | Hospitium |
| Supper Time | Chapter Room | Southwest Exit |
| Daily Chores | Cemetery | Chapter Room |
| Tourism Bus | Long church space with pews | Abbess’ Office |

**Special setup.** Place one Malice at the Killer start and one in each of three adjacent spaces. With only two adjacent spaces choose the remaining token’s next-closest space. Put the Donkey in the Cloister and both Benedictions in the Action Tableau. On a card icon, add at the active Killer or the closest space to them without Malice. With multiple active Killers use the one closest to the Final Girl. With no Killer on the board, reveal a random Setup for its K marker only. Keep the original game Setup. Resolve multiple icons one at a time and return removed tokens to the pool.

### Rules for dice and Benediction

| Die face | 1 | 2 | 3 | 4 | 5 | 6 |
| --- | --- | --- | --- | --- | --- | --- |
| Blessed | Blank | One star | Two-card conversion | Two-card conversion | One star | Two stars |
| Cursed | Lose 1 Health | Blank | Two-card conversion | Two-card conversion | Two-card conversion | One star |

For Horror Rolls, count applicable icons after exclusions. A Malice token in your space contributes one Cursed icon. Equal counts cancel. A majority replaces **one** normal die with that type even with multiple excess icons. Apply Improvise to Cursed 5. Only a final Cursed Health-loss face costs 1 Health. Keep final rolls, conversions and rerolls physical. A searchable die table and short contextual labels are safer than guessing equipment, location or the final roll.

**Benediction** costs 1 Time to buy. Three stars remove Malice from your space and all adjacent spaces. Two remove from yours and one adjacent space. One removes from yours or one adjacent space. Failure resolves one normal Malice placement. Show the outcomes in Rules, including the supply exception. Holy Bible can bless this Action and Berith’s Expel Demon. It does not grant either card or override Blasphemy.

### Ten Events

| Event | Ordered effect and lifetime |
| --- | --- |
| Father Damian · white | Sacristy. Follows into the Killer’s space. Can be attacked only with no other Victims there. In your space he grants a Blessed icon for all Horror Rolls and may remove Malice there once per Action phase. If killed in your space, +3 Horror. Discard when he leaves play. |
| The Quebecer · blue | Dormitory. Normal Victims with him will follow only if he also comes. When he follows, one additional Victim may follow you. During Upkeep, if with you, lose 1 Time per Victim in your space. Discard when he leaves. |
| The Abbess · orange | Abbess’ Office. During Upkeep move one space toward the closest normal Victim outside the Dormitory. Normal Victims at her start and end move two spaces toward the Dormitory. Discard when she leaves. |
| Demonic Crocodile | Museum. Enemies cannot target or kill it. You can. Movement, attack and Health are each 1. At the end of the Killer phase target the Final Girl or a Victim, move, attack, then panic all Victims there. Discard on death. |
| Black Mass | During Upkeep resolve one Malice if none was added this turn. |
| Sins of the Past | Roll three dice. Three stars mean immediate loss. This printed three-die check is separate from Horror Roll substitutions. Otherwise place Repentance at the Sanctuary and ignore all Blessed die icons until removed there for 3 Time. Discard on removal. |
| Breaking the Curse | Take a Benediction from the tableau. If both are in hand, lower Horror by one. Discard. |
| Pilgrimage | Place two Victims each in the Hospitium, Refectory and Sanctuary. Discard. |
| Maddening Nursery Rhyme | In the space with the most Victims, kill one and panic the others. Discard. |
| Leap of Faith | Look through unused Items and take one. Discard. |

### Eight Terrors

Each sin first kills the Victim closest **to you** among Victims in Malice spaces. If your space has Malice, take two damage with normal defense available. Resolve the remaining instructions in order, even if no eligible Victim was found. Keep targets distinct. A5 shows two boots and two knives for Witch’s Totem. Wrath targets the Final Girl.

| Terror | Then resolve |
| --- | --- |
| Pride | With more than one Item discard one at random. Draw an Event, raise Horror one, add one Malice. |
| Gluttony | With at least seven Action cards in hand discard two at random. Draw an Event, raise Horror one, add one Malice. |
| Lust | Kill a Victim in your space. Draw an Event, raise Horror one, add one Malice. |
| Greed | Curse Item-taking Actions until the next Killer phase. Target Final Girl or Victim, move, attack, add two Malice. |
| Sloth | Curse movement Actions until the next Killer phase. Target Final Girl or Victim, move, attack, add two Malice. |
| Envy | Curse attack Actions until the next Killer phase. Draw an Event, add two Malice. |
| Wrath | Curse Reactions until the next **Terror draw**. Target Final Girl, move, attack, add two Malice. |
| Witch’s Totem | Skip the sin opening. Place two Victims at Entry Hall, target a Victim, move twice, attack twice, add two Malice. |

### Eighteen Items

Record hands, range, damage, charges, timing and discard conditions. Group identical copies here only. Compare small hand and damage symbols with A6 again during transcription.

| Item | Reference effect |
| --- | --- |
| Holy Chalice | Discard during the Action phase to recover 3 Health, or on revealing your own blank black Final Health token to return with 1. Keep this separate from Ursula’s check. |
| Holy Water ×2 | One hand, three uses each. Bless a Horror Roll or remove Malice in your space. With Aspergillum in the other hand also remove an adjacent Malice when cleansing. |
| Rosary ×2 | Two uses each. Spend 2 Time in the Killer phase to ignore a Horror increase. |
| Crucifix | One hand. Discard to ignore a Horror increase or end an Enemy’s movement when adjacent. |
| Thurible | One hand, range 0–1, one damage. Discard when used at range 1. |
| St. Paul’s Chains | One hand, range 0, one damage. Bless attack Actions. May discard on damaging an Enemy to place the Chain in their space. Ignore that Enemy’s next attack and discard the token. |
| St. Lucy’s Eyes | Bless Item-taking Actions. Draw and keep one extra Item. |
| St. Longinus’ Spear | One hand, range 0, one damage. Bless attack Actions. May move an Enemy damaged with it one space. |
| St. Peter’s Sword | Two hands, range 0, two damage. Bless attack Actions. Cannot modify Reactions. |
| St. Joan’s Armor | Bless Reactions. |
| St Constantine’s Shield | One hand, three uses. Ignore up to two damage. |
| Holy Bible | One hand. Bless Benediction and Expel Demon. |
| Padlock Key | Donkey may move with you. Roll 1–3 for one fewer space, minimum one, or 4–6 for one extra. Once per Action phase with the Donkey and an Enemy, roll 5–6 to deal two damage to that Enemy. |
| Knife | One hand, range 0, one damage. |
| St. Martin’s Cloak | Bless movement Actions. |
| Aspergillum | One hand, range 0, one damage. Spend a Holy Water use from the other hand for one additional damage. |

## Implementation and compatibility

- [Rules](../../src/data/rules/abbeyRules.ts), Casting, Event eligibility, Items, death choices and the opening use the shared location catalog. Birds and the Podarchs exclude the three named Victim Events. Both retain the Crocodile, other Events and Abbey loss conditions. No rescue or death totals follow from portrait status.
- [Play](../../src/components/play/AbbeyControls.tsx) reuses the shared module panel, timeline, illustrated tiles, character controls and record feedback. Effects use IllustratedTile directly because each needs a specific expiry, consumption or roll instruction in place of the standard active caption. Malice uses bounded placement commands to distinguish adding, correcting and failing to place. The reminders do not track movement, dice rolls or elapsed turns.
- [Shared replay](../../supabase/functions/_shared/play/abbey.ts) validates the latest Abbey parent and derived changes. Fresh setup is projected without writing and stored with the first Play observation. Older games keep unknowns. Undo and restore require the matching Abbey history. Death generation uses the observations at the time of death. Only Demonic Crocodile and Maddening Nursery Rhyme appear as location Event death causes, alongside all eight location Terrors.
- A confirmed loss opens a route to the existing review. [Index](../../src/pages/Index.tsx) also accepts an immediate physical loss without starting trackers. Pending Ursula checks stay unresolved. Birds preserves rescue progress with its own location-loss reason. The review can correct the cause before generating an ending or saving only the result. Shared ending and image validators bind this reason to a lost Abbey game.
- [Artwork sources, sizes, crop order and digests](../../src/assets/play/photos/abbey/README.md) cover the identity, three loader frames, banner, five Malice stages, nine portraits and eight effects. Both art preferences use the available location identity. The neutral exterior represents unknown Malice. The soundtrack uses the existing palette. No private identity upload is needed.

## Verification

- [Domain fixtures](../../src/lib/play/abbey.test.ts) check setup positions, quantities, eligible cards, both terminal conditions, sparse review, Damian’s Horror change, replay integrity and historical death context. [Control contracts](../../src/components/play/moduleControls.contract.test.tsx) open the Abbey with every registered killer and check that mounting writes nothing.
- [Browser journeys](../../tests/browser/abbey.spec.ts) cover fresh and unknown boards, corrections, overflow, rejected writes, reload and Undo, portrait outcomes, simultaneous curses, search, generating an ending with Berith and saving a physical result with Birds. These use intercepted services and Chromium desktop and phone layouts. They do not exercise a live account or provider.
- [Malice stages](../verification/abbey/malice.webp) show zero, four, six, ten, fourteen and a required pair at thirteen. [Roster and effects](../verification/abbey/roster.webp) show the populated module at laptop and phone widths. [Portrait outcomes](../verification/abbey/people.webp) show distinct present, saved and killed photographs. Set `ABBEY_SHOTS` to a local directory when running the Abbey browser spec to collect the source captures.
- Run `npm run check`, `npm run check:assets`, `npm run build` and the Abbey, Berith and Collection browser specs. The asset check verifies all 26 Play and loader photographs. The pull request workflow also covers Deno, database checks and the full browser suite.

## Release

The existing event log and game review hold the new observations. No schema, storage policy, bucket or secret changes. Release the compatible shared-function consumers before the frontend. They are `generate-story`, `generate-visual-bible`, `generate-ending`, `generate-scene-image`, `generate-death-scene` and `narrate-story`. Deployment and live generation are outside this pull request.
