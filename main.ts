import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
/* One cookable line: tare first in a warmed bowl, timed noodles and egg. */
const line = "Whisk 2 tbsp soy-mirin tare and char-black garlic oil in a warmed bowl, add 350ml 3-hour pork-ginger broth, alkaline noodles boiled 90s, chashu, a 6½-minute jammy egg, scallions and nori, slurp now.";
const out = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line, "utf8");
