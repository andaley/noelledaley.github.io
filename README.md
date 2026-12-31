# adriannedaley.com

A static Astro site, deployed to GitHub Pages from `main`.

## Commands

- `npm run dev` starts the local server.
- `npm run check` type-checks the project.
- `npm test` builds the site and tests the output.

## Writing a post

Add `src/content/posts/YYYY-MM-DD-slug.md` with `title`, `description`, `date` and `categories`. The description is what search results and link previews show.

- Put images in `src/assets/posts/` and use Markdown image syntax so Astro resizes them. Keep them at most 1328px wide (twice the column), or larger if they contain small text.
- List related links in `relatedLinks` frontmatter (`title`, `url`, optional `author`).
