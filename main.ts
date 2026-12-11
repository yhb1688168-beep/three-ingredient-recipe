// Three-Ingredient Recipe That Tastes Expensive
// Writes the one-line entry to entry.txt in MAKEFUN_OUTPUT_DIR (or /output).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Brown 2 tbsp butter till nutty, soft-scramble 3 eggs on the lowest heat, pull while glossy, bury in Parmesan: tastes like a $28 hotel brunch, costs $2.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
