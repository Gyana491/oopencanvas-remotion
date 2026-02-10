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
import { loadFont } from "@remotion/google-fonts/DMSans";
import { NoiseBackground } from "../components/NoiseBackground";

const { fontFamily: dmSans } = loadFont();

/**
 * Scene 13 — "Beautiful Process" (frames 2382-2578 global, 196 local, ~6.5s)
 * SRT: "That messy, beautiful process where real ideas take shape,
 *       where structure and experimentation coexist."
 *
 * Visual: Realistic dashboard with structured chain (left) + experimental
 *         branches (right). Shows copy/duplicate naturally — a node gets
 *         duplicated with a slight offset + ghost outline.
 *         Real images in nodes from man-with-cat & tryon assets.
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
    { label: "Image Describer", desc: "Describe images", color: "#60a5fa", icon: "◎" },
    { label: "Crop", desc: "Resize images", color: "#6b7280", icon: "□" },
];

/* Structured chain (left side) */
const STRUCT_NODES: Array<{
    id: string; x: number; y: number; w: number; h: number;
    label: string; color: string; icon: string; startFrame: number;
    image?: string; text?: string; isDuplicate?: boolean;
}> = [
        {
            id: "s_prompt", x: 30, y: 120, w: 160, h: 95, label: "Prompt", color: "#22c55e", icon: "T", startFrame: 8,
            text: "A man walking with a cat in a fancy hotel lobby..."
        },
        {
            id: "s_img", x: 30, y: 280, w: 145, h: 140, label: "Image Upload", color: "#a855f7", icon: "▲", startFrame: 14,
            image: "man-with-cat/man.png"
        },
        {
            id: "s_nb", x: 280, y: 180, w: 155, h: 155, label: "Nano Banana", color: "#3b82f6", icon: "✦", startFrame: 26,
            image: "man-with-cat/nano banana man with cat first frame generated image.png"
        },
    ];

/* Experimental branches (right side — messy, creative) */
const EXP_NODES: Array<{
    id: string; x: number; y: number; w: number; h: number;
    label: string; color: string; icon: string; startFrame: number;
    image?: string; text?: string; isDuplicate?: boolean;
}> = [
        {
            id: "e_try1", x: 520, y: 80, w: 140, h: 135, label: "Nano Banana", color: "#3b82f6", icon: "✦", startFrame: 55,
            image: "man-with-cat/nanobanana output man with cat.jpeg"
        },
        {
            id: "e_try2", x: 520, y: 260, w: 140, h: 135, label: "Nano Banana", color: "#3b82f6", icon: "✦", startFrame: 65,
            image: "man-with-cat/nanano banana man with cat last frame.png"
        },
        {
            id: "e_style", x: 710, y: 90, w: 140, h: 135, label: "Try: Outfit", color: "#8b5cf6", icon: "✦", startFrame: 80,
            image: "tryon/the model wearing the glass and the clothes.png"
        },
        { id: "e_crop", x: 710, y: 280, w: 130, h: 80, label: "Crop", color: "#6b7280", icon: "□", startFrame: 90 },
        /* Duplicate of s_nb — shows copy/duplicate feature */
        {
            id: "e_dup", x: 905, y: 170, w: 155, h: 155, label: "Nano Banana", color: "#3b82f6", icon: "✦", startFrame: 110,
            image: "man-with-cat/nano banana man with cat first frame generated image.png", isDuplicate: true
        },
        {
            id: "e_note", x: 520, y: 430, w: 140, h: 55, label: "Sticky Note", color: "#f59e0b", icon: "■", startFrame: 100,
            text: "Try vintage color grade"
        },
    ];

const STRUCT_EDGES = [
    { from: "s_prompt", to: "s_nb", drawStart: 30 },
    { from: "s_img", to: "s_nb", drawStart: 34 },
];

const EXP_EDGES = [
    { from: "s_nb", to: "e_try1", drawStart: 58 },
    { from: "s_nb", to: "e_try2", drawStart: 68 },
    { from: "e_try1", to: "e_style", drawStart: 84 },
    { from: "e_try2", to: "e_crop", drawStart: 94 },
    { from: "e_style", to: "e_dup", drawStart: 115 },
    { from: "e_crop", to: "e_dup", drawStart: 118 },
];

export const Scene13: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const dashOp = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" });
    const gridOp = interpolate(frame, [8, 22], [0, 0.2], { extrapolateRight: "clamp" });

    const allNodes = [...STRUCT_NODES, ...EXP_NODES];
    const allEdges = [...STRUCT_EDGES, ...EXP_EDGES];

    const getNodeCenter = (id: string) => {
        const n = allNodes.find(nd => nd.id === id);
        if (!n) return { outX: 0, outY: 0, inX: 0, inY: 0 };
        return { outX: n.x + n.w, outY: n.y + n.h / 2, inX: n.x, inY: n.y + n.h / 2 };
    };

    /* Copy animation: ghost outline appears at frame 105, node slides in at 110 */
    const copyGhostOp = interpolate(frame, [105, 110, 116, 122], [0, 0.5, 0.5, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

    /* Text overlays */
    const structureOp = interpolate(frame, [45, 55], [0, 1], { extrapolateRight: "clamp" });
    const experimentOp = interpolate(frame, [75, 85], [0, 1], { extrapolateRight: "clamp" });
    const coexistOp = interpolate(frame, [155, 175], [0, 1], { extrapolateRight: "clamp" });

    return (
        <AbsoluteFill style={{ fontFamily: dmSans }}>
            <NoiseBackground />

            <AbsoluteFill style={{ opacity: dashOp }}>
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
                                <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, fontWeight: 500 }}>Creative Exploration</span>
                                <span style={{ fontSize: 11, color: "rgba(255,255,255,0.15)" }}>✏️</span>
                            </div>
                            <div style={{ flex: 1 }} />
                            <div style={{ display: "flex", gap: 8 }}>
                                <div style={{ padding: "5px 14px", borderRadius: 6, background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.4)", fontSize: 12 }}>Share</div>
                                <div style={{ padding: "5px 14px", borderRadius: 6, background: "rgba(255,255,255,0.06)", color: "rgba(255,255,255,0.4)", fontSize: 12 }}>Export</div>
                            </div>
                        </div>

                        {/* Grid */}
                        <div style={{ position: "absolute", top: CANVAS_OFFSET_Y, left: 0, right: 0, bottom: 0, backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)", backgroundSize: "24px 24px", opacity: gridOp }} />

                        {/* Divider line: structure | experimentation */}
                        {frame > 45 && (
                            <div style={{
                                position: "absolute", top: CANVAS_OFFSET_Y + 20, left: 475, width: 1, height: 530,
                                background: "rgba(255,255,255,0.06)",
                                opacity: interpolate(frame, [45, 55], [0, 0.6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                            }} />
                        )}

                        {/* Edges */}
                        <svg style={{ position: "absolute", top: CANVAS_OFFSET_Y, left: 0, width: "100%", height: "calc(100% - 44px)", overflow: "visible", pointerEvents: "none" }}>
                            {allEdges.map((edge, i) => {
                                if (frame < edge.drawStart) return null;
                                const f = getNodeCenter(edge.from);
                                const t = getNodeCenter(edge.to);
                                const mx = (f.outX + t.inX) / 2;
                                const isExp = EXP_EDGES.includes(edge);
                                const eOp = interpolate(frame, [edge.drawStart, edge.drawStart + 10], [0, 0.6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
                                return (
                                    <g key={i} opacity={eOp}>
                                        <path d={`M ${f.outX} ${f.outY} C ${mx} ${f.outY}, ${mx} ${t.inY}, ${t.inX} ${t.inY}`}
                                            stroke={isExp ? "rgba(236,72,153,0.4)" : "rgba(34,211,238,0.45)"}
                                            strokeWidth={2} fill="none" strokeDasharray={isExp ? "4,6" : "6,5"} />
                                        <circle cx={f.outX} cy={f.outY} r={4} fill={isExp ? "rgba(236,72,153,0.5)" : "rgba(34,211,238,0.6)"} />
                                        <circle cx={t.inX} cy={t.inY} r={4} fill={isExp ? "rgba(236,72,153,0.5)" : "rgba(34,211,238,0.6)"} />
                                    </g>
                                );
                            })}
                        </svg>

                        {/* Copy ghost outline (appears before duplicate node) */}
                        <div style={{
                            position: "absolute", left: 905, top: CANVAS_OFFSET_Y + 170,
                            width: 155, height: 155, borderRadius: 10,
                            border: "2px dashed rgba(59,130,246,0.5)",
                            opacity: copyGhostOp,
                            background: "rgba(59,130,246,0.05)",
                        }} />

                        {/* Copy badge */}
                        {frame >= 105 && frame <= 125 && (
                            <div style={{
                                position: "absolute", left: 955, top: CANVAS_OFFSET_Y + 150,
                                padding: "3px 10px", borderRadius: 5,
                                background: "rgba(59,130,246,0.9)", color: "white",
                                fontSize: 9, fontWeight: 700,
                                opacity: interpolate(frame, [105, 110, 120, 125], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                            }}>⌘D Duplicate</div>
                        )}

                        {/* Nodes */}
                        {allNodes.map((node) => {
                            if (frame < node.startFrame) return null;
                            const ns = spring({ frame: frame - node.startFrame, fps, config: { damping: 14, stiffness: 160 } });
                            const nOp = interpolate(frame, [node.startFrame, node.startFrame + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
                            return (
                                <div key={node.id} style={{
                                    position: "absolute", left: node.x, top: CANVAS_OFFSET_Y + node.y,
                                    width: node.w, height: node.h,
                                    background: "rgba(18,18,18,0.96)", borderRadius: 10,
                                    border: `1px solid ${node.color}40`,
                                    transform: `scale(${ns})`, opacity: nOp,
                                    boxShadow: node.isDuplicate ? `0 4px 20px rgba(0,0,0,0.5), 0 0 15px rgba(59,130,246,0.15)` : "0 4px 20px rgba(0,0,0,0.5)",
                                    overflow: "hidden", display: "flex", flexDirection: "column",
                                }}>
                                    <div style={{ height: 22, background: `${node.color}cc`, flexShrink: 0, display: "flex", alignItems: "center", padding: "0 8px", gap: 4, fontSize: 8, fontWeight: 700, color: "rgba(0,0,0,0.8)" }}>
                                        <span style={{ fontSize: 7 }}>{node.icon}</span>{node.label}
                                        {node.isDuplicate && <span style={{ marginLeft: "auto", fontSize: 7, background: "rgba(0,0,0,0.15)", padding: "1px 4px", borderRadius: 2 }}>copy</span>}
                                    </div>
                                    <div style={{ flex: 1, position: "relative" }}>
                                        {node.image && <Img src={staticFile(node.image)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
                                        {node.text && <div style={{ padding: "5px 7px", fontSize: 7, color: "rgba(255,255,255,0.35)", lineHeight: 1.4, overflow: "hidden" }}>{node.text}</div>}
                                    </div>
                                </div>
                            );
                        })}

                        {/* Structure / Experimentation labels */}
                        <div style={{
                            position: "absolute", top: CANVAS_OFFSET_Y + 60, left: 130,
                            fontSize: 14, fontWeight: 700, color: "#22d3ee", letterSpacing: 1,
                            opacity: structureOp, textShadow: "0 0 20px rgba(34,211,238,0.3)",
                        }}>STRUCTURE</div>
                        <div style={{
                            position: "absolute", top: CANVAS_OFFSET_Y + 60, left: 660,
                            fontSize: 14, fontWeight: 700, color: "#ec4899", letterSpacing: 1,
                            opacity: experimentOp, textShadow: "0 0 20px rgba(236,72,153,0.3)",
                        }}>EXPERIMENTATION</div>

                        {/* Bottom toolbar */}
                        <div style={{ position: "absolute", bottom: 14, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 3, padding: "5px 8px", background: "rgba(30,30,30,0.95)", borderRadius: 10, border: "1px solid rgba(255,255,255,0.08)" }}>
                            {["＋", "—", "⤢", "🔒", "▸", "⟳", "↩", "↪"].map((icon, i) => (
                                <div key={i} style={{ width: 28, height: 28, borderRadius: 5, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "rgba(255,255,255,0.25)" }}>{icon}</div>
                            ))}
                            <div style={{ width: 28, height: 28, borderRadius: 5, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: "#ec4899", background: "rgba(236,72,153,0.2)" }}>✦</div>
                        </div>

                    </div>
                </div>
            </AbsoluteFill>

            {/* Text overlay — below dashboard */}
            <div style={{
                position: "absolute",
                bottom: 28,
                left: 0, right: 0,
                display: "flex", flexDirection: "column", alignItems: "center",
                pointerEvents: "none",
                opacity: coexistOp,
                transform: `translateY(${interpolate(frame, [155, 175], [10, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
            }}>
                <div style={{
                    fontSize: 32,
                    fontWeight: 500,
                    color: "rgba(255,255,255,0.85)",
                    letterSpacing: -0.3,
                    fontFamily: dmSans,
                }}>
                    They <span style={{ color: "#a78bfa", fontWeight: 600 }}>Coexist</span>.
                </div>
            </div>
        </AbsoluteFill>
    );
};
