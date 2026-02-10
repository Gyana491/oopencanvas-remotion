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
 * Scene 8 — "The Visual Canvas" (frames 1518-1705 global, 187 local, ~6.2s)
 * SRT: "You work on a canvas. Each step is represented as a block.
 *       These blocks are connected to show how information flows."
 *
 * Visual: Dashboard with nodes showing the "man with cat" pipeline:
 *   Input 1 (man.png) + Input 2 (cat.jpg) → Compose Node → Process → Output (composite)
 *   Real images inside each node, glowing data packets flowing along edges.
 */

const NODES = [
    { id: "man", x: 60, y: 120, w: 200, h: 200, label: "Input: Man", headerColor: "#22c55e", delay: 12, image: "man-with-cat/man.png" },
    { id: "cat", x: 60, y: 400, w: 200, h: 200, label: "Input: Cat", headerColor: "#a855f7", delay: 22, image: "man-with-cat/cat.jpg" },
    { id: "compose", x: 380, y: 220, w: 220, h: 180, label: "Compose Image", headerColor: "#f59e0b", delay: 35, image: "man-with-cat/nanobanana output man with cat.jpeg" },
    { id: "animate", x: 700, y: 200, w: 240, h: 200, label: "Animate (First → Last)", headerColor: "#3b82f6", delay: 50, image: "man-with-cat/nano banana man with cat first frame generated image.png" },
    { id: "output", x: 1030, y: 210, w: 240, h: 220, label: "Final Output", headerColor: "#ec4899", delay: 65, image: "man-with-cat/nanano banana man with cat last frame.png" },
];

const EDGES: Array<{ from: string; to: string; delay: number }> = [
    { from: "man", to: "compose", delay: 70 },
    { from: "cat", to: "compose", delay: 75 },
    { from: "compose", to: "animate", delay: 90 },
    { from: "animate", to: "output", delay: 105 },
];

const SIDEBAR_NODES = [
    { label: "Prompt", color: "#22c55e" },
    { label: "Image Upload", color: "#a855f7" },
    { label: "Video Upload", color: "#6b7280" },
    { label: "Sticky Note", color: "#f59e0b" },
];

export const Scene8: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const dashOp = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });
    const gridOp = interpolate(frame, [5, 25], [0, 0.2], { extrapolateRight: "clamp" });
    const packetPhase = (frame % 45) / 45;

    return (
        <AbsoluteFill style={{ fontFamily: "'Inter', sans-serif" }}>
            <NoiseBackground />

            <AbsoluteFill style={{ display: "flex", justifyContent: "center", alignItems: "center", opacity: dashOp }}>
                <div style={{
                    width: 1560, height: 740,
                    background: "rgba(10,10,10,0.98)", borderRadius: 16,
                    border: "1px solid rgba(255,255,255,0.08)",
                    boxShadow: "0 40px 100px rgba(0,0,0,0.6)",
                    display: "flex", overflow: "hidden",
                }}>
                    {/* ── Sidebar ── */}
                    <div style={{
                        width: 200, borderRight: "1px solid rgba(255,255,255,0.06)",
                        padding: "14px 10px", display: "flex", flexDirection: "column", gap: 8,
                        background: "rgba(15,15,15,0.98)",
                    }}>
                        <div style={{ padding: "8px 12px", borderRadius: 8, background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.2)", fontSize: 12 }}>
                            Search nodes...
                        </div>
                        <div style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.2)", letterSpacing: 1.5, textTransform: "uppercase", marginTop: 6 }}>
                            Input Nodes
                        </div>
                        {SIDEBAR_NODES.map((n) => (
                            <div key={n.label} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 8px", borderRadius: 6 }}>
                                <div style={{ width: 22, height: 22, borderRadius: 5, background: `${n.color}22`, border: `1.5px solid ${n.color}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    <div style={{ width: 6, height: 6, borderRadius: 2, background: n.color }} />
                                </div>
                                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>{n.label}</span>
                            </div>
                        ))}
                        <div style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.2)", letterSpacing: 1.5, textTransform: "uppercase", marginTop: 8 }}>
                            Media Tools
                        </div>
                        {["Image Compose", "Video Generate", "Extract Frame"].map((t) => (
                            <div key={t} style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 8px" }}>
                                <div style={{ width: 22, height: 22, borderRadius: 5, background: "rgba(59,130,246,0.08)", border: "1.5px solid rgba(59,130,246,0.25)" }} />
                                <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)" }}>{t}</span>
                            </div>
                        ))}
                    </div>

                    {/* ── Canvas ── */}
                    <div style={{ flex: 1, position: "relative" }}>
                        {/* top bar */}
                        <div style={{
                            height: 44, borderBottom: "1px solid rgba(255,255,255,0.06)",
                            display: "flex", alignItems: "center", padding: "0 18px",
                        }}>
                            <span style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, fontWeight: 500 }}>Man With Cat — Image Pipeline</span>
                            <div style={{ flex: 1 }} />
                            <div style={{ display: "flex", gap: 6 }}>
                                <div style={{ padding: "4px 12px", borderRadius: 5, background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.3)", fontSize: 11 }}>Share</div>
                                <div style={{ padding: "4px 12px", borderRadius: 5, background: "rgba(59,130,246,0.2)", color: "#93c5fd", fontSize: 11 }}>Export</div>
                            </div>
                        </div>

                        {/* dot grid */}
                        <div style={{
                            position: "absolute", top: 44, left: 0, right: 0, bottom: 0,
                            backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.08) 1px, transparent 1px)",
                            backgroundSize: "28px 28px", opacity: gridOp,
                        }} />

                        {/* ── Edges ── */}
                        <svg style={{ position: "absolute", top: 44, left: 0, width: "100%", height: "calc(100% - 44px)", overflow: "visible" }}>
                            {EDGES.map((edge) => {
                                const fromN = NODES.find((n) => n.id === edge.from)!;
                                const toN = NODES.find((n) => n.id === edge.to)!;
                                const x1 = fromN.x + fromN.w;
                                const y1 = fromN.y + fromN.h / 2;
                                const x2 = toN.x;
                                const y2 = toN.y + toN.h / 2;
                                const mx = (x1 + x2) / 2;

                                const edgeOp = interpolate(frame, [edge.delay, edge.delay + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

                                const t = packetPhase;
                                const px = (1 - t) * (1 - t) * (1 - t) * x1 + 3 * (1 - t) * (1 - t) * t * mx + 3 * (1 - t) * t * t * mx + t * t * t * x2;
                                const py = (1 - t) * (1 - t) * (1 - t) * y1 + 3 * (1 - t) * (1 - t) * t * y1 + 3 * (1 - t) * t * t * y2 + t * t * t * y2;

                                return (
                                    <g key={`${edge.from}-${edge.to}`} opacity={edgeOp}>
                                        <path
                                            d={`M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`}
                                            stroke="rgba(34,211,238,0.35)"
                                            strokeWidth={2}
                                            fill="none"
                                            strokeDasharray="6,5"
                                        />
                                        {frame > edge.delay + 12 && (
                                            <circle cx={px} cy={py} r={5} fill="#22d3ee" opacity={0.8} />
                                        )}
                                        <circle cx={x1} cy={y1} r={5} fill="rgba(34,211,238,0.5)" stroke="rgba(34,211,238,0.8)" strokeWidth={1.5} />
                                        <circle cx={x2} cy={y2} r={5} fill="rgba(34,211,238,0.5)" stroke="rgba(34,211,238,0.8)" strokeWidth={1.5} />
                                    </g>
                                );
                            })}
                        </svg>

                        {/* ── Node cards with REAL images ── */}
                        {NODES.map((node) => {
                            const s = spring({ frame: frame - node.delay, fps, config: { damping: 14 } });
                            const imgOp = interpolate(frame, [node.delay + 8, node.delay + 22], [0, 1], { extrapolateRight: "clamp" });
                            return (
                                <div key={node.id} style={{
                                    position: "absolute", left: node.x, top: node.y + 44,
                                    width: node.w, height: node.h,
                                    background: "rgba(18,18,18,0.95)", borderRadius: 12,
                                    border: "1px solid rgba(255,255,255,0.06)",
                                    transform: `scale(${s})`, opacity: s,
                                    boxShadow: `0 8px 30px rgba(0,0,0,0.4), 0 0 0 1px ${node.headerColor}22`,
                                    overflow: "hidden",
                                }}>
                                    <div style={{
                                        height: 30, background: `${node.headerColor}dd`,
                                        display: "flex", alignItems: "center", padding: "0 12px",
                                        fontSize: 11, fontWeight: 700, color: "rgba(0,0,0,0.85)",
                                    }}>
                                        {node.label}
                                    </div>
                                    <div style={{ padding: 6 }}>
                                        <Img
                                            src={staticFile(node.image)}
                                            style={{
                                                width: "100%",
                                                height: node.h - 46,
                                                objectFit: "contain",
                                                background: "rgba(0,0,0,0.3)",
                                                borderRadius: 6,
                                                opacity: imgOp,
                                            }}
                                        />
                                    </div>
                                </div>
                            );
                        })}

                        {/* caption */}
                        <div style={{
                            position: "absolute", bottom: 16, left: 0, right: 0, textAlign: "center",
                            fontSize: 32, fontWeight: 600, color: "white",
                            opacity: interpolate(frame, [140, 165], [0, 1], { extrapolateRight: "clamp" }),
                            textShadow: "0 4px 20px rgba(0,0,0,0.7)",
                        }}>
                            Blocks connected — <span style={{ color: "#22d3ee" }}>images flow through the pipeline</span>
                        </div>
                    </div>
                </div>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};
