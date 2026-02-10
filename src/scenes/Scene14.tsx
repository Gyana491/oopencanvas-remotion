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
 * Scene 14 — "Your Space" (frames 2578-2784 global, 206 local, ~6.9s)
 * SRT: "Your visual workflows live inside a space you control.
 *       You can literally see your thinking on the canvas, build processes."
 *
 * Visual: Dashboard canvas zooms out to reveal larger workspace with
 *         multiple workflows — emphasis on visibility and control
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

/* Main workflow in center */
const CENTER_NODES = [
    { x: 450, y: 200, w: 150, h: 90, label: "Prompt", color: "#22c55e", icon: "T" },
    { x: 450, y: 330, w: 150, h: 90, label: "Image", color: "#a855f7", icon: "▲" },
    { x: 700, y: 260, w: 150, h: 110, label: "Generate", color: "#3b82f6", icon: "✦" },
];

/* Additional workflows revealed on zoom-out */
const BACKGROUND_WORKFLOWS = [
    { x: 100, y: 80, w: 140, h: 80, opacity: 0.4 },
    { x: 270, y: 60, w: 140, h: 80, opacity: 0.4 },
    { x: 950, y: 100, w: 140, h: 80, opacity: 0.4 },
    { x: 950, y: 450, w: 140, h: 80, opacity: 0.4 },
    { x: 100, y: 480, w: 140, h: 80, opacity: 0.4 },
    { x: 270, y: 500, w: 140, h: 80, opacity: 0.4 },
];

export const Scene14: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const dashOp = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
    const gridOp = interpolate(frame, [10, 25], [0, 0.25], { extrapolateRight: "clamp" });

    /* Zoom out animation */
    const zoomScale = interpolate(frame, [80, 120], [1, 0.65], { extrapolateRight: "clamp" });
    const bgWorkflowOp = interpolate(frame, [90, 115], [0, 1], { extrapolateRight: "clamp" });

    const textOp1 = interpolate(frame, [140, 160], [0, 1], { extrapolateRight: "clamp" });
    const textOp2 = interpolate(frame, [170, 190], [0, 1], { extrapolateRight: "clamp" });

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
                                <span style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, fontWeight: 500 }}>Your Workspace</span>
                            </div>
                            <div style={{ flex: 1 }} />
                            <div style={{ display: "flex", gap: 6 }}>
                                <div style={{ padding: "4px 12px", borderRadius: 5, background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.3)", fontSize: 11 }}>Share</div>
                                <div style={{ padding: "4px 12px", borderRadius: 5, background: "rgba(59,130,246,0.2)", color: "#93c5fd", fontSize: 11 }}>Export</div>
                            </div>
                        </div>

                        {/* Extended dot grid (reveals more on zoom) */}
                        <div style={{
                            position: "absolute", top: CANVAS_OFFSET_Y, left: -500, right: -500, bottom: -300,
                            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
                            backgroundSize: "28px 28px", opacity: gridOp,
                            transform: `scale(${1 / zoomScale})`,
                            transformOrigin: "center center",
                        }} />

                        {/* Canvas content with zoom */}
                        <div style={{
                            position: "absolute", top: CANVAS_OFFSET_Y, left: 0, right: 0, bottom: 0,
                            transform: `scale(${zoomScale})`,
                            transformOrigin: "center center",
                        }}>
                            {/* Background workflow ghosts */}
                            {BACKGROUND_WORKFLOWS.map((wf, i) => (
                                <div key={i} style={{
                                    position: "absolute", left: wf.x, top: wf.y,
                                    width: wf.w, height: wf.h,
                                    background: "rgba(59,130,246,0.08)",
                                    border: "1px solid rgba(59,130,246,0.2)",
                                    borderRadius: 10,
                                    opacity: bgWorkflowOp * wf.opacity,
                                }} />
                            ))}

                            {/* Center workflow (main focus) */}
                            {CENTER_NODES.map((node, i) => {
                                const nodeSpring = spring({ frame: frame - (15 + i * 12), fps, config: { damping: 14 } });
                                return (
                                    <div key={i} style={{
                                        position: "absolute",
                                        left: node.x, top: node.y,
                                        width: node.w, height: node.h,
                                        background: "rgba(18,18,18,0.95)",
                                        borderRadius: 12,
                                        border: `1px solid ${node.color}44`,
                                        transform: `scale(${nodeSpring})`,
                                        boxShadow: `0 8px 30px rgba(0,0,0,0.5), 0 0 0 1px ${node.color}22`,
                                        overflow: "hidden",
                                    }}>
                                        <div style={{
                                            height: 28, background: `${node.color}cc`,
                                            display: "flex", alignItems: "center", padding: "0 10px", gap: 6,
                                            fontSize: 11, fontWeight: 700, color: "rgba(0,0,0,0.85)",
                                        }}>
                                            <span style={{ fontSize: 10 }}>{node.icon}</span>
                                            {node.label}
                                        </div>
                                    </div>
                                );
                            })}

                            {/* Edges between center nodes */}
                            <svg style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", overflow: "visible" }}>
                                <path d="M 600 245 L 700 310" stroke="rgba(34,211,238,0.4)" strokeWidth={2} fill="none" strokeDasharray="6,5" />
                                <path d="M 600 375 L 700 320" stroke="rgba(34,211,238,0.4)" strokeWidth={2} fill="none" strokeDasharray="6,5" />
                            </svg>
                        </div>

                        {/* Text overlay */}
                        <div style={{
                            position: "absolute", bottom: 60, left: 0, right: 0, textAlign: "center",
                        }}>
                            <div style={{ opacity: textOp1, fontSize: 34, fontWeight: 600, color: "white", textShadow: "0 0 30px rgba(255,255,255,0.2)" }}>
                                See Your Thinking.
                            </div>
                            <div style={{ opacity: textOp2, fontSize: 24, color: "#3b82f6", marginTop: 8, fontWeight: 600 }}>
                                Build Processes.
                            </div>
                        </div>
                    </div>
                </div>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};
