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
 * Scene 7 — "OpenCanvas Reveal" (frames 1303-1518 global, 215 local, ~7.2s)
 * SRT: "Open canvas approaches this differently.
 *       Instead of typing everything into a chat, open Canvas lets
 *       you design the process visually."
 *
 * Visual: Blue glow → Logo reveal → Actual OpenCanvas dashboard UI
 *         slides in showing sidebar + canvas grid + "Design Visually"
 */

/* sidebar node items matching the real OpenCanvas UI */
const INPUT_NODES = [
    { label: "Prompt", desc: "Enter text or prompts", color: "#22c55e" },
    { label: "Image Upload", desc: "Upload images", color: "#a855f7" },
    { label: "Video Upload", desc: "Upload video files", color: "#6b7280" },
    { label: "Sticky Note", desc: "Add notes to canvas", color: "#f59e0b" },
];

const MEDIA_TOOLS = [
    { label: "Image Describer", desc: "Analyze images" },
    { label: "Video Describer", desc: "Analyze videos" },
    { label: "Extract Video Frame", desc: "Get frames" },
];

export const Scene7: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    /* glow builds from center */
    const glowScale = interpolate(frame, [0, 40], [0.2, 1.4], { extrapolateRight: "clamp" });
    const glowOp = interpolate(frame, [0, 30, 70, 90], [0, 0.6, 0.6, 0.15], { extrapolateRight: "clamp" });

    /* logo + title */
    const logoScale = spring({ frame: frame - 15, fps, config: { damping: 16 } });
    const logoOp = interpolate(frame, [15, 35], [0, 1], { extrapolateRight: "clamp" });

    /* logo moves up and shrinks */
    const logoY = interpolate(frame, [60, 90], [0, -260], { extrapolateRight: "clamp" });
    const logoShrink = interpolate(frame, [60, 90], [1, 0.5], { extrapolateRight: "clamp" });

    /* dashboard UI slides up */
    const dashOp = interpolate(frame, [80, 105], [0, 1], { extrapolateRight: "clamp" });
    const dashY = interpolate(frame, [80, 105], [80, 0], { extrapolateRight: "clamp" });

    /* sidebar items stagger */
    const sidebarItemDelay = (i: number) => 100 + i * 6;

    /* "Design Visually" text */
    const designOp = interpolate(frame, [130, 155], [0, 1], { extrapolateRight: "clamp" });
    const designScale = spring({ frame: frame - 130, fps, config: { stiffness: 180, damping: 14 } });

    /* dot grid */
    const gridOp = interpolate(frame, [85, 115], [0, 0.25], { extrapolateRight: "clamp" });

    return (
        <AbsoluteFill style={{ fontFamily: "'Inter', sans-serif" }}>
            <NoiseBackground />

            {/* blue glow */}
            <div style={{
                position: "absolute", top: "50%", left: "50%", width: 1000, height: 1000,
                transform: `translate(-50%,-50%) scale(${glowScale})`,
                background: "radial-gradient(circle, rgba(59,130,246,0.25) 0%, transparent 70%)",
                filter: "blur(80px)", opacity: glowOp,
            }} />

            {/* ── Logo + Title (centered, then moves up) ── */}
            <AbsoluteFill style={{
                display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
                transform: `translateY(${logoY}px) scale(${logoShrink})`, opacity: logoOp,
            }}>
                <div style={{ display: "flex", alignItems: "center", gap: 20, transform: `scale(${logoScale})` }}>
                    <Img src={staticFile("logo.png")} style={{ width: 80, height: 80, borderRadius: 20 }} />
                    <span style={{ fontSize: 72, fontWeight: 700, color: "white", letterSpacing: -2 }}>OpenCanvas</span>
                </div>
                {frame < 80 && (
                    <div style={{
                        marginTop: 20, fontSize: 28, color: "rgba(255,255,255,0.5)",
                        fontWeight: 300, letterSpacing: 1,
                        opacity: interpolate(frame, [40, 60], [0, 1], { extrapolateRight: "clamp" }),
                    }}>
                        Approaches this differently.
                    </div>
                )}
            </AbsoluteFill>

            {/* ── OpenCanvas Dashboard UI ── */}
            <AbsoluteFill style={{
                opacity: dashOp, transform: `translateY(${dashY}px)`,
                display: "flex", justifyContent: "center", alignItems: "center",
            }}>
                <div style={{
                    width: 1400, height: 720,
                    background: "rgba(10,10,10,0.98)", borderRadius: 16,
                    border: "1px solid rgba(255,255,255,0.08)",
                    boxShadow: "0 40px 100px rgba(0,0,0,0.6)",
                    display: "flex", overflow: "hidden",
                }}>
                    {/* ── Sidebar ── */}
                    <div style={{
                        width: 280, borderRight: "1px solid rgba(255,255,255,0.06)",
                        display: "flex", flexDirection: "column", padding: "16px 12px", gap: 12,
                        background: "rgba(15,15,15,0.98)",
                    }}>
                        {/* search */}
                        <div style={{
                            padding: "10px 14px", borderRadius: 10,
                            background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.06)",
                            color: "rgba(255,255,255,0.2)", fontSize: 13,
                        }}>
                            Search nodes...
                        </div>

                        {/* filters */}
                        <div style={{ display: "flex", gap: 6 }}>
                            <div style={{ padding: "5px 10px", borderRadius: 6, background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.3)", fontSize: 11, fontWeight: 500 }}>
                                FROM Any
                            </div>
                            <div style={{ padding: "5px 10px", borderRadius: 6, background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.3)", fontSize: 11, fontWeight: 500 }}>
                                TO Any
                            </div>
                        </div>

                        {/* INPUT NODES section */}
                        <div style={{ marginTop: 8, fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.25)", letterSpacing: 1.5, textTransform: "uppercase" }}>
                            Input Nodes
                        </div>

                        {INPUT_NODES.map((node, i) => {
                            const itemOp = interpolate(frame, [sidebarItemDelay(i), sidebarItemDelay(i) + 12], [0, 1], { extrapolateRight: "clamp" });
                            const itemX = interpolate(frame, [sidebarItemDelay(i), sidebarItemDelay(i) + 12], [-20, 0], { extrapolateRight: "clamp" });
                            return (
                                <div key={node.label} style={{
                                    display: "flex", alignItems: "center", gap: 10,
                                    padding: "8px 10px", borderRadius: 8,
                                    background: "rgba(255,255,255,0.02)",
                                    opacity: itemOp, transform: `translateX(${itemX}px)`,
                                }}>
                                    <div style={{ width: 28, height: 28, borderRadius: 6, background: `${node.color}22`, border: `1.5px solid ${node.color}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                        <div style={{ width: 8, height: 8, borderRadius: 2, background: node.color }} />
                                    </div>
                                    <div>
                                        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", fontWeight: 500 }}>{node.label}</div>
                                        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.25)" }}>{node.desc}</div>
                                    </div>
                                </div>
                            );
                        })}

                        {/* MEDIA TOOLS section */}
                        <div style={{ marginTop: 12, fontSize: 10, fontWeight: 700, color: "rgba(255,255,255,0.25)", letterSpacing: 1.5, textTransform: "uppercase" }}>
                            Media Tools
                        </div>

                        {MEDIA_TOOLS.map((tool, i) => {
                            const idx = INPUT_NODES.length + i;
                            const itemOp = interpolate(frame, [sidebarItemDelay(idx), sidebarItemDelay(idx) + 12], [0, 1], { extrapolateRight: "clamp" });
                            return (
                                <div key={tool.label} style={{
                                    display: "flex", alignItems: "center", gap: 10,
                                    padding: "8px 10px", borderRadius: 8,
                                    opacity: itemOp,
                                }}>
                                    <div style={{ width: 28, height: 28, borderRadius: 6, background: "rgba(59,130,246,0.1)", border: "1.5px solid rgba(59,130,246,0.3)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" strokeWidth="2">
                                            <rect x="3" y="3" width="18" height="18" rx="2" />
                                            <path d="M9 9h6v6H9z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", fontWeight: 500 }}>{tool.label}</div>
                                        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.2)" }}>{tool.desc}</div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* ── Canvas area ── */}
                    <div style={{ flex: 1, position: "relative" }}>
                        {/* top bar */}
                        <div style={{
                            height: 48, borderBottom: "1px solid rgba(255,255,255,0.06)",
                            display: "flex", alignItems: "center", padding: "0 20px",
                        }}>
                            <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, fontWeight: 500 }}>
                                My Workflow
                            </span>
                            <div style={{ flex: 1 }} />
                            <div style={{ display: "flex", gap: 8 }}>
                                <div style={{ padding: "5px 14px", borderRadius: 6, background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.4)", fontSize: 12 }}>Share</div>
                                <div style={{ padding: "5px 14px", borderRadius: 6, background: "rgba(59,130,246,0.2)", color: "#93c5fd", fontSize: 12 }}>Export</div>
                            </div>
                        </div>

                        {/* dot grid canvas */}
                        <div style={{
                            position: "absolute", top: 48, left: 0, right: 0, bottom: 0,
                            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)",
                            backgroundSize: "32px 32px", opacity: gridOp,
                        }} />

                        {/* center text on canvas */}
                        <div style={{
                            position: "absolute", top: "50%", left: "50%",
                            transform: `translate(-50%, -50%) scale(${designScale})`,
                            opacity: designOp, textAlign: "center",
                        }}>
                            <div style={{ fontSize: 48, fontWeight: 700, color: "#3b82f6", textShadow: "0 0 50px rgba(59,130,246,0.4)" }}>
                                Design the Process Visually
                            </div>
                            <div style={{ marginTop: 16, fontSize: 20, color: "rgba(255,255,255,0.35)", fontWeight: 300 }}>
                                Drag nodes. Connect blocks. See the flow.
                            </div>
                        </div>

                        {/* bottom toolbar */}
                        <div style={{
                            position: "absolute", bottom: 16, left: "50%", transform: "translateX(-50%)",
                            display: "flex", gap: 4, padding: "6px 10px", borderRadius: 10,
                            background: "rgba(20,20,20,0.9)", border: "1px solid rgba(255,255,255,0.06)",
                            opacity: interpolate(frame, [140, 160], [0, 0.6], { extrapolateRight: "clamp" }),
                        }}>
                            {["⊞", "◎", "↗", "⚡", "⊕"].map((icon, i) => (
                                <div key={i} style={{
                                    width: 32, height: 32, borderRadius: 6,
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    color: "rgba(255,255,255,0.3)", fontSize: 16,
                                    background: i === 0 ? "rgba(59,130,246,0.15)" : "transparent",
                                }}>
                                    {icon}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};
