# Game Night catalog

The landing page (`index.html`) is a store front that builds itself from `games.json`.
Categories, filter pills, shelves, counts and the featured hero are all derived from that file,
so adding a game never needs an HTML or CSS change.

## Add a game in one entry

1. Put the game in its own folder (for example `my-game/index.html`).
2. Append one object to `"games"` in `games.json`:

```json
{
  "id": "my-game",
  "title": "My Game",
  "href": "my-game/",
  "tagline": "One short line about it.",
  "category": "Puzzle",
  "tags": ["Space"],
  "players": "1-2",
  "badge": "new",
  "accent": "#8b7bff",
  "cover": { "emoji": "🚀" },
  "added": "2026-12-12"
}
```

A new category name creates its own filter pill and section. A new `tags` value can be used as a shelf.

## Fields

| Field | Required | Notes |
|---|---|---|
| `id` | yes | Unique slug. |
| `title` | yes | Card title. |
| `href` | yes | Relative link, exactly as it should open (`folder/` or `folder/file.html`). |
| `tagline` | yes | One short line (clamped to two). |
| `category` | yes | Any text. Drives the filter pills and the "All Games" sections. |
| `tags` | no | Searchable words. Also used by shelves with a `tag`. |
| `players` | no | `"1"`, `"2"` or `"1-2"`. Anything containing 2 shows up under the 2-Player / Co-op pill. |
| `badge` | no | A string or list: `"new"` (New pill, New Releases shelf), `"favorite"` (Family Favorites shelf), `"featured"` (hero carousel). |
| `accent` | no | Hex color for the card glow and hero. |
| `cover` | no | `{ "emoji": "🚀" }` or `{ "art": "<key in art.js>" }`. Falls back to the first letter of the title. |
| `added` | no | `YYYY-MM-DD`. Newest first in sorted shelves and the hero. |
| `subtitle` | no | Small grey line under the title. |
| `description` | no | Longer text for the hero. Falls back to `tagline`. |

## Shelves

Rows at the top of the page come from `"shelves"` in `games.json`:
`{ "title": "New Releases", "badge": "new", "sort": "added-desc" }` or `{ "title": "Diwali", "tag": "Diwali" }`.
Empty shelves are hidden. Set `site.categoryOrder` to control the order of categories.

## Notes

- The page loads `games.json` with `fetch`, so it must be served over HTTP (GitHub Pages is). Opened straight from a file, it shows a short message explaining how to serve it.
- Keep public text free of the kids' real names; use Alpha / Beta placeholders if you need them.
