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
import { LYRIC_SCENES, OUTRO_TERMINAL, MoodType, TokenType } from "./lyricsData";

const TOKEN_COLORS: Record<TokenType, string> = {
  keyword: "#E07A5F",
  variable: "#F5A623",
  string: "#FFF6DF",
  function: "#81B29A",
  operator: "#D4A373",
  comment: "#7E746B",
  punctuation: "#A89F91",
  error: "#F25F5C",
  diffRemove: "#8C5A5A",
  diffAdd: "#98C379",
  terminal: "#F2CC8F",
};

const MOOD_ACCENTS: Record<MoodType, { glow: string; caret: string; tint: string }> = {
  nostalgia: {
    glow: "rgba(245, 166, 35, 0.16)",
    caret: "#F5A623",
    tint: "#110E0B",
  },
  heartbreak: {
    glow: "rgba(242, 95, 92, 0.18)",
    caret: "#F25F5C",
    tint: "#130B0B",
  },
  bittersweet: {
    glow: "rgba(129, 178, 154, 0.16)",
    caret: "#81B29A",
    tint: "#0E110F",
  },
  climax: {
    glow: "rgba(255, 195, 77, 0.28)",
    caret: "#FFD166",
    tint: "#16110A",
  },
  outro: {
    glow: "rgba(245, 166, 35, 0.14)",
    caret: "#F5A623",
    tint: "#0D0B09",
  },
};

export const HannahMontanaVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTime = frame / fps;

  // Find active dramatic scene
  const activeScene =
    LYRIC_SCENES.find(
      (s) => currentTime >= s.startSec && currentTime < s.endSec
    ) || LYRIC_SCENES[LYRIC_SCENES.length - 1];

  const moodStyle = MOOD_ACCENTS[activeScene.mood];

  // Find currently typing line inside the active scene
  let activeLineIdx = 0;
  for (let i = 0; i < activeScene.lines.length; i++) {
    if (currentTime >= activeScene.lines[i].startSec) {
      activeLineIdx = i;
    }
  }
  const activeLine = activeScene.lines[activeLineIdx];
  const fullActiveText = activeLine.tokens.map((t) => t.text).join("");
  const activeLineProgress = interpolate(
    currentTime,
    [activeLine.startSec, activeLine.endSec],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Scene entrance transition
  const sceneAgeFrames = Math.max(0, frame - Math.floor(activeScene.startSec * fps));
  const sceneEnter = spring({
    frame: sceneAgeFrames,
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  // Beat-reactive pulse (~88 BPM) + emotional micro-tremor during heartbreak
  const beatPhase = (currentTime * 1.466) % 1;
  const beatPunch =
    activeScene.mood === "climax"
      ? Math.exp(-beatPhase * 5) * 0.045
      : Math.exp(-beatPhase * 7) * 0.022;

  const heartbreakShakeX =
    activeScene.mood === "heartbreak" && currentTime >= 12.8 && currentTime <= 18.6
      ? Math.sin(frame * 1.9) * 3.5
      : 0;

  // Dynamic zoom & perspective per scene
  const sceneZoom = interpolate(
    currentTime,
    [activeScene.startSec, activeScene.endSec],
    [activeScene.baseZoom, activeScene.endZoom],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const totalZoom = sceneZoom + beatPunch;

  const tiltZ = interpolate(
    currentTime,
    [activeScene.startSec, activeScene.endSec],
    [activeScene.tiltZ, activeScene.tiltZ * 0.72],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Camera tracks horizontal typing cursor across the active line
  const cursorOffsetPx = activeLineProgress * fullActiveText.length * 18;
  const panX =
    activeScene.mood === "outro"
      ? 0
      : interpolate(cursorOffsetPx, [0, 720], [220, -250], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }) + heartbreakShakeX;

  const panY =
    activeScene.mood === "outro"
      ? -150
      : interpolate(activeLineIdx, [0, Math.max(1, activeScene.lines.length - 1)], [35, -45]);

  // Ambient floating particles (brighter & faster during chorus climax)
  const particles = Array.from({ length: 16 }).map((_, idx) => {
    const speed = activeScene.mood === "climax" ? 1.8 : 0.7;
    const x = ((idx * 173 + frame * 0.4 * speed) % 1080);
    const y = 1920 - ((idx * 241 + frame * 1.3 * speed) % 1920);
    const size = (idx % 3) + 3;
    const alpha = activeScene.mood === "climax" ? 0.55 : 0.22;
    return { x, y, size, alpha };
  });

  // Outro terminal slide-up
  const isOutro = activeScene.mood === "outro";
  const terminalDrawer = spring({
    frame: Math.max(0, frame - Math.floor(36.1 * fps)),
    fps,
    config: { damping: 15, stiffness: 105 },
  });

  const renderLines = (isReflection: boolean) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
      {activeScene.lines.map((line, idx) => {
        if (currentTime < line.startSec) return null;

        const fullText = line.tokens.map((t) => t.text).join("");
        const progress = interpolate(
          currentTime,
          [line.startSec, line.endSec],
          [0, 1],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
        );
        const visibleChars = Math.floor(progress * fullText.length);
        const isCurrent = idx === activeLineIdx;

        let charBudget = visibleChars;
        const showAutocomplete =
          !isReflection &&
          line.autocomplete &&
          isCurrent &&
          currentTime >= line.autocomplete.triggerAtSec &&
          progress < 0.78;

        return (
          <div
            key={line.id}
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              paddingLeft: line.indent * 40,
              paddingRight: 24,
              paddingTop: 10,
              paddingBottom: 10,
              borderRadius: 12,
              backgroundColor:
                isCurrent && !isReflection
                  ? "rgba(255, 243, 214, 0.06)"
                  : "transparent",
              borderLeft:
                isCurrent && !isReflection
                  ? `4px solid ${moodStyle.caret}`
                  : "4px solid transparent",
              opacity: isCurrent ? 1 : 0.48,
              filter: isCurrent || isOutro ? "none" : "blur(1.2px)",
            }}
          >
            <span
              style={{
                width: 54,
                fontSize: 22,
                color: isCurrent ? moodStyle.caret : "#635950",
                userSelect: "none",
                flexShrink: 0,
              }}
            >
              {String(line.lineNumber).padStart(2, "0")}
            </span>

            <div
              style={{
                position: "relative",
                fontSize: activeScene.mood === "climax" ? 38 : 34,
                lineHeight: 1.4,
                whiteSpace: "nowrap",
                textShadow: isCurrent
                  ? `0 0 26px ${moodStyle.glow}, 0 0 12px rgba(255, 246, 223, 0.4)`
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
                      fontWeight: tok.isFocusPhrase ? 800 : 500,
                      letterSpacing: tok.isFocusPhrase ? "0.02em" : "0em",
                      textDecoration:
                        tok.type === "diffRemove"
                          ? "line-through"
                          : line.hasErrorSquiggle && tok.type === "error"
                          ? "underline wavy #F25F5C"
                          : "none",
                      textUnderlineOffset: "7px",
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
                    width: 5,
                    height: 38,
                    marginLeft: 4,
                    verticalAlign: "middle",
                    borderRadius: 2,
                    backgroundColor: moodStyle.caret,
                    opacity: Math.floor(frame / 5) % 2 === 0 ? 1 : 0.25,
                    boxShadow: `0 0 16px ${moodStyle.caret}, 0 0 32px ${moodStyle.caret}`,
                  }}
                />
              )}

              {/* Autocomplete Menu */}
              {showAutocomplete && line.autocomplete && (
                <div
                  style={{
                    position: "absolute",
                    top: 52,
                    left: 170,
                    zIndex: 30,
                    backgroundColor: "#191512",
                    border: `1px solid ${moodStyle.caret}`,
                    borderRadius: 10,
                    padding: "8px 12px",
                    boxShadow: "0 14px 34px rgba(0,0,0,0.85)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                    minWidth: 290,
                  }}
                >
                  {line.autocomplete.items.map((item, iIdx) => (
                    <div
                      key={iIdx}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        padding: "5px 10px",
                        borderRadius: 6,
                        backgroundColor: item.active
                          ? "rgba(129, 178, 154, 0.22)"
                          : "transparent",
                        color: item.active ? "#FFF6DF" : "#8F857B",
                        fontSize: 21,
                      }}
                    >
                      <span>{item.label}</span>
                      <span style={{ fontSize: 16, color: "#81B29A" }}>
                        {item.detail}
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

  return (
    <AbsoluteFill
      style={{
        backgroundColor: moodStyle.tint,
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

      {/* Dynamic Emotional Aura Glow */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 48%, ${moodStyle.glow} 0%, rgba(10, 8, 7, 0.98) 72%)`,
        }}
      />

      {/* Floating Ambient Embers / Dust Particles */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {particles.map((p, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: p.x,
              top: p.y,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              backgroundColor: moodStyle.caret,
              opacity: p.alpha,
              boxShadow: `0 0 10px ${moodStyle.caret}`,
            }}
          />
        ))}
      </AbsoluteFill>

      {/* Main 3D Kinetic Camera Stage */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "160px 64px",
          opacity: sceneEnter,
          transform: `translate3d(${panX}px, ${panY}px, 0px) scale(${totalZoom}) rotateX(${activeScene.tiltX}deg) rotateZ(${tiltZ}deg)`,
          transformOrigin: "center center",
        }}
      >
        {/* Dynamic Scene Tab Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "12px 20px",
            marginBottom: 26,
            borderBottom: "1px solid rgba(255, 243, 214, 0.14)",
            fontSize: 20,
          }}
        >
          <div style={{ display: "flex", gap: 8 }}>
            <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#E07A5F" }} />
            <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#F5A623" }} />
            <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#81B29A" }} />
          </div>
          <div
            style={{
              padding: "5px 14px",
              borderRadius: 6,
              backgroundColor: "rgba(255, 243, 214, 0.08)",
              borderBottom: `2px solid ${moodStyle.caret}`,
              color: "#FFF6DF",
              fontWeight: 700,
            }}
          >
            {activeScene.tabTitle}
          </div>
          <div style={{ marginLeft: "auto", color: moodStyle.caret, fontSize: 17, fontWeight: 600 }}>
            ● {activeScene.statusBadge}
          </div>
        </div>

        {/* Active Scene Lines + Glass Reflection */}
        <div style={{ position: "relative" }}>
          {renderLines(false)}
          <div
            style={{
              position: "absolute",
              top: 26,
              left: 8,
              right: 0,
              opacity: 0.14,
              transform: "scaleY(-0.85) skewX(-6deg)",
              filter: "blur(2.5px)",
              pointerEvents: "none",
            }}
          >
            {renderLines(true)}
          </div>
        </div>

        {/* Vocal-Reactive Audio Equalizer Bars during Chorus Climax (25s - 36s) */}
        {activeScene.mood === "climax" && (
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              gap: 6,
              height: 44,
              marginTop: 34,
              paddingLeft: 54,
            }}
          >
            {Array.from({ length: 24 }).map((_, bIdx) => {
              const barH =
                10 +
                Math.abs(Math.sin(frame * 0.28 + bIdx * 0.65)) *
                  (currentTime >= 28.6 ? 32 : 18);
              return (
                <div
                  key={bIdx}
                  style={{
                    width: 6,
                    height: barH,
                    borderRadius: 3,
                    backgroundColor: "#FFD166",
                    opacity: 0.75,
                    boxShadow: "0 0 10px rgba(255, 209, 102, 0.6)",
                  }}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* Outro Terminal Drawer */}
      {isOutro && (
        <div
          style={{
            position: "absolute",
            left: 48,
            right: 48,
            bottom: 135,
            backgroundColor: "rgba(18, 15, 12, 0.95)",
            border: "1px solid rgba(245, 166, 35, 0.4)",
            borderRadius: 14,
            padding: "22px 28px",
            boxShadow: "0 -12px 45px rgba(0,0,0,0.85)",
            transform: `translateY(${(1 - terminalDrawer) * 260}px)`,
            opacity: terminalDrawer,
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
            <span>OUTPUT</span>
            <span>ECHO_LOG</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 22 }}>
            {OUTRO_TERMINAL.map((entry, eIdx) => {
              if (currentTime < entry.appearAtSec) return null;
              return (
                <div key={eIdx} style={{ display: "flex", gap: 8 }}>
                  <span style={{ color: "#81B29A", fontWeight: 700 }}>
                    {entry.prompt}
                  </span>
                  <span style={{ color: entry.dim ? "#9E948A" : "#FFF6DF" }}>
                    {entry.output}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Cinematic Top/Bottom Depth-of-Field Vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "linear-gradient(180deg, rgba(10,8,7,0.94) 0%, rgba(10,8,7,0) 24%, rgba(10,8,7,0) 76%, rgba(10,8,7,0.95) 100%)",
        }}
      />

      {/* Subtle CRT Scanline Texture */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.5) 0px, rgba(0,0,0,0.5) 2px, transparent 2px, transparent 4px)",
          opacity: 0.075,
        }}
      />
    </AbsoluteFill>
  );
};
