import React from "react";
import { staticFile, Img } from "remotion";

export const COLOR_PRIMARY = "#fcfcfc"; // Based on oklch(0.922 0 0)
export const COLOR_BACKGROUND = "#252525"; // Based on oklch(0.145 0 0)
export const COLOR_ACCENT = "#3a3a3a"; // Based on oklch(0.269 0 0)

export const Logo: React.FC<{ size?: number }> = ({ size = 120 }) => {
    return (
        <div
            className="flex items-center justify-center rounded-2xl bg-[#2a2a2a] shadow-2xl overflow-hidden"
            style={{ width: size, height: size }}
        >
            <Img
                src={staticFile("logo.png")}
                alt="OpenCanvas Logo"
                className="w-4/5 h-4/5 object-contain"
            />
        </div>
    );
};

export const LogoWithText: React.FC<{ size?: number }> = ({ size = 48 }) => {
    return (
        <div className="flex items-center gap-4">
            <div
                className="flex items-center justify-center rounded-lg bg-[#2a2a2a] overflow-hidden"
                style={{ width: size, height: size }}
            >
                <Img
                    src={staticFile("logo.png")}
                    alt="Logo"
                    className="w-3/4 h-3/4 object-contain"
                />
            </div>
            <span className="text-white font-bold tracking-tight" style={{ fontSize: size * 0.7 }}>
                OpenCanvas
            </span>
        </div>
    );
};
