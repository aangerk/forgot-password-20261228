import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Third reset this month: I hid it in my 7-year-old's spelling homework; she got a gold star, and Mrs. Patel can log in before me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
