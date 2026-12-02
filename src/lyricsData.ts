export type TokenType =
  | "keyword"
  | "variable"
  | "string"
  | "function"
  | "operator"
  | "comment"
  | "punctuation"
  | "error"
  | "diffRemove"
  | "diffAdd"
  | "terminal";

export type MoodType = "nostalgia" | "heartbreak" | "bittersweet" | "climax" | "outro";

export interface CodeToken {
  text: string;
  type: TokenType;
  isFocusPhrase?: boolean;
}

export interface AutocompletePopup {
  triggerAtSec: number;
  items: { label: string; detail: string; active?: boolean }[];
}

export interface CodeLine {
  id: string;
  lineNumber: number;
  indent: number;
  startSec: number;
  endSec: number;
  hasErrorSquiggle?: boolean;
  autocomplete?: AutocompletePopup;
  tokens: CodeToken[];
}

export interface LyricScene {
  id: string;
  mood: MoodType;
  tabTitle: string;
  statusBadge: string;
  startSec: number;
  endSec: number;
  baseZoom: number;
  endZoom: number;
  tiltZ: number;
  tiltX: number;
  lines: CodeLine[];
}

export const LYRIC_SCENES: LyricScene[] = [
  {
    id: "scene-nostalgia",
    mood: "nostalgia",
    tabTitle: "memory_01.ts",
    statusBadge: "IDLE • RECALLING",
    startSec: 0.0,
    endSec: 6.2,
    baseZoom: 1.92,
    endZoom: 2.08,
    tiltZ: -8.5,
    tiltX: 15,
    lines: [
      {
        id: "l1",
        lineNumber: 1,
        indent: 0,
        startSec: 0.0,
        endSec: 2.8,
        tokens: [
          { text: "const ", type: "keyword" },
          { text: "timePassed ", type: "variable" },
          { text: "= ", type: "operator" },
          { text: '"And it\'s been so long"', type: "string", isFocusPhrase: true },
          { text: ";", type: "punctuation" },
        ],
      },
      {
        id: "l2",
        lineNumber: 2,
        indent: 0,
        startSec: 3.0,
        endSec: 6.0,
        tokens: [
          { text: "while ", type: "keyword" },
          { text: "(", type: "punctuation" },
          { text: "alive", type: "variable" },
          { text: ") ", type: "punctuation" },
          { text: "recall", type: "function" },
          { text: "(", type: "punctuation" },
          { text: '"but I still recall"', type: "string", isFocusPhrase: true },
          { text: ");", type: "punctuation" },
        ],
      },
    ],
  },
  {
    id: "scene-heartbreak",
    mood: "heartbreak",
    tabTitle: "through_the_wall.err",
    statusBadge: "ERR_UNANSWERED (2)",
    startSec: 6.2,
    endSec: 18.8,
    baseZoom: 1.85,
    endZoom: 2.02,
    tiltZ: -7.0,
    tiltX: 13,
    lines: [
      {
        id: "l3",
        lineNumber: 14,
        indent: 0,
        startSec: 6.3,
        endSec: 9.7,
        tokens: [
          { text: "try ", type: "keyword" },
          { text: "{ ", type: "punctuation" },
          { text: "listen", type: "function" },
          { text: "(", type: "punctuation" },
          { text: '"how I heard you crying"', type: "string", isFocusPhrase: true },
          { text: "); }", type: "punctuation" },
        ],
      },
      {
        id: "l4",
        lineNumber: 15,
        indent: 1,
        startSec: 9.9,
        endSec: 12.6,
        tokens: [
          { text: "// source: ", type: "comment" },
          { text: '"through the wall"', type: "string", isFocusPhrase: true },
        ],
      },
      {
        id: "l5",
        lineNumber: 16,
        indent: 0,
        startSec: 12.8,
        endSec: 15.7,
        hasErrorSquiggle: true,
        tokens: [
          { text: "catch ", type: "keyword" },
          { text: "{ ", type: "punctuation" },
          { text: "silence", type: "error" },
          { text: "(", type: "punctuation" },
          { text: '"And I didn\'t ask you"', type: "string", isFocusPhrase: true },
          { text: ");", type: "punctuation" },
        ],
      },
      {
        id: "l6",
        lineNumber: 17,
        indent: 1,
        startSec: 15.9,
        endSec: 18.6,
        hasErrorSquiggle: true,
        tokens: [
          { text: "throw new ", type: "keyword" },
          { text: "Regret", type: "error" },
          { text: "(", type: "punctuation" },
          { text: '"what went wrong"', type: "string", isFocusPhrase: true },
          { text: "); }", type: "punctuation" },
        ],
      },
    ],
  },
  {
    id: "scene-bittersweet",
    mood: "bittersweet",
    tabTitle: "timeline.diff",
    statusBadge: "GIT DIFF • +2 -1",
    startSec: 18.8,
    endSec: 24.9,
    baseZoom: 1.78,
    endZoom: 1.9,
    tiltZ: -5.5,
    tiltX: 10,
    lines: [
      {
        id: "l7-old",
        lineNumber: 28,
        indent: 0,
        startSec: 18.8,
        endSec: 19.3,
        tokens: [
          { text: '- const us = "staying the same";', type: "diffRemove" },
        ],
      },
      {
        id: "l7",
        lineNumber: 29,
        indent: 0,
        startSec: 19.0,
        endSec: 21.8,
        autocomplete: {
          triggerAtSec: 19.4,
          items: [
            { label: "changedYourHair()", detail: "committed", active: true },
            { label: "lookBack()", detail: "deprecated", active: false },
          ],
        },
        tokens: [
          { text: "+ ", type: "diffAdd" },
          { text: "you.", type: "variable" },
          { text: "update", type: "function" },
          { text: "(", type: "punctuation" },
          { text: '"You just changed your hair"', type: "string", isFocusPhrase: true },
          { text: ");", type: "punctuation" },
        ],
      },
      {
        id: "l8",
        lineNumber: 30,
        indent: 0,
        startSec: 22.0,
        endSec: 24.7,
        tokens: [
          { text: "+ ", type: "diffAdd" },
          { text: "world.", type: "variable" },
          { text: "push", type: "function" },
          { text: "(", type: "punctuation" },
          { text: '"and we all moved on"', type: "string", isFocusPhrase: true },
          { text: ");", type: "punctuation" },
        ],
      },
    ],
  },
  {
    id: "scene-climax",
    mood: "climax",
    tabTitle: "hannah_montana.tsx",
    statusBadge: "CORE_MEMORY • PEAK",
    startSec: 24.9,
    endSec: 36.0,
    baseZoom: 1.65,
    endZoom: 1.98,
    tiltZ: -4.5,
    tiltX: 8,
    lines: [
      {
        id: "l9",
        lineNumber: 42,
        indent: 0,
        startSec: 25.0,
        endSec: 28.4,
        tokens: [
          { text: "export default ", type: "keyword" },
          { text: '"Oh, how I miss you"', type: "string", isFocusPhrase: true },
          { text: ";", type: "punctuation" },
        ],
      },
      {
        id: "l10",
        lineNumber: 43,
        indent: 0,
        startSec: 28.6,
        endSec: 34.8,
        tokens: [
          { text: "<Memory ", type: "function" },
          { text: "name=", type: "variable" },
          { text: '"Hannah Montana"', type: "string", isFocusPhrase: true },
          { text: " />", type: "function" },
        ],
      },
    ],
  },
  {
    id: "scene-outro",
    mood: "outro",
    tabTitle: "valley_echo.sh",
    statusBadge: "STDOUT • ECHO",
    startSec: 36.0,
    endSec: 43.0,
    baseZoom: 1.25,
    endZoom: 1.06,
    tiltZ: -2.0,
    tiltX: 0,
    lines: [
      {
        id: "l11",
        lineNumber: 51,
        indent: 0,
        startSec: 36.1,
        endSec: 39.2,
        tokens: [
          { text: "cd ", type: "keyword" },
          { text: '"Down in the valley"', type: "string", isFocusPhrase: true },
        ],
      },
      {
        id: "l12",
        lineNumber: 52,
        indent: 0,
        startSec: 39.4,
        endSec: 42.6,
        tokens: [
          { text: "echo ", type: "function" },
          { text: '"Hannah Montana"', type: "string", isFocusPhrase: true },
          { text: " --linger", type: "comment" },
        ],
      },
    ],
  },
];

export interface TerminalEntry {
  appearAtSec: number;
  prompt: string;
  output: string;
  dim?: boolean;
}

export const OUTRO_TERMINAL: TerminalEntry[] = [
  { appearAtSec: 36.3, prompt: "valley $ ", output: "bun run hannah_montana.tsx" },
  { appearAtSec: 37.8, prompt: "[warn] ", output: "no reply from across the wall", dim: true },
  { appearAtSec: 39.6, prompt: "[echo] ", output: '"Hannah Montana"' },
  { appearAtSec: 41.2, prompt: "[echo] ", output: '"...Hannah Montana"', dim: true },
];
