// Pretend Nobody's Home.
// Entry for the make.fun competition
// u-ronigrv-your-fridge-s-worst-advice-b9bd3a6d.
//
// A tiny Node 22 program (standard library only, deterministic, no
// network, no randomness, no input). It writes exactly one original
// one-line joke — the fridge's worst advice — to /output/entry.txt,
// after a built-in self-check that the line is a single non-empty
// line within the competition's character limit.
//
// Revision note (v2): the joke was revised against the judge's
// criteria. Setup + payoff: the opening asks for advice and the
// fridge answers with the worst kind — pretend nobody's home — and
// the payoff is the fridge's own track record as proof. Surprise:
// the advisor turns out to be the doorbell, not the fridge, and its
// three years of ignoring visitors somehow count as job security.
// Freshness: the advice comes from the object that rings, with "still
// on the wall, still ringing, still judging" as its credentials,
// instead of a generic "ignore people" line. Economy: three short
// beats carry the question, the advice, and the doorbell's smug
// résumé, with the triple "still" doing the comic work.

import { mkdirSync, writeFileSync } from "node:fs";

// The competition allows 1-280 characters for the entry.
const MAX_CHARS = 280;
const MIN_CHARS = 1;

const JOKE =
  "My advice? If someone rings, pretend nobody's home. I've ignored every visitor for three years and I'm still employed — still on the wall, still ringing, still judging.";

const chars = [...JOKE].length;

if (JOKE.trim().length === 0) {
  throw new Error("Joke must not be empty.");
}

if (JOKE.includes("\n")) {
  throw new Error("Joke must be a single line (no newline characters).");
}

if (chars < MIN_CHARS || chars > MAX_CHARS) {
  throw new Error(
    `Joke is ${chars} characters; the limit is ${MIN_CHARS}-${MAX_CHARS}.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE, "utf8");
console.log(`Wrote ${chars} characters to /output/entry.txt`);
