export type TokenType =
  | "keyword"
  | "variable"
  | "string"
  | "function"
  | "operator"
  | "comment"
  | "punctuation"
  | "error"
  | "terminal";

export interface CodeToken {
  text: string;
  type: TokenType;
  isWordHighlight?: boolean;
}

export interface AutocompleteMenu {
  triggerAtSec: number;
  items: { label: string; kind: string; active?: boolean }[];
}

export interface CodeLine {
  lineNumber: number;
  indent: number;
  startSec: number; // relative to segment start (01:02.0 = 0.0s)
  endSec: number;
  hasErrorSquiggle?: boolean;
  autocomplete?: AutocompleteMenu;
  tokens: CodeToken[];
}

// Segment: 01:02.0 to 01:45.0 (43.0 seconds total)
// Exact audio-aligned timestamps matched frame-by-frame to video_1.mp4 vocal track
export const CODE_LINES: CodeLine[] = [
  {
    lineNumber: 1,
    indent: 0,
    startSec: 0.0,
    endSec: 2.9,
    tokens: [
      { text: "let ", type: "keyword" },
      { text: "elapsed ", type: "variable" },
      { text: "= ", type: "operator" },
      { text: '"And it\'s been so long"', type: "string", isWordHighlight: true },
      { text: ";", type: "punctuation" },
    ],
  },
  {
    lineNumber: 2,
    indent: 0,
    startSec: 3.0,
    endSec: 6.1,
    tokens: [
      { text: "while ", type: "keyword" },
      { text: "(", type: "punctuation" },
      { text: "apart", type: "variable" },
      { text: ") ", type: "punctuation" },
      { text: "recall", type: "function" },
      { text: "(", type: "punctuation" },
      { text: '"but I still recall"', type: "string", isWordHighlight: true },
      { text: ");", type: "punctuation" },
    ],
  },
  {
    lineNumber: 3,
    indent: 0,
    startSec: 6.3,
    endSec: 9.7,
    tokens: [
      { text: "const ", type: "keyword" },
      { text: "echo ", type: "variable" },
      { text: "= ", type: "operator" },
      { text: "hear", type: "function" },
      { text: "(", type: "punctuation" },
      { text: '"how I heard you crying"', type: "string", isWordHighlight: true },
      { text: ");", type: "punctuation" },
    ],
  },
  {
    lineNumber: 4,
    indent: 1,
    startSec: 9.9,
    endSec: 12.6,
    tokens: [
      { text: "origin", type: "variable" },
      { text: ": ", type: "operator" },
      { text: '"through the wall"', type: "string", isWordHighlight: true },
      { text: ",", type: "punctuation" },
    ],
  },
  {
    lineNumber: 5,
    indent: 0,
    startSec: 12.8,
    endSec: 15.7,
    hasErrorSquiggle: true,
    tokens: [
      { text: "if ", type: "keyword" },
      { text: "(!", type: "operator" },
      { text: "spoken", type: "variable" },
      { text: ") ", type: "punctuation" },
      { text: "silence", type: "error" },
      { text: "(", type: "punctuation" },
      { text: '"And I didn\'t ask you"', type: "string", isWordHighlight: true },
      { text: ");", type: "punctuation" },
    ],
  },
  {
    lineNumber: 6,
    indent: 1,
    startSec: 15.9,
    endSec: 18.6,
    hasErrorSquiggle: true,
    tokens: [
      { text: "unanswered ", type: "error" },
      { text: "= ", type: "operator" },
      { text: '"what went wrong"', type: "string", isWordHighlight: true },
      { text: ";", type: "punctuation" },
    ],
  },
  {
    lineNumber: 7,
    indent: 0,
    startSec: 18.9,
    endSec: 21.8,
    autocomplete: {
      triggerAtSec: 19.3,
      items: [
        { label: "changeHair()", kind: "method", active: true },
        { label: "moveOn()", kind: "method", active: false },
      ],
    },
    tokens: [
      { text: "you.", type: "variable" },
      { text: "update", type: "function" },
      { text: "(", type: "punctuation" },
      { text: '"You just changed your hair"', type: "string", isWordHighlight: true },
      { text: ");", type: "punctuation" },
    ],
  },
  {
    lineNumber: 8,
    indent: 0,
    startSec: 22.0,
    endSec: 24.8,
    tokens: [
      { text: "timeline.", type: "variable" },
      { text: "push", type: "function" },
      { text: "(", type: "punctuation" },
      { text: '"and we all moved on"', type: "string", isWordHighlight: true },
      { text: ");", type: "punctuation" },
    ],
  },
  {
    lineNumber: 9,
    indent: 0,
    startSec: 25.0,
    endSec: 28.4,
    tokens: [
      { text: "export default ", type: "keyword" },
      { text: '"Oh, how I miss you"', type: "string", isWordHighlight: true },
      { text: ";", type: "punctuation" },
    ],
  },
  {
    lineNumber: 10,
    indent: 1,
    startSec: 28.6,
    endSec: 34.4,
    tokens: [
      { text: "subject", type: "variable" },
      { text: ": ", type: "operator" },
      { text: '"Hannah Montana"', type: "string", isWordHighlight: true },
      { text: " // lingering...", type: "comment" },
    ],
  },
  {
    lineNumber: 11,
    indent: 0,
    startSec: 36.2,
    endSec: 39.2,
    tokens: [
      { text: "location", type: "variable" },
      { text: ": ", type: "operator" },
      { text: '"Down in the valley"', type: "string", isWordHighlight: true },
      { text: ",", type: "punctuation" },
    ],
  },
  {
    lineNumber: 12,
    indent: 0,
    startSec: 39.4,
    endSec: 42.8,
    tokens: [
      { text: "return ", type: "keyword" },
      { text: "await ", type: "keyword" },
      { text: "echo", type: "function" },
      { text: "(", type: "punctuation" },
      { text: '"Hannah Montana"', type: "string", isWordHighlight: true },
      { text: ");", type: "punctuation" },
    ],
  },
];

export interface TerminalLog {
  appearAtSec: number;
  prefix: string;
  text: string;
  isError?: boolean;
}

export const TERMINAL_LOGS: TerminalLog[] = [
  { appearAtSec: 36.5, prefix: "hannah (main) $ ", text: "bun run hannah_montana.ts" },
  { appearAtSec: 37.5, prefix: "MemoryWarning: ", text: "still recalling through the wall", isError: true },
  { appearAtSec: 38.8, prefix: "status: ", text: "you changed your hair -> moved on" },
  { appearAtSec: 40.0, prefix: "stdout: ", text: '"Hannah Montana" (down in the valley)' },
];
