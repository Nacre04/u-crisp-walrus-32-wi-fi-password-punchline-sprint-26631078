// Wi-Fi Password Punchline Sprint — make.fun entry (program/v1, Node 22, stdlib only).
// Writes the entry text to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt),
// exactly as-is with no trailing newline, after passing the kit's gate checks:
// UTF-8 text, 1–140 characters, not only whitespace, single line (no newline).

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { TextEncoder } from "node:util";

const ENTRY =
  "Our Wi-Fi password is 'password' — capital P, silent judgment.";

// Gate check (mirrors the kit: 1–140 characters, not only whitespace, no newline).
const chars = [...ENTRY].length;
if (chars < 1 || chars > 140) {
  throw new Error(`gate failed: entry is ${chars} characters, must be 1–140`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("gate failed: entry is only whitespace");
}
if (/[\r\n]/.test(ENTRY)) {
  throw new Error("gate failed: entry must be a single line (contains a newline)");
}
// Byte check: the entry must be valid UTF-8 and its byte length must match
// the UTF-8 encoding of the text exactly (catches stray surrogates / bad bytes).
const expectedBytes = new TextEncoder().encode(ENTRY);
if (Buffer.from(ENTRY, "utf8").length !== expectedBytes.length) {
  throw new Error("gate failed: entry is not clean UTF-8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");
mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);

// Round-trip verification: read the file back as raw bytes and compare
// byte for byte against the UTF-8 encoding of the entry text.
const roundTripBytes = readFileSync(outPath);
if (!roundTripBytes.equals(Buffer.from(expectedBytes))) {
  throw new Error("round-trip failed: file bytes differ from entry text");
}
console.log(
  `wrote ${chars} characters (${expectedBytes.length} bytes) to ${outPath}`,
);
