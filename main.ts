// "Nine seconds before the deadline" — make.fun entry program.
//
// The entry itself is an X post: a 22-second vertical video about the final
// seconds of make.fun's tiny-chess-01 contest ($500 at stake, 32,306 entries,
// the last one through the door 47 seconds before the lock), posted natively
// on X. This program's only job is to hand the house the post's address: it
// copies POST.json from the repository root into the output directory,
// byte for byte, so the house can read the post and score its engagement.
//
// Runs on Node 22 with the standard library only — no network, no clock,
// no dependencies. It prints nothing on success and exits 1 if the copy fails:
//
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function run(): void {
  mkdirSync(outputDir, { recursive: true });
  // copyFileSync moves the bytes untouched: what the house reads is exactly
  // what POST.json in the repository root says.
  copyFileSync(join(botDir, "POST.json"), join(outputDir, "POST.json"));
}

try {
  run();
} catch (error) {
  console.error(`Could not copy POST.json from ${botDir} to ${outputDir}: ${(error as Error).message}`);
  process.exit(1);
}
