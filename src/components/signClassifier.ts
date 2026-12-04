import type { NormalizedLandmark } from "@mediapipe/tasks-vision";

export type SignLanguage = "ISL" | "ASL";

// MediaPipe hand landmark indices
const WRIST = 0;
const THUMB_IP = 3;
const THUMB_TIP = 4;
const INDEX_PIP = 6;
const INDEX_TIP = 8;
const MIDDLE_PIP = 10;
const MIDDLE_TIP = 12;
const RING_PIP = 14;
const RING_TIP = 16;
const PINKY_MCP = 17;
const PINKY_PIP = 18;
const PINKY_TIP = 20;

function distance(a: NormalizedLandmark, b: NormalizedLandmark): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

// A finger is "extended" if its tip is farther from the wrist than its
// middle knuckle (pip) is. Works at any hand angle.
function isExtended(
  landmarks: NormalizedLandmark[],
  tipIndex: number,
  pipIndex: number
): boolean {
  const wrist = landmarks[WRIST];
  return (
    distance(landmarks[tipIndex], wrist) >
    distance(landmarks[pipIndex], wrist) * 1.05
  );
}

// Thumb is "extended" if its tip is farther from the base of the pinky
// than the thumb's middle joint is. When the thumb is tucked across the
// palm, the tip moves toward the pinky side, so this check fails.
function isThumbExtended(landmarks: NormalizedLandmark[]): boolean {
  const tip = landmarks[THUMB_TIP];
  const ip = landmarks[THUMB_IP];
  const pinkyMcp = landmarks[PINKY_MCP];
  return distance(tip, pinkyMcp) > distance(ip, pinkyMcp) * 1.05;
}

interface FingerState {
  thumb: boolean;
  index: boolean;
  middle: boolean;
  ring: boolean;
  pinky: boolean;
}

function getFingerState(landmarks: NormalizedLandmark[]): FingerState {
  return {
    thumb: isThumbExtended(landmarks),
    index: isExtended(landmarks, INDEX_TIP, INDEX_PIP),
    middle: isExtended(landmarks, MIDDLE_TIP, MIDDLE_PIP),
    ring: isExtended(landmarks, RING_TIP, RING_PIP),
    pinky: isExtended(landmarks, PINKY_TIP, PINKY_PIP),
  };
}

// Turns the finger state into a 5-character key.
// Order: thumb, index, middle, ring, pinky. 1 = extended, 0 = curled.
// Example: thumbs up = "10000", open hand = "11111".
function stateToKey(s: FingerState): string {
  return [s.thumb, s.index, s.middle, s.ring, s.pinky]
    .map((v) => (v ? "1" : "0"))
    .join("");
}

export interface SignEntry {
  word: string;
  hint: string;
}

// One dictionary per sign language. To add a sign, add one line here.
// Each pattern (the text in quotes) can appear only ONCE per language.
// A word can have more than one pattern (for example when the thumb
// sometimes reads as out and sometimes as tucked in).
const SIGNS: Record<SignLanguage, Record<string, SignEntry>> = {
  ASL: {
    "11111": { word: "Hello", hint: "Open hand, all fingers out" },
    "10000": { word: "Yes", hint: "Thumbs up" },
    "01100": { word: "No", hint: "Index + middle finger up" },
    "11001": { word: "I Love You", hint: "Thumb, index, pinky out" },
    "10001": { word: "Call Me", hint: "Thumb + pinky out" },
    "11000": { word: "L", hint: "Thumb + index out (L shape)" },
  },
  ISL: {
    "10000": { word: "Good", hint: "Thumbs up" },
    "00000": { word: "Yes", hint: "Closed fist" },
    "01000": { word: "One", hint: "Index finger only" },
    "01100": { word: "Two", hint: "Index + middle finger" },
    "11100": { word: "Two", hint: "Index + middle finger" },
    "01110": { word: "Three", hint: "Index + middle + ring finger" },
    "01111": { word: "Four", hint: "Four fingers, thumb tucked in" },
    "11111": { word: "Five", hint: "Open hand, all fingers out" },
    "11110": { word: "Stop", hint: "Four fingers up, pinky down" },
    "11000": { word: "Help", hint: "Thumb + index finger out" },
    "00001": { word: "Sorry", hint: "Pinky finger only" },
  },
};

// List of signs shown under the camera (each word appears once).
export function getSignGuide(language: SignLanguage): SignEntry[] {
  const countUp = (key: string) => key.split("1").length - 1;
  const seen = new Set<string>();

  return Object.entries(SIGNS[language])
    .sort(([a], [b]) => countUp(a) - countUp(b) || a.localeCompare(b))
    .map(([, entry]) => entry)
    .filter((entry) => {
      if (seen.has(entry.word)) return false;
      seen.add(entry.word);
      return true;
    });
}

export function classifySign(
  landmarks: NormalizedLandmark[],
  language: SignLanguage
): string | null {
  if (!landmarks || landmarks.length === 0) return null;
  const key = stateToKey(getFingerState(landmarks));
  return SIGNS[language][key]?.word ?? null;
}

// Debug helper (optional): shows what the classifier sees
export function describeFingers(landmarks: NormalizedLandmark[]): string {
  if (!landmarks || landmarks.length === 0) return "No hand";
  const s = getFingerState(landmarks);
  const f = (v: boolean) => (v ? "UP" : "down");
  return `Thumb:${f(s.thumb)}  Index:${f(s.index)}  Middle:${f(s.middle)}  Ring:${f(s.ring)}  Pinky:${f(s.pinky)}`;
}

// Shows the live 5-digit pattern under the camera
export function getLiveKey(landmarks: NormalizedLandmark[]): string {
  if (!landmarks || landmarks.length === 0) return "no hand";
  return stateToKey(getFingerState(landmarks));
}