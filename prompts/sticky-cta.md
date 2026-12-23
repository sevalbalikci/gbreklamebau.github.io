# Sticky call-to-action bar (mobile)

Build a sticky call-to-action bar fixed to the bottom of the screen at 900px and below (phones and small tablets, wherever the header shows the hamburger menu).

Stack: static HTML site (no build step), plain JavaScript, shared CSS in `modern-style.css` using the site's custom properties. German only.

## Script: `assets/js/sticky-cta.js`

A self-contained script, included with `<script src="…/assets/js/sticky-cta.js" defer></script>` on every page (root pages and `blog/*.html`, with the right relative path). It builds the bar and appends it to the end of `<body>`.

Config at the top of the file:

- `label`: the nav's aria-label, "Schnellkontakt".
- `phone` / `phoneText`: `tel:+436642242907`, "Jetzt anrufen". The primary, filled button. (There is no booking page on this site; the phone call is the main conversion.)
- `contactText`: "Anfrage senden". Text of the link to `contact.html`.

Behaviour:

- Render on every page, `contact.html` included. On `contact.html` the contact link points to the form on the page (`#contact-form-container`) instead.
- Resolve the link to `contact.html` from the script's own URL (`document.currentScript.src`), so it works from `/blog/` pages too.
- Render `<nav class="sticky-cta print-hidden" aria-label="Schnellkontakt" data-track-location="sticky_bar">`.
- Button 1: `<a href="tel:+436642242907" class="sticky-cta__action sticky-cta__action--primary" data-track="call">`. Filled primary button (site red).
- Button 2: `<a href="contact.html" class="sticky-cta__action" data-track="contact">`. Outlined button.
- The bar stays visible while the mobile menu is open. Don't hide it or change it based on the menu state.
- Tapping a bar link while the menu is open closes the menu: the header's outside-click handler closes it, and the contact link navigates away anyway. Nothing extra is needed as long as that stays true.

## Styles (in `modern-style.css`, site tokens)

- `.sticky-cta`: `display: none` by default. Inside `@media (max-width: 900px)`: `position: fixed; inset-inline: 0; bottom: 0; z-index: 1010` (above the fixed header at 1000, so it also shows on top of the open mobile menu; the snow canvas at 900 and the scroll-to-top button at 999 stay below); `display: flex; gap: 0.5rem; padding: 0.5rem 0.75rem; padding-bottom: calc(0.5rem + env(safe-area-inset-bottom))` for the iPhone home indicator; `background: var(--paper); border-top: 1px solid var(--line); box-shadow: 0 -4px 16px rgba(13, 20, 28, 0.06)`.
- `.sticky-cta__action`: `flex: 1` (equal widths); inline-flex, centred; `min-height: 44px` (touch target); `padding-inline: 0.75rem`; `font-size: 0.875rem; font-weight: 600`; `border: 1px solid var(--ink); border-radius: var(--radius); color: var(--ink); background: transparent`.
- `.sticky-cta__action--primary`: `color: var(--white); background: var(--red); border-color: var(--red)`.
- Breakpoint: the same as the header, which switches to the hamburger menu at `max-width: 900px`. If the two breakpoints differ, some widths end up with a hamburger menu but no CTA.
- `@media print { .print-hidden { display: none !important; } }`

## Layout side effects (all inside `@media (max-width: 900px)`)

- `body { padding-bottom: 4.5rem; }` so the bar never covers the end of the page.
- Mobile menu panel (`.nav-menu`): it fills `100dvh - var(--header-h)` and scrolls on its own. The bar sits on top of it, so give it `padding-bottom: calc(4.5rem + env(safe-area-inset-bottom))` so its last links can be scrolled above the bar.
- Other fixed bottom elements must sit above the bar:
  - `.scroll-to-top { bottom: calc(4.5rem + 0.75rem + env(safe-area-inset-bottom)); }`
  - Cookie banner (cookieconsent, on `index.html`): `body .cc-window.cc-bottom { bottom: calc(4.5rem + env(safe-area-inset-bottom)); }`
