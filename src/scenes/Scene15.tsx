import React from "react";
import {
    AbsoluteFill,
    useCurrentFrame,
    interpolate,
    staticFile,
    Sequence,
    Video,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/DMSans";
import { NoiseBackground } from "../components/NoiseBackground";

const { fontFamily: dmSans } = loadFont();

/**
 * Scene 15 — "Iterate, Share & Systems" (frames 2784-3048 global, 264 local, ~8.8s)
 * SRT: "You can iterate on, reuse, evolve, and share.
 *       You're not just creating outputs anymore, you're building systems for creativity."
 *
 * Visual: Phase 1 (0-125) — node_flow.mp4 continuing from where Scene 12
 *         would have ended (startFrom=161). Same size as dashboard (1500×740).
 *         Phase 2 (125-264) — Crossfade to Build Systems .mp4.
 */

/*
 * node_flow.mp4 continuation starts at 0:14 (14 seconds).
 * At 30fps: 14 × 30 = 420 frames.
 */
const NODE_FLOW_START_FROM = 30;

export const Scene15: React.FC = () => {
    const frame = useCurrentFrame();

    /* Phase transitions */
    const phase1FadeIn = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" });
    const phase1FadeOut = interpolate(frame, [118, 135], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const phase2FadeIn = interpolate(frame, [125, 142], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

    /* Text below video */
    const textOp = interpolate(frame, [155, 175], [0, 1], { extrapolateRight: "clamp" });
    const textY = interpolate(frame, [155, 175], [12, 0], { extrapolateRight: "clamp" });

    return (
        <AbsoluteFill style={{ fontFamily: dmSans }}>
            <NoiseBackground />

            {/* ═══ PHASE 1: node_flow.mp4 (continuing from Scene 12) ═══ */}
            <AbsoluteFill style={{ opacity: phase1FadeIn * phase1FadeOut }}>
                <Sequence from={0} durationInFrames={140}>
                    <AbsoluteFill style={{
                        display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                        <div style={{
                            width: 1500, height: 740,
                            borderRadius: 18, overflow: "hidden",
                            boxShadow: "0 40px 120px rgba(0,0,0,0.6)",
                            border: "1px solid rgba(255,255,255,0.08)",
                        }}>
                            <Video
                                src={staticFile("animations/node_flow.mp4")}
                                startFrom={NODE_FLOW_START_FROM}
                                volume={0}
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                }}
                            />
                        </div>
                    </AbsoluteFill>
                </Sequence>
            </AbsoluteFill>

            {/* ═══ PHASE 2: Build Systems video ═══ */}
            {frame >= 120 && (
                <AbsoluteFill style={{ opacity: phase2FadeIn }}>
                    <Sequence from={125} durationInFrames={139}>
                        <AbsoluteFill style={{
                            display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                            <div style={{
                                width: 1500, height: 740,
                                borderRadius: 18, overflow: "hidden",
                                boxShadow: "0 40px 120px rgba(0,0,0,0.6)",
                                border: "1px solid rgba(255,255,255,0.08)",
                            }}>
                                <Video
                                    src={staticFile("Build Systems .mp4")}
                                    volume={0}
                                    style={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                    }}
                                />
                            </div>
                        </AbsoluteFill>
                    </Sequence>
                </AbsoluteFill>
            )}

            {/* ═══ TEXT OVERLAY — below the video ═══ */}
            <div style={{
                position: "absolute",
                bottom: 28,
                left: 0, right: 0,
                display: "flex", flexDirection: "column", alignItems: "center",
                pointerEvents: "none",
                opacity: textOp,
                transform: `translateY(${textY}px)`,
            }}>
                <div style={{
                    fontSize: 32,
                    fontWeight: 500,
                    color: "rgba(255,255,255,0.85)",
                    letterSpacing: -0.3,
                    fontFamily: dmSans,
                }}>
                    Building Systems for <span style={{ color: "#818cf8", fontWeight: 600 }}>Creativity</span>
                </div>
            </div>
        </AbsoluteFill>
    );
};
