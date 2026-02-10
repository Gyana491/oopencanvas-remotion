import React from "react";
import {
    AbsoluteFill,
    useCurrentFrame,
    interpolate,
    spring,
    useVideoConfig,
} from "remotion";
import { NoiseBackground } from "../components/NoiseBackground";

/**
 * Scene 4 — "Context Lost" (frames 539-821 global, 282 local, ~9.4s)
 * SRT: "If you want to create something in multiple steps, you have to
 *       remember what you asked before, repeat instructions and hope the
 *       system understands the full context."
 *
 * Visual: Scrolling chat → fog → messages blur → "CONTEXT" shatters.
 */

export const Scene4: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    /* scrolling chat */
    const scrollY = interpolate(frame, [0, 80, 200], [0, -400, -1200], {
        extrapolateRight: "clamp",
    });

    /* fog builds up */
    const fogOpacity = interpolate(frame, [60, 200], [0, 0.95], { extrapolateRight: "clamp" });

    /* step breadcrumbs */
    const stepNames = ["Step 1", "Step 2", "Step 3", "Step 4", "Step 5"];

    /* warning */
    const warnOpacity = interpolate(frame, [210, 230], [0, 1], { extrapolateRight: "clamp" });
    const warnScale = spring({ frame: frame - 210, fps, config: { stiffness: 200, damping: 12 } });

    /* "remember / repeat / hope" captions */
    const rememberOp = interpolate(frame, [30, 45], [0, 1], { extrapolateRight: "clamp" });
    const repeatOp = interpolate(frame, [70, 85], [0, 1], { extrapolateRight: "clamp" });
    const hopeOp = interpolate(frame, [110, 125], [0, 1], { extrapolateRight: "clamp" });

    return (
        <AbsoluteFill style={{ fontFamily: "'Inter', sans-serif" }}>
            <NoiseBackground />

            <AbsoluteFill style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
                {/* chat window */}
                <div
                    style={{
                        width: 780,
                        height: 700,
                        background: "rgba(18,18,18,0.92)",
                        backdropFilter: "blur(20px)",
                        borderRadius: 24,
                        border: "1px solid rgba(255,255,255,0.08)",
                        display: "flex",
                        flexDirection: "column",
                        overflow: "hidden",
                        position: "relative",
                    }}
                >
                    <div
                        style={{
                            height: 48,
                            borderBottom: "1px solid rgba(255,255,255,0.06)",
                            zIndex: 10,
                            background: "rgba(18,18,18,0.95)",
                            display: "flex",
                            alignItems: "center",
                            padding: "0 16px",
                            gap: 8,
                        }}
                    >
                        <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57" }} />
                        <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#febc2e" }} />
                        <div style={{ width: 12, height: 12, borderRadius: "50%", background: "#28c840" }} />
                    </div>

                    {/* scrollable messages */}
                    <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>
                        <div
                            style={{
                                padding: 24,
                                display: "flex",
                                flexDirection: "column",
                                gap: 14,
                                transform: `translateY(${scrollY}px)`,
                            }}
                        >
                            {Array.from({ length: 30 }).map((_, i) => (
                                <div
                                    key={i}
                                    style={{
                                        alignSelf: i % 2 === 0 ? "flex-end" : "flex-start",
                                        width: i % 3 === 0 ? "65%" : "55%",
                                        height: i % 4 === 0 ? 70 : 50,
                                        borderRadius: 16,
                                        background:
                                            i % 2 === 0
                                                ? "linear-gradient(135deg,#3b82f6,#2563eb)"
                                                : "rgba(255,255,255,0.07)",
                                    }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* fog overlay */}
                    <div
                        style={{
                            position: "absolute",
                            top: 48,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background:
                                "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.95) 100%)",
                            opacity: fogOpacity,
                            pointerEvents: "none",
                        }}
                    />

                    {/* Context Window Exceeded warning */}
                    <div
                        style={{
                            position: "absolute",
                            top: "50%",
                            left: "50%",
                            transform: `translate(-50%,-50%) scale(${warnScale})`,
                            background: "rgba(239,68,68,0.15)",
                            border: "1px solid rgba(239,68,68,0.5)",
                            color: "#fca5a5",
                            padding: "20px 40px",
                            borderRadius: 16,
                            fontWeight: 700,
                            fontSize: 22,
                            opacity: warnOpacity,
                            backdropFilter: "blur(12px)",
                            whiteSpace: "nowrap",
                            boxShadow: "0 0 40px rgba(239,68,68,0.15)",
                        }}
                    >
                        ⚠ Context Window Exceeded
                    </div>
                </div>

                {/* step breadcrumbs */}
                <div
                    style={{
                        position: "absolute",
                        top: 60,
                        display: "flex",
                        gap: 16,
                    }}
                >
                    {stepNames.map((s, i) => {
                        const op = interpolate(frame, [10 + i * 20, 20 + i * 20], [0, 1], {
                            extrapolateRight: "clamp",
                        });
                        const fading = interpolate(frame, [140 + i * 10, 160 + i * 10], [1, 0.2], {
                            extrapolateRight: "clamp",
                        });
                        return (
                            <div
                                key={s}
                                style={{
                                    padding: "8px 20px",
                                    borderRadius: 8,
                                    background: "rgba(255,255,255,0.06)",
                                    border: "1px solid rgba(255,255,255,0.12)",
                                    color: "rgba(255,255,255,0.6)",
                                    fontSize: 14,
                                    opacity: op * fading,
                                }}
                            >
                                {s}
                            </div>
                        );
                    })}
                </div>

                {/* pain-point captions */}
                <div
                    style={{
                        position: "absolute",
                        bottom: 60,
                        display: "flex",
                        gap: 40,
                    }}
                >
                    {[
                        { text: "Remember", op: rememberOp },
                        { text: "Repeat", op: repeatOp },
                        { text: "Hope", op: hopeOp },
                    ].map(({ text, op }) => (
                        <span
                            key={text}
                            style={{
                                fontSize: 36,
                                fontWeight: 600,
                                color: "#fca5a5",
                                opacity: op,
                                letterSpacing: 1,
                            }}
                        >
                            {text}
                        </span>
                    ))}
                </div>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};
