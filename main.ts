// Seven-Day Desk-Break Plan — make.fun entry.
// Writes one short text to /output/entry.txt: a day-by-day plan for
// office workers, one routine per day, five minutes or less, no equipment.
// The text is built from a small table of days so every routine stays
// specific: exact moves, holds or repeats, and a time of day to do it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 1000; // gate: /output/entry.txt must be 1-1000 characters

type Day = {
  label: string;
  time: string;
  name: string;
  moves: string;
  benefit: string;
};

const DAYS: Day[] = [
  {
    label: "Mon",
    time: "10:00",
    name: "Neck Reset",
    moves: "shoulder rolls back 10x, ear to shoulder 15s each side, chin tucks 8x",
    benefit: "Frees a stiff morning neck.",
  },
  {
    label: "Tue",
    time: "11:00",
    name: "Eye Rest",
    moves: "gaze 20 ft away 20s, slow blinks 10x, trace slow eye figure-8s 4x",
    benefit: "Rests screen-tired eyes.",
  },
  {
    label: "Wed",
    time: "14:00",
    name: "Spine Wake-Up",
    moves: "seated twist 15s each side, arms overhead 15s, seated cat-cow, arch then round back, 6x",
    benefit: "Unsticks the mid-back after lunch.",
  },
  {
    label: "Thu",
    time: "15:00",
    name: "Posture Check",
    moves: "sit tall, squeeze shoulder blades 5s x8, stand, arms wide 15s",
    benefit: "Undoes the afternoon slouch.",
  },
  {
    label: "Fri",
    time: "10:30",
    name: "Hands & Wrists",
    moves: "wrist circles 10x each way, finger spreads 10x, prayer stretch 15s",
    benefit: "Protects hands after a week of typing.",
  },
  {
    label: "Sat",
    time: "09:00",
    name: "Breathing Reset",
    moves: "breathe in 4, hold 4, out 6, x5; slow shoulder rolls 3x",
    benefit: "Calms mind and body for the weekend.",
  },
  {
    label: "Sun",
    time: "18:00",
    name: "Full Unwind",
    moves: "side stretch 15s each side, neck circles 4x each way, 5 deep breaths",
    benefit: "Loosens everything before Monday.",
  },
];

const HEADER =
  "7-Day Desk-Break Plan: 5 min a day, no equipment. Move gently; stop if anything hurts.";

function renderDay(day: Day): string {
  return `${day.label} ${day.time} ${day.name} — ${day.moves}. ${day.benefit}`;
}

function buildPlan(): string {
  const lines = [HEADER, "", ...DAYS.map(renderDay)];
  return lines.join("\n");
}

function main(): void {
  const text = buildPlan();
  if (text.length === 0 || text.length > MAX_CHARS || text.trim().length === 0) {
    throw new Error(`entry must be 1-1000 characters, got ${text.length}`);
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
  console.log(`wrote ${text.length} characters to ${join(outDir, "entry.txt")}`);
}

main();
