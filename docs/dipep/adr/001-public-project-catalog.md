# ADR 001 — Public project catalog

Status: Accepted for current public-site execution scope; source review only.

## Context
The current project data contains nine entries. An earlier roadmap mentioned twelve. Restoring removed entries solely to meet a count would change the public scope without a content decision. Project detail pages also had category labels independent of the catalog filters.

## Decision
Use the nine entries in `data/projects.ts` as the current catalog. Derive counts from data, and use `projectFilters` for bilingual category labels in the catalog and detail pages. Keep AEGIS-TITAN's dedicated presentation. Do not add projects merely to satisfy a historical count.

## Alternatives
Hardcode the old count or duplicate labels: rejected because the views can drift. Introduce a CMS now: deferred until the public site is approved.

## Consequences
Catalog changes should update the shared data and both locales together. This decision does not certify rendered behavior or approve release. Runtime verification remains paused.

## Reversal
If the catalog scope changes, update the data and this decision record, then review affected routes and locale labels before release.
