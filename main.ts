import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* Torched-chashu tonkotsu: tare and black-garlic oil season the bowl, the torch is the trick. */
const line =
  "Simmer pork bones 4h into tonkotsu, ladle over shoyu-mirin tare and black-garlic oil, add noodles boiled 90 seconds, chashu, scallions and a six-minute egg, torching chashu so its fat beads broth.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
