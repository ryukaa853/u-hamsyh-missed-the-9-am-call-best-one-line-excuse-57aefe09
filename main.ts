// Locked on the Balcony — entry program (Node 22, stdlib only).
//
// One-line excuse for missing a 9 AM call, chosen from 16 scored
// candidates for believability, humour, tightness, freshness, and
// theme fit. It avoids the worn alarm-clock, traffic, and
// oversleeping lines: a balcony door locking behind you is a small,
// lived morning disaster, and the phone ringing on the other side
// of the glass is the sting.
//
// Deterministic: no network, no randomness, no input files.
// The program writes exactly that one line to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for
// /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry I missed 9 AM—I locked myself on the balcony and watched my phone ring through the glass door.";

// The sealed scorer only accepts 1-120 characters of non-whitespace
// text. Validate before writing so a bad line fails loudly here
// instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 120) {
    throw new Error(`entry line must be 1-120 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be blank or whitespace-only");
  }
  if (line.includes("\n") || line.includes("\r") || line.includes("\t")) {
    throw new Error("entry line must be exactly one line (no newline or tab)");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing space");
  }
}

validateLine(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`wrote ${outDir}/entry.txt (${LINE.length} chars)`);
