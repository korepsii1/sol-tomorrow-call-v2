import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The grader mounts this repo read-only at /bot and runs `node /bot/main.ts`
// from cwd `/`. Paths therefore come from this file's own location and from
// the environment — never from the working directory.
const HERE = dirname(fileURLToPath(import.meta.url));
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? HERE;
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const input = join(BOT_DIR, "entry.txt");
const bytes = readFileSync(input);
if (bytes.length === 0) {
  throw new Error("entry.txt is empty");
}
const text = bytes.toString("utf8");
if (text.length < 1 || text.length > 300) {
  throw new Error(`entry is ${text.length} chars, gate is 1-300`);
}
mkdirSync(OUT_DIR, { recursive: true });
const dest = join(OUT_DIR, "entry.txt");
writeFileSync(dest, bytes);
// Read back what we wrote: the graded copy must be byte-identical.
if (!readFileSync(dest).equals(bytes)) {
  throw new Error("output differs from entry.txt");
}
console.log(`Wrote ${bytes.length} bytes to ${dest}`);
