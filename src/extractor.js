/**
 * @module extractor
 * Emoji extraction utilities.
 */

import { getEmojiRegex, isNonEmptyString } from "./utils.js";

/**
 * Extracts all emojis from a string, in order of appearance.
 * @param {string} text - The text to scan.
 * @returns {string[]} An array of emoji substrings (duplicates included).
 *
 * @example
 * extractEmoji("I love ❤️ JavaScript 🚀"); // ["❤️", "🚀"]
 */
export function extractEmoji(text) {
  if (!isNonEmptyString(text)) {
    return [];
  }
  return text.match(getEmojiRegex()) ?? [];
}
