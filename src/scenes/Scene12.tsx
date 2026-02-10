import React from "react";
import {
    AbsoluteFill,
    useCurrentFrame,
    interpolate,
    spring,
    useVideoConfig,
    staticFile,
    Video,
} from "remotion";
import { NoiseBackground } from "../components/NoiseBackground";

/**
 * Scene 12 — "Visual Platform" (frames 2191-2352 global, 161 local, ~5.4s)
 * SRT: "Open canvas is a visual platform that supports your creative flow
 *       instead of replacing it."
 *
 * Visual: OpenCanvas dashboard frame with sidebar + node_flow.mp4 playing
 *         in the canvas area, showing the real platform experience.
 */

const SIDEBAR_ITEMS = [
    { label: "Prompt", color: "#22c55e" },
    { label: "Image Upload", color: "#a855f7" },
    { label: "Video Upload", color: "#6b7280" },
    { label: "Sticky Note", color: "#f59e0b" },
];

export const Scene12: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const dashOp = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: "clamp" });
    const titleOp = interpolate(frame, [25, 50], [0, 1], { extrapolateRight: "clamp" });
    const titleY = spring({ frame: frame - 25, fps, config: { damping: 18 } });
    const subtitleOp = interpolate(frame, [75, 100], [0, 1], { extrapolateRight: "clamp" });

    return (
        <AbsoluteFill style={{ fontFamily: "'Inter', sans-serif" }}>
            <NoiseBackground />

            <AbsoluteFill style={{ display: "flex", justifyContent: "center", alignItems: "center", opacity: dashOp }}>
                <div style={{
                    width: 1500, height: 780,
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
                        <div style={{ padding: "8px 10px", borderRadius: 8, background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.2)", fontSize: 11 }}>
                            Search nodes...
                        </div>
                        <div style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.2)", letterSpacing: 1.2, textTransform: "uppercase", marginTop: 6 }}>
                            Input Nodes
                        </div>
                        {SIDEBAR_ITEMS.map((n) => (
                            <div key={n.label} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 7px", borderRadius: 6 }}>
                                <div style={{ width: 20, height: 20, borderRadius: 4, background: `${n.color}22`, border: `1.5px solid ${n.color}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                    <div style={{ width: 5, height: 5, borderRadius: 1, background: n.color }} />
                                </div>
                                <span style={{ fontSize: 11, color: "rgba(255,255,255,0.45)" }}>{n.label}</span>
                            </div>
                        ))}
                        <div style={{ fontSize: 9, fontWeight: 700, color: "rgba(255,255,255,0.2)", letterSpacing: 1.2, textTransform: "uppercase", marginTop: 8 }}>
                            Media Tools
                        </div>
                        {["Image Describer", "Video Describer"].map((t) => (
                            <div key={t} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 7px" }}>
                                <div style={{ width: 20, height: 20, borderRadius: 4, background: "rgba(59,130,246,0.08)", border: "1.5px solid rgba(59,130,246,0.2)" }} />
                                <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>{t}</span>
                            </div>
                        ))}
                    </div>

                    {/* ── Canvas area with video ── */}
                    <div style={{ flex: 1, position: "relative" }}>
                        {/* top bar */}
                        <div style={{
                            height: 40, borderBottom: "1px solid rgba(255,255,255,0.06)",
                            display: "flex", alignItems: "center", padding: "0 16px",
                        }}>
                            <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 13, fontWeight: 500 }}>Creative Flow Workflow</span>
                            <div style={{ flex: 1 }} />
                            <div style={{ display: "flex", gap: 6 }}>
                                <div style={{ padding: "3px 10px", borderRadius: 5, background: "rgba(255,255,255,0.05)", color: "rgba(255,255,255,0.3)", fontSize: 11 }}>Share</div>
                                <div style={{ padding: "3px 10px", borderRadius: 5, background: "rgba(59,130,246,0.2)", color: "#93c5fd", fontSize: 11 }}>Export</div>
                            </div>
                        </div>

                        {/* node_flow.mp4 as the canvas content */}
                        <div style={{ position: "absolute", top: 40, left: 0, right: 0, bottom: 0 }}>
                            <Video
                                src={staticFile("animations/node_flow.mp4")}
                                volume={0}
                                style={{
                                    width: "100%", height: "100%", objectFit: "cover",
                                    filter: "brightness(0.7) contrast(1.1)",
                                }}
                            />
                        </div>

                        {/* dark gradient for text */}
                        <div style={{
                            position: "absolute", top: 40, left: 0, right: 0, bottom: 0,
                            background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.1) 40%, rgba(0,0,0,0.3) 100%)",
                        }} />

                        {/* text overlay */}
                        <div style={{
                            position: "absolute", top: 40, left: 0, right: 0, bottom: 0,
                            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20,
                        }}>
                            <h2 style={{
                                fontSize: 64, fontWeight: 700, color: "white",
                                opacity: titleOp, transform: `translateY(${(1 - titleY) * -30}px)`,
                                textShadow: "0 4px 30px rgba(0,0,0,0.6)", letterSpacing: -1,
                            }}>
                                Your Creative Flow.
                            </h2>
                            <p style={{
                                fontSize: 32, color: "rgba(255,255,255,0.7)", fontWeight: 300,
                                opacity: subtitleOp, letterSpacing: 2,
                            }}>
                                Supported. <span style={{ color: "#3b82f6" }}>Not Replaced.</span>
                            </p>
                        </div>
                    </div>
                </div>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};
