// Counts clicks on the downloads: which file, and which site the visitor came from. No cookies, and nothing about the visitor.
(() => {
  const here = location.hostname.replace(/^www\./, '');
  let from = '';
  try {
    const host = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : '';
    // The site that led here is remembered for this tab only, so it isn't lost on the way to the download page.
    if (host && host !== here) sessionStorage.setItem('from', host);
    from = sessionStorage.getItem('from') || '';
  } catch {}
  const file = href => {
    const name = /\/releases\/latest\/download\/([\w.-]+)$/.exec(href)?.[1];
    return name || (/\/releases\/latest$/.test(href) ? 'all-downloads' : /\/(Notebauer-Clipper\.zip)$/.exec(href)?.[1]);
  };
  const count = event => {
    if (event.type === 'auxclick' && event.button !== 1) return;
    const link = event.target.closest?.('a[href]'), name = link && file(link.href);
    if (name) navigator.sendBeacon('/count.php', new URLSearchParams({ file: name, from }));
  };
  addEventListener('click', count, true);
  addEventListener('auxclick', count, true);
})();
