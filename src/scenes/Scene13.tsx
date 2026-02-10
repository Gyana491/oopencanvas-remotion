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
 * Scene 13 — "Beautiful Process" (frames 2352-2548 global, 196 local, ~6.5s)
 * SRT: "That messy, beautiful process where real ideas take shape,
 *       where structure and experimentation coexist."
 *
 * Visual: Creative showcase with tryon images → Split Structure | Experimentation → COEXIST
 */

const TRYON_IMAGES = [
    "tryon/the model.png",
    "tryon/the-cloth.png",
    "tryon/the glass.png",
    "tryon/the model wearing the glass and the clothes.png",
];

export const Scene13: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    /* ── Phase 1: "Messy, Beautiful Process" + creative showcase (0-80) ── */
    const phase1Op = interpolate(frame, [0, 15, 75, 90], [0, 1, 1, 0], {
        extrapolateRight: "clamp",
    });

    /* ── Phase 2: Split screen Structure | Experimentation (80-140) ── */
    const phase2Op = interpolate(frame, [80, 95], [0, 1], { extrapolateRight: "clamp" });
    const splitX = interpolate(frame, [140, 170], [0, 100], { extrapolateRight: "clamp" });

    /* ── Phase 3: "COEXIST" merge (140-196) ── */
    const coexistOp = interpolate(frame, [145, 160], [0, 1], { extrapolateRight: "clamp" });
    const coexistScale = spring({ frame: frame - 145, fps, config: { damping: 12 } });

    return (
        <AbsoluteFill style={{ fontFamily: "'Inter', sans-serif" }}>
            <NoiseBackground />

            {/* ── Phase 1: Creative showcase ── */}
            <AbsoluteFill style={{ opacity: phase1Op }}>
                {/* "Messy, Beautiful Process" text */}
                <div
                    style={{
                        position: "absolute",
                        top: 100,
                        left: 0,
                        right: 0,
                        textAlign: "center",
                        zIndex: 10,
                    }}
                >
                    <span
                        style={{
                            fontSize: 56,
                            fontWeight: 300,
                            color: "white",
                            opacity: interpolate(frame, [5, 20], [0, 1], {
                                extrapolateRight: "clamp",
                            }),
                        }}
                    >
                        That{" "}
                        <span style={{ fontWeight: 700, fontStyle: "italic", color: "#ec4899" }}>
                            messy, beautiful
                        </span>{" "}
                        process
                    </span>
                </div>

                {/* Tryon image showcase — creative transformation */}
                <div
                    style={{
                        position: "absolute",
                        bottom: 120,
                        left: 0,
                        right: 0,
                        display: "flex",
                        justifyContent: "center",
                        gap: 32,
                    }}
                >
                    {TRYON_IMAGES.map((src, i) => {
                        const s = spring({
                            frame: frame - (15 + i * 12),
                            fps,
                            config: { damping: 14 },
                        });
                        return (
                            <div
                                key={src}
                                style={{
                                    width: 220,
                                    height: 300,
                                    borderRadius: 16,
                                    overflow: "hidden",
                                    border: "1px solid rgba(255,255,255,0.1)",
                                    transform: `scale(${s})`,
                                    boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
                                }}
                            >
                                <Img
                                    src={staticFile(src)}
                                    style={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "contain",
                                        background: "rgba(0,0,0,0.3)",
                                    }}
                                />
                            </div>
                        );
                    })}
                </div>

                <div
                    style={{
                        position: "absolute",
                        bottom: 60,
                        left: 0,
                        right: 0,
                        textAlign: "center",
                        fontSize: 20,
                        color: "rgba(255,255,255,0.4)",
                        opacity: interpolate(frame, [50, 65], [0, 1], {
                            extrapolateRight: "clamp",
                        }),
                    }}
                >
                    where real ideas take shape
                </div>
            </AbsoluteFill>

            {/* ── Phase 2: Split Screen ── */}
            <AbsoluteFill style={{ opacity: phase2Op, display: "flex", flexDirection: "row" }}>
                {/* Left: Structure */}
                <div
                    style={{
                        flex: 1,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        position: "relative",
                        borderRight: "1px solid rgba(255,255,255,0.1)",
                        transform: `translateX(-${splitX}px)`,
                    }}
                >
                    <div
                        style={{
                            position: "absolute",
                            inset: 0,
                            backgroundImage:
                                "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
                            backgroundSize: "50px 50px",
                        }}
                    />
                    <span style={{ fontSize: 52, fontWeight: 700, color: "#3b82f6", zIndex: 10 }}>
                        Structure
                    </span>
                </div>

                {/* Right: Experimentation */}
                <div
                    style={{
                        flex: 1,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        position: "relative",
                        transform: `translateX(${splitX}px)`,
                    }}
                >
                    {Array.from({ length: 15 }).map((_, i) => (
                        <div
                            key={i}
                            style={{
                                position: "absolute",
                                width: 12,
                                height: 12,
                                background: "#ec4899",
                                borderRadius: "50%",
                                left: `${50 + Math.sin(frame * 0.05 + i * 0.8) * 35}%`,
                                top: `${50 + Math.cos(frame * 0.04 + i * 0.6) * 35}%`,
                                opacity: 0.5,
                            }}
                        />
                    ))}
                    <span style={{ fontSize: 52, fontWeight: 700, color: "#ec4899", zIndex: 10 }}>
                        Experimentation
                    </span>
                </div>
            </AbsoluteFill>

            {/* ── Phase 3: COEXIST merge ── */}
            <AbsoluteFill
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: coexistOp,
                }}
            >
                <div
                    style={{
                        width: 420,
                        height: 420,
                        borderRadius: "50%",
                        background: "rgba(255,255,255,0.05)",
                        backdropFilter: "blur(24px)",
                        border: "1px solid rgba(255,255,255,0.15)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        boxShadow: "0 0 80px rgba(255,255,255,0.08)",
                        transform: `scale(${coexistScale})`,
                    }}
                >
                    <span
                        style={{
                            fontSize: 56,
                            fontWeight: 800,
                            color: "white",
                            letterSpacing: 6,
                        }}
                    >
                        COEXIST
                    </span>
                </div>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};
