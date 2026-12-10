---
target: specimen pages
total_score: 21
max_score: 36
na_heuristics: 10
p0_count: 0
p1_count: 3
target_identity: "file:/Users/johncowen/Documents/pilotlight/src/specimens/Specimens.stories.tsx"
target_fingerprint: "sha256:0b278fae5aa8d8cf0f7e81505879a13a2a62dbc68adb4e7abe8c6bd8bac326fc"
target_path: /Users/johncowen/Documents/pilotlight/src/specimens/Specimens.stories.tsx
timestamp: 2026-12-08T17-34-29Z
slug: src-specimens-specimens-stories-tsx
---
Method: dual-agent (A: design review · B: detector + browser)

## Design Health Score
| # | Heuristic | Score | Key issue |
|---|---|---|---|
| 1 | Visibility of status | 2 | Overdue and deltas grey; Form submit gives no feedback |
| 2 | Match real world | 3 | Plain copy; council domain pulls toward gov.uk |
| 3 | User control | 2 | Withdraw on every row, loudest text in the row |
| 4 | Consistency | 2 | Nav selected = ink underline, Tabs = ember; pill button vs 2–4px brief |
| 5 | Error prevention | 2 | Destructive action at nav weight; no email format hint |
| 6 | Recognition | 3 | Labels, hints, breadcrumbs present |
| 7 | Flexibility | 1 | Dashboard table has no sort, filter, search or bulk |
| 8 | Aesthetic | 3 | Restrained; article headings oversized |
| 9 | Error recovery | 3 | Behaviour solid; styling reads gov.uk |
| 10 | Help | n/a | Specimen pages |
| Total | | 21/36 | Acceptable |

## Specificity
Overview and Dashboard read as Pilotlight. Form and Article read as GOV.UK Design System in Plex, against the outline's own "not modelled on GOV.UK" principle. Detector: CLI clean; 3 nested-cards on Overview are false positives (specimen tiles).

## Priority issues
- [P1] Page/card relationship inverted and beige: page #f3f0ee (hue ~55°, peach), cards #ffffff. Fix: lighter, lower-chroma, yellower page (~#f7f6f4 or #fafaf9), cards a dirty white (~#f4f3f1) with hairline, fields stay white.
- [P1] Form errors read gov.uk: bold 600 red message above input, 1→2px red border, "There is a problem" summary, "Start now", "Back to…". Fix: message below field, regular weight, small, with icon; 1px border + inset shadow; count-based compact summary; record in decisions.md.
- [P1] Article type rhythm is gov.uk: H1 46–51px lh 1.2, H2 35–38px (2.4× body), lede 20–21px. Fix: H2 24–28px, display line-height ~1.05–1.1, lede 18px subtle, mono/uppercase kicker above H1, hairline-ruled related list.
- [P2] Ember: lighten 600 #c43d17 (5.21:1) to ~#cf4824 (4.56:1). Brand surface uses 700 #a3300f, so it needs re-pointing too. 600 is tied to johncowen.co.uk.
- [P2] Withdraw loudest in each row; rich data not shown (grey deltas, no chart).
- [P3] Two selected-state treatments; pill button shape.

## Personas
Power user: no sort/filter/bulk, overdue not urgent. First-timer: 7 questions, no progress cue. Screen reader: identical "Withdraw" buttons lack row context.

## Minor
Related list indented ~15px; footer misaligned ~24px; field border neutral.600 heavy at rest; brand ramp description stale.

## Questions
Content vs CSS: how much gov.uk survives a technical domain? Cards or hairline-ruled groups? Should the signature be a selection mark or a "lit" moment?
