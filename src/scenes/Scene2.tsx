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
 * Scene 2 — "The Chat Loop" (frames 206-353 global, 147 local, ~4.9s)
 * SRT: "You write something, the system responds.
 *       You change the instruction. It responds again."
 *
 * Visual: Continue the chat — user iterates on the image,
 *         AI responds with a DIFFERENT image each time,
 *         showing the iteration + inconsistency starting.
 */

export const Scene2: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const uiOpacity = interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" });

    /* ── message animations ── */
    const msg1Scale = spring({ frame: frame - 3, fps, config: { damping: 16 } });
    const msg2Scale = spring({ frame: frame - 15, fps, config: { damping: 16 } });
    const msg3Scale = spring({ frame: frame - 50, fps, config: { damping: 16 } });
    const msg4Scale = spring({ frame: frame - 72, fps, config: { damping: 16 } });
    const msg5Scale = spring({ frame: frame - 100, fps, config: { damping: 16 } });

    /* ── download button pulse ── */
    const downloadOpacity = interpolate(frame, [115, 125], [0, 1], { extrapolateRight: "clamp" });
    const downloadPulse = frame > 125 ? 1 + Math.sin((frame - 125) * 0.3) * 0.05 : 1;

    /* ── loop arrow ── */
    const loopOp = interpolate(frame, [120, 140], [0, 0.6], { extrapolateRight: "clamp" });
    const loopRot = interpolate(frame, [120, 147], [0, 360], { extrapolateRight: "clamp" });

    return (
        <AbsoluteFill style={{ fontFamily: "'Inter', sans-serif" }}>
            <NoiseBackground />

            <AbsoluteFill style={{ display: "flex", justifyContent: "center", alignItems: "center", opacity: uiOpacity }}>
                {/* Chat card */}
                <div style={{
                    width: 820, height: 660,
                    background: "rgba(15,15,15,0.95)", backdropFilter: "blur(20px)",
                    borderRadius: 20, border: "1px solid rgba(255,255,255,0.08)",
                    display: "flex", flexDirection: "column", overflow: "hidden",
                    boxShadow: "0 50px 100px -20px rgba(0,0,0,0.7)",
                }}>
                    {/* header */}
                    <div style={{
                        height: 48, borderBottom: "1px solid rgba(255,255,255,0.06)",
                        display: "flex", alignItems: "center", padding: "0 16px", gap: 8,
                    }}>
                        <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57" }} />
                        <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#febc2e" }} />
                        <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#28c840" }} />
                        <span style={{ marginLeft: 12, color: "rgba(255,255,255,0.35)", fontSize: 13 }}>AI Image Generator</span>
                    </div>

                    {/* messages */}
                    <div style={{
                        flex: 1, padding: 20, display: "flex", flexDirection: "column",
                        gap: 12, overflowY: "hidden",
                        transform: `translateY(${interpolate(frame, [0, 50, 100], [0, 0, -40], { extrapolateRight: "clamp" })}px)`,
                    }}>
                        {/* previous AI response (model.png from Scene 1) */}
                        {frame >= 3 && (
                            <div style={{ alignSelf: "flex-start", maxWidth: "55%", opacity: msg1Scale, transform: `scale(${msg1Scale})` }}>
                                <div style={{ padding: 8, borderRadius: "16px 16px 16px 4px", background: "rgba(255,255,255,0.06)" }}>
                                    <Img src={staticFile("man-with-cat/man.png")} style={{ width: 240, height: 170, objectFit: "contain", background: "rgba(0,0,0,0.3)", borderRadius: 10 }} />
                                    <div style={{ padding: "6px 4px 2px", color: "rgba(255,255,255,0.35)", fontSize: 12 }}>Here's your portrait.</div>
                                </div>
                            </div>
                        )}

                        {/* User iteration: "Make it warmer…" */}
                        {frame >= 15 && (
                            <div style={{ alignSelf: "flex-end", maxWidth: "70%", opacity: msg2Scale, transform: `scale(${msg2Scale})` }}>
                                <div style={{
                                    padding: "12px 18px", borderRadius: "16px 16px 4px 16px",
                                    background: "linear-gradient(135deg, #3b82f6, #2563eb)",
                                    color: "white", fontSize: 15, lineHeight: 1.5,
                                }}>
                                    Make the background warmer, add golden chandeliers
                                </div>
                            </div>
                        )}

                        {/* AI responds with DIFFERENT image */}
                        {frame >= 50 && (
                            <div style={{ alignSelf: "flex-start", maxWidth: "55%", opacity: msg3Scale, transform: `scale(${msg3Scale})` }}>
                                <div style={{ padding: 8, borderRadius: "16px 16px 16px 4px", background: "rgba(255,255,255,0.06)" }}>
                                    <Img src={staticFile("man-with-cat/nanobanana output man with cat.jpeg")} style={{ width: 240, height: 170, objectFit: "contain", background: "rgba(0,0,0,0.3)", borderRadius: 10 }} />
                                    <div style={{ padding: "6px 4px 2px", color: "rgba(255,255,255,0.35)", fontSize: 12 }}>Here's the updated version.</div>
                                </div>
                            </div>
                        )}

                        {/* User frustrated: "That's not what I wanted" */}
                        {frame >= 72 && (
                            <div style={{ alignSelf: "flex-end", maxWidth: "70%", opacity: msg4Scale, transform: `scale(${msg4Scale})` }}>
                                <div style={{
                                    padding: "12px 18px", borderRadius: "16px 16px 4px 16px",
                                    background: "linear-gradient(135deg, #3b82f6, #2563eb)",
                                    color: "white", fontSize: 15, lineHeight: 1.5,
                                }}>
                                    That's completely different! Keep the original pose
                                </div>
                            </div>
                        )}

                        {/* AI shows yet another variation */}
                        {frame >= 100 && (
                            <div style={{ alignSelf: "flex-start", maxWidth: "55%", opacity: msg5Scale, transform: `scale(${msg5Scale})` }}>
                                <div style={{ padding: 8, borderRadius: "16px 16px 16px 4px", background: "rgba(255,255,255,0.06)" }}>
                                    <Img src={staticFile("man-with-cat/nanano banana man with cat last frame.png")} style={{ width: 240, height: 170, objectFit: "contain", background: "rgba(0,0,0,0.3)", borderRadius: 10 }} />
                                    {/* download button */}
                                    <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 4px", opacity: downloadOpacity, transform: `scale(${downloadPulse})` }}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3b82f6" strokeWidth="2">
                                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                                        </svg>
                                        <span style={{ color: "#3b82f6", fontSize: 12, fontWeight: 600 }}>Download</span>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* input bar */}
                    <div style={{ height: 56, borderTop: "1px solid rgba(255,255,255,0.06)", padding: 10, display: "flex", gap: 8 }}>
                        <div style={{ flex: 1, background: "rgba(255,255,255,0.04)", borderRadius: 10, display: "flex", alignItems: "center", padding: "0 14px", color: "rgba(255,255,255,0.2)", fontSize: 13 }}>
                            Type your instructions…
                        </div>
                        <div style={{ width: 36, height: 36, borderRadius: 8, background: "#3b82f6", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" /></svg>
                        </div>
                    </div>
                </div>

                {/* loop indicator */}
                <div style={{ position: "absolute", right: 160, top: "50%", transform: `translateY(-50%) rotate(${loopRot}deg)`, opacity: loopOp }}>
                    <svg width="70" height="70" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5">
                        <path d="M17 1l4 4-4 4" /><path d="M3 11V9a4 4 0 0 1 4-4h14" />
                        <path d="M7 23l-4-4 4-4" /><path d="M21 13v2a4 4 0 0 1-4 4H3" />
                    </svg>
                </div>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};
