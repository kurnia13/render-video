export type SceneMood =
  | "melancholic"
  | "nostalgic"
  | "sad_wall"
  | "anxious"
  | "wind_shift"
  | "chorus_burst"
  | "euphoric_star"
  | "valley_outro";

export interface LyricScene {
  id: string;
  startSec: number;
  endSec: number;
  mood: SceneMood;
  kicker: string;       // Small contextual caption / timestamp tag
  heroWords: string[];  // Only high-impact focal words (not full running lyrics)
  subCaption?: string;  // Subtle emotional whisper / terminal note
}

// Segment: 01:02.0 to 01:45.0 (43.0 seconds)
export const SCENES: LyricScene[] = [
  {
    id: "scene-1",
    startSec: 0.0,
    endSec: 3.0,
    mood: "melancholic",
    kicker: "01:02 // TIME ELAPSED",
    heroWords: ["SO LONG"],
    subCaption: "and it's been...",
  },
  {
    id: "scene-2",
    startSec: 3.0,
    endSec: 6.2,
    mood: "nostalgic",
    kicker: "MEMORY CACHE [ACTIVE]",
    heroWords: ["STILL", "RECALL"],
    subCaption: "faded frames won't erase",
  },
  {
    id: "scene-3",
    startSec: 6.2,
    endSec: 12.8,
    mood: "sad_wall",
    kicker: "ACOUSTIC ISOLATION",
    heroWords: ["CRYING", "THROUGH THE WALL"],
    subCaption: "heard every sound from the other side",
  },
  {
    id: "scene-4",
    startSec: 12.8,
    endSec: 18.8,
    mood: "anxious",
    kicker: "UNASKED // UNRESOLVED",
    heroWords: ["WHAT WENT", "WRONG?"],
    subCaption: "silence held the question back",
  },
  {
    id: "scene-5",
    startSec: 18.8,
    endSec: 24.8,
    mood: "wind_shift",
    kicker: "SEASON SHIFT",
    heroWords: ["CHANGED YOUR HAIR", "MOVED ON"],
    subCaption: "suddenly everything looked different",
  },
  {
    id: "scene-6",
    startSec: 24.8,
    endSec: 29.8,
    mood: "chorus_burst",
    kicker: "CHORUS // PEAK",
    heroWords: ["OH, HOW I", "MISS YOU"],
  },
  {
    id: "scene-7",
    startSec: 29.8,
    endSec: 36.2,
    mood: "euphoric_star",
    kicker: "★ GOLDEN HOUR MEMORY",
    heroWords: ["HANNAH", "MONTANA"],
    subCaption: "echoing louder than before",
  },
  {
    id: "scene-8",
    startSec: 36.2,
    endSec: 43.0,
    mood: "valley_outro",
    kicker: "COORDINATES // 01:45",
    heroWords: ["DOWN IN THE VALLEY"],
    subCaption: "can you hear me as I go? [EOF]",
  },
];
