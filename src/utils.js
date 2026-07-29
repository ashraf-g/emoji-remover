/**
 * @module utils
 * Shared low-level helpers: emoji regex access, code point utilities,
 * and pattern building blocks used across the toolkit.
 */

import emojiRegex from "emoji-regex";

/**
 * Returns a fresh, globally-flagged RegExp that matches a single emoji
 * (including ZWJ sequences, flags, and modifier sequences).
 * A new instance is returned on every call to avoid shared `lastIndex` bugs.
 * @returns {RegExp}
 */
export function getEmojiRegex() {
  return emojiRegex();
}

/** Regional indicator symbols A-Z (U+1F1E6-U+1F1FF), used to build flag emojis. */
export const REGIONAL_INDICATOR_REGEX = /[\u{1F1E6}-\u{1F1FF}]/gu;

/** Matches two consecutive regional indicators (a country flag) or the black-flag tag sequence. */
export const FLAG_REGEX =
  /(?:[\u{1F1E6}-\u{1F1FF}]{2}|\u{1F3F4}[\u{E0020}-\u{E007E}]*\u{E007F})/gu;

/** Skin tone modifier code points (Fitzpatrick scale), U+1F3FB-U+1F3FF. */
export const SKIN_TONE_REGEX = /[\u{1F3FB}-\u{1F3FF}]/gu;

/**
 * Zero-width and other invisible formatting characters:
 * ZWSP, ZWNJ, ZWJ, LRM, RLM, word joiner, BOM/ZWNBSP, and soft hyphen.
 */
/* eslint-disable no-misleading-character-class -- each code point below is
   matched independently, not as a combined grapheme cluster. */
export const ZERO_WIDTH_REGEX =
  /[\u200B\u200C\u200D\u200E\u200F\u2060\uFEFF\u00AD]/g;
/* eslint-enable no-misleading-character-class */

/** Unicode General Category "Symbol" (Sm, Sc, Sk, So). */
export const UNICODE_SYMBOL_REGEX = /\p{S}/gu;

/**
 * Splits a string into an array of Unicode code point strings (not UTF-16 code units),
 * so surrogate pairs are kept intact.
 * @param {string} text
 * @returns {string[]}
 */
export function toCodePoints(text) {
  return Array.from(text);
}

/**
 * Gets the numeric Unicode code point of the first character in a string.
 * @param {string} text
 * @returns {number}
 */
export function firstCodePoint(text) {
  return text.codePointAt(0);
}

/**
 * Type guard for non-empty strings.
 * @param {*} value
 * @returns {value is string}
 */
export function isNonEmptyString(value) {
  return typeof value === "string" && value.length > 0;
}
