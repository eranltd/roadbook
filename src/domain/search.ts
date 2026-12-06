/**
 * Search text in a form where Hebrew and Latin compare loosely: no niqqud or cantillation, no Latin accents,
 * one kind of apostrophe (geresh, ’ and ' match), lower case, single spaces.
 */
export function normalizeSearch(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0591-\u05C7]/g, "") // Hebrew niqqud and cantillation
    .replace(/[\u0300-\u036f]/g, "") // Latin accents (Flëures -> Fleures)
    .replace(/[\u05F3\u2019\u2018`´]/g, "'")
    .replace(/[\u05F4\u201C\u201D]/g, '"')
    .toLowerCase()
    .replace(/[-_/·,.]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** True when every word of the query appears somewhere in the haystack fields. An empty query matches all. */
export function matchesQuery(query: string, fields: readonly string[]): boolean {
  const words = normalizeSearch(query).split(" ").filter(Boolean);
  if (words.length === 0) return true;
  const haystack = normalizeSearch(fields.join(" "));
  return words.every((word) => haystack.includes(word));
}
