import { mkdirSync, writeFileSync } from "node:fs";

const TEXT =
  "Ctrl-Alt-Delete — their breakup ballad 'It Was Never You, It Was the Driver' has 40 million streams and zero live shows.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate guard: the sealed scorer requires UTF-8 text of 1-200 characters,
// a single line, not only white space, with no control characters.
if (TEXT.length < 1 || TEXT.length > 200) {
  throw new Error(`entry must be 1-200 characters, got ${TEXT.length}`);
}
if (TEXT.trim().length === 0 || TEXT.includes("\n")) {
  throw new Error("entry must be a single non-empty line");
}
if (/[\u0000-\u001f\u007f]/.test(TEXT)) {
  throw new Error("entry contains control characters");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, TEXT, "utf8");
console.log(`saved ${TEXT.length} characters to entry.txt`);
