import type { KeyboardEvent } from "react";

/** Keep modal traversal consistent, including Safari's reduced keyboard traversal mode. */
export function containDialogFocus(event: KeyboardEvent<HTMLElement>) {
  if (event.key !== "Tab") return;
  const dialog = event.currentTarget;
  const controls = Array.from(
    dialog.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex="0"]',
    ),
  ).filter((element) => element.getClientRects().length > 0);
  const first = controls[0];
  const last = controls.at(-1);
  if (!first || !last) {
    event.preventDefault();
    dialog.focus();
    return;
  }
  const current = controls.indexOf(document.activeElement as HTMLElement);
  const next =
    current < 0
      ? event.shiftKey
        ? controls.length - 1
        : 0
      : (current + (event.shiftKey ? -1 : 1) + controls.length) %
        controls.length;
  event.preventDefault();
  controls[next].focus();
}
