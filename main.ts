// One Packet, One Genius Upgrade — make.fun entry
// Writes one vivid noodle-upgrade sentence to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output/entry.txt). Node 22, no dependencies. Deterministic:
// the same bytes on every run.
//
// The upgrade: black-garlic mayo folded into the broth for smoky umami
// richness, plus an egg marinated overnight in soy and mirin — an ajitama —
// so a packet bowl eats like the ramen bar down the street. Two concrete,
// kitchen-tested moves a home cook can do tonight, no tired chilli-oil or
// spring-onion cliche, and the sentence stays vivid through taste and place
// rather than empty adjectives.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Fold a spoonful of black-garlic mayo into the broth and drop in an egg marinated overnight in soy and mirin \u2014 suddenly the packet tastes like the ramen bar down the street.";

// Validate the gate before writing anything: UTF-8 text, 1-180 characters,
// not only white space, and exactly one sentence (the sealed scorer's Valid
// column plus the bounty brief's single-sentence rule). The em dash joins
// the two clauses without ending the sentence, so the only sentence-ender
// is the final full stop.
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (ENTRY.length < 1 || ENTRY.length > 180) {
  throw new Error(`entry must be 1-180 characters, got ${ENTRY.length}`);
}
const sentenceEnders = (ENTRY.match(/[.!?]/g) || []).length;
if (sentenceEnders !== 1 || !/[.!?]$/.test(ENTRY)) {
  throw new Error("entry must be exactly one sentence");
}
if (!ENTRY.includes("black-garlic mayo") || !ENTRY.includes("overnight")) {
  throw new Error("entry must name the black-garlic mayo and overnight-marinated egg upgrade");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back and confirm the file holds exactly the validated entry.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the validated entry");
}
console.log(`wrote ${outPath} (${ENTRY.length} characters)`);
