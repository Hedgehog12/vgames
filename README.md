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

Build: `node tool/landing/build.mjs`. Preview: `node tool/landing/serve.mjs`,
then http://localhost:4600/cat-number-match/de/.

The privacy pages must always match what the uploaded app does (all three
languages say the same). They are linked from the game, Play Console, App Store
Connect and Google Cloud: do not move them.

## Release day: App Store badges

Both stores are ready but switched off (`IOS_LIVE = false` in
`tool/landing/strings.mjs`). Switch on only when the App Store link opens the
game in Germany too
(`https://itunes.apple.com/lookup?id=6847818929&country=de` returns a result)
and Julian says so.

**The one step:** set `IOS_LIVE` to `true`, run `node tool/landing/build.mjs`,
commit and push.

- It adds both official badges (Apple's first), the iOS and iPadOS wording,
  Apple's trademark line and one App Store sentence on the privacy pages.
- Preview without switching on: copy this folder to a temporary one, run
  `IOS_LIVE=1 SITE_OUT=<folder>/cat-number-match node tool/landing/build.mjs`,
  then `SITE_ROOT=<folder> node tool/landing/serve.mjs`.
- `brand/apple-*.svg` and `brand/google-*.png` are Apple's and Google's own
  files: never edit them.

## Terms page (not published)

The draft texts are in the game's private repository, `docs/legal/terms-web/`.
To publish: copy `terms-*.html` into `tool/landing/`, set `TERMS_LIVE` to
`true`, build, push.
