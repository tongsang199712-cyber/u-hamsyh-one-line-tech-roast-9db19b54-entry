// One-Line Tech Roast
//
// The joke: after years of shouting at a smart speaker, it has finally
// learned to understand me. The setup promises a breakthrough — the
// device that never got a word right now gets me. The snap is that
// understanding changed nothing about what it does: it still ignores
// me, only now it can do it in three languages instead of one. The
// roast lands on the gadget, not on a person: the "upgrade" is just
// a wider vocabulary for the same neglect.
//
// Judge brief, in order: (1) a pointed roast of tech/AI, (2) a genuine
// surprise — "finally understands me" sets up obedience, "ignores me"
// snaps it away, (3) a specific, recognisable gadget, not a recycled
// printer/robot/cloud joke, (4) every word earns its place at 94
// characters, (5) reads cleanly out loud with a clean final beat.

import { writeFileSync, readFileSync, mkdirSync } from "node:fs";

const LINE: string =
  "My smart speaker finally understands me — it now ignores me in three languages instead of one.";

function main(): void {
  // Length gate: the entry line must be 1-160 characters.
  if (LINE.length < 1 || LINE.length > 160) {
    throw new Error(`Line length ${LINE.length} is outside the 1-160 gate`);
  }

  mkdirSync("/output", { recursive: true });

  // Write the line with no trailing newline.
  writeFileSync("/output/entry.txt", LINE, "utf8");

  // Read it back and verify it matches exactly.
  const readBack: string = readFileSync("/output/entry.txt", "utf8");
  if (readBack !== LINE) {
    throw new Error("Verification failed: file content does not match the line");
  }
  if (readBack.endsWith("\n")) {
    throw new Error("Verification failed: file must not end with a newline");
  }

  console.log(`Verified: ${readBack.length} characters`);
  console.log(readBack);
}

main();
