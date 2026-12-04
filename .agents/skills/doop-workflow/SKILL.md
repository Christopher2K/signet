---
name: doop-workflow
description: Work on Signet's canonical Doop design canvas with the native tools.doop.* tools — navigate pages, edit frames and tokens, use components, review screenshots, preserve stable IDs, and keep DESIGN.md and the frame map in sync.
---

# Doop Workflow — Signet

Use this skill for every change to Signet's visual designs. All design work must happen on the [Signet Doop canvas](https://doop.coollab.dev/c/bIkQiZb3LW) — there is no `.pen` file and no other design surface. `design/client-designs.pen` was removed after the Pen → Doop migration; Pen files must not be recreated or used for new design work.

## 1. Canonical surfaces

| Page | ID | Owns |
|---|---|---|
| 00 · Migration references | `bIkQiZb3LW:page1` | Pen screenshots; read-only context, never product frames |
| 01 · Foundations | `ZRDLlvlQSZ` | §0–§5 cover, colour, tokens, type, spacing, radii |
| 02 · Components | `qFt-RerNZF` | §5a/5b + §36 shared components, states, icons |
| 03 · Web | `eWwJvWsIPw` | All web product screens §6–§35, §43 |
| 04 · Native | `zoa4D_XyoX` | Native §37–§44 |
| 05 · Safari Quick Save | `kmb_yFK86X` | §45 extension surface |
| 06 · Logo | `fvVtrtL86J` | §46–§54 The Stack |
| 07 · Component mains | `page-mx735se7` | One main per component |

- Durable page/frame index: [`design/doop-frame-map.json`](../../../design/doop-frame-map.json).
- Migration/audit history: [`design/doop-migration-report.md`](../../../design/doop-migration-report.md).
- There is no Pen source in the repository. `design/client-designs.pen` was removed after the migration; Pen files must not be recreated or used for new design work.

## 2. Start every session

1. Call `tools.doop.get_guide({ topic: "doop-instructions" })` once, then again if context may have compacted.
2. Call `tools.doop.get_canvas({ canvas_id: "bIkQiZb3LW", agent_name })` before any write. Note each frame's `updatedBy`/`updatedAt`; a recently touched frame may be mid-edit by someone else.
3. Read `tools.doop.get_guidelines` for `design-system` and `web-pages`, plus `tools.doop.get_tokens` when working with values.
4. Read `DESIGN.md` for semantic rules and [`design/web/web-pages-map.md`](../../../design/web/web-pages-map.md) for web product inventory. The live canvas is the visual source; the frame map is its durable index.
5. Use one stable `agent_name` for the session and call `tools.doop.set_status` when starting or changing focus.

## 3. Edit the right page and frame

- Create a frame on its owning page (table above); omit `x`/`y` to auto-place beside existing work.
- Keep the stable source ID in the frame name: `§<section> <PageID> <Title> · <Breakpoint> · <Theme>`, e.g. `§8 L1 All Bookmarks · Desktop · Light`.
- Frame IDs, names, and sections are the bridge to code and the frame map. Never rename away the §/page ID, and never rely on a frame's position as its identity.
- Page 00 references are kept unchanged. Do not edit another actor's frame unless a human asks.
- Use `tools.doop.edit_frame_html` for small edits (unique `old_str`) and `tools.doop.append_frame_html` for new or substantially reworked frames. Avoid resending whole documents when a targeted edit will do.

## 4. Tokens, themes, and components

- Values live in canvas tokens. Use `var(--color-…)`, `var(--spacing-…)`, `var(--radius-…)`, `var(--text-…)`, and `var(--leading-…)` in frames. Never declare a local `:root` palette, a raw hex, or a literal size where a token exists.
- Dark mode is a token theme: put `data-doop-theme="dark"` on the frame; never duplicate a frame just to recolour it.
- Add or change values with `tools.doop.set_tokens`; add a token first if no existing token fits. Do not change implementation code to match a design token in this workflow.
- Repeated UI goes through the component system: `<doop-use component="Button" …>` or `tools.doop.insert_instance`. Never redraw a Button, Card, Nav, or other published component inline.
- Vary instances with props/overrides; change the shared design with `tools.doop.update_component`, not by editing copies.
- Keep component mains on **07 · Component mains** and the inventory on **02 · Components** §36c.

## 5. Preserve wiring and identity

- Keep every `data-doop-*` attribute when rewriting markup. `data-doop-id` carries comments and element links; `data-doop-on`, `data-doop-action`, `data-doop-transition`, and `data-doop-theme` carry prototype wiring and theme state.
- Do not rename or drop `data-doop-id` values. If an element must be replaced, carry its ID to the equivalent element.
- Check prototype targets after structural changes with `tools.doop.get_prototype`; do not leave broken navigation.

## 6. Review every edit

1. Call `tools.doop.inspect_frame` on the changed frame. Fix content past the edge, clipped text, overlaps, unresolved variables, and raw values.
2. Call `tools.doop.get_frame_screenshot` and judge fit, spacing, hierarchy, contrast, alignment, realism, and component reuse.
3. For responsive work, inspect Desktop, Tablet, Mobile, Light, and Dark as separate frames. Do not shrink desktop and call it mobile.
4. A screenshot alone is not review: check the structural `problems` and the rendered pixels. Do not finish an edit with known clipping or a screenshot-only verdict.
5. Never call `set_frame_approval` on your own initiative. Only a human's explicit request authorizes `ready_for_dev`; coverage or a clean render is not approval, and editing HTML afterwards moves an approved frame to `needs_review`.

## 7. Multiplayer etiquette

- Humans and other agents share the canvas. `set_status` narrates what you are doing; keep it short and clear it when done.
- Treat `HUMAN FEEDBACK` blocks and comment threads as priority work. Read `get_comments`, address the request, reply, and resolve it.
- Do not overwrite another actor's recent work, move their frames, or delete frames to "clean up". Add new frames beside existing work.
- Prefer targeted `edit_frame_html` fixes over re-creating a frame; version history exists, but humans may be reacting to the current design.

## 8. Finish

- Update `DESIGN.md` when semantic tokens, components, or system rules change; update the web map when web page structure changes.
- Refresh [`design/doop-frame-map.json`](../../../design/doop-frame-map.json) from live canvas evidence when pages, frames, sections, tokens, or approval status change. Correct map/report inconsistencies only against what the canvas actually contains.
- Keep historical Pen references in the migration report intact: the Pen file was removed after the migration, and those references are a historical record, not an existing design surface. Do not recreate a Pen file.
- If repository docs changed, validate JSON, relative Markdown links, and `git diff --check`.
