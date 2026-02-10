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
 * Scene 15 — "Iterate, Share & Systems" (frames 2784-3048 global, 264 local, ~8.8s)
 * SRT: "You can iterate on, reuse, evolve, and share.
 *       You're not just creating outputs anymore, you're building systems for creativity."
 *
 * Visual: Dashboard showing workflow duplication/versioning (0-140),
 *         then system emergence with interconnected workflows (140-264)
 */

const SIDEBAR_INPUT_NODES = [
    { label: "Prompt", color: "#22c55e", icon: "T" },
    { label: "Image Upload", color: "#a855f7", icon: "▲" },
    { label: "Video Upload", color: "#6b7280", icon: "▶" },
    { label: "Sticky Note", color: "#f59e0b", icon: "■" },
];

const SIDEBAR_MEDIA_TOOLS = [
    { label: "Nano Banana", color: "#3b82f6", icon: "✦" },
    { label: "Veo 3.1 Generate", color: "#ec4899", icon: "◉" },
    { label: "Image Describer", color: "#60a5fa", icon: "◎" },
    { label: "Extract Frame", color: "#60a5fa", icon: "▣" },
];

const SIDEBAR_WIDTH = 220;
const CANVAS_OFFSET_Y = 44;

/* Original workflow */
const ORIGINAL_WORKFLOW = [
    { x: 200, y: 150, w: 130, h: 80, label: "V1", color: "#3b82f6" },
];

/* Duplicated versions showing iteration */
const VERSION_WORKFLOWS = [
    { x: 200, y: 270, w: 130, h: 80, label: "V2", color: "#06b6d4", delay: 35 },
    { x: 200, y: 390, w: 130, h: 80, label: "V3", color: "#0ea5e9", delay: 50 },
    { x: 500, y: 210, w: 130, h: 80, label: "Shared", color: "#8b5cf6", delay: 70 },
];

/* System nodes appearing in phase 2 */
const SYSTEM_NODES = [
    { x: 800, y: 160, w: 140, h: 85, label: "System A", color: "#10b981", delay: 150 },
    { x: 800, y: 320, w: 140, h: 85, label: "System B", color: "#14b8a6", delay: 165 },
    { x: 1050, y: 240, w: 150, h: 95, label: "Meta Flow", color: "#6366f1", delay: 185 },
];

/* Action words */
const ACTIONS = [
    { text: "Iterate", frame: 20, x: 100, y: 80, color: "#22d3ee" },
    { text: "Reuse", frame: 50, x: 500, y: 140, color: "#a78bfa" },
    { text: "Evolve", frame: 80, x: 100, y: 500, color: "#34d399" },
    { text: "Share", frame: 100, x: 500, y: 340, color: "#f472b6" },
];

export const Scene15: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const dashOp = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
    const gridOp = interpolate(frame, [10, 25], [0, 0.25], { extrapolateRight: "clamp" });

    /* Original workflow appears */
    const origSpring = spring({ frame: frame - 15, fps, config: { damping: 14 } });

    /* System phase */
    const systemZoom = interpolate(frame, [140, 180], [1, 0.75], { extrapolateRight: "clamp" });
    const systemGridOp = interpolate(frame, [140, 160], [0.25, 0.35], { extrapolateRight: "clamp" });

    /* Meta-connections phase 2 */
    const metaEdgeOp = interpolate(frame, [200, 230], [0, 1], { extrapolateRight: "clamp" });

    /* Final text */
    const finalTextOp = interpolate(frame, [235, 255], [0, 1], { extrapolateRight: "clamp" });

    return (
        <AbsoluteFill style={{ fontFamily: "'Inter', sans-serif" }}>
            <NoiseBackground />

            <AbsoluteFill style={{ opacity: dashOp }}>
                <div style={{
                    position: "absolute", top: "50%", left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 1500, height: 740,
                    borderRadius: 18, overflow: "hidden",
                    background: "rgba(10,10,10,0.98)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    boxShadow: "0 40px 120px rgba(0,0,0,0.6), 0 0 80px rgba(59,130,246,0.06)",
                    display: "flex",
                }}>
                    {/* Sidebar */}
                    <div style={{
                        width: SIDEBAR_WIDTH, borderRight: "1px solid rgba(255,255,255,0.06)",
                        padding: "14px 10px", display: "flex", flexDirection: "column", gap: 6,
                        background: "rgba(15,15,15,0.98)", flexShrink: 0,
                    }}>
                        <div style={{
                            padding: "8px 12px", borderRadius: 8,
                            background: "rgba(255,255,255,0.04)",
                            border: "1px solid rgba(255,255,255,0.06)",
                            color: "rgba(255,255,255,0.2)", fontSize: 12,
                        }}>Search nodes...</div>

                        <div style={{ display: "flex", gap: 5, marginBottom: 4 }}>
                            <div style={{ padding: "4px 8px", borderRadius: 5, background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.25)", fontSize: 10, fontWeight: 500 }}>FROM Any</div>
                            <div style={{ padding: "4px 8px", borderRadius: 5, background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.25)", fontSize: 10, fontWeight: 500 }}>TO Any</div>
                        </div>

                        <div style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.2)", letterSpacing: 1.5, textTransform: "uppercase", marginTop: 4, marginBottom: 2 }}>Input Nodes</div>
                        {SIDEBAR_INPUT_NODES.map((node) => (
                            <div key={node.label} style={{
                                display: "flex", alignItems: "center", gap: 8,
                                padding: "6px 8px", borderRadius: 7,
                                background: "rgba(255,255,255,0.02)",
                            }}>
                                <div style={{
                                    width: 24, height: 24, borderRadius: 5,
                                    background: `${node.color}22`, border: `1.5px solid ${node.color}`,
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    fontSize: 10, color: node.color, fontWeight: 700,
                                }}>{node.icon}</div>
                                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.55)", fontWeight: 500 }}>{node.label}</span>
                            </div>
                        ))}

                        <div style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.2)", letterSpacing: 1.5, textTransform: "uppercase", marginTop: 10, marginBottom: 2 }}>AI Models & Tools</div>
                        {SIDEBAR_MEDIA_TOOLS.map((tool) => (
                            <div key={tool.label} style={{
                                display: "flex", alignItems: "center", gap: 8,
                                padding: "6px 8px", borderRadius: 7,
                            }}>
                                <div style={{
                                    width: 24, height: 24, borderRadius: 5,
                                    background: `${tool.color}15`, border: `1.5px solid ${tool.color}44`,
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    fontSize: 10, color: tool.color,
                                }}>{tool.icon}</div>
                                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", fontWeight: 500 }}>{tool.label}</span>
                            </div>
                        ))}
                    </div>

                    {/* Canvas Area */}
                    <div style={{ flex: 1, position: "relative" }}>
                        {/* Top bar */}
                        <div style={{
                            height: CANVAS_OFFSET_Y, borderBottom: "1px solid rgba(255,255,255,0.06)",
                            display: "flex", alignItems: "center", padding: "0 18px",
                        }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                <Img src={staticFile("logo.png")} style={{ width: 20, height: 20, borderRadius: 4, objectFit: "contain" }} />
                                <span style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, fontWeight: 500 }}>Building Systems</span>
                            </div>
                            <div style={{ flex: 1 }} />
                            <div style={{ display: "flex", gap: 6 }}>
                                <div style={{ padding: "4px 12px", borderRadius: 5, background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.3)", fontSize: 11 }}>Share</div>
                                <div style={{ padding: "4px 12px", borderRadius: 5, background: "rgba(34,197,94,0.2)", color: "#86efac", fontSize: 11 }}>Fork</div>
                            </div>
                        </div>

                        {/* Dot grid */}
                        <div style={{
                            position: "absolute", top: CANVAS_OFFSET_Y, left: 0, right: 0, bottom: 0,
                            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
                            backgroundSize: "28px 28px", opacity: frame < 140 ? gridOp : systemGridOp,
                        }} />

                        {/* Canvas content with system zoom */}
                        <div style={{
                            position: "absolute", top: CANVAS_OFFSET_Y, left: 0, right: 0, bottom: 0,
                            transform: `scale(${systemZoom})`,
                            transformOrigin: "center center",
                        }}>
                            {/* Original workflow */}
                            <div style={{
                                position: "absolute", left: ORIGINAL_WORKFLOW[0].x, top: ORIGINAL_WORKFLOW[0].y,
                                width: ORIGINAL_WORKFLOW[0].w, height: ORIGINAL_WORKFLOW[0].h,
                                background: "rgba(18,18,18,0.95)",
                                borderRadius: 12, border: `1px solid ${ORIGINAL_WORKFLOW[0].color}`,
                                transform: `scale(${origSpring})`,
                                boxShadow: `0 8px 30px rgba(0,0,0,0.5), 0 0 20px ${ORIGINAL_WORKFLOW[0].color}33`,
                            }}>
                                <div style={{
                                    height: 30, background: `${ORIGINAL_WORKFLOW[0].color}cc`,
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    fontSize: 12, fontWeight: 700, color: "rgba(0,0,0,0.85)",
                                }}>
                                    {ORIGINAL_WORKFLOW[0].label}
                                </div>
                            </div>

                            {/* Version workflows (iteration) */}
                            {VERSION_WORKFLOWS.map((wf, i) => {
                                const wfSpring = spring({ frame: frame - wf.delay, fps, config: { damping: 14 } });
                                return (
                                    <div key={i} style={{
                                        position: "absolute", left: wf.x, top: wf.y,
                                        width: wf.w, height: wf.h,
                                        background: "rgba(18,18,18,0.95)",
                                        borderRadius: 12, border: `1px solid ${wf.color}`,
                                        transform: `scale(${wfSpring})`,
                                        boxShadow: `0 8px 30px rgba(0,0,0,0.5), 0 0 20px ${wf.color}33`,
                                    }}>
                                        <div style={{
                                            height: 30, background: `${wf.color}cc`,
                                            display: "flex", alignItems: "center", justifyContent: "center",
                                            fontSize: 12, fontWeight: 700, color: "rgba(0,0,0,0.85)",
                                        }}>
                                            {wf.label}
                                        </div>
                                    </div>
                                );
                            })}

                            {/* System nodes (phase 2) */}
                            {SYSTEM_NODES.map((sys, i) => {
                                const sysSpring = spring({ frame: frame - sys.delay, fps, config: { damping: 14 } });
                                return (
                                    <div key={i} style={{
                                        position: "absolute", left: sys.x, top: sys.y,
                                        width: sys.w, height: sys.h,
                                        background: "rgba(18,18,18,0.95)",
                                        borderRadius: 14, border: `2px solid ${sys.color}`,
                                        transform: `scale(${sysSpring})`,
                                        boxShadow: `0 12px 40px rgba(0,0,0,0.6), 0 0 30px ${sys.color}44`,
                                    }}>
                                        <div style={{
                                            height: 36, background: `${sys.color}dd`,
                                            display: "flex", alignItems: "center", justifyContent: "center",
                                            fontSize: 13, fontWeight: 700, color: "rgba(0,0,0,0.9)",
                                        }}>
                                            {sys.label}
                                        </div>
                                    </div>
                                );
                            })}

                            {/* Iteration edges (phase 1) */}
                            <svg style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", overflow: "visible" }}>
                                {frame > 40 && <path d="M 265 230 L 265 270" stroke="rgba(6,182,212,0.5)" strokeWidth={2} fill="none" />}
                                {frame > 55 && <path d="M 265 350 L 265 390" stroke="rgba(14,165,233,0.5)" strokeWidth={2} fill="none" />}
                                {frame > 75 && <path d="M 330 190 L 500 250" stroke="rgba(139,92,246,0.5)" strokeWidth={2} fill="none" strokeDasharray="5,4" />}

                                {/* Meta connections (phase 2) */}
                                {frame > 200 && (
                                    <>
                                        <path d="M 630 250 L 800 200" stroke={`rgba(16,185,129,${metaEdgeOp * 0.6})`} strokeWidth={3} fill="none" />
                                        <path d="M 630 290 L 800 360" stroke={`rgba(20,184,166,${metaEdgeOp * 0.6})`} strokeWidth={3} fill="none" />
                                        <path d="M 940 200 L 1050 280" stroke={`rgba(99,102,241,${metaEdgeOp * 0.7})`} strokeWidth={3} fill="none" />
                                        <path d="M 940 360 L 1050 320" stroke={`rgba(99,102,241,${metaEdgeOp * 0.7})`} strokeWidth={3} fill="none" />
                                    </>
                                )}
                            </svg>

                            {/* Action word overlays */}
                            {ACTIONS.map((action, i) => {
                                const actionOp = interpolate(frame, [action.frame, action.frame + 15], [0, 1], { extrapolateRight: "clamp" });
                                const fadeOut = frame < 135 ? 1 : interpolate(frame, [135, 145], [1, 0], { extrapolateRight: "clamp" });
                                return (
                                    <div key={i} style={{
                                        position: "absolute", left: action.x, top: action.y,
                                        color: action.color, fontSize: 18, fontWeight: 700,
                                        opacity: actionOp * fadeOut,
                                        textShadow: `0 0 20px ${action.color}88`,
                                    }}>
                                        {action.text}
                                    </div>
                                );
                            })}

                            {/* Final system text */}
                            <div style={{
                                position: "absolute", bottom: 30, left: 0, right: 0,
                                textAlign: "center", opacity: finalTextOp,
                            }}>
                                <div style={{ fontSize: 36, fontWeight: 700, color: "#6366f1", textShadow: "0 0 40px rgba(99,102,241,0.4)" }}>
                                    Building Systems for Creativity
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};
