---
target: specimen pages
total_score: 24
max_score: 36
na_heuristics: 10
p0_count: 0
p1_count: 3
target_identity: "file:/Users/johncowen/Documents/pilotlight/src/specimens/Specimens.stories.tsx"
target_fingerprint: "sha256:dd94480545531f2ec021f3f72bc643b7e9df7605967c1c924539da353b312975"
target_path: /Users/johncowen/Documents/pilotlight/src/specimens/Specimens.stories.tsx
timestamp: 2026-12-08T17-58-00Z
slug: src-specimens-specimens-stories-tsx
---
Method: dual-agent (A: design review · B: detector + browser)

## Design Health Score
| # | Heuristic | Score | Key issue |
|---|---|---|---|
| 1 | Visibility of status | 3 | Rows don't react to hover, so a revealed action has no row |
| 2 | Match real world | 3 | Article names a "Last used column" it never shows; "1 weeks ago" |
| 3 | User control | 3 | Confirm dialog and Cancel present |
| 4 | Consistency | 2 | Page/card tones swap between Overview and Form; Form legends and section titles same size |
| 5 | Error prevention | 3 | Good hints; required fields unmarked, no defaults |
| 6 | Recognition | 2 | Withdraw hidden until hover; chart values hover-only, no scale |
| 7 | Flexibility | 2 | Table: no sort, filter, bulk |
| 8 | Aesthetic | 3 | Restrained; Overview boxes-in-boxes, heavy black footer |
| 9 | Error recovery | 3 | Under-field message with icon works; summary repeats it in other words |
| 10 | Help | n/a | Specimen pages |
| Total | | 24/36 | Acceptable |

## Specificity
~60% authored. Dashboard hairline stats and Article title/kicker are the most Pilotlight moments. Form still reads GOV.UK: narrow centred card on grey, pink error summary at top. Detector: CLI clean; 3 nested-cards (Overview specimen tiles) and 3 text-occlusion (hidden chart data table) are false positives.

## Priority issues
- [P1] Form still a GOV.UK error summary in a centred card on a grey page. Fix: drop the summary for one error; for several, a quiet line by the submit button; put the form on the page in a two-column settings layout.
- [P1] Page/card tones reversed between pages (Form: subtle page, default panel; Overview: card in card). Fix: one rule, page = stone 25, containers = stone 50; a semantic card background role.
- [P1] Hover-only row actions with no row hover state. Fix: show Withdraw at rest in text-subtle, or add a row hover tint token; consider a lighter 2px focus ring.
- [P2] Chart uses raw petrol, the only cool hue, no scale. Fix: data semantic tokens; stone bars + one emphasis bar (ink or ember); a gridline with max label.
- [P2] Article heading steps still 51/28/20. Fix: h2 ~20px with a hairline above, h3 body-size semibold.
- [P3] Article: unused width, heavy inverse footer, underlined nav links. Fix: "On this page" rail, subtle footer, hover-only underlines outside body text.

## Personas
Power user: no sort/filter/bulk; dates not tabular; no counts on tabs. First-timer: error shown before acting; required fields unmarked. Keyboard/SR: chart hover pointer-only; stat labels as h2 clutter the outline; 3px focus ring heavy.

## Minor
Round pill button vs brief; dense solid ink buttons on Overview; badge tint+border busy; no kicker on Dashboard; hover chip can collide with "38"; specimens read palette vars directly; how-to lacks numbered steps.

## Questions
Should ember mark this week's bar or a success moment? Is the centred form-in-a-card itself the gov.uk tell? Could hairline + kicker be the structural grammar everywhere?
