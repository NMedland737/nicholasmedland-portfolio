# Content maintenance

This is a quick map for routine portfolio updates.

## Projects

Open [app/projects/data.ts](../app/projects/data.ts) and search for the title of the project. The cards appear in the order listed in this file.

1. Edit `lede` for the bold first sentence and `description` for the short paragraph that everyone sees.
2. To add a longer story, copy the optional `build` section from the printer. Its `title` is the label visitors click to reveal the `paragraphs`.
3. Use `challenge` for the problem and `learning` for the fix and what it taught you. The shooting gallery also shows how to list credits.
4. Reorder the entries under `media` to change the gallery. The card uses the first three items, reserving the last spot for the first 3D model if there is one. The printer shows the two-item layout. Use `previewLayout: 'portrait'` for a tall lead photo with two smaller items beside it.

Put the web-ready files in `public/projects/<project-name>/`. Copy a similar entry in the list and replace its file path, caption and image description. Every video needs a still image in `poster`. Here is an example of the path format.

```text
/projects/card-shuffler/assembled.png
```

Keep original, full-resolution source media outside this repository in the desktop `project-assets` folder. Only optimized files needed by the website belong in `public`.

When you run `npm run dev` or `npm run build`, the site checks the listed media and makes two thumbnail sizes for photos and video posters. If you change images while the preview is running, run `npm run previews` and refresh the page. The generated files in `public/project-previews/` stay out of Git. The full-screen viewer uses the original files.

## Introduction and featured photos

Edit [app/page.tsx](../app/page.tsx). The two photo links use project IDs. When changing a featured project, update the link, image and caption together.

## Work history

Résumé-page jobs are in the `experience` list in `app/resume/page.tsx`. Keep entries in reverse chronological order.

## Downloadable résumé

Replace `public/Nicholas-Medland-Resume.pdf` with the new one-page PDF and keep the filename unchanged so existing links continue to work. Update the value after `?v=` in `resumeUrl` in [app/resume/page.tsx](../app/resume/page.tsx) so both buttons fetch the latest file. A new date or the first eight characters of the PDF’s SHA-256 checksum work well.

## Sudoku

The playable game is in `app/games/sudoku-game.tsx`. The preserved high-school Java source shown in the algorithm pop-up is `public/games/Nicholas-SudokuGame.java.txt`.

## Before publishing

1. Run `npm run build`.
2. Check the homepage, `/resume`, and `/games` at desktop and narrow mobile widths.
3. If an API file changed, test the related printer workflow before deploying.
4. Commit and push the exact source that was built.
