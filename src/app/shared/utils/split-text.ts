export interface SplitChar { char: string; index: number; }
export interface SplitWord { chars: SplitChar[]; }

const COMBINING_MARK = /\p{M}/u;
const JOINER = /[\u200C\u200D]/;
const VIRAMA = /[\u094D\u09CD\u0A4D\u0ACD\u0B4D\u0BCD\u0C4D\u0CCD\u0D4D]$/;

/**
 * Splits text into words of visual "letters" for per-letter animation.
 * Devanagari needs care: vowel signs/marks (matras, anusvara, nukta) stay attached to their
 * consonant, and conjuncts (consonant + virama + consonant) stay together, so the browser still
 * shapes them correctly when each letter is wrapped in its own inline-block span.
 * Indexes are continuous across words (used for stagger order and gradient position).
 */
export function splitLetters(text: string, startIndex = 0): SplitWord[] {
  let index = startIndex;
  return text.trim().split(/\s+/).filter(Boolean).map(word => {
    const clusters: string[] = [];
    for (const codePoint of Array.from(word)) {
      const previous = clusters[clusters.length - 1];
      const attach = previous !== undefined && (COMBINING_MARK.test(codePoint) || JOINER.test(codePoint) || VIRAMA.test(previous) || JOINER.test(previous.slice(-1)));
      if (attach) clusters[clusters.length - 1] = previous + codePoint;
      else clusters.push(codePoint);
    }
    return { chars: clusters.map(char => ({ char, index: index++ })) };
  });
}

/** Total letter count of a split result. */
export function letterCount(words: SplitWord[]): number {
  return words.reduce((sum, word) => sum + word.chars.length, 0);
}
