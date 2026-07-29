import { describe, it, expect } from "vitest";
import {
  removeEmoji,
  replaceEmoji,
  replaceEmojiWithMap,
  removeEmojiSpaces,
  stripUnicodeSymbols,
  removeEmojiFromArray,
} from "../src/remover.js";

describe("removeEmoji", () => {
  it("removes a single emoji", () => {
    expect(removeEmoji("Hello 😀")).toBe("Hello ");
  });

  it("removes multiple emojis", () => {
    expect(removeEmoji("Hello 😀 World 🌍")).toBe("Hello  World ");
  });

  it("removes emoji sequences (ZWJ family emoji)", () => {
    // Family: Man, Woman, Girl, Boy
    const text = "Family 👨‍👩‍👧‍👦 time";
    expect(removeEmoji(text)).toBe("Family  time");
  });

  it("removes flag emojis (regional indicator pairs)", () => {
    expect(removeEmoji("USA 🇺🇸 flag")).toBe("USA  flag");
  });

  it("removes emojis with skin tone modifiers entirely under type=all", () => {
    expect(removeEmoji("Thumbs 👍🏽 up")).toBe("Thumbs  up");
  });

  it("removes only skin tone modifiers when type=skinTone, keeping base emoji", () => {
    expect(removeEmoji("Thumbs 👍🏽 up", { type: "skinTone" })).toBe(
      "Thumbs 👍 up",
    );
  });

  it("removes only flags when type=flags", () => {
    const result = removeEmoji("🇺🇸 Hello 😀", { type: "flags" });
    expect(result).not.toContain("🇺🇸");
    expect(result).toContain("😀");
  });

  it("removes only smileys when type=smileys", () => {
    const result = removeEmoji("😀 rocket 🚀", { type: "smileys" });
    expect(result).not.toContain("😀");
    expect(result).toContain("🚀");
  });

  it("returns text unchanged when there are no emojis", () => {
    expect(removeEmoji("Hello World")).toBe("Hello World");
  });

  it("handles empty strings", () => {
    expect(removeEmoji("")).toBe("");
  });

  it("handles special characters without altering them", () => {
    expect(removeEmoji("Price: $100 & 50% off! 😀")).toBe(
      "Price: $100 & 50% off! ",
    );
  });
});

describe("replaceEmoji", () => {
  it("replaces emojis with custom text", () => {
    expect(replaceEmoji("Hello 😀", "[emoji]")).toBe("Hello [emoji]");
  });

  it("replaces multiple emojis", () => {
    expect(replaceEmoji("😀😀", "X")).toBe("XX");
  });

  it("returns original text when no emojis are present", () => {
    expect(replaceEmoji("Hello", "[emoji]")).toBe("Hello");
  });
});

describe("replaceEmojiWithMap", () => {
  it("replaces mapped emojis with custom values", () => {
    expect(
      replaceEmojiWithMap("I ❤️ JS 🚀", { "❤️": "love", "🚀": "rocket" }),
    ).toBe("I love JS rocket");
  });

  it("leaves unmapped emojis unchanged", () => {
    expect(replaceEmojiWithMap("Hi 😀 🚀", { "🚀": "rocket" })).toBe(
      "Hi 😀 rocket",
    );
  });
});

describe("removeEmojiSpaces", () => {
  it("collapses double spaces left by emoji removal", () => {
    expect(removeEmojiSpaces("Hello  World")).toBe("Hello World");
  });

  it("trims leading and trailing whitespace", () => {
    expect(removeEmojiSpaces("  Hello World  ")).toBe("Hello World");
  });
});

describe("stripUnicodeSymbols", () => {
  it("removes unicode symbol characters and emojis", () => {
    expect(stripUnicodeSymbols("Hello ★ ✓ 😀")).toBe("Hello");
  });

  it("leaves plain text untouched", () => {
    expect(stripUnicodeSymbols("Hello World")).toBe("Hello World");
  });
});

describe("removeEmojiFromArray", () => {
  it("removes emojis from every element and trims each result", () => {
    expect(removeEmojiFromArray(["Hello 😀", "World 🚀"])).toEqual([
      "Hello",
      "World",
    ]);
  });

  it("returns an empty array for non-array input", () => {
    expect(removeEmojiFromArray(null)).toEqual([]);
  });

  it("handles a large batch efficiently", () => {
    const input = Array.from({ length: 1000 }, (_, i) => `Item ${i} 😀`);
    const result = removeEmojiFromArray(input);
    expect(result).toHaveLength(1000);
    expect(result[0]).toBe("Item 0");
    expect(result[999]).toBe("Item 999");
  });
});
