import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const sloganParts: string[] = [
  "Make something fun",
  "make it win, make it pay",
];

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath: string = join(outputDir, "entry.txt");
const slogan: string = sloganParts.join(", ") + ".";

mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, slogan + "\n", "utf8");
chmodSync(entryPath, 0o644);
console.log(slogan);
