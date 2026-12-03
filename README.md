# App Pages

Public marketing, support and privacy pages for my apps, served by GitHub Pages.

`index.html` (marketing) and `support.html` are shared templates. They read the
app from `?app=<id>` and render the content in `apps/<id>.json`. Without `?app=`
they show SketchGuide, so its existing App Store links keep working.

| App | Marketing URL | Support URL |
| --- | --- | --- |
| SketchGuide | `https://hieeusnguyen.github.io/SketchGuide-Pages/` | `https://hieeusnguyen.github.io/SketchGuide-Pages/support.html` |
| Cactus Hop | `https://hieeusnguyen.github.io/SketchGuide-Pages/?app=cactus-hop` | `https://hieeusnguyen.github.io/SketchGuide-Pages/support.html?app=cactus-hop` |

## Adding an app

1. Copy `apps/cactus-hop.json` to `apps/<id>.json` (`<id>`: lowercase letters, digits and `-`).
2. Fill in the fields:
   - `name`, `description` — required.
   - `tagline`, `features`, `appStoreUrl`, `privacyUrl`, `theme.accent`, `theme.homeBackground` — optional; left out, they are not shown or use the defaults.
   - `support.intro`, `support.topics[]` (`title`, `body`), `support.contact` (`text`, `linkLabel`, `url`) — required for the support page.
3. Push, then use `/?app=<id>` and `/support.html?app=<id>` in App Store Connect.

Preview locally with `python3 -m http.server` (the pages load JSON, so opening the
files directly with `file://` does not work).
