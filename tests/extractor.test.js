import { describe, it, expect } from "vitest";
import { extractEmoji } from "../src/extractor.js";

describe("extractEmoji", () => {
  it("extracts multiple emojis in order", () => {
    expect(extractEmoji("I love ❤️ JavaScript 🚀")).toEqual(["❤️", "🚀"]);
  });

  it("returns an empty array when there are no emojis", () => {
    expect(extractEmoji("Hello World")).toEqual([]);
  });

  it("returns an empty array for an empty string", () => {
    expect(extractEmoji("")).toEqual([]);
  });

  it("extracts ZWJ emoji sequences as single entries", () => {
    const result = extractEmoji("👨‍👩‍👧‍👦 family");
    expect(result).toEqual(["👨‍👩‍👧‍👦"]);
  });

  it("extracts flag emojis as single entries", () => {
    const result = extractEmoji("🇺🇸🇬🇧");
    expect(result).toEqual(["🇺🇸", "🇬🇧"]);
  });

  it("extracts emojis with skin tone modifiers intact", () => {
    const result = extractEmoji("👍🏽");
    expect(result).toEqual(["👍🏽"]);
  });

  it("preserves duplicates", () => {
    expect(extractEmoji("😀😀🚀")).toEqual(["😀", "😀", "🚀"]);
  });
});
