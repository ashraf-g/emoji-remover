# emoji-remover

A lightweight Unicode-aware emoji processing toolkit for JavaScript and Node.js.

Fast, dependency-light utilities to remove, detect, extract, replace, and clean emojis in strings — correctly handling surrogate pairs, ZWJ sequences, flags, and skin tone modifiers.

## Features

- 🧹 **Remove emojis** — strip all emojis, or filter by type (smileys, symbols, flags, skin tones)
- 🔍 **Detect emojis** — check whether a string contains emoji
- 📤 **Extract emojis** — pull every emoji out of a string, in order
- 🔁 **Replace emojis** — swap emojis for custom text, or use a lookup map
- 📊 **Emoji statistics** — total/unique counts and category classification
- 🔤 **Unicode normalization** — clean invisible characters, whitespace, and Unicode forms
- 🖥️ **CLI support** — use it straight from your terminal
- 📦 **Batch processing** — clean arrays of strings or entire files via streams

## Installation

```bash
npm install emoji-remover
```

Requires Node.js 18 or later. Ships as native ES Modules.

## Quick Start

```js
import { removeEmoji, hasEmoji, extractEmoji } from "emoji-remover";

const clean = removeEmoji("Hello 😀");
console.log(clean); // "Hello "

console.log(hasEmoji("Hello 😀")); // true
console.log(extractEmoji("I love ❤️ JavaScript 🚀")); // ["❤️", "🚀"]
```

## API Documentation

### `removeEmoji(text, options?)`

Removes emojis from a string.

**Parameters**

| Name           | Type     | Description                                                          |
| -------------- | -------- | -------------------------------------------------------------------- |
| `text`         | `string` | The text to clean.                                                   |
| `options.type` | `string` | `"all"` (default), `"smileys"`, `"symbols"`, `"flags"`, `"skinTone"` |

**Returns** `string` — the text with matching emojis removed.

```js
removeEmoji("Hello 😀 World 🌍");
// "Hello  World "

removeEmoji("🇺🇸 Launch 🚀", { type: "flags" });
// " Launch 🚀"

removeEmoji("Thumbs 👍🏽 up", { type: "skinTone" });
// "Thumbs 👍 up"
```

### `hasEmoji(text)`

Checks whether a string contains at least one emoji.

**Parameters:** `text: string`
**Returns** `boolean`

```js
hasEmoji("Hello 😀"); // true
hasEmoji("Hello World"); // false
```

### `extractEmoji(text)`

Extracts every emoji from a string, in order of appearance (duplicates included).

**Parameters:** `text: string`
**Returns** `string[]`

```js
extractEmoji("I love ❤️ JavaScript 🚀");
// ["❤️", "🚀"]
```

### `countEmoji(text)`

Counts the total number of emoji occurrences in a string.

**Parameters:** `text: string`
**Returns** `number`

```js
countEmoji("😀😀 Hello 🚀"); // 3
```

### `replaceEmoji(text, replacement)`

Replaces every emoji in a string with a fixed replacement value.

**Parameters**

| Name          | Type     | Description                 |
| ------------- | -------- | --------------------------- |
| `text`        | `string` | The text to process.        |
| `replacement` | `string` | The value to substitute in. |

**Returns** `string`

```js
replaceEmoji("Hello 😀", "[emoji]");
// "Hello [emoji]"
```

### `replaceEmojiWithMap(text, map)`

Replaces emojis using a custom lookup map. Emojis not present in the map are left unchanged.

**Parameters:** `text: string`, `map: Record<string, string>`
**Returns** `string`

```js
replaceEmojiWithMap("I ❤️ JS 🚀", { "❤️": "love", "🚀": "rocket" });
// "I love JS rocket"
```

### `normalizeText(text, options?)`

Normalizes text after emoji processing: applies Unicode normalization (NFC by default), strips invisible/zero-width characters, optionally removes emojis, and collapses whitespace.

**Parameters**

| Name                   | Type      | Description                                  |
| ---------------------- | --------- | -------------------------------------------- |
| `text`                 | `string`  | The text to normalize.                       |
| `options.removeEmojis` | `boolean` | Whether to strip emojis too. Default `true`. |
| `options.form`         | `string`  | Unicode normalization form. Default `"NFC"`. |

**Returns** `string`

```js
normalizeText("Hello   😀   World");
// "Hello World"
```

### `emojiStats(text)`

Generates statistics about the emojis in a string.

**Parameters:** `text: string`
**Returns** `{ total: number, unique: number, emojis: string[] }`

```js
emojiStats("😀😀 ❤️ 🚀");
// { total: 4, unique: 3, emojis: ["😀", "❤️", "🚀"] }
```

### `containsOnlyEmoji(text)`

Checks whether a string consists entirely of emojis (whitespace allowed between them).

**Parameters:** `text: string`
**Returns** `boolean`

```js
containsOnlyEmoji("😀🚀"); // true
containsOnlyEmoji("Hello 😀"); // false
```

### Other utilities

| Function                                | Description                                                                                                 |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `removeEmojiSpaces(text)`               | Collapses redundant whitespace left behind after emoji removal.                                             |
| `stripUnicodeSymbols(text)`             | Removes Unicode "Symbol" category characters (`★`, `✓`, emoji, etc).                                        |
| `getEmojiCategory(emoji)`               | Classifies a single emoji: `smileys`, `people`, `animals`, `food`, `travel`, `objects`, `symbols`, `flags`. |
| `getSupportedCategories()`              | Returns the list of all supported category names.                                                           |
| `removeEmojiFromArray(texts, options?)` | Runs `removeEmoji` + `removeEmojiSpaces` over every string in an array.                                     |
| `processFile(input, output, options?)`  | Streams a text file, removing emojis line-by-line (safe for large files).                                   |

```js
import { removeEmojiFromArray, processFile } from "emoji-remover";

removeEmojiFromArray(["Hello 😀", "World 🚀"]);
// ["Hello", "World"]

await processFile("input.txt", "output.txt");
// { linesProcessed: 120, emojisRemoved: 34 }
```

## CLI Usage

Install globally or use via `npx`:

```bash
npm install -g emoji-remover
```

```bash
emoji-remover remove "Hello 😀"
# Hello

emoji-remover count "Hello 😀🚀"
# 2

emoji-remover extract "Hello 😀"
# 😀

emoji-remover stats "Hello 😀🚀"
# {
#   "total": 2,
#   "unique": 2,
#   "emojis": ["😀", "🚀"]
# }

emoji-remover replace "Hello 😀" "[emoji]"
# Hello [emoji]

emoji-remover file input.txt output.txt
# Processed 120 line(s), removed 34 emoji(s).
```

Flag-style shortcuts are also supported:

```bash
emoji-remover "Hello 😀🚀" --count
emoji-remover "Hello 😀" --extract
emoji-remover "Hello 😀🚀" --stats
emoji-remover "Hello 😀" --replace "[emoji]"
emoji-remover "🇺🇸 Hello" --type flags
```

Run `emoji-remover --help` for the full option list.

## Unicode Support

Emoji are not always a single UTF-16 code unit or even a single code point, so naive string handling breaks easily. emoji-remover is built around Unicode-aware matching (`emoji-regex`, `\p{...}` property escapes, and `Array.from` for code-point-safe iteration) to correctly handle:

- **Unicode code points** — surrogate pairs (e.g. 🚀 = `U+1F680`, two UTF-16 code units) are treated as a single character, never split.
- **Emoji sequences** — multi-codepoint emoji such as `❤️` (heart + variation selector) are matched as one unit.
- **Skin tones** — Fitzpatrick modifiers (`U+1F3FB`–`U+1F3FF`) attached to base emoji (e.g. `👍🏽`) are recognized, and can be stripped independently with `{ type: "skinTone" }`.
- **Flags** — country flags built from regional indicator pairs (e.g. `🇺🇸`) and tag-based flags (e.g. `🏴󠁧󠁢󠁳󠁣󠁴󠁿`) are matched as single emoji.
- **Zero-width joiners (ZWJ)** — composite emoji like `👨‍👩‍👧‍👦` (family) are joined with `U+200D` and are matched/removed as one grapheme, not four separate emoji.

## Performance

emoji-remover uses a single precompiled regular expression pass per operation — no per-character loops, no heavy Unicode database lookups. It processes tens of thousands of emoji-laden lines per second on typical hardware, and `processFile` streams input/output line-by-line so memory usage stays flat regardless of file size.

## Contributing

1. Fork the repository and create a feature branch.
2. Install dependencies: `npm install`.
3. Make your changes with tests covering new behavior.
4. Run the checks: `npm test` and `npm run lint`.
5. Format your code: `npm run format`.
6. Open a pull request describing the change and why it's needed.

Bug reports and feature requests are welcome via GitHub issues.

## License

MIT License. See [LICENSE](./LICENSE) for details.
