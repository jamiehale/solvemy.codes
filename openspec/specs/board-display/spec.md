# board-display Specification

## Purpose

Shows the cipher as words of letter pairs, each cipher letter above its current guess, and sets out the page around it.

## Requirements

### Requirement: The cipher is split into words
The board SHALL split the cipher on each space into words and show them in order, wrapping onto new lines as needed. Each word SHALL keep its characters together on one line.

#### Scenario: Two words
- **WHEN** the cipher is `ab cd`
- **THEN** the board shows two words, `AB` and `CD`

### Requirement: Each character is a pair
Each character of a word SHALL show as a pair: the cipher character in an outlined box on top, and below it the guess for that letter, or a blank if it has none. Letters SHALL display in uppercase.

#### Scenario: Letter with a guess
- **GIVEN** the cipher `abc` and the guess `b` = `y`
- **WHEN** the board shows
- **THEN** the pairs read `A` over blank, `B` over `Y`, and `C` over blank

#### Scenario: Repeated letter
- **GIVEN** the cipher `aba` and the guess `a` = `x`
- **WHEN** the board shows
- **THEN** both `A` pairs show `X` below

### Requirement: Non-letters pass through
A character that is not a lowercase letter a–z (a digit or punctuation) SHALL show as itself in both rows of its pair. It SHALL NOT be selectable or take a guess.

#### Scenario: Punctuation
- **WHEN** the cipher is `ab.`
- **THEN** the third pair shows `.` above and `.` below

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

### Requirement: Page layout
Every page SHALL show the heading "solve my . codes" and a "View source on GitHub" corner link to `https://github.com/jamiehale/solvemy.codes` that opens in a new tab. While solving, at widths of 768px and up the board SHALL sit on the left with a vertical rule, and the puzzle key panel on the right; below 768px the puzzle key panel SHALL sit under the board.

#### Scenario: Wide screen
- **GIVEN** a 1024px-wide window
- **WHEN** the user is solving
- **THEN** the puzzle key panel is to the right of the board

#### Scenario: Narrow screen
- **GIVEN** a 390px-wide window
- **WHEN** the user is solving
- **THEN** the puzzle key panel is below the board

#### Scenario: Source link
- **WHEN** any page shows
- **THEN** a corner link to the GitHub repository is shown

### Requirement: The look is locked by visual baselines
The setup form, solving with guesses, a selected letter, duplicate guesses, and the narrow layout SHALL match their committed screenshots. A visual change SHALL update the screenshots on purpose, in the same commit.

#### Scenario: Unchanged rendering
- **WHEN** the visual suite runs against an unchanged app
- **THEN** every screenshot matches its baseline
