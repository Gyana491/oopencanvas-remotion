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
 * Scene 9 — "Clear Pipeline" (frames 1705-1936 global, 231 local, ~7.7s)
 * SRT: "You can clearly see what goes in, what happens at each step,
 *       and what comes out."
 *
 * Visual: TWO real image pipelines stacked:
 *   Row 1: man.png + cat.jpg → Compose → First frame → Last frame (man-with-cat story)
 *   Row 2: chair input → table input → Combine → Output (chair-with-table story)
 *   Each stage highlights when narrated: "goes in" / "happens" / "comes out"
 */

const ROW1 = [
    { node: "Input: Man", color: "#3b82f6", image: "man-with-cat/man.png" },
    { node: "Input: Cat", color: "#a855f7", image: "man-with-cat/cat.jpg" },
    { node: "Composed", color: "#10b981", image: "man-with-cat/nanobanana output man with cat.jpeg" },
    { node: "Output", color: "#ec4899", image: "man-with-cat/nanano banana man with cat last frame.png" },
];

const ROW2 = [
    { node: "Input: Model", color: "#3b82f6", image: "tryon/the model.png" },
    { node: "Input: Cloth", color: "#a855f7", image: "tryon/the-cloth.png" },
    { node: "TryOn", color: "#f59e0b", image: "tryon/the glass.png" },
    { node: "Styled Result", color: "#ec4899", image: "tryon/the model wearing the glass and the clothes.png" },
];

/* highlight phases synced to narration */
const HIGHLIGHTS = [
    { label: "What Goes In", range: [10, 65] as const, indices: [0, 1] },
    { label: "What Happens", range: [65, 120] as const, indices: [2] },
    { label: "What Comes Out", range: [120, 170] as const, indices: [3] },
];

export const Scene9: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const appear = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });

    const renderRow = (
        stages: typeof ROW1,
        yOffset: number,
        rowDelay: number,
        label: string,
    ) => (
        <div
            style={{
                position: "absolute",
                top: yOffset,
                left: 100,
                right: 100,
                display: "flex",
                alignItems: "center",
                gap: 16,
            }}
        >
            {/* row label */}
            <div
                style={{
                    width: 30,
                    fontSize: 11,
                    fontWeight: 700,
                    color: "rgba(255,255,255,0.2)",
                    letterSpacing: 1,
                    writingMode: "vertical-lr",
                    textTransform: "uppercase",
                    transform: "rotate(180deg)",
                }}
            >
                {label}
            </div>

            {stages.map((stage, i) => {
                const nodeScale = spring({
                    frame: frame - (rowDelay + i * 12),
                    fps,
                    config: { damping: 14 },
                });

                const activeHighlight = HIGHLIGHTS.find(
                    (h) =>
                        frame >= h.range[0] &&
                        frame < h.range[1] &&
                        h.indices.includes(i),
                );
                const isHighlighted = !!activeHighlight;

                return (
                    <React.Fragment key={stage.node}>
                        {/* arrow */}
                        {i > 0 && (
                            <svg
                                width="40"
                                height="20"
                                viewBox="0 0 40 20"
                                style={{
                                    opacity: interpolate(
                                        frame,
                                        [rowDelay + i * 12, rowDelay + i * 12 + 10],
                                        [0, 0.5],
                                        { extrapolateRight: "clamp" },
                                    ),
                                    flexShrink: 0,
                                }}
                            >
                                <line x1="0" y1="10" x2="30" y2="10" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
                                <polygon points="28,4 40,10 28,16" fill="rgba(255,255,255,0.3)" />
                            </svg>
                        )}

                        {/* node card */}
                        <div
                            style={{
                                flex: 1,
                                maxWidth: 300,
                                background: "rgba(18,18,18,0.95)",
                                borderRadius: 14,
                                border: `2px solid ${isHighlighted ? stage.color : `${stage.color}55`}`,
                                transform: `scale(${nodeScale})`,
                                boxShadow: isHighlighted
                                    ? `0 0 40px ${stage.color}55, 0 15px 40px rgba(0,0,0,0.5)`
                                    : "0 15px 40px rgba(0,0,0,0.4)",
                                overflow: "hidden",
                                opacity: isHighlighted ? 1 : 0.65,
                            }}
                        >
                            <div
                                style={{
                                    height: 30,
                                    background: `${stage.color}${isHighlighted ? "dd" : "55"}`,
                                    display: "flex",
                                    alignItems: "center",
                                    padding: "0 12px",
                                    fontSize: 12,
                                    fontWeight: 700,
                                    color: isHighlighted ? "rgba(0,0,0,0.85)" : "rgba(255,255,255,0.5)",
                                }}
                            >
                                {stage.node}
                            </div>
                            <div style={{ height: 200 }}>
                                <Img
                                    src={staticFile(stage.image)}
                                    style={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "contain",
                                        background: "rgba(0,0,0,0.3)",
                                    }}
                                />
                            </div>
                        </div>
                    </React.Fragment>
                );
            })}
        </div>
    );

    /* current highlight label */
    const currentHighlight = HIGHLIGHTS.find(
        (h) => frame >= h.range[0] && frame < h.range[1],
    );

    return (
        <AbsoluteFill style={{ fontFamily: "'Inter', sans-serif" }}>
            <NoiseBackground />

            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage:
                        "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)",
                    backgroundSize: "40px 40px",
                    opacity: 0.25,
                }}
            />

            <AbsoluteFill style={{ opacity: appear }}>
                {/* Highlight label */}
                {currentHighlight && (
                    <div
                        style={{
                            position: "absolute",
                            top: 50,
                            left: 0,
                            right: 0,
                            textAlign: "center",
                            fontSize: 28,
                            fontWeight: 700,
                            color: "#22d3ee",
                            letterSpacing: 4,
                            textTransform: "uppercase",
                            opacity: interpolate(
                                frame,
                                [currentHighlight.range[0], currentHighlight.range[0] + 10],
                                [0, 1],
                                { extrapolateRight: "clamp" },
                            ),
                        }}
                    >
                        ↓ {currentHighlight.label}
                    </div>
                )}

                {/* Row 1: Man with Cat */}
                {renderRow(ROW1, 100, 8, "Man + Cat")}

                {/* Row 2: TryOn */}
                {renderRow(ROW2, 420, 28, "TryOn")}

                {/* Bottom text */}
                <div
                    style={{
                        position: "absolute",
                        bottom: 50,
                        left: 0,
                        right: 0,
                        textAlign: "center",
                        fontSize: 44,
                        fontWeight: 600,
                        color: "white",
                        opacity: interpolate(frame, [170, 200], [0, 1], {
                            extrapolateRight: "clamp",
                        }),
                        transform: `translateY(${interpolate(frame, [170, 200], [20, 0], {
                            extrapolateRight: "clamp",
                        })}px)`,
                        textShadow: "0 4px 20px rgba(0,0,0,0.7)",
                    }}
                >
                    Easier to understand. <span style={{ color: "#22d3ee" }}>Easier to manage.</span>
                </div>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};
