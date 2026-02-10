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
 * Scene 12 — "Visual Platform" (frames 2221-2382 global, 161 local, ~5.4s)
 * SRT 6-7: "Open canvas is a visual platform that supports your creative flow
 *           instead of replacing it."
 *
 * Visual: Realistic dashboard mimicking the real OpenCanvas UI — dense workflow
 *         with Prompt nodes, Image nodes with real thumbnails, Prompt Enhancer,
 *         Nano Banana outputs, dashed cyan edges. Real images from assets.
 */

const SIDEBAR_INPUT_NODES = [
    { label: "Prompt", desc: "Enter text or prompts", color: "#22c55e", icon: "T" },
    { label: "Image Upload", desc: "Upload images", color: "#a855f7", icon: "▲" },
    { label: "Video Upload", desc: "Upload videos (max 200MB)", color: "#6b7280", icon: "▶" },
    { label: "Sticky Note", desc: "A freeform note", color: "#f59e0b", icon: "■" },
];

const SIDEBAR_MEDIA_TOOLS = [
    { label: "Image Describer", desc: "Generate text descriptions", color: "#60a5fa", icon: "◎" },
    { label: "Video Describer", desc: "Generate text from video", color: "#60a5fa", icon: "◎" },
    { label: "Extract Video Frame", desc: "Extract a live frame", color: "#10b981", icon: "▣" },
];

const SIDEBAR_WIDTH = 220;
const CANVAS_OFFSET_Y = 44;

/* Realistic workflow nodes (mimicking the screenshot's layout) */
const CANVAS_NODES: Array<{
    id: string; x: number; y: number; w: number; h: number;
    label: string; color: string; icon: string; startFrame: number;
    image?: string; text?: string; hasButton?: boolean; btnLabel?: string; btnColor?: string;
}> = [
        /* Row 1: Prompt → Enhancer → Nano Banana output */
        {
            id: "prompt1", x: 30, y: 60, w: 170, h: 105, label: "Prompt", color: "#22c55e", icon: "T", startFrame: 10,
            text: "place the cat right next to the man legs in a fancy hotel lobby, same scene..."
        },
        {
            id: "enhancer", x: 255, y: 40, w: 170, h: 125, label: "Prompt Enhancer", color: "#8b5cf6", icon: "✦", startFrame: 18,
            text: "A tuxedo cat walks alongside a well-dressed man through an ornate hotel...", hasButton: true, btnLabel: "Enhance", btnColor: "#8b5cf6"
        },
        {
            id: "nb1", x: 490, y: 30, w: 165, h: 165, label: "Nano Banana", color: "#3b82f6", icon: "✦", startFrame: 28,
            image: "man-with-cat/nano banana man with cat first frame generated image.png"
        },

        /* Row 2: Image uploads with real thumbnails */
        {
            id: "img1", x: 30, y: 250, w: 155, h: 155, label: "Image Node", color: "#a855f7", icon: "▲", startFrame: 14,
            image: "man-with-cat/man.png"
        },
        {
            id: "img2", x: 215, y: 265, w: 155, h: 155, label: "Image Node", color: "#a855f7", icon: "▲", startFrame: 20,
            image: "man-with-cat/cat.jpg"
        },

        /* Middle: Crop + more NB outputs */
        { id: "crop", x: 420, y: 240, w: 145, h: 90, label: "Crop", color: "#6b7280", icon: "□", startFrame: 32 },
        {
            id: "nb2", x: 620, y: 215, w: 165, h: 165, label: "Nano Banana Pro", color: "#3b82f6", icon: "✦", startFrame: 38,
            image: "man-with-cat/nanobanana output man with cat.jpeg"
        },

        /* Second prompt chain */
        {
            id: "prompt2", x: 710, y: 50, w: 170, h: 95, label: "Prompt", color: "#22c55e", icon: "T", startFrame: 36,
            text: "Generate a Video: A tuxedo cat in a fancy ballroom..."
        },
        {
            id: "enhancer2", x: 930, y: 30, w: 170, h: 130, label: "Prompt Enhancer", color: "#8b5cf6", icon: "✦", startFrame: 42,
            text: "A stylish man in a charcoal suit walks confidently...", hasButton: true, btnLabel: "Enhance", btnColor: "#8b5cf6"
        },

        /* Final outputs */
        {
            id: "nb3", x: 860, y: 210, w: 165, h: 165, label: "Nano Banana", color: "#3b82f6", icon: "✦", startFrame: 48,
            image: "man-with-cat/nanano banana man with cat last frame.png"
        },
        {
            id: "veo", x: 1060, y: 230, w: 165, h: 165, label: "Veo 3.1", color: "#ec4899", icon: "◉", startFrame: 56,
            image: "tryon/the model wearing the glass and the clothes.png"
        },

        /* Sticky note */
        {
            id: "note", x: 455, y: 430, w: 150, h: 65, label: "Sticky Note", color: "#f59e0b", icon: "■", startFrame: 44,
            text: "Try vintage style next"
        },
    ];

const CANVAS_EDGES = [
    { from: "prompt1", to: "enhancer", drawStart: 22 },
    { from: "enhancer", to: "nb1", drawStart: 30 },
    { from: "img1", to: "nb1", drawStart: 26 },
    { from: "img2", to: "crop", drawStart: 34 },
    { from: "crop", to: "nb2", drawStart: 38 },
    { from: "nb1", to: "nb2", drawStart: 40 },
    { from: "prompt2", to: "enhancer2", drawStart: 44 },
    { from: "nb2", to: "nb3", drawStart: 50 },
    { from: "enhancer2", to: "nb3", drawStart: 52 },
    { from: "nb3", to: "veo", drawStart: 58 },
];

export const Scene12: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const dashOp = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: "clamp" });
    const gridOp = interpolate(frame, [10, 30], [0, 0.2], { extrapolateRight: "clamp" });
    const titleOp = interpolate(frame, [110, 130], [0, 1], { extrapolateRight: "clamp" });

    const getNodeCenter = (id: string) => {
        const n = CANVAS_NODES.find(nd => nd.id === id);
        if (!n) return { outX: 0, outY: 0, inX: 0, inY: 0 };
        return { outX: n.x + n.w, outY: n.y + n.h / 2, inX: n.x, inY: n.y + n.h / 2 };
    };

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
                        <div style={{
                            display: "flex", alignItems: "center", gap: 6,
                            padding: "8px 12px", borderRadius: 8,
                            background: "rgba(255,255,255,0.04)",
                            border: "1px solid rgba(255,255,255,0.06)",
                        }}>
                            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.15)" }}>🔍</span>
                            <span style={{ color: "rgba(255,255,255,0.2)", fontSize: 12 }}>Search nodes...</span>
                        </div>
                        <div style={{ display: "flex", gap: 5, marginBottom: 2 }}>
                            <div style={{ padding: "4px 8px", borderRadius: 5, background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.25)", fontSize: 10 }}>FROM Any</div>
                            <div style={{ padding: "4px 8px", borderRadius: 5, background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.25)", fontSize: 10 }}>TO Any</div>
                        </div>
                        <div style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.2)", letterSpacing: 1.5, textTransform: "uppercase", marginTop: 4 }}>Input Nodes</div>
                        {SIDEBAR_INPUT_NODES.map((node) => (
                            <div key={node.label} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 8px", borderRadius: 7, background: "rgba(255,255,255,0.02)" }}>
                                <div style={{ width: 28, height: 28, borderRadius: 6, background: `${node.color}18`, border: `1.5px solid ${node.color}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: node.color, fontWeight: 700 }}>{node.icon}</div>
                                <div><span style={{ fontSize: 11, color: "rgba(255,255,255,0.6)", fontWeight: 600, display: "block" }}>{node.label}</span><span style={{ fontSize: 8, color: "rgba(255,255,255,0.2)" }}>{node.desc}</span></div>
                            </div>
                        ))}
                        <div style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.2)", letterSpacing: 1.5, textTransform: "uppercase", marginTop: 8 }}>Media Tools</div>
                        {SIDEBAR_MEDIA_TOOLS.map((tool) => (
                            <div key={tool.label} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 8px", borderRadius: 7 }}>
                                <div style={{ width: 28, height: 28, borderRadius: 6, background: `${tool.color}12`, border: `1.5px solid ${tool.color}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: tool.color }}>{tool.icon}</div>
                                <div><span style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", fontWeight: 500, display: "block" }}>{tool.label}</span><span style={{ fontSize: 8, color: "rgba(255,255,255,0.15)" }}>{tool.desc}</span></div>
                            </div>
                        ))}
                    </div>

                    {/* Canvas */}
                    <div style={{ flex: 1, position: "relative" }}>
                        {/* Top bar */}
                        <div style={{ height: CANVAS_OFFSET_Y, borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", padding: "0 16px" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                <Img src={staticFile("logo.png")} style={{ width: 20, height: 20, borderRadius: 4, objectFit: "contain" }} />
                                <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, fontWeight: 500 }}>Consistent image a...</span>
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

                        {/* Edges */}
                        <svg style={{ position: "absolute", top: CANVAS_OFFSET_Y, left: 0, width: "100%", height: "calc(100% - 44px)", overflow: "visible", pointerEvents: "none" }}>
                            {CANVAS_EDGES.map((edge, i) => {
                                if (frame < edge.drawStart) return null;
                                const f = getNodeCenter(edge.from);
                                const t = getNodeCenter(edge.to);
                                const mx = (f.outX + t.inX) / 2;
                                const eOp = interpolate(frame, [edge.drawStart, edge.drawStart + 10], [0, 0.6], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
                                return (
                                    <g key={i} opacity={eOp}>
                                        <path d={`M ${f.outX} ${f.outY} C ${mx} ${f.outY}, ${mx} ${t.inY}, ${t.inX} ${t.inY}`} stroke="rgba(34,211,238,0.45)" strokeWidth={2} fill="none" strokeDasharray="6,5" />
                                        <circle cx={f.outX} cy={f.outY} r={4} fill="rgba(34,211,238,0.6)" />
                                        <circle cx={t.inX} cy={t.inY} r={4} fill="rgba(34,211,238,0.6)" />
                                    </g>
                                );
                            })}
                        </svg>

                        {/* Nodes */}
                        {CANVAS_NODES.map((node) => {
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
                                    boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
                                    overflow: "hidden", display: "flex", flexDirection: "column",
                                }}>
                                    <div style={{ height: 22, background: `${node.color}cc`, flexShrink: 0, display: "flex", alignItems: "center", padding: "0 8px", gap: 4, fontSize: 8, fontWeight: 700, color: "rgba(0,0,0,0.8)" }}>
                                        <span style={{ fontSize: 7 }}>{node.icon}</span>{node.label}
                                        <div style={{ flex: 1 }} />
                                        <div style={{ width: 5, height: 5, borderRadius: 3, background: "rgba(0,0,0,0.2)" }} />
                                    </div>
                                    <div style={{ flex: 1, position: "relative" }}>
                                        {node.image && <Img src={staticFile(node.image)} style={{ width: "100%", height: "100%", objectFit: "cover" }} />}
                                        {node.text && <div style={{ padding: "5px 7px", fontSize: 7, color: "rgba(255,255,255,0.35)", lineHeight: 1.4, overflow: "hidden" }}>{node.text}</div>}
                                        {node.hasButton && <div style={{ position: "absolute", bottom: 5, right: 5, padding: "2px 8px", borderRadius: 3, background: node.btnColor, color: "white", fontSize: 7, fontWeight: 700 }}>{node.btnLabel}</div>}
                                    </div>
                                </div>
                            );
                        })}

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
            }}>
                <div style={{
                    opacity: titleOp,
                    fontSize: 32,
                    fontWeight: 500,
                    color: "rgba(255,255,255,0.85)",
                    letterSpacing: -0.3,
                    fontFamily: dmSans,
                    transform: `translateY(${interpolate(frame, [110, 130], [10, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
                }}>
                    Your Creative Flow. <span style={{ fontWeight: 300, color: "rgba(255,255,255,0.45)" }}>Supported.</span> <span style={{ color: "#60a5fa", fontWeight: 600 }}>Never Replaced.</span>
                </div>
            </div>
        </AbsoluteFill>
    );
};
