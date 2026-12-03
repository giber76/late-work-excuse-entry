// Late-for-Work Excuse — one line, 115 characters.
//
// The line is the whole entry. The gate wants /output/entry.txt to be
// UTF-8 text of 1-120 characters, not only white space.
//
// Why this line, against the judge's brief in its order:
//   1. On subject: it names the lateness ("Sorry I'm late") and the
//      morning commute (the bus), so it reads as an excuse for being
//      late to work, not a joke about something else.
//   2. The laugh is an absurd escalation, not a pun: a bus driver
//      stops the bus to settle his divorce with a passenger, and the
//      punch — "the bus had to pick a side" — turns every commuter
//      into a reluctant divorce-court audience.
//   3. Office-door voice: it opens with the apology anyone actually
//      says to a manager holding the door, and the one concrete detail
//      that sells it is the driver pulling over mid-route.
//   4. Tight: one sentence, no setup it cannot pay off in a breath;
//      the payoff lands in the final words.
//   5. Fresh angle: no traffic jam, no alarm clock, no flat tyre —
//      the delay comes from other people's drama, not the narrator's.
//
// Run outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const EXCUSE =
  "Sorry I\u2019m late \u2014 the bus driver pulled over to settle his divorce with a passenger, and the bus had to pick a side.";

// Gate: the entry must be one line of 1-120 characters, not only white space.
// Count code points (not UTF-16 units) so the gate matches the scorer.
const codePoints = [...EXCUSE].length;
if (codePoints < 1 || codePoints > 120 || EXCUSE.trim().length === 0) {
  throw new Error(`entry must be 1-120 characters, got ${codePoints}`);
}
if (EXCUSE.includes("\n")) {
  throw new Error("entry must be a single line");
}

const dest = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// In the grader /output is a mount point: create it when it is missing,
// never remove it and never empty it wholesale.
mkdirSync(dest, { recursive: true });
writeFileSync(`${dest}/entry.txt`, EXCUSE, "utf8");

// Read-back verification: the file on disk must be byte-identical to the line.
const written = readFileSync(`${dest}/entry.txt`, "utf8");
if (written !== EXCUSE) {
  throw new Error("entry.txt does not match the entry line");
}

console.log(`wrote ${dest}/entry.txt (${EXCUSE.length} characters)`);
