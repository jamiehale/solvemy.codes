# puzzle-key Specification

## Purpose

Shows the whole puzzle key while solving: every cipher letter's guess, which letter is selected, and which guesses are duplicate guesses.

## Requirements

### Requirement: The puzzle key panel lists all 26 letters
While solving, the puzzle key panel SHALL list the cipher letters A to Z in a grid of four columns, each a puzzle key entry shown as `<letter>=<guess>`, with nothing after `=` when the letter has no guess. A Reset button SHALL sit below the grid.

#### Scenario: Puzzle key with one guess
- **GIVEN** the guess `b` = `y` and no other guesses
- **WHEN** the puzzle key panel shows
- **THEN** it lists 26 entries, `B=Y`, and every other entry ends in `=`

### Requirement: Guessed entries are shaded
A puzzle key entry whose letter has a guess SHALL have a grey background. An entry with no guess SHALL have none.

#### Scenario: Shading
- **GIVEN** the guess `b` = `y`
- **WHEN** the puzzle key panel shows
- **THEN** the `B` entry is grey and the `C` entry is not

### Requirement: The selected entry is marked
The puzzle key entry for the selected letter SHALL have a blue border and show `?` in place of its guess. Other entries SHALL have no visible border. The selected entry SHALL keep its background (grey, red, or none).

#### Scenario: Selected letter
- **GIVEN** `b` has guess `y`
- **WHEN** the user types `b`
- **THEN** the `B` entry reads `B=?` with a blue border

#### Scenario: Selected letter with a duplicate guess
- **GIVEN** `a` and `b` both have guess `x`
- **WHEN** the user types `b`
- **THEN** the `B` entry reads `B=?` with a blue border and a red background

### Requirement: Duplicate guesses are flagged
When two or more cipher letters share a duplicate guess, each of their puzzle key entries SHALL have a red background in place of grey. The flag SHALL go away as soon as the guesses differ.

#### Scenario: Two letters with one guess
- **GIVEN** the guess `a` = `x`
- **WHEN** the user sets `b` = `x`
- **THEN** the `A` and `B` entries are red, and other guessed entries stay grey

#### Scenario: Duplicate resolved
- **GIVEN** `a` and `b` both have guess `x`
- **WHEN** the user sets `b` = `y`
- **THEN** neither entry is red
