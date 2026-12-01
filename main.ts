// A single-sentence pitch for the Solana network, written for someone
// who has never used it: one plain line about what the network does,
// saved to a file only after it passes a modest set of sanity checks.
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// The entry itself. It talks about the network and what using it feels
// like — speed and cost of a payment — and says nothing about coin
// prices, yields, or returns of any kind.
const ENTRY: string =
  "Solana settles a payment anywhere on Earth in under a second, for less than the cost of the text message you would send to say it arrived.";

// Gate bounds: an entry has to carry at least one character and stay
// within the two-hundred-character ceiling for this format.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

// Turn away anything that is not exactly one clean, printable sentence.
function assertGate(text: string): void {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(
      `length ${text.length} is outside the ${MIN_CHARS}..${MAX_CHARS} gate`,
    );
  }
  if (!/^[\x20-\x7E]+$/.test(text)) {
    throw new Error("entry must contain printable ASCII characters only");
  }
  if (text.trim().length === 0) {
    throw new Error("entry is blank once trimmed");
  }
  if (text !== text.trim()) {
    throw new Error("entry must not start or end with whitespace");
  }
  // Count sentence-ending marks: there must be precisely one, sitting
  // at the very end, which is what keeps this to a single sentence.
  const endings = text.match(/[.!?]/g) ?? [];
  if (endings.length !== 1 || !/[.!?]$/.test(text)) {
    throw new Error("entry must end with its one and only sentence mark");
  }
}

function main(): void {
  // Gate first: nothing reaches disk unless the sentence is valid.
  assertGate(ENTRY);

  // Because the gate already restricts us to plain ASCII, the UTF-8
  // byte count and the character count have to agree; if they ever
  // drift apart, something non-ASCII slipped in and we should stop.
  const byteCount = new TextEncoder().encode(ENTRY).length;
  if (byteCount !== ENTRY.length) {
    throw new Error(
      `UTF-8 byte count ${byteCount} does not match character count ${ENTRY.length}`,
    );
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });

  // Write the sentence exactly as-is, with no trailing newline added.
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, ENTRY, "utf8");

  // Read the file back and demand a character-for-character match.
  const saved = readFileSync(outPath, "utf8");
  if (saved !== ENTRY) {
    throw new Error("file contents differ from the entry sentence");
  }

  console.log(ENTRY.length);
}

main();
