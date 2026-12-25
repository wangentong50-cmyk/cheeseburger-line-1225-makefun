import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Toast soft plain bun; smash 45g beef thin on griddle, salt-pepper, flip once, melt American cheese, add 2 pickles, diced onion, ketchup-mustard; wrap 30s.";

const MAX_CHARS = 160;
const REQUIRED = [
  "bun",
  "beef",
  "american cheese",
  "pickles",
  "diced onion",
  "ketchup",
  "mustard",
];

function validate(text: string): void {
  if (text.length < 1 || text.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${text.length}`);
  }
  if (text.trim().length === 0) throw new Error("entry must not be only whitespace");
  if (/[\r\n]/.test(text)) throw new Error("entry must be a single line");
  for (const word of REQUIRED) {
    if (!text.toLowerCase().includes(word)) throw new Error(`entry must mention ${word}`);
  }
}

validate(entry);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
