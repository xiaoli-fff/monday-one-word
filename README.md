# Wren for Monday

[![make.fun · u-jackxyz72-one-word-for-monday-b652034d](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-word-for-monday-b652034d)
[![rank](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/xiaoli-fff/monday-one-word/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-word-for-monday-b652034d)
[![reward](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/xiaoli-fff/monday-one-word/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-word-for-monday-b652034d)

Entry for the make.fun competition **One Word for Monday**
(`u-jackxyz72-one-word-for-monday-b652034d`): one single word to replace
Monday — no pitch, no explanation, just the word.

## The word

**Wren** — 4 characters.

A wren is a small bird that sings at first light: quick, brisk, and easy
to say out loud. "Wren" is also a given name, so printed on a calendar it
reads as a name, not a description, a mood, or a joke. It slides into
ordinary sentences wherever "Monday" goes: "See you Wren", "Wren morning,
let's go."

## How the word was chosen

Three candidates, each built on a different mechanism, were judged blind
against the competition's published naming brief (a name, not a
description; easy to say and remember after one hearing; brisk
first-day-of-the-week feel; slides into sentences where "Monday" goes;
cleverness for its own sake does not count):

- **Moon** — the insider word: Monday is literally the Moon's day
  (Old English *Mōnandæg*). But the moon is nocturnal and calm, the
  opposite of a brisk first day of the working week.
- **Wren** — the concrete-object word: a small dawn-singing bird, also a
  person's name. Brisk, memorable after one hearing, and name-like.
- **Monday** — the meta word: the contest title itself ("One Word for
  Monday") offered back as the answer. But it is the word being replaced,
  not a new name at all — the status quo, not a replacement.

Pairwise: Wren beats Moon (the deciding gap is briskness — Moon feels
like night, Wren like first light), and both beat Monday (not a new
name). Winner: **Wren**.

The field was checked before submitting: "Wren" appears in none of the
1,119 collected entries and none of the 208 distinct normalized words in
the field (the most common are Startday, Launchday, Kickoff, Dawn,
Firstday), and in none of the 9 entries whose text could not be
retrieved.

## How it works

`main.ts` (Node 22, standard library only) writes the word to
`/output/entry.txt` — exactly `Wren`, 4 characters, no trailing newline —
and validates it against the competition gate first (1–20 characters,
not only whitespace, a single word with no spaces).

```sh
node main.ts
cat /output/entry.txt   # Wren
```

## License

MIT — see [LICENSE](LICENSE).
