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
 * Scene 4 — "Context Lost" (frames 539-821 global, 282 local, ~9.4s)
 * SRT: "If you want to create something in multiple steps, you have to
 *       remember what you asked before, repeat instructions and hope the
 *       system understands the full context."
 *
 * Visual: A realistic chatbot UI (like ChatGPT/Midjourney) scrolling through
 * a multi-step conversation: text-to-image → iterate → image-to-video.
 * Real assets are embedded in the chat messages. Fog builds, context lost.
 */

/* Chat messages with real assets */
const MESSAGES: Array<{
    role: "user" | "ai";
    text: string;
    image?: string;
}> = [
    { role: "user", text: "Generate a cinematic portrait of a man in a black tuxedo standing in a grand hotel lobby" },
    { role: "ai", text: "Here's your cinematic portrait:", image: "man-with-cat/man.png" },
    { role: "user", text: "Now add a cat sitting beside him, the cat should look elegant" },
    { role: "ai", text: "Here's the updated image with the cat:", image: "man-with-cat/cat.jpg" },
    { role: "user", text: "Combine them into one scene — man walking with his cat in the lobby" },
    { role: "ai", text: "Here's the composed image:", image: "man-with-cat/nanobanana output man with cat.jpeg" },
    { role: "user", text: "Make it warmer, add golden chandeliers and better lighting" },
    { role: "ai", text: "Applied the changes:", image: "man-with-cat/nano banana man with cat first frame generated image.png" },
    { role: "user", text: "Now convert this to a 5-second cinematic video with a slow camera pan" },
    { role: "ai", text: "I can't generate videos. Please use a video generation tool and re-upload the image there." },
    { role: "user", text: "But you have all the context! The style, the lighting, the composition..." },
    { role: "ai", text: "I'm sorry, I can only process one image at a time. Previous context is not available for video generation." },
    { role: "user", text: "Fine, let me try something different. Generate a model wearing glasses and a cloth outfit" },
    { role: "ai", text: "Here's the generated outfit:", image: "tryon/the model wearing the glass and the clothes.png" },
    { role: "user", text: "Now apply the same cinematic lighting style from the man portrait earlier" },
    { role: "ai", text: "I don't have access to previous conversations. Could you describe the lighting style again?" },
];

export const Scene4: React.FC = () => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    /* scrolling chat — messages appear and scroll up gradually */
    const scrollY = interpolate(frame, [0, 60, 140, 220, 282], [0, -200, -700, -1300, -1800], {
        extrapolateRight: "clamp",
    });

    /* fog builds up */
    const fogOpacity = interpolate(frame, [100, 230], [0, 0.95], { extrapolateRight: "clamp" });

    /* warning */
    const warnOpacity = interpolate(frame, [220, 240], [0, 1], { extrapolateRight: "clamp" });
    const warnScale = spring({ frame: frame - 220, fps, config: { stiffness: 200, damping: 12 } });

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
                        width: 820,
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
                    {/* header bar */}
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
                        <span style={{ marginLeft: 12, color: "rgba(255,255,255,0.3)", fontSize: 13 }}>AI Assistant</span>
                        <div style={{ flex: 1 }} />
                        <span style={{ color: "rgba(255,255,255,0.15)", fontSize: 11 }}>16 messages</span>
                    </div>

                    {/* scrollable messages */}
                    <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>
                        <div
                            style={{
                                padding: 20,
                                display: "flex",
                                flexDirection: "column",
                                gap: 16,
                                transform: `translateY(${scrollY}px)`,
                            }}
                        >
                            {MESSAGES.map((msg, i) => {
                                const msgOp = interpolate(frame, [i * 8, i * 8 + 12], [0, 1], {
                                    extrapolateRight: "clamp",
                                });
                                const isUser = msg.role === "user";
                                return (
                                    <div
                                        key={i}
                                        style={{
                                            alignSelf: isUser ? "flex-end" : "flex-start",
                                            maxWidth: "72%",
                                            opacity: msgOp,
                                        }}
                                    >
                                        {/* avatar + name */}
                                        <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                                            <div style={{
                                                width: 20, height: 20, borderRadius: "50%",
                                                background: isUser ? "#3b82f6" : "#10b981",
                                                display: "flex", alignItems: "center", justifyContent: "center",
                                                fontSize: 10, color: "white", fontWeight: 700,
                                            }}>
                                                {isUser ? "U" : "A"}
                                            </div>
                                            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)" }}>
                                                {isUser ? "You" : "AI Assistant"}
                                            </span>
                                        </div>

                                        {/* message bubble */}
                                        <div style={{
                                            padding: msg.image ? "10px" : "10px 16px",
                                            borderRadius: isUser ? "14px 14px 4px 14px" : "14px 14px 14px 4px",
                                            background: isUser
                                                ? "linear-gradient(135deg, #3b82f6, #2563eb)"
                                                : "rgba(255,255,255,0.07)",
                                            color: isUser ? "white" : "rgba(255,255,255,0.75)",
                                            fontSize: 13,
                                            lineHeight: 1.5,
                                        }}>
                                            <div>{msg.text}</div>
                                            {msg.image && (
                                                <div style={{
                                                    marginTop: 8,
                                                    borderRadius: 10,
                                                    overflow: "hidden",
                                                    border: "1px solid rgba(255,255,255,0.08)",
                                                }}>
                                                    <Img
                                                        src={staticFile(msg.image)}
                                                        style={{
                                                            width: "100%",
                                                            maxHeight: 200,
                                                            objectFit: "contain",
                                                            background: "rgba(0,0,0,0.3)",
                                                        }}
                                                    />
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* input bar */}
                    <div style={{
                        height: 52, borderTop: "1px solid rgba(255,255,255,0.06)",
                        padding: 10, display: "flex", gap: 8, zIndex: 10,
                        background: "rgba(18,18,18,0.95)",
                    }}>
                        <div style={{
                            flex: 1, background: "rgba(255,255,255,0.04)", borderRadius: 10,
                            display: "flex", alignItems: "center", padding: "0 14px",
                            color: "rgba(255,255,255,0.2)", fontSize: 13,
                        }}>
                            Type your message…
                        </div>
                        <div style={{
                            width: 36, height: 36, borderRadius: 8, background: "#3b82f6",
                            display: "flex", alignItems: "center", justifyContent: "center",
                        }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                            </svg>
                        </div>
                    </div>

                    {/* fog overlay */}
                    <div
                        style={{
                            position: "absolute",
                            top: 48,
                            left: 0,
                            right: 0,
                            bottom: 52,
                            background:
                                "linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.5) 50%, rgba(0,0,0,0.95) 100%)",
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
                        top: 50,
                        display: "flex",
                        gap: 16,
                    }}
                >
                    {["Text → Image", "Iterate", "Image → Video", "Style Transfer", "Re-describe"].map((s, i) => {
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
                                    fontSize: 13,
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
                        bottom: 50,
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
