// Writes the validated sentence from sentence.ts to an output file, using
// MAKEFUN_OUTPUT or /output/entry.txt by default, and prints character, word
// and punctuation stats plus the path and character count written.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { describeSentence } from "./describe.ts";
import { EntryError } from "./errors.ts";
import { formatCount, formatPath, tag } from "./format.ts";
import { SENTENCE } from "./sentence.ts";
import { validateSentence } from "./validate.ts";

async function main() {
  const outputPath = process.env.MAKEFUN_OUTPUT || "/output/entry.txt";

  try {
    const sentence = validateSentence(SENTENCE);

    for (const [index, line] of describeSentence(sentence).entries()) {
      console.log(`${tag(`line ${index + 1}`)} ${line}`);
    }

    mkdirSync(dirname(outputPath), { recursive: true });
    writeFileSync(outputPath, `${sentence}\n`, "utf8");

    console.log(
      `${tag("write")} ${formatCount(sentence.length)} to ${formatPath(outputPath)}`,
    );
  } catch (error) {
    if (error instanceof EntryError) {
      console.error(error.message);
      process.exit(1);
    }
    throw error;
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
