import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CAMERA_KEYFRAMES, CODE_LINES, TokenType } from "./lyricsData";

const TOKEN_COLORS: Record<TokenType, string> = {
  keyword: "#E07A5F",     // Warm terracotta (function, return)
  function: "#81B29A",    // Sage green / mint glow (soLong, heardYouCrying, hannahMontana)
  variable: "#F5A623",    // Retro amber gold (i, you, howIMissYou)
  parameter: "#F28482",   // Soft coral rose (stillRecall, through_the_wall)
  boolean: "#FFD166",     // Warm yellow (true, forever)
  operator: "#D4A373",    // Tan
  punctuation: "#E6CCB2", // Warm cream punctuation
  comment: "#7A7067",     // Muted warm gray
};

function sampleCamera(t: number) {
  if (t <= CAMERA_KEYFRAMES[0].sec) return CAMERA_KEYFRAMES[0];
  const last = CAMERA_KEYFRAMES[CAMERA_KEYFRAMES.length - 1];
  if (t >= last.sec) return last;

  for (let i = 0; i < CAMERA_KEYFRAMES.length - 1; i++) {
    const a = CAMERA_KEYFRAMES[i];
    const b = CAMERA_KEYFRAMES[i + 1];
    if (t >= a.sec && t <= b.sec) {
      const progress = interpolate(t, [a.sec, b.sec], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      });
      // Smooth ease-in-out curve
      const ease = progress * progress * (3 - 2 * progress);
      return {
        zoom: a.zoom + (b.zoom - a.zoom) * ease,
        panX: a.panX + (b.panX - a.panX) * ease,
        panY: a.panY + (b.panY - a.panY) * ease,
        tiltZ: a.tiltZ + (b.tiltZ - a.tiltZ) * ease,
        tiltX: a.tiltX + (b.tiltX - a.tiltX) * ease,
        isPullback: a.isPullback && b.isPullback,
      };
    }
  }
  return last;
}

export const HannahMontanaVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTime = frame / fps;

  const cam = sampleCamera(currentTime);

  // Beat-synced subtle pulse (~88 BPM -> 1.466 beats/sec)
  const beatPhase = (currentTime * 1.466) % 1;
  const beatKick = Math.exp(-beatPhase * 6.5) * 0.032;
  const effectiveZoom = cam.zoom + beatKick;

  // Determine which line is currently active (last appeared line)
  let activeLineIdx = 0;
  for (let i = 0; i < CODE_LINES.length; i++) {
    if (currentTime >= CODE_LINES[i].appearAtSec) {
      activeLineIdx = i;
    }
  }

  const renderCodeBlock = (isReflection: boolean) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {CODE_LINES.map((line, idx) => {
        if (currentTime < line.appearAtSec) return null;

        const isCurrentLine = idx === activeLineIdx;
        const lineDist = Math.abs(idx - activeLineIdx);

        // Saat Pull-Back: semua baris yang sudah muncul terlihat jelas sebagai satu fungsi utuh!
        // Saat Macro Close-Up: baris lain meredup + blur lembut agar fokus ke kursor aktif.
        const lineOpacity = cam.isPullback
          ? 0.94
          : isCurrentLine
          ? 1
          : Math.max(0.24, 0.62 - lineDist * 0.14);

        const lineBlur = cam.isPullback
          ? 0
          : isCurrentLine
          ? 0
          : Math.min(3.5, lineDist * 1.1);

        // Check if any token in this line is actively typing right now
        const isActivelyTyping = line.tokens.some(
          (tok) => currentTime >= tok.typeStartSec && currentTime <= tok.typeEndSec + 0.35
        );

        return (
          <div
            key={line.lineNumber}
            style={{
              display: "flex",
              alignItems: "center",
              minHeight: 54,
              paddingLeft: line.indent * 44,
              opacity: lineOpacity,
              filter: lineBlur > 0 ? `blur(${lineBlur}px)` : "none",
            }}
          >
            <div
              style={{
                fontSize: 38,
                fontWeight: 600,
                lineHeight: 1.35,
                whiteSpace: "nowrap",
                letterSpacing: "0.01em",
              }}
            >
              {line.tokens.map((tok, tIdx) => {
                if (currentTime < tok.typeStartSec) return null;

                const tokProgress = interpolate(
                  currentTime,
                  [tok.typeStartSec, tok.typeEndSec],
                  [0, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                );
                const charsToShow = Math.max(
                  1,
                  Math.round(tokProgress * tok.text.length)
                );
                const visibleText = tok.text.slice(0, charsToShow);
                const color = TOKEN_COLORS[tok.type];

                return (
                  <span
                    key={tIdx}
                    style={{
                      color,
                      textShadow:
                        isCurrentLine || cam.isPullback
                          ? `0 0 18px ${color}88, 0 0 34px ${color}44`
                          : "none",
                    }}
                  >
                    {visibleText}
                  </span>
                );
              })}

              {/* Glowing Amber Vertical Caret Cursor (seperti di video referensi) */}
              {isCurrentLine && !isReflection && (
                <span
                  style={{
                    display: "inline-block",
                    width: 4,
                    height: 42,
                    marginLeft: 4,
                    verticalAlign: "middle",
                    borderRadius: 2,
                    backgroundColor: "#FFD166",
                    opacity:
                      isActivelyTyping || Math.floor(frame / 7) % 2 === 0
                        ? 1
                        : 0.2,
                    boxShadow:
                      "0 0 14px #FFD166, 0 0 28px rgba(245, 166, 35, 0.9)",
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
        backgroundColor: "#090807",
        fontFamily: "'JetBrains Mono', 'IBM Plex Mono', monospace",
        overflow: "hidden",
        perspective: 1100,
      }}
    >
      {/* Audio segmen 01:02.0 -> 01:45.0 */}
      <Audio
        src={staticFile("song.m4a")}
        startFrom={62 * fps}
        endAt={105 * fps}
      />

      {/* Ambient Warm Radial Glow di tengah layar */}
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(245, 166, 35, 0.12) 0%, rgba(9, 8, 7, 0.99) 70%)",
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
          padding: "160px 72px",
          transform: `translate3d(${cam.panX}px, ${cam.panY}px, 0px) scale(${effectiveZoom}) rotateX(${cam.tiltX}deg) rotateZ(${cam.tiltZ}deg)`,
          transformOrigin: "center center",
        }}
      >
        {/* Minimalist Blurred IDE Breadcrumb Header (seperti referensi) */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            marginBottom: 28,
            fontSize: 20,
            color: "#8F857B",
            opacity: cam.isPullback ? 0.75 : 0.35,
            filter: cam.isPullback ? "blur(0.5px)" : "blur(1.5px)",
          }}
        >
          <span
            style={{
              width: 11,
              height: 11,
              borderRadius: 3,
              backgroundColor: "#F5A623",
              display: "inline-block",
            }}
          />
          <span style={{ color: "#E6CCB2" }}>hannah_montana.tsx</span>
          <span>›</span>
          <span style={{ color: "#81B29A" }}>ƒ soLong</span>
        </div>

        {/* Main Code + Glass Screen Reflection di bawah teks */}
        <div style={{ position: "relative" }}>
          {renderCodeBlock(false)}

          {/* Pantulan layar kaca (Glass Reflection) persis seperti di video contoh */}
          <div
            style={{
              position: "absolute",
              top: 24,
              left: 6,
              right: 0,
              opacity: 0.16,
              transform: "scaleY(-0.82) skewX(-5deg)",
              filter: "blur(2.2px)",
              pointerEvents: "none",
            }}
          >
            {renderCodeBlock(true)}
          </div>
        </div>
      </div>

      {/* Vignette gelap lembut di sekeliling layar */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          boxShadow: "inset 0 0 180px rgba(0, 0, 0, 0.92)",
        }}
      />

      {/* Tekstur CRT Scanline tipis khas Warm Retro Terminal */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.48) 0px, rgba(0,0,0,0.48) 2px, transparent 2px, transparent 4px)",
          opacity: 0.065,
        }}
      />
    </AbsoluteFill>
  );
};
