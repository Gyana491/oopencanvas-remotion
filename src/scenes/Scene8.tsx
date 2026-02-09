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
 * Scene 8 — Payoff (2010–2100 frames, 3s)
 * Logo Close.
 */

export const Scene8: React.FC = () => {
    const frame = useCurrentFrame();

    // Logo Fade In
    const logoOpacity = interpolate(frame, [0, 20], [0, 1]);

    // Final Fade Out
    const fadeOut = interpolate(frame, [60, 90], [0, 1]);

    return (
        <AbsoluteFill style={{ fontFamily: "'Inter', sans-serif" }}>
            <NoiseBackground />

            <AbsoluteFill style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 20
            }}>

                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    opacity: logoOpacity
                }}>
                    <Img
                        src={staticFile('logo.png')}
                        style={{ width: 64, height: 64, borderRadius: 16 }}
                    />
                    <div style={{ fontSize: 32, fontWeight: 500, color: 'white', letterSpacing: 0.5 }}>
                        opencanvas.ai
                    </div>
                </div>

            </AbsoluteFill>

            {/* Fade to Black */}
            <AbsoluteFill style={{ background: 'black', opacity: fadeOut }} />
        </AbsoluteFill>
    );
};
