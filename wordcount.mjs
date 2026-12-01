/**
 * Minimal word counting helpers.
 *
 * A "word" is any maximal run of non-whitespace characters, where whitespace
 * is whatever Unicode defines it to be (spaces, tabs, newlines, NBSP, ...).
 */

/**
 * Count the words in `text`.
 *
 * @param {string} text
 * @returns {number} number of words; 0 for empty or whitespace-only input
 */
export function countWords(text) {
  if (typeof text !== 'string') {
    throw new TypeError(`countWords expects a string, got ${typeof text}`);
  }

  const trimmed = text.trim();
  if (trimmed === '') return 0;

  return trimmed.split(/\s+/u).length;
}

/**
 * Split `text` into its words.
 *
 * @param {string} text
 * @returns {string[]} the words, in order; [] for empty or whitespace-only input
 */
export function words(text) {
  if (typeof text !== 'string') {
    throw new TypeError(`words expects a string, got ${typeof text}`);
  }

  const trimmed = text.trim();
  if (trimmed === '') return [];

  return trimmed.split(/\s+/u);
}
