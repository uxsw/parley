---
name: parley-component-eval
description: Score one Parley component against a fixed rubric, in code, Figma or both, and give a PASS, FAIL or REVIEW verdict with evidence. Use when someone asks to evaluate, audit, QA, score or vet a component, or asks if one is ready to merge or ship. Reports only; it fixes nothing.
---

# Evaluate a component

Asking "is this component good?" gets a different answer every time. This asks the same checkable
questions each time, and a script works out the verdict. You gather evidence; you never choose the
score.

- `rubric.json`: the questions, their weights, which ones must pass, and the pass mark. Change this
  to change what Parley cares about.
- `score.js`: turns your results into a verdict.

**Read and report only.** Don't edit the repo or Figma. Offer fixes at the end. If you built or
changed the component in this conversation, say so in the report and suggest running this again in a
new session: people are poor judges of their own work, and so are you.

## 1. Set the scope

Work out the component and the scope: `both` (the default), `code` or `figma`. Read `rubric.json`,
then the whole component: everything in `src/components/<Name>/`, `tokens/component/<name>.json`,
`docs/design-foundations.md`, and its entries in `docs/decisions.md`. The Figma node is in the
guidance's `figma` field. If that isn't a URL, use `code` and say why.

## 2. Gather evidence

Code:

| Check         | How                                                                                                                                                                                                                                                            |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| TESTS         | `npx vitest run --project 'storybook:*' src/components/<Name>/<Name>.stories.tsx`                                                                                                                                                                              |
| CONTRAST      | `npm run --silent tokens:report`, filtered to the component. Then compare it with the SCSS: a pairing that isn't listed was never checked                                                                                                                      |
| KEYBOARD      | List the keys the guidance promises, match each to a test in `tests/keyboard/`, and run `npx vitest run --project keyboard`                                                                                                                                    |
| FOCUS         | In Storybook, reach it with the Tab key, not a script's `focus()`, on each surface (`&globals=surface:brand` in the story's URL). Include links and controls inside the component. Measure the ring against the colour it sits on, which may not be the page's |
| MOTION        | Compare the component with reduced motion on and off, and read its `prefers-reduced-motion` rules                                                                                                                                                              |
| TARGET-SIZE   | Measure the smallest size in Storybook                                                                                                                                                                                                                         |
| HIGH-CONTRAST | In a Playwright script, use `forcedColors: 'active'` and take a screenshot of each state, including checked, disabled, pressed and focused                                                                                                                     |
| LONG-CONTENT  | At 320px wide, try a long web address, text that wraps and, where a label can hold one, a link. Compare `scrollWidth` with `clientWidth`, and look at it                                                                                                       |
| RIGHT-TO-LEFT | Set `dir="rtl"` on the page's `<html>`, then look at each state and each movement                                                                                                                                                                              |
| FIRST-STATE   | Render it empty with `required` and no error, and read `aria-invalid`. Without it, Firefox and Safari can announce the control as invalid. `n/a` if it can't be required                                                                                       |
| PARTS         | `npm run --silent parity`                                                                                                                                                                                                                                      |

Figma, using the `figma-console` tools (switch on the `inspect`, `parity` and `components` toolsets
first). Check with `figma_get_status` that the open file is the one in the guidance URL:

| Check             | How                                                                                                                                      |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| FIGMA-VARIANTS    | `figma_analyze_component_set`, against the props. Props with nothing to draw, such as `live`, don't count if the description covers them |
| FIGMA-VARIABLES   | `figma_lint_design`, then read the bound variables with `figma_execute` (reading only). `figma/README.md` lists what can't be bound      |
| FIGMA-DESCRIPTION | The component's description, against the guidance                                                                                        |
| NOT-COLOUR-ALONE  | `figma_capture_screenshot`, and `figma_audit_component_accessibility` as a second opinion                                                |

`figma_check_design_parity` needs a working Figma access token. Don't depend on it. If Figma isn't
connected, mark its checks `unsure`, or use `code`; don't work from memory.

The judged checks (`"type": "judged"`) need a source, not an opinion. Quote the line of guidance,
decision or code that settles each one. If you can't find one, the result is `unsure`.

## 3. Don't trust a tool just because it's sure

- **Check every failure yourself before recording it.** Tools guess from layer names and colours:
  `figma_lint_design` calls Alert's variants "colour only" although each has its own icon. Look at
  the thing itself, and say in the evidence when you overruled a tool.
- **Check clean results too.** "0 issues, 0 checked" means nothing was tested, not a pass.
- **Two tools that work the same way can share a mistake.** Agreement between them proves little.
  A picture, a measurement or the source settles it.
- **Can't tell? It's `unsure`.** Never round it up to a pass or down to a fail.

## 4. Score it

Write the results as a JSON file outside the repo:

```json
{
  "component": "Alert",
  "scope": "both",
  "results": [
    { "id": "TESTS", "result": "pass", "evidence": "24 of 24 pass, on four surfaces." },
    {
      "id": "FIGMA-VARIANTS",
      "result": "fail",
      "count": [3, 4],
      "evidence": "Figma has no warning variant (node 36:178).",
      "fix": "Add variant=warning in Figma."
    }
  ]
}
```

- `result` is `pass`, `fail`, `unsure` or `n/a`. Only checks with `mayNotApply` can be `n/a`, and
  the evidence says why.
- `evidence` is always needed: a number, a `file:line`, a Figma node or a quote.
- A `fail` needs a `fix`, and may have a `count` of `[met, total]` for part marks. Only use numbers
  you counted. Never estimate a percentage.

```bash
node .claude/skills/parley-component-eval/score.js <results.json>
```

FAIL means a must-pass check failed or the score is too low. REVIEW means something that matters
couldn't be settled, so a person has to look. If it lists mistakes, correct the results file.

## 5. Report

Use plain words: the reader may be a designer who doesn't read code.

1. The verdict and score, exactly as printed. Never soften a FAIL, or call a REVIEW a pass.
2. What must be fixed, then what needs a person to look, then what is worth fixing. Say whether
   each one is a change in Figma or in code.
3. The table, with any tool findings you overruled and why.
4. What this can't tell them: nobody has tried it with a screen reader, for one.

If a check seems wrong for this component, say so and suggest a change to `rubric.json`. Don't bend
the result to fit, and don't change the rubric in the same run.
