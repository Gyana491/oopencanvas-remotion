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
 * Scene 16 — "This is OpenCanvas" (frames 3018-3150 global, 132 local, ~4.4s)
 * SRT: "This is structured creativity. This is open canvas."
 *
 * Visual: "Structured Creativity" → Logo reveal → "opencanvas.ai" → Waitlist CTA → fade
 */

export const Scene16: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    /* "Structured Creativity" text: fades in then out */
    const scTextOp = interpolate(frame, [0, 15, 45, 55], [0, 1, 1, 0], {
        extrapolateRight: "clamp",
    });
    const scTextY = interpolate(frame, [0, 55], [20, -20], { extrapolateRight: "clamp" });

    /* Logo + name */
    const logoScale = spring({ frame: frame - 55, fps, config: { damping: 14 } });
    const logoOp = interpolate(frame, [55, 70], [0, 1], { extrapolateRight: "clamp" });

    /* CTA */
    const ctaOp = interpolate(frame, [85, 100], [0, 1], { extrapolateRight: "clamp" });

    /* gentle fade out at the very end */
    const fadeOut = interpolate(frame, [118, 132], [0, 1], { extrapolateRight: "clamp" });

    /* ambient glow */
    const pulse = 0.8 + Math.sin(frame * 0.06) * 0.2;

    return (
        <AbsoluteFill style={{ fontFamily: "'Inter', sans-serif" }}>
            <NoiseBackground />

            {/* blue glow */}
            <div
                style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    width: 1000,
                    height: 800,
                    transform: "translate(-50%,-50%)",
                    background:
                        "radial-gradient(circle, rgba(59,130,246,0.1) 0%, transparent 70%)",
                    filter: "blur(80px)",
                    opacity: pulse,
                }}
            />

            <AbsoluteFill
                style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 32,
                }}
            >
                {/* "Structured Creativity" */}
                <div
                    style={{
                        position: "absolute",
                        fontSize: 64,
                        fontWeight: 300,
                        color: "white",
                        opacity: scTextOp,
                        transform: `translateY(${scTextY}px)`,
                        letterSpacing: 3,
                    }}
                >
                    Structured Creativity.
                </div>

                {/* Logo + brand name */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 24,
                        transform: `scale(${logoScale})`,
                        opacity: logoOp,
                    }}
                >
                    <Img
                        src={staticFile("logo.png")}
                        style={{ width: 100, height: 100, borderRadius: 24 }}
                    />
                    <span
                        style={{
                            fontSize: 64,
                            fontWeight: 700,
                            color: "white",
                            letterSpacing: -1,
                        }}
                    >
                        opencanvas.ai
                    </span>
                </div>

                {/* CTA */}
                <div
                    style={{
                        marginTop: 20,
                        padding: "14px 36px",
                        borderRadius: 100,
                        border: "1px solid rgba(255,255,255,0.2)",
                        color: "rgba(255,255,255,0.6)",
                        fontSize: 22,
                        opacity: ctaOp,
                        background: "rgba(255,255,255,0.04)",
                    }}
                >
                    Join the Waitlist
                </div>
            </AbsoluteFill>

            {/* fade to black */}
            <AbsoluteFill style={{ background: "black", opacity: fadeOut }} />
        </AbsoluteFill>
    );
};
