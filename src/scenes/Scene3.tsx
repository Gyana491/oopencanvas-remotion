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
import { loadFont } from "@remotion/google-fonts/DMSans";
import { NoiseBackground } from "../components/NoiseBackground";

const { fontFamily: dmSans } = loadFont();

/**
 * Scene 3 — "Simple → Complex" (frames 353-539 global, 186 local, ~6.2s)
 * SRT: "This works well for simple one time tasks, but when the work
 *       becomes more complex, problems start to appear."
 *
 * Creative storytelling with big animated cursor:
 *   Act 1 (0-50):   "Simple." — cursor clicks, clean one-shot generation
 *   Act 2 (50-70):  Transition — "Complex." text, world splits apart
 *   Act 3 (70-160): THE MESS — 5 scattered tool windows, cursor darts between
 *                    them showing download → re-upload → lose context → repeat
 *   Act 4 (160-186): Punchline — "Problems Start to Appear"
 */

/* ── Big SVG Cursor ── */
const Cursor: React.FC<{ x: number; y: number; opacity: number; scale?: number; clicking?: boolean }> = ({
    x, y, opacity, scale = 1, clicking = false,
}) => (
    <div
        style={{
            position: "absolute",
            left: x, top: y,
            opacity,
            transform: `scale(${scale})`,
            transformOrigin: "top left",
            zIndex: 200,
            filter: "drop-shadow(0 6px 16px rgba(0,0,0,0.7))",
            pointerEvents: "none",
        }}
    >
        <svg width="40" height="50" viewBox="0 0 24 28" fill="none">
            <path
                d="M5 2L5 22L10 17L15 26L18 25L13 16L20 16L5 2Z"
                fill="white"
                stroke="black"
                strokeWidth="1.2"
                strokeLinejoin="round"
            />
        </svg>
        {clicking && (
            <div style={{
                position: "absolute", top: -8, left: -8,
                width: 56, height: 56, borderRadius: "50%",
                border: "2px solid rgba(59,130,246,0.6)",
                background: "rgba(59,130,246,0.08)",
            }} />
        )}
    </div>
);

/* Tool windows for Act 3 — centered 3+2 grid on 1920×1080 */
const WINDOWS = [
    { label: "AI Image Generator", x: 350, y: 200, w: 380, h: 220 },
    { label: "Downloads",          x: 790, y: 200, w: 340, h: 200 },
    { label: "AI Video Tool",      x: 1190, y: 200, w: 380, h: 220 },
    { label: "Image Editor",       x: 500, y: 540, w: 340, h: 180 },
    { label: "AI Try-On Tool",     x: 920, y: 540, w: 420, h: 220 },
];

/* Cursor path keyframes for Act 3 (frame → x, y) */
const CP_F = [70,  80,  90,   100,  108,   116,  124,  132,  140,  148,  156,  165];
const CP_X = [540, 540, 960,  960,  1380,  1380, 670,  670,  1130, 1130, 1130, 1500];
const CP_Y = [320, 320, 310,  310,  320,   320,  640,  640,  660,  660,  660,  550];

/* Step labels — placed below their respective windows */
const STEPS = [
    { n: "1", label: "Generate",    x: 350,  y: 425, f: 76 },
    { n: "↓", label: "Download",    x: 790,  y: 405, f: 90 },
    { n: "2", label: "Re-upload",   x: 1190, y: 425, f: 103 },
    { n: "3", label: "Manual Edit", x: 500,  y: 725, f: 120 },
    { n: "4", label: "Try-on",      x: 920,  y: 765, f: 136 },
    { n: "5", label: "Start Over?", x: 1410, y: 600, f: 152 },
];

export const Scene3: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    /* ═══════ ACT 1: "Simple." (0-50) ═══════ */
    const simpleTextOp = interpolate(frame, [0, 10, 42, 52], [0, 1, 1, 0], { extrapolateRight: "clamp" });
    const simpleTextY = interpolate(frame, [0, 10], [25, 0], { extrapolateRight: "clamp" });

    /* window */
    const winScale = spring({ frame: frame - 6, fps, config: { damping: 14 } });
    const winOp = interpolate(frame, [6, 16, 42, 52], [0, 1, 1, 0], { extrapolateRight: "clamp" });

    /* cursor in simple phase */
    const sCursorOp = interpolate(frame, [10, 16, 42, 50], [0, 1, 1, 0], { extrapolateRight: "clamp" });
    const sCursorX = interpolate(frame, [10, 20, 24], [850, 730, 730], { extrapolateRight: "clamp" });
    const sCursorY = interpolate(frame, [10, 20, 24], [520, 430, 430], { extrapolateRight: "clamp" });
    const isClicking = frame >= 22 && frame <= 28;

    /* click ripple */
    const rippleOp = interpolate(frame, [22, 26, 33], [0, 0.7, 0], { extrapolateRight: "clamp" });
    const rippleScale = interpolate(frame, [22, 33], [0.4, 3], { extrapolateRight: "clamp" });

    /* result image appears */
    const imgOp = interpolate(frame, [25, 32], [0, 1], { extrapolateRight: "clamp" });
    const checkOp = interpolate(frame, [30, 38], [0, 1], { extrapolateRight: "clamp" });
    const checkScale = spring({ frame: frame - 30, fps, config: { stiffness: 300, damping: 10 } });

    /* ═══════ ACT 2: "Complex." (50-70) ═══════ */
    const complexTextOp = interpolate(frame, [50, 60], [0, 1], { extrapolateRight: "clamp" });
    const complexTextScale = spring({ frame: frame - 50, fps, config: { stiffness: 160, damping: 14 } });
    const complexTextFade = 1; // Keep visible - it's the key word
    
    /* Highlight pulse on "complex" word */
    const complexHighlight = interpolate(frame, [52, 60, 75, 85], [0, 1, 1, 0], { extrapolateRight: "clamp" });
    const complexGlow = 0.6 + Math.sin((frame - 50) * 0.15) * 0.4;

    /* ═══════ ACT 3: Scattered windows (70-160) ═══════ */
    const windowSprings = WINDOWS.map((_, i) =>
        spring({ frame: frame - (68 + i * 7), fps, config: { damping: 12 } })
    );

    /* cursor path */
    const cCursorOp = interpolate(frame, [68, 74, 155, 165], [0, 1, 1, 0], { extrapolateRight: "clamp" });
    const cursorX = interpolate(frame, CP_F, CP_X, { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const cursorY = interpolate(frame, CP_F, CP_Y, { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

    /* disconnect lines + ✕ */
    const disconnectOp = interpolate(frame, [105, 125], [0, 0.7], { extrapolateRight: "clamp" });

    /* drift windows apart */
    const drift = interpolate(frame, [130, 186], [0, 1], { extrapolateRight: "clamp" });
    const driftDirs = [
        { x: -drift * 50, y: -drift * 25 },
        { x: drift * 20, y: -drift * 35 },
        { x: drift * 60, y: drift * 10 },
        { x: -drift * 30, y: drift * 45 },
        { x: drift * 40, y: drift * 35 },
    ];

    /* shake */
    const shake = frame > 145 && frame < 180
        ? Math.sin(frame * 3) * interpolate(frame, [145, 160, 180], [0, 5, 0], {
            extrapolateLeft: "clamp", extrapolateRight: "clamp",
        })
        : 0;

    /* ═══════ ACT 4: Punchline (160-186) ═══════ */
    const punchOp = interpolate(frame, [158, 172], [0, 1], { extrapolateRight: "clamp" });
    const punchScale = spring({ frame: frame - 158, fps, config: { stiffness: 180, damping: 12 } });

    return (
        <AbsoluteFill style={{ fontFamily: dmSans }}>
            <NoiseBackground />

            <AbsoluteFill style={{ transform: `translateX(${shake}px)` }}>

                {/* ═══ ACT 1: "Simple." ═══ */}

                {/* Big minimalist title */}
                <div style={{
                    position: "absolute", top: 55, left: 0, right: 0,
                    textAlign: "center",
                    opacity: simpleTextOp,
                    transform: `translateY(${simpleTextY}px)`,
                }}>
                    <span style={{
                        fontSize: 100, fontWeight: 200, color: "white",
                        letterSpacing: -3,
                    }}>
                        Simple<span style={{ color: "#10b981" }}>.</span>
                    </span>
                </div>

                {/* Clean single-window */}
                <div style={{
                    position: "absolute", left: "50%", top: "50%",
                    transform: `translate(-50%, -50%) scale(${winScale})`,
                    opacity: winOp,
                    width: 580,
                    background: "rgba(18,18,18,0.95)",
                    borderRadius: 18, overflow: "hidden",
                    border: "1px solid rgba(255,255,255,0.08)",
                    boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
                }}>
                    {/* header */}
                    <div style={{
                        height: 38, borderBottom: "1px solid rgba(255,255,255,0.06)",
                        display: "flex", alignItems: "center", padding: "0 14px", gap: 6,
                    }}>
                        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ff5f57" }} />
                        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#febc2e" }} />
                        <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#28c840" }} />
                        <span style={{ marginLeft: 10, color: "rgba(255,255,255,0.2)", fontSize: 12, fontWeight: 500 }}>AI Generator</span>
                    </div>
                    <div style={{ padding: 20, display: "flex", gap: 20, alignItems: "center" }}>
                        <div style={{ flex: 1 }}>
                            <div style={{
                                padding: "12px 18px", borderRadius: 12,
                                background: "rgba(255,255,255,0.04)",
                                color: "rgba(255,255,255,0.45)", fontSize: 15,
                                border: "1px solid rgba(255,255,255,0.06)",
                                fontWeight: 300,
                            }}>
                                "Generate a man in a tuxedo"
                            </div>
                            <div style={{
                                marginTop: 12, fontSize: 12,
                                color: "rgba(255,255,255,0.15)", fontWeight: 300,
                            }}>
                                One prompt. One output. Done.
                            </div>
                        </div>
                        <div style={{
                            width: 150, height: 150, borderRadius: 14, overflow: "hidden",
                            border: `2px solid ${imgOp > 0.5 ? "rgba(16,185,129,0.5)" : "rgba(255,255,255,0.06)"}`,
                            opacity: imgOp,
                        }}>
                            <Img
                                src={staticFile("man-with-cat/man.png")}
                                style={{ width: "100%", height: "100%", objectFit: "contain", background: "rgba(0,0,0,0.3)" }}
                            />
                        </div>
                    </div>
                    {/* ✓ */}
                    <div style={{
                        position: "absolute", right: 22, bottom: 14,
                        opacity: checkOp,
                        transform: `scale(${checkScale})`,
                    }}>
                        <span style={{ fontSize: 32, color: "#10b981", fontWeight: 800 }}>✓</span>
                    </div>
                </div>

                {/* Click ripple */}
                <div style={{
                    position: "absolute",
                    left: sCursorX - 22, top: sCursorY - 22,
                    width: 44, height: 44, borderRadius: "50%",
                    border: "2px solid rgba(16,185,129,0.6)",
                    opacity: rippleOp,
                    transform: `scale(${rippleScale})`,
                    pointerEvents: "none",
                }} />

                {/* Cursor (simple) */}
                <Cursor x={sCursorX} y={sCursorY} opacity={sCursorOp} clicking={isClicking} />

                {/* ═══ ACT 2: "Complex." ═══ */}
                <div style={{
                    position: "absolute", top: 40, left: 0, right: 0,
                    textAlign: "center",
                    opacity: complexTextOp * complexTextFade,
                    transform: `scale(${complexTextScale})`,
                    zIndex: 100,
                }}>
                    <span style={{
                        fontSize: 72, fontWeight: 200, color: "white", letterSpacing: -2,
                        position: "relative",
                    }}>
                        <span style={{
                            position: "relative",
                            display: "inline-block",
                        }}>
                            Complex
                            {/* Animated highlight glow */}
                            {complexHighlight > 0 && (
                                <>
                                    <div style={{
                                        position: "absolute",
                                        inset: "-12px -20px",
                                        background: `radial-gradient(ellipse, rgba(239,68,68,${complexHighlight * complexGlow * 0.25}) 0%, transparent 70%)`,
                                        filter: "blur(20px)",
                                        pointerEvents: "none",
                                    }} />
                                    <div style={{
                                        position: "absolute",
                                        bottom: -6,
                                        left: "50%",
                                        transform: "translateX(-50%)",
                                        width: `${complexHighlight * 100}%`,
                                        height: 3,
                                        background: `rgba(239,68,68,${complexGlow})`,
                                        borderRadius: 2,
                                        boxShadow: `0 0 20px rgba(239,68,68,${complexGlow * 0.8})`,
                                    }} />
                                </>
                            )}
                        </span>
                        <span style={{ color: "#ef4444" }}>.</span>
                    </span>
                </div>

                {/* ═══ ACT 3: Scattered Tool Windows ═══ */}
                {WINDOWS.map((win, i) => {
                    const s = windowSprings[i];
                    const d = driftDirs[i];
                    return (
                        <div
                            key={win.label}
                            style={{
                                position: "absolute",
                                left: win.x + d.x, top: win.y + d.y,
                                width: win.w, height: win.h,
                                transform: `scale(${s})`,
                                opacity: s,
                                zIndex: i + 1,
                            }}
                        >
                            <div style={{
                                width: "100%", height: "100%",
                                background: "rgba(18,18,18,0.95)",
                                borderRadius: 14, overflow: "hidden",
                                border: "1px solid rgba(239,68,68,0.2)",
                                boxShadow: "0 16px 50px rgba(0,0,0,0.5)",
                            }}>
                                <div style={{
                                    height: 30, borderBottom: "1px solid rgba(255,255,255,0.06)",
                                    display: "flex", alignItems: "center", padding: "0 10px", gap: 5,
                                }}>
                                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#ff5f57" }} />
                                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#febc2e" }} />
                                    <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#28c840" }} />
                                    <span style={{ marginLeft: 6, color: "rgba(255,255,255,0.25)", fontSize: 10 }}>{win.label}</span>
                                </div>
                                <div style={{ padding: 10 }}>
                                    {renderWindowContent(i)}
                                </div>
                            </div>
                        </div>
                    );
                })}

                {/* Step number badges */}
                {STEPS.map(({ n, label, x, y, f }) => {
                    const op = interpolate(frame, [f, f + 10], [0, 1], { extrapolateRight: "clamp" });
                    const sc = spring({ frame: frame - f, fps, config: { stiffness: 200, damping: 10 } });
                    const isDown = n === "↓";
                    return (
                        <div key={`${n}-${x}`} style={{
                            position: "absolute", left: x, top: y,
                            opacity: op * complexTextOp,
                            transform: `scale(${sc})`,
                            zIndex: 50,
                            display: "flex", alignItems: "center", gap: 6,
                        }}>
                            <div style={{
                                width: 30, height: 30, borderRadius: "50%",
                                background: isDown ? "rgba(245,158,11,0.85)" : "rgba(239,68,68,0.75)",
                                display: "flex", alignItems: "center", justifyContent: "center",
                                fontSize: 14, fontWeight: 800, color: "white",
                                boxShadow: `0 4px 14px ${isDown ? "rgba(245,158,11,0.3)" : "rgba(239,68,68,0.3)"}`,
                            }}>
                                {n}
                            </div>
                            <span style={{
                                fontSize: 11, fontWeight: 600,
                                color: isDown ? "rgba(245,158,11,0.7)" : "rgba(239,68,68,0.6)",
                                letterSpacing: 0.5,
                            }}>
                                {label}
                            </span>
                        </div>
                    );
                })}

                {/* Disconnect dashed lines + ✕ between windows */}
                <svg style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 40 }}>
                    {[
                        [730, 320, 790, 310],   /* gen → downloads */
                        [1130, 310, 1190, 320],  /* downloads → video */
                        [540, 420, 590, 540],    /* gen → editor */
                        [960, 400, 1030, 540],   /* downloads → tryon */
                        [1380, 420, 1260, 540],  /* video → tryon */
                    ].map(([x1, y1, x2, y2], i) => (
                        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                            stroke="rgba(239,68,68,0.3)" strokeWidth="2" strokeDasharray="6,5"
                            opacity={disconnectOp}
                        />
                    ))}
                </svg>
                {[[755, 308], [1155, 308], [560, 475], [990, 465], [1315, 475]].map(([x, y], i) => (
                    <div key={`x-${i}`} style={{
                        position: "absolute", left: x, top: y,
                        opacity: disconnectOp,
                        fontSize: 22, color: "rgba(239,68,68,0.65)", fontWeight: 900,
                        zIndex: 45,
                    }}>
                        ✕
                    </div>
                ))}

                {/* Cursor (complex phase) */}
                <Cursor x={cursorX} y={cursorY} opacity={cCursorOp} scale={1.2} />

                {/* ═══ ACT 4: Punchline ═══ */}
                <div style={{
                    position: "absolute", bottom: 30, left: 0, right: 0,
                    textAlign: "center",
                    opacity: punchOp,
                    transform: `scale(${punchScale})`,
                    zIndex: 60,
                }}>
                    <span style={{
                        fontSize: 54, fontWeight: 600, color: "#ef4444",
                        letterSpacing: 1,
                        textShadow: "0 0 50px rgba(239,68,68,0.4)",
                    }}>
                        Problems Start to Appear
                    </span>
                </div>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};

/* ── Window content for each tool ── */
const renderWindowContent = (index: number): React.ReactNode => {
    if (index === 0) {
        /* AI Image Generator */
        return (
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <Img src={staticFile("man-with-cat/man.png")} style={{ width: 90, height: 72, objectFit: "contain", background: "rgba(0,0,0,0.3)", borderRadius: 8 }} />
                <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                    <div style={{ padding: "5px 10px", borderRadius: 6, background: "rgba(59,130,246,0.12)", color: "#93c5fd", fontSize: 10, fontWeight: 300 }}>
                        "Generate man walking with cat…"
                    </div>
                    <div style={{ display: "flex", gap: 5, alignItems: "center" }}>
                        <Img src={staticFile("man-with-cat/cat.jpg")} style={{ width: 35, height: 28, objectFit: "contain", background: "rgba(0,0,0,0.3)", borderRadius: 4 }} />
                        <span style={{ fontSize: 9, color: "rgba(255,255,255,0.2)", fontWeight: 300 }}>+ reference</span>
                    </div>
                    <span style={{ fontSize: 9, color: "rgba(239,68,68,0.5)" }}>⚠ Context lost after 3 turns</span>
                </div>
            </div>
        );
    }
    if (index === 1) {
        /* Downloads folder */
        return (
            <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                {["man_v3_final.png", "cat_reference.jpg", "output_v2.jpeg", "combined_attempt.png"].map((f) => (
                    <div key={f} style={{
                        display: "flex", alignItems: "center", gap: 7,
                        padding: "3px 8px", borderRadius: 5,
                        background: "rgba(255,255,255,0.03)",
                    }}>
                        <span style={{ fontSize: 12, color: "rgba(245,158,11,0.6)" }}>↓</span>
                        <span style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", fontFamily: "monospace", fontWeight: 300 }}>{f}</span>
                        <span style={{ marginLeft: "auto", fontSize: 8, color: "rgba(255,255,255,0.12)" }}>2.4 MB</span>
                    </div>
                ))}
            </div>
        );
    }
    if (index === 2) {
        /* AI Video Tool */
        return (
            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <Img src={staticFile("man-with-cat/nanobanana output man with cat.jpeg")} style={{ width: 80, height: 60, objectFit: "contain", background: "rgba(0,0,0,0.3)", borderRadius: 6 }} />
                    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                        <span style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", fontWeight: 300 }}>Re-uploaded from Downloads</span>
                        <span style={{ fontSize: 9, color: "rgba(239,68,68,0.5)" }}>⚠ No style context</span>
                    </div>
                </div>
                <div style={{ padding: "5px 10px", borderRadius: 6, background: "rgba(139,92,246,0.1)", color: "#c4b5fd", fontSize: 10, fontWeight: 300 }}>
                    "Make this a cinematic video…"
                </div>
            </div>
        );
    }
    if (index === 3) {
        /* Image Editor */
        return (
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <Img src={staticFile("chair with table/chair input.png")} style={{ width: 70, height: 55, objectFit: "contain", background: "rgba(0,0,0,0.3)", borderRadius: 6 }} />
                <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                    <span style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", fontWeight: 300 }}>Manual crop & adjust</span>
                    <span style={{ fontSize: 9, color: "rgba(239,68,68,0.5)" }}>Must redo for each change</span>
                </div>
            </div>
        );
    }
    /* AI Try-On Tool */
    return (
        <div style={{ display: "flex", gap: 6 }}>
            {[
                { src: "tryon/the model.png", label: "Model" },
                { src: "tryon/the-cloth.png", label: "Cloth" },
                { src: "tryon/the glass.png", label: "Glass" },
            ].map((item) => (
                <div key={item.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
                    <Img src={staticFile(item.src)} style={{ width: 60, height: 60, objectFit: "contain", background: "rgba(0,0,0,0.3)", borderRadius: 6 }} />
                    <span style={{ fontSize: 8, color: "rgba(255,255,255,0.25)", fontWeight: 300 }}>{item.label}</span>
                </div>
            ))}
            <div style={{ display: "flex", alignItems: "center", padding: "0 4px" }}>
                <span style={{ fontSize: 16, color: "rgba(255,255,255,0.15)" }}>→</span>
            </div>
            <div style={{
                width: 60, height: 60, borderRadius: 6,
                border: "1px dashed rgba(239,68,68,0.4)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 9, color: "rgba(239,68,68,0.5)", textAlign: "center", lineHeight: 1.3,
            }}>
                separate<br />tool
            </div>
        </div>
    );
};
