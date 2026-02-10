import React from "react";
import {
    AbsoluteFill,
    useCurrentFrame,
    interpolate,
    staticFile,
    Img,
    spring,
    useVideoConfig,
} from "remotion";
import { NoiseBackground } from "../components/NoiseBackground";

/**
 * Scene 10 — "Roll Intro" (frames 1936-2010 global, 74 local, ~2.5s)
 * SRT: "Okay, let's roll the intro."
 *
 * Visual: Premium logo reveal with breathing room → fade to black (bridge between Part 1 and Part 2)
 * Extended by 30 frames (1 second) for cinematic pause before Part 2
 */

export const Scene10: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    /* Premium entrance animation */
    const logoSpring = spring({ frame: frame - 5, fps, config: { damping: 18, stiffness: 60, mass: 1.2 } });
    const logoScale = interpolate(logoSpring, [0, 1], [0.5, 1]);
    const logoOp = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" });

    /* Glow pulse during hold */
    const glowIntensity = interpolate(
        Math.sin(frame * 0.12), [-1, 1], [0.3, 0.8],
        { extrapolateRight: "clamp" }
    );

    /* Text reveal with slight delay */
    const textOp = interpolate(frame, [15, 30], [0, 1], { extrapolateRight: "clamp" });
    const textY = interpolate(frame, [15, 30], [20, 0], { extrapolateRight: "clamp" });

    /* Fade to black at the end */
    const fadeToBlack = interpolate(frame, [60, 74], [0, 1], { extrapolateRight: "clamp" });

    return (
        <AbsoluteFill style={{ fontFamily: "'Inter', sans-serif" }}>
            <NoiseBackground />

            {/* Radial glow behind logo */}
            <div style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                width: 800,
                height: 800,
                background: "radial-gradient(circle, rgba(59,130,246," + glowIntensity + ") 0%, rgba(59,130,246,0.15) 30%, transparent 65%)",
                filter: "blur(80px)",
                opacity: logoOp,
            }} />

            <AbsoluteFill
                style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 28,
                }}
            >
                {/* Premium logo with scale animation */}
                <div style={{
                    transform: `scale(${logoScale})`,
                    opacity: logoOp,
                }}>
                    <div style={{
                        width: 120,
                        height: 120,
                        borderRadius: 28,
                        background: "rgba(25,25,25,0.95)",
                        border: "1px solid rgba(59,130,246,0.3)",
                        boxShadow: `0 20px 80px rgba(0,0,0,0.6), 0 0 60px rgba(59,130,246,${glowIntensity * 0.4})`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        overflow: "hidden",
                    }}>
                        <Img
                            src={staticFile("logo.png")}
                            style={{ width: 92, height: 92, objectFit: "contain" }}
                        />
                    </div>
                </div>

                {/* Premium typography */}
                <div style={{
                    opacity: textOp,
                    transform: `translateY(${textY}px)`,
                }}>
                    <div style={{
                        fontSize: 52,
                        fontWeight: 700,
                        color: "white",
                        letterSpacing: -1,
                        textShadow: "0 4px 30px rgba(0,0,0,0.6), 0 0 40px rgba(59,130,246,0.3)",
                    }}>
                        OpenCanvas
                    </div>
                    <div style={{
                        fontSize: 18,
                        fontWeight: 300,
                        color: "rgba(255,255,255,0.5)",
                        letterSpacing: 4,
                        textAlign: "center",
                        marginTop: 8,
                        textTransform: "uppercase",
                    }}>
                        Visual AI Workflows
                    </div>
                </div>
            </AbsoluteFill>

            {/* Fade to black */}
            <AbsoluteFill style={{ background: "black", opacity: fadeToBlack }} />
        </AbsoluteFill>
    );
};
