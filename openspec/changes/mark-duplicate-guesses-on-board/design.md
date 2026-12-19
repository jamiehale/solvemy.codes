# Design

## Context

`Solving` already gets `duplicateGuesses` (a `Set` of cipher letters) from `usePuzzleKey` and hands it only to `PuzzleKeyPanel`. `Pair` picks the cipher box background in one expression: selected → `bg-red-200`, filled → `bg-gray-200`, else none. `PuzzleKeyPanel` marks the selected entry with `border-red-400`.

## Goals / Non-Goals

**Goals:**
- Show duplicate guesses on the board with the least code, and keep each color to one meaning.

**Non-Goals:**
- Changing how duplicate guesses are found.
- Marking the guess row of a pair.
- Tidying how `PuzzleKeyPanel` stacks its two background classes.

## Decisions

- **Blue for the selected letter: `blue-200` background on the board, `blue-400` border in the panel.** These mirror the `red-200` / `red-400` pair they replace, so contrast against white and grey stays about the same. Red keeps only the "duplicate guess" meaning. Alternatives were a thicker red border on the board (a 1px red border was already tried and found too faint) or a new color for duplicates (leaves red meaning two things); the user chose blue for selection.
- **Pass a `duplicate` boolean to `Pair`, the same way `selected` is passed.** `Solving` → `Board` → `Word` pass `duplicateGuesses` down; `Word` turns it into `duplicate={duplicateGuesses.has(letter)}`. `Pair` stays dumb and only maps flags to classes.
- **One background expression in `Pair`: selected → blue, else duplicate → red, else filled → grey, else none.** Keeping the order in one place makes the precedence plain and avoids two `bg-*` classes fighting. Selected wins over duplicate because the selection is short-lived and is what the user is acting on; the red comes back as soon as the selection clears.
- **The panel keeps its background under the selected border.** Only the border color changes, so a selected duplicate still shows red there.

## Risks / Trade-offs

- [The visual suite may not notice small color changes: a few cipher boxes can be under the 1% `maxDiffPixelRatio`] → Regenerate `selected.png` and `duplicates.png` with `--update-snapshots=all`, look at them, and rely on the e2e color tests for behavior.
- [While a duplicate letter is selected, its board pairs don't show red] → Accepted; the panel still shows it, and red returns when the selection clears.
