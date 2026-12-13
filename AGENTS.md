# AGENTS.md

Instructions for AI agents (and humans in a hurry) working on this
repository.

## Project entries

- Projects are defined in `src/pages/projects.astro` as entries of the
  `projects` array (`ProjectItemProps`, rendered by
  `src/components/ProjectItem.astro`).
- `tech` is **optional** on a project entry. Omit it for preservation,
  restoration or curation projects that have no meaningful tech-stack
  badges — do not add badges just to fill the section. The component
  hides the "Tech stack" section when the array is empty or the field
  is missing.
- Keep `description` to one short line; put details in short
  `highlights` bullets (one line each).
- Available `Tech` keys are defined in `src/utils/tech.ts`. Use only
  keys that genuinely apply to the project.

## Guide conventions

- When documenting problems and their solutions in a guide, prefer the
  table format **Problem | Cause | Fix** over prose lists or separate
  subsections, whenever the content allows it.

## Before pushing

- Run `pnpm build` (and ideally `pnpm check`) — the site must build.
- Follow the existing formatting: single quotes, no semicolons,
  2-space indentation (see `.prettierrc.cjs`).
