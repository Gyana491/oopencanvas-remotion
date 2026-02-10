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
 * Scene 14 — "Your Space" (frames 2578-2784 global, 206 local, ~6.9s)
 * SRT: "Your visual workflows live inside a space you control.
 *       You can literally see your thinking on the canvas, build processes."
 *
 * Visual: Dashboard with dense workflow → Share Workflow modal slides in →
 *         transitions to Export Workflow modal. Matches real screenshots.
 */

const SIDEBAR_WIDTH = 220;
const CANVAS_OFFSET_Y = 44;

const SIDEBAR_INPUT_NODES = [
    { label: "Prompt", desc: "Enter text or prompts", color: "#22c55e", icon: "T" },
    { label: "Image Upload", desc: "Upload images", color: "#a855f7", icon: "▲" },
    { label: "Video Upload", desc: "Upload videos", color: "#6b7280", icon: "▶" },
    { label: "Sticky Note", desc: "A freeform note", color: "#f59e0b", icon: "■" },
];

const SIDEBAR_MEDIA_TOOLS = [
    { label: "Nano Banana", desc: "Image generation", color: "#3b82f6", icon: "✦" },
    { label: "Veo 3.1", desc: "Video generation", color: "#ec4899", icon: "◉" },
    { label: "Prompt Enhancer", desc: "Improve prompts", color: "#8b5cf6", icon: "✦" },
    { label: "Image Describer", desc: "Describe images", color: "#60a5fa", icon: "◎" },
];

/* Background workflow nodes (visible behind modals) */
const BG_NODES: Array<{
    id: string; x: number; y: number; w: number; h: number;
    label: string; color: string; image?: string;
}> = [
        { id: "b1", x: 40, y: 80, w: 140, h: 110, label: "Prompt", color: "#22c55e" },
        { id: "b2", x: 40, y: 240, w: 130, h: 120, label: "Image", color: "#a855f7", image: "man-with-cat/man.png" },
        { id: "b3", x: 260, y: 140, w: 140, h: 130, label: "Nano Banana", color: "#3b82f6", image: "man-with-cat/nano banana man with cat first frame generated image.png" },
        { id: "b4", x: 480, y: 100, w: 130, h: 120, label: "Crop", color: "#6b7280" },
        { id: "b5", x: 480, y: 270, w: 140, h: 130, label: "Nano Banana", color: "#3b82f6", image: "man-with-cat/nanobanana output man with cat.jpeg" },
        { id: "b6", x: 700, y: 180, w: 150, h: 140, label: "Veo 3.1", color: "#ec4899", image: "tryon/the model wearing the glass and the clothes.png" },
        { id: "b7", x: 920, y: 120, w: 130, h: 100, label: "Prompt", color: "#22c55e" },
        { id: "b8", x: 920, y: 280, w: 130, h: 120, label: "Output", color: "#10b981", image: "man-with-cat/nanano banana man with cat last frame.png" },
    ];

const BG_EDGES = [
    { x1: 180, y1: 135, x2: 260, y2: 205 },
    { x1: 170, y1: 300, x2: 260, y2: 220 },
    { x1: 400, y1: 205, x2: 480, y2: 160 },
    { x1: 400, y1: 210, x2: 480, y2: 335 },
    { x1: 610, y1: 160, x2: 700, y2: 250 },
    { x1: 620, y1: 335, x2: 700, y2: 260 },
    { x1: 850, y1: 250, x2: 920, y2: 170 },
    { x1: 850, y1: 260, x2: 920, y2: 340 },
];

export const Scene14: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const dashOp = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" });
    const gridOp = interpolate(frame, [8, 20], [0, 0.2], { extrapolateRight: "clamp" });

    /* Background nodes stagger in */
    const bgNodeStagger = (i: number) => {
        const start = 8 + i * 4;
        return {
            scale: spring({ frame: frame - start, fps, config: { damping: 14, stiffness: 160 } }),
            op: interpolate(frame, [start, start + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        };
    };

    /* Share modal: appears at frame 60, stays until frame 120 */
    const shareModalOp = interpolate(frame, [55, 65, 115, 125], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const shareModalY = interpolate(frame, [55, 65], [30, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

    /* Export modal: appears at frame 125, stays until end */
    const exportModalOp = interpolate(frame, [120, 132, 190, 206], [0, 1, 1, 0.8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const exportModalY = interpolate(frame, [120, 132], [30, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

    /* Backdrop dim when modals are showing */
    const backdrop = interpolate(frame, [55, 65, 115, 125], [0, 0.5, 0.5, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
        + interpolate(frame, [120, 132], [0, 0.5], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

    /* Copy link animation in share modal */
    const copyFlash = interpolate(frame, [85, 90, 100, 105], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

    /* Text overlay */
    const textOp = interpolate(frame, [170, 190], [0, 1], { extrapolateRight: "clamp" });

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
                        {SIDEBAR_MEDIA_TOOLS.map((t) => (
                            <div key={t.label} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 8px", borderRadius: 7 }}>
                                <div style={{ width: 28, height: 28, borderRadius: 6, background: `${t.color}12`, border: `1.5px solid ${t.color}33`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, color: t.color }}>{t.icon}</div>
                                <div><span style={{ fontSize: 10, color: "rgba(255,255,255,0.4)", fontWeight: 500, display: "block" }}>{t.label}</span><span style={{ fontSize: 8, color: "rgba(255,255,255,0.15)" }}>{t.desc}</span></div>
                            </div>
                        ))}
                    </div>

                    {/* Canvas */}
                    <div style={{ flex: 1, position: "relative" }}>
                        {/* Top bar */}
                        <div style={{ height: CANVAS_OFFSET_Y, borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", padding: "0 16px", zIndex: 1, position: "relative" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                <Img src={staticFile("logo.png")} style={{ width: 20, height: 20, borderRadius: 4, objectFit: "contain" }} />
                                <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, fontWeight: 500 }}>Man with Cat — Pipeline</span>
                                <span style={{ fontSize: 11, color: "rgba(255,255,255,0.15)" }}>✏️</span>
                            </div>
                            <div style={{ flex: 1 }} />
                            <div style={{ display: "flex", gap: 8 }}>
                                <div style={{ padding: "5px 14px", borderRadius: 6, background: frame >= 55 && frame < 125 ? "rgba(59,130,246,0.3)" : "rgba(255,255,255,0.06)", color: frame >= 55 && frame < 125 ? "#93c5fd" : "rgba(255,255,255,0.4)", fontSize: 12, display: "flex", alignItems: "center", gap: 5, transition: "background 0.3s" }}><span style={{ fontSize: 10 }}>↗</span> Share</div>
                                <div style={{ padding: "5px 14px", borderRadius: 6, background: frame >= 120 ? "rgba(59,130,246,0.3)" : "rgba(255,255,255,0.06)", color: frame >= 120 ? "#93c5fd" : "rgba(255,255,255,0.4)", fontSize: 12, display: "flex", alignItems: "center", gap: 5 }}><span style={{ fontSize: 10 }}>↓</span> Export</div>
                            </div>
                        </div>

                        {/* Grid */}
                        <div style={{ position: "absolute", top: CANVAS_OFFSET_Y, left: 0, right: 0, bottom: 0, backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.06) 1px, transparent 1px)", backgroundSize: "24px 24px", opacity: gridOp }} />

                        {/* Background edges */}
                        <svg style={{ position: "absolute", top: CANVAS_OFFSET_Y, left: 0, width: "100%", height: "calc(100% - 44px)", overflow: "visible", pointerEvents: "none" }}>
                            {BG_EDGES.map((e, i) => {
                                const mx = (e.x1 + e.x2) / 2;
                                return (
                                    <path key={i} d={`M ${e.x1} ${e.y1} C ${mx} ${e.y1}, ${mx} ${e.y2}, ${e.x2} ${e.y2}`}
                                        stroke="rgba(34,211,238,0.3)" strokeWidth={1.5} fill="none" strokeDasharray="6,5" />
                                );
                            })}
                        </svg>

                        {/* Background workflow nodes */}
                        {BG_NODES.map((node, i) => {
                            const { scale, op } = bgNodeStagger(i);
                            return (
                                <div key={node.id} style={{
                                    position: "absolute", left: node.x, top: CANVAS_OFFSET_Y + node.y,
                                    width: node.w, height: node.h,
                                    background: "rgba(18,18,18,0.96)", borderRadius: 10,
                                    border: `1px solid ${node.color}40`,
                                    transform: `scale(${scale})`, opacity: op,
                                    boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
                                    overflow: "hidden", display: "flex", flexDirection: "column",
                                }}>
                                    <div style={{ height: 20, background: `${node.color}cc`, flexShrink: 0, display: "flex", alignItems: "center", padding: "0 8px", fontSize: 7, fontWeight: 700, color: "rgba(0,0,0,0.8)" }}>{node.label}</div>
                                    {node.image && <Img src={staticFile(node.image)} style={{ flex: 1, width: "100%", objectFit: "cover" }} />}
                                </div>
                            );
                        })}

                        {/* Modal backdrop */}
                        {(frame >= 55) && (
                            <div style={{
                                position: "absolute", top: CANVAS_OFFSET_Y, left: 0, right: 0, bottom: 0,
                                background: `rgba(0,0,0,${Math.min(backdrop, 0.6)})`,
                                zIndex: 10,
                            }} />
                        )}

                        {/* ═══ SHARE WORKFLOW MODAL ═══ */}
                        {frame >= 55 && frame < 130 && (
                            <div style={{
                                position: "absolute", top: "50%", left: "50%",
                                transform: `translate(-50%, calc(-50% + ${shareModalY}px))`,
                                width: 420, zIndex: 20,
                                opacity: shareModalOp,
                                background: "rgba(22,22,22,0.98)",
                                borderRadius: 14,
                                border: "1px solid rgba(255,255,255,0.1)",
                                boxShadow: "0 24px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.05)",
                                padding: "24px",
                            }}>
                                <div style={{ fontSize: 16, fontWeight: 700, color: "white", marginBottom: 6 }}>Share Workflow</div>
                                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: 18 }}>Generate a read-only share link for your workflow</div>

                                {/* URL field */}
                                <div style={{
                                    display: "flex", alignItems: "center", gap: 8,
                                    padding: "10px 14px", borderRadius: 8,
                                    background: "rgba(255,255,255,0.04)",
                                    border: "1px solid rgba(255,255,255,0.08)",
                                    marginBottom: 16,
                                }}>
                                    <span style={{ fontSize: 11, color: "rgba(255,255,255,0.15)" }}>🔗</span>
                                    <span style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>https://opencanvas.app/share/w-a8f3k2...</span>
                                </div>

                                {/* Copy Link button — flashes green on "click" */}
                                <div style={{
                                    padding: "10px 0", borderRadius: 8, textAlign: "center",
                                    background: copyFlash > 0.5 ? "rgba(34,197,94,0.3)" : "rgba(59,130,246,0.2)",
                                    color: copyFlash > 0.5 ? "#86efac" : "#93c5fd",
                                    fontSize: 13, fontWeight: 600,
                                    border: `1px solid ${copyFlash > 0.5 ? "rgba(34,197,94,0.4)" : "rgba(59,130,246,0.3)"}`,
                                    marginBottom: 12,
                                }}>
                                    {copyFlash > 0.5 ? "✓ Link Copied!" : "Copy Link"}
                                </div>

                                <div style={{ display: "flex", gap: 8 }}>
                                    <div style={{ flex: 1, padding: "8px 0", borderRadius: 7, textAlign: "center", background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.35)", fontSize: 12, border: "1px solid rgba(255,255,255,0.06)" }}>Close</div>
                                    <div style={{ flex: 1, padding: "8px 0", borderRadius: 7, textAlign: "center", background: "rgba(239,68,68,0.15)", color: "#fca5a5", fontSize: 12, border: "1px solid rgba(239,68,68,0.3)" }}>Stop Sharing</div>
                                </div>
                            </div>
                        )}

                        {/* ═══ EXPORT WORKFLOW MODAL ═══ */}
                        {frame >= 120 && (
                            <div style={{
                                position: "absolute", top: "50%", left: "50%",
                                transform: `translate(-50%, calc(-50% + ${exportModalY}px))`,
                                width: 420, zIndex: 20,
                                opacity: exportModalOp,
                                background: "rgba(22,22,22,0.98)",
                                borderRadius: 14,
                                border: "1px solid rgba(255,255,255,0.1)",
                                boxShadow: "0 24px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.05)",
                                padding: "24px",
                            }}>
                                <div style={{ fontSize: 16, fontWeight: 700, color: "white", marginBottom: 6 }}>Export Workflow</div>
                                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", marginBottom: 20 }}>Choose how you want to export your workflow</div>

                                {/* Export with Assets (ZIP) */}
                                <div style={{
                                    padding: "14px 16px", borderRadius: 10, marginBottom: 10,
                                    background: "rgba(59,130,246,0.08)",
                                    border: "1px solid rgba(59,130,246,0.25)",
                                    display: "flex", alignItems: "center", gap: 12,
                                }}>
                                    <div style={{ width: 36, height: 36, borderRadius: 8, background: "rgba(59,130,246,0.2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>📦</div>
                                    <div>
                                        <div style={{ fontSize: 13, fontWeight: 600, color: "#93c5fd" }}>Export with Assets (ZIP)</div>
                                        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.3)", marginTop: 2 }}>Includes all images, videos, and workflow data</div>
                                    </div>
                                </div>

                                {/* Workflow Only (JSON) */}
                                <div style={{
                                    padding: "14px 16px", borderRadius: 10, marginBottom: 16,
                                    background: "rgba(255,255,255,0.03)",
                                    border: "1px solid rgba(255,255,255,0.08)",
                                    display: "flex", alignItems: "center", gap: 12,
                                }}>
                                    <div style={{ width: 36, height: 36, borderRadius: 8, background: "rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16 }}>📄</div>
                                    <div>
                                        <div style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.6)" }}>Workflow Only (JSON)</div>
                                        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.25)", marginTop: 2 }}>Lightweight — just the workflow structure</div>
                                    </div>
                                </div>

                                <div style={{ padding: "9px 0", borderRadius: 7, textAlign: "center", background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.35)", fontSize: 12, border: "1px solid rgba(255,255,255,0.06)" }}>Cancel</div>
                            </div>
                        )}

                        {/* Bottom toolbar */}
                        <div style={{ position: "absolute", bottom: 14, left: "50%", transform: "translateX(-50%)", display: "flex", gap: 3, padding: "5px 8px", background: "rgba(30,30,30,0.95)", borderRadius: 10, border: "1px solid rgba(255,255,255,0.08)", zIndex: 5 }}>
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
                opacity: textOp,
                transform: `translateY(${interpolate(frame, [170, 190], [10, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`,
            }}>
                <div style={{
                    fontSize: 32,
                    fontWeight: 500,
                    color: "rgba(255,255,255,0.85)",
                    letterSpacing: -0.3,
                    fontFamily: dmSans,
                }}>
                    A Space <span style={{ color: "#60a5fa", fontWeight: 600 }}>You Control</span>.
                </div>
            </div>
        </AbsoluteFill>
    );
};
