// SOL Tomorrow v1: emits the one-call SOL price prediction for 5 Dec 2026.
// Reads entry.txt beside this file, normalises line endings, checks the
// 1-300 character gate, and writes the exact text (plus trailing newline)
// to the grader's output directory.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function loadCall(): string {
  const raw = readFileSync(join(here, "entry.txt"), "utf8");
  const text = raw.replace(/\r\n?/g, "\n").trim();
  if (text.length < 1 || text.length > 300) {
    throw new Error(`entry must be 1-300 characters, got ${text.length}`);
  }
  return text;
}

function publish(call: string): string {
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, `${call}\n`, "utf8");
  return target;
}

function confirm(target: string, call: string): void {
  const emitted = readFileSync(target, "utf8");
  if (emitted !== `${call}\n`) {
    throw new Error(`emitted text differs from entry.txt (${target})`);
  }
}

const call = loadCall();
const target = publish(call);
confirm(target, call);
console.log(`wrote ${target} (${call.length} chars)`);
