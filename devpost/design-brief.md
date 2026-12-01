# Design brief: Room of Possible Futures

## Experience

A person meets a compact, world-space reflection panel slightly below eye level. They choose Calm, Connection, or Curiosity. Each choice displays its own short reflection and optional next step. “A possibility, never a prediction.” The welcome state offers the three choices and a privacy note; each reflection offers a return action.

## Spatial and interaction design

- Specs target; world-space UIKit panel placed relative to the camera at 110 cm.
- Soft muted card behind light text for contrast against changing surroundings.
- Three large pinchable choices, followed by a return button.
- Keep all content in the central view. The return action remains available on each reflection.
- No voice input or environmental sensing is needed for this flow.

## Privacy and scope

The experience is optional and choice-led. It does not request identifying details or save a choice. No network, login, analytics, microphone, camera processing, score, streak, or history is part of the Lens flow. Copy presents possibilities without promising a real-world outcome.

## Observed status

The implemented panel is verified in Lens Studio Preview for welcome, each choice, return, privacy-note visibility, and a six-action rapid sequence. The Preview restart returned to welcome, and a source scan found no storage APIs. The LEAF scenario files and runtime registrations exist, but the panel runner lists no scenarios and rejected the registered ID before executing it. Automated LEAF checks are not run. Comfort and behavior on Spectacles hardware remain unverified.
