// Scattered notes gather beside an essay as the page scrolls, and turn faint as the essay quotes them.
(() => {
  const root = document.querySelector('.gather'); if (!root) return;
  const stage = root.querySelector('.g-stage'), page = root.querySelector('.g-page');
  const cards = [...root.querySelectorAll('.g-card')], heads = [...root.querySelectorAll('.g-page h3')];
  const lines = [...root.querySelectorAll('.g-lines span')];
  const clamp = v => Math.max(0, Math.min(1, v)), ease = t => t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2;
  const part = (p, from, to) => clamp((p - from) / (to - from)), mix = (a, b, t) => a + (b - a) * t;

  // The essay's words, each with the moment it is written; a footnote belongs to its card.
  const words = [];
  for (const text of root.querySelectorAll('.g-page p')) {
    for (const node of [...text.childNodes]) {
      if (node.nodeType !== 3) { words.push(node); continue; }
      const made = node.data.split(/(\s+)/).filter(Boolean).map(word => {
        if (!word.trim()) return word;
        const span = document.createElement('span'); span.textContent = word; words.push(span); return span;
      });
      node.replaceWith(...made);
    }
  }
  const WRITE = [.56, .9], step = (WRITE[1] - WRITE[0]) / words.length;
  const quoted = new Map(words.map((word, at) => [word.dataset.n, WRITE[0] + at * step]).filter(([n]) => n));

  // Where the cards lie at first: [x, y, turn], in parts of the stage.
  const LOOSE = [[.02, .04, -9], [.66, .0, 7], [.36, .1, -4], [.72, .36, -8], [.0, .47, 6], [.33, .43, 10], [.61, .7, 4], [.18, .74, -6]];
  let size, now = -1, wanted = 0, running = false;

  function measure() {
    const phone = innerWidth <= 860;
    size = phone ? { w: 358, h: 598, card: 236, x: 0, tops: [342, 419, 496], gap: 24, full: 358 }
      : { w: 1120, h: 596, card: 350, x: 726, tops: [14, 203, 392], gap: 36, full: 350 };
    size.phone = phone;
    stage.style.width = size.w + 'px'; stage.style.height = size.h + 'px';
    const room = root.querySelector('.g-room').getBoundingClientRect();
    stage.style.transform = `translate(-50%, 0) scale(${Math.min(phone ? 1.15 : 1.08, room.width / size.w, room.height / size.h)})`;
  }

  function draw(p) {
    const arrive = ease(part(p, .1, .26));
    page.style.opacity = arrive; page.style.transform = `translate3d(${mix(-50, 0, arrive)}px, ${mix(26, 0, arrive)}px, 0) rotate(${mix(-2, 0, arrive)}deg)`;
    heads.forEach((head, at) => { head.style.opacity = part(p, .19 + at * .025, .23 + at * .025); });
    const place = [0, 0, 0];
    cards.forEach((card, at) => {
      const section = +card.dataset.section, nth = place[section]++;
      const go = ease(part(p, .28 + at * .021, .4 + at * .021));
      const [lx, ly, turn] = LOOSE[at], drift = part(p, 0, .3);
      // While the page arrives the loose cards make way for it.
      const aside = size.phone ? 0 : arrive * (1 - go);
      const fromX = size.phone ? lx / .72 * (size.w - size.card) : mix(lx * size.w, size.w * (.62 + lx * .22), aside), fromY = (size.phone ? ly * .92 : ly) * size.h + Math.sin(at * 2.1 + drift * 3) * 10;
      const used = quoted.get(card.dataset.n) ?? 9, last = quoted.has(card.dataset.n) ? 0 : ease(part(p, .91, .97));
      const near = Math.max(last, part(p, used - .02, used) * (1 - part(p, used + .022, used + .05)));
      const x = mix(fromX, size.x + (size.phone ? 0 : nth * 5), go) - near * (size.phone ? 0 : 34);
      const y = mix(fromY, size.tops[section] + nth * size.gap, go) - near * (size.phone ? 7 : 0);
      card.style.width = mix(size.card, size.full, go) + 'px';
      card.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${mix(turn, size.phone ? 0 : (nth - 1) * .7, go)}deg)`;
      card.style.zIndex = last > .5 ? 40 : go > .5 ? 10 + section * 4 + nth : at;
      card.classList.toggle('near', near > .4 && !last);
      card.classList.toggle('used', p > used + .03);
      card.classList.toggle('left', !quoted.has(card.dataset.n) && p > .93);
    });
    words.forEach((word, at) => word.classList.toggle('on', p >= WRITE[0] + at * step));
    const line = p < .13 ? 0 : p < .29 ? 1 : p < .55 ? 2 : p < .93 ? 3 : 4;
    lines.forEach((text, at) => text.classList.toggle('on', at === line));
  }

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.classList.add('still'); const settle = () => { measure(); draw(1); }; settle(); addEventListener('resize', settle); return;
  }
  const read = () => { const box = root.getBoundingClientRect(); wanted = clamp(-box.top / (box.height - innerHeight)); };
  const frame = () => {
    now = now < 0 || Math.abs(wanted - now) < .0004 ? wanted : now + (wanted - now) * .16;
    draw(now);
    if (now === wanted) running = false; else requestAnimationFrame(frame);
  };
  const wake = () => { read(); if (!running) { running = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', wake, { passive: true });
  addEventListener('resize', () => { measure(); now = -1; wake(); });
  measure(); wake();
})();
