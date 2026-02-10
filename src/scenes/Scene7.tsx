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
 * Scene 7 — "OpenCanvas Reveal" (frames 1303-1518 global, 215 local, ~7.2s)
 *
 * SRT 20 (local 0–72):    "OpenCanvas approaches this differently."
 * SRT 21 (local 72–163):  "Instead of typing everything into a chat, OpenCanvas lets"
 * SRT 22 (local 163–215): "you design the process visually."
 *
 * Visual flow:
 *   Phase 1 (0–75):   Logo + "Approaches this differently" rise from below
 *   Phase 2 (60–215): Dashboard (Apple-style 3D reveal) with realistic cursor interaction:
 *     1. Drag Prompt → drop (text content appears)
 *     2. Drag Image Upload → drop (filenames appear)
 *     3. Drag Nano Banana → drop → cursor clicks "Generate Image" → loading → image result
 *     4. Edges draw: Prompt→NB, ImageUpload→NB
 *     5. Drag Veo 3.1 → drop → edge NB→V3 draws
 *     6. Cursor clicks "Generate Video" → loading (continues into Scene 8)
 */

/* ── Sidebar node library (consistent with Scene 8/9) ── */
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

/* ── Drag sequence (compressed timing — room for generate clicks) ── */
const DRAG_SEQUENCE = [
    {
        sidebarIdx: 0, section: "input" as const,
        startFrame: 88, dropFrame: 102,
        dropX: 120, dropY: 160,
        nodeLabel: "Prompt", nodeColor: "#22c55e", nodeIcon: "T",
    },
    {
        sidebarIdx: 1, section: "input" as const,
        startFrame: 107, dropFrame: 121,
        dropX: 120, dropY: 360,
        nodeLabel: "Image Upload", nodeColor: "#a855f7", nodeIcon: "▲",
    },
    {
        sidebarIdx: 0, section: "media" as const,
        startFrame: 126, dropFrame: 140,
        dropX: 480, dropY: 220,
        nodeLabel: "Nano Banana", nodeColor: "#3b82f6", nodeIcon: "✦",
    },
    {
        sidebarIdx: 1, section: "media" as const,
        startFrame: 172, dropFrame: 186,
        dropX: 800, dropY: 220,
        nodeLabel: "Veo 3.1 Generate", nodeColor: "#ec4899", nodeIcon: "◉",
    },
];

/* ── Generate-click events after dropping AI nodes ── */
const NB_CLICK = 148;
const NB_LOAD_DONE = 167;
const V3_CLICK = 195;

/* ── Edges drawn during this scene ── */
const SCENE_EDGES = [
    { fromIdx: 0, toIdx: 2, drawStart: 155 },
    { fromIdx: 1, toIdx: 2, drawStart: 158 },
    { fromIdx: 2, toIdx: 3, drawStart: 189 },
];

/* Sidebar layout constants */
const SIDEBAR_WIDTH = 220;
const SIDEBAR_INPUT_START_Y = 100;
const SIDEBAR_ITEM_HEIGHT = 38;
const SIDEBAR_MEDIA_START_Y = 300;

const getSidebarItemCenter = (section: "input" | "media", idx: number): { x: number; y: number } => {
    const baseY = section === "input" ? SIDEBAR_INPUT_START_Y : SIDEBAR_MEDIA_START_Y;
    return { x: SIDEBAR_WIDTH / 2, y: baseY + idx * SIDEBAR_ITEM_HEIGHT + SIDEBAR_ITEM_HEIGHT / 2 };
};

const CANVAS_OFFSET_X = SIDEBAR_WIDTH;
const CANVAS_OFFSET_Y = 44;
const DASH_LEFT = 210;
const DASH_TOP = 170;

export const Scene7: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    /* ──── Blue glow ──── */
    const glowY = interpolate(frame, [0, 50], [400, -50], { extrapolateRight: "clamp" });
    const glowScale = interpolate(frame, [0, 50], [0.3, 1.6], { extrapolateRight: "clamp" });
    const glowOp = interpolate(frame, [0, 25, 80, 110], [0, 0.55, 0.35, 0.12], { extrapolateRight: "clamp" });

    /* ──── Phase 1: Logo + title rise from bottom ──── */
    const logoSpring = spring({ frame: frame - 8, fps, config: { damping: 14, stiffness: 120 } });
    const logoY = interpolate(frame, [5, 35], [180, 0], { extrapolateRight: "clamp" });
    const logoOp = interpolate(frame, [5, 20], [0, 1], { extrapolateRight: "clamp" });
    const subRiseY = interpolate(frame, [25, 55], [60, 0], { extrapolateRight: "clamp" });
    const subOp = interpolate(frame, [25, 45], [0, 1], { extrapolateRight: "clamp" });
    const phase1Op = interpolate(frame, [58, 80], [1, 0], { extrapolateRight: "clamp" });

    /* ──── Phase 2: Dashboard — Apple MacBook-style 3D reveal ──── */
    const dashRevealSpring = spring({ frame: frame - 55, fps, config: { damping: 18, stiffness: 55, mass: 1.3 } });
    const dashOp = interpolate(frame, [55, 75], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
    const dashScale = interpolate(dashRevealSpring, [0, 1], [0.4, 1]);
    const dashTiltX = interpolate(dashRevealSpring, [0, 1], [35, 0]);
    const dashRiseY = interpolate(dashRevealSpring, [0, 1], [420, 0]);
    const gridOp = interpolate(frame, [90, 120], [0, 0.2], { extrapolateRight: "clamp" });

    /* ──── Node generation states ──── */
    const nbIsLoading = frame >= NB_CLICK && frame < NB_LOAD_DONE;
    const nbIsGenerated = frame >= NB_LOAD_DONE;
    const v3IsLoading = frame >= V3_CLICK;
    const nbExpandSpring = spring({ frame: frame - NB_LOAD_DONE, fps, config: { damping: 14, stiffness: 160 } });
    const nbHeight = nbIsGenerated ? 100 + 80 * nbExpandSpring : 100;
    const spinAngle = (frame % 30) * 12;

    const getNodeHeight = (idx: number): number => (idx === 2 ? nbHeight : 100);

    /* "Design the Process Visually" text */
    const designOp = interpolate(frame, [200, 215], [0, 1], { extrapolateRight: "clamp" });
    const designY = interpolate(frame, [200, 215], [15, 0], { extrapolateRight: "clamp" });

    /* ──── Cursor position — full timeline ──── */
    const getCursorPos = (): { x: number; y: number; visible: boolean; clicking: boolean } => {
        if (frame < 82) return { x: 960, y: 1200, visible: false, clicking: false };

        const toScr = (cx: number, cy: number) => ({
            x: DASH_LEFT + CANVAS_OFFSET_X + cx,
            y: DASH_TOP + CANVAS_OFFSET_Y + cy,
        });
        const sideScr = (section: "input" | "media", idx: number) => {
            const c = getSidebarItemCenter(section, idx);
            return { x: DASH_LEFT + c.x, y: DASH_TOP + c.y };
        };
        const btnScr = (di: number) => {
            const d = DRAG_SEQUENCE[di];
            return toScr(d.dropX + 100, d.dropY + 56);
        };
        const lrp = (a: number, b: number, t: number) => a + (b - a) * t;

        /* Enter from bottom */
        if (frame < 88) {
            const t = interpolate(frame, [82, 88], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            const s = sideScr("input", 0);
            return { x: lrp(400, s.x, t), y: lrp(900, s.y, t), visible: true, clicking: false };
        }

        /* Drag 0: Prompt */
        if (frame <= 102) {
            const s = sideScr("input", 0); const d = toScr(120, 160);
            const t = interpolate(frame, [88, 102], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return { x: lrp(s.x, d.x, t), y: lrp(s.y, d.y, t), visible: true, clicking: true };
        }

        /* Move to sidebar → Drag 1 */
        if (frame < 107) {
            const f = toScr(120, 160); const to = sideScr("input", 1);
            const t = interpolate(frame, [102, 107], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return { x: lrp(f.x, to.x, t), y: lrp(f.y, to.y, t), visible: true, clicking: false };
        }

        /* Drag 1: Image Upload */
        if (frame <= 121) {
            const s = sideScr("input", 1); const d = toScr(120, 360);
            const t = interpolate(frame, [107, 121], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return { x: lrp(s.x, d.x, t), y: lrp(s.y, d.y, t), visible: true, clicking: true };
        }

        /* Move to sidebar → Drag 2 */
        if (frame < 126) {
            const f = toScr(120, 360); const to = sideScr("media", 0);
            const t = interpolate(frame, [121, 126], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return { x: lrp(f.x, to.x, t), y: lrp(f.y, to.y, t), visible: true, clicking: false };
        }

        /* Drag 2: Nano Banana */
        if (frame <= 140) {
            const s = sideScr("media", 0); const d = toScr(480, 220);
            const t = interpolate(frame, [126, 140], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return { x: lrp(s.x, d.x, t), y: lrp(s.y, d.y, t), visible: true, clicking: true };
        }

        /* Move cursor to NB Generate button */
        if (frame < NB_CLICK) {
            const f = toScr(480, 220); const to = btnScr(2);
            const t = interpolate(frame, [140, NB_CLICK - 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return { x: lrp(f.x, to.x, t), y: lrp(f.y, to.y, t), visible: true, clicking: false };
        }

        /* Click Generate on NB */
        if (frame < NB_CLICK + 2) {
            const p = btnScr(2);
            return { ...p, visible: true, clicking: true };
        }

        /* Hold near NB while loading */
        if (frame < NB_LOAD_DONE + 1) {
            const p = btnScr(2);
            return { x: p.x + 20, y: p.y - 30, visible: true, clicking: false };
        }

        /* Move to sidebar → Drag 3 */
        if (frame < 172) {
            const f = btnScr(2); const to = sideScr("media", 1);
            const t = interpolate(frame, [NB_LOAD_DONE + 1, 172], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return { x: lrp(f.x, to.x, t), y: lrp(f.y, to.y, t), visible: true, clicking: false };
        }

        /* Drag 3: Veo 3.1 */
        if (frame <= 186) {
            const s = sideScr("media", 1); const d = toScr(800, 220);
            const t = interpolate(frame, [172, 186], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return { x: lrp(s.x, d.x, t), y: lrp(s.y, d.y, t), visible: true, clicking: true };
        }

        /* Move to V3 Generate button */
        if (frame < V3_CLICK) {
            const f = toScr(800, 220); const to = btnScr(3);
            const t = interpolate(frame, [186, V3_CLICK - 1], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return { x: lrp(f.x, to.x, t), y: lrp(f.y, to.y, t), visible: true, clicking: false };
        }

        /* Click Generate on V3 */
        if (frame < V3_CLICK + 2) {
            const p = btnScr(3);
            return { ...p, visible: true, clicking: true };
        }

        /* Hold near V3 while loading (rest of scene) */
        const p = btnScr(3);
        return { x: p.x + 20, y: p.y - 30, visible: true, clicking: false };
    };

    const cursor = getCursorPos();

    /* ──── Node body renderer ──── */
    const renderNodeBody = (di: number, h: number, color: string) => {
        if (di === 0) {
            return <div style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", lineHeight: 1.4 }}>&quot;A man walking with a cat&quot;</div>;
        }
        if (di === 1) {
            return <div style={{ fontSize: 10, color: "rgba(255,255,255,0.35)", lineHeight: 1.4 }}>man.png, cat.jpg</div>;
        }
        if (di === 2) {
            if (nbIsGenerated) {
                const imgOp = interpolate(frame, [NB_LOAD_DONE, NB_LOAD_DONE + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
                return <Img src={staticFile("man-with-cat/nanobanana output man with cat.jpeg")} style={{
                    width: "100%", height: Math.max(h - 42, 40), objectFit: "contain", borderRadius: 6, background: "rgba(0,0,0,0.3)", opacity: imgOp,
                }} />;
            }
            if (nbIsLoading) {
                return (
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, padding: "8px 0" }}>
                        <svg width="24" height="24" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="9" stroke="rgba(255,255,255,0.08)" strokeWidth="2.5" fill="none" />
                            <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2.5" fill="none"
                                strokeDasharray="20 36" strokeLinecap="round" transform={`rotate(${spinAngle} 12 12)`} />
                        </svg>
                        <span style={{ fontSize: 9, color: "rgba(255,255,255,0.3)" }}>Generating...</span>
                    </div>
                );
            }
            const btnHl = frame >= 144 && frame < NB_CLICK + 2;
            return (
                <div style={{ display: "flex", justifyContent: "center", padding: "8px 0" }}>
                    <div style={{
                        padding: "5px 14px", borderRadius: 6,
                        background: btnHl ? `${color}55` : `${color}22`,
                        border: `1px solid ${color}${btnHl ? "aa" : "66"}`,
                        color, fontSize: 10, fontWeight: 600,
                    }}>▶ Generate Image</div>
                </div>
            );
        }
        /* di === 3: Veo 3.1 */
        if (v3IsLoading) {
            return (
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, padding: "8px 0" }}>
                    <svg width="24" height="24" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="9" stroke="rgba(255,255,255,0.08)" strokeWidth="2.5" fill="none" />
                        <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2.5" fill="none"
                            strokeDasharray="20 36" strokeLinecap="round" transform={`rotate(${spinAngle} 12 12)`} />
                    </svg>
                    <span style={{ fontSize: 9, color: "rgba(255,255,255,0.3)" }}>Generating...</span>
                </div>
            );
        }
        const btnHl = frame >= 191 && frame < V3_CLICK + 2;
        return (
            <div style={{ display: "flex", justifyContent: "center", padding: "8px 0" }}>
                <div style={{
                    padding: "5px 14px", borderRadius: 6,
                    background: btnHl ? `${color}55` : `${color}22`,
                    border: `1px solid ${color}${btnHl ? "aa" : "66"}`,
                    color, fontSize: 10, fontWeight: 600,
                }}>▶ Generate Video</div>
            </div>
        );
    };

    return (
        <AbsoluteFill style={{ fontFamily: "'Inter', sans-serif" }}>
            <NoiseBackground />

            {/* ── Blue glow ── */}
            <div style={{
                position: "absolute", left: "50%", top: "50%",
                width: 1200, height: 1200,
                transform: `translate(-50%, ${glowY}px) scale(${glowScale})`,
                background: "radial-gradient(ellipse, rgba(59,130,246,0.28) 0%, rgba(59,130,246,0.08) 40%, transparent 70%)",
                filter: "blur(90px)", opacity: glowOp, pointerEvents: "none",
            }} />

            {/* ════ PHASE 1: Logo + "Approaches this differently" ════ */}
            <AbsoluteFill style={{ opacity: phase1Op }}>
                <div style={{
                    position: "absolute", top: "50%", left: "50%",
                    transform: `translate(-50%, -50%) translateY(${logoY}px)`,
                    display: "flex", flexDirection: "column", alignItems: "center", gap: 24,
                }}>
                    <div style={{
                        display: "flex", alignItems: "center", gap: 22,
                        transform: `scale(${logoSpring})`, opacity: logoOp,
                    }}>
                        <div style={{
                            width: 88, height: 88, borderRadius: 22,
                            background: "rgba(25,25,25,0.9)",
                            border: "1px solid rgba(59,130,246,0.15)",
                            boxShadow: "0 12px 40px rgba(0,0,0,0.5), 0 0 60px rgba(59,130,246,0.1)",
                            display: "flex", alignItems: "center", justifyContent: "center",
                            overflow: "hidden",
                        }}>
                            <Img src={staticFile("logo.png")} style={{ width: 68, height: 68, objectFit: "contain" }} />
                        </div>
                        <span style={{
                            fontSize: 76, fontWeight: 700, color: "white",
                            letterSpacing: -3, textShadow: "0 4px 30px rgba(0,0,0,0.5)",
                        }}>OpenCanvas</span>
                    </div>
                    <div style={{
                        width: 60, height: 2, borderRadius: 1, opacity: subOp,
                        background: "linear-gradient(90deg, transparent, #3b82f6, transparent)",
                    }} />
                    <div style={{
                        opacity: subOp, transform: `translateY(${subRiseY}px)`,
                        fontSize: 30, fontWeight: 300, color: "rgba(255,255,255,0.55)", letterSpacing: 2,
                    }}>Approaches this differently.</div>
                </div>
            </AbsoluteFill>

            {/* ════ PHASE 2: Dashboard — Apple-style 3D reveal ════ */}
            <AbsoluteFill style={{
                opacity: dashOp,
                perspective: 1800,
                perspectiveOrigin: "50% 80%",
            }}>
                <div style={{
                    position: "absolute", top: "50%", left: "50%",
                    transform: `translate(-50%, -50%) translateY(${dashRiseY}px) rotateX(${dashTiltX}deg) scale(${dashScale})`,
                    transformOrigin: "50% 100%",
                    width: 1500, height: 740,
                    borderRadius: 18, overflow: "hidden",
                    background: "rgba(10,10,10,0.98)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    boxShadow: "0 40px 120px rgba(0,0,0,0.6), 0 0 80px rgba(59,130,246,0.06)",
                    display: "flex",
                }}>
                    {/* ── Sidebar ── */}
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
                        {SIDEBAR_INPUT_NODES.map((node, i) => {
                            const isBeingDragged = DRAG_SEQUENCE.some(
                                (d) => d.section === "input" && d.sidebarIdx === i &&
                                    frame >= d.startFrame - 8 && frame <= d.dropFrame
                            );
                            return (
                                <div key={node.label} style={{
                                    display: "flex", alignItems: "center", gap: 8,
                                    padding: "6px 8px", borderRadius: 7,
                                    background: isBeingDragged ? `${node.color}18` : "rgba(255,255,255,0.02)",
                                    border: isBeingDragged ? `1px solid ${node.color}55` : "1px solid transparent",
                                }}>
                                    <div style={{
                                        width: 24, height: 24, borderRadius: 5,
                                        background: `${node.color}22`, border: `1.5px solid ${node.color}`,
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                        fontSize: 10, color: node.color, fontWeight: 700,
                                    }}>{node.icon}</div>
                                    <span style={{ fontSize: 12, color: "rgba(255,255,255,0.55)", fontWeight: 500 }}>{node.label}</span>
                                </div>
                            );
                        })}

                        <div style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.2)", letterSpacing: 1.5, textTransform: "uppercase", marginTop: 10, marginBottom: 2 }}>
                            AI Models & Tools
                        </div>
                        {SIDEBAR_MEDIA_TOOLS.map((tool, i) => {
                            const isBeingDragged = DRAG_SEQUENCE.some(
                                (d) => d.section === "media" && d.sidebarIdx === i &&
                                    frame >= d.startFrame - 8 && frame <= d.dropFrame
                            );
                            return (
                                <div key={tool.label} style={{
                                    display: "flex", alignItems: "center", gap: 8,
                                    padding: "6px 8px", borderRadius: 7,
                                    background: isBeingDragged ? `${tool.color}18` : "transparent",
                                    border: isBeingDragged ? `1px solid ${tool.color}55` : "1px solid transparent",
                                }}>
                                    <div style={{
                                        width: 24, height: 24, borderRadius: 5,
                                        background: `${tool.color}15`, border: `1.5px solid ${tool.color}44`,
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                        fontSize: 10, color: tool.color,
                                    }}>{tool.icon}</div>
                                    <span style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", fontWeight: 500 }}>{tool.label}</span>
                                </div>
                            );
                        })}
                    </div>

                    {/* ── Canvas Area ── */}
                    <div style={{ flex: 1, position: "relative" }}>
                        {/* Top bar */}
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
                            backgroundSize: "28px 28px", opacity: gridOp,
                        }} />

                        {/* ── Edges ── */}
                        <svg style={{ position: "absolute", top: CANVAS_OFFSET_Y, left: 0, width: "100%", height: "calc(100% - 44px)", overflow: "visible" }}>
                            {SCENE_EDGES.map((edge) => {
                                const fromD = DRAG_SEQUENCE[edge.fromIdx];
                                const toD = DRAG_SEQUENCE[edge.toIdx];
                                const fromH = getNodeHeight(edge.fromIdx);
                                const toH = getNodeHeight(edge.toIdx);
                                const x1 = fromD.dropX + 200;
                                const y1 = fromD.dropY + fromH / 2;
                                const x2 = toD.dropX;
                                const y2 = toD.dropY + toH / 2;
                                const mx = (x1 + x2) / 2;

                                const edgeOp = interpolate(frame, [edge.drawStart, edge.drawStart + 12], [0, 1], {
                                    extrapolateLeft: "clamp", extrapolateRight: "clamp",
                                });

                                return (
                                    <g key={`${edge.fromIdx}-${edge.toIdx}`} opacity={edgeOp}>
                                        <path
                                            d={`M ${x1} ${y1} C ${mx} ${y1}, ${mx} ${y2}, ${x2} ${y2}`}
                                            stroke="rgba(34,211,238,0.35)" strokeWidth={2} fill="none" strokeDasharray="6,5"
                                        />
                                        <circle cx={x1} cy={y1} r={5} fill="rgba(34,211,238,0.5)" stroke="rgba(34,211,238,0.8)" strokeWidth={1.5} />
                                        <circle cx={x2} cy={y2} r={5} fill="rgba(34,211,238,0.5)" stroke="rgba(34,211,238,0.8)" strokeWidth={1.5} />
                                    </g>
                                );
                            })}
                        </svg>

                        {/* ── Placed nodes ── */}
                        {DRAG_SEQUENCE.map((drag, di) => {
                            const nodeSpring = spring({ frame: frame - drag.dropFrame, fps, config: { damping: 12, stiffness: 180 } });
                            const nodeOp = interpolate(frame, [drag.dropFrame - 2, drag.dropFrame + 3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
                            if (frame < drag.dropFrame - 2) return null;

                            const h = getNodeHeight(di);

                            return (
                                <div key={di} style={{
                                    position: "absolute",
                                    left: drag.dropX,
                                    top: CANVAS_OFFSET_Y + drag.dropY,
                                    width: 200, height: h,
                                    background: "rgba(18,18,18,0.95)",
                                    borderRadius: 12,
                                    border: `1px solid ${drag.nodeColor}44`,
                                    transform: `scale(${nodeSpring})`,
                                    opacity: nodeOp,
                                    boxShadow: `0 8px 30px rgba(0,0,0,0.4), 0 0 0 1px ${drag.nodeColor}22`,
                                    overflow: "hidden",
                                }}>
                                    {/* Header */}
                                    <div style={{
                                        height: 28, background: `${drag.nodeColor}cc`,
                                        display: "flex", alignItems: "center", padding: "0 10px", gap: 6,
                                        fontSize: 11, fontWeight: 700, color: "rgba(0,0,0,0.85)",
                                    }}>
                                        <span style={{ fontSize: 10 }}>{drag.nodeIcon}</span>
                                        {drag.nodeLabel}
                                    </div>
                                    {/* Body */}
                                    <div style={{ padding: "6px 8px" }}>
                                        {renderNodeBody(di, h, drag.nodeColor)}
                                    </div>
                                    {/* Connection handles */}
                                    {SCENE_EDGES.some(e => e.fromIdx === di) && (
                                        <div style={{
                                            position: "absolute", right: -5, top: "50%",
                                            width: 10, height: 10, borderRadius: "50%",
                                            background: "rgba(34,211,238,0.5)",
                                            border: "2px solid rgba(34,211,238,0.8)",
                                            transform: "translateY(-50%)",
                                        }} />
                                    )}
                                    {SCENE_EDGES.some(e => e.toIdx === di) && (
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

                        {/* ── Ghost node while dragging ── */}
                        {DRAG_SEQUENCE.map((drag, di) => {
                            if (frame < drag.startFrame || frame > drag.dropFrame) return null;
                            const ghostX = cursor.x - DASH_LEFT - CANVAS_OFFSET_X;
                            const ghostY = cursor.y - DASH_TOP - CANVAS_OFFSET_Y;
                            return (
                                <div key={`ghost-${di}`} style={{
                                    position: "absolute",
                                    left: ghostX - 80, top: ghostY - 20,
                                    width: 160, height: 50,
                                    background: `${drag.nodeColor}22`,
                                    border: `1.5px dashed ${drag.nodeColor}88`,
                                    borderRadius: 10,
                                    display: "flex", alignItems: "center", justifyContent: "center",
                                    gap: 6, opacity: 0.7,
                                    boxShadow: `0 8px 24px ${drag.nodeColor}22`,
                                }}>
                                    <span style={{ fontSize: 12, color: drag.nodeColor, fontWeight: 600 }}>
                                        {drag.nodeIcon} {drag.nodeLabel}
                                    </span>
                                </div>
                            );
                        })}

                        {/* ── "Design the Process Visually" overlay ── */}
                        <div style={{
                            position: "absolute", bottom: 20, left: 0, right: 0,
                            textAlign: "center",
                            opacity: designOp, transform: `translateY(${designY}px)`,
                        }}>
                            <span style={{
                                fontSize: 32, fontWeight: 600, color: "#3b82f6",
                                textShadow: "0 0 40px rgba(59,130,246,0.35)",
                            }}>
                                Design the Process Visually
                            </span>
                        </div>

                        {/* Bottom toolbar */}
                        <div style={{
                            position: "absolute", bottom: 60, left: "50%", transform: "translateX(-50%)",
                            display: "flex", gap: 4, padding: "5px 8px", borderRadius: 8,
                            background: "rgba(20,20,20,0.9)", border: "1px solid rgba(255,255,255,0.06)",
                            opacity: interpolate(frame, [105, 120], [0, 0.5], { extrapolateRight: "clamp" }),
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

            {/* ════ macOS Cursor ════ */}
            {cursor.visible && frame >= 82 && (
                <div style={{
                    position: "absolute",
                    left: cursor.x,
                    top: cursor.y,
                    zIndex: 100,
                    pointerEvents: "none",
                    filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.5))",
                }}>
                    <svg width="24" height="28" viewBox="0 0 24 28" fill="none">
                        <path
                            d="M2 1L2 22L7.5 16.5L12.5 26L16 24.5L11 15L18 15L2 1Z"
                            fill="white"
                            stroke="black"
                            strokeWidth="1.5"
                        />
                    </svg>
                    {cursor.clicking && (
                        <div style={{
                            position: "absolute", left: 0, top: 0,
                            width: 20, height: 20,
                            borderRadius: "50%",
                            border: "2px solid rgba(59,130,246,0.5)",
                            transform: "translate(-6px, -6px)",
                            opacity: 0.6,
                        }} />
                    )}
                </div>
            )}
        </AbsoluteFill>
    );
};
