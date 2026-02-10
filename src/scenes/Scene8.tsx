import React from "react";
import {
    AbsoluteFill,
    useCurrentFrame,
    interpolate,
    spring,
    useVideoConfig,
    staticFile,
    Img,
    OffthreadVideo,
    Sequence,
} from "remotion";
import { NoiseBackground } from "../components/NoiseBackground";

/**
 * Scene 8 — "The Visual Canvas" (frames 1518-1705 global, 187 local, ~6.2s)
 *
 * SRT 23 (local ~0–60):    "You work on a canvas."
 * SRT 24 (local ~60–120):  "Each step is represented as a block."
 * SRT 25 (local ~120–187): "These blocks are connected to show how information flows."
 *
 * Same dashboard shell as Scene 7 — seamless continuation.
 * The 4 nodes from Scene 7 are already placed on canvas.
 * They expand to show real images, edges draw between them, data packets flow.
 */

/* ── Sidebar items (identical to Scene 7) ── */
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

/* V3 loading continues from Scene 7 — completes early in this scene */
const V3_LOAD_DONE = 25;

/* ── Canvas nodes — carry over from Scene 7 end-state ── */
const CANVAS_NODES: Array<{
    id: string; x: number; y: number; w: number;
    startH: number; targetH: number;
    label: string; color: string; icon: string;
    expandDelay: number;
    subtext?: string;
    image?: string;
    images?: string[];
}> = [
    {
        id: "prompt", x: 120, y: 160, w: 200,
        startH: 100, targetH: 100,
        label: "Prompt", color: "#22c55e", icon: "T",
        expandDelay: 0,
        subtext: '"A man walking with a cat"',
    },
    {
        id: "image-upload", x: 120, y: 360, w: 200,
        startH: 100, targetH: 170,
        label: "Image Upload", color: "#a855f7", icon: "▲",
        expandDelay: 8,
        images: ["man-with-cat/man.png", "man-with-cat/cat.jpg"],
    },
    {
        id: "nano-banana", x: 480, y: 220, w: 200,
        startH: 180, targetH: 180,
        label: "Nano Banana", color: "#3b82f6", icon: "✦",
        expandDelay: 0,
        image: "man-with-cat/nanobanana output man with cat.jpeg",
    },
    {
        id: "veo3", x: 800, y: 220, w: 200,
        startH: 100, targetH: 190,
        label: "Veo 3.1 Generate", color: "#ec4899", icon: "◉",
        expandDelay: V3_LOAD_DONE,
        image: "man-with-cat/nanano banana man with cat last frame.png",
    },
];

/* ── Edge connections ── */
/* Edges already visible from Scene 7 — use negative delay so they appear at frame 0 */
const EDGES = [
    { from: "prompt", to: "nano-banana", delay: -20 },
    { from: "image-upload", to: "nano-banana", delay: -20 },
    { from: "nano-banana", to: "veo3", delay: -20 },
];

const hasLeftHandle = (id: string) => EDGES.some((e) => e.to === id);
const hasRightHandle = (id: string) => EDGES.some((e) => e.from === id);

export const Scene8: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    /* Animated node height (expands to reveal images) */
    const getNodeHeight = (node: (typeof CANVAS_NODES)[number]): number => {
        const progress = spring({
            frame: frame - node.expandDelay,
            fps,
            config: { damping: 14, stiffness: 120 },
        });
        return node.startH + (node.targetH - node.startH) * progress;
    };

    /* Handle positions for edge routing */
    const getHandles = (id: string) => {
        const node = CANVAS_NODES.find((n) => n.id === id)!;
        const h = getNodeHeight(node);
        const cy = node.y + h / 2;
        return { leftX: node.x, rightX: node.x + node.w, cy };
    };

    /* Continuous data-packet cycling — 45-frame loop */
    const packetPhase = (frame % 45) / 45;

    /* V3 loading spinner angle (same as Scene 7) */
    const spinAngle = (frame % 30) * 12;

    /* "Design the Process Visually" from Scene 7 — cross-fade out */
    const prevTextOp = interpolate(frame, [0, 15], [1, 0], { extrapolateRight: "clamp" });

    /* Caption at the end */
    const captionOp = interpolate(frame, [130, 155], [0, 1], { extrapolateRight: "clamp" });
    const captionY = interpolate(frame, [130, 155], [10, 0], { extrapolateRight: "clamp" });

    return (
        <AbsoluteFill style={{ fontFamily: "'Inter', sans-serif" }}>
            <NoiseBackground />

            {/* Dashboard shell — identical to Scene 7, fully visible from frame 0 */}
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
                    {/* ── Sidebar (identical to Scene 7) ── */}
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
                        {/* Top bar (identical to Scene 7) */}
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

                        {/* ── Edges (SVG) ── */}
                        <svg style={{ position: "absolute", top: CANVAS_OFFSET_Y, left: 0, width: "100%", height: "calc(100% - 44px)", overflow: "visible" }}>
                            {EDGES.map((edge) => {
                                const from = getHandles(edge.from);
                                const to = getHandles(edge.to);
                                const x1 = from.rightX;
                                const y1 = from.cy;
                                const x2 = to.leftX;
                                const y2 = to.cy;
                                const mx = (x1 + x2) / 2;

                                const edgeOp = interpolate(frame, [edge.delay, edge.delay + 15], [0, 1], {
                                    extrapolateLeft: "clamp", extrapolateRight: "clamp",
                                });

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

                                return (
                                    <g key={`${edge.from}-${edge.to}`} opacity={edgeOp}>
                                        <path
                                            d={`M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`}
                                            stroke="rgba(34,211,238,0.35)"
                                            strokeWidth={2}
                                            fill="none"
                                            strokeDasharray="6,5"
                                        />
                                        {/* Connection handles */}
                                        <circle cx={x1} cy={y1} r={5} fill="rgba(34,211,238,0.5)" stroke="rgba(34,211,238,0.8)" strokeWidth={1.5} />
                                        <circle cx={x2} cy={y2} r={5} fill="rgba(34,211,238,0.5)" stroke="rgba(34,211,238,0.8)" strokeWidth={1.5} />
                                        {/* Data packet */}
                                        {frame > edge.delay + 15 && (
                                            <circle cx={px} cy={py} r={5} fill="#22d3ee" opacity={packetOp} />
                                        )}
                                    </g>
                                );
                            })}
                        </svg>

                        {/* ── Nodes (expand to show images) ── */}
                        {CANVAS_NODES.map((node) => {
                            const h = getNodeHeight(node);
                            const imgOp = interpolate(
                                frame,
                                [node.expandDelay + 5, node.expandDelay + 22],
                                [0, 1],
                                { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
                            );

                            return (
                                <div key={node.id} style={{
                                    position: "absolute",
                                    left: node.x,
                                    top: CANVAS_OFFSET_Y + node.y,
                                    width: node.w,
                                    height: h,
                                    background: "rgba(18,18,18,0.95)",
                                    borderRadius: 12,
                                    border: `1px solid ${node.color}44`,
                                    boxShadow: `0 8px 30px rgba(0,0,0,0.4), 0 0 0 1px ${node.color}22`,
                                    overflow: "hidden",
                                }}>
                                    {/* Header */}
                                    <div style={{
                                        height: 28, background: `${node.color}cc`,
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
                                            <div style={{ display: "flex", gap: 4, opacity: imgOp }}>
                                                {node.images.map((img, i) => (
                                                    <Img key={i} src={staticFile(img)} style={{
                                                        width: (node.w - 24) / 2,
                                                        height: Math.max(h - 46, 0),
                                                        objectFit: "cover",
                                                        borderRadius: 6,
                                                        background: "rgba(0,0,0,0.3)",
                                                    }} />
                                                ))}
                                            </div>
                                        )}
                                        {node.image && (
                                            node.id === "veo3" && frame < V3_LOAD_DONE ? (
                                                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, padding: "8px 0" }}>
                                                    <svg width="24" height="24" viewBox="0 0 24 24">
                                                        <circle cx="12" cy="12" r="9" stroke="rgba(255,255,255,0.08)" strokeWidth="2.5" fill="none" />
                                                        <circle cx="12" cy="12" r="9" stroke={node.color} strokeWidth="2.5" fill="none"
                                                            strokeDasharray="20 36" strokeLinecap="round" transform={`rotate(${spinAngle} 12 12)`} />
                                                    </svg>
                                                    <span style={{ fontSize: 9, color: "rgba(255,255,255,0.3)" }}>Generating...</span>
                                                </div>
                                            ) : node.id === "veo3" ? (
                                                <Sequence from={V3_LOAD_DONE} layout="none">
                                                    <OffthreadVideo
                                                        src={staticFile("man-with-cat/man with cat output video from veo 3.mp4")}
                                                        muted
                                                        startFrom={1}
                                                        style={{
                                                            width: "100%",
                                                            height: Math.max(h - 46, 0),
                                                            objectFit: "contain",
                                                            borderRadius: 6,
                                                            background: "rgba(0,0,0,0.3)",
                                                            opacity: imgOp,
                                                        }}
                                                    />
                                                </Sequence>
                                            ) : (
                                                <Img src={staticFile(node.image)} style={{
                                                    width: "100%",
                                                    height: Math.max(h - 46, 0),
                                                    objectFit: "contain",
                                                    borderRadius: 6,
                                                    background: "rgba(0,0,0,0.3)",
                                                    opacity: imgOp,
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

                        {/* Scene 7 carry-over: "Design the Process Visually" — fades out */}
                        {prevTextOp > 0 && (
                            <div style={{
                                position: "absolute", bottom: 20, left: 0, right: 0,
                                textAlign: "center", opacity: prevTextOp,
                            }}>
                                <span style={{
                                    fontSize: 32, fontWeight: 600, color: "#3b82f6",
                                    textShadow: "0 0 40px rgba(59,130,246,0.35)",
                                }}>
                                    Design the Process Visually
                                </span>
                            </div>
                        )}

                        {/* Caption */}
                        <div style={{
                            position: "absolute", bottom: 16, left: 0, right: 0,
                            textAlign: "center",
                            opacity: captionOp,
                            transform: `translateY(${captionY}px)`,
                        }}>
                            <span style={{
                                fontSize: 30, fontWeight: 600, color: "white",
                                textShadow: "0 4px 20px rgba(0,0,0,0.7)",
                            }}>
                                Blocks connected — <span style={{ color: "#22d3ee" }}>information flows through</span>
                            </span>
                        </div>

                        {/* Bottom toolbar (identical to Scene 7) */}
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
