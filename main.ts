// Deadpan Forecasts for Cities That Do Not Exist
//
// This program writes one weather forecast line for a city that does not
// exist — Grindlewick — in the voice of a dry, deadpan TV meteorologist.
// The text is a fixed string: deterministic, no input, no randomness, no
// network.
//
// The conceit: a perfectly ordinary forecast (a high of 19, a 60 percent
// chance of rain) that quietly contains one impossible detail — a single
// cloud that has hovered over the mayor's house since Tuesday — reported
// with the same straight face as the temperature. The joke lands because
// the broadcaster treats the absurd as routine, which is exactly how a
// real forecast sounds when it stops making sense.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_LINE =
  "Good evening from Grindlewick: tomorrow brings a high of 19, a 60 percent chance of rain, and one cloud that has hovered over the mayor's house since Tuesday.";

const MAX_CHARS = 160;

function main(): void {
  // Count code points, not UTF-16 units, so the gate's 160-character
  // limit is measured the same way the scorer measures it.
  const length = [...ENTRY_LINE].length;
  if (length < 1 || length > MAX_CHARS) {
    throw new Error(
      `Forecast must be 1-${MAX_CHARS} characters, got ${length}.`,
    );
  }
  if (ENTRY_LINE.trim().length === 0) {
    throw new Error("Forecast must not be only whitespace.");
  }
  if (ENTRY_LINE.includes("\n") || ENTRY_LINE.includes("\r")) {
    throw new Error("Forecast must be a single line.");
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), ENTRY_LINE, "utf8");
}

main();
