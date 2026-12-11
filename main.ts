// AgentQuest, one sentence: a gold frame for a seven-day streak.
// The entry is a single fixed sentence. The program writes it to
// /output/entry.txt and nothing else.
// The grader runs `node /bot/main.ts` from cwd `/` with a read-only
// /bot, a writable /output, no network, and a 60-second limit, so the
// output path comes from MAKEFUN_OUTPUT_DIR or the absolute /output.
// The sentence is a constant: no clock, no randomness, no network,
// so every run writes byte-identical output. No trailing newline —
// the gate counts characters, and the sentence must stay in 1-240.
// One idea only: the frame is the whole growth loop — earn it by
// checking in, lose it by missing a day, so the frame itself pulls
// holders back every day.

import { chmodSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SENTENCE =
  "Upgrade a holder's badge to a gold frame at a seven-day streak, and take the frame away the first day they miss, so keeping the frame is the reason to check in every day.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (!existsSync(outDir)) mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, "entry.txt");
writeFileSync(entryPath, SENTENCE, { encoding: "utf8", mode: 0o644 });
// writeFileSync's mode is masked by umask; chmod sets 0644 for sure.
chmodSync(entryPath, 0o644);
