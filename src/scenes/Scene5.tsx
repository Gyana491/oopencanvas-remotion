import React from "react";
import {
    AbsoluteFill,
    useCurrentFrame,
    interpolate,
    spring,
    useVideoConfig,
    staticFile,
    Img,
} from "remotion";
import { NoiseBackground } from "../components/NoiseBackground";

/**
 * Scene 5 — "No Consistency" (frames 821-1098 global, 277 local, ~9.2s)
 * SRT: "Small changes often require starting over.
 *       Running the same task twice can give different results,
 *       and there is no clear way to see how everything fits together."
 *
 * Visual: restart animation → identical prompts → divergent outputs → puzzle scatter
 */

export const Scene5: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    /* ── Phase 1: "Starting Over" (0-80) ── */
    const restartSpin = interpolate(frame, [20, 60], [0, 360], { extrapolateRight: "clamp" });
    const restartOp = interpolate(frame, [0, 15, 60, 80], [0, 1, 1, 0], { extrapolateRight: "clamp" });

    /* ── Phase 2: Identical Prompts → Different Results (80-190) ── */
    const promptScale = spring({ frame: frame - 85, fps, config: { damping: 14 } });
    const promptOp = interpolate(frame, [80, 95], [0, 1], { extrapolateRight: "clamp" });
    const blackBoxOp = interpolate(frame, [110, 125], [0, 1], { extrapolateRight: "clamp" });
    const resultScale = spring({ frame: frame - 140, fps, config: { stiffness: 200, damping: 10 } });
    const phase2Op = interpolate(frame, [80, 95, 185, 200], [0, 1, 1, 0], { extrapolateRight: "clamp" });

    /* ── Phase 3: "No clear way" (190-277) ── */
    const puzzleOp = interpolate(frame, [190, 210], [0, 1], { extrapolateRight: "clamp" });
    const noWayScale = spring({ frame: frame - 230, fps, config: { damping: 12 } });

    return (
        <AbsoluteFill style={{ fontFamily: "'Inter', sans-serif" }}>
            <NoiseBackground />

            {/* ── Phase 1: Starting Over ── */}
            <AbsoluteFill
                style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 30,
                    opacity: restartOp,
                }}
            >
                <svg
                    width="100"
                    height="100"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#ef4444"
                    strokeWidth="2"
                    style={{ transform: `rotate(${restartSpin}deg)` }}
                >
                    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                    <path d="M3 3v5h5" />
                </svg>
                <span style={{ fontSize: 56, fontWeight: 700, color: "#ef4444" }}>
                    Starting Over. Again.
                </span>
            </AbsoluteFill>

            {/* ── Phase 2: Same Prompt → Different Results ── */}
            <AbsoluteFill
                style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: phase2Op,
                }}
            >
                {/* twin prompts */}
                <div style={{ display: "flex", gap: 120, opacity: promptOp }}>
                    <PromptBox text="Create a banana character" scale={promptScale} />
                    <PromptBox text="Create a banana character" scale={promptScale} />
                </div>

                {/* black box */}
                <div
                    style={{
                        width: 160,
                        height: 160,
                        marginTop: 40,
                        marginBottom: 40,
                        background: "black",
                        border: "2px solid rgba(255,255,255,0.15)",
                        borderRadius: 20,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        opacity: blackBoxOp,
                    }}
                >
                    <span style={{ fontSize: 52, color: "rgba(255,255,255,0.3)" }}>?</span>
                </div>

                {/* divergent outputs */}
                <div style={{ display: "flex", gap: 160 }}>
                    <ResultCard
                        src="man-with-cat/nanobanana output man with cat.jpeg"
                        label="Result A"
                        scale={resultScale}
                    />
                    <ResultCard
                        src="man-with-cat/cat.jpg"
                        label="Result B — totally different"
                        scale={resultScale}
                    />
                </div>

                {/* big "≠" */}
                {frame > 155 && (
                    <div
                        style={{
                            position: "absolute",
                            fontSize: 160,
                            fontWeight: 900,
                            color: "rgba(239,68,68,0.3)",
                            opacity: interpolate(frame, [155, 170], [0, 1], { extrapolateRight: "clamp" }),
                        }}
                    >
                        ≠
                    </div>
                )}
            </AbsoluteFill>

            {/* ── Phase 3: Puzzle / No Visibility ── */}
            <AbsoluteFill
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: puzzleOp,
                }}
            >
                {/* scattered puzzle pieces */}
                {Array.from({ length: 12 }).map((_, i) => {
                    const angle = (i / 12) * Math.PI * 2;
                    const r = 200 + (i % 3) * 80;
                    const x = Math.cos(angle + frame * 0.005) * r;
                    const y = Math.sin(angle + frame * 0.005) * r;
                    const rot = frame * 0.5 + i * 30;
                    return (
                        <div
                            key={i}
                            style={{
                                position: "absolute",
                                left: "50%",
                                top: "50%",
                                width: 60,
                                height: 60,
                                background: "rgba(255,255,255,0.06)",
                                border: "1px solid rgba(255,255,255,0.12)",
                                borderRadius: 8,
                                transform: `translate(${x}px,${y}px) rotate(${rot}deg)`,
                            }}
                        />
                    );
                })}

                <div
                    style={{
                        fontSize: 52,
                        fontWeight: 700,
                        color: "white",
                        textAlign: "center",
                        lineHeight: 1.3,
                        transform: `scale(${noWayScale})`,
                        textShadow: "0 4px 20px rgba(0,0,0,0.6)",
                        zIndex: 10,
                    }}
                >
                    No clear way to see
                    <br />
                    <span style={{ color: "#ef4444" }}>how everything fits together</span>
                </div>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};

/* ── helpers ── */

const PromptBox: React.FC<{ text: string; scale: number }> = ({ text, scale }) => (
    <div
        style={{
            width: 260,
            padding: "14px 20px",
            background: "rgba(255,255,255,0.07)",
            borderRadius: 12,
            color: "rgba(255,255,255,0.6)",
            fontSize: 15,
            border: "1px solid rgba(255,255,255,0.1)",
            transform: `scale(${scale})`,
        }}
    >
        {text}
    </div>
);

const ResultCard: React.FC<{ src: string; label: string; scale: number }> = ({
    src,
    label,
    scale,
}) => (
    <div
        style={{
            width: 220,
            height: 220,
            borderRadius: 16,
            overflow: "hidden",
            position: "relative",
            border: "1px solid rgba(255,255,255,0.15)",
            transform: `scale(${scale})`,
            boxShadow: "0 20px 50px rgba(0,0,0,0.4)",
        }}
    >
        <Img
            src={staticFile(src)}
            style={{ width: "100%", height: "100%", objectFit: "contain", background: "rgba(0,0,0,0.3)" }}
        />
        <div
            style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                padding: "8px 12px",
                background: "rgba(0,0,0,0.7)",
                fontSize: 12,
                color: "rgba(255,255,255,0.7)",
            }}
        >
            {label}
        </div>
    </div>
);
