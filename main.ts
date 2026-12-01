// Entry point for the Solana One-Liner Open submission.
//
// The whole program does one small job: it writes a single
// pitch line about Solana to /output/entry.txt, exactly as
// written, with no trailing newline added at the end.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The one-liner itself (140 characters, no more, no less):
// a farmer in Kenya and a bank in New York settling on the
// same shared, permissionless rails.
const ENTRY: string =
  "A farmer in Kenya and a bank in New York settle on the same rails with Solana: under a second, under a cent, and nobody's permission needed.";

// Where the finished entry has to land for the harness.
const OUTPUT_PATH: string = "/output/entry.txt";

function main(): void {
  // Make sure the output directory exists before writing,
  // since /output may not be present on a fresh machine.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });

  // Write the string exactly as-is. writeFileSync does not
  // append anything, so the file stays at 140 bytes total.
  writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

  console.log(`Wrote ${ENTRY.length} characters to ${OUTPUT_PATH}`);
}

main();
