---
target: specimen pages vs character brief
total_score: 22
max_score: 36
na_heuristics: 10
p0_count: 0
p1_count: 4
target_identity: "file:/Users/johncowen/Documents/pilotlight/src/specimens/Specimens.stories.tsx"
target_fingerprint: "sha256:6af13acf8ffd0c336c90dd8ab0b0999dd8f28169682b48bcec36a2611f7134c1"
target_path: /Users/johncowen/Documents/pilotlight/src/specimens/Specimens.stories.tsx
timestamp: 2026-12-07T20-13-16Z
slug: src-specimens-specimens-stories-tsx
---
# Critique: specimen pages vs. character of the default theme

Method: dual-agent (A: design review · B: detector + browser overlay)

| # | Heuristic | Score |
|---|---|---|
| 1 | Visibility of system status | 2 |
| 2 | Match system / real world | 3 |
| 3 | User control and freedom | 3 |
| 4 | Consistency and standards | 2 |
| 5 | Error prevention | 2 |
| 6 | Recognition over recall | 3 |
| 7 | Flexibility and efficiency | 2 |
| 8 | Aesthetic and minimalist | 2 |
| 9 | Error recovery | 3 |
| 10 | Help and documentation | n/a |
| Total | | 22/36 (Acceptable) |

Verdict: half authored, half generic. Warm neutrals, Plex and 2px controls are on-brief; ember overuse, bold untracked headings, no motion and GOV.UK idioms make it generic.

## Priority issues
- [P1] Ember overspent and ambiguous: secondary/tertiary buttons, tabs, checkbox/radio/switch, focus and destructive confirm all ember. Fix: remap action.secondary/tertiary and selected states to ink/neutral; ember for primary fill plus one signature; add danger Button variant.
- [P1] Heavy, untracked headings: all 700, letter-spacing normal, no tokens. Fix: letter-spacing tokens; headings, card/dialog/alert titles to semibold.
- [P1] No motion system: transition 0s everywhere; Switch hard-codes 0.15s ease. Fix: duration/easing tokens, reduced-motion mode, transitions on interactive components, Dialog entrance.
- [P1] Floating/grouping roles inverted: Dialog 8px radius, no shadow, 70% scrim; Alert has border + 4px side stripe + tint (detector side-tab x7). Fix: dialog radius.md + shadow.float token; alert tint without stripe.
- [P2] Controls and data detail: checkbox/radio 2px vs 1px fields; inline code untreated; stat labels outweigh values; no hover border step.

## Detector
CLI clean (src/specimens, src/components). Overlay: side-tab x7 on Alert (real, component); nested-cards x8 all from specimen tiles/form panel (false positive, scaffolding).
