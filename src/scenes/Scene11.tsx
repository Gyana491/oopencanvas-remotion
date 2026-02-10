import React from "react";
import {
    AbsoluteFill,
    useCurrentFrame,
    interpolate,
    spring,
    useVideoConfig,
    staticFile,
    Sequence,
    Video,
    random,
} from "remotion";
import { NoiseBackground } from "../components/NoiseBackground";

/**
 * Scene 11 — "One Click → Control" (frames 1980-2191 global, 211 local, ~7s)
 * SRT: "One click. Magic tools are everywhere, but in real life it's about
 *       your process, your iterations, your control."
 *
 * Visual:
 *   0-16:   "ONE CLICK" flash
 *   16-77:  "MAGIC ✨" glitch
 *   77-120: "but in real life..." transition
 *   120-150: FULL SCREEN your_process.mp4 + "YOUR PROCESS"
 *   150-180: FULL SCREEN your iterations.mp4 + "YOUR ITERATIONS"
 *   180-211: FULL SCREEN your_control.mp4 + "YOUR CONTROL"
 */

export const Scene11: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    /* ── Phase detection ── */
    const isOneClick = frame < 16;
    const isMagic = frame >= 16 && frame < 77;
    const isTransition = frame >= 77 && frame < 120;
    const isProcess = frame >= 120 && frame < 150;
    const isIterations = frame >= 150 && frame < 180;
    const isControl = frame >= 180;

    /* glitch offset for magic phase */
    const glitchX = isMagic ? (random(`gx${frame}`) * 24 - 12) : 0;
    const glitchY = isMagic ? (random(`gy${frame}`) * 12 - 6) : 0;

    return (
        <AbsoluteFill style={{ fontFamily: "'Inter', sans-serif" }}>
            <NoiseBackground />

            {/* ── ONE CLICK ── */}
            {isOneClick && (
                <AbsoluteFill
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    <div
                        style={{
                            fontSize: 120,
                            fontWeight: 900,
                            color: "white",
                            transform: `scale(${spring({ frame, fps, config: { stiffness: 300, damping: 10 } })})`,
                            textShadow: "0 0 60px rgba(255,255,255,0.3)",
                        }}
                    >
                        ONE CLICK.
                    </div>
                </AbsoluteFill>
            )}

            {/* ── MAGIC ── */}
            {isMagic && (
                <AbsoluteFill
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: "#0a0a0a",
                    }}
                >
                    <div
                        style={{
                            fontSize: 110,
                            fontWeight: 900,
                            color: "transparent",
                            backgroundImage: "linear-gradient(135deg, #ff00cc, #3333ff, #00ffcc)",
                            WebkitBackgroundClip: "text",
                            transform: `translate(${glitchX}px, ${glitchY}px)`,
                            textShadow: "0 0 30px rgba(255,0,204,0.4)",
                            filter: `hue-rotate(${frame * 8}deg)`,
                        }}
                    >
                        MAGIC ✨
                    </div>
                    <div
                        style={{
                            position: "absolute",
                            bottom: 180,
                            fontSize: 28,
                            color: "rgba(255,255,255,0.4)",
                            opacity: interpolate(frame, [40, 55], [0, 1], {
                                extrapolateRight: "clamp",
                            }),
                        }}
                    >
                        Magic tools are everywhere…
                    </div>
                </AbsoluteFill>
            )}

            {/* ── TRANSITION: "but in real life..." ── */}
            {isTransition && (
                <AbsoluteFill
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                    }}
                >
                    <div
                        style={{
                            fontSize: 64,
                            fontWeight: 600,
                            color: "white",
                            textAlign: "center",
                            lineHeight: 1.4,
                            opacity: interpolate(frame, [77, 90], [0, 1], {
                                extrapolateRight: "clamp",
                            }),
                            transform: `scale(${spring({ frame: frame - 77, fps, config: { damping: 16 } })})`,
                        }}
                    >
                        But in <span style={{ color: "#3b82f6" }}>real life</span>
                        <br />
                        it's about…
                    </div>
                </AbsoluteFill>
            )}

            {/* ── YOUR PROCESS (video full screen) ── */}
            {isProcess && (
                <Sequence from={120} durationInFrames={30}>
                    <AbsoluteFill>
                        <Video
                            src={staticFile("animations/your_process.mp4")}
                            volume={0}
                            style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                            }}
                        />
                        <VideoLabel text="YOUR PROCESS" frame={frame - 120} fps={fps} />
                    </AbsoluteFill>
                </Sequence>
            )}

            {/* ── YOUR ITERATIONS (video full screen) ── */}
            {isIterations && (
                <Sequence from={150} durationInFrames={30}>
                    <AbsoluteFill>
                        <Video
                            src={staticFile("animations/your iterations.mp4")}
                            volume={0}
                            style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                            }}
                        />
                        <VideoLabel text="YOUR ITERATIONS" frame={frame - 150} fps={fps} />
                    </AbsoluteFill>
                </Sequence>
            )}

            {/* ── YOUR CONTROL (video full screen) ── */}
            {isControl && (
                <Sequence from={180} durationInFrames={31}>
                    <AbsoluteFill>
                        <Video
                            src={staticFile("animations/your_control.mp4")}
                            volume={0}
                            style={{
                                width: "100%",
                                height: "100%",
                                objectFit: "cover",
                            }}
                        />
                        <VideoLabel text="YOUR CONTROL" frame={frame - 180} fps={fps} />
                    </AbsoluteFill>
                </Sequence>
            )}
        </AbsoluteFill>
    );
};

const VideoLabel: React.FC<{ text: string; frame: number; fps: number }> = ({
    text,
    frame,
    fps,
}) => (
    <div
        style={{
            position: "absolute",
            bottom: 80,
            left: 0,
            right: 0,
            textAlign: "center",
        }}
    >
        <div
            style={{
                display: "inline-block",
                padding: "16px 48px",
                background: "rgba(0,0,0,0.6)",
                backdropFilter: "blur(16px)",
                borderRadius: 16,
                border: "1px solid rgba(255,255,255,0.15)",
            }}
        >
            <span
                style={{
                    fontSize: 48,
                    fontWeight: 800,
                    color: "white",
                    letterSpacing: 4,
                    transform: `scale(${spring({ frame, fps, config: { stiffness: 200, damping: 12 } })})`,
                    display: "inline-block",
                    textShadow: "0 0 30px rgba(59,130,246,0.5)",
                }}
            >
                {text}
            </span>
        </div>
    </div>
);
