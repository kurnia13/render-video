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
import { CODE_LINES, TERMINAL_LOGS, TokenType } from "./lyricsData";

const TOKEN_COLORS: Record<TokenType, string> = {
  keyword: "#E07A5F",     // Warm terracotta
  variable: "#F5A623",    // Retro amber gold
  string: "#FFF3D6",      // Bright warm cream glow
  function: "#81B29A",    // Sage green
  operator: "#D4A373",    // Soft tan
  comment: "#7A7067",     // Warm dim gray
  punctuation: "#A89F91", // Silver sand
  error: "#F25F5C",       // Coral red squiggle/error
  terminal: "#F2CC8F",    // Terminal amber
};

export const HannahMontanaVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTime = frame / fps;

  // Determine active line index
  let activeLineIdx = 0;
  for (let i = 0; i < CODE_LINES.length; i++) {
    if (currentTime >= CODE_LINES[i].startSec) {
      activeLineIdx = i;
    }
  }

  const activeLine = CODE_LINES[activeLineIdx];
  const fullActiveText = activeLine.tokens.map((t) => t.text).join("");
  const lineProgress = interpolate(
    currentTime,
    [activeLine.startSec, activeLine.endSec],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Beat pulse (~88 BPM -> ~1.466 beats/sec) for subtle kinetic punch
  const beatPhase = (currentTime * 1.466) % 1;
  const beatPunch = Math.exp(-beatPhase * 6) * 0.028;

  // Macro camera zoom + horizontal cursor follow + 3D perspective tilt (matching reference video)
  const isTerminalReveal = currentTime >= 36.2;
  const baseZoom = interpolate(
    currentTime,
    [0, 3, 25, 35.5, 37.5, 43],
    [1.68, 1.82, 1.88, 1.75, 1.12, 1.05],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const zoom = baseZoom + (isTerminalReveal ? 0 : beatPunch);

  const rotateZ = interpolate(
    currentTime,
    [0, 18, 35, 38, 43],
    [-8.5, -6.5, -5.0, -1.5, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const rotateX = interpolate(
    currentTime,
    [0, 35, 38],
    [14, 10, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Horizontal camera pan following the typing cursor across the line!
  const charCursorX = lineProgress * fullActiveText.length * 16.5;
  const targetPanX = isTerminalReveal
    ? 0
    : interpolate(charCursorX, [0, 650], [210, -240], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });

  // Vertical camera pan keeping active line centered in the focal band
  const lineSpacing = 82;
  const targetPanY = isTerminalReveal
    ? -110
    : interpolate(activeLineIdx, [0, CODE_LINES.length - 1], [310, -480]);

  // Smooth spring damping for camera coordinates
  const smoothX = targetPanX;
  const smoothY = targetPanY;

  // Subtle CRT scanline flicker
  const crtOpacity = 0.07 + 0.015 * Math.sin(frame * 0.8);

  const renderCodeContent = (isReflection: boolean) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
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
        const distFromActive = Math.abs(idx - activeLineIdx);

        // Shallow depth-of-field blur & dim on non-active lines (just like reference)
        const lineOpacity = isTerminalReveal
          ? 0.85
          : isCurrentActive
          ? 1
          : Math.max(0.18, 0.55 - distFromActive * 0.14);

        const lineBlur = isTerminalReveal
          ? 0
          : isCurrentActive
          ? 0
          : Math.min(4.5, distFromActive * 1.4);

        let charBudget = visibleChars;

        // Autocomplete popup animation
        const showAutocomplete =
          !isReflection &&
          line.autocomplete &&
          isCurrentActive &&
          currentTime >= line.autocomplete.triggerAtSec &&
          progress < 0.72;

        return (
          <div
            key={line.lineNumber}
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              minHeight: lineSpacing - 16,
              paddingLeft: line.indent * 42,
              paddingRight: 24,
              borderRadius: 10,
              backgroundColor:
                isCurrentActive && !isReflection && !isTerminalReveal
                  ? "rgba(245, 166, 35, 0.07)"
                  : "transparent",
              borderLeft:
                isCurrentActive && !isReflection && !isTerminalReveal
                  ? "3px solid rgba(245, 166, 35, 0.65)"
                  : "3px solid transparent",
              opacity: lineOpacity,
              filter: lineBlur > 0 ? `blur(${lineBlur}px)` : "none",
            }}
          >
            {/* Line Number */}
            <span
              style={{
                width: 52,
                fontSize: 22,
                color: isCurrentActive ? "#F5A623" : "#5E564E",
                userSelect: "none",
                flexShrink: 0,
              }}
            >
              {String(line.lineNumber).padStart(2, "0")}
            </span>

            {/* Syntax Tokens */}
            <div
              style={{
                position: "relative",
                fontSize: 33,
                lineHeight: 1.4,
                whiteSpace: "nowrap",
                textShadow: isCurrentActive
                  ? "0 0 22px rgba(245, 166, 35, 0.55), 0 0 8px rgba(255, 243, 214, 0.35)"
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
                      fontWeight: tok.type === "string" ? 700 : 500,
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

              {/* Glowing Vertical Caret Cursor (like reference video) */}
              {isCurrentActive && !isReflection && (
                <span
                  style={{
                    display: "inline-block",
                    width: 4,
                    height: 36,
                    marginLeft: 3,
                    verticalAlign: "middle",
                    borderRadius: 2,
                    backgroundColor: "#F5A623",
                    opacity: Math.floor(frame / 6) % 2 === 0 ? 1 : 0.25,
                    boxShadow:
                      "0 0 14px #F5A623, 0 0 28px rgba(245, 166, 35, 0.85)",
                  }}
                />
              )}

              {/* IDE Autocomplete Dropdown Popup */}
              {showAutocomplete && line.autocomplete && (
                <div
                  style={{
                    position: "absolute",
                    top: 48,
                    left: 160,
                    zIndex: 20,
                    backgroundColor: "#1C1815",
                    border: "1px solid rgba(245, 166, 35, 0.45)",
                    borderRadius: 8,
                    padding: "8px 12px",
                    boxShadow: "0 12px 30px rgba(0,0,0,0.75)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                    minWidth: 260,
                  }}
                >
                  {line.autocomplete.items.map((item, iIdx) => (
                    <div
                      key={iIdx}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "4px 10px",
                        borderRadius: 5,
                        backgroundColor: item.active
                          ? "rgba(245, 166, 35, 0.22)"
                          : "transparent",
                        color: item.active ? "#FFF3D6" : "#8F857B",
                        fontSize: 21,
                      }}
                    >
                      <span>{item.label}</span>
                      <span style={{ fontSize: 16, color: "#81B29A" }}>
                        {item.kind}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );

  // Terminal drawer slide-up animation at 36.2s
  const terminalSlide = spring({
    frame: Math.max(0, frame - Math.floor(36.2 * fps)),
    fps,
    config: { damping: 16, stiffness: 110 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0D0B09",
        fontFamily: "'IBM Plex Mono', 'JetBrains Mono', monospace",
        overflow: "hidden",
        perspective: 1100,
      }}
    >
      {/* Audio track: 01:02.0 -> 01:45.0 */}
      <Audio
        src={staticFile("song.m4a")}
        startFrom={62 * fps}
        endAt={105 * fps}
      />

      {/* Warm Ambient Radial Glow */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(245, 166, 35, 0.14) 0%, rgba(13, 11, 9, 0.98) 70%)",
        }}
      />

      {/* 3D Camera Rig Container */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "160px 64px",
          transform: `translate3d(${smoothX}px, ${smoothY}px, 0px) scale(${zoom}) rotateX(${rotateX}deg) rotateZ(${rotateZ}deg)`,
          transformOrigin: "center center",
        }}
      >
        {/* IDE Tab Bar (matching reference video header tabs) */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            padding: "14px 20px",
            marginBottom: 24,
            borderBottom: "1px solid rgba(243, 232, 210, 0.15)",
            fontSize: 21,
          }}
        >
          <div style={{ display: "flex", gap: 8 }}>
            <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#E07A5F" }} />
            <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#F5A623" }} />
            <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#81B29A" }} />
          </div>
          <div
            style={{
              padding: "6px 16px",
              borderRadius: 6,
              backgroundColor: "rgba(245, 166, 35, 0.14)",
              borderBottom: "2px solid #F5A623",
              color: "#FFF3D6",
              fontWeight: 600,
            }}
          >
            hannah_montana.ts
          </div>
          <div style={{ color: "#7A7067" }}>memories.log</div>
          <div style={{ marginLeft: "auto", color: "#81B29A", fontSize: 18 }}>
            ● LO-FI TERM
          </div>
        </div>

        {/* Main Code Layer */}
        <div style={{ position: "relative" }}>
          {renderCodeContent(false)}

          {/* Subtle Glass Screen Reflection Layer (just like reference video!) */}
          <div
            style={{
              position: "absolute",
              top: 22,
              left: 6,
              right: 0,
              opacity: 0.14,
              transform: "scaleY(-0.85) skewX(-6deg)",
              filter: "blur(2.5px)",
              pointerEvents: "none",
            }}
          >
            {renderCodeContent(true)}
          </div>
        </div>
      </div>

      {/* Bottom IDE Terminal Output Panel (slides up at 36.2s like reference video) */}
      {isTerminalReveal && (
        <div
          style={{
            position: "absolute",
            left: 48,
            right: 48,
            bottom: 130,
            backgroundColor: "rgba(20, 17, 14, 0.94)",
            border: "1px solid rgba(245, 166, 35, 0.35)",
            borderRadius: 14,
            padding: "22px 28px",
            boxShadow: "0 -10px 40px rgba(0,0,0,0.8)",
            transform: `translateY(${(1 - terminalSlide) * 260}px)`,
            opacity: terminalSlide,
          }}
        >
          <div
            style={{
              display: "flex",
              gap: 24,
              fontSize: 18,
              color: "#8F857B",
              borderBottom: "1px solid rgba(255,255,255,0.08)",
              paddingBottom: 10,
              marginBottom: 14,
              letterSpacing: "0.06em",
            }}
          >
            <span style={{ color: "#F5A623", fontWeight: 700 }}>TERMINAL</span>
            <span>PROBLEMS</span>
            <span>OUTPUT</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 22 }}>
            {TERMINAL_LOGS.map((log, lIdx) => {
              if (currentTime < log.appearAtSec) return null;
              return (
                <div key={lIdx} style={{ display: "flex", gap: 8 }}>
                  <span style={{ color: log.isError ? "#F25F5C" : "#81B29A", fontWeight: 600 }}>
                    {log.prefix}
                  </span>
                  <span style={{ color: "#FFF3D6" }}>{log.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Top & Bottom Shallow Depth-of-Field Vignette Blur (matches reference framing) */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "linear-gradient(180deg, rgba(13,11,9,0.92) 0%, rgba(13,11,9,0) 24%, rgba(13,11,9,0) 76%, rgba(13,11,9,0.94) 100%)",
        }}
      />

      {/* Subtle CRT Scanlines */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.5) 0px, rgba(0,0,0,0.5) 2px, transparent 2px, transparent 4px)",
          opacity: crtOpacity,
        }}
      />
    </AbsoluteFill>
  );
};
