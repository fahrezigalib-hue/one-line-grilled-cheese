import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Line Recipe for the Perfect Grilled Cheese Sandwich
const line = "Butter sourdough outside, layer sharp cheddar and mozzarella inside, cook covered on low 3 minutes per side, press gently for a shattering crust.";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
