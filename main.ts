// monday-one-word — entry for "One Word for Monday"
// (make.fun competition u-jackxyz72-one-word-for-monday-b652034d)
//
// One word stands in for Monday. The program's only job is to place that
// word, byte for byte and with nothing extra, into /output/entry.txt —
// no pitch, no explanation, no trailing newline — so it clears the gate:
// UTF-8 text of 1 to 20 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The word itself. "Wren" won a blind pairwise round against the published
// naming brief (see README.md): a wren sings at first light, so the word
// feels quick and brisk; it is also a given name, so on a calendar it
// reads as a name rather than a description, a mood, or a joke.
const ENTRY_WORD = "Wren";

interface EntrySpec {
  word: string;
  outputPath: string;
  minLength: number;
  maxLength: number;
}

const SPEC: EntrySpec = {
  word: ENTRY_WORD,
  outputPath: "/output/entry.txt",
  minLength: 1,
  maxLength: 20,
};

class MondayWordEntry {
  readonly #spec: EntrySpec;

  constructor(spec: EntrySpec) {
    this.#spec = spec;
  }

  // Every way the word could fail the gate, as a list of problems.
  // An empty list means the word is a valid entry.
  problems(): string[] {
    const { word, minLength, maxLength } = this.#spec;
    const found: string[] = [];
    if (word.length < minLength || word.length > maxLength) {
      found.push(`length ${word.length} is outside ${minLength}-${maxLength}`);
    }
    if (word.trim().length === 0) {
      found.push("word is only whitespace");
    }
    if (/\s/.test(word)) {
      found.push("word contains whitespace");
    }
    return found;
  }

  write(): void {
    const faults = this.problems();
    if (faults.length > 0) {
      throw new Error(
        `Entry word ${JSON.stringify(this.#spec.word)} is invalid: ${faults.join("; ")}`,
      );
    }
    mkdirSync(dirname(this.#spec.outputPath), { recursive: true });
    writeFileSync(this.#spec.outputPath, this.#spec.word, "utf8");
  }

  describe(): string {
    return `${JSON.stringify(this.#spec.word)} (${this.#spec.word.length} chars)`;
  }
}

const entry = new MondayWordEntry(SPEC);
entry.write();
console.log(`Wrote ${entry.describe()} to ${SPEC.outputPath}`);
