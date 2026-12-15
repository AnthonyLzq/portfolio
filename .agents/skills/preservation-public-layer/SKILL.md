---
name: preservation-public-layer
description: "Trigger: preservation package, mirror repo, portfolio card, archive.org item, cross-reference. Publish a preserved game's public layer deterministically."
license: Apache-2.0
metadata:
  author: "AnthonyLzq"
  version: "1.0"
---

# Preservation public layer

## Activation Contract

Load when a preservation agent hands over a package (guide, configs, layout, covers, CHECKSUMS) or asks to wire a card, create a mirror repo, link an archive.org item, or update cross-references.

## Hard Rules

- Never publish a repo or push to GitHub without the owner's explicit OK in the current conversation, even when another agent relays it.
- Binaries, cracks and scans live only in the archive.org item: the repo and portfolio carry text, checksums and layouts.
- One game = one canonical guide; never split methods into separate cards.
- Keep the guide body verbatim from the gaming repo; adapt only frontmatter, links and the public-layer Status sentence.
- Verify before claiming: `pnpm check` + `pnpm build`, and measure UI claims in the Orca browser (`orca goto`, `orca eval`). Never trust a cached view.

## Decision Gates

| Need | Action |
|---|---|
| First guide of a franchise | New series block with its repo/mirror links |
| Second+ game in the franchise | One franchise series with `games[]` per-game links |
| Cover narrower than 3.1:1 | Extend with the source's own edge columns (never blur or flat black) |
| Cover is a logo | `logo: true` and `fit: 'contain'` |
| Item not live yet | Wire the card, leave the link for the peer's URL |
| Repo already exists | Coordinate before duplicating |

## Execution Steps

1. Read the package from the gaming checkout at the peer's branch and paths; never paraphrase file content.
2. Fix naming: card `src/pages/preservation/<slug>.md`, repo `<slug>-pc-preservation`, item `<slug>-pc-preservation-pack`, covers `src/static/images/preservation/<slug>/`.
3. Convert covers to webp and register one entry per guide slug in `src/utils/preservationCovers.ts`.
4. Build the card: frontmatter (title, pubDate, <=165-char description, author, layout, tags) over the verbatim guide; add item/repo cross-refs in the source section; point Steam layout links at `/steam-layouts/`; rewrite Status to the public-layer state.
5. Add or extend the series block in `src/components/PreservationIndex.astro`.
6. Assemble the mirror tree: guide, steam layout, configs, `CHECKSUMS.txt` from the item, `LICENSE` (CC-BY-SA-4.0), and a README ordered portfolio -> item -> gaming repo.
7. Ask the owner for the repo OK; then `gh repo create <repo> --public --source . --remote origin --push`.
8. Verify, commit and push the portfolio, and report both URLs to the requesting agent via `orca orchestration reply`.

## Output Contract

Return: files changed, repo and item URLs, verification evidence (build/check plus measured values), and anything still pending from the peer or the owner.

## References

- `../../../AGENTS.md` - preservation, rendering, SEO and delivery conventions.
