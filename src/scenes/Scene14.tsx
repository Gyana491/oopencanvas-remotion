import React from "react";
import {
    AbsoluteFill,
    useCurrentFrame,
    interpolate,
    staticFile,
    Video,
} from "remotion";
import { NoiseBackground } from "../components/NoiseBackground";

/**
 * Scene 14 — "Your Space" (frames 2548-2754 global, 206 local, ~6.9s)
 * SRT: "Your visual workflows live inside a space you control.
 *       You can literally see your thinking on the canvas, build processes."
 *
 * Visual: FULL SCREEN generate_buttons.mp4 → zoom-out to infinite canvas
 */

export const Scene14: React.FC = () => {
    const frame = useCurrentFrame();

    const videoOp = interpolate(frame, [0, 15], [0, 1], { extrapolateRight: "clamp" });

    /* zoom-out from video to infinite canvas */
    const zoomScale = interpolate(frame, [100, 180], [1, 0.35], { extrapolateRight: "clamp" });
    const canvasOp = interpolate(frame, [100, 130], [0, 1], { extrapolateRight: "clamp" });

    const textOp = interpolate(frame, [140, 165], [0, 1], { extrapolateRight: "clamp" });

    return (
        <AbsoluteFill style={{ fontFamily: "'Inter', sans-serif" }}>
            <NoiseBackground />

            {/* infinite canvas grid (reveals on zoom out) */}
            <div
                style={{
                    position: "absolute",
                    inset: -2000,
                    backgroundImage:
                        "radial-gradient(circle, rgba(255,255,255,0.08) 2px, transparent 2px)",
                    backgroundSize: "60px 60px",
                    opacity: canvasOp * 0.3,
                }}
            />

            {/* scattered node ghosts on infinite canvas */}
            {frame > 120 &&
                Array.from({ length: 20 }).map((_, i) => {
                    const x = Math.sin(i * 2.3) * 600 + 960;
                    const y = Math.cos(i * 1.7) * 350 + 540;
                    const colors = ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6"];
                    return (
                        <div
                            key={i}
                            style={{
                                position: "absolute",
                                left: x,
                                top: y,
                                width: 140,
                                height: 90,
                                background: "rgba(20,20,20,0.6)",
                                border: `1px solid ${colors[i % 4]}44`,
                                borderRadius: 10,
                                transform: `translate(-50%,-50%) scale(${zoomScale})`,
                                opacity: canvasOp * 0.5,
                            }}
                        />
                    );
                })}

            {/* full-screen video (shrinks on zoom-out) */}
            <AbsoluteFill
                style={{
                    opacity: videoOp,
                    transform: `scale(${zoomScale})`,
                    transformOrigin: "center center",
                    borderRadius: frame > 120 ? 24 : 0,
                    overflow: "hidden",
                    boxShadow:
                        frame > 120 ? "0 40px 100px rgba(0,0,0,0.6)" : "none",
                }}
            >
                <Video
                    src={staticFile("animations/generate_buttons.mp4")}
                    volume={0}
                    style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                    }}
                />
            </AbsoluteFill>

            {/* text overlay */}
            <AbsoluteFill
                style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "flex-end",
                    paddingBottom: 80,
                }}
            >
                <div
                    style={{
                        fontSize: 44,
                        fontWeight: 600,
                        color: "white",
                        textAlign: "center",
                        opacity: textOp,
                        textShadow: "0 4px 20px rgba(0,0,0,0.6)",
                    }}
                >
                    See your thinking.{" "}
                    <span style={{ color: "#3b82f6" }}>Build processes.</span>
                </div>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};
