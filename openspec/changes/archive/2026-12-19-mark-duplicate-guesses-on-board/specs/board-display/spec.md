# Spec Delta

## MODIFIED Requirements

### Requirement: Filled pairs are shaded
The top box of a pair SHALL have a grey background when the bottom row shows something (a guess, or a passed-through non-letter), and no background otherwise. While the pair's letter is selected, the selected mark SHALL take the place of the grey. While the pair's letter has a duplicate guess and is not selected, the duplicate-guess mark SHALL take the place of the grey.

#### Scenario: Shading follows the guess
- **GIVEN** the cipher `ab` and the guess `a` = `x`
- **WHEN** the board shows
- **THEN** the `A` box is grey and the `B` box is not

### Requirement: Pairs of the selected letter are marked
While a cipher letter is selected, the cipher box of every pair for that letter SHALL have a light blue background, and keep its black border. The selected mark SHALL take the place of the duplicate-guess mark. The guess row of those pairs SHALL stay as it is. Pairs of other letters and non-letters SHALL keep their usual background. When no letter is selected, no pair SHALL have a blue background.

#### Scenario: Select by keyboard
- **GIVEN** the cipher `aba`
- **WHEN** the user types `a`
- **THEN** both `A` cipher boxes are light blue and the `B` cipher box has no background
- **AND** every cipher box has a black border

#### Scenario: Select by clicking the puzzle key panel
- **GIVEN** the cipher `ab`
- **WHEN** the user clicks `b` in the puzzle key panel
- **THEN** the `B` cipher box is light blue and the `A` cipher box has no background

#### Scenario: Guess row unchanged
- **GIVEN** the cipher `ab` and the guess `a` = `x`
- **WHEN** the user types `a`
- **THEN** the `A` cipher box is light blue, not grey, and the `A` pair still shows `X` below

#### Scenario: Selected letter with a duplicate guess
- **GIVEN** the cipher `ab` and the guesses `a` = `x` and `b` = `x`
- **WHEN** the user types `a`
- **THEN** the `A` cipher box is light blue and the `B` cipher box is light red

#### Scenario: Setting a guess clears the mark
- **GIVEN** the cipher `ab` and `a` is selected
- **WHEN** the user types `y`
- **THEN** no cipher box is blue, and the `A` box is grey

#### Scenario: Clearing a guess clears the mark
- **GIVEN** the cipher `ab` and `a` is selected
- **WHEN** the user presses Escape
- **THEN** no cipher box has a background

#### Scenario: Selected letter not in the cipher
- **GIVEN** the cipher `ab`
- **WHEN** the user types `z`
- **THEN** no cipher box is blue

## ADDED Requirements

### Requirement: Pairs with a duplicate guess are flagged
While two or more cipher letters share a duplicate guess, the cipher box of every pair for those letters SHALL have a light red background, the same red as a duplicate guess in the puzzle key panel, and keep its black border. The guess row SHALL stay as it is. The flag SHALL go away as soon as the guesses differ.

#### Scenario: Two letters with one guess
- **GIVEN** the cipher `abca` and the guess `a` = `x`
- **WHEN** the user sets `b` = `x`
- **THEN** both `A` cipher boxes and the `B` cipher box are light red, and the `C` cipher box has no background
- **AND** every cipher box has a black border

#### Scenario: Other guesses stay grey
- **GIVEN** the cipher `abc` and the guesses `a` = `x` and `c` = `y`
- **WHEN** the user sets `b` = `x`
- **THEN** the `A` and `B` cipher boxes are light red and the `C` cipher box is grey

#### Scenario: Duplicate resolved
- **GIVEN** the cipher `ab` and the guesses `a` = `x` and `b` = `x`
- **WHEN** the user sets `b` = `y`
- **THEN** no cipher box is red, and both are grey

#### Scenario: Duplicate letter not in the cipher
- **GIVEN** the cipher `ab` and the guess `a` = `x`
- **WHEN** the user sets `z` = `x`
- **THEN** the `A` cipher box is light red and the `B` cipher box has no background
