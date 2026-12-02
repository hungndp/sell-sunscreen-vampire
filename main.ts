// Sell Sunscreen to a Vampire — make.fun entry (@mmo4me).
//
// One line (95 characters, no trailing newline): a vampire buys SPF 10,000
// not to survive the sun, but to get what the sun gives everyone else —
// his first tan after four hundred years of midnight. The absurd rating
// answers the vampire's real objection (human SPF 50 still lets 2% of UV
// through — enough to incinerate him); "midnight" anchors the creature of
// the night without naming him. One mechanism, one incident, twist word
// last ("a tan"), then stop. No coffin / mirror / garlic joke.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH = "SPF 10,000: one coat, eight hours of daylight,";
const PAYOFF = "and after four hundred years of midnight, a tan.";
const TEXT = `${PITCH} ${PAYOFF}`;

// The gate accepts UTF-8 text of 1 to 199 characters, not only whitespace,
// on a single line. Fail loudly here instead of shipping an invalid entry.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 199;

function validateEntry(text: string): void {
  if (text.length < GATE_MIN_CHARS || text.length > GATE_MAX_CHARS) {
    throw new Error(
      `entry must be ${GATE_MIN_CHARS}-${GATE_MAX_CHARS} characters, got ${text.length}`,
    );
  }
  if (text.trim().length === 0 || text.includes("\n")) {
    throw new Error("entry must be a single non-blank line");
  }
}

function clearOutputDir(outDir: string): void {
  // The grader runs as uid 65534 on a read-only filesystem with /output
  // writable but its parent not writable: never delete the output directory
  // itself — create it, then clear only its contents.
  mkdirSync(outDir, { recursive: true });
  for (const name of readdirSync(outDir)) {
    rmSync(join(outDir, name), { recursive: true, force: true });
  }
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  validateEntry(TEXT);
  clearOutputDir(outDir);
  writeFileSync(join(outDir, "entry.txt"), TEXT, "utf-8");
  // Read-back check: what the grader will read must be exactly the line.
  const written = readFileSync(join(outDir, "entry.txt"), "utf-8");
  if (written !== TEXT) {
    throw new Error("entry.txt read-back does not match the line");
  }
}

main();
