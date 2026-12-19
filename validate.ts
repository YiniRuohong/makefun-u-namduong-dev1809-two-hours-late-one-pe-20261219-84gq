import { EntryError } from "./errors.ts";

export const MAX_LENGTH = 199;

export function validateSentence(text: string): string {
  if (text.length === 0) {
    throw new EntryError("sentence is empty");
  }
  if (text.length > MAX_LENGTH) {
    throw new EntryError(
      `sentence is ${text.length} characters, over the ${MAX_LENGTH} limit`,
    );
  }
  if (text !== text.trimEnd()) {
    throw new EntryError("sentence has trailing whitespace");
  }
  return text;
}
