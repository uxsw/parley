/**
 * Where a list or menu should open. An open modal <dialog> sits above the whole page and makes
 * everything outside it inert, so a list opened from inside one has to be inside it too.
 * Undefined means the end of the page, which is Radix's default.
 */
export function overlayContainer(element: HTMLElement | null) {
  return element?.closest<HTMLElement>('dialog') ?? undefined;
}
