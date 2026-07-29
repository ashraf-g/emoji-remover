/**
 * @module remover
 * Emoji removal and replacement utilities.
 */

import { getEmojiRegex, SKIN_TONE_REGEX, isNonEmptyString } from "./utils.js";
import { getEmojiCategory } from "./categories.js";

/** @typedef {"all"|"smileys"|"symbols"|"flags"|"skinTone"} EmojiRemovalType */

/**
 * @typedef {Object} RemoveEmojiOptions
 * @property {EmojiRemovalType} [type="all"] - Which class of emoji to remove.
 */

/**
 * Removes emojis from a string.
 * @param {string} text - The text to clean.
 * @param {RemoveEmojiOptions} [options] - Removal options.
 * @param {EmojiRemovalType} [options.type="all"] - Restrict removal to a
 *   specific emoji type: "all", "smileys", "symbols", "flags", or "skinTone".
 * @returns {string} The text with matching emojis removed.
 *
 * @example
 * removeEmoji("Hello 😀 World 🌍"); // "Hello  World "
 * removeEmoji("🇺🇸 Hello", { type: "flags" }); // " Hello"
 */
export function removeEmoji(text, options = {}) {
  if (!isNonEmptyString(text)) {
    return typeof text === "string" ? text : "";
  }

  const { type = "all" } = options;

  if (type === "skinTone") {
    return text.replace(SKIN_TONE_REGEX, "");
  }

  if (type === "all") {
    return text.replace(getEmojiRegex(), "");
  }

  return text.replace(getEmojiRegex(), (match) =>
    getEmojiCategory(match) === type ? "" : match,
  );
}

/**
 * Replaces all emojis in a string with a fixed replacement value.
 * @param {string} text - The text to process.
 * @param {string} [replacement=""] - The string to substitute for each emoji.
 * @returns {string} The text with emojis replaced.
 *
 * @example
 * replaceEmoji("Hello 😀", "[emoji]"); // "Hello [emoji]"
 */
export function replaceEmoji(text, replacement = "") {
  if (!isNonEmptyString(text)) {
    return typeof text === "string" ? text : "";
  }
  return text.replace(getEmojiRegex(), replacement);
}

/**
 * Replaces emojis using a custom lookup map. Emojis not present in the map
 * are left unchanged.
 * @param {string} text - The text to process.
 * @param {Record<string, string>} map - Mapping of emoji -> replacement text.
 * @returns {string} The text with mapped emojis replaced.
 *
 * @example
 * replaceEmojiWithMap("I ❤️ JS 🚀", { "❤️": "love", "🚀": "rocket" });
 * // "I love JS rocket"
 */
export function replaceEmojiWithMap(text, map) {
  if (!isNonEmptyString(text)) {
    return typeof text === "string" ? text : "";
  }
  const lookup = map ?? {};
  return text.replace(getEmojiRegex(), (match) =>
    Object.prototype.hasOwnProperty.call(lookup, match) ? lookup[match] : match,
  );
}

/**
 * Collapses whitespace left behind after emoji removal and trims the ends.
 * @param {string} text - The text to clean up.
 * @returns {string} The text with redundant whitespace removed.
 *
 * @example
 * removeEmojiSpaces("Hello 😀 World"); // "Hello World" (after emoji removal)
 */
export function removeEmojiSpaces(text) {
  if (!isNonEmptyString(text)) {
    return typeof text === "string" ? text : "";
  }
  return text
    .replace(/[ \t]+/g, " ")
    .replace(/ *\n */g, "\n")
    .trim();
}

/**
 * Removes Unicode "Symbol" category characters (which includes most emoji)
 * from a string, then normalizes surrounding whitespace.
 * @param {string} text - The text to clean.
 * @returns {string} The text with symbol characters removed.
 *
 * @example
 * stripUnicodeSymbols("Hello ★ ✓ 😀"); // "Hello"
 */
export function stripUnicodeSymbols(text) {
  if (!isNonEmptyString(text)) {
    return typeof text === "string" ? text : "";
  }
  const stripped = text.replace(/\p{S}/gu, "");
  return removeEmojiSpaces(stripped);
}

/**
 * Removes emojis from every string in an array and trims the results.
 * @param {string[]} texts - Array of strings to clean.
 * @param {RemoveEmojiOptions} [options] - Removal options, forwarded to {@link removeEmoji}.
 * @returns {string[]} A new array with emojis removed from each entry.
 *
 * @example
 * removeEmojiFromArray(["Hello 😀", "World 🚀"]); // ["Hello", "World"]
 */
export function removeEmojiFromArray(texts, options = {}) {
  if (!Array.isArray(texts)) {
    return [];
  }
  return texts.map((text) => removeEmojiSpaces(removeEmoji(text, options)));
}
