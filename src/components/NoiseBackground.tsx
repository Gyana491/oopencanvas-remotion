import { AbsoluteFill } from "remotion";
import React from "react";

export const NoiseBackground: React.FC = () => {
    return (
        <AbsoluteFill style={{ backgroundColor: "#0a0a0a" }}>
            <svg
                width="100%"
                height="100%"
                style={{ opacity: 0.07, filter: "contrast(120%) brightness(100%)" }}
            >
                <filter id="noise">
                    <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.8"
                        numOctaves="4"
                        stitchTiles="stitch"
                    />
                </filter>
                <rect width="100%" height="100%" filter="url(#noise)" />
            </svg>

            {/* Subtle premium gradient vignette */}
            <div style={{
                position: 'absolute',
                inset: 0,
                background: 'radial-gradient(circle at center, transparent 0%, #000 120%)',
                opacity: 0.6
            }} />
        </AbsoluteFill>
    );
};
