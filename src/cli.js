/**
 * @module cli
 * Command-line interface for emoji-remover.
 */

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

import { removeEmoji, removeEmojiSpaces, replaceEmoji } from "./remover.js";
import { extractEmoji } from "./extractor.js";
import { countEmoji, emojiStats } from "./counter.js";
import { processFile } from "./index.js";

const __dirname = dirname(fileURLToPath(import.meta.url));

const HELP_TEXT = `emoji-remover - fast, Unicode-aware emoji removal toolkit

Usage:
  emoji-remover <command> "<text>" [options]
  emoji-remover "<text>" [--remove|--count|--extract|--stats|--replace <value>]

Commands:
  remove <text>                Remove all emojis from text
  count <text>                 Count emojis in text
  extract <text>                Extract emojis from text (one per line)
  stats <text>                  Print emoji statistics as JSON
  replace <text> <replacement>  Replace emojis with custom text
  file <input> <output>         Remove emojis from a file (streamed)

Options:
  --type <type>          Restrict removal to: all, smileys, symbols, flags, skinTone
  --replace <value>       Replace emojis with <value> instead of removing them
  --count                 Print the emoji count instead of the cleaned text
  --extract                Print extracted emojis instead of the cleaned text
  --stats                  Print emoji statistics as JSON
  -h, --help               Show this help message
  -v, --version             Show the package version
`;

function readVersion() {
  const pkgPath = join(__dirname, "..", "package.json");
  const pkg = JSON.parse(readFileSync(pkgPath, "utf8"));
  return pkg.version;
}

function printExtracted(text) {
  const emojis = extractEmoji(text);
  if (emojis.length > 0) {
    console.log(emojis.join("\n"));
  }
}

function printStats(text) {
  console.log(JSON.stringify(emojiStats(text), null, 2));
}

const KNOWN_COMMANDS = new Set([
  "remove",
  "count",
  "extract",
  "stats",
  "replace",
  "file",
]);

/**
 * Runs the CLI against a raw argv array (excluding the node/script entries).
 * @param {string[]} argv - Command-line arguments.
 * @returns {Promise<number>} Process exit code.
 */
export async function run(argv) {
  const args = [...argv];

  if (args.length === 0 || args.includes("-h") || args.includes("--help")) {
    console.log(HELP_TEXT);
    return 0;
  }

  if (args.includes("-v") || args.includes("--version")) {
    console.log(readVersion());
    return 0;
  }

  const maybeCommand = args[0];

  if (KNOWN_COMMANDS.has(maybeCommand)) {
    const [, ...rest] = args;

    switch (maybeCommand) {
      case "remove": {
        const [text, ...flags] = rest;
        const typeIndex = flags.indexOf("--type");
        const type = typeIndex !== -1 ? flags[typeIndex + 1] : "all";
        console.log(removeEmojiSpaces(removeEmoji(text ?? "", { type })));
        return 0;
      }
      case "count": {
        const [text] = rest;
        console.log(countEmoji(text ?? ""));
        return 0;
      }
      case "extract": {
        const [text] = rest;
        printExtracted(text ?? "");
        return 0;
      }
      case "stats": {
        const [text] = rest;
        printStats(text ?? "");
        return 0;
      }
      case "replace": {
        const [text, replacement] = rest;
        console.log(replaceEmoji(text ?? "", replacement ?? ""));
        return 0;
      }
      case "file": {
        const [input, output] = rest;
        if (!input || !output) {
          console.error("Usage: emoji-remover file <input> <output>");
          return 1;
        }
        const summary = await processFile(input, output);
        console.log(
          `Processed ${summary.linesProcessed} line(s), removed ${summary.emojisRemoved} emoji(s).`,
        );
        return 0;
      }
      default:
        return 1;
    }
  }

  // Flag-style usage: emoji-remover "text" --count|--extract|--stats|--replace <value>
  const text = args[0];
  const flags = args.slice(1);

  if (flags.includes("--count")) {
    console.log(countEmoji(text));
    return 0;
  }

  if (flags.includes("--extract")) {
    printExtracted(text);
    return 0;
  }

  if (flags.includes("--stats")) {
    printStats(text);
    return 0;
  }

  const replaceIndex = flags.indexOf("--replace");
  if (replaceIndex !== -1) {
    const replacement = flags[replaceIndex + 1] ?? "";
    console.log(replaceEmoji(text, replacement));
    return 0;
  }

  const typeIndex = flags.indexOf("--type");
  const type = typeIndex !== -1 ? flags[typeIndex + 1] : "all";
  console.log(removeEmojiSpaces(removeEmoji(text, { type })));
  return 0;
}
