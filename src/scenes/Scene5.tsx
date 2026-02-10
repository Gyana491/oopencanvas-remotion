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
 * SRT 14: "Small changes often require starting over."
 * SRT 15: "Running the same task twice can give different results, and"
 * SRT 16: "there is no clear way to see how everything fits together."
 *
 * 3-phase premium storytelling with real project assets:
 *   Phase 1 (0–85):    Editor card with man.png → small edit → restart wipe
 *   Phase 2 (85–190):  Two identical prompt cards → two different real outputs
 *   Phase 3 (190–277): Scattered real asset fragments drifting apart + punchline
 */

/* ── Asset fragments for Phase 3 — real project images ── */
const FRAGMENTS: { src: string; w: number; h: number; angle: number; r: number }[] = [
    { src: "man-with-cat/man.png", w: 110, h: 90, angle: 0, r: 260 },
    { src: "man-with-cat/cat.jpg", w: 100, h: 80, angle: 0.9, r: 220 },
    { src: "tryon/the model.png", w: 90, h: 100, angle: 1.8, r: 290 },
    { src: "tryon/the-cloth.png", w: 95, h: 85, angle: 2.5, r: 240 },
    { src: "chair with table/chair input.png", w: 100, h: 80, angle: 3.4, r: 270 },
    { src: "tryon/the glass.png", w: 85, h: 85, angle: 4.2, r: 230 },
    { src: "chair with table/table input.png", w: 100, h: 80, angle: 5.0, r: 280 },
    { src: "man-with-cat/nanobanana output man with cat.jpeg", w: 110, h: 90, angle: 5.8, r: 250 },
];

export const Scene5: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    /* ════════ PHASE 1: "Starting Over" (0–85) ════════ */
    const p1Op = interpolate(frame, [0, 12, 68, 85], [0, 1, 1, 0], { extrapolateRight: "clamp" });

    /* Editor card entrance */
    const cardScale = spring({ frame: frame - 4, fps, config: { damping: 14, stiffness: 140 } });

    /* Prompt text typing */
    const fullPrompt = "Generate a man walking with a cat";
    const editPrompt = "…make the cat closer";
    const typedLen = Math.min(
        fullPrompt.length,
        Math.floor(interpolate(frame, [8, 35], [0, fullPrompt.length], { extrapolateRight: "clamp" })),
    );
    const editOp = interpolate(frame, [38, 46], [0, 1], { extrapolateRight: "clamp" });

    /* Result image appears then wipes */
    const imgReveal = interpolate(frame, [30, 38], [0, 1], { extrapolateRight: "clamp" });

    /* Restart spin + red flash */
    const restartOp = interpolate(frame, [48, 55, 72, 82], [0, 1, 1, 0], { extrapolateRight: "clamp" });
    const restartSpin = interpolate(frame, [48, 72], [0, 540], { extrapolateRight: "clamp" });
    const wipeProgress = interpolate(frame, [55, 68], [0, 1], { extrapolateRight: "clamp" });

    /* ════════ PHASE 2: "Same Prompt → Different Results" (85–190) ════════ */
    const p2Op = interpolate(frame, [85, 100, 180, 195], [0, 1, 1, 0], { extrapolateRight: "clamp" });

    /* Title */
    const titleOp = interpolate(frame, [86, 98], [0, 1], { extrapolateRight: "clamp" });
    const titleY = interpolate(frame, [86, 98], [20, 0], { extrapolateRight: "clamp" });

    /* Twin prompt cards */
    const promptAScale = spring({ frame: frame - 100, fps, config: { damping: 14 } });
    const promptBScale = spring({ frame: frame - 105, fps, config: { damping: 14 } });

    /* Arrow + AI box */
    const arrowOp = interpolate(frame, [115, 125], [0, 1], { extrapolateRight: "clamp" });

    /* Results */
    const resultAScale = spring({ frame: frame - 132, fps, config: { stiffness: 180, damping: 12 } });
    const resultBScale = spring({ frame: frame - 138, fps, config: { stiffness: 180, damping: 12 } });

    /* "≠" symbol */
    const neqOp = interpolate(frame, [150, 165], [0, 1], { extrapolateRight: "clamp" });
    const neqScale = spring({ frame: frame - 150, fps, config: { stiffness: 200, damping: 10 } });

    /* ════════ PHASE 3: "No Clear Way" (190–277) ════════ */
    const p3Op = interpolate(frame, [190, 208], [0, 1], { extrapolateRight: "clamp" });

    /* Drift: fragments slowly expand outward */
    const drift = interpolate(frame, [210, 277], [0, 1], { extrapolateRight: "clamp" });

    /* Broken connection lines */
    const linesOp = interpolate(frame, [205, 220], [0, 0.5], { extrapolateRight: "clamp" });

    /* Punchline text */
    const punchScale = spring({ frame: frame - 228, fps, config: { damping: 12 } });
    const punchOp = interpolate(frame, [225, 240], [0, 1], { extrapolateRight: "clamp" });

    return (
        <AbsoluteFill style={{ fontFamily: "'Inter', sans-serif" }}>
            <NoiseBackground />

            {/* ════ PHASE 1: Starting Over ════ */}
            <AbsoluteFill style={{ opacity: p1Op }}>
                {/* Editor card */}
                <div style={{
                    position: "absolute", left: "50%", top: "50%",
                    transform: `translate(-50%, -50%) scale(${cardScale})`,
                    width: 620, background: "rgba(18,18,18,0.95)",
                    borderRadius: 20, overflow: "hidden",
                    border: "1px solid rgba(255,255,255,0.08)",
                    boxShadow: "0 32px 80px rgba(0,0,0,0.6)",
                }}>
                    {/* Window chrome */}
                    <div style={{
                        height: 40, borderBottom: "1px solid rgba(255,255,255,0.06)",
                        display: "flex", alignItems: "center", padding: "0 16px", gap: 7,
                    }}>
                        <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#ff5f57" }} />
                        <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#febc2e" }} />
                        <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#28c840" }} />
                        <span style={{ marginLeft: 12, color: "rgba(255,255,255,0.2)", fontSize: 12, fontWeight: 500 }}>AI Image Generator</span>
                    </div>

                    <div style={{ padding: 24, display: "flex", gap: 24, alignItems: "flex-start" }}>
                        <div style={{ flex: 1 }}>
                            {/* Main prompt — typing effect */}
                            <div style={{
                                padding: "14px 20px", borderRadius: 12,
                                background: "rgba(255,255,255,0.04)",
                                border: "1px solid rgba(255,255,255,0.08)",
                                color: "rgba(255,255,255,0.55)", fontSize: 15, fontWeight: 300,
                                minHeight: 48,
                            }}>
                                {fullPrompt.slice(0, typedLen)}
                                <span style={{ opacity: frame % 16 < 8 ? 0.6 : 0, color: "#3b82f6" }}>|</span>
                            </div>

                            {/* Edit prompt — appears after main */}
                            <div style={{
                                marginTop: 12, padding: "10px 16px", borderRadius: 10,
                                background: "rgba(245,158,11,0.06)",
                                border: "1px solid rgba(245,158,11,0.15)",
                                color: "rgba(245,158,11,0.7)", fontSize: 13, fontWeight: 400,
                                opacity: editOp,
                            }}>
                                ✏️ {editPrompt}
                            </div>

                            {/* Restart banner */}
                            <div style={{
                                marginTop: 14, display: "flex", alignItems: "center", gap: 10,
                                opacity: restartOp,
                            }}>
                                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2.5"
                                    style={{ transform: `rotate(${restartSpin}deg)`, flexShrink: 0 }}>
                                    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
                                    <path d="M3 3v5h5" />
                                </svg>
                                <span style={{ fontSize: 13, color: "#ef4444", fontWeight: 600 }}>
                                    Starting over…
                                </span>
                            </div>
                        </div>

                        {/* Result image */}
                        <div style={{
                            width: 170, height: 170, borderRadius: 16, overflow: "hidden",
                            border: "1px solid rgba(255,255,255,0.08)",
                            opacity: imgReveal,
                            position: "relative",
                        }}>
                            <Img src={staticFile("man-with-cat/man.png")}
                                style={{ width: "100%", height: "100%", objectFit: "contain", background: "rgba(0,0,0,0.3)" }} />
                            {/* Red wipe overlay */}
                            <div style={{
                                position: "absolute", inset: 0,
                                background: "rgba(239,68,68,0.25)",
                                clipPath: `inset(0 ${(1 - wipeProgress) * 100}% 0 0)`,
                            }} />
                        </div>
                    </div>
                </div>

                {/* Phase 1 subtitle */}
                <div style={{
                    position: "absolute", bottom: 80, left: 0, right: 0,
                    textAlign: "center", opacity: restartOp,
                }}>
                    <span style={{ fontSize: 42, fontWeight: 200, color: "white", letterSpacing: -1 }}>
                        Small changes require <span style={{ color: "#ef4444", fontWeight: 600 }}>starting over</span>
                    </span>
                </div>
            </AbsoluteFill>

            {/* ════ PHASE 2: Same Prompt → Different Results ════ */}
            <AbsoluteFill style={{ opacity: p2Op }}>
                {/* Section title */}
                <div style={{
                    position: "absolute", top: 60, left: 0, right: 0,
                    textAlign: "center",
                    opacity: titleOp,
                    transform: `translateY(${titleY}px)`,
                }}>
                    <span style={{ fontSize: 28, fontWeight: 300, color: "rgba(255,255,255,0.4)", letterSpacing: 2 }}>
                        SAME PROMPT
                    </span>
                </div>

                {/* Twin prompt cards */}
                <div style={{
                    position: "absolute", top: 140, left: "50%",
                    transform: "translateX(-50%)",
                    display: "flex", gap: 80, alignItems: "center",
                }}>
                    <GlassPrompt text={`"Generate a man walking\n  with a cat"`} scale={promptAScale} label="Run 1" />
                    <div style={{
                        fontSize: 32, color: "rgba(255,255,255,0.15)", fontWeight: 300,
                        opacity: arrowOp,
                    }}>
                        =
                    </div>
                    <GlassPrompt text={`"Generate a man walking\n  with a cat"`} scale={promptBScale} label="Run 2" />
                </div>

                {/* AI processing indicator */}
                <div style={{
                    position: "absolute", top: 340, left: "50%",
                    transform: "translateX(-50%)",
                    opacity: arrowOp,
                    display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
                }}>
                    <svg width="32" height="40" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5">
                        <path d="M12 5v14M5 12l7 7 7-7" />
                    </svg>
                    <span style={{ fontSize: 11, color: "rgba(255,255,255,0.15)", fontWeight: 500, letterSpacing: 3 }}>
                        AI GENERATES
                    </span>
                    <svg width="32" height="40" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5">
                        <path d="M12 5v14M5 12l7 7 7-7" />
                    </svg>
                </div>

                {/* Two different results */}
                <div style={{
                    position: "absolute", top: 500, left: "50%",
                    transform: "translateX(-50%)",
                    display: "flex", gap: 120, alignItems: "flex-start",
                }}>
                    <ResultCard
                        src="man-with-cat/nano banana man with cat first frame generated image.png"
                        label="Output A"
                        scale={resultAScale}
                        borderColor="rgba(59,130,246,0.3)"
                    />
                    <ResultCard
                        src="man-with-cat/nanobanana output man with cat.jpeg"
                        label="Output B — different composition"
                        scale={resultBScale}
                        borderColor="rgba(168,85,247,0.3)"
                    />
                </div>

                {/* Big "≠" */}
                <div style={{
                    position: "absolute", top: 470, left: "50%",
                    transform: `translate(-50%, 50%) scale(${neqScale})`,
                    opacity: neqOp, zIndex: 20,
                }}>
                    <span style={{
                        fontSize: 140, fontWeight: 900, color: "rgba(239,68,68,0.25)",
                        textShadow: "0 0 60px rgba(239,68,68,0.15)",
                    }}>≠</span>
                </div>

                {/* Bottom label */}
                <div style={{
                    position: "absolute", bottom: 55, left: 0, right: 0,
                    textAlign: "center", opacity: neqOp,
                }}>
                    <span style={{ fontSize: 26, fontWeight: 300, color: "rgba(255,255,255,0.35)", letterSpacing: 2 }}>
                        DIFFERENT RESULTS
                    </span>
                </div>
            </AbsoluteFill>

            {/* ════ PHASE 3: No Clear Way to See It All ════ */}
            <AbsoluteFill style={{ opacity: p3Op }}>
                {/* Scattered real asset fragments */}
                {FRAGMENTS.map((frag, i) => {
                    const baseAngle = frag.angle;
                    const expand = frag.r + drift * 120;
                    const cx = 960 + Math.cos(baseAngle) * expand;
                    const cy = 540 + Math.sin(baseAngle) * expand;
                    const rot = drift * (i % 2 === 0 ? 15 : -12);
                    const fragScale = spring({ frame: frame - (195 + i * 3), fps, config: { damping: 12 } });
                    return (
                        <div key={i} style={{
                            position: "absolute",
                            left: cx - frag.w / 2, top: cy - frag.h / 2,
                            width: frag.w, height: frag.h,
                            borderRadius: 12, overflow: "hidden",
                            border: "1px solid rgba(255,255,255,0.08)",
                            boxShadow: "0 12px 40px rgba(0,0,0,0.5)",
                            transform: `rotate(${rot}deg) scale(${fragScale})`,
                            opacity: fragScale * (1 - drift * 0.3),
                        }}>
                            <Img src={staticFile(frag.src)}
                                style={{ width: "100%", height: "100%", objectFit: "contain", background: "rgba(0,0,0,0.4)" }} />
                        </div>
                    );
                })}

                {/* Broken dashed connection lines between fragments */}
                <svg style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: linesOp }}>
                    {[
                        [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0],
                        [0, 4], [2, 6],
                    ].map(([a, b], i) => {
                        const fA = FRAGMENTS[a], fB = FRAGMENTS[b];
                        const expand = (r: number) => r + drift * 120;
                        const ax = 960 + Math.cos(fA.angle) * expand(fA.r);
                        const ay = 540 + Math.sin(fA.angle) * expand(fA.r);
                        const bx = 960 + Math.cos(fB.angle) * expand(fB.r);
                        const by = 540 + Math.sin(fB.angle) * expand(fB.r);
                        return (
                            <line key={i} x1={ax} y1={ay} x2={bx} y2={by}
                                stroke="rgba(239,68,68,0.2)" strokeWidth="1.5"
                                strokeDasharray="8,8" />
                        );
                    })}
                </svg>

                {/* Center punchline text */}
                <div style={{
                    position: "absolute", left: "50%", top: "50%",
                    transform: `translate(-50%, -50%) scale(${punchScale})`,
                    opacity: punchOp, zIndex: 20,
                    textAlign: "center",
                    background: "rgba(0,0,0,0.6)",
                    backdropFilter: "blur(20px)",
                    padding: "36px 56px",
                    borderRadius: 24,
                    border: "1px solid rgba(255,255,255,0.06)",
                }}>
                    <div style={{ fontSize: 46, fontWeight: 200, color: "white", lineHeight: 1.4, letterSpacing: -1 }}>
                        No clear way to see
                    </div>
                    <div style={{ fontSize: 46, fontWeight: 600, color: "#ef4444", lineHeight: 1.4, letterSpacing: -1 }}>
                        how everything fits together
                    </div>
                </div>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};

/* ── Premium helper components ── */

const GlassPrompt: React.FC<{ text: string; scale: number; label: string }> = ({ text, scale, label }) => (
    <div style={{
        width: 320, transform: `scale(${scale})`,
        display: "flex", flexDirection: "column", gap: 8,
    }}>
        <span style={{ fontSize: 10, fontWeight: 600, color: "rgba(255,255,255,0.2)", letterSpacing: 2 }}>
            {label}
        </span>
        <div style={{
            padding: "18px 24px",
            background: "rgba(255,255,255,0.04)",
            backdropFilter: "blur(12px)",
            borderRadius: 16,
            color: "rgba(255,255,255,0.55)", fontSize: 16, fontWeight: 300,
            border: "1px solid rgba(255,255,255,0.08)",
            lineHeight: 1.5,
            whiteSpace: "pre-line",
            boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
        }}>
            {text}
        </div>
    </div>
);

const ResultCard: React.FC<{ src: string; label: string; scale: number; borderColor: string }> = ({
    src, label, scale, borderColor,
}) => (
    <div style={{
        width: 260, transform: `scale(${scale})`,
        display: "flex", flexDirection: "column", gap: 10,
    }}>
        <div style={{
            width: 260, height: 240, borderRadius: 18, overflow: "hidden",
            border: `1px solid ${borderColor}`,
            boxShadow: `0 24px 60px rgba(0,0,0,0.5), 0 0 40px ${borderColor}`,
        }}>
            <Img src={staticFile(src)}
                style={{ width: "100%", height: "100%", objectFit: "contain", background: "rgba(0,0,0,0.3)" }} />
        </div>
        <span style={{
            fontSize: 13, color: "rgba(255,255,255,0.35)", fontWeight: 400,
            textAlign: "center",
        }}>
            {label}
        </span>
    </div>
);
