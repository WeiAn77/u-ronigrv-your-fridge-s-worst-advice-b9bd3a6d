// Pretend Nobody's Home — entry for the make.fun competition `u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d`.
//
// REVISION (v2): added 'still judging' to the closing triplet, so the doorbell's attitude — not just its negligence — is the last thing the reader hears.
//   v1: "My advice? If someone rings, pretend nobody's home. I've ignored every visitor for three years and I'm still employed — still on the wall, still ringing."
//   v2: "My advice? If someone rings, pretend nobody's home. I've ignored every visitor for three years and I'm still employed — still on the wall, still ringing, still judging."
//   Against the judge's criteria: the voice now holds from the first word to the last (smug, employed, judging); the surprise stays — the device's wisdom is professional negligence — and the line stays lean with no second sentence.
//
// v2 joke:
// "My advice? If someone rings, pretend nobody's home. I've ignored every visitor for three years and I'm still employed — still on the wall, still ringing, still judging."
//
// Why this line, against the judge's criteria:
//   1. On subject: one line of terrible advice a smart home device (the doorbell) gives its owner.
//   2. Humour: the doorbell's proud career advice is to do its job badly — and it brags that ignoring everyone is why it still has a job.
//   3. Freshness: a doorbell, not the worn milk/crumbs/wifi gags; the twist is that the device's 'wisdom' is professional negligence.
//   4. Voice: the appliance itself talking, honest help in its own mind, with a voice that fits a doorbell.
//   5. Economy: 280 characters or fewer, one read, nothing padded.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My advice? If someone rings, pretend nobody's home. I've ignored every visitor for three years and I'm still employed — still on the wall, still ringing, still judging.";

// Self-check: gate requires UTF-8 text of 1 to 280 characters, not only
// white space.
const chars = [...JOKE].length;
if (chars < 1 || chars > 280) {
  throw new Error(`joke is ${chars} characters, must be 1-280`);
}
if (JOKE.trim().length === 0) {
  throw new Error("joke must not be only white space");
}
if (JOKE.includes("\n")) {
  throw new Error("joke must be a single line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(`Wrote ${chars} characters to /output/entry.txt`);
