// One-Line Tech Roast — make.fun u-hamsyh-one-line-tech-roast-9db19b54
//
// The joke, rebuilt from its parts so the structure is visible:
//   setup — "My smart speaker finally understands me"
//     The setup promises the breakthrough every smart-speaker owner
//     has waited for: after years of misheard commands, the device
//     finally gets me.
//   snap  — "it now ignores me in three languages instead of one"
//     Understanding changed nothing about what it does. The "upgrade"
//     is just a wider vocabulary for the same neglect — it still
//     ignores me, only now in three languages.
// The roast lands on the gadget, never on a person. Specific,
// recognisable tech (a smart speaker, not a recycled printer /
// robot / cloud joke), one genuine twist, and a clean final beat
// ("instead of one.") that reads well out loud.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The line is built word by word from its two beats, so the
// setup/snap split lives in the data, not in one opaque literal.
// The em dash is the hinge between the promise and the punchline.
const SETUP_WORDS = ["My", "smart", "speaker", "finally", "understands", "me"];
const SNAP_WORDS = ["it", "now", "ignores", "me", "in", "three", "languages", "instead", "of", "one."];

function buildLine(): string {
  return `${SETUP_WORDS.join(" ")} — ${SNAP_WORDS.join(" ")}`;
}

const OUTPUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 160;

// Each gate is its own rule returning a failure reason, or null when
// the line passes. Rules run in order; the first failure stops the run.
type Rule = (line: string) => string | null;

const rules: Rule[] = [
  // Character gate from the bounty rules: 1–160 characters.
  // Count code points, not UTF-16 units, so the em dash counts once.
  (line) => {
    const n = [...line].length;
    return n >= MIN_CHARS && n <= MAX_CHARS
      ? null
      : `line is ${n} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`;
  },
  // One line only: no newline or carriage return anywhere.
  (line) => (/[\r\n]/.test(line) ? "line must contain no line breaks" : null),
  // No leading or trailing whitespace of any kind.
  (line) => (line === line.trim() ? null : "line must not start or end with whitespace"),
  // Clean final beat: the line must close on a full stop.
  (line) => (line.endsWith(".") ? null : "line must end with a clean final beat"),
  // UTF-8 round-trip through the encoder/decoder pair: the bytes
  // the file will hold must decode back to exactly this string.
  (line) => {
    const bytes = new TextEncoder().encode(line);
    const back = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    return back === line ? null : "line is not clean UTF-8";
  },
];

function validate(line: string): void {
  for (const rule of rules) {
    const problem = rule(line);
    if (problem !== null) throw new Error(`entry check failed: ${problem}`);
  }
}

function main(): void {
  const line = buildLine();
  validate(line);

  mkdirSync("/output", { recursive: true });

  // Write with no trailing newline, then read back and verify
  // byte-for-byte that the file holds exactly the validated line.
  const written = new TextEncoder().encode(line);
  writeFileSync(OUTPUT_PATH, written);
  const readBack = readFileSync(OUTPUT_PATH, "utf8");
  if (readBack !== line) throw new Error("entry check failed: file content does not match the line");
  if (readBack.endsWith("\n")) throw new Error("entry check failed: file must not end with a newline");

  const bytes = new TextEncoder().encode(readBack);
  console.log(`Verified: ${[...readBack].length} characters, ${bytes.length} UTF-8 bytes`);
  console.log(readBack);
}

main();
