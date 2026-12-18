/* notebauer Library: shared by library.html and theme-maker.html.
   The theme rules match notebauer's own (ThemeFile.swift) and the Library robot's (scripts/library.py). */
const NB = (() => {
  const REPO = 'wilbursalazar/notebauer-library';
  const RAW = `https://raw.githubusercontent.com/${REPO}/main/`;
  const LICENSES = ['CC0-1.0', 'CC-BY-4.0', 'CC-BY-SA-4.0', 'MIT'];
  const REQUIRED = ['background', 'gradientEnd', 'text', 'accent', 'onAccent'];
  const OPTIONAL = ['sidebar', 'heading', 'symbols', 'selection'];
  const RESERVED = new Set([
    'notebauer', 'oxford', 'quartz', 'ito', 'new-york', 'notebauer-night', 'oxford-night', 'quartz-night', 'ito-night', 'new-york-night', 'system', 'paper', 'light', 'porcelain', 'dawn', 'cairo', 'vellum', 'pencil', 'fog', 'sage', 'corinth', 'cossack', 'aizome', 'terracotta', 'lapis', 'madder', 'dark', 'umbra', 'midnight', 'inkwell', 'slate', 'graphite', 'ink-gold', 'deep-teal', 'umber-sky', 'harbor', 'charcoal', 'vespers', 'cairo-night', 'lauds', 'andromeda', 'andromeda-night', 'matutine', 'vespertine', 'rome', 'rome-night', 'tokyo', 'tokyo-night']);
  const HEX = /^#[0-9A-Fa-f]{6}$/;

  const hexValue = v => (typeof v === 'string' && HEX.test(v)) ? parseInt(v.slice(1), 16) : null;
  function luminance(n) {
    const ch = b => { const v = b / 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
    return 0.2126 * ch((n >> 16) & 255) + 0.7152 * ch((n >> 8) & 255) + 0.0722 * ch(n & 255);
  }
  function contrast(a, b) {
    const la = luminance(a), lb = luminance(b);
    return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
  }

  /** Everything wrong with a theme, in plain words. Empty = it can be shared. */
  function problems(t) {
    const found = [];
    if (!t || typeof t !== 'object') return ['The file must be a JSON object.'];
    for (const k of ['id', 'name', 'author', 'description', 'version', 'license', 'appearance'])
      if (typeof t[k] !== 'string') found.push(`"${k}" is missing.`);
    if (found.length) return found;
    if (t.format !== 1) found.push('Format must be 1.');
    if (!/^[a-z][a-z0-9-]{1,39}$/.test(t.id)) found.push('The id must be 2–40 lowercase letters, digits or dashes, starting with a letter.');
    else if (RESERVED.has(t.id)) found.push(`The id “${t.id}” belongs to a built-in theme; choose another.`);
    if (!t.name.trim() || t.name.trim().length > 40) found.push('The name must be 1–40 characters.');
    if (!t.author.trim() || t.author.length > 60) found.push('The author must be 1–60 characters.');
    if (t.description.length > 200) found.push('The description must be at most 200 characters.');
    if (!/^\d+\.\d+(\.\d+)?$/.test(t.version)) found.push('The version must look like 1.0 or 1.0.0.');
    if (!LICENSES.includes(t.license)) found.push(`The licence must be one of ${LICENSES.join(', ')}.`);
    if (t.appearance !== 'light' && t.appearance !== 'dark') found.push('Appearance must be light or dark.');
    const c = t.colors || {};
    for (const k of REQUIRED) if (!(k in c)) found.push(`The colour “${k}” is missing.`);
    for (const [k, v] of Object.entries(c)) if (hexValue(v) === null) found.push(`${k} “${v}” must be a colour like #2F80ED.`);
    const bg = hexValue(c.background), tx = hexValue(c.text), ac = hexValue(c.accent), on = hexValue(c.onAccent);
    if ([bg, tx, ac, on].includes(null)) return found;
    if (contrast(tx, bg) < 4.5) found.push(`Text is too faint on the background (contrast ${contrast(tx, bg).toFixed(1)}, needs 4.5).`);
    if (contrast(ac, bg) < 3) found.push(`The accent is too faint on the background (contrast ${contrast(ac, bg).toFixed(1)}, needs 3).`);
    if (contrast(on, ac) < 3) found.push(`Text on the accent is too faint (contrast ${contrast(on, ac).toFixed(1)}, needs 3).`);
    const hd = hexValue(c.heading);
    if (hd !== null && contrast(hd, bg) < 4.5) found.push('Headings are too faint on the background (needs contrast 4.5).');
    const L = luminance(bg);
    if (t.appearance === 'light' && (bg === 0xFFFFFF || L < 0.4)) found.push("A light theme's background must be light, and not pure white.");
    if (t.appearance === 'dark' && L > 0.2) found.push("A dark theme's background must be dark.");
    return found;
  }

  /** A miniature notebauer window in the theme's colours. */
  function preview(t, opts = {}) {
    const c = t.colors || {};
    const el = document.createElement('div');
    el.className = 'tp' + (opts.large ? ' large' : '');
    el.setAttribute('role', 'img');
    el.setAttribute('aria-label', `Preview of the ${t.name} theme`);
    const set = (k, v) => v && HEX.test(v) && el.style.setProperty(k, v);
    set('--bg', c.background); set('--bg2', c.gradientEnd); set('--tx', c.text); set('--ac', c.accent); set('--on', c.onAccent);
    set('--sb', c.sidebar); set('--hd', c.heading); set('--sy', c.symbols); set('--sel', c.selection);
    el.innerHTML = `
      <div class="tp-side"><b>Cards</b><i style="width:70%"></i><i class="on" style="width:58%"></i><i style="width:76%"></i><i style="width:50%"></i></div>
      <div class="tp-main">
        <div class="tp-top"><span class="tp-id">21/1</span><span class="tp-btn">Print</span></div>
        <div class="tp-h"><span class="tp-sy">#</span> Fixed addresses</div>
        <p>A card’s number never changes, so <span class="tp-link">Branching</span> and every other link keep working, and <span class="tp-sel">you can always find it</span>.</p>
        <p class="tp-dim">Luhmann, <em>Communicating with Slip Boxes</em>, 1981.</p>
      </div>`;
    return el;
  }

  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  async function catalog() {
    const response = await fetch(RAW + 'catalog.json', { cache: 'no-cache' });
    if (!response.ok) throw new Error(`The Library answered ${response.status}`);
    return response.json();
  }

  /** The theme as the file notebauer reads (keys sorted, like the app writes them). */
  function fileText(t) {
    const sort = o => Object.keys(o).sort().reduce((r, k) => (r[k] = (o[k] && typeof o[k] === 'object') ? sort(o[k]) : o[k], r), {});
    return JSON.stringify(sort(t), null, 2) + '\n';
  }

  function submitURL(t) {
    const q = `filename=${encodeURIComponent(t.id + '.notebauer-theme')}&value=${encodeURIComponent(fileText(t))}`;
    return `https://github.com/${REPO}/new/main/themes?${q}`;
  }

  return { REPO, RAW, LICENSES, REQUIRED, OPTIONAL, RESERVED, hexValue, contrast, luminance, problems, preview, esc, catalog, fileText, submitURL };
})();
