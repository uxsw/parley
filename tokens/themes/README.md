# Themes

Pilotlight has one theme: the default, built from the base tokens in `tokens/primitive` and
`tokens/foundation`. This folder is empty on purpose.

A project that wants a different look changes the base primitives in its own copy, usually by
editing the variables in its Figma file. That is the recommended way to restyle Pilotlight.

The build still supports extra themes, if a project ever needs two looks in one codebase. Each
folder here becomes one, overriding primitive (and foundation) tokens only. See Themes in
`docs/token-architecture.md`.
