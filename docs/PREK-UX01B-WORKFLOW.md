# PREK-UX01B — My Favorites

Date: 2026-12-07. Baseline homepage blob `25a202f55bb4d4f6053d300c0f25a42ab1b3d329`. Updated homepage blob `b88faa580521dfda9b8b6257392bdb2fa6f9beac`.

## Implementation

Preserve native collapsed details/summary, `#pinnedApps`, existing catalog IDs, learner/guest favorites ownership and storage, toggleFavorite and appUrl. Rename visible shelf and shortcut to My Favorites. Add child-facing empty-state heart, short guidance, existing speech engine Listen and Stop controls, illustrated play links, two-column cards (one on narrow screens), separate Remove action and post-removal focus restoration. Find More Games opens the existing full catalog and clears search/category/favorites-only filters so heart controls are available. Scope styling to the shelf; 3px borders, 7px corners, dark text on pastels, 88px targets, 33px title labels, 29px supporting controls. No new storage or application entries. No change to Stripe, shared header or other accordion content.

## Static acceptance

PASS: unique literal IDs; collapsed initial markup; original anchor; original removal and launch functions; Listen and Stop controls present; Find More Games targets existing activity anchor; adult support button still defaults disabled. Literal internal anchors unresolved: 0. These are source checks, not browser execution.

## Owner acceptance after merge

1. Open homepage at normal zoom, confirm shelf closed by default and heading says My Favorites.
2. Open empty shelf; check heart, prompt, contrast, width, Listen and Stop.
3. Select Find More Games; check full catalog opens, save a heart, return to Favorites, confirm the correct card.
4. Play and close a game, remove a favorite, check focus and reload persistence; test both guest and separately selected learners without modifying real learner data during regression.
5. Verify mobile single-column layout, tablet/desktop two-column layout and keyboard operation; confirm no changes to remaining sections or support.

Pending: actual browser runtime, voice behavior, visual acceptance, shared toolbar label fit and offline cache regression. No Kindergarten activity promoted. Next: PREK-UX01C Reading Time.
