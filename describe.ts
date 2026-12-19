const PUNCTUATION = /[.,!?;:]/;

export function describeSentence(text: string): string[] {
  const characters = text.length;
  const words = text.split(/\s+/).filter((word) => word.length > 0).length;
  const lastCharacter = text.slice(-1);
  const endsWithPunctuation = PUNCTUATION.test(lastCharacter);

  return [
    `characters: ${characters}`,
    `words: ${words}`,
    `ends with punctuation: ${endsWithPunctuation}`,
  ];
}
