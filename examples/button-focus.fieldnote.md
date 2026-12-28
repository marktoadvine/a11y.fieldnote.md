---
schemaVersion: "0.4.0"
component:
  id: button
  platform: web
configurations:
  - id: forced-colors
    name: Forced colors
---

# Button keyboard focus

## Notes

### Keep focus visible

- ID: `focus-indicator`
- Status: `decided`
- Applies to: `forced-colors`

Show a visible outline on keyboard focus in forced colors mode.

## Checks

### Follow keyboard focus

- ID: `focus-check`
- Notes: `focus-indicator`
- Method: `manual`
- Applies to: `forced-colors`

Turn on forced colors. Press Tab to focus the button and check that its outline is visible.
