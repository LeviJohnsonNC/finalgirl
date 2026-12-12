# Living soundtrack

In Play, tap **Soundtrack** on the session photo. The cassette shows the location's track and the current cue. Drag the volume control or tap the cassette again to stop. Playback starts at 55% in a fresh Play view. Volume stays local to that view. Opening or resuming a game is silent.

## What to listen for

- At Camp Happy Trails, listen for the bells over water and insects. The USS Konrad carries a pair of drifting engine tones and intermittent pressure releases.
- Destiny brings a clock. Hans brings heavy steps. Try both at both locations. The remaining named films use their own combinations of phrases, tempo, and shared synthesized sounds. Unknown selections get a neutral arrangement.
- Higher Horror brings in the repeating bass figure. Health at two adds a heartbeat. At one or zero it takes over the beat. A Dark Power or Finale reveal adds a darker harmony. Missing trackers contribute no pressure.
- A newly accepted save briefly clears space for a warmer chord and a four-note answer. Multiple saves replace the cue. A decrease or Undo that removes the save fades it away. Adjusting totals and reloading history never initiate a rescue.
- Narration lowers the score while loading or playing. Pausing, stopping, or releasing the narrator brings the score back. Full-screen Rules and background tabs suspend playback. Leaving Play closes the audio context.

## Implementation and checks

The music is composed and rendered locally in Web Audio. There are no soundtrack requests, samples, credentials, or saved audio settings. `src/lib/soundtrack/score.ts` pairs independent location and killer parts. `voices.ts` supplies the instruments. `engine.ts` schedules short phrases against the audio clock and crossfades layers. Play sends the same effective observations used by the controls, plus the latest accepted local save ID. The player never writes to the log.

Run `npm test -- src/lib/soundtrack` and `npm run test:browser -- soundtrack.spec` after a build. Browser tests sample real Chromium audio output, use fixture narration, and cover desktop and phone layouts. For a physical device check, listen to the four combinations above, switch apps and return, then play and pause an introduction. Check that the sound remains clear at a comfortable volume and that leaving Play stops playback.
