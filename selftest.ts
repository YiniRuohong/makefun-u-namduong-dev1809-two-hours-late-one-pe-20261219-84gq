import { EntryError } from "./errors.ts";
import { SENTENCE } from "./sentence.ts";
import { validateSentence } from "./validate.ts";

type Case = { name: string; text: string; shouldThrow: boolean };

const cases: Case[] = [
  { name: "empty", text: "", shouldThrow: true },
  { name: "too long", text: "x".repeat(200), shouldThrow: true },
  { name: "trailing space", text: `${SENTENCE} `, shouldThrow: true },
  { name: "valid", text: SENTENCE, shouldThrow: false },
  { name: "exact 199", text: "y".repeat(199), shouldThrow: false },
];

let failures = 0;

for (const testCase of cases) {
  let threw = false;
  let detail = "";
  try {
    validateSentence(testCase.text);
  } catch (error) {
    threw = error instanceof EntryError;
    detail = error instanceof Error ? error.message : String(error);
  }

  const passed = threw === testCase.shouldThrow;
  if (!passed) failures += 1;
  console.log(`${passed ? "ok" : "FAIL"}: ${testCase.name}${detail ? ` (${detail})` : ""}`);
}

if (failures > 0) {
  console.log(`FAIL: ${failures} of ${cases.length} cases failed`);
  process.exit(1);
}

console.log("PASS");
