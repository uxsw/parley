# Prompt test set

Checks that AI tools build UI with Pilotlight correctly.

Each `<id>.json` holds a prompt and the patterns a good answer must contain.

1. Paste the `prompt` into Claude Code, Cursor or Figma Make, with `pilotlight.md` available.
2. Save the code it produces as `outputs/<id>.tsx` or `outputs/<id>.html` (see `target`).
3. Run `npm run prompts`.

Every output is also checked against general rules: no hard-coded colours or sizes, no inline
styles, no utility classes, no palette tokens, no unknown `pl-` classes, no click handlers on
non-interactive elements, and no icon-only controls without an accessible name.

The outputs committed here are baselines. Replace them with real tool output to test a tool,
and add a prompt whenever you add a component or find a mistake AI tools keep making.
