// The opening video, the wall of cards, the search that types itself, and the themes to try.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.opening-video').forEach(figure => {
    const video = figure.querySelector('video'), pause = figure.querySelector('button');
    const label = () => { pause.classList.toggle('paused', video.paused); pause.setAttribute('aria-label', video.paused ? 'Play the video' : 'Pause the video'); };
    let held = still; // paused by the reader, so scrolling does not start it again
    if (still) { video.autoplay = false; video.pause(); }
    if (video.dataset.src) {
      const phone = matchMedia('(max-width: 860px)').matches, load = () => { if (!video.src) video.src = phone ? `${video.dataset.phone}.mp4` : video.dataset.src; };
      if (phone) video.poster = `${video.dataset.phone}.jpg`;
      new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) return video.pause(); if (!held) { load(); video.play().catch(() => {}); } }, { threshold: .35 }).observe(figure);
      pause.addEventListener('click', load);
    }
    pause.addEventListener('click', () => { held = !video.paused; if (held) video.pause(); else video.play(); });
    video.addEventListener('play', label); video.addEventListener('pause', label); label();
  });

  // The Zettel map: along one train of thought, across a link, then back until the whole box is in view.
  const zettel = document.querySelector('.zettel'), view = zettel.querySelector('.z-view'), world = zettel.querySelector('.z-world');
  const zcards = new Map([...world.querySelectorAll('.z-card')].map(card => [card.dataset.n, card])), zlinks = [...world.querySelectorAll('g')];
  const PATH = ['1', '1/1', '1/1a', '1/1b', '4'], rest = [...zcards.keys()].filter(n => !PATH.includes(n)), FLY = .6;
  const smooth = t => t * t * (3 - 2 * t), clamp = t => Math.max(0, Math.min(1, t));
  const fly = () => {
    const box = zettel.getBoundingClientRect(); if (!still && (box.top > innerHeight || box.bottom < 0)) return;
    const p = still ? 1 : clamp(-box.top / (box.height - innerHeight)), W = view.clientWidth, H = view.clientHeight;
    const leg = clamp(p / FLY) * (PATH.length - 1), at = Math.min(PATH.length - 2, Math.floor(leg)), part = smooth(clamp((leg - at - .22) / .7));
    const spot = n => { const c = zcards.get(n); return [c.offsetLeft + 110, c.offsetTop + c.offsetHeight / 2]; };
    const [a, b] = [spot(PATH[at]), spot(PATH[at + 1])], out = smooth(clamp((p - FLY - .02) / .24));
    const near = W < 700 ? 1.2 : Math.min(1.75, H / 330), phone = W < 700 && !still, far = Math.min(phone ? 9 : (W - 24) / 1540, (H - 76) / 805, phone ? .52 : 1.15);
    const middle = phone ? 1500 - W / far / 2 + 14 - (1500 - W / far + 28) * smooth(clamp((p - .76) / .22)) : 750; // a phone pans across the box instead
    const zoom = near * (far / near) ** out, x = (a[0] + (b[0] - a[0]) * part) * (1 - out) + middle * out, y = (a[1] + (b[1] - a[1]) * part) * (1 - out) + 402 * out;
    world.style.transform = `translate(${W / 2 - x * zoom}px, ${H / 2 - y * zoom}px) scale(${zoom})`;
    const grown = (p - FLY - .04) / .26 * rest.length, on = new Set([...PATH.slice(0, 1 + Math.floor(leg + .55)), ...rest.slice(0, Math.max(0, Math.ceil(grown)))]);
    zcards.forEach((card, n) => { card.classList.toggle('on', on.has(n)); card.classList.toggle('now', !out && n === PATH[Math.round(at + part)]); });
    zlinks.forEach(link => link.classList.toggle('on', on.has(link.dataset.from) && on.has(link.dataset.to)));
  };
  if (still) zettel.classList.add('still'); else addEventListener('scroll', fly, { passive: true });
  addEventListener('resize', fly); fly();

  const wall = document.querySelector('.wall'), rows = [...wall.querySelectorAll('.wall-row')];
  const slide = () => {
    const box = wall.getBoundingClientRect(); if (box.bottom < -200 || box.top > innerHeight + 200) return;
    const seen = (innerHeight - box.top) / (innerHeight + box.height); // 0 as it comes in, 1 as it leaves
    rows.forEach((row, at) => { const spare = row.scrollWidth - innerWidth; row.style.transform = `translate3d(${-spare * (at ? 1 - seen : seen)}px, 0, 0)`; });
  };
  if (still) wall.classList.add('still'); else { addEventListener('scroll', slide, { passive: true }); addEventListener('resize', slide); slide(); }

  const watch = new IntersectionObserver(seen => seen.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('seen'); watch.unobserve(entry.target); } }), { threshold: .3 });
  document.querySelectorAll('.tile, .extras-list a, .place').forEach(tile => watch.observe(tile));
  if (!still) document.getElementById('features').classList.add('lively');

  const tile = document.querySelector('.t-theme'), looks = [...tile.querySelectorAll('.swatches button')], light = tile.querySelector('.daynight');
  const wear = () => {
    const look = looks.find(button => button.getAttribute('aria-pressed') === 'true'), night = light.getAttribute('aria-pressed') === 'true';
    const [paper, side, heading, ink, accent] = (night ? look.dataset.night : look.dataset.day).split(' ');
    Object.entries({ paper, side, heading, ink, accent }).forEach(([name, color]) => tile.style.setProperty(`--try-${name}`, color));
    light.querySelector('span').textContent = night ? 'Night' : 'Day';
  };
  looks.forEach(button => { button.onclick = () => { looks.forEach(other => other.setAttribute('aria-pressed', other === button)); wear(); }; });
  light.onclick = () => { light.setAttribute('aria-pressed', light.getAttribute('aria-pressed') !== 'true'); wear(); };
  wear();
})();
