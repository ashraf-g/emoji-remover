/**
 * @module normalizer
 * Text normalization utilities for cleaning user-generated text after
 * emoji processing.
 */

import { getEmojiRegex, ZERO_WIDTH_REGEX, isNonEmptyString } from "./utils.js";

/**
 * @typedef {Object} NormalizeTextOptions
 * @property {boolean} [removeEmojis=true] - Whether to strip emojis as part of normalization.
 * @property {"NFC"|"NFD"|"NFKC"|"NFKD"} [form="NFC"] - Unicode normalization form to apply.
 */

/**
 * Normalizes text for clean, consistent output: applies Unicode
 * normalization, strips invisible/zero-width characters, optionally removes
 * emojis, and collapses whitespace.
 * @param {string} text - The text to normalize.
 * @param {NormalizeTextOptions} [options] - Normalization options.
 * @returns {string} The normalized text.
 *
 * @example
 * normalizeText("Hello   😀   World"); // "Hello World"
 */
export function normalizeText(text, options = {}) {
  if (!isNonEmptyString(text)) {
    return typeof text === "string" ? text : "";
  }

  const { removeEmojis = true, form = "NFC" } = options;

  let result = text.normalize(form);
  result = result.replace(ZERO_WIDTH_REGEX, "");

  if (removeEmojis) {
    result = result.replace(getEmojiRegex(), "");
  }

  return result.replace(/\s+/g, " ").trim();
}
