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
 * Scene 12 — "Visual Platform" (frames 2221-2382 global, 161 local, ~5.4s)
 * SRT: "Open canvas is a visual platform that supports your creative flow
 *       instead of replacing it."
 *
 * Visual: Dashboard canvas showing flexible workflow creation — user freely
 *         adds nodes, rearranges them, builds their process their way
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

/* Workflow nodes appearing progressively */
const WORKFLOW_NODES = [
    { id: 0, x: 150, y: 200, w: 180, h: 100, label: "Prompt", color: "#22c55e", icon: "T", startFrame: 25, text: "Portrait ideas" },
    { id: 1, x: 450, y: 180, w: 180, h: 140, label: "Image Upload", color: "#a855f7", icon: "▲", startFrame: 45, text: "reference.jpg" },
    { id: 2, x: 750, y: 200, w: 180, h: 100, label: "Nano Banana", color: "#3b82f6", icon: "✦", startFrame: 70, text: "Generate" },
    { id: 3, x: 300, y: 420, w: 180, h: 90, label: "Sticky Note", color: "#f59e0b", icon: "■", startFrame: 95, text: "Try vintage style" },
];

const EDGES = [
    { from: 0, to: 2, drawStart: 85 },
    { from: 1, to: 2, drawStart: 90 },
];

export const Scene12: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const dashOp = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: "clamp" });
    const gridOp = interpolate(frame, [15, 35], [0, 0.2], { extrapolateRight: "clamp" });

    /* Text overlays */
    const titleOp = interpolate(frame, [120, 140], [0, 1], { extrapolateRight: "clamp" });
    const subtitleOp = interpolate(frame, [135, 155], [0, 1], { extrapolateRight: "clamp" });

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
                                <span style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, fontWeight: 500 }}>Creative Flow Workflow</span>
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
                            {EDGES.map((edge, i) => {
                                if (frame < edge.drawStart) return null;
                                const fromNode = WORKFLOW_NODES[edge.from];
                                const toNode = WORKFLOW_NODES[edge.to];
                                const x1 = fromNode.x + fromNode.w;
                                const y1 = fromNode.y + fromNode.h / 2;
                                const x2 = toNode.x;
                                const y2 = toNode.y + toNode.h / 2;
                                const mx = (x1 + x2) / 2;
                                const edgeOp = interpolate(frame, [edge.drawStart, edge.drawStart + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
                                
                                return (
                                    <g key={i} opacity={edgeOp}>
                                        <path d={`M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`}
                                            stroke="rgba(34,211,238,0.35)" strokeWidth={2} fill="none" strokeDasharray="6,5" />
                                        <circle cx={x1} cy={y1} r={5} fill="rgba(34,211,238,0.5)" stroke="rgba(34,211,238,0.8)" strokeWidth={1.5} />
                                        <circle cx={x2} cy={y2} r={5} fill="rgba(34,211,238,0.5)" stroke="rgba(34,211,238,0.8)" strokeWidth={1.5} />
                                    </g>
                                );
                            })}
                        </svg>

                        {/* Workflow nodes */}
                        {WORKFLOW_NODES.map((node) => {
                            if (frame < node.startFrame) return null;
                            const nodeSpring = spring({ frame: frame - node.startFrame, fps, config: { damping: 12, stiffness: 180 } });
                            const nodeOp = interpolate(frame, [node.startFrame, node.startFrame + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

                            return (
                                <div key={node.id} style={{
                                    position: "absolute",
                                    left: node.x, top: CANVAS_OFFSET_Y + node.y,
                                    width: node.w, height: node.h,
                                    background: "rgba(18,18,18,0.95)",
                                    borderRadius: 12,
                                    border: `1px solid ${node.color}44`,
                                    transform: `scale(${nodeSpring})`,
                                    opacity: nodeOp,
                                    boxShadow: `0 8px 30px rgba(0,0,0,0.4), 0 0 0 1px ${node.color}22`,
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
                                    <div style={{ padding: "8px 10px" }}>
                                        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", lineHeight: 1.4 }}>
                                            {node.text}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}

                        {/* Text overlay */}
                        <div style={{
                            position: "absolute", bottom: 30, left: 0, right: 0, textAlign: "center",
                        }}>
                            <div style={{ opacity: titleOp, fontSize: 36, fontWeight: 600, color: "#3b82f6", textShadow: "0 0 40px rgba(59,130,246,0.3)" }}>
                                Supports Your Flow.
                            </div>
                            <div style={{ opacity: subtitleOp, fontSize: 20, color: "rgba(255,255,255,0.5)", marginTop: 8 }}>
                                Doesn't Replace It.</div>
                        </div>
                    </div>
                </div>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};
