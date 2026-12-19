import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";

import { SENTENCE } from "./sentence.ts";

export function validate(text: string): string {
  if (text.length < 1 || text.length > 199) {
    throw new Error(`entry must be 1-199 characters, got ${text.length}`);
  }
  if (text !== text.trimEnd()) {
    throw new Error("entry must not end with whitespace");
  }
  const words = text.split(/\s+/).filter(Boolean).length;
  if (words > 24) {
    throw new Error(`entry must stay under 25 words, got ${words}`);
  }
  return text;
}

function writeEntry(): void {
  const target = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
  const entry = validate(SENTENCE);
  assert(
    SENTENCE === SENTENCE.trimEnd() && SENTENCE.length >= 1 && SENTENCE.length <= 199,
    "sentence must have no trailing whitespace and be 1-199 characters",
  );

  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, entry, "utf8");
  console.log(`wrote ${entry.length} characters to ${target}`);
}

const invoked = process.argv[1];
if (invoked !== undefined && import.meta.url === pathToFileURL(invoked).href) {
  writeEntry();
}
