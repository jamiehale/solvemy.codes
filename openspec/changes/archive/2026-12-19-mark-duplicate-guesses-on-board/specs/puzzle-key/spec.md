# Spec Delta

## MODIFIED Requirements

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
