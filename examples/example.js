/**
 * Example usage of emoji-remover.
 * Run with: node examples/example.js
 */

import { writeFileSync, readFileSync } from "node:fs";
import {
  removeEmoji,
  hasEmoji,
  extractEmoji,
  countEmoji,
  replaceEmoji,
  replaceEmojiWithMap,
  removeEmojiSpaces,
  stripUnicodeSymbols,
  normalizeText,
  emojiStats,
  containsOnlyEmoji,
  getEmojiCategory,
  removeEmojiFromArray,
  processFile,
} from "../src/index.js";

console.log("--- removeEmoji ---");
console.log(removeEmoji("Hello 😀 World 🌍"));

console.log("\n--- removeEmoji with type filter ---");
console.log(removeEmoji("🇺🇸 Launch 🚀", { type: "flags" }));

console.log("\n--- hasEmoji ---");
console.log(hasEmoji("Hello 😀"));
console.log(hasEmoji("Hello World"));

console.log("\n--- extractEmoji ---");
console.log(extractEmoji("I love ❤️ JavaScript 🚀"));

console.log("\n--- countEmoji ---");
console.log(countEmoji("😀😀 Hello 🚀"));

console.log("\n--- replaceEmoji ---");
console.log(replaceEmoji("Hello 😀", "[emoji]"));

console.log("\n--- replaceEmojiWithMap ---");
console.log(
  replaceEmojiWithMap("I ❤️ JS 🚀", { "❤️": "love", "🚀": "rocket" }),
);

console.log("\n--- removeEmojiSpaces ---");
console.log(removeEmojiSpaces(removeEmoji("Hello 😀 World")));

console.log("\n--- stripUnicodeSymbols ---");
console.log(stripUnicodeSymbols("Hello ★ ✓ 😀"));

console.log("\n--- normalizeText ---");
console.log(normalizeText("Hello   😀   World"));

console.log("\n--- emojiStats ---");
console.log(emojiStats("😀😀 ❤️ 🚀"));

console.log("\n--- containsOnlyEmoji ---");
console.log(containsOnlyEmoji("😀🚀"));
console.log(containsOnlyEmoji("Hello 😀"));

console.log("\n--- getEmojiCategory ---");
console.log(getEmojiCategory("😀"));
console.log(getEmojiCategory("🇺🇸"));

console.log("\n--- removeEmojiFromArray (batch) ---");
console.log(removeEmojiFromArray(["Hello 😀", "World 🚀"]));

console.log("\n--- processFile (stream processing) ---");
const inputPath = new URL("./sample-input.txt", import.meta.url);
const outputPath = new URL("./sample-output.txt", import.meta.url);
writeFileSync(inputPath, "Hello 😀\nWorld 🚀\nPlain line\n");
const summary = await processFile(inputPath, outputPath);
console.log(summary);
console.log(readFileSync(outputPath, "utf8"));
