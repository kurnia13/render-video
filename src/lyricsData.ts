export type TokenType =
  | "keyword"
  | "function"
  | "variable"
  | "string"
  | "operator"
  | "punctuation"
  | "error"
  | "comment";

export interface CodeToken {
  text: string;
  type: TokenType;
  startSec: number;
  endSec: number;
}

export interface CodeLine {
  lineNumber: number;
  indent: number;
  appearSec: number;
  hasErrorSquiggle?: boolean;
  tokens: CodeToken[];
}

export interface ZoomBeat {
  startSec: number;
  endSec: number;
  mode: "macro" | "pullback";
}

// Segment: 01:02.0 to 01:45.0 (43.0 seconds total)
// Preserves original code structure & verbatim quoted lyric strings with token-level beat timing
export const CODE_LINES: CodeLine[] = [
  {
    lineNumber: 1,
    indent: 0,
    appearSec: 0.0,
    tokens: [
      { text: "let ", type: "keyword", startSec: 0.0, endSec: 0.3 },
      { text: "elapsed ", type: "variable", startSec: 0.3, endSec: 0.7 },
      { text: "= ", type: "operator", startSec: 0.7, endSec: 0.8 },
      { text: '"And it\'s been so long"', type: "string", startSec: 0.8, endSec: 2.8 },
      { text: ";", type: "punctuation", startSec: 2.8, endSec: 2.9 },
    ],
  },
  {
    lineNumber: 2,
    indent: 0,
    appearSec: 3.0,
    tokens: [
      { text: "while ", type: "keyword", startSec: 3.0, endSec: 3.4 },
      { text: "(", type: "punctuation", startSec: 3.4, endSec: 3.5 },
      { text: "apart", type: "variable", startSec: 3.5, endSec: 3.9 },
      { text: ") ", type: "punctuation", startSec: 3.9, endSec: 4.0 },
      { text: "recall", type: "function", startSec: 4.0, endSec: 4.5 },
      { text: "(", type: "punctuation", startSec: 4.5, endSec: 4.6 },
      { text: '"but I still recall"', type: "string", startSec: 4.6, endSec: 6.0 },
      { text: ");", type: "punctuation", startSec: 6.0, endSec: 6.1 },
    ],
  },
  {
    lineNumber: 3,
    indent: 0,
    appearSec: 6.3,
    tokens: [
      { text: "const ", type: "keyword", startSec: 6.3, endSec: 6.7 },
      { text: "echo ", type: "variable", startSec: 6.7, endSec: 7.1 },
      { text: "= ", type: "operator", startSec: 7.1, endSec: 7.2 },
      { text: "hear", type: "function", startSec: 7.2, endSec: 7.6 },
      { text: "(", type: "punctuation", startSec: 7.6, endSec: 7.7 },
      { text: '"how I heard you crying"', type: "string", startSec: 7.7, endSec: 9.6 },
      { text: ");", type: "punctuation", startSec: 9.6, endSec: 9.7 },
    ],
  },
  {
    lineNumber: 4,
    indent: 1,
    appearSec: 9.9,
    tokens: [
      { text: "origin", type: "variable", startSec: 9.9, endSec: 10.5 },
      { text: ": ", type: "operator", startSec: 10.5, endSec: 10.6 },
      { text: '"through the wall"', type: "string", startSec: 10.6, endSec: 12.4 },
      { text: ",", type: "punctuation", startSec: 12.4, endSec: 12.5 },
    ],
  },
  {
    lineNumber: 5,
    indent: 0,
    appearSec: 12.8,
    hasErrorSquiggle: true,
    tokens: [
      { text: "if ", type: "keyword", startSec: 12.8, endSec: 13.1 },
      { text: "(!", type: "operator", startSec: 13.1, endSec: 13.3 },
      { text: "spoken", type: "variable", startSec: 13.3, endSec: 13.7 },
      { text: ") ", type: "punctuation", startSec: 13.7, endSec: 13.8 },
      { text: "silence", type: "error", startSec: 13.8, endSec: 14.3 },
      { text: "(", type: "punctuation", startSec: 14.3, endSec: 14.4 },
      { text: '"And I didn\'t ask you"', type: "string", startSec: 14.4, endSec: 15.6 },
      { text: ");", type: "punctuation", startSec: 15.6, endSec: 15.7 },
    ],
  },
  {
    lineNumber: 6,
    indent: 1,
    appearSec: 15.9,
    hasErrorSquiggle: true,
    tokens: [
      { text: "unanswered ", type: "error", startSec: 15.9, endSec: 16.5 },
      { text: "= ", type: "operator", startSec: 16.5, endSec: 16.6 },
      { text: '"what went wrong"', type: "string", startSec: 16.6, endSec: 18.5 },
      { text: ";", type: "punctuation", startSec: 18.5, endSec: 18.6 },
    ],
  },
  {
    lineNumber: 7,
    indent: 0,
    appearSec: 18.9,
    tokens: [
      { text: "you.", type: "variable", startSec: 18.9, endSec: 19.3 },
      { text: "update", type: "function", startSec: 19.3, endSec: 19.8 },
      { text: "(", type: "punctuation", startSec: 19.8, endSec: 19.9 },
      { text: '"You just changed your hair"', type: "string", startSec: 19.9, endSec: 21.7 },
      { text: ");", type: "punctuation", startSec: 21.7, endSec: 21.8 },
    ],
  },
  {
    lineNumber: 8,
    indent: 0,
    appearSec: 22.0,
    tokens: [
      { text: "timeline.", type: "variable", startSec: 22.0, endSec: 22.5 },
      { text: "push", type: "function", startSec: 22.5, endSec: 23.0 },
      { text: "(", type: "punctuation", startSec: 23.0, endSec: 23.1 },
      { text: '"and we all moved on"', type: "string", startSec: 23.1, endSec: 24.7 },
      { text: ");", type: "punctuation", startSec: 24.7, endSec: 24.8 },
    ],
  },
  {
    lineNumber: 9,
    indent: 0,
    appearSec: 25.0,
    tokens: [
      { text: "export default ", type: "keyword", startSec: 25.0, endSec: 25.8 },
      { text: '"Oh, how I miss you"', type: "string", startSec: 25.8, endSec: 28.3 },
      { text: ";", type: "punctuation", startSec: 28.3, endSec: 28.4 },
    ],
  },
  {
    lineNumber: 10,
    indent: 1,
    appearSec: 28.6,
    tokens: [
      { text: "subject", type: "variable", startSec: 28.6, endSec: 29.2 },
      { text: ": ", type: "operator", startSec: 29.2, endSec: 29.3 },
      { text: '"Hannah Montana"', type: "string", startSec: 29.3, endSec: 34.4 },
      { text: " // lingering...", type: "comment", startSec: 34.4, endSec: 35.2 },
    ],
  },
  {
    lineNumber: 11,
    indent: 0,
    appearSec: 36.2,
    tokens: [
      { text: "location", type: "variable", startSec: 36.2, endSec: 36.8 },
      { text: ": ", type: "operator", startSec: 36.8, endSec: 36.9 },
      { text: '"Down in the valley"', type: "string", startSec: 36.9, endSec: 39.1 },
      { text: ",", type: "punctuation", startSec: 39.1, endSec: 39.2 },
    ],
  },
  {
    lineNumber: 12,
    indent: 0,
    appearSec: 39.4,
    tokens: [
      { text: "return ", type: "keyword", startSec: 39.4, endSec: 39.8 },
      { text: "await ", type: "keyword", startSec: 39.8, endSec: 40.2 },
      { text: "echo", type: "function", startSec: 40.2, endSec: 40.6 },
      { text: "(", type: "punctuation", startSec: 40.6, endSec: 40.7 },
      { text: '"Hannah Montana"', type: "string", startSec: 40.7, endSec: 42.6 },
      { text: ");", type: "punctuation", startSec: 42.6, endSec: 42.8 },
    ],
  },
];

// Dramatic camera pull-backs on musical pauses between phrases
export const ZOOM_BEATS: ZoomBeat[] = [
  { startSec: 0.0, endSec: 12.4, mode: "macro" },
  { startSec: 12.4, endSec: 12.9, mode: "pullback" },
  { startSec: 12.9, endSec: 18.6, mode: "macro" },
  { startSec: 18.6, endSec: 19.0, mode: "pullback" },
  { startSec: 19.0, endSec: 24.8, mode: "macro" },
  { startSec: 24.8, endSec: 25.1, mode: "pullback" },
  { startSec: 25.1, endSec: 35.3, mode: "macro" },
  { startSec: 35.3, endSec: 36.2, mode: "pullback" },
  { startSec: 36.2, endSec: 42.3, mode: "macro" },
  { startSec: 42.3, endSec: 43.0, mode: "pullback" },
];
