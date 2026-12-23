/* Visitor counts without cookies (GoatCounter). On only when settings.goatcounter in data/site-data.js holds a code,
   and only on the live site. To leave a phone or computer out, open https://shampura.org/#toggle-goatcounter on it once. */
(() => {
  const S = window.SITE, code = S.settings.goatcounter;
  if (!code || location.protocol !== 'https:' || location.hostname !== new URL(S.settings.siteUrl).hostname) return;

  // The main page shows its sections by #name: count each as its own page. Unknown names count as the home page.
  const SECTIONS = ['projects', 'donate', 'transparency', 'gallery', 'about', 'policies', 'terms', 'privacy', 'refunds', 'contact', 'tour', 'visit'];
  for (const p of S.projects) SECTIONS.push('project-' + p.id, 'donate-' + p.id);
  const path = page => {
    const name = location.hash.slice(1);
    return page + (page === '/' && SECTIONS.includes(name) ? '#' + name : '');
  };
  window.goatcounter = { path };
  // No referrer here: moving between sections is not a new arrival from Google, Facebook and so on.
  addEventListener('hashchange', () => window.goatcounter.count?.({ referrer: '' }));

  const g = document.createElement('script');
  g.async = true; g.src = 'https://gc.zgo.at/count.js'; g.dataset.goatcounter = `https://${code}.goatcounter.com/count`;
  document.head.append(g);
})();
