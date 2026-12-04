# Room of Possible Futures: Devpost submission copy

Paste-ready text for the Devpost form. Every claim below was observed in Lens Studio Preview on 2026-12-03. Hardware behaviour is not yet verified, so the copy avoids claims about it.

## Project name

Room of Possible Futures

## Tagline (short description)

Three soft lights in your room: choose Calm, Connection, or Curiosity, and step into a small possible future.

## Inspiration

Most mindfulness tools on a screen ask you to look *down* and *in*. Spectacles let you look *up* and *out*. We wanted a moment that takes thirty seconds, asks nothing of you, and leaves the room feeling a little different: not a score, a streak, or a prediction, just a possibility.

## What it does

When the Lens opens, three soft lights float in the room above a calm reflection card: pale blue, warm rose and amber. Each one is a possible future.

- **Calm.** The blue light comes forward and slowly swells and settles, with a faint ring widening into the room. The card suggests letting your shoulders soften and taking one breath at your own pace. Nothing is timed or counted.
- **Connection.** A warm light comes forward. The card invites you to think of someone who makes life feel a little warmer. If you like, pinch *Release a little light*: it drifts up and away into the room with a few sparks, and a new one gently appears. Nothing is sent anywhere; it's a gesture, not a message.
- **Curiosity.** The amber light opens into motes that wander through the space around you, and one at a time quietly brightens. The card invites you to notice one small thing in your real surroundings.

*Back / start over* returns the lights to their places. The framing line is "A possibility, never a prediction."

## Who it's for

Anyone wearing Spectacles who has half a minute between things and wants a softer reset than another screen: before a meeting, after a long day, or while waiting for the kettle. It asks for no account, no data and no commitment, so it suits people who are wary of wellness apps that track, score or nudge them.

## How we built it

- **Lens Studio 5.25, Specs target, TypeScript.** The whole experience is built at runtime from code. Apart from the UIKit and InteractionKit packages, it uses no textures, meshes or audio assets.
- **UIKit** provides the reflection card: flex layout, capsule buttons, and a translucent rounded card 110 cm from the viewer.
- **The lights are UIKit rounded rectangles made circular, with radial-gradient fills,** so on the additive Specs display they read as glowing light rather than flat UI.
- **Every light eases toward a target position, size and opacity,** with procedural motion layered on top (float, swell, wander). Any state can interrupt any other without snapping.
- **InteractionKit** handles pinch, hover and poke.
- **LEAF** runs 7 automated scenarios in Preview: welcome, each choice, release-the-light, return to welcome, and fresh-start/no-persistence. All 7 pass.

## Challenges we ran into

- **A hidden layout trap.** The flex layout skips disabled children, so the Back button first appeared on top of the reflection text. We now rescan and lay out the column in the same frame on every state change.
- **Accidental double-selection.** After pinching Back, a choice button appears exactly where your hand is, and a lingering hand could select it by accident. We traced the stray presses with event logs and added a short 0.8 s "settle" window after each state change.
- **Making UI read as light.** The first lights were flat, opaque discs. The fix was a normal blend mode plus tuning where the radial gradient fades out.

## Accomplishments we're proud of

- A complete, calm flow with three distinct spatial moments, each tied to its words.
- Private by design. The Lens has no login, network, storage, analytics, microphone, camera processing or location, and choices are never saved. A source scan confirms none of those APIs are used.
- All 7 automated LEAF scenarios pass in Preview.

## What we learned

On an additive display, light is the medium: dark means transparent, so soft glows and generous spacing matter more than panels. Small timing details, like a 0.8 s settle window, decide whether an interaction feels trustworthy.

## What's next

- Tune comfort and legibility on Spectacles hardware: distance, light brightness, text size, and the settle window.
- Optionally anchor the experience in world space, so you can walk around the lights.
- Gentle spatial audio for each future.

## Built with

Lens Studio, Spectacles (Specs), TypeScript, Spectacles UIKit, Spectacles Interaction Kit, LEAF

## Privacy

There is no login and no personal-data request, and choices are not saved. The experience is optional and can be left or restarted at any time. It makes no health or outcome claims.

## Media

- `devpost/screenshots/01-welcome-three-lights.png`: welcome, three lights above the card
- `devpost/screenshots/02-calm-breathing-light.png`: Calm, light and widening ring
- `devpost/screenshots/03-connection-warm-light.png`: Connection, warm light, Release and Back
- `devpost/screenshots/04-curiosity-motes.png`: Curiosity, wandering motes

These are Lens Studio Preview captures, not device captures.
