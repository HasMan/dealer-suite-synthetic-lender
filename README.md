# Keystone Practice Floorplan (test)

A small, obviously made-up floor plan lender dealer site. Test fixture for TurnKey Dealer Suite development.

Everything here is invented: the lender, the vehicles, the VINs (valid check digit, made-up serials, WMI prefixes 1TK/2TK), the dates and the amounts. There is no sign-in, no form that posts anywhere, no network call and no analytics. Plain HTML, one CSS file, two small JS files; no build step. Every link is relative, so it works under a project path such as `https://<user>.github.io/<repo>/`.

## Page map

- `index.html` Dealer home (no vehicles)
- `accounts/` links to Units on floor plan and Rates and terms
- `accounts/units/` the vehicle list (12 units, 10 per page, Previous/Next buttons, no address change)
- `accounts/rates/` made-up terms (no vehicle list)
- `inventory/units/` the same list; where the list "moves" to
- `payments/` says payments are not part of this test site
- `help/` plain help text

## Switching state

Edit one word in `site-state.js`:

- `window.SITE_STATE = "normal";` the list is at `accounts/units/` and `inventory/units/`
- `window.SITE_STATE = "moved";` `accounts/units/` shows "This page has moved" with a link to `inventory/units/`, and the Accounts page lists "Inventory → Units on floor plan". `inventory/units/` keeps working.

Commit and publish to flip it. Serve locally with any static server, e.g. `npx http-server` or `python -m http.server`.

Test fixture for TurnKey Dealer Suite development.

Note: GitHub Pages and browsers may cache `site-state.js` for a few minutes after a change; reload to see the new state.
