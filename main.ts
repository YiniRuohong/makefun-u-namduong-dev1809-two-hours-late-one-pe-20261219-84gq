import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";

import { SENTENCE } from "./sentence.ts";

export function validateSentence(text: string): string | null {
  if (text.length < 1 || text.length > 199) return "length must be 1-199 characters";
  if (text !== text.trim()) return "no leading or trailing whitespace allowed";
  return null;
}

function writeEntry(): void {
  const target = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  const problem = validateSentence(SENTENCE);
  if (problem !== null) throw new Error(`invalid sentence: ${problem}`);
  assert(
    SENTENCE === SENTENCE.trimEnd() && SENTENCE.length >= 1 && SENTENCE.length <= 199,
    "sentence must have no trailing whitespace and be 1-199 characters",
  );

  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, SENTENCE, "utf8");
  console.log(`wrote ${SENTENCE.length} characters to ${target}`);
}

const invoked = process.argv[1];
if (invoked !== undefined && import.meta.url === pathToFileURL(invoked).href) {
  writeEntry();
}
