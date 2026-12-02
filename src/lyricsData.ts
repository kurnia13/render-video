export type TokenType =
  | "keyword"
  | "variable"
  | "string"
  | "function"
  | "operator"
  | "comment"
  | "punctuation"
  | "terminal";

export interface CodeToken {
  text: string;
  type: TokenType;
}

export interface CodeLine {
  lineNumber: number;
  indent: number;
  startSec: number; // relative to segment start (01:02.0 = 0.0s)
  endSec: number;
  isTerminal?: boolean;
  tokens: CodeToken[];
}

// Segment: 01:02.0 to 01:45.0 (43.0 seconds total)
// Option B: Warm Retro Terminal / Lo-Fi Editor (verbatim lyrics adapted to TypeScript syntax)
export const CODE_LINES: CodeLine[] = [
  {
    lineNumber: 1,
    indent: 0,
    startSec: 0.0,
    endSec: 1.2,
    tokens: [
      { text: "// session: hannah_montana.log [01:02 - 01:45]", type: "comment" },
    ],
  },
  {
    lineNumber: 2,
    indent: 0,
    startSec: 1.3,
    endSec: 4.3,
    tokens: [
      { text: "let ", type: "keyword" },
      { text: "elapsedTime ", type: "variable" },
      { text: "= ", type: "operator" },
      { text: '"And it\'s been so long"', type: "string" },
      { text: ";", type: "punctuation" },
    ],
  },
  {
    lineNumber: 3,
    indent: 0,
    startSec: 4.5,
    endSec: 7.4,
    tokens: [
      { text: "while ", type: "keyword" },
      { text: "(", type: "punctuation" },
      { text: "distance ", type: "variable" },
      { text: "> ", type: "operator" },
      { text: "0", type: "variable" },
      { text: ") ", type: "punctuation" },
      { text: "recall", type: "function" },
      { text: "(", type: "punctuation" },
      { text: '"but I still recall"', type: "string" },
      { text: ");", type: "punctuation" },
    ],
  },
  {
    lineNumber: 4,
    indent: 0,
    startSec: 7.6,
    endSec: 11.4,
    tokens: [
      { text: "const ", type: "keyword" },
      { text: "echo ", type: "variable" },
      { text: "= ", type: "operator" },
      { text: "hear", type: "function" },
      { text: "(", type: "punctuation" },
      { text: '"how I heard you crying"', type: "string" },
      { text: ");", type: "punctuation" },
    ],
  },
  {
    lineNumber: 5,
    indent: 1,
    startSec: 11.5,
    endSec: 13.7,
    tokens: [
      { text: "origin", type: "variable" },
      { text: ": ", type: "operator" },
      { text: '"through the wall"', type: "string" },
      { text: ",", type: "punctuation" },
    ],
  },
  {
    lineNumber: 6,
    indent: 0,
    startSec: 14.2,
    endSec: 16.8,
    tokens: [
      { text: "if ", type: "keyword" },
      { text: "(!", type: "operator" },
      { text: "spoken", type: "variable" },
      { text: ") ", type: "punctuation" },
      { text: "silence", type: "function" },
      { text: "(", type: "punctuation" },
      { text: '"And I didn\'t ask you"', type: "string" },
      { text: ");", type: "punctuation" },
    ],
  },
  {
    lineNumber: 7,
    indent: 1,
    startSec: 17.0,
    endSec: 19.6,
    tokens: [
      { text: "unanswered ", type: "variable" },
      { text: "= ", type: "operator" },
      { text: '"what went wrong"', type: "string" },
      { text: ";", type: "punctuation" },
    ],
  },
  {
    lineNumber: 8,
    indent: 0,
    startSec: 20.1,
    endSec: 23.0,
    tokens: [
      { text: "you", type: "variable" },
      { text: ".", type: "punctuation" },
      { text: "update", type: "function" },
      { text: "(", type: "punctuation" },
      { text: '"You just changed your hair"', type: "string" },
      { text: ");", type: "punctuation" },
    ],
  },
  {
    lineNumber: 9,
    indent: 0,
    startSec: 23.2,
    endSec: 26.2,
    tokens: [
      { text: "timeline", type: "variable" },
      { text: ".", type: "punctuation" },
      { text: "push", type: "function" },
      { text: "(", type: "punctuation" },
      { text: '"and we all moved on"', type: "string" },
      { text: ");", type: "punctuation" },
    ],
  },
  {
    lineNumber: 10,
    indent: 0,
    startSec: 26.8,
    endSec: 30.8,
    tokens: [
      { text: "export default ", type: "keyword" },
      { text: '"Oh, how I miss you"', type: "string" },
      { text: ";", type: "punctuation" },
    ],
  },
  {
    lineNumber: 11,
    indent: 1,
    startSec: 31.0,
    endSec: 36.2,
    tokens: [
      { text: "subject", type: "variable" },
      { text: ": ", type: "operator" },
      { text: '"Hannah Montana"', type: "string" },
      { text: " // lingering...", type: "comment" },
    ],
  },
  {
    lineNumber: 12,
    indent: 0,
    startSec: 37.0,
    endSec: 40.2,
    tokens: [
      { text: "location", type: "variable" },
      { text: ": ", type: "operator" },
      { text: '"Down in the valley"', type: "string" },
      { text: ",", type: "punctuation" },
    ],
  },
  {
    lineNumber: 13,
    indent: 0,
    startSec: 40.3,
    endSec: 42.8,
    isTerminal: true,
    tokens: [
      { text: "> stdout: ", type: "terminal" },
      { text: '"Hannah Montana"', type: "string" },
      { text: " [EOF]", type: "comment" },
    ],
  },
];
