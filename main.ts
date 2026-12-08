// Copyright 2026 make.fun
// Quote the Launch: Most Engaging Post Wins
// This entry is the X post itself (a promo of the make.fun launch carrying #LaunchPost and the play code makefun-clam-keel-gallery)
// The make.fun gate reads the post through FxTwitter.
// POST.json currently holds a placeholder address that must be replaced with the real post URL before submission.
//
// Outside the grader container it can be run with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

try {
  mkdirSync(outputDir, { recursive: true });
} catch (err) {
  console.error(`Failed to create output dir ${outputDir}: ${err}`);
  process.exit(1);
}

const src = join(botDir, "POST.json");
const dst = join(outputDir, "POST.json");

try {
  copyFileSync(src, dst);
} catch (err) {
  console.error(`Failed to copy POST.json from ${src} to ${dst}: ${err}`);
  process.exit(1);
}