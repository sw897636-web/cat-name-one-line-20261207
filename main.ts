import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const line =
  "We call him Biscuit because the first night home he slept curled up in the biscuit tin, and nine years later he still tries to climb in whenever the lid comes off.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
chmodSync(`${outDir}/entry.txt`, 0o644);
