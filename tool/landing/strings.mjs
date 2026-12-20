// Texts of the Cat Number Match landing page, one block per language.
// German uses the formal "Sie", Ukrainian the formal "Ви". Claim nothing the
// game does not do. No ads, no paid version on this page.
//
// STORE: everything that names Google Play sits in `store` (and `final.dark`),
// so the wording can change in one place once the game is public in the store.
// The quotes in `moments` are the game's own lines, copied word for word from
// lib/l10n/app_*.arb (catRefusedNotNeighbours, catHungrySays,
// dailyPuzzleSolved). Never put invented player quotes here.

export const STORE_URL = 'https://play.google.com/store/apps/details?id=pro.vlasiichuk.cat_number_match';
export const APPSTORE_URL = 'https://apps.apple.com/app/id6847818929';

// Release switches (README.md, "Release day"). The environment variable
// of the same name (=1) switches one on for a preview.
// IOS_LIVE: both store badges and the iOS and iPadOS wording. Set to true
// only once the App Store link opens the game in the EU too.
export const IOS_LIVE = false || process.env.IOS_LIVE === '1';
// TERMS_LIVE: the footer link to the Terms page (not published yet).
export const TERMS_LIVE = false || process.env.TERMS_LIVE === '1';

export const LANGS = {
  en: {
    htmlLang: 'en',
    demoLang: 'en',
    locale: 'en-GB',
    ogLocale: 'en_US',
    dir: '',
    imgLang: 'en',
    home: 'https://vlasiichuk.pro/',
    imprint: 'https://vlasiichuk.pro/imprint',
    title: 'Cat Number Match · a calm number matching game to train your focus',
    description: 'A calm number matching game for Android: take a real break, train your focus, and let your cat cheer you on. Try the first 3 levels right here in your browser.',
    ogDescription: 'A calm number matching game to train your focus, with a cat that cheers you on. Try 3 levels in your browser.',
    skip: 'Skip to content',
    hub: '/games/?l=en',
    hubLabel: 'All games by vlasiichuk.pro',
    toTop: 'Back to top',
    langNav: 'Language',
    store: {
      head: 'Get it free',
      small: 'Get it free on',
      line: 'Or get the full game free on Google Play',
    },
    hero: {
      kicker: 'A calm number puzzle for short breaks',
      h1a: 'Find the pairs.',
      h1b: 'Clear your head.',
      lead: 'Train your focus in a spare moment, with a cat that cheers you on.',
      facts: ['Free to play', 'Works offline', 'No account'],
      play: 'Play in your browser',
      micro: 'Free to play · Android · Ages 13+',
      tryLine: 'Or try the first 3 levels in your browser',
    },
    board: {
      aria: 'How the game works: tap two numbers that are the same or add up to 10, and they clear.',
      sr: 'Tap two numbers that are the same, or that add up to 10, and they disappear. Clear the whole board to win the level.',
      T: { intro: 'Tap two numbers that make 10, or are the same.', one: '3 + 7 = 10. Cleared!', two: 'Two of the same. Cleared!', three: '4 + 6 = 10, even across a corner.', end: 'Now you try!', still: '3 + 7 = 10' },
    },
    phone: {
      aria: 'Play the game in this phone',
      open: 'Open Cat Number Match, demo version',
      hint: 'Tap to play',
      note: 'Demo version: the first 3 levels to try out',
      playing: 'Playing the demo version',
      close: 'Close the game',
      frameTitle: 'Cat Number Match · demo version',
    },
    video: {
      title: '30 seconds of play',
      aria: 'Play the demo video (loads YouTube)',
      alt: 'Cat Number Match: match pairs, make your cat happy',
      note: 'The video plays from YouTube once you click it.',
      privacy: 'Privacy',
    },
    cards: {
      title: 'A short break should feel like one.',
      items: [
        { chips: [{ icon: 'clock', label: 'No timer', no: true }, { icon: 'heart', label: 'No lives', no: true }, { icon: 'lock', label: 'No getting stuck', no: true }, { icon: 'check', label: 'Every board clearable' }], icon: 'clock', h: 'A break with zero pressure', p: 'No timer, no lives, no getting stuck. Take all the time you want: every board is proven clearable, and "Add numbers" gives you more pairs when you run out.' },
        { chips: [{ icon: 'search', label: 'Spot pairs' }, { icon: 'idea', label: 'Look ahead' }], ramp: { from: 'easy', to: 'a real challenge' }, icon: 'idea', h: 'A workout for your focus', p: 'Spotting pairs, looking ahead, staying with one thing: a gentle exercise for your attention. A short break is enough, and the levels grow from easy to a real challenge.' },
        { chips: [{ icon: 'wifi', label: 'No internet needed', no: true }, { icon: 'user', label: 'No account', no: true }, { icon: 'phone', label: 'Saved on your phone' }], icon: 'phone', h: 'Plays anywhere, even offline', p: 'The game works fully offline, needs no account, and your progress is saved on your phone.' },
      ],
    },
    moments: {
      title: 'What the game is like',
      quoteLabel: 'From the game',
      items: [
        { eyebrow: 'Mistakes are fine', h: 'Wrong pair? Your cat tells you why.', p: 'No lives, no timer, no penalty. Your cat explains what is off.', quote: 'These two are not neighbours', img: '2-refused', alt: 'The cat explains in a speech bubble why two numbers are not a pair' },
        { eyebrow: 'A reason to smile', h: 'A cat that is happy to see you.', p: 'Choose your cat and give it a name. It is happy about your achievements, and you look after it: feed it, pet it, play with it.', quote: 'My tummy is rumbling!', img: '5-room', alt: "The cat's room with its food and happiness bars" },
        { eyebrow: 'Always something new', h: 'A new puzzle every day, and a world to travel.', p: 'A daily puzzle: a fresh challenge every day. And 50 cities on the road map, from Paris to Kyoto, each with its landmark and its own outfits for your cat.', quote: 'Daily puzzle solved!', img: '7-daily', alt: 'The daily puzzle calendar with a paw on every solved day' },
      ],
    },
    cities: {
      h2a: 'From Paris to Kyoto.',
      h2b: '50 cities, each with its landmark.',
      aria: 'Some of the 50 cities',
      list: [['paris', 'Paris', 'Paris with the Eiffel Tower'], ['kyoto', 'Kyoto'], ['new_york', 'New York'], ['cairo', 'Cairo'], ['istanbul', 'Istanbul'], ['lisbon', 'Lisbon'], ['kyiv', 'Kyiv'], ['rio_de_janeiro', 'Rio de Janeiro']],
    },
    steps: {
      title: 'How to play',
      items: [
        { icon: 'search', h: 'Find pairs', p: 'Two of the same, or two that make 10' },
        { icon: 'check', h: 'Complete the task', p: 'Every level has its own task, worth a star' },
        { icon: 'sparkle', h: 'Clear the board', p: 'Level won' },
      ],
      hint: { icon: 'plus', h: 'No pairs left?', p: '"Add numbers" gives you more.' },
    },
    faq: {
      title: 'Good to know',
      items: [
        ['Is it really free?', 'Yes. Every level, the daily puzzle and the cat are free.'],
        ['Do I need the internet?', 'No. The game works fully offline, needs no account, and your progress is saved on your phone.'],
        ['Is it hard?', 'It starts gently and gets harder level by level, up to a real challenge. Every board can be cleared, and hints, undo and "Add numbers" are there when you need them.'],
        ["What if I don't play for a few days?", 'Nothing bad happens. The game waits for you. Your cat may get a little hungry, and a free treat always works. A streak freeze can save your streak for a missed day.'],
        ['Is it easy on the eyes and the battery?', 'There is a dark mode for the evening, and while you think, nothing on screen moves, so it is light on your battery.'],
        ['Is there an iPhone version?', 'Not yet. Cat Number Match is for Android first.'],
        ['Is it for children?', 'The game is set up for players aged 13 and up.'],
      ],
    },
    final: {
      title: 'Give your brain a good break.',
      light: { h: 'Try it now', p: 'The first 3 levels right in your browser, no download.' },
      dark: { h: 'The full game on your phone', p: 'Free to play · Android · Ages 13+' },
    },
    foot: { legal: 'Legal', privacy: 'Privacy', terms: 'Terms', imprint: 'Imprint', contact: 'Contact', tm: 'Google Play and the Google Play logo are trademarks of Google LLC.' },
  },

  de: {
    htmlLang: 'de',
    demoLang: 'de',
    locale: 'de-DE',
    ogLocale: 'de_DE',
    dir: 'de/',
    imgLang: 'de',
    home: 'https://vlasiichuk.pro/de',
    imprint: 'https://vlasiichuk.pro/de/imprint',
    title: 'Cat Number Match · ein ruhiges Zahlenspiel für mehr Fokus',
    description: 'Ein ruhiges Zahlenspiel für Android: eine echte Pause, mehr Fokus, und Ihre Katze feuert Sie an. Probieren Sie die ersten 3 Level direkt hier im Browser aus.',
    ogDescription: 'Ein ruhiges Zahlenspiel für mehr Fokus, mit einer Katze, die Sie anfeuert. Probieren Sie 3 Level im Browser aus.',
    skip: 'Zum Inhalt springen',
    hub: '/games/de/',
    hubLabel: 'Alle Spiele von vlasiichuk.pro',
    toTop: 'Nach oben',
    langNav: 'Sprache',
    store: {
      head: 'Kostenlos laden',
      small: 'Kostenlos bei',
      line: 'Oder das ganze Spiel kostenlos bei Google Play laden',
    },
    hero: {
      kicker: 'Ein ruhiges Zahlenrätsel für kurze Pausen',
      h1a: 'Paare finden.',
      h1b: 'Kopf frei machen.',
      lead: 'Trainieren Sie Ihren Fokus in einem freien Moment, mit einer Katze, die Sie anfeuert.',
      facts: ['Kostenlos spielen', 'Funktioniert offline', 'Kein Konto'],
      play: 'Im Browser spielen',
      micro: 'Kostenlos spielen · Android · ab 13 Jahren',
      tryLine: 'Oder die ersten 3 Level im Browser ausprobieren',
    },
    board: {
      aria: 'So funktioniert das Spiel: Tippen Sie zwei Zahlen an, die gleich sind oder zusammen 10 ergeben, und sie verschwinden.',
      sr: 'Tippen Sie zwei Zahlen an, die gleich sind oder zusammen 10 ergeben, dann verschwinden sie. Räumen Sie das ganze Feld leer, um das Level zu gewinnen.',
      T: { intro: 'Tippen Sie zwei Zahlen an, die zusammen 10 ergeben oder gleich sind.', one: '3 + 7 = 10. Geschafft!', two: 'Zweimal dieselbe Zahl. Geschafft!', three: '4 + 6 = 10, sogar über die Ecke.', end: 'Jetzt Sie!', still: '3 + 7 = 10' },
    },
    phone: {
      aria: 'Spielen Sie das Spiel in diesem Handy',
      open: 'Cat Number Match öffnen, Demo-Version',
      hint: 'Zum Spielen tippen',
      note: 'Demo-Version: die ersten 3 Level zum Ausprobieren',
      playing: 'Sie spielen die Demo-Version',
      close: 'Spiel schließen',
      frameTitle: 'Cat Number Match · Demo-Version',
    },
    video: {
      title: '30 Sekunden Spielspaß',
      aria: 'Demo-Video abspielen (lädt YouTube)',
      alt: 'Cat Number Match: Paare finden, die Katze glücklich machen',
      note: 'Das Video läuft über YouTube, sobald Sie es anklicken.',
      privacy: 'Datenschutz',
    },
    cards: {
      title: 'Eine kurze Pause soll sich auch wie eine anfühlen.',
      items: [
        { chips: [{ icon: 'clock', label: 'Kein Timer', no: true }, { icon: 'heart', label: 'Keine Leben', no: true }, { icon: 'lock', label: 'Kein Festhängen', no: true }, { icon: 'check', label: 'Jedes Feld lösbar' }], icon: 'clock', h: 'Eine Pause ohne Druck', p: 'Kein Timer, keine Leben, kein Festhängen. Nehmen Sie sich so viel Zeit, wie Sie wollen: Jedes Feld ist nachweislich lösbar, und „Mehr Zahlen“ gibt Ihnen neue Paare, wenn sie Ihnen ausgehen.' },
        { chips: [{ icon: 'search', label: 'Paare entdecken' }, { icon: 'idea', label: 'Vorausschauen' }], ramp: { from: 'leicht', to: 'richtig knifflig' }, icon: 'idea', h: 'Ein Training für Ihren Fokus', p: 'Paare entdecken, vorausschauen, bei einer Sache bleiben: eine sanfte Übung für Ihre Aufmerksamkeit. Eine kurze Pause reicht, und die Level werden von leicht bis richtig knifflig.' },
        { chips: [{ icon: 'wifi', label: 'Kein Internet nötig', no: true }, { icon: 'user', label: 'Kein Konto', no: true }, { icon: 'phone', label: 'Auf Ihrem Handy gespeichert' }], icon: 'phone', h: 'Überall spielbar, auch offline', p: 'Das Spiel läuft komplett offline, braucht kein Konto, und Ihr Fortschritt wird auf Ihrem Handy gespeichert.' },
      ],
    },
    moments: {
      title: 'So fühlt sich das Spiel an',
      quoteLabel: 'Aus dem Spiel',
      items: [
        { eyebrow: 'Fehler sind okay', h: 'Falsches Paar? Ihre Katze sagt Ihnen, warum.', p: 'Keine Leben, kein Timer, keine Strafe. Ihre Katze erklärt Ihnen, was nicht passt.', quote: 'Die beiden sind keine Nachbarn', img: '2-refused', alt: 'Die Katze erklärt in einer Sprechblase, warum zwei Zahlen kein Paar sind' },
        { eyebrow: 'Ein Grund zum Lächeln', h: 'Eine Katze, die sich freut, Sie zu sehen.', p: 'Suchen Sie sich Ihre Katze aus und geben Sie ihr einen Namen. Sie freut sich über Ihre Erfolge, und Sie kümmern sich um sie: füttern, streicheln, spielen.', quote: 'Mein Bauch grummelt!', img: '5-room', alt: 'Das Zimmer der Katze mit Futter- und Glücksbalken' },
        { eyebrow: 'Immer etwas Neues', h: 'Jeden Tag ein neues Rätsel und eine Welt zum Bereisen.', p: 'Ein Tagesrätsel: jeden Tag eine neue Herausforderung. Und 50 Städte auf der Karte, von Paris bis Kyoto, jede mit ihrem Wahrzeichen und eigenen Outfits für Ihre Katze.', quote: 'Tagesrätsel gelöst!', img: '7-daily', alt: 'Der Kalender der Tagesrätsel mit einer Pfote an jedem gelösten Tag' },
      ],
    },
    cities: {
      h2a: 'Von Paris bis Kyoto.',
      h2b: '50 Städte, jede mit ihrem Wahrzeichen.',
      aria: 'Einige der 50 Städte',
      list: [['paris', 'Paris', 'Paris mit dem Eiffelturm'], ['kyoto', 'Kyoto'], ['new_york', 'New York'], ['cairo', 'Kairo'], ['istanbul', 'Istanbul'], ['lisbon', 'Lissabon'], ['kyiv', 'Kyiv'], ['rio_de_janeiro', 'Rio de Janeiro']],
    },
    steps: {
      title: 'So spielen Sie',
      items: [
        { icon: 'search', h: 'Paare finden', p: 'Zwei gleiche Zahlen oder zusammen 10' },
        { icon: 'check', h: 'Aufgabe erfüllen', p: 'Jedes Level hat seine eigene Aufgabe, für einen Stern' },
        { icon: 'sparkle', h: 'Feld leeren', p: 'Level gewonnen' },
      ],
      hint: { icon: 'plus', h: 'Keine Paare mehr?', p: '„Mehr Zahlen“ gibt Ihnen neue.' },
    },
    faq: {
      title: 'Gut zu wissen',
      items: [
        ['Ist es wirklich kostenlos?', 'Ja. Jedes Level, das Tagesrätsel und die Katze sind kostenlos.'],
        ['Brauche ich Internet?', 'Nein. Das Spiel läuft komplett offline, braucht kein Konto, und Ihr Fortschritt wird auf Ihrem Handy gespeichert.'],
        ['Ist es schwer?', 'Es beginnt sanft und wird Level für Level schwerer, bis zu einer echten Herausforderung. Jedes Feld ist lösbar, und Tipps, „Zurücknehmen“ und „Mehr Zahlen“ helfen Ihnen, wenn Sie sie brauchen.'],
        ['Was, wenn ich ein paar Tage nicht spiele?', 'Nichts Schlimmes passiert. Das Spiel wartet auf Sie. Ihre Katze wird vielleicht etwas hungrig, und ein kostenloser Snack klappt immer. Ein Serienschutz kann Ihre Serie für einen verpassten Tag retten.'],
        ['Schont es Augen und Akku?', 'Es gibt einen Dunkelmodus für den Abend, und solange Sie nachdenken, bewegt sich auf dem Bildschirm nichts, das schont den Akku.'],
        ['Gibt es eine iPhone-Version?', 'Noch nicht. Cat Number Match erscheint zuerst für Android.'],
        ['Ist es für Kinder?', 'Das Spiel ist für Spieler ab 13 Jahren ausgelegt.'],
      ],
    },
    final: {
      title: 'Gönnen Sie Ihrem Gehirn eine kleine Pause.',
      light: { h: 'Gleich ausprobieren', p: 'Die ersten 3 Level direkt im Browser, ohne Download.' },
      dark: { h: 'Das ganze Spiel auf Ihrem Handy', p: 'Kostenlos spielen · Android · ab 13 Jahren' },
    },
    foot: { legal: 'Rechtliches', privacy: 'Datenschutz', terms: 'Nutzungsbedingungen', imprint: 'Impressum', contact: 'Kontakt', tm: 'Google Play und das Google-Play-Logo sind Marken von Google LLC.' },
  },

  uk: {
    htmlLang: 'uk',
    demoLang: 'uk',
    locale: 'uk-UA',
    ogLocale: 'uk_UA',
    dir: 'ua/',
    imgLang: 'uk',
    home: 'https://vlasiichuk.pro/ua',
    imprint: 'https://vlasiichuk.pro/ua/imprint',
    title: 'Cat Number Match · спокійна гра з числами для кращої концентрації',
    description: 'Спокійна гра з числами для Android: справжня перерва, краща концентрація, а котик підбадьорює Вас. Спробуйте перші 3 рівні просто тут, у браузері.',
    ogDescription: 'Спокійна гра з числами для концентрації, з котиком, який підбадьорює Вас. Спробуйте 3 рівні в браузері.',
    skip: 'Перейти до змісту',
    hub: '/games/ua/',
    hubLabel: 'Усі ігри від vlasiichuk.pro',
    toTop: 'Догори',
    langNav: 'Мова',
    store: {
      head: 'Завантажити',
      small: 'Безкоштовно в',
      line: 'Або завантажте всю гру безкоштовно в Google Play',
    },
    hero: {
      kicker: 'Спокійна головоломка з числами для коротких перерв',
      h1a: 'Знаходьте пари.',
      h1b: 'Розвантажте голову.',
      lead: 'Тренуйте концентрацію у вільну хвилинку, а котик підбадьорюватиме Вас.',
      facts: ['Безкоштовно', 'Працює офлайн', 'Без акаунта'],
      play: 'Грати в браузері',
      micro: 'Безкоштовно · Android · від 13 років',
      tryLine: 'Або спробуйте перші 3 рівні в браузері',
    },
    board: {
      aria: 'Як працює гра: торкніться двох чисел, які однакові або в сумі дають 10, і вони зникнуть.',
      sr: 'Торкніться двох чисел, які однакові або в сумі дають 10, і вони зникнуть. Очистіть усе поле, щоб виграти рівень.',
      T: { intro: 'Торкніться двох чисел, які однакові або в сумі дають 10.', one: '3 + 7 = 10. Готово!', two: 'Два однакові числа. Готово!', three: '4 + 6 = 10, навіть через ріг.', end: 'Тепер Ви!', still: '3 + 7 = 10' },
    },
    phone: {
      aria: 'Пограйте в гру на цьому телефоні',
      open: 'Відкрити Cat Number Match, демоверсія',
      hint: 'Торкніться, щоб грати',
      note: 'Демоверсія: перші 3 рівні, щоб спробувати',
      playing: 'Ви граєте в демоверсію',
      close: 'Закрити гру',
      frameTitle: 'Cat Number Match · демоверсія',
    },
    video: {
      title: '30 секунд гри',
      aria: 'Відтворити демовідео (завантажує YouTube)',
      alt: 'Cat Number Match: знаходьте пари, радуйте котика',
      note: 'Відео відтворюється з YouTube, коли Ви на нього натиснете.',
      privacy: 'Конфіденційність',
    },
    cards: {
      title: 'Коротка перерва має бути справжньою перервою.',
      items: [
        { chips: [{ icon: 'clock', label: 'Без таймера', no: true }, { icon: 'heart', label: 'Без життів', no: true }, { icon: 'lock', label: 'Без глухих кутів', no: true }, { icon: 'check', label: 'Кожне поле можна пройти' }], icon: 'clock', h: 'Перерва без тиску', p: 'Жодного таймера, життів чи глухих кутів. Беріть стільки часу, скільки хочете: кожне поле можна пройти, а «Додати числа» дає нові пари, коли вони закінчуються.' },
        { chips: [{ icon: 'search', label: 'Помічати пари' }, { icon: 'idea', label: 'Дивитися наперед' }], ramp: { from: 'легко', to: 'справжній виклик' }, icon: 'idea', h: 'Тренування для концентрації', p: 'Помічати пари, дивитися наперед, не відволікатися: м’яка вправа для уваги. Достатньо короткої перерви, а рівні ростуть від легких до справжнього виклику.' },
        { chips: [{ icon: 'wifi', label: 'Інтернет не потрібен', no: true }, { icon: 'user', label: 'Без акаунта', no: true }, { icon: 'phone', label: 'Зберігається на телефоні' }], icon: 'phone', h: 'Грайте будь-де, навіть офлайн', p: 'Гра повністю працює офлайн, не потребує акаунта, а Ваш прогрес зберігається на телефоні.' },
      ],
    },
    moments: {
      title: 'Якою є ця гра',
      quoteLabel: 'З гри',
      items: [
        { eyebrow: 'Помилитися нестрашно', h: 'Неправильна пара? Котик пояснить чому.', p: 'Жодних життів, таймера чи штрафів. Котик пояснить, що в цьому не так.', quote: 'Ці два не сусіди', img: '2-refused', alt: 'Котик у хмарці пояснює, чому два числа не пара' },
        { eyebrow: 'Привід усміхнутися', h: 'Котик, який радий Вас бачити.', p: 'Оберіть свого котика та дайте йому ім’я. Він радітиме Вашим досягненням, а Ви доглядатимете за ним: годувати, гладити, гратися.', quote: 'У мене бурчить животик!', img: '5-room', alt: 'Кімната котика зі шкалами ситості та радості' },
        { eyebrow: 'Завжди щось нове', h: 'Нова головоломка щодня і цілий світ для подорожей.', p: 'Щоденна головоломка: щодня нове випробування. І 50 міст на мапі, від Парижа до Кіото, кожне зі своєю пам’яткою та власним вбранням для котика.', quote: 'Щоденну головоломку розв’язано!', img: '7-daily', alt: 'Календар щоденних головоломок із лапкою на кожному розв’язаному дні' },
      ],
    },
    cities: {
      h2a: 'Від Парижа до Кіото.',
      h2b: '50 міст, кожне зі своєю пам’яткою.',
      aria: 'Кілька з 50 міст',
      list: [['paris', 'Париж', 'Париж з Ейфелевою вежею'], ['kyoto', 'Кіото'], ['new_york', 'Нью-Йорк'], ['cairo', 'Каїр'], ['istanbul', 'Стамбул'], ['lisbon', 'Лісабон'], ['kyiv', 'Київ'], ['rio_de_janeiro', 'Ріо-де-Жанейро']],
    },
    steps: {
      title: 'Як грати',
      items: [
        { icon: 'search', h: 'Знаходьте пари', p: 'Два однакові числа або разом 10' },
        { icon: 'check', h: 'Виконайте завдання', p: 'Кожен рівень має своє завдання, за нього зірка' },
        { icon: 'sparkle', h: 'Очистіть поле', p: 'Рівень пройдено' },
      ],
      hint: { icon: 'plus', h: 'Пар більше немає?', p: '«Додати числа» дає нові.' },
    },
    faq: {
      title: 'Корисно знати',
      items: [
        ['Це справді безкоштовно?', 'Так. Усі рівні, щоденна головоломка і котик безкоштовні.'],
        ['Потрібен інтернет?', 'Ні. Гра повністю працює офлайн, не потребує акаунта, а Ваш прогрес зберігається на телефоні.'],
        ['Це складно?', 'Починається легко й ускладнюється з кожним рівнем, аж до справжнього виклику. Кожне поле можна пройти, а підказки, «Скасувати» і «Додати числа» допоможуть, коли треба.'],
        ['А якщо я кілька днів не граю?', 'Нічого поганого. Гра на Вас чекає. Котик може трохи зголодніти, а безкоштовний смаколик працює завжди. Заморожування серії може врятувати серію після пропущеного дня.'],
        ['Вона бережна до очей і батареї?', 'Є темна тема для вечора, а поки Ви думаєте, на екрані нічого не рухається, тож батарея економиться.'],
        ['Є версія для iPhone?', 'Поки що ні. Cat Number Match спершу виходить для Android.'],
        ['Це гра для дітей?', 'Гра розрахована на гравців від 13 років.'],
      ],
    },
    final: {
      title: 'Подаруйте своєму мозку гарну перерву.',
      light: { h: 'Спробуйте зараз', p: 'Перші 3 рівні просто в браузері, без завантаження.' },
      dark: { h: 'Уся гра на Вашому телефоні', p: 'Безкоштовно · Android · від 13 років' },
    },
    foot: { legal: 'Правова інформація', privacy: 'Конфіденційність', terms: 'Умови', imprint: 'Юридична інформація', contact: 'Контакт', tm: 'Google Play і логотип Google Play є товарними знаками Google LLC.' },
  },
};

// What changes once the iOS and iPadOS version is on the page: each pair is
// [text above, text with IOS_LIVE]. The build stops if a text above is no
// longer found, so the two cannot drift apart.
const IOS_TEXTS = {
  en: [
    ['game for Android:', 'game for Android, iOS and iPadOS:'],
    ['· Android ·', '· Android, iOS and iPadOS ·'],
    ['Saved on your phone', 'Saved on your device'],
    ['saved on your phone.', 'saved on your device.'],
    ['Is there an iPhone version?', 'Is there a version for iPhone and iPad?'],
    ['Not yet. Cat Number Match is for Android first.', 'Yes. Cat Number Match is free on Google Play (Android) and in the App Store (iOS and iPadOS). Progress does not move between Android and iOS or iPadOS.'],
    ['The full game on your phone', 'The full game on your phone or tablet'],
    ['trademarks of Google LLC.', 'trademarks of Google LLC. Apple and the Apple logo are trademarks of Apple Inc., registered in the U.S. and other countries and regions. App Store is a service mark of Apple Inc.'],
  ],
  de: [
    ['Zahlenspiel für Android:', 'Zahlenspiel für Android, iOS und iPadOS:'],
    ['· Android ·', '· Android, iOS und iPadOS ·'],
    ['Auf Ihrem Handy gespeichert', 'Auf Ihrem Gerät gespeichert'],
    ['auf Ihrem Handy gespeichert.', 'auf Ihrem Gerät gespeichert.'],
    ['Gibt es eine iPhone-Version?', 'Gibt es eine Version für iPhone und iPad?'],
    ['Noch nicht. Cat Number Match erscheint zuerst für Android.', 'Ja. Cat Number Match gibt es kostenlos bei Google Play (Android) und im App Store (iOS und iPadOS). Der Spielstand wird nicht zwischen Android und iOS oder iPadOS übertragen.'],
    ['Das ganze Spiel auf Ihrem Handy', 'Das ganze Spiel auf Handy oder Tablet'],
    ['Marken von Google LLC.', 'Marken von Google LLC. Apple und das Apple-Logo sind Marken der Apple Inc., die in den USA und weiteren Ländern und Regionen eingetragen sind. App Store ist eine Dienstleistungsmarke der Apple Inc.'],
  ],
  uk: [
    ['гра з числами для Android:', 'гра з числами для Android, iOS та iPadOS:'],
    ['· Android ·', '· Android, iOS та iPadOS ·'],
    ['Зберігається на телефоні', 'Зберігається на пристрої'],
    ['зберігається на телефоні.', 'зберігається на пристрої.'],
    ['Є версія для iPhone?', 'Є версія для iPhone та iPad?'],
    ['Поки що ні. Cat Number Match спершу виходить для Android.', 'Так. Cat Number Match безкоштовний у Google Play (Android) та в App Store (iOS та iPadOS). Прогрес не переноситься між Android та iOS чи iPadOS.'],
    ['Уся гра на Вашому телефоні', 'Уся гра на телефоні чи планшеті'],
    ['товарними знаками Google LLC.', 'товарними знаками Google LLC. Apple та логотип Apple є товарними знаками Apple Inc., зареєстрованими у США та інших країнах і регіонах. App Store є знаком обслуговування Apple Inc.'],
  ],
};

if (IOS_LIVE) {
  for (const [key, pairs] of Object.entries(IOS_TEXTS)) {
    const used = new Set();
    const walk = (v) => {
      if (typeof v === 'string') {
        return pairs.reduce((text, [from, to], i) => {
          if (!text.includes(from)) return text;
          used.add(i);
          return text.replace(from, to);
        }, v);
      }
      if (Array.isArray(v)) return v.map(walk);
      return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
    };
    LANGS[key] = walk(LANGS[key]);
    pairs.forEach(([from], i) => {
      if (!used.has(i)) throw new Error(`IOS_TEXTS ${key}: text not found: ${from}`);
    });
  }
}
