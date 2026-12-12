/**
 * Ref that adds the HTML `autofocus` attribute, which a <dialog> reads to decide where focus
 * starts. React's `autoFocus` never adds it: it focuses the element once, when it first renders,
 * which does nothing inside a dialog that is still closed.
 */
export function markAutofocus(element: HTMLElement | null) {
  element?.setAttribute('autofocus', '');
}
