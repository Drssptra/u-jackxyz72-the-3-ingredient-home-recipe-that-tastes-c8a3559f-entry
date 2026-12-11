import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Roast 2 halved sweet potatoes cut-side down at 220°C 45 min till edges char, flesh jammy; whip 2 tbsp white miso into 50g nut-brown butter, spoon over glossy.";

if (!line.trim() || line.length > 160 || /[\r\n]/.test(line)) {
  throw new Error(`entry must be one line of at most 160 characters, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(line);
