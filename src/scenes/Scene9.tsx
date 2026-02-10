import React from "react";
import {
    AbsoluteFill,
    useCurrentFrame,
    interpolate,
    staticFile,
    Img,
    OffthreadVideo,
} from "remotion";
import { NoiseBackground } from "../components/NoiseBackground";

/**
 * Scene 9 — "Clear Pipeline" (frames 1705-1936 global, 231 local, ~7.7s)
 *
 * SRT 26 (local ~0–60):    "You can clearly see what goes in,"
 * SRT 27 (local ~60–120):  "what happens at each step,"
 * SRT 28 (local ~120–180): "and what comes out."
 *
 * Same dashboard shell as Scene 7/8 — seamless continuation.
 * Nodes at their final expanded sizes (matching Scene 8 end-state).
 * Highlight cascade synced to narration: "goes in" → "happens" → "comes out".
 * Bottom text: "Easier to understand. Easier to manage."
 */

/* ── Sidebar items (identical to Scene 7/8) ── */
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

/* ── Canvas nodes at final expanded sizes (matching Scene 8 end-state) ── */
const CANVAS_NODES: Array<{
    id: string; x: number; y: number; w: number; h: number;
    label: string; color: string; icon: string;
    subtext?: string;
    image?: string;
    images?: string[];
}> = [
    {
        id: "prompt", x: 120, y: 160, w: 200, h: 100,
        label: "Prompt", color: "#22c55e", icon: "T",
        subtext: '"A man walking with a cat"',
    },
    {
        id: "image-upload", x: 120, y: 360, w: 200, h: 170,
        label: "Image Upload", color: "#a855f7", icon: "▲",
        images: ["man-with-cat/man.png", "man-with-cat/cat.jpg"],
    },
    {
        id: "nano-banana", x: 480, y: 220, w: 200, h: 190,
        label: "Nano Banana", color: "#3b82f6", icon: "✦",
        image: "man-with-cat/nanobanana output man with cat.jpeg",
    },
    {
        id: "veo3", x: 800, y: 220, w: 200, h: 190,
        label: "Veo 3.1 Generate", color: "#ec4899", icon: "◉",
        image: "man-with-cat/nanano banana man with cat last frame.png",
    },
];

/* ── Edge connections (always visible, matching Scene 8) ── */
const EDGES = [
    { from: "prompt", to: "nano-banana" },
    { from: "image-upload", to: "nano-banana" },
    { from: "nano-banana", to: "veo3" },
];

const hasLeftHandle = (id: string) => EDGES.some((e) => e.to === id);
const hasRightHandle = (id: string) => EDGES.some((e) => e.from === id);

/* ── Highlight phases synced to narration ── */
const HIGHLIGHTS = [
    { label: "What Goes In", startFrame: 10, endFrame: 65, nodeIds: ["prompt", "image-upload"] },
    { label: "What Happens", startFrame: 65, endFrame: 125, nodeIds: ["nano-banana"] },
    { label: "What Comes Out", startFrame: 125, endFrame: 175, nodeIds: ["veo3"] },
];

export const Scene9: React.FC = () => {
    const frame = useCurrentFrame();

    /* Continuous data-packet cycling — 45-frame loop */
    const packetPhase = (frame % 45) / 45;

    /* Scene 8 carry-over: "Blocks connected — information flows through" — fades out */
    const prevTextOp = interpolate(frame, [0, 12], [1, 0], { extrapolateRight: "clamp" });

    /* Highlight logic */
    const activePhase = HIGHLIGHTS.find((h) => frame >= h.startFrame && frame < h.endFrame);
    const anyPhaseActive = !!activePhase;

    const getHighlightLevel = (id: string): number => {
        for (const h of HIGHLIGHTS) {
            if (!h.nodeIds.includes(id)) continue;
            if (frame < h.startFrame || frame >= h.endFrame) continue;
            const fadeIn = interpolate(frame, [h.startFrame, h.startFrame + 8], [0, 1], {
                extrapolateLeft: "clamp", extrapolateRight: "clamp",
            });
            const fadeOut = interpolate(frame, [h.endFrame - 8, h.endFrame], [1, 0], {
                extrapolateLeft: "clamp", extrapolateRight: "clamp",
            });
            return Math.min(fadeIn, fadeOut);
        }
        return 0;
    };

    /* Highlight label */
    const highlightLabelOp = activePhase
        ? interpolate(frame, [activePhase.startFrame, activePhase.startFrame + 10], [0, 1], {
              extrapolateLeft: "clamp", extrapolateRight: "clamp",
          })
        : 0;

    /* Bottom caption */
    const bottomOp = interpolate(frame, [175, 200], [0, 1], { extrapolateRight: "clamp" });
    const bottomY = interpolate(frame, [175, 200], [15, 0], { extrapolateRight: "clamp" });

    /* Handle positions for edges */
    const getHandles = (id: string) => {
        const node = CANVAS_NODES.find((n) => n.id === id)!;
        const cy = node.y + node.h / 2;
        return { leftX: node.x, rightX: node.x + node.w, cy };
    };

    return (
        <AbsoluteFill style={{ fontFamily: "'Inter', sans-serif" }}>
            <NoiseBackground />

            {/* Dashboard shell — identical to Scene 7/8, fully visible */}
            <AbsoluteFill>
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
                    {/* ── Sidebar (identical to Scene 7/8) ── */}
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

                        <div style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.2)", letterSpacing: 1.5, textTransform: "uppercase", marginTop: 4, marginBottom: 2 }}>
                            Input Nodes
                        </div>
                        {SIDEBAR_INPUT_NODES.map((node) => (
                            <div key={node.label} style={{
                                display: "flex", alignItems: "center", gap: 8,
                                padding: "6px 8px", borderRadius: 7,
                                background: "rgba(255,255,255,0.02)",
                                border: "1px solid transparent",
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

                        <div style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.2)", letterSpacing: 1.5, textTransform: "uppercase", marginTop: 10, marginBottom: 2 }}>
                            AI Models & Tools
                        </div>
                        {SIDEBAR_MEDIA_TOOLS.map((tool) => (
                            <div key={tool.label} style={{
                                display: "flex", alignItems: "center", gap: 8,
                                padding: "6px 8px", borderRadius: 7,
                                background: "transparent",
                                border: "1px solid transparent",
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

                    {/* ── Canvas Area ── */}
                    <div style={{ flex: 1, position: "relative" }}>
                        {/* Top bar (identical to Scene 7/8) */}
                        <div style={{
                            height: CANVAS_OFFSET_Y, borderBottom: "1px solid rgba(255,255,255,0.06)",
                            display: "flex", alignItems: "center", padding: "0 18px",
                        }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                <Img src={staticFile("logo.png")} style={{ width: 20, height: 20, borderRadius: 4, objectFit: "contain" }} />
                                <span style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, fontWeight: 500 }}>My Workflow</span>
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
                            backgroundSize: "28px 28px", opacity: 0.2,
                        }} />

                        {/* ── Highlight label (above canvas content) ── */}
                        {activePhase && (
                            <div style={{
                                position: "absolute", top: CANVAS_OFFSET_Y + 12, left: 0, right: 0,
                                textAlign: "center", zIndex: 10,
                                opacity: highlightLabelOp,
                            }}>
                                <span style={{
                                    fontSize: 22, fontWeight: 700, color: "#22d3ee",
                                    letterSpacing: 3, textTransform: "uppercase",
                                    textShadow: "0 0 30px rgba(34,211,238,0.4)",
                                }}>
                                    ↓ {activePhase.label}
                                </span>
                            </div>
                        )}

                        {/* ── Edges (SVG — always visible, continuing from Scene 8) ── */}
                        <svg style={{ position: "absolute", top: CANVAS_OFFSET_Y, left: 0, width: "100%", height: "calc(100% - 44px)", overflow: "visible" }}>
                            {EDGES.map((edge) => {
                                const from = getHandles(edge.from);
                                const to = getHandles(edge.to);
                                const x1 = from.rightX;
                                const y1 = from.cy;
                                const x2 = to.leftX;
                                const y2 = to.cy;
                                const mx = (x1 + x2) / 2;

                                /* Data packet along cubic bezier */
                                const t = packetPhase;
                                const b0 = (1 - t) * (1 - t) * (1 - t);
                                const b1 = 3 * (1 - t) * (1 - t) * t;
                                const b2 = 3 * (1 - t) * t * t;
                                const b3 = t * t * t;
                                const px = b0 * x1 + b1 * mx + b2 * mx + b3 * x2;
                                const py = b0 * y1 + b1 * y1 + b2 * y2 + b3 * y2;

                                const packetOp = interpolate(
                                    Math.sin(frame * 0.3), [-1, 1], [0.5, 1],
                                );

                                /* Dim edges when highlighting — brighten edges connected to active nodes */
                                const edgeDim = anyPhaseActive ? 0.5 : 1;

                                return (
                                    <g key={`${edge.from}-${edge.to}`} opacity={edgeDim}>
                                        <path
                                            d={`M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`}
                                            stroke="rgba(34,211,238,0.35)"
                                            strokeWidth={2}
                                            fill="none"
                                            strokeDasharray="6,5"
                                        />
                                        <circle cx={x1} cy={y1} r={5} fill="rgba(34,211,238,0.5)" stroke="rgba(34,211,238,0.8)" strokeWidth={1.5} />
                                        <circle cx={x2} cy={y2} r={5} fill="rgba(34,211,238,0.5)" stroke="rgba(34,211,238,0.8)" strokeWidth={1.5} />
                                        <circle cx={px} cy={py} r={5} fill="#22d3ee" opacity={packetOp} />
                                    </g>
                                );
                            })}
                        </svg>

                        {/* ── Nodes (at final sizes, with highlighting) ── */}
                        {CANVAS_NODES.map((node) => {
                            const hl = getHighlightLevel(node.id);
                            const isHighlighted = hl > 0.1;
                            const nodeOpacity = anyPhaseActive
                                ? isHighlighted ? 1 : 0.4
                                : 1;
                            const borderBrightness = isHighlighted ? "ff" : "44";
                            const glowSize = isHighlighted ? 30 * hl : 0;

                            return (
                                <div key={node.id} style={{
                                    position: "absolute",
                                    left: node.x,
                                    top: CANVAS_OFFSET_Y + node.y,
                                    width: node.w,
                                    height: node.h,
                                    background: "rgba(18,18,18,0.95)",
                                    borderRadius: 12,
                                    border: `${isHighlighted ? 2 : 1}px solid ${node.color}${borderBrightness}`,
                                    boxShadow: `0 8px 30px rgba(0,0,0,0.4), 0 0 0 1px ${node.color}22${glowSize > 0 ? `, 0 0 ${glowSize}px ${node.color}55` : ""}`,
                                    overflow: "hidden",
                                    opacity: nodeOpacity,
                                    transform: isHighlighted ? `scale(${1 + 0.03 * hl})` : "scale(1)",
                                }}>
                                    {/* Header */}
                                    <div style={{
                                        height: 28, background: `${node.color}${isHighlighted ? "dd" : "cc"}`,
                                        display: "flex", alignItems: "center", padding: "0 10px", gap: 6,
                                        fontSize: 11, fontWeight: 700, color: "rgba(0,0,0,0.85)",
                                    }}>
                                        <span style={{ fontSize: 10 }}>{node.icon}</span>
                                        {node.label}
                                    </div>
                                    {/* Body */}
                                    <div style={{ padding: "6px 8px", overflow: "hidden" }}>
                                        {node.subtext && (
                                            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", lineHeight: 1.4 }}>
                                                {node.subtext}
                                            </div>
                                        )}
                                        {node.images && (
                                            <div style={{ display: "flex", gap: 4 }}>
                                                {node.images.map((img, i) => (
                                                    <Img key={i} src={staticFile(img)} style={{
                                                        width: (node.w - 24) / 2,
                                                        height: Math.max(node.h - 46, 0),
                                                        objectFit: "cover",
                                                        borderRadius: 6,
                                                        background: "rgba(0,0,0,0.3)",
                                                    }} />
                                                ))}
                                            </div>
                                        )}
                                        {node.image && (
                                            node.id === "veo3" ? (
                                                <OffthreadVideo
                                                    src={staticFile("man-with-cat/man with cat output video from veo 3.mp4")}
                                                    muted
                                                    startFrom={1}
                                                    style={{
                                                        width: "100%",
                                                        height: Math.max(node.h - 46, 0),
                                                        objectFit: "contain",
                                                        borderRadius: 6,
                                                        background: "rgba(0,0,0,0.3)",
                                                    }}
                                                />
                                            ) : (
                                                <Img src={staticFile(node.image)} style={{
                                                    width: "100%",
                                                    height: Math.max(node.h - 46, 0),
                                                    objectFit: "contain",
                                                    borderRadius: 6,
                                                    background: "rgba(0,0,0,0.3)",
                                                }} />
                                            )
                                        )}
                                    </div>
                                    {/* Connection handles */}
                                    {hasRightHandle(node.id) && (
                                        <div style={{
                                            position: "absolute", right: -5, top: "50%",
                                            width: 10, height: 10, borderRadius: "50%",
                                            background: "rgba(34,211,238,0.5)",
                                            border: "2px solid rgba(34,211,238,0.8)",
                                            transform: "translateY(-50%)",
                                        }} />
                                    )}
                                    {hasLeftHandle(node.id) && (
                                        <div style={{
                                            position: "absolute", left: -5, top: "50%",
                                            width: 10, height: 10, borderRadius: "50%",
                                            background: "rgba(34,211,238,0.5)",
                                            border: "2px solid rgba(34,211,238,0.8)",
                                            transform: "translateY(-50%)",
                                        }} />
                                    )}
                                </div>
                            );
                        })}

                        {/* Scene 8 carry-over caption — fades out */}
                        {prevTextOp > 0 && (
                            <div style={{
                                position: "absolute", bottom: 16, left: 0, right: 0,
                                textAlign: "center", opacity: prevTextOp,
                            }}>
                                <span style={{
                                    fontSize: 30, fontWeight: 600, color: "white",
                                    textShadow: "0 4px 20px rgba(0,0,0,0.7)",
                                }}>
                                    Blocks connected — <span style={{ color: "#22d3ee" }}>information flows through</span>
                                </span>
                            </div>
                        )}

                        {/* Bottom caption: "Easier to understand. Easier to manage." */}
                        <div style={{
                            position: "absolute", bottom: 16, left: 0, right: 0,
                            textAlign: "center",
                            opacity: bottomOp,
                            transform: `translateY(${bottomY}px)`,
                        }}>
                            <span style={{
                                fontSize: 32, fontWeight: 600, color: "white",
                                textShadow: "0 4px 20px rgba(0,0,0,0.7)",
                            }}>
                                Easier to understand. <span style={{ color: "#22d3ee" }}>Easier to manage.</span>
                            </span>
                        </div>

                        {/* Bottom toolbar (identical to Scene 7/8) */}
                        <div style={{
                            position: "absolute", bottom: 60, left: "50%", transform: "translateX(-50%)",
                            display: "flex", gap: 4, padding: "5px 8px", borderRadius: 8,
                            background: "rgba(20,20,20,0.9)", border: "1px solid rgba(255,255,255,0.06)",
                            opacity: 0.5,
                        }}>
                            {["⊞", "◎", "↗", "⚡", "⊕"].map((icon, i) => (
                                <div key={i} style={{
                                    width: 28, height: 28, borderRadius: 5,
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    color: "rgba(255,255,255,0.25)", fontSize: 14,
                                    background: i === 0 ? "rgba(59,130,246,0.12)" : "transparent",
                                }}>{icon}</div>
                            ))}
                        </div>
                    </div>
                </div>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};
