// Builds the Cat Number Match landing page in three languages from
// strings.mjs:
//   cat-number-match/index.html     (English)
//   cat-number-match/de/index.html  (German)
//   cat-number-match/ua/index.html  (Ukrainian)
// Run from the repo root:  node tool/landing/build.mjs
// No packages needed. The style is in cat-number-match/page.css.
//
// Layout (2026-11-21, after the vlasiichuk.pro rebuild): a hero that fills
// the first screen (kicker, two-tone headline, one dark button that opens the
// demo, a risk line under it, the playable phone with a small self-playing
// board as the floating card), then sections that take turns white and grey:
// three cards, three moments from the game with its own lines, the cities,
// how to play as a roadmap, FAQ, a light and a dark closing card.

import { writeFileSync, readFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { LANGS, STORE_URL, APPSTORE_URL, IOS_LIVE, TERMS_LIVE } from './strings.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
// SITE_OUT builds a preview elsewhere, so this folder stays as it will be published.
const SITE = process.env.SITE_OUT || join(ROOT, 'cat-number-match');
const BASE = 'https://vgames.vlasiichuk.pro/cat-number-match/';
const GAME = '/cat-number-match/play/';
const ICONS = join(dirname(fileURLToPath(import.meta.url)), 'icons'); // copied from vlasiichuk.pro/v2.1/icons/svg

// Brand icons (v2.1, 1.5 stroke, one accent stroke), inlined once at build
// time.
const iconCache = {};
function icon(name) {
  if (!iconCache[name]) {
    const raw = readFileSync(join(ICONS, `${name}.svg`), 'utf8').trim();
    iconCache[name] = raw
      .replace(' width="24" height="24"', '')
      .replace(/ role="img" aria-label="[^"]*"/, ' aria-hidden="true" focusable="false"')
      .replace('<svg ', '<svg class="ic" ');
  }
  return iconCache[name];
}

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const PLAY_LOGO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4.1 2.3c-.3.3-.4.7-.4 1.2v17c0 .5.1.9.4 1.2l9.4-9.7-9.4-9.7zm10.6 8.5 2.6-2.7L6 1.6c-.4-.2-.8-.3-1.1-.2l9.8 9.4zm0 2.4-9.8 9.4c.3.1.7 0 1.1-.2l11.3-6.5-2.6-2.7zm6.1-2.2-2.5-1.5-2.8 2.9 2.8 2.9 2.5-1.5c.8-.5.8-1.8 0-2.8z"/></svg>';

const APPSTORE_PRIVACY = {
  en: ["Google's own policies apply.", "The links to the App Store open Apple's website, where Apple's own policies apply."],
  de: ['die eigenen Richtlinien von Google gelten.', 'Die Links zum App Store öffnen die Webseite von Apple, auf der die eigenen Richtlinien von Apple gelten.'],
  uk: ['де діють власні правила Google.', 'Посилання на App Store відкривають вебсайт Apple, де діють власні правила Apple.'],
};
function withAppStoreLink(body, key) {
  const [after, sentence] = APPSTORE_PRIVACY[key];
  if (!body.includes(after)) throw new Error(`privacy ${key}: sentence not found: ${after}`);
  return body.replace(after, `${after} ${sentence}`);
}

const BADGE_ALT = {
  en: { apple: 'Download on the App Store', google: 'Get it on Google Play' },
  de: { apple: 'Laden im App Store', google: 'Jetzt bei Google Play' },
  uk: { apple: 'Завантажити в App Store', google: 'Завантажити з Google Play' },
};

function page(key) {
  const c = LANGS[key];
  const up = c.dir ? '../' : '';
  const others = [
    ['en', 'EN', '/cat-number-match/?l=en'],
    ['de', 'DE', '/cat-number-match/de/'],
    ['uk', 'UA', '/cat-number-match/ua/'],
  ];
  const langLinks = others
    .map(([k, label, href]) =>
      k === key
        ? `<a href="#" aria-current="page" hreflang="${k}" lang="${k}" onclick="return false">${label}</a>`
        : `<a href="${href}" hreflang="${k}" lang="${k}">${label}</a>`)
    .join('\n        ');
  const demoHref = `${GAME}?lang=${c.demoLang}${IOS_LIVE ? '&ios=1' : ''}`;
  // With IOS_LIVE both official badges, unchanged artwork, Apple's first.
  const storeBtn = (cls) => IOS_LIVE
    ? `<div class="badges">
            <a class="badge-apple" href="${APPSTORE_URL}" target="_blank" rel="noopener"><img src="${up}brand/apple-${key}.svg" alt="${esc(BADGE_ALT[key].apple)}" height="46"></a>
            <a class="badge-google badge-google-${key}" href="${STORE_URL}" target="_blank" rel="noopener"><img src="${up}brand/google-${key}.png" alt="${esc(BADGE_ALT[key].google)}" width="156" height="60"></a>
          </div>`
    : `<a class="${cls}" href="${STORE_URL}" target="_blank" rel="noopener">${PLAY_LOGO}<span class="two"><small>${esc(c.store.small)}</small>Google Play</span></a>`;
  // The small header button: with two stores it leads to both badges.
  const headHref = IOS_LIVE ? '#get' : STORE_URL;

  const redirect = key === 'en' ? `
<script>
// First visit: open the page in the browser's language (German, Ukrainian),
// anything else stays English. A click on a language link (?l=) is never
// overridden.
(function () {
  if (/[?&]l=/.test(location.search)) return;
  var langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
  for (var i = 0; i < langs.length; i++) {
    var c = String(langs[i]).toLowerCase().split('-')[0];
    if (c === 'de') { location.replace('/cat-number-match/de/'); return; }
    if (c === 'uk') { location.replace('/cat-number-match/ua/'); return; }
    if (c === 'en') return;
  }
})();
</script>` : '';

  // Each card shows its point as a picture: crossed-out icons for what the
  // game does not do, a check for what it does, a ramp for the difficulty.
  // The full sentence stays for screen readers.
  const chip = (x) => `<li class="chip${x.no ? ' no' : ''}"><span class="chip-ic">${icon(x.icon)}</span><span>${esc(x.label)}</span></li>`;
  const ramp = (r) => `
          <div class="ramp" aria-hidden="true">
            <div class="ramp-bars">${[1, 2, 3, 4, 5, 6, 7].map((n) => `<i style="--n:${n}"></i>`).join('')}</div>
            <div class="ramp-labels"><span>${esc(r.from)}</span><span>${esc(r.to)}</span></div>
          </div>`;
  const cards = c.cards.items.map((it) => `
        <li class="card">
          <span class="tile">${icon(it.icon)}</span>
          <h3>${esc(it.h)}</h3>
          <div class="card-visual">
            <ul class="chips" aria-hidden="true">${it.chips.map(chip).join('')}</ul>${it.ramp ? ramp(it.ramp) : ''}
          </div>
          <p class="sr-only">${esc(it.p)}</p>
        </li>`).join('');

  // One moment after the other, screen and text taking turns left and right.
  const moments = c.moments.items.map((it, i) => `
        <li class="feature${i % 2 ? ' flip' : ''}">
          <div class="copy">
            <p class="eyebrow">${esc(it.eyebrow)}</p>
            <h3>${esc(it.h)}</h3>
            <p class="text">${esc(it.p)}</p>
          </div>
          <div class="shot"><div class="scr"><span class="sb" aria-hidden="true"><b>9:41</b><i></i></span><img src="${up}img/${c.imgLang}/${it.img}.png" alt="${esc(it.alt)}" width="540" height="1080" loading="lazy"></div></div>
        </li>`).join('');

  const cities = c.cities.list.map(([file, name, alt]) =>
    `<figure><img src="${up}img/cities/city_${file}.jpg" alt="${esc(alt || name)}" width="300" height="400" loading="lazy"><figcaption>${esc(name)}</figcaption></figure>`)
    .join('\n        ');

  const steps = c.steps.items.map((it, i) => `
        <li${i === c.steps.items.length - 1 ? ' class="last"' : ''}>
          <span class="dot">${icon(it.icon)}</span>
          <div><p class="step-h">${esc(it.h)}</p><p class="step-p">${esc(it.p)}</p></div>
        </li>`).join('');

  const faq = c.faq.items.map(([q, a]) => `
        <details>
          <summary>${esc(q)}</summary>
          <p>${esc(a)}</p>
        </details>`).join('');

  return `<!doctype html>
<html lang="${c.htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(c.title)}</title>
<meta name="description" content="${esc(c.description)}">
<meta name="theme-color" content="#ffffff">
<meta property="og:title" content="Cat Number Match">
<meta property="og:description" content="${esc(c.ogDescription)}">
<meta property="og:image" content="${BASE}img/en/1-board.png">
<meta property="og:locale" content="${c.ogLocale}">
<link rel="icon" href="${up}img/app-icon.png">
<link rel="canonical" href="${BASE}${c.dir}">
<link rel="alternate" hreflang="en" href="${BASE}">
<link rel="alternate" hreflang="de" href="${BASE}de/">
<link rel="alternate" hreflang="uk" href="${BASE}ua/">
<link rel="alternate" hreflang="x-default" href="${BASE}">
<link rel="preload" href="${up}fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${up}page.css">${redirect}
<!--
  GENERATED by tool/landing/build.mjs from tool/landing/strings.mjs
  in this repo. Edit those and run
  "node tool/landing/build.mjs"; do not edit this file by hand.
  Only this site's own files load. The demo (about 4.5 MB) loads after a tap
  and speaks this page's language (?lang=).
-->
</head>
<body>
<a class="skip" href="#main">${esc(c.skip)}</a>

<header class="site-header">
  <div class="wrap">
    <div class="head-left">
      <a class="brand" href="${c.home}"><img src="${up}brand/lockup-paper.svg" alt="vlasiichuk.pro" width="138" height="28"></a>
      <span class="crumb-sep" aria-hidden="true">/</span>
      <a class="hub" href="${c.hub}" title="${esc(c.hubLabel)}">vGames</a>
    </div>
    <span class="head-game"><img src="${up}img/app-icon.png" alt="" width="24" height="24">Cat Number Match</span>
    <div class="head-right">
      <nav class="lang" aria-label="${esc(c.langNav)}">
        ${langLinks}
      </nav>
      <a class="btn btn-sm head-cta" href="${headHref}"${IOS_LIVE ? '' : ' target="_blank" rel="noopener"'}>${esc(c.store.head)}</a>
    </div>
  </div>
</header>

<main id="main">

  <!-- 1. Hero (white): fills the first screen -->
  <section class="hero">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <p class="eyebrow">${esc(c.hero.kicker)}</p>
        <h1><span class="h-soft">${esc(c.hero.h1a)}</span> <span class="h-ink">${esc(c.hero.h1b)}</span></h1>
        <p class="lead">${esc(c.hero.lead)}</p>
        <ul class="pills">
          ${c.hero.facts.map((f) => `<li>${esc(f)}</li>`).join('\n          ')}
        </ul>
        <div class="cta">
          ${storeBtn('btn-primary btn-store')}
          <p class="micro">${esc(c.hero.micro)}</p>
          <p class="store-line"><a class="link-arrow" id="play-btn" href="${demoHref}">${esc(c.hero.tryLine)} <span aria-hidden="true">›</span></a></p>
        </div>
      </div>

      <div class="hero-visual">
        <div class="phone-col" id="phone-col" aria-label="${esc(c.phone.aria)}">
          <div class="pp-scale">
            <div class="pp">
              <div class="pp-screen" id="screen">
                <span class="pp-camera" aria-hidden="true"></span>
                <div class="pp-home">
                  <div class="pp-status" aria-hidden="true"><span id="sb-time">9:41</span><span class="pp-icons"><i></i><i></i></span></div>
                  <div class="pp-clock" id="clock" aria-hidden="true">9:41</div>
                  <div class="pp-date" id="date" aria-hidden="true"></div>
                  <button class="pp-app" type="button" id="app-icon" aria-label="${esc(c.phone.open)}">
                    <span class="pp-hint" aria-hidden="true">${esc(c.phone.hint)}</span>
                    <img src="${up}img/app-icon.png" alt="" width="72" height="72">
                    <span>Cat Number Match</span>
                  </button>
                  <span class="pp-gesture" aria-hidden="true"></span>
                </div>
                <div class="pp-window" id="app-window"></div>
              </div>
            </div>
          </div>
          <div class="pp-bar">
            <span id="phone-note">${esc(c.phone.note)}</span>
            <button class="pp-close" type="button" id="close-game" hidden>${esc(c.phone.close)}</button>
          </div>
        </div>

        <figure class="mb" id="board" aria-label="${esc(c.board.aria)}">
          <div class="mb-grid" id="board-grid" aria-hidden="true"></div>
          <figcaption class="mb-cap" aria-hidden="true">
            <img src="${up}img/app-icon.png" alt="" width="40" height="40">
            <span class="mb-say" id="board-say"></span>
          </figcaption>
          <p class="sr-only">${esc(c.board.sr)}</p>
        </figure>
      </div>
    </div>
  </section>

  <!-- HIDDEN until the real demo video exists: put its YouTube id into
       data-youtube-id and remove "hidden". -->
  <section class="section" hidden aria-labelledby="video-title">
    <div class="wrap narrow">
      <h2 id="video-title">${esc(c.video.title)}</h2>
      <div class="video" id="video" data-youtube-id="M7lc1UVf-VE">
        <button type="button" aria-label="${esc(c.video.aria)}">
          <img src="${up}img/video-poster.png" alt="${esc(c.video.alt)}" width="1024" height="500" loading="lazy">
          <span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.4-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg></span>
        </button>
      </div>
      <p class="fine video-note">${esc(c.video.note)} <a href="/cat-number-match/privacy/${c.dir}">${esc(c.video.privacy)}</a></p>
    </div>
  </section>

  <!-- 2. Three cards (grey) -->
  <section class="section panel" aria-labelledby="cards-title">
    <div class="wrap">
      <h2 id="cards-title" class="center">${esc(c.cards.title)}</h2>
      <ul class="cards">${cards}
      </ul>
    </div>
  </section>

  <!-- 3. Three moments from the game, with its own lines (white) -->
  <section class="section" aria-labelledby="moments-title">
    <div class="wrap">
      <h2 id="moments-title" class="center">${esc(c.moments.title)}</h2>
      <ul class="features">${moments}
      </ul>
    </div>
  </section>

  <!-- 4. Cities (grey) -->
  <section class="section panel" aria-labelledby="cities-title">
    <div class="wrap">
      <h2 id="cities-title" class="center"><span class="h-soft">${esc(c.cities.h2a)}</span> <span class="h-ink">${esc(c.cities.h2b)}</span></h2>
      <div class="cities" aria-label="${esc(c.cities.aria)}">
        ${cities}
      </div>
    </div>
  </section>

  <!-- 5. How to play, as a roadmap (white) -->
  <section class="section" aria-labelledby="steps-title">
    <div class="wrap">
      <h2 id="steps-title" class="center">${esc(c.steps.title)}</h2>
      <ol class="roadmap" style="--steps:${c.steps.items.length}">${steps}
      </ol>
      <p class="side-note"><span class="side-ic">${icon(c.steps.hint.icon)}</span><span><b>${esc(c.steps.hint.h)}</b> ${esc(c.steps.hint.p)}</span></p>
    </div>
  </section>

  <!-- 6. FAQ (grey) -->
  <section class="section panel" id="faq" aria-labelledby="faq-title">
    <div class="wrap narrow">
      <h2 id="faq-title">${esc(c.faq.title)}</h2>
      <div class="faq">${faq}
      </div>
    </div>
  </section>

  <!-- 7. Closing: a light and a dark card (white, above the grey footer) -->
  <section class="section final" aria-labelledby="final-title">
    <div class="wrap">
      <img class="icon" src="${up}img/app-icon.png" alt="" width="88" height="88">
      <h2 id="final-title">${esc(c.final.title)}</h2>
      <div class="duo">
        <div class="duo-card">
          <span class="tile">${icon('play')}</span>
          <h3>${esc(c.final.light.h)}</h3>
          <p>${esc(c.final.light.p)}</p>
          <a class="btn-primary" href="${demoHref}" data-demo>${icon('play')}${esc(c.hero.play)}</a>
        </div>
        <div class="duo-card dark"${IOS_LIVE ? ' id="get"' : ''}>
          <span class="tile">${icon('phone')}</span>
          <h3>${esc(c.final.dark.h)}</h3>
          <p>${esc(c.final.dark.p)}</p>
          ${storeBtn('btn-light')}
        </div>
      </div>
    </div>
  </section>

</main>

<footer class="site-footer">
  <div class="wrap">
    <div class="foot">
      <span>© 2026 Julian Vlasiichuk · <a href="${c.home}">vlasiichuk.pro</a></span>
      <nav aria-label="${esc(c.foot.legal)}">
        <a href="/cat-number-match/privacy/${c.dir}">${esc(c.foot.privacy)}</a>
        ${TERMS_LIVE ? `<a href="/cat-number-match/terms/${c.dir}">${esc(c.foot.terms)}</a>` : ''}
        <a href="${c.imprint}">${esc(c.foot.imprint)}</a>
        <a href="mailto:catnumbermatch@gmail.com">${esc(c.foot.contact)}</a>
      </nav>
    </div>
    <p class="foot-small">${esc(c.foot.tm)}</p>
  </div>
</footer>

<!-- Back to top: appears once the first screen is left. -->
<button type="button" class="to-top" id="to-top" aria-label="${esc(c.toTop)}" title="${esc(c.toTop)}">${icon('arrow-right')}</button>

<script>
// The board: a tiny copy of the game that plays three pairs by itself, so the
// page is clear before a word is read. Three rounds, then it rests (no loop
// while the visitor reads); still with reduced motion.
(function () {
  var T = ${JSON.stringify(c.board.T)};
  var DIGITS = [
    [6, 2, 3, 7, 9, 4, 1, 8, 2],
    [8, 1, 5, 5, 3, 9, 6, 2, 7],
    [4, 7, 9, 1, 2, 6, 3, 5, 8]
  ];
  var STEPS = [
    { a: [0, 2], b: [0, 3], say: T.one },
    { a: [1, 2], b: [1, 3], say: T.two },
    { a: [0, 5], b: [1, 6], say: T.three }
  ];
  var ROUNDS = 3;
  var grid = document.getElementById('board-grid');
  var say = document.getElementById('board-say');
  if (!grid) return;
  var tiles = {};
  DIGITS.forEach(function (row, r) {
    row.forEach(function (d, c) {
      var t = document.createElement('span');
      t.className = 'mb-tile';
      t.textContent = d;
      grid.appendChild(t);
      tiles[r + ',' + c] = t;
    });
  });
  function tile(p) { return tiles[p[0] + ',' + p[1]]; }
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    tile(STEPS[0].a).classList.add('pick'); tile(STEPS[0].b).classList.add('pick');
    say.textContent = T.still;
    return;
  }
  say.textContent = T.intro;
  var round = 0, started = false;
  function wait(ms, fn) { setTimeout(fn, ms); }
  function reset() { Object.keys(tiles).forEach(function (k) { tiles[k].className = 'mb-tile'; }); }
  function play(i) {
    if (i === STEPS.length) {
      round++;
      if (round >= ROUNDS) { say.textContent = T.end; return; }
      wait(1800, function () { reset(); wait(500, function () { play(0); }); });
      return;
    }
    var st = STEPS[i], a = tile(st.a), b = tile(st.b);
    if (i === 0 && round === 0) say.textContent = T.intro;
    wait(900, function () {
      a.classList.add('pick');
      wait(550, function () {
        b.classList.add('pick');
        wait(550, function () {
          say.textContent = st.say;
          a.classList.add('gone'); b.classList.add('gone');
          wait(1500, function () { play(i + 1); });
        });
      });
    });
  }
  function start() { if (started) return; started = true; play(0); }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (e) { if (e[0].isIntersecting) start(); }, { threshold: 0.4 })
      .observe(document.getElementById('board'));
  } else { start(); }
})();
</script>
<script>
(function () {
  var GAME = '${GAME}';
  var LANG = '${c.demoLang}';
  var LOCALE = '${c.locale}';
  var col = document.getElementById('phone-col');
  var wide = window.matchMedia('(min-width: 900px)');

  // The phone's clock shows the visitor's own time.
  function tick() {
    var now = new Date();
    var t = now.toLocaleTimeString(LOCALE, { hour: 'numeric', minute: '2-digit' }).replace(/\\s?[AP]M$/i, '');
    document.getElementById('clock').textContent = t;
    document.getElementById('sb-time').textContent = t;
    document.getElementById('date').textContent = now.toLocaleDateString(LOCALE, { weekday: 'long', day: 'numeric', month: 'long' });
  }
  tick();
  setInterval(tick, 30000);

  // The phone scales with the first screen (window height minus the header
  // and the hero's padding), so the hero never needs a scroll.
  function fit() {
    var s = Math.min(1, Math.max(0.5, (window.innerHeight - 56 - 64 - 40) / 764));
    col.style.setProperty('--s', s.toFixed(3));
  }
  fit();
  window.addEventListener('resize', fit);

  // The demo's code is fetched in the background once the visitor shows
  // interest, so it opens faster.
  var warmed = false;
  function warm() {
    if (warmed) return; warmed = true;
    ['main.dart.js', 'flutter_bootstrap.js'].forEach(function (f) {
      var l = document.createElement('link'); l.rel = 'prefetch'; l.href = GAME + f; document.head.appendChild(l);
    });
  }
  function gameFrame() {
    var f = document.createElement('iframe');
    f.src = GAME + '?lang=' + LANG${IOS_LIVE ? " + '&ios=1'" : ''};
    f.title = ${JSON.stringify(c.phone.frameTitle)};
    f.allow = 'autoplay; fullscreen';
    return f;
  }

  // In the phone: the app window grows from the icon, like on Android.
  var win = document.getElementById('app-window');
  var icon = document.getElementById('app-icon');
  var closeBtn = document.getElementById('close-game');
  var note = document.getElementById('phone-note');
  var noteText = note.textContent;
  function openInPhone() {
    var screen = document.getElementById('screen').getBoundingClientRect();
    var r = icon.querySelector('img').getBoundingClientRect();
    var s = parseFloat(getComputedStyle(col).getPropertyValue('--s')) || 1;
    win.style.setProperty('--ox', ((r.left + r.width / 2 - screen.left) / s) + 'px');
    win.style.setProperty('--oy', ((r.top + r.height / 2 - screen.top) / s) + 'px');
    if (!win.firstChild) win.appendChild(gameFrame());
    requestAnimationFrame(function () { win.classList.add('open'); });
    col.parentNode.classList.add('playing');
    closeBtn.hidden = false;
    note.textContent = ${JSON.stringify(c.phone.playing)};
  }
  function closePhone() {
    win.classList.remove('open');
    col.parentNode.classList.remove('playing');
    closeBtn.hidden = true;
    note.textContent = noteText;
    icon.focus();
  }
  icon.addEventListener('click', openInPhone);
  closeBtn.addEventListener('click', closePhone);
  col.addEventListener('pointerenter', warm);
  icon.addEventListener('focus', warm);

  // The dark buttons: on a wide screen the demo opens in the phone (scrolled
  // into view first); on a phone the link opens the demo full screen.
  function playHere(e) {
    if (!wide.matches) return;
    e.preventDefault();
    warm();
    var top = col.getBoundingClientRect().top + window.scrollY - 80;
    if (Math.abs(window.scrollY - Math.max(0, top)) > 40) window.scrollTo({ top: 0, behavior: 'smooth' });
    openInPhone();
  }
  document.getElementById('play-btn').addEventListener('click', playHere);
  document.getElementById('play-btn').addEventListener('pointerenter', warm);
  Array.prototype.forEach.call(document.querySelectorAll('[data-demo]'), function (a) { a.addEventListener('click', playHere); });

  // Back to top: shown below the first screen, scrolls this page only.
  var top = document.getElementById('to-top');
  function topState() { top.toggleAttribute('data-visible', window.scrollY > window.innerHeight * 0.8); }
  topState();
  window.addEventListener('scroll', topState, { passive: true });
  top.addEventListener('click', function () {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });

  // The video: YouTube loads only now, without its tracking cookies.
  var video = document.getElementById('video');
  video.querySelector('button').addEventListener('click', function () {
    var id = video.getAttribute('data-youtube-id');
    var f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0&modestbranding=1&hl=' + LANG;
    f.title = ${JSON.stringify(c.video.aria)};
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    video.innerHTML = '';
    video.appendChild(f);
  });
})();
</script>
</body>
</html>
`;
}

// The legal pages (privacy policy, terms of service) in three languages: the English text comes word for word
// from the live page (privacy-en.html), German and Ukrainian are translations
// of it (privacy-de.html, privacy-uk.html). The layout is the landing page's.
// English: /cat-number-match/privacy/, German: .../privacy/de/, Ukrainian:
// .../privacy/ua/. Paths are absolute, so the depth does not matter.
const LEGAL_TITLE = {
  privacy: { en: 'Privacy Policy', de: 'Datenschutzerklärung', uk: 'Політика конфіденційності' },
  // Terms of service: tool/landing/terms-*.html, live at /cat-number-match/terms/ (DE terms/de/, UK terms/ua/).
  terms: { en: 'Terms of Service', de: 'Nutzungsbedingungen', uk: 'Умови використання' },
};
const GAME_PAGE = { en: '/cat-number-match/?l=en', de: '/cat-number-match/de/', uk: '/cat-number-match/ua/' };
const legalUrl = (kind, k) => `/cat-number-match/${kind}/` + LANGS[k].dir;
function legalPage(kind, key) {
  const c = LANGS[key];
  const A = '/cat-number-match/';
  const langLinks = [['en', 'EN'], ['de', 'DE'], ['uk', 'UA']]
    .map(([k, label]) => k === key
      ? `<a href="#" aria-current="page" hreflang="${k}" lang="${k}" onclick="return false">${label}</a>`
      : `<a href="${legalUrl(kind, k)}" hreflang="${k}" lang="${k}">${label}</a>`)
    .join('\n        ');
  const body = readFileSync(join(dirname(fileURLToPath(import.meta.url)), `${kind}-${key}.html`), 'utf8')
    .replace(/^<!--[\s\S]*?-->\s*/, '');
  // With IOS_LIVE the page also links to the App Store: say so after the
  // sentence about the Google Play links.
  const linked = IOS_LIVE && kind === 'privacy' ? withAppStoreLink(body, key) : body;
  return `<!doctype html>
<html lang="${c.htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${LEGAL_TITLE[kind][key]} · Cat Number Match</title>
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="${A}img/app-icon.png">
<link rel="canonical" href="${BASE}${kind}/${c.dir}">
<link rel="alternate" hreflang="en" href="${BASE}${kind}/">
<link rel="alternate" hreflang="de" href="${BASE}${kind}/de/">
<link rel="alternate" hreflang="uk" href="${BASE}${kind}/ua/">
<link rel="preload" href="${A}fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${A}page.css">
<!--
  GENERATED by tool/landing/build.mjs from tool/landing/${kind}-${key}.html.
  Edit the text there (all three languages together) (it must match what the uploaded build does), then run
  "node tool/landing/build.mjs".
-->
</head>
<body>
<a class="skip" href="#main">${esc(c.skip)}</a>

<header class="site-header">
  <div class="wrap">
    <div class="head-left">
      <a class="brand" href="${c.home}"><img src="${A}brand/lockup-paper.svg" alt="vlasiichuk.pro" width="138" height="28"></a>
      <span class="crumb-sep" aria-hidden="true">/</span>
      <a class="hub" href="${c.hub}" title="${esc(c.hubLabel)}">vGames</a>
    </div>
    <a class="head-game is-link" href="${GAME_PAGE[key]}"><img src="${A}img/app-icon.png" alt="" width="24" height="24">Cat Number Match</a>
    <div class="head-right">
      <nav class="lang" aria-label="${esc(c.langNav)}">
        ${langLinks}
      </nav>
      <a class="btn btn-sm head-cta" href="${IOS_LIVE ? `${GAME_PAGE[key]}#get` : STORE_URL}"${IOS_LIVE ? '' : ' target="_blank" rel="noopener"'}>${esc(c.store.head)}</a>
    </div>
  </div>
</header>

<main id="main" class="legal">
  <div class="legal-wrap">
    <p class="back"><a class="link-arrow" href="${GAME_PAGE[key]}"><span aria-hidden="true">‹</span> Cat Number Match</a></p>
    <h1>${LEGAL_TITLE[kind][key]}</h1>
    <div class="legal-body">
${linked.trim()}
    </div>
    <p class="legal-foot"><a href="${c.imprint}">${esc(c.foot.imprint)}</a> · <a href="mailto:catnumbermatch@gmail.com">${esc(c.foot.contact)}</a></p>
  </div>
</main>

<footer class="site-footer">
  <div class="wrap">
    <div class="foot">
      <span>© 2026 Julian Vlasiichuk · <a href="${c.home}">vlasiichuk.pro</a></span>
      <nav aria-label="${esc(c.foot.legal)}">
        <a href="${legalUrl('privacy', key)}"${kind === 'privacy' ? ' aria-current="page"' : ''}>${esc(c.foot.privacy)}</a>
        ${TERMS_LIVE || kind === 'terms' ? `<a href="${legalUrl('terms', key)}"${kind === 'terms' ? ' aria-current="page"' : ''}>${esc(c.foot.terms)}</a>` : ''}
        <a href="${c.imprint}">${esc(c.foot.imprint)}</a>
        <a href="mailto:catnumbermatch@gmail.com">${esc(c.foot.contact)}</a>
      </nav>
    </div>
    <p class="foot-small">${esc(c.foot.tm)}</p>
  </div>
</footer>

<button type="button" class="to-top" id="to-top" aria-label="${esc(c.toTop)}" title="${esc(c.toTop)}">${icon('arrow-right')}</button>
<script>
(function () {
  var top = document.getElementById('to-top');
  function topState() { top.toggleAttribute('data-visible', window.scrollY > window.innerHeight * 0.8); }
  topState();
  window.addEventListener('scroll', topState, { passive: true });
  top.addEventListener('click', function () {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });
})();
</script>
</body>
</html>
`;
}
for (const kind of Object.keys(LEGAL_TITLE)) {
  for (const key of Object.keys(LANGS)) {
    // The Terms texts are not in this public repository until they are
    // published (README.md): without them, no Terms pages are written.
    if (!existsSync(join(dirname(fileURLToPath(import.meta.url)), `${kind}-${key}.html`))) continue;
    const out = join(SITE, kind, LANGS[key].dir, 'index.html');
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, legalPage(kind, key));
    console.log('wrote', out);
  }
}

for (const key of Object.keys(LANGS)) {
  const out = join(SITE, LANGS[key].dir, 'index.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, page(key));
  console.log('wrote', out);
}
