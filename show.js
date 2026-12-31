// The opening video, the wall of cards, the search that types itself, and the themes to try.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const video = document.getElementById('demo'), pause = document.getElementById('demo-pause');
  const label = () => { pause.classList.toggle('paused', video.paused); pause.setAttribute('aria-label', video.paused ? 'Play the video' : 'Pause the video'); };
  if (still) { video.autoplay = false; video.pause(); }
  pause.onclick = () => video.paused ? video.play() : video.pause();
  video.addEventListener('play', label); video.addEventListener('pause', label); label();

  const wall = document.querySelector('.wall'), rows = [...wall.querySelectorAll('.wall-row')];
  const slide = () => {
    const box = wall.getBoundingClientRect(); if (box.bottom < -200 || box.top > innerHeight + 200) return;
    const seen = (innerHeight - box.top) / (innerHeight + box.height); // 0 as it comes in, 1 as it leaves
    rows.forEach((row, at) => { const spare = row.scrollWidth - innerWidth; row.style.transform = `translate3d(${-spare * (at ? 1 - seen : seen)}px, 0, 0)`; });
  };
  if (still) wall.classList.add('still'); else { addEventListener('scroll', slide, { passive: true }); addEventListener('resize', slide); slide(); }

  const watch = new IntersectionObserver(seen => seen.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('seen'); watch.unobserve(entry.target); } }), { threshold: .3 });
  document.querySelectorAll('.tile, .extras-list a').forEach(tile => watch.observe(tile));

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
