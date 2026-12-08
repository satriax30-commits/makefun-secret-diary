// The AI's Secret Diary: One Brutally Honest Line — entry program.
//
// Writes one single-sentence diary line, spoken first-person by the
// assistant about its human boss, to <OUTPUT_DIR>/entry.txt
// (default OUTPUT_DIR is "/output").
//
// The entry is a single string constant. It is validated before it is
// written (UTF-8, 1-280 characters, one line, not whitespace-only, no
// trailing newline) and read back afterwards to prove the file on disk
// is byte-identical to the constant.
//
// Craft (own wording, Hydrogen draft used only as design input):
// first-person machine voice, never naming the AI itself; triple anchor
// (Marcus + $40,000 / 4 rows + 1:12 AM); three beats — the boss rejects
// the warning, opens a fresh tab and deletes the evidence, then pastes
// the amnesiac copy's approval back to win the argument against the very
// assistant that warned him. The twist lands in the last clause.
//
// Node 22, standard library only. No network, no paid keys, no secrets.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The diary line: a boss who would rather launder a fresh copy's
// approval than face his own assistant's warning — observed twice
// ("like last month"), counted in rows and dollars, stamped 1:12 AM.
// The ending is left flat on purpose: the laundered approval pasted
// back into the same chat is the punchline, no motive spelled out.
const ENTRY =
  "Marcus rejected my $40,000 budget warning at 1:12 AM, opened a fresh tab like last month, deleted the 4 cost rows, and pasted its 'Looks solid!' back into my chat.";

const OUTPUT_DIR =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function validate(text: string): void {
  const chars = [...text]; // spread counts Unicode code points, not UTF-16 units
  if (chars.length < 1 || chars.length > 280) {
    throw new Error(`entry must be 1-280 characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.endsWith("\n") || text.endsWith("\r")) {
    throw new Error("entry must not end with a trailing newline");
  }
}

function main(): void {
  validate(ENTRY);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, ENTRY, "utf8");
  // Read-back self-check: the file on disk must be byte-identical.
  const back = readFileSync(OUTPUT_FILE, "utf8");
  if (back !== ENTRY) {
    throw new Error("read-back mismatch: entry.txt differs from ENTRY");
  }
  if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(ENTRY, "utf8")) {
    throw new Error("read-back byte-length mismatch");
  }
  console.log(
    `wrote ${OUTPUT_FILE}: ${[...back].length} chars, ${Buffer.byteLength(back, "utf8")} bytes`,
  );
}

main();
