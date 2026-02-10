import React from "react";
import { AbsoluteFill, Sequence, Audio, staticFile } from "remotion";
import { Scene1 } from "./scenes/Scene1";
import { Scene2 } from "./scenes/Scene2";
import { Scene3 } from "./scenes/Scene3";
import { Scene4 } from "./scenes/Scene4";
import { Scene5 } from "./scenes/Scene5";
import { Scene6 } from "./scenes/Scene6";
import { Scene7 } from "./scenes/Scene7";
import { Scene8 } from "./scenes/Scene8";
import { Scene9 } from "./scenes/Scene9";
import { Scene10 } from "./scenes/Scene10";
import { Scene11 } from "./scenes/Scene11";
import { Scene12 } from "./scenes/Scene12";
import { Scene13 } from "./scenes/Scene13";
import { Scene14 } from "./scenes/Scene14";
import { Scene15 } from "./scenes/Scene15";
import { Scene16 } from "./scenes/Scene16";

/**
 * Total: 3150 frames = 105 seconds at 30fps
 *
 * Audio 1: 0-66s   (frames 0-1980)
 * Audio 2: 66-104s (frames 1980-3130, buffer to 3150)
 *
 * Audio 1 plays first, Audio 2 starts immediately after at frame 1980.
 *
 * PART 1 — Problem Statement → Solution (synced to audio-1.txt SRT)
 *   Scene  1:  0-206     "Today's AI Tools" (TEXT / IMAGES / VIDEOS + chat box)
 *   Scene  2:  206-353   "The Chat Loop" (write → respond → change → respond)
 *   Scene  3:  353-539   "Simple → Complex" (simple ✓ → complex ✗)
 *   Scene  4:  539-821   "Context Lost" (scrolling chat fog + warning)
 *   Scene  5:  821-1098  "No Consistency" (same prompt ≠ same output, puzzle)
 *   Scene  6:  1098-1303 "The Limitation" (hard to control/repeat/scale)
 *   Scene  7:  1303-1518 "OpenCanvas Reveal" (logo + design visually)
 *   Scene  8:  1518-1705 "The Visual Canvas" (blocks + edges + data flow)
 *   Scene  9:  1705-1936 "Clear Pipeline" (Input→Generate→Process→Output)
 *   Scene 10:  1936-1980 "Roll Intro" (bridge fade to black)
 *
 * PART 2 — Brand Intro (synced to audio-2.srt, animation videos full-screen)
 *   Scene 11:  1980-2191 "One Click → Control" (magic glitch + 3 videos)
 *   Scene 12:  2191-2352 "Visual Platform" (node_flow.mp4 full-screen)
 *   Scene 13:  2352-2548 "Beautiful Process" (tryon images + coexist)
 *   Scene 14:  2548-2754 "Your Space" (generate_buttons.mp4 + zoom-out)
 *   Scene 15:  2754-3018 "Iterate, Share & Systems" (gallery + system diagram)
 *   Scene 16:  3018-3150 "This is OpenCanvas" (finale + logo + waitlist)
 */

export const LaunchVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>

      {/* ═══════════════ AUDIO TRACKS ═══════════════ */}

      {/* Audio 1 — plays from the start */}
      <Audio src={staticFile("audio-1-enhanced.mp3")} startFrom={1} />

      {/* Audio 2 — starts right after Audio 1 at frame 1980 */}
      <Sequence from={1980}>
        <Audio src={staticFile("audio-2-enhanced.mp3")} />
      </Sequence>


      {/* ═══════════════ PART 1 — PROBLEM + SOLUTION ═══════════════ */}

      {/* Scene 1: Today's AI Tools (0-6.9s) */}
      <Sequence from={0} durationInFrames={206}>
        <Scene1 />
      </Sequence>

      {/* Scene 2: The Chat Loop (6.9-11.8s) */}
      <Sequence from={206} durationInFrames={147}>
        <Scene2 />
      </Sequence>

      {/* Scene 3: Simple → Complex (11.8-18.0s) */}
      <Sequence from={353} durationInFrames={186}>
        <Scene3 />
      </Sequence>

      {/* Scene 4: Context Lost (18.0-27.4s) */}
      <Sequence from={539} durationInFrames={282}>
        <Scene4 />
      </Sequence>

      {/* Scene 5: No Consistency (27.4-36.6s) */}
      <Sequence from={821} durationInFrames={277}>
        <Scene5 />
      </Sequence>

      {/* Scene 6: The Limitation (36.6-43.4s) */}
      <Sequence from={1098} durationInFrames={205}>
        <Scene6 />
      </Sequence>

      {/* Scene 7: OpenCanvas Reveal (43.4-50.6s) */}
      <Sequence from={1303} durationInFrames={215}>
        <Scene7 />
      </Sequence>

      {/* Scene 8: The Visual Canvas (50.6-56.8s) */}
      <Sequence from={1518} durationInFrames={187}>
        <Scene8 />
      </Sequence>

      {/* Scene 9: Clear Pipeline (56.8-64.5s) */}
      <Sequence from={1705} durationInFrames={231}>
        <Scene9 />
      </Sequence>

      {/* Scene 10: Roll Intro / bridge (64.5-66.0s) */}
      <Sequence from={1936} durationInFrames={44}>
        <Scene10 />
      </Sequence>


      {/* ═══════════════ PART 2 — BRAND INTRO ═══════════════ */}

      {/* Scene 11: One Click → Control (0-7.0s audio2) */}
      <Sequence from={1980} durationInFrames={211}>
        <Scene11 />
      </Sequence>

      {/* Scene 12: Visual Platform (7.0-12.4s audio2) */}
      <Sequence from={2191} durationInFrames={161}>
        <Scene12 />
      </Sequence>

      {/* Scene 13: Beautiful Process (12.4-18.9s audio2) */}
      <Sequence from={2352} durationInFrames={196}>
        <Scene13 />
      </Sequence>

      {/* Scene 14: Your Space (18.9-25.8s audio2) */}
      <Sequence from={2548} durationInFrames={206}>
        <Scene14 />
      </Sequence>

      {/* Scene 15: Iterate, Share & Systems (25.8-34.6s audio2) */}
      <Sequence from={2754} durationInFrames={264}>
        <Scene15 />
      </Sequence>

      {/* Scene 16: This is OpenCanvas — Finale (34.6-38.3s+ audio2) */}
      <Sequence from={3018} durationInFrames={132}>
        <Scene16 />
      </Sequence>

    </AbsoluteFill>
  );
};
