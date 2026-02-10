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
 * Scene 3 — "Simple → Complex" (frames 353-539 global, 186 local, ~6.2s)
 * SRT: "This works well for simple one time tasks, but when the work
 *       becomes more complex, problems start to appear."
 *
 * Visual:
 *   0-70: SIMPLE — single prompt produces man.png, green ✓
 *   70-186: COMPLEX — 4 disconnected tool windows, each with a REAL asset:
 *     - AI Chat: man.png + cat.jpg (the inputs)
 *     - Tryon Tool: the model, cloth, glass (separate tool)
 *     - Video Tool: chair input.png → table input.png (another tool)
 *     - Downloads: file list fragments
 *   Windows drift apart with red ✕ disconnection markers.
 */

const TOOLS = [
    { id: "chat", label: "AI Image Generator", x: 80, y: 160, w: 400, h: 300 },
    { id: "tryon", label: "Virtual Try-On Tool", x: 540, y: 130, w: 380, h: 280 },
    { id: "video", label: "AI Video Generator", x: 950, y: 180, w: 360, h: 260 },
    { id: "editor", label: "Image Editor", x: 540, y: 480, w: 380, h: 230 },
];

export const Scene3: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    /* ── "SIMPLE" phase (0-70) ── */
    const simpleScale = spring({ frame: frame - 5, fps, config: { damping: 14 } });
    const simpleOp = interpolate(frame, [0, 15, 60, 75], [0, 1, 1, 0], { extrapolateRight: "clamp" });

    /* ── "COMPLEX" phase (75+) ── */
    const complexOp = interpolate(frame, [70, 85], [0, 1], { extrapolateRight: "clamp" });

    /* tool windows stagger in */
    const toolSprings = TOOLS.map((_, i) =>
        spring({ frame: frame - (80 + i * 12), fps, config: { damping: 14 } })
    );

    /* drift apart */
    const drift = interpolate(frame, [130, 186], [0, 1], { extrapolateRight: "clamp" });
    const driftOffsets = [
        { x: -drift * 60, y: -drift * 30 },
        { x: drift * 30, y: -drift * 40 },
        { x: drift * 70, y: drift * 10 },
        { x: -drift * 20, y: drift * 50 },
    ];

    /* red disconnection markers */
    const disconnectOp = interpolate(frame, [140, 160], [0, 0.8], { extrapolateRight: "clamp" });

    /* shake */
    const shake = frame > 150 && frame < 186
        ? Math.sin(frame * 2.5) * interpolate(frame, [150, 170, 186], [0, 5, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
        : 0;

    /* "Problems Start to Appear" text */
    const problemsOp = interpolate(frame, [155, 175], [0, 1], { extrapolateRight: "clamp" });
    const problemsScale = spring({ frame: frame - 155, fps, config: { stiffness: 200, damping: 12 } });

    const renderToolContent = (id: string) => {
        if (id === "chat") {
            return (
                <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <Img src={staticFile("man-with-cat/man.png")} style={{ width: 100, height: 80, objectFit: "contain", background: "rgba(0,0,0,0.3)", borderRadius: 8 }} />
                    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                        <div style={{ padding: "6px 12px", borderRadius: 8, background: "rgba(59,130,246,0.15)", color: "#93c5fd", fontSize: 11 }}>
                            "Generate a man walking with his cat..."
                        </div>
                        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                            <Img src={staticFile("man-with-cat/cat.jpg")} style={{ width: 40, height: 30, objectFit: "contain", background: "rgba(0,0,0,0.3)", borderRadius: 4 }} />
                            <span style={{ fontSize: 10, color: "rgba(255,255,255,0.2)" }}>+ reference image</span>
                        </div>
                        <div style={{ fontSize: 10, color: "rgba(255,255,255,0.2)" }}>3 iterations • Context limited</div>
                    </div>
                </div>
            );
        }
        if (id === "tryon") {
            return (
                <div style={{ display: "flex", gap: 8 }}>
                    {[
                        { src: "tryon/the model.png", label: "Model" },
                        { src: "tryon/the-cloth.png", label: "Cloth" },
                        { src: "tryon/the glass.png", label: "Glass" },
                    ].map((item) => (
                        <div key={item.label} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                            <Img src={staticFile(item.src)} style={{ width: 70, height: 70, objectFit: "contain", background: "rgba(0,0,0,0.3)", borderRadius: 6 }} />
                            <span style={{ fontSize: 9, color: "rgba(255,255,255,0.3)" }}>{item.label}</span>
                        </div>
                    ))}
                    <div style={{ display: "flex", alignItems: "center", color: "rgba(255,255,255,0.15)", fontSize: 20 }}>→</div>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                        <div style={{ width: 70, height: 70, borderRadius: 6, border: "1px dashed rgba(239,68,68,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, color: "rgba(239,68,68,0.5)" }}>
                            separate
                            <br />tool
                        </div>
                    </div>
                </div>
            );
        }
        if (id === "video") {
            return (
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                        <Img src={staticFile("chair with table/chair input.png")} style={{ width: 65, height: 50, objectFit: "contain", background: "rgba(0,0,0,0.3)", borderRadius: 6 }} />
                        <span style={{ color: "rgba(255,255,255,0.15)", fontSize: 16 }}>+</span>
                        <Img src={staticFile("chair with table/table input.png")} style={{ width: 65, height: 50, objectFit: "contain", background: "rgba(0,0,0,0.3)", borderRadius: 6 }} />
                    </div>
                    <div style={{ padding: "6px 12px", borderRadius: 8, background: "rgba(139,92,246,0.1)", color: "#c4b5fd", fontSize: 11 }}>
                        "Combine into a video..."
                    </div>
                    <div style={{ fontSize: 10, color: "rgba(239,68,68,0.5)" }}>
                        ⚠ No context from image generator
                    </div>
                </div>
            );
        }
        /* editor */
        return (
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div style={{ width: "100%", height: 90, background: "rgba(255,255,255,0.03)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Img src={staticFile("man-with-cat/nanobanana output man with cat.jpeg")} style={{ width: "90%", height: "80%", objectFit: "contain", background: "rgba(0,0,0,0.3)", borderRadius: 6 }} />
                </div>
                <div style={{ fontSize: 10, color: "rgba(255,255,255,0.2)" }}>Manual crop & re-upload…</div>
            </div>
        );
    };

    return (
        <AbsoluteFill style={{ fontFamily: "'Inter', sans-serif" }}>
            <NoiseBackground />

            <AbsoluteFill style={{ transform: `translateX(${shake}px)` }}>

                {/* ── "SIMPLE" phase ── */}
                <AbsoluteFill style={{ display: "flex", alignItems: "center", justifyContent: "center", opacity: simpleOp }}>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 20, transform: `scale(${simpleScale})` }}>
                        <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                            <Img src={staticFile("man-with-cat/man.png")} style={{ width: 120, height: 120, objectFit: "contain", background: "rgba(0,0,0,0.3)", borderRadius: 16, border: "2px solid rgba(16,185,129,0.4)" }} />
                            <div style={{ fontSize: 36, color: "rgba(255,255,255,0.2)" }}>→</div>
                            <div style={{
                                width: 80, height: 80, borderRadius: "50%",
                                background: "rgba(16,185,129,0.15)", border: "3px solid #10b981",
                                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 40,
                            }}>✓</div>
                        </div>
                        <span style={{ fontSize: 56, fontWeight: 700, color: "#10b981" }}>SIMPLE</span>
                        <span style={{ fontSize: 20, color: "rgba(255,255,255,0.4)" }}>One prompt → One output</span>
                    </div>
                </AbsoluteFill>

                {/* ── "COMPLEX" phase: disconnected tool windows with REAL assets ── */}
                <AbsoluteFill style={{ opacity: complexOp }}>
                    <div style={{ position: "relative", width: "100%", height: "100%" }}>
                        {TOOLS.map((tool, i) => {
                            const s = toolSprings[i];
                            const d = driftOffsets[i];
                            return (
                                <div
                                    key={tool.id}
                                    style={{
                                        position: "absolute",
                                        left: tool.x + d.x,
                                        top: tool.y + d.y,
                                        width: tool.w,
                                        height: tool.h,
                                        transform: `scale(${s})`,
                                        opacity: s,
                                    }}
                                >
                                    <div style={{
                                        width: "100%", height: "100%",
                                        background: "rgba(18,18,18,0.95)",
                                        borderRadius: 14, overflow: "hidden",
                                        border: "1px solid rgba(239,68,68,0.25)",
                                        boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
                                    }}>
                                        {/* header */}
                                        <div style={{
                                            height: 36, borderBottom: "1px solid rgba(255,255,255,0.06)",
                                            display: "flex", alignItems: "center", padding: "0 12px", gap: 6,
                                        }}>
                                            <div style={{ width: 9, height: 9, borderRadius: "50%", background: "#ff5f57" }} />
                                            <div style={{ width: 9, height: 9, borderRadius: "50%", background: "#febc2e" }} />
                                            <div style={{ width: 9, height: 9, borderRadius: "50%", background: "#28c840" }} />
                                            <span style={{ marginLeft: 8, color: "rgba(255,255,255,0.3)", fontSize: 11 }}>{tool.label}</span>
                                        </div>
                                        <div style={{ padding: 12 }}>
                                            {renderToolContent(tool.id)}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}

                        {/* disconnection ✕ marks */}
                        {[[460, 300], [890, 280], [700, 430]].map(([x, y], i) => (
                            <div key={i} style={{
                                position: "absolute", left: x, top: y,
                                opacity: disconnectOp,
                                fontSize: 28, color: "rgba(239,68,68,0.7)", fontWeight: 900,
                            }}>
                                ✕
                            </div>
                        ))}

                        {/* dashed red lines */}
                        <svg style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
                            {[[450, 310, 550, 270], [870, 280, 960, 310], [720, 410, 730, 480]].map(([x1, y1, x2, y2], i) => (
                                <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                                    stroke="rgba(239,68,68,0.25)" strokeWidth="2" strokeDasharray="8,6"
                                    opacity={disconnectOp}
                                />
                            ))}
                        </svg>
                    </div>

                    {/* "Problems Start to Appear" */}
                    <div style={{
                        position: "absolute", bottom: 40, left: 0, right: 0, textAlign: "center",
                        fontSize: 48, fontWeight: 700, color: "#ef4444",
                        opacity: problemsOp, transform: `scale(${problemsScale})`,
                        textShadow: "0 0 40px rgba(239,68,68,0.4)",
                    }}>
                        Problems Start to Appear
                    </div>
                </AbsoluteFill>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};
