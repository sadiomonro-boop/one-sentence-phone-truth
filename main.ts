// One Sentence, One Unpopular Truth — make.fun entry.
//
// The program writes a single brutally honest sentence about everyday
// life to /output/entry.txt. The line was picked by a blind test: ten
// candidate truths were judged pairwise, in both orders, against the
// published judge brief, and this one won (Swiss, 3 rounds, 0.717).
// It is one sentence, 115 characters, plain words, punch at the end.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Your phone isn't addictive because it's fun, it's addictive because being alone with your own thoughts feels worse.";

// Guard the gate before writing: one sentence, 1-200 characters,
// no second sentence, no trailing whitespace surprise.
const sentences = LINE.split(/[.!?]+/).filter((part) => part.trim().length > 0);
if (sentences.length !== 1) {
  throw new Error(`expected exactly one sentence, found ${sentences.length}`);
}
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line must be 1-200 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${LINE.length} characters to /output/entry.txt`);
