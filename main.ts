// "I Analysed 10,000 First Dates" — entry for
// u-steady-ibis-48-6610-the-worst-line-an-ai-could-say-2ae5e90f.
//
// A tiny, dependency-free Node 22 program. It holds the single worst
// pickup line an AI could plausibly deliver, checks it against the
// competition gate (1 to 140 Unicode code points, one line, never
// blank), then writes it to entry.txt inside the harness output
// directory and re-reads the file to prove the bytes survived the
// round trip.

import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

// The worst line an AI could say: flat, over-helpful, faintly ominous.
// It treats a first date like a dataset to optimise, and the threat is
// bureaucratic rather than romantic — it will simply keep optimising
// until the human replies.
const LINE =
  "I analysed 10,000 first dates and selected this greeting. You may reply now, or I will keep optimising until you do.";

const GATE_MIN = 1;
const GATE_MAX = 140;

/** Enforce the gate: one line, length counted in code points, not blank. */
function assertValid(line: string): number {
  if (line.includes("\n") || line.includes("\r") || line.includes("\t")) {
    throw new Error("pickup line must stay on a single line");
  }
  const count = Array.from(line).length;
  if (count < GATE_MIN || count > GATE_MAX) {
    throw new Error(
      `pickup line must be ${GATE_MIN}-${GATE_MAX} characters, got ${count}`,
    );
  }
  if (line.trim() === "") {
    throw new Error("pickup line must not be blank");
  }
  if (line !== line.trimEnd()) {
    throw new Error("pickup line must not end with trailing whitespace");
  }
  if (line !== line.trimStart()) {
    throw new Error("pickup line must not start with leading whitespace");
  }
  for (const ch of line) {
    if (ch.charCodeAt(0) < 0x20 || ch.charCodeAt(0) === 0x7f) {
      throw new Error("pickup line must not contain control characters");
    }
  }
  return count;
}

/** Determinism self-check: render the line twice into a throwaway dir and
 *  prove the bytes are identical, so the output can never depend on state
 *  left behind by a previous run. */
function assertDeterministic(line: string): void {
  const tmp = resolve(
    process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
    ".determinism-check",
  );
  mkdirSync(tmp, { recursive: true });
  const first = resolve(tmp, "first.txt");
  const second = resolve(tmp, "second.txt");
  writeFileSync(first, line, { encoding: "utf8" });
  writeFileSync(second, line, { encoding: "utf8" });
  const a = readFileSync(first);
  const b = readFileSync(second);
  if (!a.equals(b)) {
    throw new Error("determinism check failed: two renders differ");
  }
  rmSync(tmp, { recursive: true, force: true });
}

function run(): void {
  const count = assertValid(LINE);
  assertDeterministic(LINE);

  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const target = resolve(dir, "entry.txt");

  mkdirSync(dir, { recursive: true });
  writeFileSync(target, LINE, { encoding: "utf8" });

  const reread = readFileSync(target, "utf8");
  if (reread !== LINE) {
    throw new Error("verification failed: file content differs from the pickup line");
  }

  console.log(`wrote ${target} (${count} characters)`);
  console.log(LINE);
}

run();
