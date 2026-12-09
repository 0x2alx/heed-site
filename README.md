# heed-site

Public pages for the Heed Android app, served by GitHub Pages:

- `index.html`: home
- `faq.html`: FAQ (the app's Help section links here)
- `privacy.html`: privacy policy (linked from Google Play and the Connect IQ store)
- `themes.html`: app themes guide
- `404.html`: GitHub Pages' not-found page. It uses absolute `/heed-site/...` paths (it is served at any missing URL),
  so its nav and footer are edited by hand when pages change, and a repo rename or custom domain needs its paths updated.

Plain HTML, no build step and no third-party requests:
- `style.css`: the whole look. Luckiest Guy sets the headlines, page titles and step numbers; Lilita One sets the
  name, sublines, section headings, card and step titles, chips and text links. Everything that moves is in its
  screen-only `prefers-reduced-motion: no-preference` block, so reduced motion and print show a still, complete page.
- `site.js` (landing page only): reveals the steps and link tiles as they scroll in, and starts the silent demo video
  (not with reduced motion or Save-Data). The small script in `index.html`'s head pairs with it: it hides those items
  for the reveal and shows them again after 3 s if `site.js` never runs. Keep the two together.
- `fonts/`: the two fonts as woff2 with their licences; `fonts/NOTICE.md` has their copyright and versions.
- `assets/`: logo, favicon, the official Google Play badge, the promo video and its poster.

`style.css`, `site.js` and `fonts/` are identical in snug-site (so the stylesheet carries Snug's few rules too, such
as `.tiles` and `.gridpic`), and snug-site's `index.html` carries the same head script. Change both repos together.
With the two repos checked out side by side, these should print nothing:

    cmp style.css ../snug-site/style.css
    cmp site.js ../snug-site/site.js
    diff -r fonts ../snug-site/fonts
