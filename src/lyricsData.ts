export type TokenType =
  | "keyword"
  | "function"
  | "variable"
  | "parameter"
  | "boolean"
  | "operator"
  | "punctuation"
  | "comment";

export interface CodeToken {
  text: string;
  type: TokenType;
  /** Rentang detik spesifik kata ini diketik agar pas dengan suku kata vokal */
  typeStartSec: number;
  typeEndSec: number;
}

export interface CodeLine {
  lineNumber: number;
  indent: number;
  appearAtSec: number;
  tokens: CodeToken[];
}

export interface CameraKeyframe {
  sec: number;
  zoom: number;
  panX: number;
  panY: number;
  tiltZ: number;
  tiltX: number;
  isPullback?: boolean;
}

// Segmen: 01:02.0 - 01:45.0 (43 detik)
// Lirik dilebur murni menjadi sintaks kode & method chaining (tanpa kalimat string mentah)
export const CODE_LINES: CodeLine[] = [
  {
    lineNumber: 1,
    indent: 0,
    appearAtSec: 0.0,
    tokens: [
      { text: "function ", type: "keyword", typeStartSec: 0.0, typeEndSec: 0.45 },
      { text: "soLong", type: "function", typeStartSec: 0.5, typeEndSec: 1.5 },
      { text: "(", type: "punctuation", typeStartSec: 1.5, typeEndSec: 1.6 },
      { text: "stillRecall", type: "parameter", typeStartSec: 1.65, typeEndSec: 2.85 },
      { text: ") {", type: "punctuation", typeStartSec: 2.85, typeEndSec: 3.1 },
    ],
  },
  {
    lineNumber: 2,
    indent: 1,
    appearAtSec: 3.3,
    tokens: [
      { text: "i", type: "variable", typeStartSec: 3.35, typeEndSec: 3.7 },
      { text: ".", type: "punctuation", typeStartSec: 3.7, typeEndSec: 3.8 },
      { text: "heardYouCrying", type: "function", typeStartSec: 3.85, typeEndSec: 5.5 },
      { text: "(", type: "punctuation", typeStartSec: 5.5, typeEndSec: 5.6 },
      { text: "through_the_wall", type: "parameter", typeStartSec: 5.65, typeEndSec: 7.2 },
      { text: ");", type: "punctuation", typeStartSec: 7.2, typeEndSec: 7.4 },
    ],
  },
  {
    lineNumber: 3,
    indent: 1,
    appearAtSec: 7.7,
    tokens: [
      { text: "neverAsked", type: "function", typeStartSec: 7.75, typeEndSec: 9.2 },
      { text: "(", type: "punctuation", typeStartSec: 9.2, typeEndSec: 9.3 },
      { text: "what_went_wrong", type: "parameter", typeStartSec: 9.35, typeEndSec: 11.1 },
      { text: ");", type: "punctuation", typeStartSec: 11.1, typeEndSec: 11.3 },
    ],
  },
  {
    lineNumber: 4,
    indent: 0,
    appearAtSec: 12.6,
    tokens: [
      { text: "  ", type: "punctuation", typeStartSec: 12.6, typeEndSec: 12.6 },
    ],
  },
  {
    lineNumber: 5,
    indent: 1,
    appearAtSec: 12.8,
    tokens: [
      { text: "you", type: "variable", typeStartSec: 12.85, typeEndSec: 13.3 },
      { text: ".", type: "punctuation", typeStartSec: 13.3, typeEndSec: 13.4 },
      { text: "changedYourHair", type: "function", typeStartSec: 13.45, typeEndSec: 15.2 },
      { text: "(", type: "punctuation", typeStartSec: 15.2, typeEndSec: 15.3 },
      { text: "true", type: "boolean", typeStartSec: 15.35, typeEndSec: 15.8 },
      { text: ")", type: "punctuation", typeStartSec: 15.8, typeEndSec: 15.9 },
    ],
  },
  {
    lineNumber: 6,
    indent: 2,
    appearAtSec: 16.0,
    tokens: [
      { text: ".", type: "punctuation", typeStartSec: 16.0, typeEndSec: 16.1 },
      { text: "weAll", type: "variable", typeStartSec: 16.15, typeEndSec: 17.0 },
      { text: ".", type: "punctuation", typeStartSec: 17.0, typeEndSec: 17.1 },
      { text: "movedOn", type: "function", typeStartSec: 17.15, typeEndSec: 18.7 },
      { text: "();", type: "punctuation", typeStartSec: 18.7, typeEndSec: 18.9 },
    ],
  },
  {
    lineNumber: 7,
    indent: 1,
    appearAtSec: 20.2,
    tokens: [
      { text: "howIMissYou", type: "variable", typeStartSec: 20.25, typeEndSec: 22.4 },
      { text: ".", type: "punctuation", typeStartSec: 22.4, typeEndSec: 22.5 },
      { text: "hannahMontana", type: "function", typeStartSec: 22.6, typeEndSec: 27.6 },
      { text: "();", type: "punctuation", typeStartSec: 27.6, typeEndSec: 27.9 },
    ],
  },
  {
    lineNumber: 8,
    indent: 1,
    appearAtSec: 29.8,
    tokens: [
      { text: "downIn", type: "variable", typeStartSec: 29.85, typeEndSec: 31.2 },
      { text: ".", type: "punctuation", typeStartSec: 31.2, typeEndSec: 31.3 },
      { text: "theValley", type: "function", typeStartSec: 31.35, typeEndSec: 33.4 },
      { text: "(", type: "punctuation", typeStartSec: 33.4, typeEndSec: 33.5 },
      { text: "hannah_montana", type: "parameter", typeStartSec: 33.6, typeEndSec: 38.8 },
      { text: ");", type: "punctuation", typeStartSec: 38.8, typeEndSec: 39.1 },
    ],
  },
  {
    lineNumber: 9,
    indent: 1,
    appearAtSec: 39.5,
    tokens: [
      { text: "return ", type: "keyword", typeStartSec: 39.55, typeEndSec: 40.3 },
      { text: "missYou", type: "variable", typeStartSec: 40.35, typeEndSec: 41.2 },
      { text: ".", type: "punctuation", typeStartSec: 41.2, typeEndSec: 41.3 },
      { text: "forever", type: "boolean", typeStartSec: 41.35, typeEndSec: 42.1 },
      { text: ";", type: "punctuation", typeStartSec: 42.1, typeEndSec: 42.3 },
    ],
  },
  {
    lineNumber: 10,
    indent: 0,
    appearAtSec: 42.3,
    tokens: [
      { text: "}", type: "punctuation", typeStartSec: 42.3, typeEndSec: 42.6 },
    ],
  },
];

// Koreografi kamera: Macro close-up mengikuti kursor -> Pull-back saat jeda musik!
export const CAMERA_KEYFRAMES: CameraKeyframe[] = [
  { sec: 0.0, zoom: 2.15, panX: 290, panY: 260, tiltZ: -7.5, tiltX: 14 },
  { sec: 3.1, zoom: 2.05, panX: -190, panY: 260, tiltZ: -7.0, tiltX: 14 },
  // Baris 2: i.heardYouCrying(through_the_wall);
  { sec: 3.3, zoom: 2.18, panX: 280, panY: 185, tiltZ: -6.5, tiltX: 13 },
  { sec: 7.4, zoom: 2.08, panX: -240, panY: 185, tiltZ: -6.0, tiltX: 13 },
  // Baris 3: neverAsked(what_went_wrong);
  { sec: 7.7, zoom: 2.18, panX: 260, panY: 110, tiltZ: -6.5, tiltX: 13 },
  { sec: 11.3, zoom: 2.08, panX: -210, panY: 110, tiltZ: -6.0, tiltX: 13 },
  // JEDA MUSIK -> Kamera Pull-Back memperlihatkan blok kode bait pertama!
  { sec: 11.6, zoom: 1.28, panX: 20, panY: 140, tiltZ: -4.0, tiltX: 8, isPullback: true },
  { sec: 12.6, zoom: 1.28, panX: 20, panY: 140, tiltZ: -4.0, tiltX: 8, isPullback: true },
  // Baris 5-6: you.changedYourHair(true).weAll.movedOn();
  { sec: 12.8, zoom: 2.16, panX: 260, panY: -35, tiltZ: -6.5, tiltX: 13 },
  { sec: 15.9, zoom: 2.06, panX: -180, panY: -35, tiltZ: -6.0, tiltX: 13 },
  { sec: 16.0, zoom: 2.16, panX: 230, panY: -105, tiltZ: -6.5, tiltX: 13 },
  { sec: 18.9, zoom: 2.06, panX: -160, panY: -105, tiltZ: -6.0, tiltX: 13 },
  // JEDA SEBELUM CHORUS -> Pull-Back dramatis!
  { sec: 19.1, zoom: 1.24, panX: 15, panY: 30, tiltZ: -3.5, tiltX: 7, isPullback: true },
  { sec: 20.1, zoom: 1.24, panX: 15, panY: 30, tiltZ: -3.5, tiltX: 7, isPullback: true },
  // Baris 7 (CHORUS): howIMissYou.hannahMontana();
  { sec: 20.2, zoom: 2.22, panX: 280, panY: -180, tiltZ: -6.0, tiltX: 12 },
  { sec: 27.9, zoom: 1.95, panX: -230, panY: -180, tiltZ: -5.0, tiltX: 11 },
  // JEDA SETELAH HANNAH MONTANA -> Pull-Back memperlihatkan chorus!
  { sec: 28.2, zoom: 1.22, panX: 10, panY: -40, tiltZ: -3.0, tiltX: 6, isPullback: true },
  { sec: 29.6, zoom: 1.22, panX: 10, panY: -40, tiltZ: -3.0, tiltX: 6, isPullback: true },
  // Baris 8: downIn.theValley(hannah_montana);
  { sec: 29.8, zoom: 2.15, panX: 280, panY: -255, tiltZ: -5.5, tiltX: 11 },
  { sec: 39.1, zoom: 1.92, panX: -240, panY: -255, tiltZ: -4.5, tiltX: 10 },
  // Baris 9-10 & Outro Full Pull-Back
  { sec: 39.5, zoom: 1.98, panX: 180, panY: -325, tiltZ: -4.0, tiltX: 8 },
  { sec: 41.6, zoom: 1.22, panX: 0, panY: -80, tiltZ: -2.0, tiltX: 4, isPullback: true },
  { sec: 43.0, zoom: 1.18, panX: 0, panY: -80, tiltZ: -1.5, tiltX: 3, isPullback: true },
];
