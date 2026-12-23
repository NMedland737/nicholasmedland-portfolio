# Nicholas Medland Portfolio

Source for Nicholas Medland's public portfolio:

- <https://nicholasmedland.com>
- <https://nicholasmedland.ca>
- <https://nicholasmedland.dev>

The site is a Vinext/React application deployed with OpenAI Sites. It contains the portfolio, résumé, Sudoku page, and the private queue APIs used by the to-do and shopping-list printers.

## Project map

- `app/page.tsx` — introduction, featured photo links and project filters
- `app/projects/data.ts` — project copy, media lists and credits
- `app/projects/` — project cards, gallery and full-screen viewer
- `app/dialog.tsx` — shared pop-up behaviour for the gallery and Sudoku source
- `app/globals.css` — colours, fonts and shared styles. Page styles live alongside each page.
- `scripts/prepare-previews.mjs` — media checks and responsive thumbnails, run automatically before development and builds
- `app/resume/page.tsx` — work history and résumé download page
- `app/games/` — playable Sudoku and the original solver viewer
- `app/api/` — printer queue endpoints; do not change without testing both device workflows
- `db/` and `drizzle/` — queue storage definitions and migrations
- `public/projects/` — web-ready project photos, videos, and 3D models
- [Design notes](docs/design-notes.md) — portfolio references, colour choices and visual checks
- `docs/` — maintenance and backend notes

Pip is on hold until the robot design is ready. The components and styles are preserved in `app/pip.tsx` and `app/pip.css`. They stay out of the running site while Pip is hidden.

## Local setup

Requires Node.js 22.13 or newer.

```bash
npm ci
npm run dev
```

Useful checks:

```bash
npm run build
npm run lint
```

## Editing content

See [docs/content-maintenance.md](docs/content-maintenance.md) for the safest places to update project text, media, work history, and the downloadable résumé.

## Printer backends

The printer endpoints are part of the same deployed Worker but do not add public pages to the portfolio. Their tokens belong only in the ignored `.env.local` file. See [docs/todo-printer-backend.md](docs/todo-printer-backend.md) before changing those routes.

## Deployment

The GitHub repository is the durable source copy. Production is deployed through OpenAI Sites using the project ID in `.openai/hosting.json`. Generated folders such as `dist`, `.next`, `.vinext`, `.wrangler`, and `node_modules` are intentionally ignored and should not be committed.
