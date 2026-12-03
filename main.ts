// One Sentence, One Unpopular Truth — make.fun entry
// Writes one line: the unpopular truth that nobody reads the terms
// and conditions, we all just scroll down and lie about it.
// Gate (kit RULES.txt / competition.yaml): /output/entry.txt, UTF-8,
// 1-200 characters, single line, not only whitespace, no trailing newline.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

const ENTRY =
  "Nobody reads the terms and conditions; we all just scroll down and lie about it.";

// validate() enforces every gate rule from the kit, each rule naming its
// own failure so a bad entry can never slip through silently:
//  - length: 1-200 characters (kit gate, competition.yaml line 19)
//  - single line: no CR or LF anywhere in the text
//  - not blank: more than whitespace
//  - valid UTF-8: the entry is a JS string, so any lone surrogate would
//    break encoding; check it round-trips through a UTF-8 buffer.
//  - one sentence: the judge brief demands a single sentence, no second
//    sentence and no list. Exactly one sentence-ending mark, and it must
//    sit at the very end — a period, question or exclamation mark anywhere
//    else would be a second sentence hiding in the line. The semicolon is
//    fine: it joins clauses, it does not end a sentence.
//  - byte size: the gate caps characters, but the leaderboard's exact-tie
//    break counts bytes (Size column), so report the byte length too;
//    a short ASCII line keeps chars == bytes and favours the tie-break.
function validate(entry: string): void {
  if (entry.length < 1) {
    throw new Error("validate:length — entry is empty, need 1-200 chars");
  }
  if (entry.length > 200) {
    throw new Error(
      `validate:length — entry is ${entry.length} chars, max is 200`,
    );
  }
  if (/[\r\n]/.test(entry)) {
    throw new Error("validate:single-line — entry contains a newline");
  }
  if (entry.trim().length === 0) {
    throw new Error("validate:not-blank — entry is only whitespace");
  }
  const roundTrip = Buffer.from(entry, "utf8").toString("utf8");
  if (roundTrip !== entry) {
    throw new Error("validate:utf8 — entry does not round-trip as UTF-8");
  }
  const terminalMarks = entry.match(/[.!?]/g) ?? [];
  if (terminalMarks.length !== 1) {
    throw new Error(
      `validate:one-sentence — found ${terminalMarks.length} sentence-ending marks, need exactly 1`,
    );
  }
  if (!/[.!?]$/.test(entry)) {
    throw new Error(
      "validate:one-sentence — the single sentence-ending mark is not at the end",
    );
  }
  const bytes = Buffer.byteLength(entry, "utf8");
  console.log(`validate: ok — ${entry.length} chars, ${bytes} bytes`);
}

// writeVerified() writes the entry with NO trailing newline, then reads
// the file back and verifies it byte-for-byte against the entry. A write
// that silently truncates, appends a newline, or mangles encoding fails
// here instead of shipping a broken artifact to the judge.
function writeVerified(path: string, entry: string): void {
  writeFileSync(path, entry, "utf8");
  const back = readFileSync(path, "utf8");
  if (back !== entry) {
    throw new Error(
      `writeVerified:read-back — ${path} differs from entry ` +
        `(wrote ${entry.length} chars, read back ${back.length})`,
    );
  }
  if (back.endsWith("\n") || back.endsWith("\r")) {
    throw new Error("writeVerified:trailing-newline — output ends with newline");
  }
}

function main(): void {
  // Rule: the output directory must exist before writing.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });

  validate(ENTRY);

  const path = `${outDir}/entry.txt`;
  writeVerified(path, ENTRY);

  // Close the loop: validate the artifact itself, not just the constant.
  // The harness runs this program twice in separate sandboxes, so the
  // file on disk must pass the gate on its own — if the write path ever
  // mangled a byte (encoding, trailing whitespace, a stray non-ASCII
  // character), the artifact fails here instead of failing in grading.
  // Plain ASCII also keeps chars == bytes, which is what the tie-break
  // measures.
  const artifact = readFileSync(path, "utf8");
  if (!/^[\x20-\x7E]*$/.test(artifact)) {
    throw new Error("main:artifact-ascii — output contains non-ASCII bytes");
  }
  validate(artifact);

  console.log(`wrote ${path} (${ENTRY.length} chars)`);
}

main();
