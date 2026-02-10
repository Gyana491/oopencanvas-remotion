import React from "react";
import { AbsoluteFill, Sequence, Audio, staticFile, interpolate } from "remotion";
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
 * Background music volume envelope — synced to the narrative arc.
 *
 * Pro mixing approach:
 *   Voice-to-music ratio target: ~10:1 during narration (voice dominates).
 *   Music sits at 0.04–0.06 under speech, lifts to 0.12–0.18 in gaps.
 *   Scene transitions get micro-swells for breathing room.
 *   Only the finale and the bridge (no voice) go above 0.15.
 */
const bgMusicVolume = (frame: number): number => {
  // ── Fade in (0–30) ──
  if (frame < 30) {
    return interpolate(frame, [0, 30], [0, 0.05], { extrapolateRight: "clamp" });
  }

  // ── Part 1: Problem Scenes (30–1098) ── narration-heavy, stay very low
  // Micro-swells at scene transitions (voice pauses briefly at cuts)
  if (frame < 1098) {
    const transitions = [206, 353, 539, 821];
    for (const t of transitions) {
      if (frame >= t - 6 && frame <= t + 12) {
        return interpolate(frame, [t - 6, t, t + 12], [0.05, 0.10, 0.05], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
      }
    }
    return 0.05;
  }

  // ── Scene 6: The Limitation (1098–1303) ── slow tension build
  if (frame < 1303) {
    return interpolate(frame, [1098, 1303], [0.05, 0.07], {
      extrapolateRight: "clamp",
    });
  }

  // ── Scene 7: OpenCanvas Reveal ★ (1303–1518) ── hopeful swell then settle
  if (frame < 1518) {
    return interpolate(
      frame,
      [1303, 1330, 1420, 1518],
      [0.07, 0.15, 0.10, 0.06],
      { extrapolateRight: "clamp" },
    );
  }

  // ── Scenes 8–9: Solution explanation (1518–1936) ── confident but subdued
  if (frame < 1936) {
    return 0.06;
  }

  // ── Scene 10: Roll Intro + premium logo reveal (1936–2010) ★ breathing room before Part 2
  if (frame < 2010) {
    return interpolate(
      frame,
      [1936, 1960, 1990, 2010],
      [0.06, 0.18, 0.16, 0.12],
      { extrapolateRight: "clamp" },
    );
  }

  // ── Scene 11: generate_buttons.mp4 plays raw (2010–2087) ──
  //    No voice overlay during video — music can breathe more
  if (frame < 2087) {
    return interpolate(frame, [2010, 2040, 2087], [0.12, 0.12, 0.06], {
      extrapolateRight: "clamp",
    });
  }

  // ── Scene 11 remainder + transition (2087–2221) ── voice returns
  if (frame < 2221) {
    return 0.05;
  }

  // ── Part 2: Brand showcase scenes (2221–3048) ──
  //    Subtle pulse at each scene transition
  if (frame < 3048) {
    const beats = [2221, 2382, 2578, 2784];
    for (const t of beats) {
      if (frame >= t - 6 && frame <= t + 14) {
        return interpolate(frame, [t - 6, t, t + 14], [0.05, 0.10, 0.05], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
      }
    }
    return 0.05;
  }

  // ── Scene 16: Finale ★★ (3048–3180) ── climax → resolve → silence
  return interpolate(
    frame,
    [3048, 3085, 3130, 3160, 3180],
    [0.05, 0.18, 0.18, 0.08, 0],
    { extrapolateRight: "clamp" },
  );
};

/**
 * Voice track volume envelopes — pro mixing.
 *
 * Approach: Boost voice to 1.3–1.5x during narration for crisp presence.
 * Gentle fade-ins at the start and crossfade transitions between tracks.
 * Key phrases / emotional beats get a slight push for emphasis.
 *
 * Audio 1 SRT key moments (frames at 30fps):
 *   0    "Today, many new tools..."
 *   206  "You write something..."
 *   539  "If you want to create something in multiple steps..."
 *   1098 "This makes the process hard to control..."
 *   1303 "Open Canvas approaches this differently" ★
 *   1518 "You work on a canvas. Each step is a block."
 *   1936 "Okay, let's roll the intro."
 *
 * Audio 2 SRT key moments (frames relative to 1980):
 *   0    "One click."
 *   212  "Open Canvas is a visual platform..." ★
 *   372  "That messy, beautiful process..."
 *   568  "Your visual workflows live inside a space..."
 *   774  "You can literally see your thinking..."
 *   1038 "This is structured creativity." ★★
 *   1092 "This is Open Canvas."
 */
const voice1Volume = (frame: number): number => {
  // Gentle entry
  if (frame < 10) {
    return interpolate(frame, [0, 10], [0, 1.3], { extrapolateRight: "clamp" });
  }

  // ── Narration baseline: 1.3x (clear, present) ──

  // Scene 6 "hard to control" — slight emphasis on the pain
  if (frame >= 1098 && frame < 1220) {
    return 1.4;
  }

  // Scene 7 "Open Canvas approaches this differently" ★ KEY REVEAL
  if (frame >= 1303 && frame < 1360) {
    return 1.5;
  }

  // "design the process visually" emphasis
  if (frame >= 1470 && frame < 1520) {
    return 1.45;
  }

  // "clearly see what goes in" — solution clarity
  if (frame >= 1705 && frame < 1780) {
    return 1.4;
  }

  // "let's roll the intro" — trailing off
  if (frame >= 1936) {
    return interpolate(frame, [1936, 1970, 1980], [1.3, 0.8, 0], {
      extrapolateRight: "clamp",
    });
  }

  return 1.3;
};

const voice2Volume = (frame: number): number => {
  // frame here is global, Audio 2 starts at frame 2010 (after 1s breathing room)
  // Remotion's volume callback gets the frame of the Audio component
  // which starts from 0 within its Sequence. So this function
  // receives the local frame of Audio 2.

  // Gentle entry
  if (frame < 8) {
    return interpolate(frame, [0, 8], [0, 1.3], { extrapolateRight: "clamp" });
  }

  // "Open Canvas is a visual platform" ★ (SRT 00:07.04 = frame ~212)
  if (frame >= 212 && frame < 280) {
    return 1.5;
  }

  // "where real ideas take shape" (SRT ~00:14.16 = frame ~478)
  if (frame >= 460 && frame < 510) {
    return 1.4;
  }

  // "a space you control" (SRT 00:18.92–22.16 = frame ~568–665)
  if (frame >= 568 && frame < 665) {
    return 1.4;
  }

  // "You can literally see your thinking" (SRT ~00:23.4 = frame ~702)
  if (frame >= 700 && frame < 775) {
    return 1.45;
  }

  // "building systems for creativity" (SRT ~00:33.2 = frame ~996)
  if (frame >= 990 && frame < 1040) {
    return 1.45;
  }

  // "This is structured creativity" ★★ (SRT 00:34.6 = frame ~1038)
  if (frame >= 1038 && frame < 1080) {
    return 1.5;
  }

  // "This is Open Canvas" — finale line, clear & proud
  if (frame >= 1092 && frame < 1150) {
    return 1.5;
  }

  // Fade out at the very end
  if (frame >= 1150) {
    return interpolate(frame, [1150, 1170], [1.3, 0], {
      extrapolateRight: "clamp",
    });
  }

  return 1.3;
};

/**
 * Total: 3180 frames = 106 seconds at 30fps
 *
 * Audio 1: 0-66s   (frames 0-1980)
 * BREATHING: 66-67s (frames 1980-2010, logo showcase with 1 second pause)
 * Audio 2: 67-105s (frames 2010-3160, buffer to 3180)
 *
 * Audio 1 plays first, 1 second breathing room, Audio 2 starts at frame 2010.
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
 *   Scene 10:  1936-2010 "Roll Intro" (premium logo reveal + 1s breathing room)
 *
 * PART 2 — Brand Intro (synced to audio-2.srt, animation videos full-screen)
 *   Scene 11:  2010-2221 "One Click → Control" (magic glitch + 3 videos)
 *   Scene 12:  2221-2382 "Visual Platform" (node_flow.mp4 full-screen)
 *   Scene 13:  2382-2578 "Beautiful Process" (tryon images + coexist)
 *   Scene 14:  2578-2784 "Your Space" (generate_buttons.mp4 + zoom-out)
 *   Scene 15:  2784-3048 "Iterate, Share & Systems" (gallery + system diagram)
 *   Scene 16:  3048-3180 "This is OpenCanvas" (finale + logo + waitlist)
 */

export const LaunchVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#000" }}>

      {/* ═══════════════ AUDIO TRACKS ═══════════════ */}

      {/* Audio 1 — plays from the start, boosted & shaped */}
      <Audio src={staticFile("audio-1-enhanced.mp3")} startFrom={1} volume={voice1Volume} />

      {/* Audio 2 — starts after 1s breathing room at frame 2010, boosted & shaped */}
      <Sequence from={2010}>
        <Audio src={staticFile("audio-2-enhanced.mp3")} volume={voice2Volume} />
      </Sequence>

      {/* Background music — plays entire video, volume-automated for storytelling */}
      <Audio
        src={staticFile("background music.mp3")}
        volume={bgMusicVolume}
        endAt={3180}
      />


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

      {/* Scene 10: Roll Intro / premium logo reveal (64.5-67.0s) */}
      <Sequence from={1936} durationInFrames={74}>
        <Scene10 />
      </Sequence>


      {/* ═══════════════ PART 2 — BRAND INTRO ═══════════════ */}

      {/* Scene 11: One Click → Control (0-7.0s audio2) */}
      <Sequence from={2010} durationInFrames={211}>
        <Scene11 />
      </Sequence>

      {/* Scene 12: Visual Platform (7.0-12.4s audio2) */}
      <Sequence from={2221} durationInFrames={161}>
        <Scene12 />
      </Sequence>

      {/* Scene 13: Beautiful Process (12.4-18.9s audio2) */}
      <Sequence from={2382} durationInFrames={196}>
        <Scene13 />
      </Sequence>

      {/* Scene 14: Your Space (18.9-25.8s audio2) */}
      <Sequence from={2578} durationInFrames={206}>
        <Scene14 />
      </Sequence>

      {/* Scene 15: Iterate, Share & Systems (25.8-34.6s audio2) */}
      <Sequence from={2784} durationInFrames={264}>
        <Scene15 />
      </Sequence>

      {/* Scene 16: This is OpenCanvas — Finale (34.6-38.3s+ audio2) */}
      <Sequence from={3048} durationInFrames={132}>
        <Scene16 />
      </Sequence>

    </AbsoluteFill>
  );
};
