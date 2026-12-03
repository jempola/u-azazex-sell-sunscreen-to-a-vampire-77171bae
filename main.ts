// Sell Sunscreen to a Vampire — make.fun program/v1 entry (Node 22, standard library only).
// Writes the one-line pitch to /output/entry.txt: a single line of at most
// 199 characters, no trailing newline, exactly as the gate reads it.
//
// Local run: mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// (Node 22 runs TypeScript directly; no build step, no dependencies.)

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The pitch. The judge pairs lines two at a time and ranks them on subject,
// funniness, persuasiveness and originality, in that order — so the line is
// built to win on each, in that order:
// - On subject: a direct pitch of SPF 50 to a vampire, with a concrete
//   reason to buy (a lunch date at noon, outdoors, on a patio).
// - Funny: the turn lands on "a small, tasteful pile of ash" — the
//   vampire's fate, delivered as deadpan understatement on first read.
// - Convincing: the stakes are a second date, the thing the buyer wants
//   most; the sunscreen is the only thing standing between him and it.
// - Original: no garlic, no stakes, no coffins, no "I vant to suck your
//   blood", no Twilight sparkle — a dating scenario, not a monster joke.
// At 139 characters it spends its budget well and stays small for the
// byte tie-break (smaller text places first on an exact rate tie).
const LINE =
  'She only does lunch now, and lunch is at noon, on a patio — SPF 50: the difference between a second date and a small, tasteful pile of ash.';

// Count Unicode code points, as the gate counts characters.
const chars = [...LINE].length;
if (chars < 1 || chars > 199) {
  console.error(`entry is ${chars} characters, gate needs 1-199`);
  process.exit(1);
}
if (LINE.trim() !== LINE || LINE.includes('\n')) {
  console.error('entry must be a single line with no surrounding whitespace');
  process.exit(1);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(join(OUTPUT_DIR, 'entry.txt'), LINE, 'utf8');
console.log(`wrote ${chars} characters to ${join(OUTPUT_DIR, 'entry.txt')}`);
