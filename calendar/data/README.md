# Calendar 2026 manifest

`calendar-2026.json` is the public, minimal data contract for the 2026 calendar. It drives the French and English Quarto calendar views and the Astro archive projection.

It is a publication/navigation manifest, not the conceptual ontology. Canonical knowledge claims and their evidence remain managed in Wiki Knowledge.

## Contract

- `schemaVersion`: manifest schema version.
- `edition`, `calendar`, `languages`: edition-level metadata.
- `days`: one record per calendar day, with a stable `id`, day number, ISO date, bilingual title, publication status, destination and French accessible-list summary.
- `themes`: the six bilingual, overlapping entry points.

Theme membership has one canonical representation: `themes[].days`. Do not add a second reverse `themes` field to each day. Consumers can derive the reverse relation when needed.

### Publication states

- `published`: `destination` is a path relative to the calendar output root (for example `days/jour-01.html`). The English view must keep the explicit indication that the article is currently available in French.
- `outline`: `destination` is the public GitHub URL of the editorial skeleton. It must not be presented as a finished article.

`summary.fr` feeds the linear accessible list in the French calendar. It is not a replacement for the article description or for editorial claims.

The Astro archive has a separate taxonomy and keeps its descriptions/tags as archive metadata. Do not equate that taxonomy with the six navigational entry points.

## Maintenance

After editing the manifest:

1. Run `npm run calendar:generate` to refresh the committed Quarto fragments in `calendar/_generated/`.
2. Run `npm test` to validate the manifest, generated fragments and cross-view consistency.
3. Run `quarto render calendar` (or the combined Pages build) to validate the final output.

The Quarto project also invokes the generator through its `pre-render` hook. Generated fragments are committed deliberately: reviewers can inspect the exact markup changes, and tests detect stale generated output before publication.
