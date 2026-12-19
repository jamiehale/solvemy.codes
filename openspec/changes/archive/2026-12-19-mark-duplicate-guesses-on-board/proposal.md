# Proposal

## Why

Duplicate guesses show only in the puzzle key panel, so the user has to look away from the board to spot them. The board can't just reuse the panel's light red for them: the board already uses that red for the selected letter. Red should mean one thing, a problem, so the selected letter moves to its own color.

## What Changes

- On the board, the cipher box of every pair whose letter has a duplicate guess gets the same light red background as its puzzle key entry, in place of grey.
- The selected letter gets a new color, blue, in both places:
  - Board: the cipher boxes of the selected letter's pairs get a light blue background in place of light red.
  - Puzzle key panel: the selected entry gets a blue border in place of red. It still shows `?`.
- When the selected letter also has a duplicate guess, the board shows blue (the selection wins while it lasts), and the panel shows the blue border on the red background.
- Red now means only "duplicate guess", in both places.
- The `selected.png` and `duplicates.png` visual baselines are regenerated.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `board-display`:
  - "Pairs of the selected letter are marked": the mark changes from light red to light blue.
  - "Filled pairs are shaded": grey also gives way to the duplicate-guess mark.
  - New requirement: pairs with a duplicate guess are flagged.
- `puzzle-key`:
  - "The selected entry is marked": the border changes from red to blue.

## Impact

- `src/components/Pair.tsx`, `Word.tsx`, `Board.tsx`, `Solving.tsx`: pass `duplicateGuesses` down to each pair and pick its cipher box background.
- `src/components/PuzzleKeyPanel.tsx`: selected border color.
- `e2e/board-display.spec.ts`, `e2e/puzzle-key.spec.ts`: color checks for the new marks; `e2e/helpers.ts` gains the blue theme colors.
- `e2e/visual.spec.ts-snapshots/selected-chromium-linux.png` and `duplicates-chromium-linux.png`: regenerated.
- No change to input handling, duplicate detection, or saved data.
