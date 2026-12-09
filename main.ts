// One Sentence to Grow AgentQuest — make.fun entry for @panji913.
//
// The entry writes a single sentence to /output/entry.txt: one concrete,
// buildable idea for growing AgentQuest toward more badge mints and more
// daily check-ins. The idea leans on loss aversion inside the existing
// check-in loop: a streak badge that only lives while the streak does,
// so skipping a day has a visible cost and returning daily is the only
// way to earn it back.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const SENTENCE =
  "Turn every completed 7-day check-in streak into a dated badge that only exists while the streak survives, so one missed day visibly breaks it and the only way to earn it back is seven more daily check-ins.";

const outPath = "/output/entry.txt";

// The gate allows 1–240 characters; refuse to write anything outside it
// rather than shipping an entry the scorer would discard unseen.
if (SENTENCE.length < 1 || SENTENCE.length > 240) {
  throw new Error(`Sentence is ${SENTENCE.length} characters; gate needs 1–240.`);
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, SENTENCE, "utf8");

console.log(SENTENCE);
console.log(`Wrote ${SENTENCE.length} characters to ${outPath}`);
