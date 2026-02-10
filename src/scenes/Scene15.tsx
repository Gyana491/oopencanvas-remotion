import React from "react";
import {
    AbsoluteFill,
    useCurrentFrame,
    interpolate,
    spring,
    useVideoConfig,
    staticFile,
    Img,
    Video,
    Sequence,
} from "remotion";
import { NoiseBackground } from "../components/NoiseBackground";

/**
 * Scene 15 — "Iterate, Share & Systems" (frames 2754-3018 global, 264 local, ~8.8s)
 * SRT: "You can iterate on, reuse, evolve, and share.
 *       You're not just creating outputs anymore, you're building systems
 *       for creativity."
 *
 * Visual:
 *   0-140:  Image gallery with action words (Iterate/Reuse/Evolve/Share)
 *           using real assets from man-with-cat, tryon, chair-with-table
 *   140-264: Full-screen "Build Systems .mp4" video + "BUILDING SYSTEMS" overlay
 */

const GALLERY_IMAGES = [
    "man-with-cat/man.png",
    "man-with-cat/nanobanana output man with cat.jpeg",
    "man-with-cat/nanano banana man with cat last frame.png",
    "man-with-cat/nano banana man with cat first frame generated image.png",
    "tryon/the model.png",
    "tryon/the model wearing the glass and the clothes.png",
    "man-with-cat/cat.jpg",
    "tryon/the-cloth.png",
    "tryon/the glass.png",
];

const ACTION_WORDS = [
    { text: "Iterate", delay: 30, color: "#3b82f6" },
    { text: "Reuse", delay: 50, color: "#10b981" },
    { text: "Evolve", delay: 70, color: "#f59e0b" },
    { text: "Share", delay: 90, color: "#8b5cf6" },
];

export const Scene15: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    /* gallery phase: 0-140 */
    const galleryOp = interpolate(frame, [0, 15, 130, 145], [0, 1, 1, 0], {
        extrapolateRight: "clamp",
    });

    /* systems phase: 140-264 */
    const systemsOp = interpolate(frame, [140, 160], [0, 1], { extrapolateRight: "clamp" });

    return (
        <AbsoluteFill style={{ fontFamily: "'Inter', sans-serif" }}>
            <NoiseBackground />

            {/* ── Gallery Phase ── */}
            <AbsoluteFill style={{ opacity: galleryOp }}>
                {/* action words across top */}
                <div
                    style={{
                        position: "absolute",
                        top: 80,
                        left: 0,
                        right: 0,
                        display: "flex",
                        justifyContent: "center",
                        gap: 48,
                    }}
                >
                    {ACTION_WORDS.map((w) => {
                        const s = spring({
                            frame: frame - w.delay,
                            fps,
                            config: { stiffness: 180, damping: 14 },
                        });
                        return (
                            <span
                                key={w.text}
                                style={{
                                    fontSize: 48,
                                    fontWeight: 800,
                                    color: w.color,
                                    transform: `scale(${s})`,
                                    opacity: interpolate(frame, [w.delay, w.delay + 10], [0, 1], {
                                        extrapolateRight: "clamp",
                                    }),
                                    textShadow: `0 0 30px ${w.color}44`,
                                }}
                            >
                                {w.text}
                            </span>
                        );
                    })}
                </div>

                {/* image grid */}
                <div
                    style={{
                        position: "absolute",
                        top: 200,
                        left: 0,
                        right: 0,
                        display: "flex",
                        flexWrap: "wrap",
                        justifyContent: "center",
                        gap: 20,
                        padding: "0 160px",
                    }}
                >
                    {GALLERY_IMAGES.map((src, i) => {
                        const s = spring({
                            frame: frame - (5 + i * 6),
                            fps,
                            config: { damping: 16 },
                        });
                        const pulseIndex = ACTION_WORDS.findIndex(
                            (w) => frame >= w.delay + 5 && frame < w.delay + 20
                        );
                        const isPulsing = pulseIndex === i % 4;

                        return (
                            <div
                                key={src}
                                style={{
                                    width: 200,
                                    height: 200,
                                    borderRadius: 14,
                                    overflow: "hidden",
                                    border: isPulsing
                                        ? `2px solid ${ACTION_WORDS[pulseIndex]?.color ?? "transparent"}`
                                        : "1px solid rgba(255,255,255,0.08)",
                                    transform: `scale(${s})`,
                                    boxShadow: isPulsing
                                        ? `0 0 30px ${ACTION_WORDS[pulseIndex]?.color ?? "transparent"}44`
                                        : "0 10px 30px rgba(0,0,0,0.3)",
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
            </AbsoluteFill>

            {/* ── Systems Phase: Build Systems video ── */}
            <AbsoluteFill style={{ opacity: systemsOp }}>
                <Sequence from={140} durationInFrames={124}>
                    <Video
                        src={staticFile("Build Systems .mp4")}
                        volume={0}
                        style={{
                            width: "100%",
                            height: "100%",
                            objectFit: "cover",
                            filter: "brightness(0.5) contrast(1.1)",
                        }}
                    />
                </Sequence>

                {/* dark overlay gradient */}
                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        background:
                            "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 40%, rgba(0,0,0,0.4) 100%)",
                    }}
                />

                {/* BUILDING SYSTEMS text */}
                <AbsoluteFill
                    style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 16,
                    }}
                >
                    <div
                        style={{
                            fontSize: 90,
                            fontWeight: 900,
                            color: "white",
                            textAlign: "center",
                            lineHeight: 1.1,
                            transform: `scale(${spring({ frame: frame - 155, fps, config: { damping: 12 } })})`,
                            textShadow: "0 0 40px rgba(139,92,246,0.4)",
                        }}
                    >
                        BUILDING
                        <br />
                        <span style={{ color: "#8b5cf6" }}>SYSTEMS</span>
                    </div>

                    <div
                        style={{
                            fontSize: 28,
                            color: "rgba(255,255,255,0.6)",
                            opacity: interpolate(frame, [200, 220], [0, 1], {
                                extrapolateRight: "clamp",
                            }),
                        }}
                    >
                        for creativity
                    </div>
                </AbsoluteFill>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};
