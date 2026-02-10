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
 * Scene 6 — "The Limitation" (frames 1098-1303 global, 205 local, ~6.8s)
 * SRT: "This makes the process hard to control, hard to repeat, and
 *       hard to scale. That is the limitation of chat based tools."
 *
 * Visual: Three impact statements → BIG RED "THE LIMITATION"
 */

export const Scene6: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const s1 = spring({ frame: frame - 15, fps, config: { stiffness: 220, damping: 12 } });
    const s2 = spring({ frame: frame - 50, fps, config: { stiffness: 220, damping: 12 } });
    const s3 = spring({ frame: frame - 85, fps, config: { stiffness: 220, damping: 12 } });

    const statementsOp = interpolate(frame, [110, 125], [1, 0], { extrapolateRight: "clamp" });

    const finalOp = interpolate(frame, [120, 140], [0, 1], { extrapolateRight: "clamp" });
    const finalScale = spring({ frame: frame - 120, fps, config: { damping: 10, stiffness: 150 } });

    /* red pulse glow */
    const pulse = 0.3 + Math.sin(frame * 0.08) * 0.15;

    return (
        <AbsoluteFill style={{ fontFamily: "'Inter', sans-serif" }}>
            <NoiseBackground />

            {/* red ambient glow */}
            {frame > 120 && (
                <div
                    style={{
                        position: "absolute",
                        top: "50%",
                        left: "50%",
                        width: 1200,
                        height: 800,
                        transform: "translate(-50%,-50%)",
                        background: "radial-gradient(circle, rgba(239,68,68,0.12) 0%, transparent 70%)",
                        filter: "blur(80px)",
                        opacity: pulse,
                    }}
                />
            )}

            {/* ── Three impact lines ── */}
            <AbsoluteFill
                style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 32,
                    opacity: statementsOp,
                }}
            >
                <ImpactLine text="Hard to CONTROL." scale={s1} startFrame={15} frame={frame} />
                <ImpactLine text="Hard to REPEAT." scale={s2} startFrame={50} frame={frame} />
                <ImpactLine text="Hard to SCALE." scale={s3} startFrame={85} frame={frame} />
            </AbsoluteFill>

            {/* ── THE LIMITATION ── */}
            <AbsoluteFill
                style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    opacity: finalOp,
                }}
            >
                <div
                    style={{
                        fontSize: 130,
                        fontWeight: 900,
                        color: "#ef4444",
                        textTransform: "uppercase",
                        letterSpacing: -4,
                        lineHeight: 1,
                        textAlign: "center",
                        transform: `scale(${finalScale})`,
                        textShadow: "0 0 80px rgba(239,68,68,0.5), 0 0 160px rgba(239,68,68,0.2)",
                    }}
                >
                    THE
                    <br />
                    LIMITATION
                </div>
                <div
                    style={{
                        marginTop: 30,
                        fontSize: 24,
                        color: "rgba(255,255,255,0.4)",
                        letterSpacing: 4,
                        textTransform: "uppercase",
                        opacity: interpolate(frame, [155, 175], [0, 1], { extrapolateRight: "clamp" }),
                    }}
                >
                    of chat-based tools
                </div>
            </AbsoluteFill>
        </AbsoluteFill>
    );
};

const ImpactLine: React.FC<{
    text: string;
    scale: number;
    startFrame: number;
    frame: number;
}> = ({ text, scale, startFrame, frame }) => (
    <div
        style={{
            fontSize: 72,
            fontWeight: 700,
            color: "white",
            opacity: interpolate(frame, [startFrame, startFrame + 10], [0, 1], {
                extrapolateRight: "clamp",
            }),
            transform: `scale(${scale})`,
        }}
    >
        {text}
    </div>
);
