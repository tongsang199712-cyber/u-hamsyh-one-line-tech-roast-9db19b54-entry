// One-Line Tech Roast — make.fun u-hamsyh-one-line-tech-roast-9db19b54
//
// The joke, rebuilt from its parts so the structure is visible:
//   setup  — "My smart speaker finally understands me"
//     The setup promises the breakthrough every smart-speaker owner
//     has waited for: after years of misheard commands, the device
//     finally gets me.
//   snap   — "it now ignores me in three languages instead of one"
//     Understanding changed nothing about what it does. The "upgrade"
//     is just a wider vocabulary for the same neglect — it still
//     ignores me, only now in three languages.
// The roast lands on the gadget, never on a person. Specific,
// recognisable tech (a smart speaker, not a recycled printer /
// robot / cloud joke), one genuine twist, and a clean final beat
// ("instead of one.") that reads well out loud.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The line is assembled from its two beats, joined by an em dash,
// so the setup/snap split is explicit in the code rather than
// buried inside one opaque string literal.
const SETUP = "My smart speaker finally understands me";
const SNAP = "it now ignores me in three languages instead of one.";
const LINE = `${SETUP} — ${SNAP}`;

const OUTPUT_PATH = "/output/entry.txt";
const MIN_CHARS = 1;
const MAX_CHARS = 160;

function fail(message: string): never {
  throw new Error(`entry check failed: ${message}`);
}

function validate(line: string): void {
  // Character gate from the bounty rules: 1–160 characters.
  // Count code points, not UTF-16 units, so the em dash counts once.
  const chars = [...line].length;
  if (chars < MIN_CHARS || chars > MAX_CHARS) {
    fail(`line is ${chars} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`);
  }
  // One line only: no newline, carriage return or trailing space.
  if (/[\r\n]/.test(line)) fail("line must contain no line breaks");
  if (line !== line.trim()) fail("line must not start or end with whitespace");
  if (!line.endsWith(".")) fail("line must end with a clean final beat");
  // UTF-8 round-trip: the file must hold exactly these bytes.
  if (Buffer.from(line, "utf8").toString("utf8") !== line) {
    fail("line is not clean UTF-8");
  }
}

function main(): void {
  validate(LINE);

  mkdirSync("/output", { recursive: true });

  // Write with no trailing newline, then read back and verify
  // byte-for-byte that the file holds exactly the validated line.
  writeFileSync(OUTPUT_PATH, LINE, "utf8");
  const readBack = readFileSync(OUTPUT_PATH, "utf8");
  if (readBack !== LINE) fail("file content does not match the line");
  if (readBack.endsWith("\n")) fail("file must not end with a newline");

  console.log(`Verified: ${[...readBack].length} characters, ${Buffer.byteLength(readBack, "utf8")} UTF-8 bytes`);
  console.log(readBack);
}

main();
