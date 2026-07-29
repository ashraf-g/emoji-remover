import { describe, it, expect } from "vitest";
import { hasEmoji, containsOnlyEmoji } from "../src/detector.js";

describe("hasEmoji", () => {
  it("detects a single emoji", () => {
    expect(hasEmoji("Hello 😀")).toBe(true);
  });

  it("returns false for plain text", () => {
    expect(hasEmoji("Hello World")).toBe(false);
  });

  it("returns false for empty strings", () => {
    expect(hasEmoji("")).toBe(false);
  });

  it("detects emoji sequences (ZWJ)", () => {
    expect(hasEmoji("👨‍👩‍👧‍👦")).toBe(true);
  });

  it("detects flag emojis", () => {
    expect(hasEmoji("🇺🇸")).toBe(true);
  });

  it("detects emojis with skin tone modifiers", () => {
    expect(hasEmoji("👍🏽")).toBe(true);
  });

  it("is not confused by special characters", () => {
    expect(hasEmoji("100% $ & *")).toBe(false);
  });
});

describe("containsOnlyEmoji", () => {
  it("returns true for a string of only emojis", () => {
    expect(containsOnlyEmoji("😀🚀")).toBe(true);
  });

  it("returns true for emojis separated by whitespace", () => {
    expect(containsOnlyEmoji("😀 🚀")).toBe(true);
  });

  it("returns false when text is mixed with emojis", () => {
    expect(containsOnlyEmoji("Hello 😀")).toBe(false);
  });

  it("returns false for an empty string", () => {
    expect(containsOnlyEmoji("")).toBe(false);
  });

  it("returns false for plain text", () => {
    expect(containsOnlyEmoji("Hello")).toBe(false);
  });
});
