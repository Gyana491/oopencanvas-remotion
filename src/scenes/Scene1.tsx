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
 * Scene 1 — "Today's AI Tools" (0-206 frames, ~6.9s)
 * SRT: "Today, many new tools help people generate text, images or
 *       videos by typing instructions into a chat box."
 *
 * Visual: Chat-based AI image generation — user types a prompt,
 *         AI responds with model.png. Establishes the chat paradigm.
 */

export const Scene1: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    /* ── overall fade in ── */
    const uiOpacity = interpolate(frame, [0, 25], [0, 1], { extrapolateRight: "clamp" });

    /* ── user message typing animation ── */
    const fullPrompt = "Generate a cinematic portrait of a man in a black tuxedo at a grand ballroom";
    const charsVisible = Math.min(
        fullPrompt.length,
        Math.floor(interpolate(frame, [20, 85], [0, fullPrompt.length], { extrapolateRight: "clamp" }))
    );
    const typedText = fullPrompt.slice(0, charsVisible);
    const cursorBlink = Math.sin(frame * 0.2) > 0 ? 1 : 0;

    /* ── AI thinking dots ── */
    const thinkingStart = 90;
    const thinkingDots = frame >= thinkingStart && frame < 120
        ? ".".repeat(((frame - thinkingStart) % 12 < 4) ? 1 : ((frame - thinkingStart) % 12 < 8) ? 2 : 3)
        : "";

    /* ── AI image response ── */
    const imageRevealFrame = 120;
    const imageScale = spring({ frame: frame - imageRevealFrame, fps, config: { damping: 14 } });
    const imageOpacity = interpolate(frame, [imageRevealFrame, imageRevealFrame + 10], [0, 1], { extrapolateRight: "clamp" });

    /* ── bottom caption ── */
    const captionOp = interpolate(frame, [160, 190], [0, 1], { extrapolateRight: "clamp" });

    return (
        <AbsoluteFill style={{ fontFamily: "'Inter', sans-serif" }}>
            <NoiseBackground />

            {/* subtle top label */}
            <div style={{
                position: "absolute", top: 50, left: 0, right: 0, textAlign: "center",
                opacity: interpolate(frame, [0, 20], [0, 0.5], { extrapolateRight: "clamp" }),
            }}>
                <span style={{ fontSize: 22, color: "rgba(255,255,255,0.35)", letterSpacing: 5, textTransform: "uppercase", fontWeight: 300 }}>
                    Today, many new tools help people generate
                </span>
            </div>

            <AbsoluteFill style={{ display: "flex", justifyContent: "center", alignItems: "center", opacity: uiOpacity }}>
                {/* ── Chat Window ── */}
                <div style={{
                    width: 820, height: 620,
                    background: "rgba(15,15,15,0.95)", backdropFilter: "blur(24px)",
                    borderRadius: 20, border: "1px solid rgba(255,255,255,0.08)",
                    boxShadow: "0 60px 120px -20px rgba(0,0,0,0.8)",
                    display: "flex", flexDirection: "column", overflow: "hidden",
                }}>
                    {/* Header */}
                    <div style={{
                        height: 52, borderBottom: "1px solid rgba(255,255,255,0.06)",
                        display: "flex", alignItems: "center", padding: "0 18px", gap: 8,
                    }}>
                        <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57" }} />
                        <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#febc2e" }} />
                        <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#28c840" }} />
                        <span style={{ marginLeft: 16, color: "rgba(255,255,255,0.3)", fontSize: 14, fontWeight: 500 }}>
                            AI Image Generator
                        </span>
                        <div style={{ flex: 1 }} />
                        <div style={{ padding: "4px 12px", borderRadius: 6, background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.2)", fontSize: 12 }}>
                            New Chat
                        </div>
                    </div>

                    {/* Chat body */}
                    <div style={{ flex: 1, padding: 28, display: "flex", flexDirection: "column", justifyContent: "flex-end", gap: 18 }}>
                        {/* User message */}
                        {frame >= 20 && (
                            <div style={{ alignSelf: "flex-end", maxWidth: "80%" }}>
                                <div style={{
                                    padding: "14px 20px", borderRadius: "18px 18px 4px 18px",
                                    background: "linear-gradient(135deg, #3b82f6, #2563eb)",
                                    color: "white", fontSize: 17, lineHeight: 1.6,
                                }}>
                                    {typedText}
                                    {frame < 85 && <span style={{ opacity: cursorBlink, color: "white" }}>|</span>}
                                </div>
                            </div>
                        )}

                        {/* AI thinking */}
                        {frame >= thinkingStart && frame < imageRevealFrame && (
                            <div style={{ alignSelf: "flex-start" }}>
                                <div style={{
                                    padding: "12px 20px", borderRadius: "18px 18px 18px 4px",
                                    background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.5)",
                                    fontSize: 16,
                                }}>
                                    Generating{thinkingDots}
                                </div>
                            </div>
                        )}

                        {/* AI image response */}
                        {frame >= imageRevealFrame && (
                            <div style={{
                                alignSelf: "flex-start", maxWidth: "65%",
                                transform: `scale(${imageScale})`, opacity: imageOpacity,
                            }}>
                                <div style={{
                                    padding: 10, borderRadius: "18px 18px 18px 4px",
                                    background: "rgba(255,255,255,0.06)",
                                }}>
                                    <div style={{ borderRadius: 12, overflow: "hidden", border: "1px solid rgba(255,255,255,0.08)" }}>
                                        <Img
                                            src={staticFile("man-with-cat/man.png")}
                                            style={{ width: 340, height: 260, objectFit: "contain", background: "rgba(0,0,0,0.3)" }}
                                        />
                                    </div>
                                    <div style={{ padding: "10px 4px 4px", color: "rgba(255,255,255,0.4)", fontSize: 13 }}>
                                        Here's your cinematic portrait.
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Input bar */}
                    <div style={{ height: 64, borderTop: "1px solid rgba(255,255,255,0.06)", padding: 12, display: "flex", gap: 10 }}>
                        <div style={{
                            flex: 1, background: "rgba(255,255,255,0.04)", borderRadius: 12,
                            display: "flex", alignItems: "center", padding: "0 16px",
                            color: "rgba(255,255,255,0.2)", fontSize: 14,
                        }}>
                            Type your instructions…
                        </div>
                        <div style={{
                            width: 40, height: 40, borderRadius: 10,
                            background: "#3b82f6", display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
                                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* bottom caption */}
                <div style={{
                    position: "absolute", bottom: 50, fontSize: 24, fontWeight: 300,
                    color: "rgba(255,255,255,0.4)", letterSpacing: 1, opacity: captionOp,
                }}>
                    by typing instructions into a chat box
                </div>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};
