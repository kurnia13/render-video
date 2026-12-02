import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CODE_LINES, TokenType } from "./lyricsData";

const TOKEN_COLORS: Record<TokenType, string> = {
  keyword: "#E07A5F",     // Warm terracotta / rust
  variable: "#F5A623",    // Retro amber gold
  string: "#F3E8D2",      // Warm cream glow
  function: "#81B29A",    // Muted sage green
  operator: "#D4A373",    // Soft tan
  comment: "#7A7067",     // Dim warm gray
  punctuation: "#A89F91", // Warm silver
  terminal: "#F2CC8F",    // Bright terminal sand
};

export const HannahMontanaVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTime = frame / fps;

  // Determine active line index for smooth camera tracking
  let activeLineIdx = 0;
  for (let i = 0; i < CODE_LINES.length; i++) {
    if (currentTime >= CODE_LINES[i].startSec) {
      activeLineIdx = i;
    }
  }

  // Smooth camera pan, zoom, and subtle cinematic tilt
  const isOutro = currentTime >= 38.5;
  const zoom = interpolate(
    currentTime,
    [0, 14, 26.5, 36.5, 43],
    [1.22, 1.32, 1.38, 1.28, 1.05],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const tiltDeg = interpolate(
    currentTime,
    [0, 26, 38.5, 43],
    [-5.5, -3.5, -1.5, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const lineHeightPx = 74;
  const targetOffsetY = isOutro
    ? 0
    : interpolate(activeLineIdx, [0, CODE_LINES.length - 1], [260, -340]);

  // Subtle CRT flicker
  const crtOpacity = 0.06 + 0.015 * Math.sin(frame * 0.7);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#12100E",
        fontFamily: "'IBM Plex Mono', 'JetBrains Mono', monospace",
        overflow: "hidden",
      }}
    >
      {/* Audio track trimmed to Candidate 1: 01:02.0 (1860 frames) -> 01:45.0 (3150 frames) */}
      <Audio
        src={staticFile("song.m4a")}
        startFrom={62 * fps}
        endAt={105 * fps}
      />

      {/* Ambient warm radial glow */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(245, 166, 35, 0.11) 0%, rgba(18, 16, 14, 0.96) 72%)",
        }}
      />

      {/* Main Editor Window */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "180px 72px",
          transform: `scale(${zoom}) rotate(${tiltDeg}deg) translateY(${targetOffsetY}px)`,
          transformOrigin: "center center",
        }}
      >
        {/* Top Retro IDE Header Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "16px 24px",
            marginBottom: 28,
            borderBottom: "1px solid rgba(243, 232, 210, 0.14)",
            color: "#A89F91",
            fontSize: 22,
            letterSpacing: "0.04em",
          }}
        >
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#E07A5F" }} />
            <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#F5A623" }} />
            <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#81B29A" }} />
            <span style={{ marginLeft: 12, color: "#F3E8D2" }}>hannah_montana.ts</span>
          </div>
          <span>UTF-8 • LO-FI TERM</span>
        </div>

        {/* Code Lines Container */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {CODE_LINES.map((line, idx) => {
            if (currentTime < line.startSec) return null;

            const fullText = line.tokens.map((t) => t.text).join("");
            const progress = interpolate(
              currentTime,
              [line.startSec, line.endSec],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            const visibleChars = Math.floor(progress * fullText.length);
            const isCurrentActive = idx === activeLineIdx;

            let charBudget = visibleChars;

            return (
              <div
                key={line.lineNumber}
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  minHeight: lineHeightPx,
                  paddingLeft: line.indent * 38,
                  opacity: isCurrentActive || isOutro ? 1 : 0.42,
                  filter: isCurrentActive || isOutro ? "none" : "blur(0.8px)",
                  borderTop: line.isTerminal
                    ? "1px dashed rgba(245, 166, 35, 0.35)"
                    : "none",
                  paddingTop: line.isTerminal ? 22 : 0,
                  marginTop: line.isTerminal ? 14 : 0,
                }}
              >
                <span
                  style={{
                    width: 48,
                    fontSize: 22,
                    color: "#5E564E",
                    userSelect: "none",
                    flexShrink: 0,
                  }}
                >
                  {String(line.lineNumber).padStart(2, "0")}
                </span>

                <div
                  style={{
                    fontSize: 31,
                    lineHeight: 1.45,
                    whiteSpace: "pre-wrap",
                    wordBreak: "break-word",
                    textShadow: isCurrentActive
                      ? "0 0 18px rgba(245, 166, 35, 0.38)"
                      : "none",
                  }}
                >
                  {line.tokens.map((tok, tIdx) => {
                    if (charBudget <= 0) return null;
                    const slice = tok.text.slice(0, charBudget);
                    charBudget -= slice.length;
                    return (
                      <span
                        key={tIdx}
                        style={{
                          color: TOKEN_COLORS[tok.type],
                          fontWeight: tok.type === "string" ? 600 : 400,
                        }}
                      >
                        {slice}
                      </span>
                    );
                  })}

                  {/* Blinking Retro Block Cursor */}
                  {isCurrentActive && (
                    <span
                      style={{
                        display: "inline-block",
                        width: 14,
                        height: 32,
                        marginLeft: 4,
                        verticalAlign: "middle",
                        backgroundColor: "#F5A623",
                        opacity: Math.floor(frame / 8) % 2 === 0 ? 0.95 : 0.15,
                        boxShadow: "0 0 12px #F5A623",
                      }}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Subtle CRT Scanlines & Vignette Overlay */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.45) 0px, rgba(0,0,0,0.45) 2px, transparent 2px, transparent 4px)",
          opacity: crtOpacity,
        }}
      />
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          boxShadow: "inset 0 0 160px rgba(0, 0, 0, 0.85)",
        }}
      />
    </AbsoluteFill>
  );
};
