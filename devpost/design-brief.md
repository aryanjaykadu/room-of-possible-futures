# Design brief: Room of Possible Futures

## Experience

A person meets a compact, world-space reflection panel slightly below eye level. They choose Calm, Connection, or Curiosity. Each choice displays its own short reflection and optional next step. "A possibility, never a prediction." The welcome state offers the three choices and a privacy note; each reflection offers a return action.

## Spatial signature: "Three lights"

Three soft lights (pale blue, warm rose, amber) float in the room above and beyond the card. They sit 150 cm away and 17 cm above eye line, while the card is at 110 cm, so the lights read as part of the room rather than the UI. Each one is a possible future. Choosing a direction draws its light forward, and the other two step aside and fade.

- **Calm:** the light swells over about 4 s and settles over about 6 s, a 10 s cycle, and a thin ring widens and fades with each cycle. Nothing is timed for the viewer, nothing is counted, and the copy still says "at your own pace".
- **Connection:** the warm light rests with a slight pulse. *Release a little light* (optional) sends it drifting up and away with six sparks, and after 2.6 s a new light gently appears. Nothing is sent anywhere.
- **Curiosity:** the light opens into nine motes that wander through a shallow 3D volume. Every 3.2 s a different one brightens, as if noticed.

**Implementation:**

- Each light is two camera-facing UIKit rounded rectangles made circular (a core and a soft halo), with a radial gradient on a normal blend mode. That reads as light on the additive display and needs no assets.
- Each light eases toward a target position, size and opacity, with procedural float, swell and wander layered on top, so states interrupt each other without snapping.

## Spatial and interaction design

- Specs target. A world-space UIKit panel (34 x 31 cm) is placed relative to the camera, 110 cm ahead and 8 cm below eye line.
- A deep, slightly translucent card with a thin accent border sits behind light text, for contrast against changing surroundings.
- Three large pinchable capsule choices (5 cm tall). On a reflection they are replaced by an action row: Back always, plus *Release a little light* on Connection.
- All content stays in the central view. The return action remains available on each reflection.
- No voice input or environmental sensing is needed for this flow.

## Visual hierarchy and polish

- **Type scale:** a small accent eyebrow ("ROOM OF POSSIBLE FUTURES") with a short divider, then the welcome or reflection text as the largest element, then the buttons, then a muted privacy note.
- **Colour:** near-white primary text (0.97), a softer muted note (0.82–0.89) and a deep card (0.08, 0.11, 0.15 at 94%). The accent changes with the state: teal on welcome, soft blue for Calm, warm rose for Connection, amber for Curiosity. It colours the eyebrow, divider and card border only, never the body text, so legibility stays constant.
- **Motion:** every animation uses ease-out cubic and stays short and subtle.
  - The panel enters over 0.6 s, settling from 96% scale and 0.8 cm lower.
  - On each state change the text fades in and settles from 97% scale over 0.38 s.
  - The accent colour crossfades over 0.45 s.
  - Nothing loops or pulses.
- **Button feedback:** the UIKit System 3.0 theme supplies its own hover and press styling. On top of that, buttons scale to 104.5% on hover and to 97% while pressed, over 0.14 s, and reset immediately on release.
- **Input settle:** a press counts only if it starts at least 0.8 s after a state change. This prevents a hand that just pinched Back from selecting the choice button that appears in the same place.

## Privacy and scope

The experience is optional and choice-led. It does not request identifying details or save a choice. No network, login, analytics, microphone, camera processing, score, streak, or history is part of the Lens flow. Copy presents possibilities without promising a real-world outcome.

## Observed status

Verified in Lens Studio Preview on 2026-12-03:

- welcome with the three lights;
- each choice and its light moment, including Release;
- return to welcome;
- the privacy note on every state;
- a six-action sequence;
- restart.

All 7 LEAF scenarios pass in Preview. Comfort, legibility and light brightness on the additive display, and how the hover feedback and input settle feel on Spectacles hardware, remain unverified.
