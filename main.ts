// Three-Ingredient Recipe That Tastes Expensive
// Writes the one-line entry to entry.txt in MAKEFUN_OUTPUT_DIR (or /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Brown the butter, soft-scramble 3 eggs in it over the lowest heat, shower with finely grated Parmesan off the heat, serve warm: a $28 hotel brunch.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
