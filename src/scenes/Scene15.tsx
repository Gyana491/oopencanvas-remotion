import React from "react";
import {
    AbsoluteFill,
    useCurrentFrame,
    interpolate,
    spring,
    useVideoConfig,
    staticFile,
    Img,
    Sequence,
    Video,
} from "remotion";
import { loadFont } from "@remotion/google-fonts/DMSans";
import { NoiseBackground } from "../components/NoiseBackground";

const { fontFamily: dmSans } = loadFont();

/**
 * Scene 15 — "Iterate, Share & Systems" (frames 2784-3048 global, 264 local, ~8.8s)
 * SRT: "You can iterate on, reuse, evolve, and share.
 *       You're not just creating outputs anymore, you're building systems for creativity."
 *
 * Visual: Phase 1 (0-125) — Dashboard showing workflow versioning (V1→V2→V3)
 *         with real images, undo/redo highlight, action words.
 *         Phase 2 (125-264) — Crossfade to Build Systems .mp4 video at same
 *         size as dashboard (1500×740). Not inside dashboard — standalone video.
 */

const SIDEBAR_WIDTH = 220;
const CANVAS_OFFSET_Y = 44;

const SIDEBAR_INPUT_NODES = [
    { label: "Prompt", desc: "Enter text or prompts", color: "#22c55e", icon: "T" },
    { label: "Image Upload", desc: "Upload images", color: "#a855f7", icon: "▲" },
    { label: "Video Upload", desc: "Upload videos", color: "#6b7280", icon: "▶" },
    { label: "Sticky Note", desc: "A freeform note", color: "#f59e0b", icon: "■" },
];

const SIDEBAR_AI_TOOLS = [
    { label: "Nano Banana", desc: "Image generation", color: "#3b82f6", icon: "✦" },
    { label: "Prompt Enhancer", desc: "Improve prompts", color: "#8b5cf6", icon: "✦" },
    { label: "Veo 3.1", desc: "Video generation", color: "#ec4899", icon: "◉" },
    { label: "Image Compositor", desc: "Combine images", color: "#10b981", icon: "▣" },
];

/* Version workflows — showing iteration */
const VERSIONS: Array<{
    id: string; x: number; y: number; label: string; color: string;
    delay: number; image: string; subLabel: string;
}> = [
        {
            id: "v1", x: 60, y: 130, label: "V1 — First Try", color: "#3b82f6", delay: 10,
            image: "man-with-cat/man.png", subLabel: "Base image"
        },
        {
            id: "v2", x: 60, y: 310, label: "V2 — With Cat", color: "#06b6d4", delay: 35,
            image: "man-with-cat/nano banana man with cat first frame generated image.png", subLabel: "Added cat via Nano Banana"
        },
        {
            id: "v3", x: 60, y: 490, label: "V3 — Final", color: "#0ea5e9", delay: 55,
            image: "man-with-cat/nanobanana output man with cat.jpeg", subLabel: "Refined composition"
        },
    ];

/* Shared/reused workflow node */
const SHARED_NODE = {
    id: "shared", x: 380, y: 250, label: "Shared: Outfit Pipeline", color: "#8b5cf6", delay: 75,
    image: "tryon/the model wearing the glass and the clothes.png"
};

export const Scene15: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const dashOp = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" });
    const gridOp = interpolate(frame, [8, 20], [0, 0.2], { extrapolateRight: "clamp" });

    /* Undo/redo highlight on toolbar (phase 1) */
    const undoHighlight = interpolate(frame, [85, 90, 100, 105], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const redoHighlight = interpolate(frame, [100, 105, 115, 120], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

    /* Action words (phase 1) — fade out before phase 2 */
    const ACTIONS = [
        { text: "Iterate", frame: 15, x: 290, y: 150, color: "#22d3ee" },
        { text: "Reuse", frame: 45, x: 340, y: 350, color: "#a78bfa" },
        { text: "Evolve", frame: 65, x: 290, y: 500, color: "#34d399" },
        { text: "Share", frame: 80, x: 420, y: 430, color: "#f472b6" },
    ];

    /* Phase transitions */
    const dashFadeOut = interpolate(frame, [118, 135], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const videoFadeIn = interpolate(frame, [125, 142], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

    /* Text below video */
    const textOp = interpolate(frame, [155, 175], [0, 1], { extrapolateRight: "clamp" });
    const textY = interpolate(frame, [155, 175], [12, 0], { extrapolateRight: "clamp" });

    return (
        <AbsoluteFill style={{ fontFamily: dmSans }}>
            <NoiseBackground />

            {/* ═══ PHASE 1: Dashboard with version iteration ═══ */}
            <AbsoluteFill style={{ opacity: dashOp * dashFadeOut }}>
                <div style={{
                    position: "absolute", top: "50%", left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 1500, height: 740,
                    borderRadius: 18, overflow: "hidden",
                    background: "rgba(10,10,10,0.98)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    boxShadow: "0 40px 120px rgba(0,0,0,0.6)",
                    display: "flex",
                }}>
                    {/* Sidebar */}
                    <div style={{
                        width: SIDEBAR_WIDTH, borderRight: "1px solid rgba(255,255,255,0.06)",
                        padding: "14px 10px", display: "flex", flexDirection: "column", gap: 4,
                        background: "rgba(15,15,15,0.98)", flexShrink: 0,
                    }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "8px 12px", borderRadius: 8, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)" }}>
                            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.15)" }}>🔍</span>
                            <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 12 }}>Search nodes...</span>
                        </div>
                        <div style={{ display: "flex", gap: 5, marginBottom: 2 }}>
                            <div style={{ padding: "4px 8px", borderRadius: 5, background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.25)", fontSize: 10 }}>FROM Any</div>
                            <div style={{ padding: "4px 8px", borderRadius: 5, background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.25)", fontSize: 10 }}>TO Any</div>
                        </div>
                        <div style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.2)", letterSpacing: 1.5, textTransform: "uppercase", marginTop: 4 }}>Input Nodes</div>
                        {SIDEBAR_INPUT_NODES.map((n) => (
                            <div key={n.label} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 8px", borderRadius: 7, background: "rgba(255,255,255,0.02)" }}>
                                <div style={{ width: 28, height: 28, borderRadius: 6, background: `${n.color}18`, border: `1.5px solid ${n.color}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: n.color, fontWeight: 700 }}>{n.icon}</div>
                                <div><span style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", fontWeight: 600, display: "block" }}>{n.label}</span><span style={{ fontSize: 8, color: "rgba(255,255,255,0.2)" }}>{n.desc}</span></div>
                            </div>
                        ))}
                        <div style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.2)", letterSpacing: 1.5, textTransform: "uppercase", marginTop: 8 }}>AI Tools</div>
                        {SIDEBAR_AI_TOOLS.map((t) => (
                            <div key={t.label} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 8px", borderRadius: 7 }}>
                                <div style={{ width: 28, height: 28, borderRadius: 6, background: `${t.color}12`, border: `1.5px solid ${t.color}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: t.color }}>{t.icon}</div>
                                <div><span style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", fontWeight: 500, display: "block" }}>{t.label}</span><span style={{ fontSize: 8, color: "rgba(255,255,255,0.15)" }}>{t.desc}</span></div>
                            </div>
                        ))}
                    </div>

                    {/* Canvas */}
                    <div style={{ flex: 1, position: "relative" }}>
                        {/* Top bar */}
                        <div style={{ height: CANVAS_OFFSET_Y, borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", padding: "0 16px" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                <Img src={staticFile("logo.png")} style={{ width: 20, height: 20, borderRadius: 4, objectFit: "contain" }} />
                                <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, fontWeight: 500 }}>Building Creative Systems</span>
                                <span style={{ fontSize: 11, color: "rgba(255,255,255,0.15)" }}>✏️</span>
                            </div>
                            <div style={{ flex: 1 }} />
                            <div style={{ display: "flex", gap: 8 }}>
                                <div style={{ padding: "5px 14px", borderRadius: 6, background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.4)", fontSize: 12, display: "flex", alignItems: "center", gap: 5 }}><span style={{ fontSize: 10 }}>↗</span> Share</div>
                                <div style={{ padding: "5px 14px", borderRadius: 6, background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.4)", fontSize: 12, display: "flex", alignItems: "center", gap: 5 }}><span style={{ fontSize: 10 }}>↓</span> Export</div>
                            </div>
                        </div>

                        {/* Grid */}
                        <div style={{ position: "absolute", top: CANVAS_OFFSET_Y, left: 0, right: 0, bottom: 0, backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)", backgroundSize: "24px 24px", opacity: gridOp }} />

                        {/* Canvas content */}
                        <div style={{ position: "absolute", top: CANVAS_OFFSET_Y, left: 0, right: 0, bottom: 0 }}>

                            {/* Version iteration edges */}
                            <svg style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", overflow: "visible", pointerEvents: "none" }}>
                                {frame > 40 && <path d={`M 210 ${195 + 65} L 210 310`} stroke="rgba(6,182,212,0.4)" strokeWidth={2} fill="none" strokeDasharray="4,4" opacity={interpolate(frame, [40, 48], [0, 0.8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />}
                                {frame > 60 && <path d={`M 210 ${375 + 65} L 210 490`} stroke="rgba(14,165,233,0.4)" strokeWidth={2} fill="none" strokeDasharray="4,4" opacity={interpolate(frame, [60, 68], [0, 0.8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />}
                                {frame > 78 && <path d="M 210 375 C 300 375, 320 315, 380 315" stroke="rgba(139,92,246,0.4)" strokeWidth={2} fill="none" strokeDasharray="5,5" opacity={interpolate(frame, [78, 86], [0, 0.8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />}
                            </svg>

                            {/* Version workflow cards */}
                            {VERSIONS.map((v) => {
                                const vs = spring({ frame: frame - v.delay, fps, config: { damping: 14, stiffness: 160 } });
                                const vOp = interpolate(frame, [v.delay, v.delay + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
                                return (
                                    <div key={v.id} style={{
                                        position: "absolute", left: v.x, top: v.y,
                                        width: 155, height: 130,
                                        background: "rgba(18,18,18,0.96)", borderRadius: 10,
                                        border: `1px solid ${v.color}50`,
                                        transform: `scale(${vs})`, opacity: vOp,
                                        boxShadow: `0 6px 24px rgba(0,0,0,0.5), 0 0 15px ${v.color}15`,
                                        overflow: "hidden", display: "flex", flexDirection: "column",
                                    }}>
                                        <div style={{ height: 22, background: `${v.color}cc`, flexShrink: 0, display: "flex", alignItems: "center", padding: "0 8px", fontSize: 8, fontWeight: 700, color: "rgba(0,0,0,0.8)" }}>{v.label}</div>
                                        <Img src={staticFile(v.image)} style={{ flex: 1, width: "100%", objectFit: "cover" }} />
                                        <div style={{ padding: "3px 8px", fontSize: 7, color: "rgba(255,255,255,0.3)", background: "rgba(0,0,0,0.3)" }}>{v.subLabel}</div>
                                    </div>
                                );
                            })}

                            {/* Shared workflow node */}
                            {frame > SHARED_NODE.delay && (
                                <div style={{
                                    position: "absolute", left: SHARED_NODE.x, top: SHARED_NODE.y,
                                    width: 155, height: 140,
                                    background: "rgba(18,18,18,0.96)", borderRadius: 10,
                                    border: `2px solid ${SHARED_NODE.color}60`,
                                    transform: `scale(${spring({ frame: frame - SHARED_NODE.delay, fps, config: { damping: 14, stiffness: 160 } })})`,
                                    opacity: interpolate(frame, [SHARED_NODE.delay, SHARED_NODE.delay + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                                    boxShadow: `0 6px 24px rgba(0,0,0,0.5), 0 0 20px ${SHARED_NODE.color}20`,
                                    overflow: "hidden", display: "flex", flexDirection: "column",
                                }}>
                                    <div style={{ height: 22, background: `${SHARED_NODE.color}cc`, flexShrink: 0, display: "flex", alignItems: "center", padding: "0 8px", gap: 4, fontSize: 8, fontWeight: 700, color: "rgba(0,0,0,0.8)" }}>
                                        <span style={{ fontSize: 7 }}>↗</span>{SHARED_NODE.label}
                                    </div>
                                    <Img src={staticFile(SHARED_NODE.image)} style={{ flex: 1, width: "100%", objectFit: "cover" }} />
                                </div>
                            )}

                            {/* Action words (phase 1) */}
                            {ACTIONS.map((action, i) => {
                                const aOp = interpolate(frame, [action.frame, action.frame + 12], [0, 1], { extrapolateRight: "clamp" });
                                const fadeOut = frame < 110 ? 1 : interpolate(frame, [110, 125], [1, 0], { extrapolateRight: "clamp" });
                                return (
                                    <div key={i} style={{
                                        position: "absolute", left: action.x, top: action.y,
                                        color: action.color, fontSize: 16, fontWeight: 700,
                                        opacity: aOp * fadeOut,
                                        textShadow: `0 0 20px ${action.color}66`,
                                    }}>{action.text}</div>
                                );
                            })}
                        </div>

                        {/* Bottom toolbar with undo/redo highlight */}
                        <div style={{ position: "absolute", bottom: 14, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 3, padding: "5px 8px", background: "rgba(30,30,30,0.95)", borderRadius: 10, border: "1px solid rgba(255,255,255,0.08)", zIndex: 5 }}>
                            {["＋", "—", "⤢", "🔒", "▸", "⟳"].map((icon, i) => (
                                <div key={i} style={{ width: 28, height: 28, borderRadius: 5, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "rgba(255,255,255,0.25)" }}>{icon}</div>
                            ))}
                            <div style={{ width: 28, height: 28, borderRadius: 5, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: undoHighlight > 0.5 ? "#22d3ee" : "rgba(255,255,255,0.25)", background: undoHighlight > 0.5 ? "rgba(34,211,238,0.15)" : "transparent" }}>↩</div>
                            <div style={{ width: 28, height: 28, borderRadius: 5, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: redoHighlight > 0.5 ? "#22d3ee" : "rgba(255,255,255,0.25)", background: redoHighlight > 0.5 ? "rgba(34,211,238,0.15)" : "transparent" }}>↪</div>
                            <div style={{ width: 28, height: 28, borderRadius: 5, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#ec4899", background: "rgba(236,72,153,0.2)" }}>✦</div>
                        </div>
                    </div>
                </div>
            </AbsoluteFill>

            {/* ═══ PHASE 2: Build Systems video ═══ */}
            {frame >= 120 && (
                <AbsoluteFill style={{ opacity: videoFadeIn }}>
                    <Sequence from={125} durationInFrames={139}>
                        <AbsoluteFill style={{
                            display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                            <div style={{
                                width: 1500, height: 740,
                                borderRadius: 18, overflow: "hidden",
                                boxShadow: "0 40px 120px rgba(0,0,0,0.6)",
                                border: "1px solid rgba(255,255,255,0.08)",
                            }}>
                                <Video
                                    src={staticFile("Build Systems .mp4")}
                                    volume={0}
                                    style={{
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                    }}
                                />
                            </div>
                        </AbsoluteFill>
                    </Sequence>
                </AbsoluteFill>
            )}

            {/* ═══ TEXT OVERLAY — below the video/dashboard ═══ */}
            <div style={{
                position: "absolute",
                bottom: 28,
                left: 0, right: 0,
                display: "flex", flexDirection: "column", alignItems: "center",
                pointerEvents: "none",
                opacity: textOp,
                transform: `translateY(${textY}px)`,
            }}>
                <div style={{
                    fontSize: 32,
                    fontWeight: 500,
                    color: "rgba(255,255,255,0.85)",
                    letterSpacing: -0.3,
                    fontFamily: dmSans,
                }}>
                    Building Systems for <span style={{ color: "#818cf8", fontWeight: 600 }}>Creativity</span>
                </div>
            </div>
        </AbsoluteFill>
    );
};
