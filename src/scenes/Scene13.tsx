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
 * Scene 13 — "Beautiful Process" (frames 2382-2578 global, 196 local, ~6.5s)
 * SRT: "That messy, beautiful process where real ideas take shape,
 *       where structure and experimentation coexist."
 *
 * Visual: Dashboard showing BOTH structured workflow (clean) AND experimental
 *         branches (multiple attempts, iterations, parallel paths)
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

/* Structured main workflow */
const MAIN_NODES = [
    { id: "p", x: 100, y: 180, w: 160, h: 90, label: "Prompt", color: "#22c55e", icon: "T", startFrame: 15, opacity: 1 },
    { id: "i", x: 100, y: 320, w: 160, h: 90, label: "Image Upload", color: "#a855f7", icon: "▲", startFrame: 20, opacity: 1 },
    { id: "nb", x: 400, y: 240, w: 160, h: 120, label: "Nano Banana", color: "#3b82f6", icon: "✦", startFrame: 35, opacity: 1 },
    { id: "v3", x: 700, y: 240, w: 160, h: 120, label: "Veo 3", color: "#ec4899", icon: "◉", startFrame: 55, opacity: 1 },
];

/* Experimental branches (appear progressively) */
const EXPERIMENT_NODES = [
    { id: "e1", x: 380, y: 80, w: 140, h: 80, label: "Try #1", color: "#f59e0b", icon: "✦", startFrame: 80, opacity: 0.6 },
    { id: "e2", x: 560, y: 60, w: 140, h: 80, label: "Try #2", color: "#10b981", icon: "✦", startFrame: 90, opacity: 0.6 },
    { id: "e3", x: 380, y: 420, w: 140, h: 80, label: "Alt Style", color: "#8b5cf6", icon: "✦", startFrame: 100, opacity: 0.6 },
    { id: "e4", x: 900, y: 160, w: 140, h: 80, label: "Variation", color: "#ec4899", icon: "◉", startFrame: 115, opacity: 0.5 },
    { id: "e5", x: 900, y: 320, w: 140, h: 80, label: "Alt Output", color: "#ec4899", icon: "◉", startFrame: 120, opacity: 0.5 },
];

const MAIN_EDGES = [
    { from: "p", to: "nb", drawStart: 45, dashed: false },
    { from: "i", to: "nb", drawStart: 48, dashed: false },
    { from: "nb", to: "v3", drawStart: 65, dashed: false },
];

const EXPERIMENT_EDGES = [
    { from: "nb", to: "e1", drawStart: 85, dashed: true },
    { from: "nb", to: "e2", drawStart: 95, dashed: true },
    { from: "nb", to: "e3", drawStart: 105, dashed: true },
    { from: "v3", to: "e4", drawStart: 120, dashed: true },
    { from: "v3", to: "e5", drawStart: 125, dashed: true },
];

export const Scene13: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const dashOp = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
    const gridOp = interpolate(frame, [10, 25], [0, 0.2], { extrapolateRight: "clamp" });

    const phase1Text = interpolate(frame, [70, 85], [0, 1], { extrapolateRight: "clamp" });
    const phase2Text = interpolate(frame, [140, 160], [0, 1], { extrapolateRight: "clamp" });

    const allNodes = [...MAIN_NODES, ...EXPERIMENT_NODES];
    const allEdges = [...MAIN_EDGES, ...EXPERIMENT_EDGES];

    const getNodePos = (id: string) => {
        const node = allNodes.find(n => n.id === id);
        return node ? { x: node.x + node.w, y: node.y + node.h / 2, x2: node.x, y2: node.y + node.h / 2 } : { x: 0, y: 0, x2: 0, y2: 0 };
    };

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
                                <span style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, fontWeight: 500 }}>Creative Exploration</span>
                            </div>
                            <div style={{ flex: 1 }} />
                            <div style={{ display: "flex", gap: 6 }}>
                                <div style={{ padding: "4px 12px", borderRadius: 5, background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.3)", fontSize: 11 }}>Share</div>
                                <div style={{ padding: "4px 12px", borderRadius: 5, background: "rgba(59,130,246,0.2)", color: "#93c5fd", fontSize: 11 }}>Export</div>
                            </div>
                        </div>

                        {/* Dot grid */}
                        <div style={{
                            position: "absolute", top: CANVAS_OFFSET_Y, left: 0, right: 0, bottom: 0,
                            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
                            backgroundSize: "28px 28px", opacity: gridOp,
                        }} />

                        {/* Edges */}
                        <svg style={{ position: "absolute", top: CANVAS_OFFSET_Y, left: 0, width: "100%", height: "calc(100% - 44px)", overflow: "visible" }}>
                            {allEdges.map((edge, i) => {
                                if (frame < edge.drawStart) return null;
                                const from = getNodePos(edge.from);
                                const to = getNodePos(edge.to);
                                const mx = (from.x + to.x2) / 2;
                                const edgeOp = interpolate(frame, [edge.drawStart, edge.drawStart + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

                                return (
                                    <g key={i} opacity={edgeOp}>
                                        <path d={`M ${from.x} ${from.y} C ${mx} ${from.y}, ${mx} ${to.y2}, ${to.x2} ${to.y2}`}
                                            stroke={edge.dashed ? "rgba(236,72,153,0.4)" : "rgba(34,211,238,0.35)"}
                                            strokeWidth={2} fill="none"
                                            strokeDasharray={edge.dashed ? "4,6" : "6,5"} />
                                        <circle cx={from.x} cy={from.y} r={4} fill={edge.dashed ? "rgba(236,72,153,0.4)" : "rgba(34,211,238,0.5)"} />
                                        <circle cx={to.x2} cy={to.y2} r={4} fill={edge.dashed ? "rgba(236,72,153,0.4)" : "rgba(34,211,238,0.5)"} />
                                    </g>
                                );
                            })}
                        </svg>

                        {/* Nodes */}
                        {allNodes.map((node) => {
                            if (frame < node.startFrame) return null;
                            const nodeSpring = spring({ frame: frame - node.startFrame, fps, config: { damping: 12, stiffness: 180 } });
                            const nodeOp = interpolate(frame, [node.startFrame, node.startFrame + 6], [0, node.opacity || 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

                            return (
                                <div key={node.id} style={{
                                    position: "absolute",
                                    left: node.x, top: CANVAS_OFFSET_Y + node.y,
                                    width: node.w, height: node.h,
                                    background: "rgba(18,18,18,0.95)",
                                    borderRadius: 10,
                                    border: `1px solid ${node.color}44`,
                                    transform: `scale(${nodeSpring})`,
                                    opacity: nodeOp,
                                    boxShadow: `0 6px 24px rgba(0,0,0,0.4)`,
                                    overflow: "hidden",
                                }}>
                                    <div style={{
                                        height: 26, background: `${node.color}cc`,
                                        display: "flex", alignItems: "center", padding: "0 8px", gap: 5,
                                        fontSize: 10, fontWeight: 700, color: "rgba(0,0,0,0.85)",
                                    }}>
                                        <span style={{ fontSize: 9 }}>{node.icon}</span>
                                        {node.label}
                                    </div>
                                </div>
                            );
                        })}

                        {/* Text labels */}
                        <div style={{
                            position: "absolute", top: 100, left: 80, fontSize: 16, fontWeight: 700,
                            color: "#3b82f6", opacity: phase1Text,
                        }}>STRUCTURE</div>
                        <div style={{
                            position: "absolute", top: 100, right: 80, fontSize: 16, fontWeight: 700,
                            color: "#ec4899", opacity: phase1Text,
                        }}>EXPERIMENTATION</div>

                        <div style={{
                            position: "absolute", bottom: 30, left: 0, right: 0, textAlign: "center",
                            opacity: phase2Text,
                        }}>
                            <span style={{ fontSize: 32, fontWeight: 600, color: "white", textShadow: "0 0 30px rgba(255,255,255,0.2)" }}>
                                They <span style={{ color: "#8b5cf6" }}>Coexist</span>.
                            </span>
                        </div>
                    </div>
                </div>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};
