# AnthonyLzq Portfolio

Personal portfolio and technical blog built with Astro, React and TypeScript.

## Stack

- Astro 6
- React 19
- TypeScript
- ESLint flat config
- Prettier
- pnpm

## Commands

| Command        | Description                          |
| :------------- | :----------------------------------- |
| `pnpm install` | Install dependencies                 |
| `pnpm dev`     | Start the local development server   |
| `pnpm lint`    | Run ESLint                           |
| `pnpm check`   | Run Astro diagnostics                |
| `pnpm build`   | Build the production site            |
| `pnpm preview` | Preview the production build locally |

## Environment variables

The contact form expects these public environment variables:

```sh
PUBLIC_ORIGIN=
PUBLIC_SERVER_URL=
```

Without `PUBLIC_SERVER_URL`, the contact form renders but cannot request a contact token locally.

## Project entries

Projects live in `src/pages/projects.astro` as entries of the `projects` array, rendered by `src/components/ProjectItem.astro`.

| Field | Required | Notes |
| :---- | :------- | :---- |
| `title` | ✅ | Card title |
| `description` | ✅ | One short line — details belong in `highlights` |
| `highlights` | — | Short one-line bullets |
| `image` | — | Local asset imported from `src/static/images/`, or a URL |
| `links` | — | `{ href, label, variant: 'primary' \| 'secondary' }`; falls back to `Open project` pointing at `url` |
| `role`, `status` | — | Rendered as badges next to the title |
| `url` | — | Canonical project link |
| `tech` | **optional** | Array of `Tech` keys from `src/utils/tech.ts` |

**Standard — the tech stack is optional.** Omit `tech` (do not pass an empty
array) when the project has no meaningful tech-stack badges:
preservation, restoration and documentation projects should not get fake
badges to fill the slot. The card renders the "Tech stack" section only
when the array is non-empty.

## Project structure

```text
src/
  components/
  hooks/
  layouts/
  pages/
  plugins/
  static/
  styles/
  utils/
```
