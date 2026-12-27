// La sala de juegos (planta −1): /juegos/ y /en/games/. Para añadir un juego, una ficha en
// src/data/games.json y <id>.mp4, <id>.webp y <id>-logo.svg en public/images-webp/games/.
// recordUrl y recordCta son opcionales (reto por enlace). unit, también: qué cuenta el marcador si no son puntos. Los colores de cada máquina están en arcade.css.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const games = JSON.parse(read('src/data/games.json'));
const version = crypto.createHash('sha256').update(read('public/juegos/arcade.css')).digest('hex').slice(0, 8);
const origin = 'https://brunomoya.com', media = '/images-webp/games/';

const text = {
  es: { path: '/juegos/', home: '/', up: 'Subir a la planta 0', other: 'English', otherLang: 'en',
    title: 'Sala de juegos', seo: 'Sala de juegos | Bruno Moya', description: 'Los juegos que hace Bruno Moya. Se juegan en el navegador, sin instalar nada.',
    intro: 'Aquí abajo están los juegos que hago por gusto. Se juegan en el navegador, sin instalar nada.', points: 'puntos', pause: 'Pausar vídeo', resume: 'Reanudar vídeo' },
  en: { path: '/en/games/', home: '/en/', up: 'Go up to floor 0', other: 'Español', otherLang: 'es',
    title: 'Game room', seo: 'Game room | Bruno Moya', description: 'Games made by Bruno Moya. They run in the browser, nothing to install.',
    intro: 'Down here are the games I make for fun. They run in the browser, nothing to install.', points: 'points', pause: 'Pause video', resume: 'Resume video' }
};

const machine = (game, lang, t) => {
  const g = game[lang];
  return `    <article class="machine" id="${game.id}">
      <div class="machine-copy">
        <h2>${esc(game.name)}</h2>
        <p class="description">${esc(g.description)}</p>
        <div class="actions">
          <a class="play" href="${esc(game.playUrl)}" data-umami-event="play-${game.id}">${esc(g.play)}</a>${game.recordUrl ? `
          <a class="challenge" href="${esc(game.recordUrl)}" data-umami-event="challenge-${game.id}">${esc(g.recordCta)}</a>` : ''}
        </div>
        <dl>
${g.details.map(([term, value]) => `          <div><dt>${esc(term)}</dt><dd>${esc(value)}</dd></div>`).join('\n')}
        </dl>
      </div>
      <figure>
        <div class="cabinet">
          <div class="marquee"><img src="${media}${game.id}-logo.svg" width="550" height="70" alt=""></div>
          <a class="screen" href="${esc(game.playUrl)}" aria-label="${esc(g.play)}" data-umami-event="play-${game.id}">
            <video src="${media}${game.id}.mp4" poster="${media}${game.id}.webp" width="720" height="540" muted loop playsinline preload="metadata" aria-hidden="true" tabindex="-1"></video>
          </a>
          <div class="deck">
            <span class="stick" aria-hidden="true"></span>
            <button type="button" class="pause" data-pause="${esc(t.pause)}" data-resume="${esc(t.resume)}" aria-label="${esc(t.resume)}" hidden></button>
            <span class="buttons" aria-hidden="true"><i></i><i></i><i></i></span>
          </div>
          <div class="front">
            <p class="score"><span>${esc(g.recordLabel)}</span><b>${game.record}</b><span class="sr">${esc(g.unit ?? t.points)}</span></p>
            <span class="coins" aria-hidden="true"><i></i><i></i></span>
          </div>
        </div>
        <figcaption>${esc(g.caption)}</figcaption>
      </figure>
    </article>`;
};

for (const [lang, t] of Object.entries(text)) {
  const html = `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${t.seo}</title>
  <meta name="description" content="${t.description}">
  <meta name="theme-color" content="#1a2334">
  <link rel="canonical" href="${origin}${t.path}">
  <link rel="alternate" hreflang="es" href="${origin}${text.es.path}">
  <link rel="alternate" hreflang="en" href="${origin}${text.en.path}">
  <link rel="alternate" hreflang="x-default" href="${origin}${text.es.path}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="${t.seo}">
  <meta property="og:description" content="${t.description}">
  <meta property="og:url" content="${origin}${t.path}">
  <meta property="og:image" content="${origin}${media}og-${lang}.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/favicon.ico">
  <link rel="preload" href="/fonts/montserrat/Montserrat-Bold.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/juegos/arcade.css?v=${version}">
  <script defer src="https://umami.brunomoya.com/script.js" data-website-id="9ee90309-39f6-4914-b42f-be92e8be3787" data-domains="brunomoya.com"></script>
</head>
<body>
  <div class="doors" aria-hidden="true"><i></i><i></i></div>
  <nav>
    <a href="${t.home}"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M8 14V3M3 8l5-5 5 5" fill="none" stroke="currentColor" stroke-width="2"/></svg>${t.up}</a>
    <a href="${text[t.otherLang].path}" hreflang="${t.otherLang}" lang="${t.otherLang}">${t.other}</a>
  </nav>
  <main>
    <header>
      <p class="level" aria-hidden="true">−1</p>
      <div><h1>${t.title}</h1><p>${t.intro}</p></div>
    </header>
${games.map(game => machine(game, lang, t)).join('\n')}
  </main>
  <script>
    // El vídeo solo arranca si la persona no ha pedido menos movimiento, y siempre se puede parar.
    for (const cabinet of document.querySelectorAll('.cabinet')) {
      const video = cabinet.querySelector('video'), button = cabinet.querySelector('.pause');
      const sync = () => { button.classList.toggle('paused', video.paused); button.setAttribute('aria-label', video.paused ? button.dataset.resume : button.dataset.pause); };
      video.onplay = video.onpause = sync; button.hidden = false; sync();
      button.onclick = () => video.paused ? video.play() : video.pause();
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) video.play().catch(() => {});
    }
  </script>
</body>
</html>
`;
  const target = path.join(root, 'public', t.path, 'index.html');
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html);
}
