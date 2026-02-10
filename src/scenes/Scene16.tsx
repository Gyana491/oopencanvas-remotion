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
 * Scene 16 — "This is OpenCanvas" (frames 3018-3150 global, 132 local, ~4.4s)
 * SRT: "This is structured creativity. This is open canvas."
 *
 * Visual: "Structured Creativity" → Logo reveal → "OpenCanvas" → elegant fade
 */

export const Scene16: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    /* "Structured Creativity" text: elegant fade in then float up and fade out */
    const scTextOp = interpolate(frame, [0, 18, 48, 60], [0, 1, 1, 0], {
        extrapolateRight: "clamp",
    });
    const scTextY = interpolate(frame, [0, 60], [12, -30], { extrapolateRight: "clamp" });
    const scTextScale = spring({ frame, fps, config: { damping: 20, stiffness: 80 } });

    /* Logo entrance with elegant spring */
    const logoSpring = spring({ frame: frame - 58, fps, config: { damping: 16, stiffness: 100 } });
    const logoOp = interpolate(frame, [58, 75], [0, 1], { extrapolateRight: "clamp" });
    
    /* Brand name with delayed entrance */
    const nameOp = interpolate(frame, [70, 85], [0, 1], { extrapolateRight: "clamp" });
    const nameY = interpolate(frame, [70, 85], [20, 0], { extrapolateRight: "clamp" });

    /* Shimmer effect on brand name */
    const shimmer = Math.sin(frame * 0.08) * 0.15 + 0.85;

    /* Gentle fade to black at the very end */
    const fadeOut = interpolate(frame, [115, 132], [0, 1], { extrapolateRight: "clamp" });

    /* Ambient glow pulse */
    const pulse = 0.7 + Math.sin(frame * 0.05) * 0.3;
    const pulseSecondary = 0.5 + Math.cos(frame * 0.07) * 0.3;

    return (
        <AbsoluteFill style={{ fontFamily: dmSans }}>
            <NoiseBackground />

            {/* Layered ambient glows */}
            <div
                style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    width: 1200,
                    height: 900,
                    transform: "translate(-50%,-50%)",
                    background:
                        "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 65%)",
                    filter: "blur(100px)",
                    opacity: pulse,
                }}
            />
            <div
                style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    width: 800,
                    height: 700,
                    transform: "translate(-50%,-50%) rotate(45deg)",
                    background:
                        "radial-gradient(ellipse, rgba(129,140,248,0.08) 0%, transparent 70%)",
                    filter: "blur(80px)",
                    opacity: pulseSecondary,
                }}
            />

            <AbsoluteFill
                style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                }}
            >
                {/* "Structured Creativity" */}
                <div
                    style={{
                        position: "absolute",
                        fontSize: 72,
                        fontWeight: 300,
                        color: "rgba(255,255,255,0.95)",
                        opacity: scTextOp,
                        transform: `translateY(${scTextY}px) scale(${Math.min(scTextScale, 1)})`,
                        letterSpacing: 2,
                        textShadow: "0 0 40px rgba(129,140,248,0.3)",
                    }}
                >
                    Structured Creativity.
                </div>

                {/* Logo + OpenCanvas brand */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 28,
                        opacity: logoOp,
                    }}
                >
                    {/* Logo with spring entrance */}
                    <div style={{ transform: `scale(${logoSpring})` }}>
                        <Img
                            src={staticFile("logo.png")}
                            style={{
                                width: 110,
                                height: 110,
                                borderRadius: 26,
                                boxShadow: "0 20px 60px rgba(99,102,241,0.4), 0 0 80px rgba(129,140,248,0.2)",
                            }}
                        />
                    </div>

                    {/* Brand name with elegant fade and slide */}
                    <span
                        style={{
                            fontSize: 76,
                            fontWeight: 700,
                            color: `rgba(255,255,255,${shimmer})`,
                            letterSpacing: -1.5,
                            opacity: nameOp,
                            transform: `translateY(${nameY}px)`,
                            textShadow: "0 0 60px rgba(129,140,248,0.5)",
                        }}
                    >
                        OpenCanvas
                    </span>
                </div>
            </AbsoluteFill>

            {/* Fade to black */}
            <AbsoluteFill style={{ background: "black", opacity: fadeOut }} />
        </AbsoluteFill>
    );
};
