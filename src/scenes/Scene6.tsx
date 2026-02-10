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
 * Scene 6 — "The Limitation" (frames 1098-1303 global, 205 local, ~6.8s)
 * SRT 17 (0–86):   "This makes the process hard to control, hard to repeat, and"
 * SRT 18 (86–121): "hard to scale."
 * SRT 19 (121–205): "That is the limitation of chat based tools."
 *
 * Phase 1: Three huge centered impact statements with strike-throughs.
 * Transition: Wave curtain wipe from left-to-right.
 * Phase 2: "THE LIMITATION" centered with animated chat list flanking it,
 *           messages wave in staggered from both sides — the chat is the problem.
 */

/* Chat messages — the conversation that represents the limitation */
const CHAT_MSGS: Array<{ role: "user" | "ai"; text: string; image?: string }> = [
    { role: "user", text: "Generate a man in a tuxedo" },
    { role: "ai", text: "Here's the portrait:", image: "man-with-cat/man.png" },
    { role: "user", text: "Add a cat beside him" },
    { role: "ai", text: "Updated image:", image: "man-with-cat/cat.jpg" },
    { role: "user", text: "Combine into one scene" },
    { role: "ai", text: "Composed:", image: "man-with-cat/nanobanana output man with cat.jpeg" },
    { role: "user", text: "Convert to video…" },
    { role: "ai", text: "Can't generate videos." },
    { role: "user", text: "Use the same style from before" },
    { role: "ai", text: "No access to history." },
    { role: "user", text: "Try on glasses + cloth" },
    { role: "ai", text: "Result:", image: "tryon/the model wearing the glass and the clothes.png" },
];

export const Scene6: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    /* ──── Phase 1 (0–115): Three centered impact statements ──── */

    const s1 = spring({ frame: frame - 12, fps, config: { stiffness: 220, damping: 11 } });
    const s1Op = interpolate(frame, [10, 16, 106, 115], [0, 1, 1, 0], { extrapolateRight: "clamp" });
    const strike1 = interpolate(frame, [24, 42], [0, 100], { extrapolateRight: "clamp" });

    const s2 = spring({ frame: frame - 46, fps, config: { stiffness: 220, damping: 11 } });
    const s2Op = interpolate(frame, [44, 50, 106, 115], [0, 1, 1, 0], { extrapolateRight: "clamp" });
    const strike2 = interpolate(frame, [58, 76], [0, 100], { extrapolateRight: "clamp" });

    const s3 = spring({ frame: frame - 84, fps, config: { stiffness: 220, damping: 11 } });
    const s3Op = interpolate(frame, [82, 88, 106, 115], [0, 1, 1, 0], { extrapolateRight: "clamp" });
    const strike3 = interpolate(frame, [96, 110], [0, 100], { extrapolateRight: "clamp" });

    const phaseGlow = interpolate(frame, [12, 86, 110], [0, 0.25, 0.4], { extrapolateRight: "clamp" });
    const pulse = 0.85 + Math.sin(frame * 0.12) * 0.15;

    const shakeAmount = (f: number, start: number): number => {
        const t = f - start;
        if (t < 0 || t > 8) return 0;
        return Math.sin(t * 4) * interpolate(t, [0, 3, 8], [0, 6, 0], { extrapolateRight: "clamp" });
    };
    const shake = shakeAmount(frame, 12) + shakeAmount(frame, 46) + shakeAmount(frame, 84);

    /* ──── Wave transition (108–125) ──── */
    const waveProgress = interpolate(frame, [108, 125], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

    /* ──── Phase 2 (115–205): THE LIMITATION + animated chat list ──── */
    const p2Op = interpolate(frame, [115, 128], [0, 1], { extrapolateRight: "clamp" });
    const titleScale = spring({ frame: frame - 118, fps, config: { damping: 12, stiffness: 120 } });
    const finalGlow = interpolate(frame, [115, 140, 192, 205], [0, 0.5, 0.5, 0], { extrapolateRight: "clamp" });

    const subOp = interpolate(frame, [142, 155], [0, 1], { extrapolateRight: "clamp" });
    const subY = interpolate(frame, [142, 155], [12, 0], { extrapolateRight: "clamp" });

    /* Chat list auto-scroll in Phase 2 */
    const chatScroll = interpolate(frame, [135, 200], [0, -220], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

    /* Chat desaturation + red tint grows */
    const chatDesat = interpolate(frame, [155, 195], [0, 0.85], { extrapolateRight: "clamp" });
    const chatRedTint = interpolate(frame, [170, 200], [0, 0.1], { extrapolateRight: "clamp" });

    return (
        <AbsoluteFill style={{ fontFamily: dmSans }}>
            <NoiseBackground />

            {/* Red ambient glow */}
            <div style={{
                position: "absolute", top: "50%", left: "50%",
                width: 1600, height: 1000,
                transform: "translate(-50%,-50%)",
                background: "radial-gradient(ellipse, rgba(239,68,68,0.16) 0%, transparent 60%)",
                filter: "blur(80px)",
                opacity: (frame < 115 ? phaseGlow : finalGlow) * pulse,
                pointerEvents: "none",
            }} />

            {/* ════ Wave curtain transition ════ */}
            {waveProgress > 0 && waveProgress < 1 && (
                <div style={{
                    position: "absolute", inset: 0, zIndex: 50, pointerEvents: "none",
                    overflow: "hidden",
                }}>
                    {Array.from({ length: 8 }).map((_, i) => {
                        const sliceDelay = i * 0.08;
                        const sliceProgress = interpolate(waveProgress, [sliceDelay, sliceDelay + 0.5], [0, 1], {
                            extrapolateLeft: "clamp", extrapolateRight: "clamp",
                        });
                        const sliceHeight = 1080 / 8;
                        return (
                            <div key={i} style={{
                                position: "absolute",
                                left: 0, right: 0,
                                top: i * sliceHeight,
                                height: sliceHeight,
                                background: `linear-gradient(90deg, transparent ${sliceProgress * 100 - 30}%, rgba(239,68,68,0.15) ${sliceProgress * 100 - 5}%, rgba(239,68,68,0.08) ${sliceProgress * 100}%, transparent ${sliceProgress * 100 + 10}%)`,
                            }} />
                        );
                    })}
                </div>
            )}

            {/* ════ PHASE 1: Three centered impact statements ════ */}
            <AbsoluteFill style={{ transform: `translateX(${shake}px)` }}>
                <AbsoluteFill style={{
                    display: "flex", flexDirection: "column",
                    alignItems: "center", justifyContent: "center",
                    gap: 50,
                }}>
                    <ImpactLine text="Hard to Control" scale={s1} opacity={s1Op} strikePercent={strike1} />
                    <ImpactLine text="Hard to Repeat" scale={s2} opacity={s2Op} strikePercent={strike2} />
                    <ImpactLine text="Hard to Scale" scale={s3} opacity={s3Op} strikePercent={strike3} />
                </AbsoluteFill>
            </AbsoluteFill>

            {/* ════ PHASE 2: THE LIMITATION + animated chat list ════ */}
            <AbsoluteFill style={{ opacity: p2Op }}>
                {/* Vertical centered layout: title at top, chat below */}
                <div style={{
                    position: "absolute", inset: 0,
                    display: "flex", flexDirection: "column",
                    alignItems: "center", justifyContent: "center",
                    gap: 30,
                    padding: "60px 80px",
                }}>
                    {/* ─── Title + subtitle (top) ─── */}
                    <div style={{
                        display: "flex", flexDirection: "column",
                        alignItems: "center", gap: 18,
                        flexShrink: 0,
                    }}>
                        {/* Decorative top accent */}
                        <div style={{ width: 80, height: 4, borderRadius: 2, background: `rgba(239,68,68,${titleScale})` }} />

                        <div style={{
                            fontSize: 110, fontWeight: 900, color: "#ef4444",
                            textTransform: "uppercase", letterSpacing: -3,
                            lineHeight: 0.9, textAlign: "center",
                            transform: `scale(${titleScale})`,
                            textShadow: "0 0 60px rgba(239,68,68,0.5), 0 0 140px rgba(239,68,68,0.25)",
                        }}>
                            THE LIMITATION
                        </div>

                        {/* Subtitle */}
                        <div style={{
                            opacity: subOp,
                            transform: `translateY(${subY}px)`,
                            display: "flex", alignItems: "center", gap: 14,
                        }}>
                            <div style={{ width: 50, height: 2, background: "rgba(255,255,255,0.15)" }} />
                            <span style={{
                                fontSize: 26, fontWeight: 500, color: "rgba(255,255,255,0.5)",
                                letterSpacing: 4, textTransform: "uppercase",
                            }}>
                                of chat-based tools
                            </span>
                            <div style={{ width: 50, height: 2, background: "rgba(255,255,255,0.15)" }} />
                        </div>
                    </div>

                    {/* ─── Animated chat window (below title) ─── */}
                    <div style={{
                        width: 740, height: 600, flexShrink: 0,
                        background: "rgba(18,18,18,0.92)",
                        backdropFilter: "blur(16px)",
                        borderRadius: 22, overflow: "hidden",
                        border: "1px solid rgba(255,255,255,0.06)",
                        boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
                        filter: `grayscale(${chatDesat})`,
                        position: "relative",
                    }}>
                        {/* Header */}
                        <div style={{
                            height: 48, borderBottom: "1px solid rgba(255,255,255,0.06)",
                            display: "flex", alignItems: "center", padding: "0 18px", gap: 7,
                            background: "rgba(18,18,18,0.95)",
                        }}>
                            <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#ff5f57" }} />
                            <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#febc2e" }} />
                            <div style={{ width: 11, height: 11, borderRadius: "50%", background: "#28c840" }} />
                            <span style={{ marginLeft: 10, color: "rgba(255,255,255,0.25)", fontSize: 13, fontWeight: 500 }}>AI Assistant</span>
                            <div style={{ flex: 1 }} />
                            <span style={{ color: "rgba(255,255,255,0.12)", fontSize: 11 }}>12 messages</span>
                        </div>

                        {/* Messages — wave in staggered */}
                        <div style={{
                            overflow: "hidden", position: "relative",
                            height: "calc(100% - 90px)",
                        }}>
                            <div style={{
                                padding: 18, display: "flex", flexDirection: "column", gap: 14,
                                transform: `translateY(${chatScroll}px)`,
                            }}>
                                {CHAT_MSGS.map((msg, i) => {
                                    const isUser = msg.role === "user";
                                    /* Wave-in: each message enters from its side with a staggered delay */
                                    const waveDelay = 120 + i * 3;
                                    const msgSpring = spring({ frame: frame - waveDelay, fps, config: { damping: 14, stiffness: 100 } });
                                    const slideX = isUser ? (1 - msgSpring) * 80 : (1 - msgSpring) * -80;

                                    return (
                                        <div key={i} style={{
                                            alignSelf: isUser ? "flex-end" : "flex-start",
                                            maxWidth: "75%",
                                            opacity: msgSpring,
                                            transform: `translateX(${slideX}px)`,
                                        }}>
                                            <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 3 }}>
                                                <div style={{
                                                    width: 18, height: 18, borderRadius: "50%",
                                                    background: isUser ? "#3b82f6" : "#10b981",
                                                    display: "flex", alignItems: "center", justifyContent: "center",
                                                    fontSize: 9, color: "white", fontWeight: 700,
                                                }}>{isUser ? "U" : "A"}</div>
                                                <span style={{ fontSize: 10, color: "rgba(255,255,255,0.25)" }}>
                                                    {isUser ? "You" : "AI"}
                                                </span>
                                            </div>
                                            <div style={{
                                                padding: msg.image ? "8px" : "9px 16px",
                                                borderRadius: isUser ? "12px 12px 4px 12px" : "12px 12px 12px 4px",
                                                background: isUser ? "linear-gradient(135deg, #3b82f6, #2563eb)" : "rgba(255,255,255,0.06)",
                                                color: isUser ? "white" : "rgba(255,255,255,0.6)",
                                                fontSize: 13, lineHeight: 1.5,
                                            }}>
                                                <div>{msg.text}</div>
                                                {msg.image && (
                                                    <div style={{
                                                        marginTop: 6, borderRadius: 8, overflow: "hidden",
                                                        border: "1px solid rgba(255,255,255,0.06)",
                                                    }}>
                                                        <Img src={staticFile(msg.image)} style={{
                                                            width: "100%", maxHeight: 100,
                                                            objectFit: "contain", background: "rgba(0,0,0,0.3)",
                                                        }} />
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Input bar */}
                        <div style={{
                            height: 48, borderTop: "1px solid rgba(255,255,255,0.06)",
                            padding: 8, display: "flex", gap: 8, background: "rgba(18,18,18,0.95)",
                            position: "absolute", bottom: 0, left: 0, right: 0,
                        }}>
                            <div style={{
                                flex: 1, background: "rgba(255,255,255,0.04)", borderRadius: 8,
                                display: "flex", alignItems: "center", padding: "0 14px",
                                color: "rgba(255,255,255,0.15)", fontSize: 13,
                            }}>Type a message…</div>
                            <div style={{
                                width: 32, height: 32, borderRadius: 7, background: "#3b82f6",
                                display: "flex", alignItems: "center", justifyContent: "center",
                            }}>
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                                    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                                </svg>
                            </div>
                        </div>

                        {/* Red tint overlay */}
                        <div style={{
                            position: "absolute", inset: 0,
                            background: `rgba(239,68,68,${chatRedTint})`,
                            pointerEvents: "none", borderRadius: 22,
                        }} />
                    </div>

                    {/* Arrow indicator */}
                    <div style={{
                        opacity: subOp,
                        display: "flex", alignItems: "center", gap: 10,
                        marginTop: -10,
                    }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                            stroke="rgba(239,68,68,0.5)" strokeWidth="2">
                            <path d="M12 5v14M12 19l-7-7M12 19l7-7" />
                        </svg>
                        <span style={{ fontSize: 14, color: "rgba(255,255,255,0.25)", fontWeight: 400, letterSpacing: 1 }}>
                            this is all you get
                        </span>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                            stroke="rgba(239,68,68,0.5)" strokeWidth="2">
                            <path d="M12 5v14M12 19l-7-7M12 19l7-7" />
                        </svg>
                    </div>
                </div>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};

/* ── Centered impact line with animated red strike-through ── */
const ImpactLine: React.FC<{
    text: string;
    scale: number;
    opacity: number;
    strikePercent: number;
}> = ({ text, scale, opacity, strikePercent }) => (
    <div style={{
        opacity,
        transform: `scale(${scale})`,
        position: "relative",
        display: "inline-block",
    }}>
        <span style={{
            fontSize: 82, fontWeight: 800, color: "white",
            letterSpacing: -2,
            textShadow: "0 4px 24px rgba(0,0,0,0.5)",
        }}>
            {text}
        </span>
        {/* Animated red strike-through */}
        <div style={{
            position: "absolute", top: "52%", left: 0,
            height: 4, background: "#ef4444",
            width: `${strikePercent}%`,
            borderRadius: 2,
            boxShadow: "0 0 16px rgba(239,68,68,0.5)",
        }} />
    </div>
);
