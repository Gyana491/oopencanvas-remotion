import React from "react";
import {
    AbsoluteFill,
    useCurrentFrame,
    interpolate,
    staticFile,
    Img,
} from "remotion";
import { NoiseBackground } from "../components/NoiseBackground";

/**
 * Scene 10 — "Roll Intro" (frames 1936-1980 global, 44 local, ~1.5s)
 * SRT: "Okay, let's roll the intro."
 *
 * Visual: Logo flash → fade to black (bridge between Part 1 and Part 2)
 */

export const Scene10: React.FC = () => {
    const frame = useCurrentFrame();

    const logoOp = interpolate(frame, [0, 10, 25, 44], [0, 1, 1, 0], {
        extrapolateRight: "clamp",
    });
    const fadeToBlack = interpolate(frame, [30, 44], [0, 1], { extrapolateRight: "clamp" });

    return (
        <AbsoluteFill style={{ fontFamily: "'Inter', sans-serif" }}>
            <NoiseBackground />

            <AbsoluteFill
                style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 16,
                    opacity: logoOp,
                }}
            >
                <Img
                    src={staticFile("logo.png")}
                    style={{ width: 64, height: 64, borderRadius: 16 }}
                />
                <div
                    style={{
                        fontSize: 28,
                        fontWeight: 500,
                        color: "white",
                        letterSpacing: 0.5,
                    }}
                >
                    opencanvas.ai
                </div>
            </AbsoluteFill>

            {/* fade to black */}
            <AbsoluteFill style={{ background: "black", opacity: fadeToBlack }} />
        </AbsoluteFill>
    );
};
