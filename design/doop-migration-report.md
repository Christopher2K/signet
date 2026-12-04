# Signet Pen → Doop migration — close-out audit

**Verdict: PASS**
Canvas: [Signet · bIkQiZb3LW](https://doop.coollab.dev/c/bIkQiZb3LW) · Prototype: https://doop.coollab.dev/c/bIkQiZb3LW/proto
Audited: 2026-12-03 · Auditor: `review-audit` (independent re-audit) · Source of truth at audit time: `design/client-designs.pen` §0–§54, `DESIGN.md`, `design/web/web-pages-map.md`

> **Historical record.** This audit was completed before the Pen file was removed. `design/client-designs.pen` no longer exists; the Pen references below are provenance for the completed migration only, not an existing design source. All design work happens on the Doop canvas, and Pen files must not be recreated.

The migration is complete as a visual, editable Doop translation of the Pen design system and product
screens. Every Pen section §0–§54 has editable frame coverage, all 284 frames are drafts, and no
frame is approved. Remaining warnings are accepted follow-up (component consolidation) or
source/documented drift, not migration defects.

---

## 1. What this pass changed

One consistency fix, scoped to **light web** destructive buttons:

- 18 light web frames, 24 `Button` instances: `variant="destructive"` → `variant="destructive-deep"`.
- All other props (id, label, size, weight, full-width, slots) preserved.
- Dark web frames already used `destructive-deep` and are unchanged.
- Native destructive buttons are untouched (they intentionally keep `--color-danger`).

Why: a theme flip on a light frame could resolve `--color-danger` to the dark native salmon
`#F97066`. `destructive-deep` pins `--color-danger-fill` `#B42318` with `--color-on-danger-fill`
paper in **both** themes, so light visuals stay `#B42318` + paper (6.13:1) and flips cannot revert.

| Frame | Instances |
|---|---|
| B2 · Edit Bookmark — Desktop/Tablet/Mobile · Light | 3 |
| D1 · Delete Bookmark — Desktop/Tablet/Mobile · Light | 3 |
| L2 · Folder — Desktop/Tablet/Mobile · Light | 3 |
| D2 · Delete Folder — Desktop/Tablet/Mobile · Light | 3 |
| S3 · Links — Desktop/Tablet/Mobile · Light | 9 (3 each) |
| D4 · Share — Desktop/Tablet/Mobile · Light | 3 |
| **Total** | **18 frames / 24 instances** |

Post-fix: all 18 frames re-inspected with `inspect_frame` — 0 problems; every web destructive instance
now reads `destructive-deep`; D1 light renders `rgb(180,35,24)` fill with paper label.

---

## 2. Canvas inventory

| Page | URL | Frames |
|---|---|---|
| 00 · Migration references | https://doop.coollab.dev/c/bIkQiZb3LW?page=bIkQiZb3LW%3Apage1 | 10 |
| 01 · Foundations | https://doop.coollab.dev/c/bIkQiZb3LW?page=ZRDLlvlQSZ | 5 |
| 02 · Components | https://doop.coollab.dev/c/bIkQiZb3LW?page=qFt-RerNZF | 5 |
| 03 · Web | https://doop.coollab.dev/c/bIkQiZb3LW?page=eWwJvWsIPw | 182 |
| 04 · Native | https://doop.coollab.dev/c/bIkQiZb3LW?page=zoa4D_XyoX | 44 |
| 05 · Safari Quick Save | https://doop.coollab.dev/c/bIkQiZb3LW?page=kmb_yFK86X | 8 |
| 06 · Logo | https://doop.coollab.dev/c/bIkQiZb3LW?page=fvVtrtL86J | 9 |
| 07 · Component mains | https://doop.coollab.dev/c/bIkQiZb3LW?page=page-mx735se7 | 21 |
| **Total** | | **284** |

- **Product frames:** 234 (182 web + 44 native + 8 Safari).
- **Design-system frames:** 40 (5 foundations + 5 component sheets + 9 logo + 21 component mains).
- **Reference frames:** 10 (screenshot-only Pen references on page 00 — intentionally not editable product frames).
- **Components:** 21, with 21 mains on **07 · Component mains**; every component main exists and matches a component definition 1:1.
- **Tokens:** 111, including the 12 new source-metric line-height tokens `--leading-px-13/16/17/18/19/20/22/24/26/38/42/62`.
- **Fonts:** 1 uploaded family, Space Mono 400 + 700. **Themes:** dark. **Style guides:** 2 (`design-system`, `web-pages`).
- **Prototype:** 78 interactions, 0 broken targets. Web flow starts explicitly on `YxEgof6WTJ` (A1 Login Desktop Light); Native flow starts on `qrO843iwBa` (A1 Login Light).

---

## 3. §0–§54 coverage

All 55 sections are covered by editable frames (253 editable frames map to Pen sections; the remaining
31 are 21 component mains + 10 screenshot references). A2 is covered twice as the source does:
§7 web (6 frames) and §38 native (2 frames).

| Section | Title | Editable frames | Pen id |
|---|---|---|---|
| §0 | Cover — Ink & Amber | 1 | mApjQ |
| §1 | Color Scales | 1 | G5z73D |
| §2 | Light / Dark Tokens | 1 | mtl7O |
| §3 | Typography — Space Mono | 1 | YYynH |
| §4 | Spacing & Radii | 1 | jd3QR |
| §5 | Button + Bookmark Card (5a/5b) | 2 | H6jw09 |
| §6 | A1 Login (web) | 6 | VXf93 |
| §7 | A2 Create account (web) | 6 | cSPor |
| §8 | L1 All Bookmarks | 6 | JuEeA |
| §9 | B1 New Bookmark | 6 | TYndo |
| §10 | B2 Edit Bookmark | 6 | N6gQJe |
| §11 | L2 Folder | 6 | TmGm8 |
| §12 | F1 New Folder | 6 | ZYvVz |
| §13 | D2 Delete Folder | 6 | uihkU |
| §14 | L3 Search Results | 6 | awR1G |
| §15 | L4 Tag Browse | 6 | BSFEk |
| §16 | L5 Unfiled | 6 | wxjND |
| §17 | E1 Empty Library | 6 | JdoOv |
| §18 | E2 Empty folder | 6 | E2JzuH |
| §19 | E3 No Results | 6 | Lbxvq |
| §20 | S1 Account & Session | 6 | IzDVV |
| §21 | S2 Data | 6 | r9uzp |
| §22 | S3 Public Links | 6 | i1ti5 |
| §23 | D4 Public Link | 6 | mUDRh |
| §24 | D1 Delete Bookmark | 6 | lBLAu |
| §25 | D3 Already Saved | 6 | A9GTs |
| §26 | D5 Import | 6 | JkaQw |
| §27 | P1 Public Bookmark | 6 | jzbgO |
| §28 | P2 Public Folder | 6 | OgcsL |
| §29 | P3 Link revoked | 6 | nkjYC |
| §30 | P4 Not Found | 6 | Ozqe6 |
| §31 | E4 Loading | 6 | QsFiG |
| §32 | E5 Error | 6 | h35xN |
| §33 | E6 Offline | 6 | GVzQg |
| §34 | E7 Sync Status | 6 | cANpT |
| §35 | E8 No Tags | 6 | fq5mP |
| §36 | Shared States & Component Inventory (36a/b/c) | 3 | V4X15 |
| §37 | Native A1 Login | 2 | R1otS |
| §38 | Native A2 Create account | 2 | s2Tm4J |
| §39 | Native L1 Library & Account | 6 | RcLY9 |
| §40 | Native Server unavailable | 2 | YV4VF |
| §41 | Native Bookmark CRUD | 15 | qSiZt |
| §42 | Native Animated Launch | 9 | — (no explicit Source comment; see follow-up) |
| §43 | M1 Marketing Landing | 2 (1440 + 390) | YROcC |
| §44 | Native Navigation Bars | 8 | qcZbe |
| §45 | Safari iOS Quick Save | 8 | FHJnp |
| §46 | Logo — The Stack | 1 | mXbpt |
| §47 | Logo — Optical masters | 1 | k9FnUx |
| §48 | Logo — Colour | 1 | chNlA |
| §49 | Logo — Scaling | 1 | z5O6XB |
| §50 | Logo — Lockups | 1 | ZPg4o |
| §51 | Logo — Clear space & minimum size | 1 | UalGj |
| §52 | Logo — App icons & favicons | 1 | UTjLb |
| §53 | Logo — Misuse | 1 | nv5n3 |
| §54 | Logo — In use | 1 | zMRJc |

Web coverage is 30 page/dialog/state families × 6 breakpoint-theme frames + M1 × 2 = 182, exactly the
web map inventory (A1, A2, L1–L5, B1, B2, D1–D5, F1, S1–S3, E1–E8, P1–P4, M1).

---

## 4. Full QA evidence

### Structure and integrity

| Check | Result |
|---|---|
| `inspect_frame` on all product frames | 234/234 run |
| Web + Safari problems | **0** across 190 frames |
| Native problems | Only transparent prototype hotspots (overlap reports) and compact-row title ellipsis — both intentional |
| Duplicate HTML (normalised, all 284 frames) | **0** duplicate groups |
| Frame overlap (same page, rect intersection) | **0** pairs |
| Duplicate DOM ids / `data-doop-id` within frames | **0** |
| Dead comment element ids (`get_comments`) | 0 comments, nothing dangling |
| Missing prototype targets | **0 of 78** |
| Screenshot-only product frames | **0** (only the 10 page-00 references carry images) |
| Non-draft approvals | **0** (284/284 draft) |
| Raw hex colours in product frames | **0** |
| Literal `font-size:15px` in product frames | **0** |
| Literal `px` line-heights in product frames | **0** (all use `--leading-*` / `--leading-px-*`) |
| Unresolved CSS vars in product frames | **0** |
| Font families in product frames | Space Mono 400/700 only |
| System page | **07 · Component mains**, 21 mains for 21 components |

### Destructive and status contrast

| Role | Fill / label | Ratio |
|---|---|---|
| Web destructive-deep (both themes) | `#B42318` / paper `#FDF6EE` | **6.13:1** |
| Native destructive light | `#B42318` / paper | 6.13:1 |
| Native destructive dark | `#F97066` / ink-900 `#1C1510` | **6.47:1** |
| Warning toast/badge fill | `#8A5E00` / paper | **5.32:1** |
| Dark warning text | `#F2C14E` / ink | 8.85:1 |

§36b uses `--color-warning-fill` (#8A5E00) for the filled warning toast; `--color-warning` remains the
non-text status dot. §5a prints the same ratios and shows both destructive variants side by side.

### §2 dark labels

Dark panel labels compute `rgb(253,246,238)` (paper) on `rgb(46,38,32)` (ink) = 13.85:1. The panel uses
`data-doop-theme="dark"` on its section so swatches resolve through the same tokens as the light panel.

### M1

Light-only as in the Pen source: Desktop 1440 × 3323 and Mobile 390 × 5775. Mobile footer stacks the
Brand Lockup, tagline, GitHub / Self-host links, rule and closing line; `inspect_frame` reports 0
problems at 390px. No Marketing dark frame exists, matching §43.

### Native expanded title

`Chrome · Library expanded · Light` shows the 32/700 “Library” large title with the trailing Display
ellipsis and New Bookmark toolbar action; collapsed and modal bars are separate frames.

### Web auth links

All 12 auth frames carry one cross-link each: A1 → A2 “Create account” (6) and A2 → A1 “Log in” (6),
at Desktop/Tablet/Mobile in Light and Dark, wired with push transitions. Verified in `get_prototype`
and in frame HTML (`data-doop-on="click"` on the link).

### Artwork

Bookmark Artwork main renders the official Phosphor Image glyph on `--color-surface-alt`, and web L1
cards use it as the empty-state artwork tile.

### Screenshots reviewed

`§2 Light / Dark Tokens`, `§5a Button — variants & states`, `D1 · Delete Bookmark — Desktop · Light`,
`S3 · Links — Desktop · Light`, `L1 · All Bookmarks — Desktop · Light`, `L1 · All Bookmarks — Desktop · Dark`,
`M1 · Marketing Landing — Desktop 1440 · Light`, `M1 · Marketing Landing — Mobile 390 · Light`,
`Chrome · Library expanded · Light`, `L1 Library · Medium cards · Light`, `Bookmark Artwork`.
All render with no clipping, dead zones, or contrast failures.

---

## 5. Warnings and accepted follow-up

Accepted (do not block the visual migration):

1. **Component consolidation.** Local composition families (Settings Nav, Public Header, page shells,
   dialog bodies) are still inline in frames rather than instances of shared components.
2. **Unused Dialog component.** A Dialog component main exists, but dialogs are composed locally from
   the Pen source; no frame instances it.
3. **Undrawn source states.** Pen states that were never drawn remain undrawn; they are documented
   source gaps, not migration defects.
4. **§42 source comment.** The nine Launch frames have no explicit `Source:` comment pointing at Pen
   §42; coverage is by content and DESIGN.md §3.7.
5. **Reference and specimen exceptions.** Page-00 references use Inter only as screenshot context;
   §53 Misuse deliberately renders Georgia as a forbidden-font example; component mains keep literal
   px line-heights as metrics specimens. None are product frames.

No new migration defects were found.

---

## 6. Approval status

- **284 / 284 frames: `draft`.** `approval` is null on every frame.
- **0 `ready_for_dev`, 0 `needs_review`.** No frame was approved, moved to review, or otherwise
  re-statused by this audit.
- The 18 edited frames remain `draft`; their `updatedBy` is now `review-audit`, all other frames keep
  their prior attribution.

---

## 7. Artifacts

- This report: `design/doop-migration-report.md`
- Machine-readable inventory: `design/doop-frame-map.json` (canvas/pages/URLs, tokens, components,
  55-section coverage, all 284 frames with Pen section + Pen id, prototype summary, audit results,
  accepted follow-up)
- Canvas: https://doop.coollab.dev/c/bIkQiZb3LW
- Prototype: https://doop.coollab.dev/c/bIkQiZb3LW/proto

No Pen file, API code, or other repository file was modified; no frames were approved.
