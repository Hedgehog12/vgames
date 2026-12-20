# vgames.vlasiichuk.pro

The website of the games by vlasiichuk.pro: the finished pages and the code
that builds them. Hosted on **Vercel** (project `vgames`); **every push to
`main` goes live**. This repository is public unless its setting says
otherwise, so put nothing here that must stay private.

## Layout

- `games/`, `hub.css`, `vercel.json`: the hub. `/` redirects to the Cat Number
  Match page.
- `cat-number-match/`: the game's page (EN, `de/`, `ua/`), `privacy/`, `play/`
  (the browser demo, a Flutter web build).
- `tool/landing/`: builds the game page and privacy pages from `strings.mjs`,
  `build.mjs` and `privacy-*.html`. Never edit the built pages by hand.
  `.vercelignore` keeps `tool/` off the website.
- `app-ads.txt`: AdMob. Keep it at the root.

Browser demo (`cat-number-match/play/`): built from the game repo, not here.
There run `tool/web_demo/build.sh`, then replace `cat-number-match/play/` with
its `build/web`. With `IOS_LIVE` the page adds `&ios=1`, so the demo's end
screen offers the App Store too.

Build: `node tool/landing/build.mjs`. Preview: `node tool/landing/serve.mjs`,
then http://localhost:4600/cat-number-match/de/.

The privacy pages must always match what the uploaded app does (all three
languages say the same). They are linked from the game, Play Console, App Store
Connect and Google Cloud: do not move them.

## App Store badges

On since 20 Dec 2026 (`IOS_LIVE` in `tool/landing/strings.mjs`), switched on by
Julian while the app was not yet in the EU App Store. Check with
`https://itunes.apple.com/lookup?id=6847818929&country=de`. To switch off: set
it to `false`, `node tool/landing/build.mjs`, commit, push.

## Terms page

Published 20 Dec 2026 (`TERMS_LIVE` true) on Julian's decision, before a legal
check. The master texts are in the game's private repository,
`docs/legal/terms-web/`. To change: edit them there, copy `terms-*.html` into
`tool/landing/`, build, push.
