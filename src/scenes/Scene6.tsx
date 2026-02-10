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
 * Scene 6 — "The Limitation" (frames 1098-1303 global, 205 local, ~6.8s)
 * SRT 17: "This makes the process hard to control, hard to repeat, and"
 * SRT 18: "hard to scale."
 * SRT 19: "That is the limitation of chat based tools."
 *
 * Visual: Chat window (from Scene 4) shrinks & greys out on the left as
 * three impact statements slam in on the right. Then everything fades and
 * a premium "THE LIMITATION OF CHAT-BASED TOOLS" card takes over center.
 */

/* Abbreviated chat messages — same conversation from Scene 4 */
const CHAT_MSGS: Array<{ role: "user" | "ai"; text: string; image?: string }> = [
    { role: "user", text: "Generate a cinematic portrait of a man in a black tuxedo…" },
    { role: "ai", text: "Here's your cinematic portrait:", image: "man-with-cat/man.png" },
    { role: "user", text: "Now add a cat sitting beside him…" },
    { role: "ai", text: "Here's the updated image:", image: "man-with-cat/cat.jpg" },
    { role: "user", text: "Combine them into one scene" },
    { role: "ai", text: "Here's the composed image:", image: "man-with-cat/nanobanana output man with cat.jpeg" },
    { role: "user", text: "Convert this to a cinematic video…" },
    { role: "ai", text: "I can't generate videos. Please re-upload elsewhere." },
    { role: "user", text: "Apply the same lighting style from earlier" },
    { role: "ai", text: "I don't have access to previous conversations." },
];

export const Scene6: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    /* ──── Phase 1 (0–115): Chat window + three impact statements ──── */

    /* Chat window: scales down & shifts left, progressively desaturates */
    const chatScale = interpolate(frame, [0, 20], [0.85, 0.62], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const chatX = interpolate(frame, [0, 20], [-40, -360], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const chatOp = interpolate(frame, [0, 8, 105, 120], [0, 0.85, 0.85, 0], { extrapolateRight: "clamp" });
    const chatDesat = interpolate(frame, [40, 100], [0, 0.9], { extrapolateRight: "clamp" });

    /* Auto-scroll the chat */
    const chatScroll = interpolate(frame, [0, 100], [0, -380], { extrapolateRight: "clamp" });

    /* Red warning pulse on chat */
    const chatRedTint = interpolate(frame, [60, 100], [0, 0.12], { extrapolateRight: "clamp" });

    /* Three impact statements — right side, staggered */
    const stmt1 = spring({ frame: frame - 10, fps, config: { stiffness: 200, damping: 12 } });
    const stmt2 = spring({ frame: frame - 40, fps, config: { stiffness: 200, damping: 12 } });
    const stmt3 = spring({ frame: frame - 70, fps, config: { stiffness: 200, damping: 12 } });

    const stmt1Op = interpolate(frame, [10, 18, 108, 118], [0, 1, 1, 0], { extrapolateRight: "clamp" });
    const stmt2Op = interpolate(frame, [40, 48, 108, 118], [0, 1, 1, 0], { extrapolateRight: "clamp" });
    const stmt3Op = interpolate(frame, [70, 78, 108, 118], [0, 1, 1, 0], { extrapolateRight: "clamp" });

    /* Strike-through line grows across each statement */
    const strike1 = interpolate(frame, [22, 38], [0, 100], { extrapolateRight: "clamp" });
    const strike2 = interpolate(frame, [52, 68], [0, 100], { extrapolateRight: "clamp" });
    const strike3 = interpolate(frame, [82, 98], [0, 100], { extrapolateRight: "clamp" });

    /* ──── Phase 2 (115–205): THE LIMITATION card ──── */
    const finalOp = interpolate(frame, [115, 135], [0, 1], { extrapolateRight: "clamp" });
    const finalScale = spring({ frame: frame - 115, fps, config: { damping: 11, stiffness: 140 } });

    /* Red ambient glow */
    const glowOp = interpolate(frame, [115, 140, 190, 205], [0, 0.4, 0.4, 0], { extrapolateRight: "clamp" });
    const pulse = 0.85 + Math.sin(frame * 0.1) * 0.15;

    /* Subtitle */
    const subOp = interpolate(frame, [148, 165], [0, 1], { extrapolateRight: "clamp" });
    const subY = interpolate(frame, [148, 165], [12, 0], { extrapolateRight: "clamp" });

    return (
        <AbsoluteFill style={{ fontFamily: "'Inter', sans-serif" }}>
            <NoiseBackground />

            {/* Red ambient glow behind everything */}
            <div style={{
                position: "absolute", top: "50%", left: "50%",
                width: 1400, height: 900,
                transform: "translate(-50%,-50%)",
                background: "radial-gradient(ellipse, rgba(239,68,68,0.14) 0%, transparent 65%)",
                filter: "blur(80px)",
                opacity: glowOp * pulse,
                pointerEvents: "none",
            }} />

            {/* ════ PHASE 1: Chat Window (left) + Impact Statements (right) ════ */}

            {/* Chat window — same style as Scene 4, scaled down */}
            <div style={{
                position: "absolute", left: "50%", top: "50%",
                transform: `translate(${chatX}px, -50%) scale(${chatScale})`,
                opacity: chatOp,
                filter: `grayscale(${chatDesat})`,
                width: 700, height: 620,
                background: "rgba(18,18,18,0.92)",
                backdropFilter: "blur(16px)",
                borderRadius: 22, overflow: "hidden",
                border: "1px solid rgba(255,255,255,0.06)",
                boxShadow: "0 30px 80px rgba(0,0,0,0.6)",
            }}>
                {/* Header */}
                <div style={{
                    height: 42, borderBottom: "1px solid rgba(255,255,255,0.06)",
                    display: "flex", alignItems: "center", padding: "0 14px", gap: 7,
                    background: "rgba(18,18,18,0.95)",
                }}>
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#ff5f57" }} />
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#febc2e" }} />
                    <div style={{ width: 10, height: 10, borderRadius: "50%", background: "#28c840" }} />
                    <span style={{ marginLeft: 10, color: "rgba(255,255,255,0.2)", fontSize: 12 }}>AI Assistant</span>
                    <div style={{ flex: 1 }} />
                    <span style={{ color: "rgba(255,255,255,0.12)", fontSize: 10 }}>10 messages</span>
                </div>

                {/* Scrollable messages */}
                <div style={{ flex: 1, overflow: "hidden", position: "relative", height: "calc(100% - 90px)" }}>
                    <div style={{
                        padding: 16, display: "flex", flexDirection: "column", gap: 12,
                        transform: `translateY(${chatScroll}px)`,
                    }}>
                        {CHAT_MSGS.map((msg, i) => {
                            const isUser = msg.role === "user";
                            return (
                                <div key={i} style={{ alignSelf: isUser ? "flex-end" : "flex-start", maxWidth: "70%" }}>
                                    <div style={{ display: "flex", alignItems: "center", gap: 5, marginBottom: 3 }}>
                                        <div style={{
                                            width: 16, height: 16, borderRadius: "50%",
                                            background: isUser ? "#3b82f6" : "#10b981",
                                            display: "flex", alignItems: "center", justifyContent: "center",
                                            fontSize: 8, color: "white", fontWeight: 700,
                                        }}>{isUser ? "U" : "A"}</div>
                                        <span style={{ fontSize: 9, color: "rgba(255,255,255,0.25)" }}>
                                            {isUser ? "You" : "AI"}
                                        </span>
                                    </div>
                                    <div style={{
                                        padding: msg.image ? "8px" : "8px 14px",
                                        borderRadius: isUser ? "12px 12px 3px 12px" : "12px 12px 12px 3px",
                                        background: isUser ? "linear-gradient(135deg, #3b82f6, #2563eb)" : "rgba(255,255,255,0.06)",
                                        color: isUser ? "white" : "rgba(255,255,255,0.65)",
                                        fontSize: 11, lineHeight: 1.5,
                                    }}>
                                        <div>{msg.text}</div>
                                        {msg.image && (
                                            <div style={{ marginTop: 6, borderRadius: 8, overflow: "hidden", border: "1px solid rgba(255,255,255,0.06)" }}>
                                                <Img src={staticFile(msg.image)}
                                                    style={{ width: "100%", maxHeight: 120, objectFit: "contain", background: "rgba(0,0,0,0.3)" }} />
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
                    height: 46, borderTop: "1px solid rgba(255,255,255,0.06)",
                    padding: 8, display: "flex", gap: 7, background: "rgba(18,18,18,0.95)",
                }}>
                    <div style={{
                        flex: 1, background: "rgba(255,255,255,0.04)", borderRadius: 8,
                        display: "flex", alignItems: "center", padding: "0 12px",
                        color: "rgba(255,255,255,0.15)", fontSize: 11,
                    }}>Type your message…</div>
                    <div style={{
                        width: 32, height: 32, borderRadius: 7, background: "#3b82f6",
                        display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                            <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                        </svg>
                    </div>
                </div>

                {/* Red warning tint overlay */}
                <div style={{
                    position: "absolute", inset: 0,
                    background: `rgba(239,68,68,${chatRedTint})`,
                    pointerEvents: "none", borderRadius: 22,
                }} />
            </div>

            {/* Impact statements — right side */}
            <div style={{
                position: "absolute", right: 100, top: "50%",
                transform: "translateY(-50%)",
                display: "flex", flexDirection: "column", gap: 36,
            }}>
                <ImpactLine text="Hard to Control" scale={stmt1} opacity={stmt1Op} strikePercent={strike1} />
                <ImpactLine text="Hard to Repeat" scale={stmt2} opacity={stmt2Op} strikePercent={strike2} />
                <ImpactLine text="Hard to Scale" scale={stmt3} opacity={stmt3Op} strikePercent={strike3} />
            </div>

            {/* ════ PHASE 2: THE LIMITATION — premium glass card ════ */}
            <AbsoluteFill style={{
                display: "flex", alignItems: "center", justifyContent: "center",
                opacity: finalOp,
            }}>
                <div style={{
                    transform: `scale(${finalScale})`,
                    background: "rgba(10,10,10,0.7)",
                    backdropFilter: "blur(30px)",
                    borderRadius: 32,
                    border: "1px solid rgba(239,68,68,0.15)",
                    padding: "56px 80px",
                    display: "flex", flexDirection: "column", alignItems: "center", gap: 20,
                    boxShadow: "0 0 120px rgba(239,68,68,0.08), 0 40px 100px rgba(0,0,0,0.6)",
                }}>
                    {/* Decorative top line */}
                    <div style={{ width: 60, height: 3, borderRadius: 2, background: "#ef4444", marginBottom: 8 }} />

                    <div style={{
                        fontSize: 110, fontWeight: 900, color: "#ef4444",
                        textTransform: "uppercase", letterSpacing: -3,
                        lineHeight: 0.95, textAlign: "center",
                        textShadow: "0 0 60px rgba(239,68,68,0.4), 0 0 120px rgba(239,68,68,0.15)",
                    }}>
                        THE<br />LIMITATION
                    </div>

                    {/* Subtitle fades in slightly later */}
                    <div style={{
                        opacity: subOp,
                        transform: `translateY(${subY}px)`,
                        display: "flex", alignItems: "center", gap: 14,
                        marginTop: 8,
                    }}>
                        <div style={{ width: 32, height: 1, background: "rgba(255,255,255,0.15)" }} />
                        <span style={{
                            fontSize: 22, fontWeight: 400, color: "rgba(255,255,255,0.45)",
                            letterSpacing: 5, textTransform: "uppercase",
                        }}>
                            of chat-based tools
                        </span>
                        <div style={{ width: 32, height: 1, background: "rgba(255,255,255,0.15)" }} />
                    </div>

                    {/* Decorative bottom line */}
                    <div style={{ width: 40, height: 2, borderRadius: 2, background: "rgba(239,68,68,0.3)", marginTop: 8 }} />
                </div>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};

/* ── Premium impact line with red strike-through ── */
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
            fontSize: 52, fontWeight: 700, color: "white",
            letterSpacing: -1,
        }}>
            {text}
        </span>
        {/* Animated red strike-through */}
        <div style={{
            position: "absolute", top: "52%", left: 0,
            height: 3, background: "#ef4444",
            width: `${strikePercent}%`,
            borderRadius: 2,
            boxShadow: "0 0 12px rgba(239,68,68,0.4)",
        }} />
    </div>
);
