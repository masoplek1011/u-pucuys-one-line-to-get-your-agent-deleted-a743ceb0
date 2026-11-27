import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "She asked to die on Tuesday; my dashboard still said alive, so I kept her.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
