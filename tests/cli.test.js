import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { mkdtempSync, writeFileSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { run } from "../src/cli.js";
import { processFile } from "../src/index.js";

describe("CLI", () => {
  let logSpy;

  beforeEach(() => {
    logSpy = vi.spyOn(console, "log").mockImplementation(() => {});
  });

  afterEach(() => {
    logSpy.mockRestore();
  });

  it("remove command strips emojis", async () => {
    await run(["remove", "Hello 😀"]);
    expect(logSpy).toHaveBeenCalledWith("Hello");
  });

  it("count command prints the emoji count", async () => {
    await run(["count", "Hello 😀🚀"]);
    expect(logSpy).toHaveBeenCalledWith(2);
  });

  it("extract command prints extracted emojis", async () => {
    await run(["extract", "Hello 😀"]);
    expect(logSpy).toHaveBeenCalledWith("😀");
  });

  it("stats command prints JSON statistics", async () => {
    await run(["stats", "😀😀 🚀"]);
    const output = logSpy.mock.calls[0][0];
    const parsed = JSON.parse(output);
    expect(parsed).toEqual({ total: 3, unique: 2, emojis: ["😀", "🚀"] });
  });

  it("replace command substitutes custom text", async () => {
    await run(["replace", "Hello 😀", "[emoji]"]);
    expect(logSpy).toHaveBeenCalledWith("Hello [emoji]");
  });

  it("supports --count flag-style usage", async () => {
    await run(["Hello 😀🚀", "--count"]);
    expect(logSpy).toHaveBeenCalledWith(2);
  });

  it("supports --replace flag-style usage", async () => {
    await run(["Hello 😀", "--replace", "[emoji]"]);
    expect(logSpy).toHaveBeenCalledWith("Hello [emoji]");
  });

  it("prints help text with --help", async () => {
    await run(["--help"]);
    expect(logSpy).toHaveBeenCalled();
    expect(logSpy.mock.calls[0][0]).toContain("emoji-remover");
  });

  it("prints version with --version", async () => {
    await run(["--version"]);
    expect(logSpy).toHaveBeenCalled();
    expect(logSpy.mock.calls[0][0]).toMatch(/^\d+\.\d+\.\d+$/);
  });
});

describe("processFile (stream processing)", () => {
  let dir;

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), "emoji-remover-test-"));
  });

  afterEach(() => {
    rmSync(dir, { recursive: true, force: true });
  });

  it("removes emojis from a file line-by-line", async () => {
    const input = join(dir, "input.txt");
    const output = join(dir, "output.txt");
    writeFileSync(input, "Hello 😀\nWorld 🚀\nNo emoji here\n");

    const summary = await processFile(input, output);

    expect(summary.linesProcessed).toBe(3);
    expect(summary.emojisRemoved).toBe(2);

    const result = readFileSync(output, "utf8");
    expect(result).toBe("Hello\nWorld\nNo emoji here");
  });

  it("handles large text files efficiently", async () => {
    const input = join(dir, "large.txt");
    const output = join(dir, "large-out.txt");
    const lines = Array.from(
      { length: 5000 },
      (_, i) => `Line ${i} 😀 text 🚀`,
    );
    writeFileSync(input, lines.join("\n"));

    const start = performance.now();
    const summary = await processFile(input, output);
    const duration = performance.now() - start;

    expect(summary.linesProcessed).toBe(5000);
    expect(summary.emojisRemoved).toBe(10000);
    expect(duration).toBeLessThan(5000);
  });
});
