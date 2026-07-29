/**
 * @module counter
 * Emoji counting and statistics utilities.
 */

import { extractEmoji } from "./extractor.js";

/**
 * Counts the number of emojis in a string.
 * @param {string} text - The text to scan.
 * @returns {number} The total number of emoji occurrences.
 *
 * @example
 * countEmoji("😀😀 Hello 🚀"); // 3
 */
export function countEmoji(text) {
  return extractEmoji(text).length;
}

/**
 * @typedef {Object} EmojiStats
 * @property {number} total - Total number of emoji occurrences.
 * @property {number} unique - Number of distinct emojis.
 * @property {string[]} emojis - Distinct emojis, in order of first appearance.
 */

/**
 * Generates statistics about the emojis contained in a string.
 * @param {string} text - The text to analyze.
 * @returns {EmojiStats}
 *
 * @example
 * emojiStats("😀😀 ❤️ 🚀");
 * // { total: 4, unique: 3, emojis: ["😀", "❤️", "🚀"] }
 */
export function emojiStats(text) {
  const all = extractEmoji(text);
  const unique = [...new Set(all)];

  return {
    total: all.length,
    unique: unique.length,
    emojis: unique,
  };
}
