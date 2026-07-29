/**
 * @module categories
 * Heuristic emoji categorization based on Unicode block/range membership.
 *
 * There is no lightweight, dependency-free source of authoritative CLDR
 * emoji-group data, so categories are derived from well-known Unicode
 * ranges used by the emoji standard. This covers the vast majority of
 * commonly used emoji; obscure or newly-added code points may fall back
 * to "uncategorized".
 */

import { FLAG_REGEX } from "./utils.js";

/** @typedef {"smileys"|"people"|"animals"|"food"|"travel"|"objects"|"symbols"|"flags"|"uncategorized"} EmojiCategory */

/**
 * Ordered list of [category, [startCodePoint, endCodePoint]] ranges.
 * Order matters: earlier entries take priority when ranges overlap.
 * @type {Array<[EmojiCategory, [number, number]]>}
 */
const CATEGORY_RANGES = [
  // Flags: regional indicators and flag tag sequences are handled separately
  // via FLAG_REGEX, but the checkered/triangular flag glyphs live here.
  ["flags", [0x1f3c1, 0x1f3c1]],
  ["flags", [0x1f6a9, 0x1f6a9]],

  // Smileys & emotion
  ["smileys", [0x1f600, 0x1f64f]],
  ["smileys", [0x1f910, 0x1f917]],
  ["smileys", [0x1f920, 0x1f92f]],
  ["smileys", [0x1f970, 0x1f979]],
  ["smileys", [0x1f97a, 0x1f97a]],
  ["smileys", [0x263a, 0x263a]],
  ["smileys", [0x2639, 0x2639]],
  ["smileys", [0x2764, 0x2764]],

  // People & body
  ["people", [0x1f466, 0x1f487]],
  ["people", [0x1f440, 0x1f450]],
  ["people", [0x1f9d0, 0x1f9df]],
  ["people", [0x1f385, 0x1f385]],
  ["people", [0x1f3fb, 0x1f3ff]], // skin tone modifiers

  // Animals & nature
  ["animals", [0x1f400, 0x1f43f]],
  ["animals", [0x1f980, 0x1f9ae]],
  ["animals", [0x1f330, 0x1f343]],

  // Food & drink
  ["food", [0x1f32d, 0x1f37f]],
  ["food", [0x1f950, 0x1f96f]],

  // Travel & places
  ["travel", [0x1f680, 0x1f6ff]],
  ["travel", [0x1f3e0, 0x1f3ff]],
  ["travel", [0x1f30d, 0x1f320]],

  // Objects
  ["objects", [0x1f4a0, 0x1f4ff]],
  ["objects", [0x1f5a0, 0x1f5ff]],
  ["objects", [0x1f6e0, 0x1f6ec]],

  // Symbols
  ["symbols", [0x2600, 0x26ff]],
  ["symbols", [0x2700, 0x27bf]],
  ["symbols", [0x1f500, 0x1f53d]],
  ["symbols", [0x2190, 0x21ff]],
  ["symbols", [0x2b00, 0x2bff]],
];

/**
 * Determines the category of a single emoji (grapheme cluster).
 * @param {string} emoji - A single emoji, e.g. "😀" or a flag "🇺🇸".
 * @returns {EmojiCategory}
 *
 * @example
 * getEmojiCategory("😀"); // "smileys"
 * getEmojiCategory("🇺🇸"); // "flags"
 */
export function getEmojiCategory(emoji) {
  if (typeof emoji !== "string" || emoji.length === 0) {
    return "uncategorized";
  }

  FLAG_REGEX.lastIndex = 0;
  if (FLAG_REGEX.test(emoji)) {
    return "flags";
  }

  const codePoint = emoji.codePointAt(0);

  for (const [category, [start, end]] of CATEGORY_RANGES) {
    if (codePoint >= start && codePoint <= end) {
      return category;
    }
  }

  return "uncategorized";
}

/**
 * Returns all supported category names.
 * @returns {EmojiCategory[]}
 */
export function getSupportedCategories() {
  return [
    "smileys",
    "people",
    "animals",
    "food",
    "travel",
    "objects",
    "symbols",
    "flags",
  ];
}
