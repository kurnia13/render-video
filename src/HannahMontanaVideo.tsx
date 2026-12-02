import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CODE_LINES, ZOOM_BEATS, TokenType } from "./lyricsData";

const TOKEN_COLORS: Record<TokenType, string> = {
  keyword: "#E07A5F",     // Warm terracotta
  variable: "#F5A623",    // Retro amber
  string: "#FFF3D6",      // Bright warm cream glow
  function: "#81B29A",    // Sage green
  operator: "#D4A373",    // Soft tan
  comment: "#7A7067",     // Warm dim gray
  punctuation: "#B5A898", // Warm silver
  error: "#F25F5C",       // Coral red squiggle
};

export const HannahMontanaVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTime = frame / fps;

  // Active line tracking
  let activeLineIdx = 0;
  for (let i = 0; i < CODE_LINES.length; i++) {
    if (currentTime >= CODE_LINES[i].appearSec) {
      activeLineIdx = i;
    }
  }
  const activeLine = CODE_LINES[activeLineIdx];

  // Exact character cursor position on the active line
  let visibleCharsInActive = 0;
  for (const tok of activeLine.tokens) {
    if (currentTime >= tok.endSec) {
      visibleCharsInActive += tok.text.length;
    } else if (currentTime > tok.startSec) {
      const p = (currentTime - tok.startSec) / (tok.endSec - tok.startSec);
      visibleCharsInActive += Math.floor(p * tok.text.length);
    }
  }

  // Dramatic macro-to-pullback camera beats synced to song phrasing
  const currentBeat =
    ZOOM_BEATS.find(
      (b) => currentTime >= b.startSec && currentTime < b.endSec
    ) || ZOOM_BEATS[0];

  const isPullback = currentBeat.mode === "pullback";
  const beatProgress = spring({
    frame: Math.max(0, frame - Math.floor(currentBeat.startSec * fps)),
    fps,
    config: { damping: 14, stiffness: 130 },
  });

  // Subtle vocal beat pulse (~88 BPM)
  const beatPhase = (currentTime * 1.466) % 1;
  const vocalPulse = Math.exp(-beatPhase * 6) * 0.032;

  const targetZoom = isPullback
    ? interpolate(beatProgress, [0, 1], [1.92, 1.16])
    : interpolate(beatProgress, [0, 1], [1.2, 1.98]) + vocalPulse;

  const tiltZ = isPullback
    ? interpolate(beatProgress, [0, 1], [-7.5, -3.2])
    : interpolate(beatProgress, [0, 1], [-3.8, -7.5]);

  const tiltX = isPullback ? 6 : 14;

  // Horizontal camera pan following typing cursor across the active line
  const cursorPx = activeLine.indent * 44 + visibleCharsInActive * 20;
  const targetPanX = isPullback
    ? 0
    : interpolate(cursorPx, [0, 820], [260, -310], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  // Vertical camera tracking centered on active line
  const lineHeight = 84;
  const targetPanY = isPullback
    ? -80
    : interpolate(activeLineIdx, [0, CODE_LINES.length - 1], [310, -450]);

  const renderCodeBlock = (isReflection: boolean) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {CODE_LINES.map((line, idx) => {
        if (currentTime < line.appearSec) return null;

        const isCurrent = idx === activeLineIdx;
        const dist = Math.abs(idx - activeLineIdx);

        // Shallow depth-of-field blur on non-active lines (sharpens on pullback)
        const opacity = isPullback
          ? 0.92
          : isCurrent
          ? 1
          : Math.max(0.15, 0.52 - dist * 0.14);

        const blurPx = isPullback
          ? 0
          : isCurrent
          ? 0
          : Math.min(5.2, dist * 1.5);

        return (
          <div
            key={line.lineNumber}
            style={{
              display: "flex",
              alignItems: "center",
              minHeight: lineHeight - 16,
              paddingLeft: line.indent * 44,
              opacity,
              filter: blurPx > 0 ? `blur(${blurPx}px)` : "none",
            }}
          >
            <div
              style={{
                fontSize: 35,
                lineHeight: 1.35,
                whiteSpace: "nowrap",
                fontWeight: 600,
                textShadow: isCurrent
                  ? "0 0 24px rgba(245, 166, 35, 0.65), 0 0 10px rgba(255, 243, 214, 0.45)"
                  : "0 0 10px rgba(245, 166, 35, 0.18)",
              }}
            >
              {line.tokens.map((tok, tIdx) => {
                if (currentTime < tok.startSec) return null;
                const progress = interpolate(
                  currentTime,
                  [tok.startSec, tok.endSec],
                  [0, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                );
                const chars = Math.floor(progress * tok.text.length);
                const slice = tok.text.slice(0, chars);

                return (
                  <span
                    key={tIdx}
                    style={{
                      color: TOKEN_COLORS[tok.type],
                      fontWeight: tok.type === "string" ? 700 : 600,
                      textDecoration:
                        line.hasErrorSquiggle && tok.type === "error"
                          ? "underline wavy #F25F5C"
                          : "none",
                      textUnderlineOffset: "6px",
                    }}
                  >
                    {slice}
                  </span>
                );
              })}

              {/* Glowing Caret Cursor */}
              {isCurrent && !isReflection && (
                <span
                  style={{
                    display: "inline-block",
                    width: 4,
                    height: 38,
                    marginLeft: 3,
                    verticalAlign: "middle",
                    borderRadius: 2,
                    backgroundColor: "#F5A623",
                    opacity: Math.floor(frame / 5) % 2 === 0 ? 1 : 0.2,
                    boxShadow:
                      "0 0 16px #F5A623, 0 0 32px rgba(245, 166, 35, 0.9)",
                  }}
                />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0B0907",
        fontFamily: "'IBM Plex Mono', 'JetBrains Mono', monospace",
        overflow: "hidden",
        perspective: 1100,
      }}
    >
      {/* Audio: 01:02.0 -> 01:45.0 */}
      <Audio
        src={staticFile("song.m4a")}
        startFrom={62 * fps}
        endAt={105 * fps}
      />

      {/* Warm Ambient Radial Glow */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(245, 166, 35, 0.14) 0%, rgba(11, 9, 7, 0.99) 70%)",
        }}
      />

      {/* 3D Kinetic Camera Stage */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "160px 72px",
          transform: `translate3d(${targetPanX}px, ${targetPanY}px, 0px) scale(${targetZoom}) rotateX(${tiltX}deg) rotateZ(${tiltZ}deg)`,
          transformOrigin: "center center",
        }}
      >
        {/* Minimalist IDE Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 28,
            opacity: 0.65,
            fontSize: 20,
            color: "#A89F91",
          }}
        >
          <span style={{ color: "#F5A623" }}>●</span>
          <span>hannah_montana.ts</span>
          <span style={{ opacity: 0.5 }}>›</span>
          <span style={{ color: "#81B29A" }}>LO-FI TERM</span>
        </div>

        {/* Code Layer + Glass Screen Reflection */}
        <div style={{ position: "relative" }}>
          {renderCodeBlock(false)}

          {/* Glass Screen Reflection Layer */}
          <div
            style={{
              position: "absolute",
              top: 28,
              left: 6,
              right: 0,
              opacity: 0.16,
              transform: "scaleY(-0.85) skewX(-6deg)",
              filter: "blur(2.2px)",
              pointerEvents: "none",
            }}
          >
            {renderCodeBlock(true)}
          </div>
        </div>
      </div>

      {/* Top & Bottom Shallow Depth-of-Field Vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "linear-gradient(180deg, rgba(11,9,7,0.95) 0%, rgba(11,9,7,0) 24%, rgba(11,9,7,0) 76%, rgba(11,9,7,0.96) 100%)",
        }}
      />

      {/* Subtle CRT Scanline Overlay */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.48) 0px, rgba(0,0,0,0.48) 2px, transparent 2px, transparent 4px)",
          opacity: 0.07,
        }}
      />
    </AbsoluteFill>
  );
};
