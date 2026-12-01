import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The one-liner: a pitch for the Solana network itself, written for a
// reader who has never used it. It names two things the network really
// does well — sub-second settlement anywhere on Earth, and a fee
// smaller than the text message you would send to say the money
// arrived — and stays off coins, prices and returns, as the brief asks.
const ENTRY =
  "Solana settles a payment anywhere on Earth in under a second, for less than the cost of the text message you would send to say it arrived.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters, not only white space.
const GATE_MIN = 1;
const GATE_MAX = 200;

function assertGate(text: string): void {
  if (text.length < GATE_MIN || text.length > GATE_MAX) {
    throw new Error(
      `entry length ${text.length} outside gate ${GATE_MIN}-${GATE_MAX}`,
    );
  }
  // The judge reads plain text: keep the line to printable ASCII so nothing renders as a surprise character.
  if (!/^[\x20-\x7E]+$/.test(text)) {
    throw new Error("entry must be printable ASCII only");
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not carry leading or trailing whitespace");
  }
  // The brief asks for a single line of copy that a reader could
  // repeat to a friend: exactly one sentence-ending mark, and it
  // closes the line.
  const enders = text.match(/[.!?]/g) ?? [];
  if (enders.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry must be exactly one sentence");
  }
}

function main(): void {
  assertGate(ENTRY);
  // The gate counts characters, but the file lands on disk as bytes.
  // For pure ASCII the two must agree; if a multi-byte character ever
  // slipped in, the counts would diverge and the byte-sized file could
  // break a gate measured the other way. Check the alignment up front.
  const byteLength = new TextEncoder().encode(ENTRY).length;
  if (byteLength !== ENTRY.length) {
    throw new Error(
      `entry byte length ${byteLength} does not match character length ${ENTRY.length}`,
    );
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");
  // Read the file back and compare byte for byte: what the judge reads
  // must be exactly the one-liner (138 chars, no trailing newline).
  // (The file on disk must match ENTRY byte for byte.)
  const written = readFileSync(outPath, "utf8");
  if (written !== ENTRY) {
    throw new Error("entry.txt on disk does not match the one-liner");
  }
  console.log(`wrote entry.txt (${ENTRY.length} chars)`);
}

main();
