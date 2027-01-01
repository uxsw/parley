// The oldest browsers that builds shorten Parley's CSS for. It's Vite's own list with a later Chrome and Edge, because
// Chrome 111 has no :dir(). For that, the build swaps :dir(rtl) for a list of languages, so a page marked only
// dir="rtl" kept its left-to-right styles. Every build uses this list, and tests/built-css/ checks the result.
export const CSS_TARGET = ['chrome120', 'edge120', 'firefox114', 'safari16.4'];
