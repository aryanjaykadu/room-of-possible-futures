# Voiceover script for the demo video

The videos in this folder are silent; record your voice to match the cues below.

| File | What it is |
|---|---|
| `room-of-possible-futures-demo-subtitled.mp4` | 1920×1080, 30 fps, 74 s. Captions burned in. Use this if you upload as-is. |
| `room-of-possible-futures-demo-clean.mp4` | Same cut with title labels only (no captions). Use it if you'd rather rely on YouTube captions from the `.srt`. |
| `room-of-possible-futures-demo.srt` | The same 14 lines as a subtitle file (upload to YouTube as captions). |

The footage is a real-time recording of the Lens running in the Lens Studio Preview panel (the video says so in its corner label).

## Lines, timed to the video

Speak each line inside its window. The on-screen action is what is happening at that moment.

| # | Start | End | On screen | Say |
|---|---|---|---|---|
| 1 | 0:00.5 | 0:04.0 | Welcome card, three lights | "Room of Possible Futures." |
| 2 | 0:04.2 | 0:08.2 | Lights bobbing | "Three small lights. Three possible futures." |
| 3 | 0:08.4 | 0:12.6 | Welcome card | "Calm, Connection, or Curiosity. A possibility, never a prediction." |
| 4 | 0:13.2 | 0:18.5 | Calm chosen (≈12.8) | "Calm brings its light forward." |
| 5 | 0:18.7 | 0:26.6 | Light swells, ring grows | "It swells and settles at its own pace. No timer, no score." |
| 6 | 0:27.0 | 0:31.2 | Back to welcome (≈26.9) | "You can always come back." |
| 7 | 0:31.8 | 0:38.2 | Connection chosen (≈31.5) | "Connection: think of someone who makes life feel a little warmer." |
| 8 | 0:38.6 | 0:42.6 | Release pressed (≈38.5), light rises | "Release a little light into the room." |
| 9 | 0:42.8 | 0:46.3 | Sparks fade | "Nothing is sent. It's just a gesture." |
| 10 | 0:46.7 | 0:50.9 | Back to welcome (≈46.5) | "Every choice is optional." |
| 11 | 0:51.3 | 0:58.5 | Curiosity chosen (≈51.1), motes appear | "Curiosity opens into lights that wander around you," |
| 12 | 0:58.7 | 1:05.9 | Motes brighten in turn | "an invitation to notice one small thing that's really here." |
| 13 | 1:06.3 | 1:10.0 | Back to welcome (≈66.1) | "Private by design. Nothing is scored or saved." |
| 14 | 1:10.2 | 1:14.0 | Welcome, fade out | "One small choice can make room for a next step." |

Pace: calm and unhurried, about 2–3 words per second. If a line runs long, drop the ending rather than rushing it.

## Recording tips

- Record in a quiet, soft-furnished room, 15–20 cm from the mic. A phone voice memo is fine.
- Easiest route: play the subtitled video muted on one screen and read each caption as it appears, in a single take.
- Save as WAV or M4A, e.g. `voiceover.m4a`, in this folder.

## Adding the voice to the video

Option A, any editor (CapCut, Clipchamp, DaVinci Resolve, iMovie): drop the video on the timeline, drop your audio under it, nudge it to line up, then export at 1080p.

Option B, ffmpeg (already installed). From this folder in PowerShell:

```powershell
ffmpeg -i room-of-possible-futures-demo-subtitled.mp4 -i voiceover.m4a -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest room-of-possible-futures-demo-final.mp4
```

If your voice starts late or early, shift it with `-itsoffset` placed before the audio input (positive delays the voice). For example, half a second later:

```powershell
ffmpeg -i room-of-possible-futures-demo-subtitled.mp4 -itsoffset 0.5 -i voiceover.m4a -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest room-of-possible-futures-demo-final.mp4
```

Then upload `room-of-possible-futures-demo-final.mp4` publicly (e.g. YouTube, Unlisted is not enough if the rules require public), add the `.srt` as captions if you used the clean cut, and paste the link into Devpost.
