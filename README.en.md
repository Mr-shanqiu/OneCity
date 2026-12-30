# OneCity · One Person. One City.

Turn your personal website into a town visitors can explore. Read a letter at the hilltop manor, browse projects in a factory, download a field guide in the workshop, or find seven stars through the library telescope. The communications tower holds your contact links.

[Explore the demo](https://mr-shanqiu.github.io/OneCity/) · [Use this template](https://github.com/Mr-shanqiu/OneCity/generate) · [中文](README.md)

![The mountain city at night](docs/city.png)

The demo is in Chinese. Its designer, Lin Yu, and the stories are fictional. The map and five interiors come from the original personal site. Private content is excluded. Select the envelope for a letter, the laptop for a résumé, or the telescope for the constellation.

## Make it yours

1. Create a repository from this template or extract the source ZIP. Open `index.html` in a modern browser. No build, account, package installation or API key is required to run it locally.
2. Edit [city.js](city.js). Set a unique `id` for browser storage, then change `name`, `title`, `role`, `tagline` and `letter`. Keep the five keys under `places` and change their labels. Interface strings are in `index.html` and `app.js`.
3. Replace `projects`, `tools`, `posts` and `contacts`. Each project and post has a `body` array of paragraphs and an optional `url`. Include local downloads alongside your site.
4. Replace the entire `resume` value with `null` to hide both résumé links, or use `{ url: 'https://example.org/resume.pdf' }` with your public URL. Set `secret` to a short story or `null` to disable the telescope. All source content is public, including the secret.
5. Commit to your own repository. Under **Settings → Pages**, select **Deploy from a branch**, choose **main** and **/ (root)**, and save. Open the URL shown after deployment. Any static host also works.

## Explore and test

Use Tab and Enter to enter buildings and Escape to return. The top controls cycle through day, dusk and night, plus clear skies, rain and snow. Progress and preferences stay in the current browser. Share a route such as `#profile`, `#resume` or `#journal/0`.

For local HTTP preview, run `python3 -m http.server 8000 --bind 127.0.0.1` and open [localhost](http://127.0.0.1:8000/). Run `node check.mjs` with Node.js 18+ to check local assets, data and scene coordinates. Map hotspots live in [scenes.js](scenes.js), colors in [style.css](style.css).

Copyright © 2026 Mr-shanqiu. Code is released under [GPL-3.0-only](LICENSE). The original scene images and previews have [separate artwork terms](media/ARTWORK.md).
