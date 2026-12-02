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
import { SCENES, SceneMood } from "./lyricsData";

const MOOD_PALETTES: Record<
  SceneMood,
  { bg: string; accent: string; secondary: string; text: string }
> = {
  melancholic: {
    bg: "#0F0D0B",
    accent: "#E09F3E",
    secondary: "#5C4D3C",
    text: "#F4ECD8",
  },
  nostalgic: {
    bg: "#16110C",
    accent: "#F5A623",
    secondary: "#D97724",
    text: "#FFF3D6",
  },
  sad_wall: {
    bg: "#0B1016",
    accent: "#5FA8D3",
    secondary: "#1B4965",
    text: "#E0FBFC",
  },
  anxious: {
    bg: "#180B0B",
    accent: "#E63946",
    secondary: "#9E2A2B",
    text: "#FFE5E5",
  },
  wind_shift: {
    bg: "#121512",
    accent: "#81B29A",
    secondary: "#3D5A45",
    text: "#F2F7F2",
  },
  chorus_burst: {
    bg: "#1F1209",
    accent: "#FF9F1C",
    secondary: "#FFBF69",
    text: "#FFFFFF",
  },
  euphoric_star: {
    bg: "#211508",
    accent: "#FFD166",
    secondary: "#F77F00",
    text: "#FFFDF5",
  },
  valley_outro: {
    bg: "#0C1110",
    accent: "#A3B18A",
    secondary: "#588157",
    text: "#DAD7CD",
  },
};

export const HannahMontanaVideo: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentTime = frame / fps;

  // Find active scene
  const activeScene =
    SCENES.find((s) => currentTime >= s.startSec && currentTime < s.endSec) ||
    SCENES[SCENES.length - 1];

  const sceneFrame = Math.max(0, Math.round((currentTime - activeScene.startSec) * fps));
  const sceneDurationFrames = Math.max(
    1,
    Math.round((activeScene.endSec - activeScene.startSec) * fps)
  );
  const sceneProgress = Math.min(1, sceneFrame / sceneDurationFrames);

  const palette = MOOD_PALETTES[activeScene.mood];

  // Beat pulse (~88 BPM -> 1.466 Hz)
  const beatPhase = (currentTime * 1.466) % 1;
  const beatKick = Math.exp(-beatPhase * 5.5);

  // Spring entrance for hero typography
  const heroSpring = spring({
    frame: sceneFrame,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.9 },
  });

  // Flash cut transition on scene change
  const flashOpacity = interpolate(sceneFrame, [0, 7], [0.45, 0], {
    extrapolateRight: "clamp",
  });

  // Procedural floating dust/star particles
  const particles = Array.from({ length: 18 }, (_, i) => {
    const seedX = ((i * 73) % 100) / 100;
    const seedY = ((i * 41) % 100) / 100;
    const speed = 0.4 + (i % 5) * 0.22;
    const x = (seedX * 1080 + Math.sin(currentTime * speed + i) * 35) % 1080;
    const y = (seedY * 1920 - currentTime * 45 * speed + 1920) % 1920;
    const size = 3 + (i % 4) * 2.5;
    return { x, y, size, key: i };
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: palette.bg,
        fontFamily: "'IBM Plex Mono', 'JetBrains Mono', monospace",
        overflow: "hidden",
      }}
    >
      {/* Audio trimmed to Candidate 1: 01:02.0 -> 01:45.0 */}
      <Audio
        src={staticFile("song.m4a")}
        startFrom={62 * fps}
        endAt={105 * fps}
      />

      {/* Dynamic Mood Radial Aura */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 48%, ${palette.accent}33 0%, ${palette.bg} 72%)`,
          transform: `scale(${1 + beatKick * 0.08})`,
        }}
      />

      {/* Floating Ambient Particles */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {particles.map((p) => (
          <div
            key={p.key}
            style={{
              position: "absolute",
              left: p.x,
              top: p.y,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              backgroundColor: palette.accent,
              opacity: 0.25 + beatKick * 0.35,
              boxShadow: `0 0 10px ${palette.accent}`,
            }}
          />
        ))}
      </AbsoluteFill>

      {/* SCENE-SPECIFIC PROCEDURAL MOTION GRAPHICS ("FOOTAGE" LAYER) */}
      <AbsoluteFill style={{ pointerEvents: "none" }}>
        {/* Scene 1: Melancholic Time Counter */}
        {activeScene.mood === "melancholic" && (
          <div
            style={{
              position: "absolute",
              top: "26%",
              width: "100%",
              textAlign: "center",
              fontSize: 28,
              letterSpacing: "0.35em",
              color: palette.accent,
              opacity: 0.65,
            }}
          >
            {`00:${String(Math.floor(sceneProgress * 59)).padStart(2, "0")}:00`}
          </div>
        )}

        {/* Scene 2: Nostalgic Film-Strip Frame Borders */}
        {activeScene.mood === "nostalgic" && (
          <div
            style={{
              position: "absolute",
              inset: "22% 9%",
              border: `2px solid ${palette.accent}55`,
              borderRadius: 16,
              transform: `rotate(${interpolate(sceneProgress, [0, 1], [-3, 2])}deg) scale(${
                0.96 + heroSpring * 0.04
              })`,
              boxShadow: `inset 0 0 60px ${palette.accent}22`,
            }}
          />
        )}

        {/* Scene 3: Sad Wall Divider + Falling Rain/Tear Ripples */}
        {activeScene.mood === "sad_wall" && (
          <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            {/* Vertical Wall Crack Line */}
            <line
              x1="540"
              y1="240"
              x2="540"
              y2={240 + sceneProgress * 1440}
              stroke={palette.accent}
              strokeWidth="4"
              strokeDasharray="14 8"
              opacity="0.7"
            />
            {/* Falling Tear Drops */}
            {[0, 1, 2, 3, 4].map((drop) => {
              const dropY = ((frame * (9 + drop * 2) + drop * 340) % 1600) + 160;
              const dropX = 240 + drop * 150;
              return (
                <line
                  key={drop}
                  x1={dropX}
                  y1={dropY}
                  x2={dropX}
                  y2={dropY + 46}
                  stroke={palette.accent}
                  strokeWidth="3"
                  opacity="0.35"
                  strokeLinecap="round"
                />
              );
            })}
          </svg>
        )}

        {/* Scene 4: Anxious Concentric Radar / Heartbeat Rings */}
        {activeScene.mood === "anxious" && (
          <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            {[1, 2, 3].map((ring) => (
              <circle
                key={ring}
                cx="540"
                cy="960"
                r={140 * ring + beatKick * 45}
                fill="none"
                stroke={palette.accent}
                strokeWidth="2.5"
                opacity={0.32 / ring}
              />
            ))}
          </svg>
        )}

        {/* Scene 5: Wind Sweep Curves ("Changed your hair / Moved on") */}
        {activeScene.mood === "wind_shift" && (
          <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            {[0, 1, 2].map((wave) => {
              const offset = sceneProgress * 900 - 300;
              const yBase = 760 + wave * 180;
              return (
                <path
                  key={wave}
                  d={`M ${-200 + offset} ${yBase} Q ${340 + offset} ${
                    yBase - 90
                  }, ${980 + offset} ${yBase + 40}`}
                  fill="none"
                  stroke={palette.accent}
                  strokeWidth="4"
                  opacity="0.45"
                  strokeLinecap="round"
                />
              );
            })}
          </svg>
        )}

        {/* Scene 6: Chorus Golden Sunburst Rays */}
        {activeScene.mood === "chorus_burst" && (
          <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            {Array.from({ length: 12 }, (_, idx) => {
              const angle = (idx * 30 + frame * 0.4) * (Math.PI / 180);
              const x2 = 540 + Math.cos(angle) * 900;
              const y2 = 960 + Math.sin(angle) * 900;
              return (
                <line
                  key={idx}
                  x1="540"
                  y1="960"
                  x2={x2}
                  y2={y2}
                  stroke={palette.accent}
                  strokeWidth="2"
                  opacity={0.14 + beatKick * 0.14}
                />
              );
            })}
          </svg>
        )}

        {/* Scene 7: Euphoric Retro Star Sparkles around "HANNAH MONTANA" */}
        {activeScene.mood === "euphoric_star" && (
          <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            {[
              { x: 220, y: 640, s: 26 },
              { x: 860, y: 690, s: 32 },
              { x: 260, y: 1260, s: 30 },
              { x: 830, y: 1220, s: 24 },
            ].map((star, idx) => {
              const scale = 0.75 + Math.sin(frame * 0.25 + idx) * 0.35;
              return (
                <g
                  key={idx}
                  transform={`translate(${star.x}, ${star.y}) scale(${scale})`}
                  opacity="0.85"
                >
                  <path
                    d={`M 0 ${-star.s} Q 0 0 ${star.s} 0 Q 0 0 0 ${star.s} Q 0 0 ${-star.s} 0 Q 0 0 0 ${-star.s}`}
                    fill={palette.accent}
                  />
                </g>
              );
            })}
          </svg>
        )}

        {/* Scene 8: Valley Mountain Horizon Silhouette */}
        {activeScene.mood === "valley_outro" && (
          <svg width="1080" height="1920" style={{ position: "absolute", inset: 0 }}>
            <path
              d={`M 0 1480 L 260 1240 L 520 1410 L 810 1190 L 1080 1440 L 1080 1920 L 0 1920 Z`}
              fill={`${palette.secondary}33`}
              stroke={palette.accent}
              strokeWidth="3"
              opacity={interpolate(sceneProgress, [0, 0.4], [0, 0.85], {
                extrapolateRight: "clamp",
              })}
            />
          </svg>
        )}
      </AbsoluteFill>

      {/* CENTRAL DRAMATIC KINETIC TYPOGRAPHY */}
      <AbsoluteFill
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          padding: "0 72px",
          textAlign: "center",
          transform:
            activeScene.mood === "anxious"
              ? `translate(${Math.sin(frame * 1.9) * 6}px, ${Math.cos(frame * 2.3) * 5}px)`
              : activeScene.mood === "euphoric_star"
              ? `translateY(${Math.sin(frame * 0.14) * 12}px)`
              : "none",
        }}
      >
        {/* Top Kicker Tag */}
        <div
          style={{
            fontSize: 22,
            letterSpacing: "0.24em",
            color: palette.accent,
            marginBottom: 28,
            padding: "8px 18px",
            border: `1px solid ${palette.accent}55`,
            borderRadius: 999,
            backgroundColor: "rgba(0,0,0,0.35)",
            opacity: heroSpring,
            transform: `translateY(${(1 - heroSpring) * -20}px)`,
          }}
        >
          {activeScene.kicker}
        </div>

        {/* Hero Focal Words (Large, High-Contrast, Emotional Motion) */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {activeScene.heroWords.map((word, wIdx) => {
            const wordDelay = wIdx * 7;
            const wordSpring = spring({
              frame: Math.max(0, sceneFrame - wordDelay),
              fps,
              config: { damping: 13, stiffness: 130 },
            });

            const letterSpacing =
              activeScene.mood === "melancholic"
                ? `${interpolate(sceneProgress, [0, 1], [0.06, 0.28])}em`
                : "0.06em";

            const isSecondLine = wIdx === 1;

            return (
              <div
                key={wIdx}
                style={{
                  fontSize: word.length > 14 ? 64 : 86,
                  fontWeight: 800,
                  lineHeight: 1.08,
                  letterSpacing,
                  color: isSecondLine ? palette.accent : palette.text,
                  textShadow: `0 0 32px ${palette.accent}77, 0 8px 24px rgba(0,0,0,0.85)`,
                  opacity: wordSpring,
                  transform: `scale(${0.82 + wordSpring * 0.18 + beatKick * 0.03}) translateY(${
                    (1 - wordSpring) * 34
                  }px)`,
                }}
              >
                {word}
              </div>
            );
          })}
        </div>

        {/* Whisper Sub-Caption */}
        {activeScene.subCaption && (
          <div
            style={{
              marginTop: 34,
              fontSize: 26,
              fontStyle: "italic",
              color: palette.text,
              opacity: interpolate(sceneFrame, [10, 24], [0, 0.72], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            {activeScene.subCaption}
          </div>
        )}
      </AbsoluteFill>

      {/* Scene-Transition Cut Flash */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          backgroundColor: palette.accent,
          opacity: flashOpacity,
        }}
      />

      {/* Subtle Retro Film Grain / Scanlines & Vignette */}
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(0,0,0,0.35) 0px, rgba(0,0,0,0.35) 2px, transparent 2px, transparent 4px)",
          opacity: 0.08,
        }}
      />
      <AbsoluteFill
        style={{
          pointerEvents: "none",
          boxShadow: "inset 0 0 180px rgba(0, 0, 0, 0.88)",
        }}
      />
    </AbsoluteFill>
  );
};
