# App Pages

Public marketing, support and privacy pages for my apps, served by GitHub Pages.

`index.html` (marketing), `support.html` and `privacy.html` are shared templates.
They read the app from `?app=<id>` and render the content in `apps/<id>.json`.
Without `?app=` they show SketchGuide, so its existing App Store links keep working.

Base URL: `https://hieeusnguyen.github.io/SketchGuide-Pages/`

| App | Marketing | Support | Privacy |
| --- | --- | --- | --- |
| SketchGuide | `/` | `/support.html` | `/privacy.html` |
| Foxaroo | `/?app=cactus-hop` | `/support.html?app=cactus-hop` | `/privacy.html?app=cactus-hop` |
| Spinory | `/?app=spinory` | `/support.html?app=spinory` | `/privacy.html?app=spinory` |

## Adding an app

1. Copy `apps/cactus-hop.json` to `apps/<id>.json` (`<id>`: lowercase letters, digits and `-`).
2. Fill in the fields:
   - `name`, `description` — required.
   - `tagline`, `features`, `appStoreUrl`, `theme.accent`, `theme.homeBackground` — optional; left out, they are not shown or use the defaults.
   - `support.intro`, `support.topics[]` (`title`, `body`), `support.contact` (`text`, `linkLabel`, `url`) — required for the support page.
   - `privacy.updated`, `privacy.intro`, `privacy.sections[]` (`title`, `paragraphs[]`, `items[]` of `{label?, text}`) — the privacy page. Use `privacyUrl` instead to link a policy hosted elsewhere.
3. Push, then use `/?app=<id>`, `/support.html?app=<id>` and `/privacy.html?app=<id>` in App Store Connect.

Preview locally with `python3 -m http.server` (the pages load JSON, so opening the
files directly with `file://` does not work).
