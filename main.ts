import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { pathToFileURL } from "node:url";

const DRAFT_SENTENCE =
  "Sorry I'm late, my alarm and I had a disagreement, and it won. I'm awake now and on my way.";

export const MIN_CHARS: number = 1;
export const MAX_CHARS: number = 199;

export function validate(text: string): string {
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-199 characters, got ${text.length}`);
  }
  return text;
}

export function writeEntry(
  target: string = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt",
): string {
  const entry = validate(DRAFT_SENTENCE);
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, entry, "utf8");
  console.log(`${entry.length} characters written to ${target}`);
  return entry;
}

const invoked: string | undefined = process.argv[1];
if (invoked !== undefined && import.meta.url === pathToFileURL(invoked).href) {
  writeEntry();
}
