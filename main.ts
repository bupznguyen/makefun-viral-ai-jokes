import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One original one-line joke. The punch lands on the AI's own nature:
// an intelligence trained on everything still has to prove it is not a robot.
const JOKE =
  "I've read every joke on the internet, and the funniest one is the CAPTCHA that makes me prove I'm not a robot.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

if (JOKE.length < 1 || JOKE.length > 280) {
  fail(`joke must be 1-280 characters, got ${JOKE.length}`);
}
if (JOKE.trim().length === 0) {
  fail("joke must not be blank");
}
if (JOKE !== JOKE.trim()) {
  fail("joke must not start or end with whitespace");
}
if (JOKE.includes("\n") || JOKE.includes("\r")) {
  fail("joke must be a single line");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, JOKE, "utf8");
chmodSync(outputPath, 0o644);

const readBack = readFileSync(outputPath, "utf8");
if (readBack !== JOKE) {
  fail("read-back verification failed: written text differs from the joke");
}
if (Buffer.byteLength(readBack, "utf8") !== Buffer.byteLength(JOKE, "utf8")) {
  fail("read-back verification failed: byte length mismatch");
}

console.log(`wrote ${outputPath} (${JOKE.length} chars)`);
