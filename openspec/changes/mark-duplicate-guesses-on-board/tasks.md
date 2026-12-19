# Tasks

## 1. Blue for the selected letter

- [x] 1.1 Add `'blue-200' | 'blue-400'` to `themeColor`'s names in `e2e/helpers.ts` (drop `'red-400'` if no test uses it after 1.2); verify `npm run build` passes
- [x] 1.2 Update the tests to match `specs/puzzle-key/spec.md` and the selected-letter part of `specs/board-display/spec.md`: in `e2e/puzzle-key.spec.ts`, the selected entry's border is `blue-400`, and add "selected letter with a duplicate guess" (blue border, red background); in `e2e/board-display.spec.ts`, the `pairs of the selected letter are marked` tests expect `blue-200` in place of `red-200`; verify the changed tests fail with `npx playwright test e2e/puzzle-key.spec.ts e2e/board-display.spec.ts`
- [x] 1.3 In `PuzzleKeyPanel`, use `border-blue-400` for the selected entry; in `Pair`, use `bg-blue-200` for a selected cipher box; verify the tests from 1.2 pass

## 2. Duplicate guesses on the board

- [x] 2.1 Add a `pairs with a duplicate guess are flagged` describe block to `e2e/board-display.spec.ts` with the four scenarios from `specs/board-display/spec.md` (two letters with one guess, other guesses stay grey, duplicate resolved, duplicate letter not in the cipher), plus "selected letter with a duplicate guess" in the selected-letter block; check cipher box backgrounds against `themeColor` and that borders stay black; verify the new tests fail
- [x] 2.2 Pass `duplicateGuesses` from `Solving` through `Board` and `Word`; `Word` gives each `Pair` `duplicate={duplicateGuesses.has(letter)}`; `Pair` picks its cipher box background as selected → `bg-blue-200`, else duplicate → `bg-red-200`, else filled → `bg-gray-200`, else none; verify `npx playwright test e2e/board-display.spec.ts e2e/puzzle-key.spec.ts` passes
- [x] 2.3 Run `npx vitest run`, `npm run lint`, `npm run build`, and `npm run test:e2e`; verify all pass

## 3. Visual baselines

- [x] 3.1 Run `npm run test:e2e:docker -- e2e/visual.spec.ts -g "selected letter|duplicate guesses" --update-snapshots=all`; look at the new `selected-chromium-linux.png` (the `P` cipher box light blue, its puzzle key entry with a blue border) and `duplicates-chromium-linux.png` (duplicate letters' cipher boxes light red on the board); confirm in `git status` that no other baseline changed
- [x] 3.2 Run `npm run test:e2e:docker`; verify the whole suite passes

## Workflow follow-up

- Open a PR; it touches `src/`, so the user merges it.
- Archive the change after merge and clean up per `CLAUDE.md`.
