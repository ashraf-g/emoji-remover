import { describe, it, expect } from "vitest";
import { countEmoji, emojiStats } from "../src/counter.js";
import { normalizeText } from "../src/normalizer.js";
import { getEmojiCategory, getSupportedCategories } from "../src/categories.js";

describe("countEmoji", () => {
  it("counts multiple emoji occurrences", () => {
    expect(countEmoji("😀😀 Hello 🚀")).toBe(3);
  });

  it("returns 0 for plain text", () => {
    expect(countEmoji("Hello World")).toBe(0);
  });

  it("returns 0 for an empty string", () => {
    expect(countEmoji("")).toBe(0);
  });

  it("counts efficiently over large text", () => {
    const largeText = "Hello 😀 ".repeat(10000);
    const start = performance.now();
    const count = countEmoji(largeText);
    const duration = performance.now() - start;
    expect(count).toBe(10000);
    expect(duration).toBeLessThan(1000);
  });
});

describe("emojiStats", () => {
  it("reports total, unique count, and unique emoji list", () => {
    expect(emojiStats("😀😀 ❤️ 🚀")).toEqual({
      total: 4,
      unique: 3,
      emojis: ["😀", "❤️", "🚀"],
    });
  });

  it("returns zeroed stats for plain text", () => {
    expect(emojiStats("Hello World")).toEqual({
      total: 0,
      unique: 0,
      emojis: [],
    });
  });
});

describe("normalizeText", () => {
  it("collapses whitespace and removes emojis by default", () => {
    expect(normalizeText("Hello   😀   World")).toBe("Hello World");
  });

  it("removes zero-width characters", () => {
    expect(normalizeText("Hel​lo‍ Wor⁠ld")).toBe("Hello World");
  });

  it("normalizes Unicode forms (NFD -> NFC)", () => {
    const decomposed = "é"; // é as e + combining acute accent
    expect(normalizeText(decomposed)).toBe("é");
  });

  it("can keep emojis when removeEmojis is false", () => {
    expect(normalizeText("Hello   😀   World", { removeEmojis: false })).toBe(
      "Hello 😀 World",
    );
  });

  it("handles empty strings", () => {
    expect(normalizeText("")).toBe("");
  });
});

describe("getEmojiCategory", () => {
  it("classifies smiley faces", () => {
    expect(getEmojiCategory("😀")).toBe("smileys");
  });

  it("classifies flags", () => {
    expect(getEmojiCategory("🇺🇸")).toBe("flags");
  });

  it("classifies animals", () => {
    expect(getEmojiCategory("🐶")).toBe("animals");
  });

  it("classifies food", () => {
    expect(getEmojiCategory("🍕")).toBe("food");
  });

  it("classifies travel", () => {
    expect(getEmojiCategory("🚀")).toBe("travel");
  });

  it("returns uncategorized for non-emoji input", () => {
    expect(getEmojiCategory("A")).toBe("uncategorized");
  });
});

describe("getSupportedCategories", () => {
  it("returns all documented categories", () => {
    expect(getSupportedCategories()).toEqual([
      "smileys",
      "people",
      "animals",
      "food",
      "travel",
      "objects",
      "symbols",
      "flags",
    ]);
  });
});
