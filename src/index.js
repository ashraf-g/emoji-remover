/**
 * @module emoji-remover
 * Public API surface for the emoji-remover package.
 */

import { createReadStream, createWriteStream } from "node:fs";
import { createInterface } from "node:readline";

import { getEmojiRegex } from "./utils.js";
import { hasEmoji, containsOnlyEmoji } from "./detector.js";
import { extractEmoji } from "./extractor.js";
import { countEmoji, emojiStats } from "./counter.js";
import { getEmojiCategory, getSupportedCategories } from "./categories.js";
import {
  removeEmoji,
  replaceEmoji,
  replaceEmojiWithMap,
  removeEmojiSpaces,
  stripUnicodeSymbols,
  removeEmojiFromArray,
} from "./remover.js";
import { normalizeText } from "./normalizer.js";

export {
  hasEmoji,
  containsOnlyEmoji,
  extractEmoji,
  countEmoji,
  emojiStats,
  getEmojiCategory,
  getSupportedCategories,
  removeEmoji,
  replaceEmoji,
  replaceEmojiWithMap,
  removeEmojiSpaces,
  stripUnicodeSymbols,
  removeEmojiFromArray,
  normalizeText,
  getEmojiRegex,
};

/**
 * @typedef {Object} ProcessFileOptions
 * @property {import("./remover.js").RemoveEmojiOptions} [removeOptions] - Options forwarded to {@link removeEmoji}.
 * @property {boolean} [cleanSpaces=true] - Whether to collapse whitespace left behind by removal on each line.
 */

/**
 * Streams a text file line-by-line, removing emojis, and writes the result
 * to an output file. Suitable for large files since it never loads the
 * entire file into memory.
 * @param {string} inputPath - Path to the source file.
 * @param {string} outputPath - Path to write the cleaned file to.
 * @param {ProcessFileOptions} [options] - Processing options.
 * @returns {Promise<{linesProcessed: number, emojisRemoved: number}>} Summary of the operation.
 *
 * @example
 * await processFile("input.txt", "output.txt");
 */
export function processFile(inputPath, outputPath, options = {}) {
  const { removeOptions = {}, cleanSpaces = true } = options;

  return new Promise((resolve, reject) => {
    const readStream = createReadStream(inputPath, { encoding: "utf8" });
    const writeStream = createWriteStream(outputPath, { encoding: "utf8" });
    const rl = createInterface({ input: readStream, crlfDelay: Infinity });

    let linesProcessed = 0;
    let emojisRemoved = 0;
    let isFirstLine = true;

    readStream.on("error", reject);
    writeStream.on("error", reject);

    rl.on("line", (line) => {
      emojisRemoved += countEmoji(line);
      let cleaned = removeEmoji(line, removeOptions);
      if (cleanSpaces) {
        cleaned = removeEmojiSpaces(cleaned);
      }
      writeStream.write((isFirstLine ? "" : "\n") + cleaned);
      isFirstLine = false;
      linesProcessed += 1;
    });

    rl.on("close", () => {
      writeStream.end(() => resolve({ linesProcessed, emojisRemoved }));
    });
  });
}
