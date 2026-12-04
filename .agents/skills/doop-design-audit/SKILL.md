---
name: doop-design-audit
description: Audit and fix Signet Doop designs for clipping, contrast, component drift, missing states, responsive breakage, and documentation mismatch. Use for design audits, audit follow-ups, design-system cleanup, or final QA of the Signet canvas.
---

# Doop Design Audit

Audit the live Doop canvas against Signet's product and semantic design sources, verify findings with both structure and pixels, then fix only confirmed issues. Use this for audit-only reports and audit-plus-fix requests.

## 1. Establish scope and sources

1. Load the `doop-workflow` skill. Follow its page ownership, token, component, review, and multiplayer rules.
2. Call `tools.doop.get_guide({ topic: "doop-instructions" })`, then `tools.doop.get_canvas` for the full page/frame inventory.
3. Read `AGENTS.md`, `DESIGN.md`, [`design/web/web-pages-map.md`](../../../design/web/web-pages-map.md), the relevant parts of `SPECIFICATION.md`, and [`design/doop-frame-map.json`](../../../design/doop-frame-map.json).
4. Read `tools.doop.get_guidelines` for `design-system` and `web-pages`, and `tools.doop.get_tokens` for the target values.
5. Run `git status --short` and record pre-existing changes. Never overwrite unrelated user work.

The sources outrank the canvas. An existing frame is not proof that its colours, actions, states, or naming are correct.

All design work must happen on the Doop canvas. There is no Pen source: `design/client-designs.pen` was removed after the migration, and Pen files must not be recreated or used for new design work.

## 2. Build a fresh inventory from the canvas

Use Doop queries, not memory or a stale map:

- Pages, frame IDs, names, sizes, page ownership, and approval status (`get_canvas`).
- Frames per section/family and the expected breakpoint/theme matrix.
- Component list and component mains (`get_canvas`, `list_components`), plus which frames instance them (`get_frame`).
- Token names, values, themes, and any raw values or unresolved variables in frames (`get_tokens`, `inspect_frame`).
- Prototype targets and broken links (`get_prototype`).
- Approval status and attribution; never infer approval from visual quality.

Correct the frame map only against live evidence if it disagrees with the canvas. Keep the migration report's historical Pen references intact: the Pen file itself was removed after the migration, and those references are a historical record, not an existing design surface. Do not recreate a Pen file.

## 3. Audit in six dimensions

### A. Structure and layout

- Run `inspect_frame` on every product frame in scope and review all `problems`: content past the frame edge, clipped text, overlaps, overflow.
- Check frame fit, dead zones, text wrapping for titles/notes/URLs/buttons, and narrow rows (chips, actions, tabs).
- Native transparent hotspot overlaps are intentional prototype wiring; confirm the pattern before treating them as defects.

### B. Colour and contrast

- Inspect computed colours/fills, not just screenshots. Check both themes and resolved component instances.
- Body/small text targets 4.5:1; large text may use 3:1 only at WCAG large sizes. When in doubt, keep 4.5:1.
- Verify status roles: warning text `--color-warning` vs filled warning `--color-warning-fill`; web destructive `--color-danger-fill` + paper; native destructive `--color-danger` with paper light / `ink-900` dark.
- Flag raw hexes, local palettes, or unresolved variables in product frames.

### C. Components and overrides

- Find detached copies of Button, Text Field, Card, Nav, Chip, Badge, Dialog, and other shared UI.
- Use `<doop-use>` instances for repeatable UI; keep page-specific composition as plain HTML.
- Change the main with `update_component`, not each copy. Audit overrides after a component change.
- Preserve component IDs and instance wiring; do not delete-and-recreate a mostly-good component.

### D. Product actions and states

- Trace every page/dialog to the web map and specification: fields, primary and destructive actions, confirmations, recovery paths.
- Check loading, empty, error, offline, pending, success, sync, signed-out, and revoked states where applicable.
- Check desktop actions have mobile equivalents, and public/read-only pages stay anonymous and non-editable.
- Use realistic long content and state-specific actions, not only happy-path labels.

### E. Responsive behaviour

- Inspect every breakpoint and theme frame in the family, not only Desktop.
- Verify the shell changes shape (sidebar → drawer), dialogs become sheets, cards reflow, and actions stay reachable.
- Check long URLs, multiline notes, tags, banners, toasts, and bottom actions for clipping or hidden content.

### F. Documentation consistency

- Compare the canvas with `DESIGN.md`, the web map, `DESIGN.md` §6 production drift, and the frame map.
- Check canonical page ownership, section/ID naming, token values and roles, component inventory, and responsive rules.
- Update documentation in the same change when semantic rules or page structure change. Do not duplicate the full page inventory into `DESIGN.md`.

## 4. Report findings precisely

Classify each finding:

- **Blocker:** broken core flow, missing required action, broken prototype target, inaccessible primary action, or data exposure.
- **Major:** contrast failure, clipping, missing state, responsive breakage, or systemic detached duplication.
- **Minor:** localized inconsistency, stale caption, stale inventory, or documentation drift.
- **Intentional:** documented exception with its rationale and count.

For each finding record: frame name/ID, stable § and page ID, element/selector where useful, expected source rule, actual evidence, and proposed correction. Separate confirmed findings from hypotheses.

## 5. Fix in verified batches

When fixes are authorized:

1. Fix tokens and shared component mains before their instances.
2. Fix shared states and repeated patterns.
3. Complete page-specific actions, states, and realistic content.
4. Correct responsive layouts and remove clipping; let containers grow.
5. Update semantic docs, the web map, and the frame map.
6. Re-run `inspect_frame` and screenshots on every changed frame.

Prefer the smallest change that satisfies the source rules. Preserve palette, type, page ownership, component IDs, instance overrides, and `data-doop-*` attributes. If one operation fails, inspect the actual structure and repair that group; do not regenerate a whole screen blindly.

## 6. Final gate

Do not declare completion until all applicable checks pass on the live canvas:

- Zero unexplained `inspect_frame` layout problems in scope.
- No clipping, dead zones, overlaps, raw values, or unresolved variables in product frames.
- No unapproved contrast failures; intentional exceptions listed separately with counts.
- No unintended detached duplicates in the audited component families.
- Required actions, states, and responsive variants traced to the sources.
- Prototype targets resolve; `get_prototype` reports no missing targets.
- `DESIGN.md`, the web map, and `design/doop-frame-map.json` match live evidence.
- Screenshots reviewed after the final edits, with structural inspection — not screenshots alone.
- Approval status untouched unless a human explicitly requested `set_frame_approval`; never self-approve.

Report audit counts, remaining exceptions, changed files/frames, and unresolved follow-up. Do not commit or mutate git history unless explicitly asked.
