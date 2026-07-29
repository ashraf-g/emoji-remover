/**
 * @module detector
 * Emoji presence detection utilities.
 */

import { getEmojiRegex, isNonEmptyString } from "./utils.js";

/**
 * Checks whether a string contains at least one emoji.
 * @param {string} text - The text to test.
 * @returns {boolean} `true` if the text contains an emoji, otherwise `false`.
 *
 * @example
 * hasEmoji("Hello 😀"); // true
 * hasEmoji("Hello World"); // false
 */
export function hasEmoji(text) {
  if (!isNonEmptyString(text)) {
    return false;
  }
  return getEmojiRegex().test(text);
}

/**
 * Checks whether a string consists entirely of emojis (and optional whitespace).
 * @param {string} text - The text to test.
 * @returns {boolean} `true` if every non-whitespace character is part of an emoji.
 *
 * @example
 * containsOnlyEmoji("😀🚀"); // true
 * containsOnlyEmoji("Hello 😀"); // false
 */
export function containsOnlyEmoji(text) {
  if (!isNonEmptyString(text)) {
    return false;
  }

  const stripped = text.replace(getEmojiRegex(), "").replace(/\s/g, "");
  return stripped.length === 0;
}
