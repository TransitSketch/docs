# TransitSketch docs

The user manual for [TransitSketch](https://transitsketch.city), built with
[Astro Starlight](https://starlight.astro.build). Pages are Markdown (MDX only
where a page needs a component). It is served at
https://docs.transitsketch.city and rebuilt on every push to `main`.

## Preview locally

```sh
npm ci
npm run dev        # live preview at http://localhost:4321/
npm run build      # the same build CI runs; fails on a broken internal link
npm run preview    # serve the built site
```

`npm run build` also writes `dist/llms.txt` and the full-text `llms-full.txt`.

## Add a page

1. Create a `.md` file under `src/content/docs/`, for example `src/content/docs/sketching.md`.
2. Give it frontmatter:

   ```md
   ---
   title: Sketching in the Network Editor
   description: One line on what the page covers.
   appVersion: "0.1"
   ---
   ```

   `appVersion` is the TransitSketch version the page describes. It shows under the title.
3. Add the slug to `sidebar` in `astro.config.mjs`. The order there is the section order of the manual.
4. Link to other pages with relative links (`../sketching/`), so links survive a change of base path. The build checks them.
5. Give key concepts stable headings (for example `## Transport disadvantage`), so the app can link to `#transport-disadvantage`.

Use the glossary terms (Network, variant, Geography, Land use, Measurement, Result) and Canadian English.

## Image placeholders

Until a screenshot is recorded, mark its place with an admonition that starts with `Screenshot:`:

```md
:::caution[Screenshot: the Network Editor with one route drawn and its stops selected]
:::
```

Find every outstanding one with `grep -rn "Screenshot:" src/content/docs`.

## "New in" badge

Mark what changed in a release with Starlight's `Badge`. It needs MDX, so name the file `.mdx`:

```mdx
import { Badge } from '@astrojs/starlight/components';

## Align to roads <Badge text="New in 0.2" variant="tip" />
```

On a page, use `sidebar: { badge: 'New in 0.2' }` in the frontmatter to badge its sidebar entry.

## Add a video clip

Clips are short, muted and small (a few MB at most; host anything larger elsewhere).

1. Put `name.webm` and `name.mp4` in `public/clips/`. For example, from a screen recording:

   ```sh
   ffmpeg -i in.mov -an -vf scale=960:-2 -c:v libvpx-vp9 -b:v 600k public/clips/name.webm
   ffmpeg -i in.mov -an -vf scale=960:-2 -c:v libx264 -crf 28 -movflags +faststart public/clips/name.mp4
   ```
2. In an `.mdx` page:

   ```mdx
   import Clip from '../../components/Clip.astro';

   <Clip name="name" caption="Drawing a route with waypoints." />
   ```

   Fix the import path to match the page's depth. Add `controls` for click-to-play instead of a muted loop.

`src/content/docs/contributing/video-clip-test.mdx` is a working example.

## Add a sample project

1. Export the project from the app and name the file `<region>-<version>.zip`, for example `waterloo-0.1.zip`.
2. Attach it to a release of this repo. Never commit the `.zip`.
3. Add a row to the table in `src/content/docs/getting-started/sample-projects.md`: region, what it shows, size, the app version it was exported from, and the release asset link.

A project from an older version is upgraded when opened, so a sample only needs re-exporting when it has to show something new. One exported from a newer version than the app won't open.

## Releases

Tag this repo alongside each app release. The manual describes the latest release only.

## Domain

`docs.transitsketch.city` is a `CNAME` to `transitsketch.github.io` at Namecheap, and the custom domain is set in repo Settings, Pages, with Enforce HTTPS. `public/CNAME` and `site` in `astro.config.mjs` name the domain. Old `transitsketch.github.io/docs/` links redirect to it.

## Licence

Roboto is under the SIL Open Font License (`public/fonts/LICENSE-Roboto.txt`).
