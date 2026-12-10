---
target: specimen pages
total_score: 24
max_score: 36
na_heuristics: 10
p0_count: 0
p1_count: 2
target_identity: "file:/Users/johncowen/Documents/pilotlight/src/specimens/Specimens.stories.tsx"
target_fingerprint: "sha256:a0f72df341daf9fc8a7a431977a96171f5a2ccafe979c823bc257b2448814f47"
target_path: /Users/johncowen/Documents/pilotlight/src/specimens/Specimens.stories.tsx
timestamp: 2026-12-08T18-16-29Z
slug: src-specimens-specimens-stories-tsx
---
Method: dual-agent (A: design review · B: detector + browser)

## Design Health Score
| # | Heuristic | Score | Key issue |
|---|---|---|---|
| 1 | Visibility of status | 3 | Rail has no current-section marker; sidebar current item is a thin outline |
| 2 | Match real world | 3 | Withdraw offered on Approved/Refused rows |
| 3 | User control | 3 | Dialog closes with Escape/Cancel |
| 4 | Consistency | 2 | Kicker and Optional are specimen-only; ember on 2 of 4 pages; two selected-state languages |
| 5 | Error prevention | 2 | Irreversible Withdraw confirm styled as ink primary |
| 6 | Recognition | 3 | Row actions still hover-only, unlabelled column |
| 7 | Flexibility | 2 | No sort, filter, count or bulk on the table |
| 8 | Aesthetic | 3 | Ruled and restrained; chart bars muddy |
| 9 | Error recovery | 3 | Small, under-field, icon, example |
| 10 | Help | n/a | Specimen pages |
| Total | | 24/36 | Acceptable |

## Specificity
~60% authored: hairline+mono-label grammar, Plex Sans/Mono, ruled stats and steps. Pulling back: Dashboard council-licensing content (the biggest remaining GOV.UK signal), ember nearly absent (tabs only; brand surface on 700), dirty-white cards only on Overview. Detector: CLI clean; earlier false positives gone; one real line-length finding on Article (~88 chars at 640px).

## Priority issues
- [P1] Dashboard content reads as GOV.UK. Fix: move it to the same product story (API keys/deployments).
- [P1] Ember scarce and dark. Fix: brand surface on 600 with white/near-white text; one signature mark per page (rail current item, title rule).
- [P2] Destructive confirm uses primary. Fix: decide the button-danger proposal.
- [P2] Chart bars muddy (neutral.500). Fix: lighter rest colour with narrower bars, hovered bar takes emphasis.
- [P2] Row actions hover-only and on rows where they don't apply. Fix: show at rest in subtle text; only on open rows; labelled column.
- [P3] Article measure ~88 chars; Form section titles vs legends collapse on mobile. Fix: ~36rem measure; mono kicker section titles.

## Personas
Power user: no sort/filter/count/bulk. First-timer: Permissions no default; Live has no warning tone; no app frame. Keyboard/SR: rail lacks aria-current; chart readout pointer-only.

## Minor
Two selected-state languages (nav outline+underline vs ember tab); info alert is the only cool tint; Round pill; footer band flat; kicker should be a system part.

## Questions
Would anyone notice if ember were blue? Should the kicker become a component? Should the Dashboard be denser rather than calmer?
