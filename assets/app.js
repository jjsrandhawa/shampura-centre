/* Shampura donation website — page logic. Content lives in data/site-data.js, UI words in data/strings.js. */
{
const D = window.SITE, STR = window.STRINGS, PAY = window.PAYMENTS || {};
D.payments = { ...D.payments, ...PAY };
const LIVE = PAY.live === true;
if (D.settings.peoplePhotos === false) {
  const people = m => /(ceremony-|notice-board|centre-building)/.test((m.src || '') + (m.image || ''));
  D.hero.image = 'assets/photos/centre-exterior.jpg'; D.hero.caption = { en: 'The Shampura centre', pa: 'ਸ਼ਾਮਪੁਰਾ ਸੈਂਟਰ' };
  D.projects.forEach(p => { if (people(p)) p.image = ''; });
  D.updates.forEach(u => { u.media = (u.media || []).filter(m => !people(m)); });
  D.gallery = [{ type: 'photo', src: D.hero.image, caption: D.hero.caption }, ...D.gallery.filter(g => !people(g))];
}
const intl = () => LIVE && /^https:\/\//.test(D.payments.international?.url || '');
const indiaOpen = () => LIVE && !!(D.payments.upi.id || D.payments.upi.qrImage || D.payments.bank.accountNumber || D.payments.gateway.url);
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const store = {
  get(k) { try { return localStorage.getItem('shp-' + k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem('shp-' + k, v); } catch (e) { /* private mode */ } }
};

const sess = {
  get(k) { try { return sessionStorage.getItem('shp-' + k); } catch (e) { return null; } },
  set(k, v) { try { sessionStorage.setItem('shp-' + k, v); } catch (e) { /* private mode */ } }
};
// On phones, tables with class "stack" show one cell per line; each cell needs its column name.
const stackObserver = new MutationObserver(() => {
  for (const c of document.querySelectorAll('.stack td:not([data-l])')) {
    let i = 0, q = c;
    while ((q = q.previousElementSibling)) i += q.colSpan;
    c.dataset.l = c.closest('table').rows[0].cells[i]?.textContent || '';
  }
});
stackObserver.observe(document.body, { childList: true, subtree: true });

let lang = store.get('lang');
if (lang !== 'en' && lang !== 'pa') lang = D.settings.defaultLang === 'pa' ? 'pa' : 'en';

/* ---------- helpers ---------- */
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// While giving is closed, every button says what really happens: a pledge.
const CLOSED = { donate: 'cPledge', giveNow: 'cPledge', donateToThis: 'cPledgeThis', fundThis: 'cPledgeThis', donateTitle: 'cTitle', donateText: 'cText', fPay: 'cNext', menuText: 'cMenu', routeOpen: 'routeSoon', sumGiving: 'cSum', sumMonthly: 'cSumM', refHelp: 'cRef', whoFirst: 'cWho' };
const t = (k, vars) => {
  if (!LIVE && CLOSED[k]) k = CLOSED[k];
  let s = (STR[lang] && STR[lang][k]) ?? STR.en[k] ?? k;
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, v) => (v in vars ? vars[v] : m));
  return s;
};
const L = v => (v == null ? '' : typeof v === 'object' && !Array.isArray(v) ? (v[lang] || v.en || '') : String(v));
// Links and image addresses from data or from a sheet: allow only https/http and this site's own files.
const safe = v => { v = String(v ?? '').trim(); return /^(https?:\/\/|assets\/|data:image\/)/i.test(v) ? v : ''; };
const num = n => Math.round(+n || 0).toLocaleString('en-IN');
const inr = n => '₹' + num(n);
const lakh = n => {
  n = +n || 0;
  if (n >= 1e7) return '₹' + +(n / 1e7).toFixed(2) + ' ' + t('crore');
  if (n >= 1e5) return '₹' + +(n / 1e5).toFixed(2) + ' ' + t('lakh');
  return inr(n);
};
const axisLabel = n => n >= 1e5 ? '₹' + +(n / 1e5).toFixed(1) + 'L' : n >= 1e3 ? '₹' + +(n / 1e3).toFixed(0) + 'K' : '₹' + n;
const parseD = s => { const [y, m, d] = String(s).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1); };
const loc = () => (lang === 'pa' ? 'pa-IN' : 'en-IN');
const PA_M = ['ਜਨਵਰੀ', 'ਫ਼ਰਵਰੀ', 'ਮਾਰਚ', 'ਅਪ੍ਰੈਲ', 'ਮਈ', 'ਜੂਨ', 'ਜੁਲਾਈ', 'ਅਗਸਤ', 'ਸਤੰਬਰ', 'ਅਕਤੂਬਰ', 'ਨਵੰਬਰ', 'ਦਸੰਬਰ'];
const fmtD = s => {
  if (!s) return '';
  const d = parseD(s);
  return lang === 'pa' ? `${d.getDate()} ${PA_M[d.getMonth()]} ${d.getFullYear()}` : d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
};
const monthLabel = (y, m, withYear) => lang === 'pa' ? PA_M[m] + (withYear ? ' ' + y : '')
  : new Date(y, m, 1).toLocaleDateString('en-IN', withYear ? { month: 'short', year: 'numeric' } : { month: 'short' });
const FX = D.settings.fx || {};
const guessCur = () => {
  let tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { tz = ''; }
  if (/Kolkata|Calcutta/.test(tz)) return 'INR';
  if (/Toronto|Vancouver|Edmonton|Winnipeg|Halifax|Regina|Montreal|St_Johns/.test(tz)) return 'CAD';
  if (/^America|Honolulu|Anchorage/.test(tz)) return 'USD';
  if (/London|Belfast/.test(tz)) return 'GBP';
  if (/^Australia/.test(tz)) return 'AUD';
  if (/Pacific\/(Auckland|Chatham)/.test(tz)) return 'NZD';
  if (/Singapore/.test(tz)) return 'SGD';
  if (/^Europe/.test(tz)) return 'EUR';
  return 'USD';
};
const cur = () => G.cur;
// Show a rupee amount in the visitor's currency, rounded up to a friendly figure. A typed amount is shown exactly.
const toCur = a => { const v = a / FX[G.cur], step = v >= 1000 ? 50 : v >= 100 ? 5 : 1; return Math.ceil(v / step - 1e-9) * step; };
const fmtCur = v => new Intl.NumberFormat('en', { style: 'currency', currency: G.cur, currencyDisplay: 'narrowSymbol', minimumFractionDigits: v % 1 ? 2 : 0, maximumFractionDigits: 2 }).format(v);
const show = a => (G.cur === 'INR' || !FX[G.cur]) ? inr(a) : ({ CAD: 'C', AUD: 'A', NZD: 'NZ', SGD: 'S' }[G.cur] || '') + fmtCur(toCur(a));
const typed = () => G.raw && G.raw.c === G.cur && G.raw.a === G.amount;
const mineNum = () => G.cur === 'INR' ? G.amount : typed() ? G.raw.v : toCur(G.amount);
const mine = () => typed() && G.cur !== 'INR' ? ({ CAD: 'C', AUD: 'A', NZD: 'NZ', SGD: 'S' }[G.cur] || '') + fmtCur(G.raw.v) : show(G.amount || 0);
const pct = (a, b) => (b > 0 ? Math.round((a / b) * 100) : 0);
const isMobile = () => matchMedia('(pointer:coarse)').matches;
const village = () => L(D.org.branch);
const siteBase = () => (D.settings.siteUrl || location.href.split('#')[0]);

function toast(msg) {
  const el = $('#toast');
  el.textContent = msg; el.hidden = false;
  clearTimeout(toast.h); toast.h = setTimeout(() => { el.hidden = true; }, 2200);
}
async function copy(text) {
  try { await navigator.clipboard.writeText(text); toast(t('copied')); }
  catch (e) {
    const ta = document.createElement('textarea');
    ta.value = text; document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand('copy'); } catch (x) { ok = false; }
    ta.remove(); toast(ok ? t('copied') : t('copyFail'));
  }
}

/* ---------- drawings used until real photos are added ---------- */
const ICONS = {
  book: '<path d="M12 22c10-4 20-4 28 2v40c-8-6-18-6-28-2z" fill="var(--sar3)"/><path d="M68 22c-10-4-20-4-28 2v40c8-6 18-6 28-2z" fill="#fff"/><path d="M12 22c10-4 20-4 28 2 8-6 18-6 28-2v40c-10-4-20-4-28 2-8-6-18-6-28-2z M40 24v40 M20 32h12M20 40h12M48 32h12M48 40h12"/>',
  light: '<path d="M38 70V22l16-6" /><path d="M44 14l22-8 4 8-22 8z" fill="#2d4c78"/><rect x="50" y="16" width="14" height="6" rx="2" fill="var(--sar3)"/><path d="M26 70h26"/><path d="M57 26l-5 12M62 25l2 12M54 24l-12 8" stroke-dasharray="3 4"/>',
  ground: '<circle cx="40" cy="40" r="22" fill="#fff"/><path d="M18 40c10-6 34-6 44 0M40 18c-6 10-6 34 0 44M24 25c8 8 24 8 32 0M24 55c8-8 24-8 32 0"/><path d="M6 70h68"/>',
  health: '<path d="M40 66S14 50 14 32a13 13 0 0 1 26-6 13 13 0 0 1 26 6c0 18-26 34-26 34z" fill="#fff"/><path d="M40 34v18M31 43h18"/>',
  leaf: '<path d="M16 62c0-26 14-42 46-44 0 30-16 46-46 44z" fill="#fff"/><path d="M16 62c10-16 22-26 38-36M30 46V34M40 38h-12"/>',
  desk: '<rect x="18" y="10" width="44" height="56" rx="4" fill="#fff"/><path d="M28 24h24M28 34h24M28 44h14"/><path d="M40 56l5 5 10-11" stroke="var(--phul)"/>',
  print: '<path d="M24 28V12h32v16"/><rect x="12" y="28" width="56" height="26" rx="5" fill="#fff"/><rect x="24" y="44" width="32" height="24" fill="var(--sar3)"/><path d="M30 52h20M30 60h12"/>',
  job: '<rect x="12" y="26" width="56" height="38" rx="5" fill="#fff"/><path d="M30 26v-8h20v8M12 42h56M36 42v6h8v-6"/>',
  medal: '<path d="M28 10l12 22 12-22"/><circle cx="40" cy="50" r="18" fill="var(--sar3)"/><path d="M40 40l3 7h7l-5.5 5 2 7-6.5-4-6.5 4 2-7-5.5-5h7z" fill="#fff"/>',
  sew: '<path d="M12 60h56M18 60V30c0-6 4-10 10-10h30c4 0 6 3 6 6v14" fill="none"/><path d="M28 20h30c4 0 6 3 6 6v6H36v14H24V28c0-5 1-8 4-8z" fill="#fff"/><path d="M58 32v20M54 52h8M30 46v8"/><circle cx="66" cy="28" r="6" fill="var(--phul)"/>',
  computer: '<rect x="12" y="14" width="56" height="38" rx="4" fill="#fff"/><path d="M30 64h20M40 52v12M22 26h20M22 34h30M22 42h14"/>',
  home: '<path d="M12 38 40 14l28 24" /><path d="M18 34v30h44V34L40 16z" fill="#fff"/><path d="M34 64V46h12v18M12 38 40 14l28 24"/>',
  elder: '<circle cx="36" cy="20" r="9" fill="#fff"/><path d="M22 66c0-18 4-30 14-30s14 12 14 30z" fill="#fff"/><path d="M58 38v28M58 38c0-5 7-5 7 0M46 44l12 2"/>',
  general: '<path d="M14 46c8-2 14 2 20 6h12c4 0 4 6 0 6H34" /><path d="M14 46v18h30l22-14c3-2 0-7-4-5l-16 7" fill="none"/><path d="M50 34s-12-7-12-15a6 6 0 0 1 12-2 6 6 0 0 1 12 2c0 8-12 15-12 15z" fill="var(--phul)" stroke="none"/>'
};
const icon = name => `<svg viewBox="0 0 80 80" aria-hidden="true" fill="none" stroke="#163f2b" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ICONS.general}</svg>`;
const pic = (p, cls = 'pic') => p.image
  ? `<img src="${esc(safe(p.image))}" alt="${esc(L(p.title))}" loading="lazy">`
  : icon(p.icon || 'general');

/* ---------- money maths ---------- */
let M;
function compute() {
  const general = { id: 'general', icon: 'general', status: 'ongoing', goal: 0, title: D.general.title, summary: D.general.summary, impacts: D.general.impacts || [] };
  const list = [general, ...D.projects];
  const by = {};
  for (const p of list) by[p.id] = { p, direct: 0, ain: 0, aout: 0, spent: 0, gifts: 0, names: [] };
  const fund = id => by[id] || by.general;
  const months = {};
  const mk = s => String(s).slice(0, 7);
  let received = 0, spent = 0, admin = 0;
  const cats = {}, world = {};
  const countries = new Set();
  for (const d of D.donations) {
    const a = +d.amount || 0, f = fund(d.project);
    f.direct += a; f.gifts++; received += a;
    if (d.name) f.names.push(d.name);
    if (d.country) { const c = String(d.country).toUpperCase(); countries.add(c); (world[c] ||= { n: 0, a: 0 }).n++; world[c].a += a; }
    (months[mk(d.date)] ||= { in: 0, out: 0 }).in += a;
  }
  for (const a of D.allocations) {
    fund(a.from).aout += +a.amount || 0;
    fund(a.to).ain += +a.amount || 0;
  }
  for (const e of D.expenses) {
    const a = +e.amount || 0;
    fund(e.project).spent += a; spent += a;
    if (e.type === 'admin') admin += a;
    if (e.cat) cats[e.cat] = (cats[e.cat] || 0) + a;
    (months[mk(e.date)] ||= { in: 0, out: 0 }).out += a;
  }
  for (const x of Object.values(by)) {
    x.funded = x.direct + x.ain - x.aout;
    x.balance = x.funded - x.spent;
    x.pct = x.p.goal ? Math.min(100, pct(x.funded, x.p.goal)) : 0;
  }
  const keys = Object.keys(months).filter(k => /^\d{4}-\d{2}$/.test(k)).sort();
  const series = [];
  if (keys.length) {
    let [y, m] = keys[0].split('-').map(Number); m--;
    const [ey, em] = keys[keys.length - 1].split('-').map(Number);
    while (y < ey || (y === ey && m <= em - 1)) {
      const k = `${y}-${String(m + 1).padStart(2, '0')}`;
      series.push({ k, y, m, in: months[k]?.in || 0, out: months[k]?.out || 0 });
      m++; if (m > 11) { m = 0; y++; }
    }
  }
  M = {
    by, list, received, spent, admin, project: spent - admin, held: received - spent, cats, world,
    assets: (D.assets || []).reduce((n, a) => n + a.amount, 0),
    gifts: D.donations.length, countries: countries.size,
    completed: D.projects.filter(p => p.status === 'completed').length,
    series: series.slice(-12)
  };
}
const projTitle = id => L((M.by[id] || M.by.general).p.title);
const projPhrase = id => (M.by[id] && id !== 'general') ? t('theProject', { p: L(M.by[id].p.title) }) : t('genPhrase');
const statusChip = s => s === 'ongoing' ? '' : `<span class="chip ${esc(s)}">${esc(t('st_' + s))}</span>`;
const meter = (x, withSpent) => {
  const f = x.p.goal ? Math.min(100, (x.funded / x.p.goal) * 100) : 100;
  const s = x.p.goal ? Math.min(100, (x.spent / x.p.goal) * 100) : (x.funded ? Math.min(100, (x.spent / x.funded) * 100) : 0);
  return `<div class="meter" role="img" aria-label="${esc(t('meterLabel', { raised: inr(x.funded), goal: inr(x.p.goal) }))}"><i style="width:${f}%"></i>${withSpent ? `<i class="s" style="width:${s}%"></i>` : ''}</div>`;
};

/* ---------- static text ---------- */
function applyStatic() {
  document.documentElement.lang = lang === 'pa' ? 'pa' : 'en';
  for (const el of $$('[data-t]')) el.textContent = t(el.dataset.t);
  $('#lSearch').placeholder = t('searchPh');
  for (const b of [$('#lang'), $('#lang2')]) { b.textContent = lang === 'pa' ? 'English' : 'ਪੰਜਾਬੀ'; b.lang = lang === 'pa' ? 'en' : 'pa'; b.setAttribute('aria-label', t('switchLang')); }
  $('#brandName').textContent = L(D.org.name);
  $('#brandSub').textContent = `${village()} · ${t('gurdaspur')}`;
  $('#heroWhere').textContent = [L(D.org.motto), `${village()}, ${t('gurdaspur')}`].filter(Boolean).join(' · ');
  $('#heroTitle').innerHTML = L(D.hero.title).split(/(?<=[.।])\s+/).map(x => `<span>${esc(x)}</span>`).join(' ');
  $('#heroText').textContent = L(D.hero.text);
  if ($('#tankName')) $('#tankName').textContent = D.org.branch.pa || '';
  $('#demo').hidden = !D.settings.demo && !L(D.settings.notice);
  if (!D.settings.demo && L(D.settings.notice)) $('#demo span').textContent = L(D.settings.notice);
  if (D.settings.demo) $('#demo span').textContent = t(D.gallery.length ? 'demoNoteReal' : 'demoNote');
  if (D.hero.image) {
    $('.hero').classList.add('photo');
    $('#sceneWrap').hidden = true;
    $('#feature').innerHTML = D.hero.panes ? `<div class="window">${D.hero.panes.map(p => `<span class="pane"><img src="${esc(safe(p.src))}" alt="${esc(L(p.alt))}" style="object-position:${esc(p.pos || '50% 50%')}"></span>`).join('')}</div>`
      : `<figure class="hero-photo"><img src="${esc(safe(D.hero.image))}" alt="${esc(L(D.hero.caption) || village())}">${L(D.hero.caption) ? `<figcaption>${esc(L(D.hero.caption))}</figcaption>` : ''}</figure>`;
  }
}

/* ---------- home ---------- */
function projectCard(id) {
  const x = M.by[id], p = x.p;
  const done = p.status === 'completed';
  return `<article class="card">
    <a class="pic" href="#project-${esc(p.id)}" tabindex="-1" aria-hidden="true" style="background:${p.image ? 'none' : 'var(--sar)'}">${pic(p)}</a>
    <div class="body">
      ${statusChip(p.status)}
      <h3><a href="#project-${esc(p.id)}">${esc(L(p.title))}</a></h3>
      <p>${esc(L(p.summary))}</p>
      <div>${meter(x)}<p class="raised">${x.funded > 0 ? `<b>${esc(show(x.funded))}</b> ${esc(t('raisedOf', { goal: show(p.goal) }))} · ${x.pct}%` : `<b>${esc(show(p.goal))}</b> ${esc(t('goalBy', { date: fmtD(p.target) }))}`}</p></div>
      <div class="row">${done ? `<span class="small">${esc(t('completedOn', { date: fmtD(p.target) }))}</span>` : `<a class="btn give" href="#donate-${esc(p.id)}">${esc(t('donate'))}</a>`}<a class="btn ghost" href="#project-${esc(p.id)}">${esc(t('details'))}</a></div>
    </div></article>`;
}
function servicesHtml() {
  const all = D.services || [], seen = all.filter(v => v.photo), rest = all.filter(v => !v.photo);
  return `<div class="does">${seen.map(v => `<article class="do"><img src="${esc(safe(v.photo))}" alt="" loading="lazy"${v.pos ? ` style="object-position:${esc(v.pos)}"` : ''}><div><h3>${esc(L(v.title))}</h3><p>${esc(L(v.text))}</p></div></article>`).join('')}</div>
  <div class="services">${rest.map(v => `<div class="service">${icon(v.icon)}<div><h3>${esc(L(v.title))}</h3><p>${esc(L(v.text))}</p></div></div>`).join('')}</div>`;
}
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 2.5v19l16-9.5z"/></svg>';
const ARROW = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d < 0 ? 'M15 4l-8 8 8 8' : 'M9 4l8 8-8 8'}"/></svg>`;
function storyCard(st, i) {
  return `<button type="button" class="face" data-story="${i}"><span class="shot"><img src="${esc(safe(st.photo))}" alt="" loading="lazy"><span class="go">${PLAY}</span></span><b>${esc(L(st.name))}</b><small><span class="sr">${esc(t('play'))}. </span>${esc(t('secs', { n: st.seconds }))}</small></button>`;
}
function storiesHtml(filter) {
  const list = (D.stories || []).filter(st => !filter || st.project === filter);
  if (list.length) return list.map(st => storyCard(st, D.stories.indexOf(st))).join('');
  if (!D.settings.demo || filter) return '';
  return ['storySlot1', 'storySlot2', 'storySlot3'].map(k => `<div class="story slot"><b>${esc(t(k))}</b><span>${esc(t('storySlotT'))}</span></div>`).join('');
}
function featuredNews() {
  const list = D.updates.slice().sort((a, b) => b.date.localeCompare(a.date));
  if (!list.length) return `<p class="empty">${esc(t('noNews'))}</p>`;
  const u = list[0], photos = (u.media || []).filter(m => m.type === 'photo');
  if (!photos.length) return `<div class="news">${news(list.slice(0, 3))}</div>`;
  return `<article class="lead-news"><div class="lead-text"><time datetime="${esc(u.date)}">${esc(fmtD(u.date))}</time><h3>${esc(L(u.title))}</h3><p>${esc(L(u.text))}</p>
    <div class="row">${u.project && M.by[u.project] ? `<a class="btn give" href="#donate-${esc(u.project)}">${esc(t('fundThis'))}</a>` : ''}<a class="btn ghost" href="#gallery">${esc(t('seePhotos'))}</a></div></div>
    <div class="mosaic n${Math.min(4, photos.length)}"${photos.length ? '' : ' hidden'}>${photos.slice(0, 4).map(m => `<img src="${esc(safe(m.src))}" alt="${esc(L(m.alt))}" loading="lazy">`).join('')}</div></article>` +
    (list.length > 1 ? `<div class="news" style="margin-top:20px">${news(list.slice(1, 4))}</div>` : '');
}
const barRows = (list, tot) => `<div class="bars">${list.map(([l, a]) => `<div class="bar"><span>${esc(l)}</span><b>${inr(a)}</b><i style="width:${Math.max(1, a / list[0][1] * 100)}%"></i></div>`).join('')}</div>`;
const catRows = () => Object.entries(M.cats).sort((a, b) => b[1] - a[1]).map(([k, a]) => [t('cat_' + k), a]);
function home() {
  $('#proof').innerHTML = (D.impact || []).filter(i => i.value).map(i => `<div class="stat"><b>${esc(i.value)}</b><span>${esc(L(i.label))}</span></div>`).join('');
  giftMenu();
  $('#services').innerHTML = servicesHtml();
  const open = D.projects.filter(p => p.status !== 'completed' && !p.hidden);
  $('#homeProjects').innerHTML = open.map(p => projectCard(p.id)).join('');
  $('#homeMoney').innerHTML = `<div class="money-2"><div><p class="huge">${inr(M.spent)}</p><p>${esc(t('moneySpentLine'))}</p><p>${esc(t('moneyFamily', { a: inr(M.received) }))}</p></div>${barRows(catRows())}</div>`;
  ways();
  $('#homeNews').innerHTML = featuredNews();
  tourText(); visit();
  const sh = storiesHtml();
  $('#homeStories').innerHTML = sh; $('#storiesBand').hidden = !sh;
  const tk = D.talk;
  $('#talkBand').hidden = !tk;
  $('#homeTalk').innerHTML = tk ? `<button type="button" class="talk-shot" data-talk aria-label="${esc(t('play'))}: ${esc(L(tk.title))}"><img src="${esc(safe(tk.photo))}" alt="${esc(L(tk.alt))}" loading="lazy"><span class="go">${PLAY}</span></button>
    <div><h2>${esc(L(tk.title))}</h2>${tk.quote ? `<blockquote>${esc(L(tk.quote))}</blockquote>` : ''}<p>${esc(L(tk.text))}</p><button type="button" class="btn light" data-talk>${esc(t('watchVideo'))}</button><p class="small">${esc(t('secs', { n: tk.seconds }))} · ${esc(t(tk.track ? 'subsNote' : 'silentNote'))}</p></div>` : '';
  const mem = D.about.memorial;
  $('#homeMemorial').innerHTML = mem ? `<p class="huge-q">${esc(t('memLead'))}</p><p>${esc(t('memText'))}</p><a class="btn light" href="#about">${esc(t('memMore'))}</a>` : '';
  appealInit();
}
function giftMenu() {
  $('#menu5').innerHTML = (D.menu || []).map(m => `<a class="gift" href="#donate-${esc(m.project)}" data-give="${+m.amount}">${icon(m.icon)}<b>${esc(show(m.amount))}</b>${G.cur !== 'INR' ? `<small>${inr(m.amount)}</small>` : ''}<strong>${esc(L(m.title))}</strong><span>${esc(L(m.text))}</span></a>`).join('');
  $('#menuCur').innerHTML = ['INR', ...Object.keys(FX)].map(c => `<option value="${esc(c)}"${c === G.cur ? ' selected' : ''}>${esc(c)}</option>`).join('');
}
function splitBar() {
  const parts = [['p1', M.project, t('partProjects')], ['p2', M.admin, t('partAdmin')], ['p3', M.held, t('partHeld')]].filter(p => p[1] > 0);
  const tot = M.received || 1;
  return `<div class="split" role="img" aria-label="${esc(parts.map(p => `${p[2]}: ${inr(p[1])} (${pct(p[1], tot)}%)`).join('; '))}">${parts.map(([c, v, l]) => {
    const w = (v / tot) * 100;
    return `<div class="${c}" style="flex:${v} 1 0" title="${esc(l)}: ${inr(v)}">${w >= 9 ? pct(v, tot) + '%' : ''}</div>`;
  }).join('')}</div>
  <div class="legend">${parts.map(([c, , l]) => `<span><i class="sw ${c === 'p1' ? 'c2' : c === 'p2' ? 'c3' : 'c1'}"></i>${esc(l)}</span>`).join('')}</div>`;
}
function ways() {
  const card = (who, title, body, open, cta) => `<div class="way"><h3>${esc(title)}</h3><p>${esc(body)}</p><p class="state ${open ? 'on' : ''}">${esc(t(open ? 'routeOpen' : 'routeSoon'))}</p><a class="btn ${open ? 'give' : 'ghost'}" href="#donate" data-who="${who}">${esc(t(open ? cta : 'pledgeNow'))}</a></div>`;
  $('#ways').innerHTML = card('foreign', t('wayWorld'), t('wayWorldT'), intl(), 'giveWorld') + card('india', t('wayIndia'), t('wayIndiaT'), indiaOpen(), 'giveFromIndia') + card('nri', t('wayNri'), t('wayNriT'), indiaOpen() || intl(), 'giveAsNri');
}
function news(list) {
  if (!list.length) return `<p class="empty">${esc(t('noNews'))}</p>`;
  return list.map(u => `<article class="post"><time datetime="${esc(u.date)}">${esc(fmtD(u.date))}</time>
    ${u.project && M.by[u.project] ? ` · <a class="tag" href="#project-${esc(u.project)}">${esc(projTitle(u.project))}</a>` : ''}
    <h3>${esc(L(u.title))}</h3><p>${esc(L(u.text))}</p>${media(u.media)}</article>`).join('');
}
function media(list) {
  if (!list || !list.length) return '';
  return `<div class="media">${list.map(m => m.type === 'photo' ? `<img src="${esc(safe(m.src))}" alt="${esc(L(m.alt))}" loading="lazy">`
    : m.type === 'video' ? `<video src="${esc(safe(m.src))}" controls preload="none"></video>`
    : m.type === 'youtube' ? `<a href="https://www.youtube.com/watch?v=${esc(m.id)}" target="_blank" rel="noopener">${esc(t('watchVideo'))}</a>` : '').join('')}</div>`;
}

/* ---------- appeal builder (WhatsApp) ---------- */
function appealInit() {
  const sel = $('#apProject'), keep = sel.value;
  sel.innerHTML = M.list.filter(x => x.status !== 'completed' && !x.hidden).map(p => `<option value="${esc(p.id)}">${esc(L(p.title))}</option>`).join('');
  if (keep && M.by[keep]) sel.value = keep;
  appealMsg();
}
function appealMsg() {
  const occ = $('#apOcc').value, mem = $('#apMemory').value.trim(), name = $('#apName').value.trim();
  $('#apMemory').hidden = $('label[for=apMemory]').hidden = occ !== 'memory';
  const id = $('#apProject').value || 'general';
  const url = siteBase() + '#donate' + (id !== 'general' ? '-' + id : '');
  let msg = t('ap_' + occ, { project: projPhrase(id), village: village(), memory: mem || t('apLovedOne'), url });
  if (name) msg += '\n— ' + name;
  $('#apMsg').textContent = msg;
  $('#apSend').href = 'https://wa.me/?text=' + encodeURIComponent(msg);
  return msg;
}

/* ---------- projects ---------- */
let projFilter = 'all';
function projects() {
  const vis = D.projects.filter(p => !p.hidden), present = [...new Set(vis.map(p => p.status))];
  const opts = ['all', ...['fundraising', 'in-progress', 'completed'].filter(o => present.includes(o))];
  $('#projFilter').hidden = present.length < 2;
  $('#projFilter').innerHTML = opts.map(o => `<button type="button" data-f="${o}" aria-pressed="${o === projFilter}">${esc(t(o === 'all' ? 'fAll' : 'st_' + o))}</button>`).join('');
  const list = vis.filter(p => projFilter === 'all' || p.status === projFilter);
  $('#allProjects').innerHTML = list.length ? list.map(p => projectCard(p.id)).join('') : `<p class="empty">${esc(t('noProjects'))}</p>`;
  $('#workServices').innerHTML = servicesHtml();
  const sh = storiesHtml();
  $('#workStories').innerHTML = sh; $('#workStories').closest('.band').hidden = !sh;
}
function projectDetail(id) {
  const x = M.by[id];
  if (!x || id === 'general') { $('#projectBody').innerHTML = `<div class="band"><div class="in"><h1>${esc(t('notFound'))}</h1><a href="#projects">${esc(t('allProjects'))}</a></div></div>`; return; }
  const p = x.p, done = p.status === 'completed';
  const total = (p.budget || []).reduce((s, b) => s + (+b.amount || 0), 0);
  const ups = D.updates.filter(u => u.project === id).sort((a, b) => b.date.localeCompare(a.date));
  const exps = D.expenses.filter(e => e.project === id).sort((a, b) => b.date.localeCompare(a.date));
  const moves = D.allocations.filter(a => a.from === id || a.to === id);
  $('#projectBody').innerHTML = `
  <div class="band page-head"><div class="in">
    <p><a href="#projects">← ${esc(t('allProjects'))}</a></p>
    ${statusChip(p.status)} <span class="small">${esc(L(p.category))}</span>
    <h1>${esc(L(p.title))}</h1><p class="lede">${esc(L(p.summary))}</p>
  </div></div>
  <div class="band"><div class="in p-hero">
    <div>
      <div class="p-pic">${pic(p)}</div>
      <div style="margin-top:28px">${(p.story?.[lang] || p.story?.en || []).map(s => `<p>${esc(s)}</p>`).join('')}</div>
      <h2>${esc(t('budgetTitle'))}</h2>
      <div class="scroll"><table class="budget"><thead><tr><th>${esc(t('item'))}</th><th class="n">${esc(t('amount'))}</th></tr></thead>
      <tbody>${(p.budget || []).map(b => `<tr><td>${esc(L(b.item))}</td><td class="n">${inr(b.amount)}</td></tr>`).join('')}</tbody>
      <tfoot><tr><td>${esc(t('total'))}</td><td class="n">${inr(total)}</td></tr></tfoot></table></div>
      ${total !== p.goal ? `<p class="small">${esc(t('budgetDiff'))}</p>` : ''}
      <h2>${esc(t('updatesTitle'))}</h2>
      ${ups.length ? `<ul class="timeline">${ups.map(u => `<li><time class="small">${esc(fmtD(u.date))}</time><h3>${esc(L(u.title))}</h3><p>${esc(L(u.text))}</p>${media(u.media)}</li>`).join('')}</ul>` : `<p class="empty">${esc(t('noNews'))}</p>`}
      <h2>${esc(t('spentTitle'))}</h2>
      ${exps.length ? `<div class="scroll"><table class="stack"><thead><tr><th>${esc(t('date'))}</th><th>${esc(t('item'))}</th><th>${esc(t('paidTo'))}</th><th class="n">${esc(t('amount'))}</th><th>${esc(t('billCol'))}</th></tr></thead><tbody>${exps.map(e => `<tr><td>${esc(fmtD(e.date))}</td><td>${esc(L(e.item))}</td><td>${esc(e.vendor)}</td><td class="n">${inr(e.amount)}</td><td>${safe(e.bill) ? `<a href="${esc(safe(e.bill))}" target="_blank" rel="noopener">${esc(t('view'))}</a>` : `<span class="tba">${esc(t('billSoon'))}</span>`}</td></tr>`).join('')}</tbody></table></div>` : `<p class="empty">${esc(t('nothingSpent'))}</p>`}
      ${moves.length ? `<h2>${esc(t('movesTitle'))}</h2>${movesHtml(moves)}` : ''}
      ${storiesHtml(id) ? `<h2>${esc(t('storiesTitle'))}</h2><div class="stories">${storiesHtml(id)}</div>` : ''}
      ${x.names.length ? `<h2>${esc(t('donorsTitle'))}</h2><div class="donors">${x.names.map(n => `<span>${esc(n)}</span>`).join('')}</div><p class="small">${esc(t('donorsNote', { n: num(x.gifts - x.names.length) }))}</p>` : ''}
    </div>
    <aside class="fund">
      <span class="small">${esc(t('raisedSoFar'))}</span>
      <div class="amt">${esc(show(x.funded))}</div>
      ${meter(x, true)}
      <p class="raised">${esc(t('ofGoal', { goal: show(p.goal) + (G.cur !== 'INR' ? ' (' + inr(p.goal) + ')' : ''), pct: x.pct }))}</p>
      <div class="figs">
        <div><b>${inr(x.spent)}</b>${esc(t('spent'))}</div>
        <div><b>${inr(Math.max(0, x.balance))}</b>${esc(t('heldForThis'))}</div>
        <div><b>${num(x.gifts)}</b>${esc(t(x.gifts === 1 ? 'gift1' : 'gifts'))}</div>
        <div><b>${esc(fmtD(p.target))}</b>${esc(t(done ? 'finished' : 'aimDate'))}</div>
      </div>
      <p class="small key"><span class="sw c1"></span>${esc(t('keyHeld'))} <span class="sw c2"></span>${esc(t('keySpent'))}</p>
      ${done ? `<p class="note">${esc(t('doneNote'))}</p><a class="btn give" href="#donate">${esc(t('donateGeneral'))}</a>` : `<a class="btn give big" href="#donate-${esc(p.id)}">${esc(t('donateToThis'))}</a>`}
      <a class="btn ghost" href="https://wa.me/?text=${encodeURIComponent(t('ap_just', { project: projPhrase(p.id), village: village(), url: siteBase() + '#project-' + p.id }))}" target="_blank" rel="noopener">${esc(t('shareWa'))}</a>
    </aside>
  </div></div>`;
}

/* ---------- donate ---------- */
const G = { project: 'general', amount: 2100, cur: store.get('cur') || guessCur(), monthly: false, who: '', decl: false, method: '', refs: {} };
if (['india', 'nri', 'foreign'].includes(sess.get('who'))) G.who = sess.get('who');
try { G.refs = JSON.parse(sess.get('refs') || '{}') || {}; } catch (e) { G.refs = {}; }
if (G.cur !== 'INR' && !FX[G.cur]) G.cur = 'USD';
const blocked = () => G.who === 'foreign' && !D.org.fcra.registered && !intl();
// Is there a way for this donor to pay today?
const closed = () => G.who === 'foreign' ? !(intl() || (LIVE && D.org.fcra.registered)) : G.who === 'nri' ? !(intl() || indiaOpen()) : !indiaOpen();
function ref() {
  if (!G.refs[G.project]) {
    const code = G.project === 'general' ? 'GEN' : G.project.replace(/[^a-z]/gi, '').slice(0, 3).toUpperCase();
    const r = Array.from(crypto.getRandomValues(new Uint8Array(4)), b => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[b % 31]).join('');
    G.refs[G.project] = `SHP-${code}-${r}`;
    sess.set('refs', JSON.stringify(G.refs));
  }
  return G.refs[G.project];
}
function donate() {
  const open = M.list.filter(x => x.status !== 'completed' && !x.hidden);
  if (!open.find(p => p.id === G.project)) G.project = 'general';
  $('#gProject').innerHTML = open.map(p => {
    const x = M.by[p.id];
    return `<label class="opt"><input type="radio" name="proj" value="${esc(p.id)}" ${p.id === G.project ? 'checked' : ''}><span><b>${esc(L(p.title))}</b><small>${p.goal ? esc(x.funded > 0 ? t('pctFunded', { pct: x.pct }) : show(p.goal) + ' ' + t('goalBy', { date: fmtD(p.target) })) : esc(L(p.summary))}</small></span></label>`;
  }).join('');
  $('#gCur').innerHTML = ['INR', ...Object.keys(FX)].map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join('');
  $('#gCur').value = G.cur;
  $$('#gWho input').forEach(i => { i.checked = i.value === G.who; });
  $('#gMonthly').checked = G.monthly;
  $('#gDecl').checked = G.decl;
  $('#gAfter').closest('fieldset').hidden = !LIVE;
  donateAmounts(); donatePay(); faq();
}
function amountsFor() {
  const imp = (M.by[G.project]?.p.impacts || []).map(i => +i.amount);
  return (imp.length ? imp : D.payments.presets).slice().sort((a, b) => a - b).slice(0, 7);
}
// Keep the donor's own choice; otherwise start from a middling amount for the chosen programme.
function pickAmount() { const l = amountsFor(); if (!l.includes(G.amount)) G.amount = l[Math.min(1, l.length - 1)] || 2500; }
const bestImpact = a => (M.by[G.project]?.p.impacts || []).filter(i => +i.amount <= a + 1).sort((x, y) => y.amount - x.amount)[0];
const impactText = () => { const i = bestImpact(G.amount); return i ? t('impactLine', { amt: show(i.amount), text: L(i.text) }) : ''; };
function donateAmounts() {
  const list = amountsFor();
  $('#gAmounts').innerHTML = list.map(a => `<button type="button" data-a="${a}" aria-pressed="${a === G.amount}">${esc(show(a))}</button>`).join('');
  $('#gAmount').value = list.includes(G.amount) || !G.amount ? '' : mineNum();
  $('#gAmountL').textContent = t('otherAmountCur', { c: G.cur });
  $('#gImpact').textContent = impactText();
  summary();
}
function summary() {
  const x = M.by[G.project];
  $('#gSummary').innerHTML = `<p>${esc(t(closed() && G.who ? 'sumPledge' : G.monthly ? 'sumMonthly' : 'sumGiving'))}</p>
    <div class="big">${G.amount ? esc(mine()) : '—'}</div>
    ${G.cur !== 'INR' && G.amount ? `<p>${inr(G.amount)}</p>` : ''}
    <p>${esc(t('sumTo'))} <b>${esc(L(x.p.title))}</b></p>
    ${impactText() ? `<p>${esc(impactText())}</p>` : ''}
    <p>${esc(t('yourRef'))} <span class="ref">${esc(ref())}</span></p>
    <p class="small">${esc(t('refHelp'))}</p>`;
}
const has = {
  upi: () => !!D.payments.upi.id || !!D.payments.upi.qrImage,
  bank: () => !!D.payments.bank.accountNumber,
  card: () => !!(M.by[G.project]?.p.gatewayUrl || D.payments.gateway.url)
};
function upiLink() {
  const u = D.payments.upi, note = `${ref()} ${G.project === 'general' ? 'General' : G.project}`.slice(0, 40);
  const q = new URLSearchParams({ pa: u.id || 'your-upi-id@bank', pn: u.payee || L(D.org.name), cu: 'INR', tn: note });
  if (G.amount > 0) q.set('am', Math.min(+G.amount, 1e7).toFixed(2));
  return 'upi://pay?' + q.toString().replace(/\+/g, '%20');
}
function qrSvg(text) {
  if (typeof qrcode !== 'function') return '';
  const q = qrcode(0, 'M'); q.addData(text); q.make();
  const n = q.getModuleCount(); let d = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c} ${r}h1v1h-1z`;
  return `<svg viewBox="-2 -2 ${n + 4} ${n + 4}" shape-rendering="crispEdges" role="img" aria-label="${esc(t('qrLabel'))}"><rect x="-2" y="-2" width="${n + 4}" height="${n + 4}" fill="#fff"/><path d="${d}" fill="#111"/></svg>`;
}
function kv(rows) {
  return `<dl class="kvl">${rows.filter(r => r[1]).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd><button type="button" class="copy" data-copy="${esc(v)}">${esc(t('copy'))}</button>`).join('')}</dl>`;
}
function donatePay() {
  $('#nriDecl').hidden = G.who !== 'nri';
  const box = $('#gPay');
  summary();
  if (!G.who) { box.innerHTML = `<p class="note">${esc(t('whoFirst'))}</p>`; after(); return; }
  if (G.who !== 'nri' || G.decl || !indiaOpen()) { if (closed()) { box.innerHTML = pledgeHtml(); after(); return; } }
  if (G.who === 'foreign' && intl()) { box.innerHTML = intlHtml(); after(); return; }
  if (G.who === 'foreign') {
    const fc = D.org.fcra, partners = D.payments.partners || [];
    if (fc.registered) {
      const b = fc.bank;
      box.innerHTML = `<div class="paybox"><h3>${esc(t('fcraPayTitle'))}</h3><p>${esc(t('fcraPayText'))}</p>
        ${b.accountNumber ? kv([[t('accName'), b.accountName], [t('accNo'), b.accountNumber], [t('ifsc'), b.ifsc], ['SWIFT', b.swift], [t('bank'), `${b.bank}, ${b.branch}`], [t('remarks'), ref()]]) : `<p class="empty">${esc(t('notSetUp'))}</p>`}
        <p class="note">${esc(t('fcraDetails'))}</p></div>${partnersHtml(partners)}`;
    } else {
      box.innerHTML = `<div class="paybox"><h3>${esc(t('foreignNoTitle'))}</h3><p>${esc(t('foreignNoText'))}</p>
        <p class="note warn">${esc(t('foreignNoCash'))}</p>
        <p>${esc(t('foreignHelp'))}</p>
        <div class="row"><a class="btn give" href="https://wa.me/?text=${encodeURIComponent(t('ap_just', { project: projPhrase(G.project), village: village(), url: siteBase() }))}" target="_blank" rel="noopener">${esc(t('shareWa'))}</a>
        ${D.org.social.whatsappChannel ? `<a class="btn ghost" href="${esc(safe(D.org.social.whatsappChannel))}" target="_blank" rel="noopener">${esc(t('followUpdates'))}</a>` : ''}</div></div>${partnersHtml(partners)}`;
    }
    after(); return;
  }
  if (G.who === 'nri' && !G.decl) { box.innerHTML = `<p class="note">${esc(t('nriFirst'))}</p>`; after(); return; }
  const methods = [['upi', t('mUpi')], ['bank', t(G.who === 'nri' ? 'mBankNri' : 'mBank')], ['card', t('mCard')]].filter(m => has[m[0]]());
  if (!methods.find(m => m[0] === G.method)) G.method = methods[0]?.[0] || '';
  let html = G.who === 'nri' && intl() ? intlHtml() + `<p style="margin-top:16px"><b>${esc(t('orIndia'))}</b></p>` : '';
  if (!indiaOpen()) { box.innerHTML = html; after(); return; }
  html += `<div class="methods">${methods.map(([k, l]) => `<button type="button" data-m="${k}" aria-pressed="${k === G.method}">${esc(l)}</button>`).join('')}</div><div class="paybox">`;
  if (G.monthly) html += `<p class="note">${D.payments.monthly.url ? esc(t('monthlyLink')) + ` <a href="${esc(safe(D.payments.monthly.url))}" target="_blank" rel="noopener">${esc(t('monthlySetup'))}</a>` : esc(t('monthlyNone'))}</p>`;
  if (!(G.amount > 0)) html += `<p class="note">${esc(t('enterAmount'))}</p>`;
  if (G.method === 'upi' && !has.upi()) {
    // No QR at all until the real UPI ID is set: a placeholder code must never be scannable.
    html += `<p class="empty">${esc(t('upiNotSet'))}</p>`;
  } else if (G.method === 'upi') {
    const link = upiLink();
    const qr = D.payments.upi.qrImage ? `<img src="${esc(safe(D.payments.upi.qrImage))}" alt="${esc(t('qrLabel'))}">` : qrSvg(link);
    html += `<div class="qr-row"><div class="qr">${qr}</div><div>
      <p><b>${esc(t('scanPay', { amt: G.amount > 0 ? inr(G.amount) : '' }))}</b></p>
      <p class="small">${esc(t('upiApps'))}</p>
      ${kv([[t('upiId'), D.payments.upi.id], [t('payee'), D.payments.upi.payee], [t('note'), ref()]])}
      ${isMobile() && D.payments.upi.id ? `<p><a class="btn give" href="${esc(link)}">${esc(t('openUpi'))}</a></p><p class="small">${esc(t('iphoneUpi'))}</p>` : ''}
    </div></div>
    <p class="note warn">${esc(t('checkPayee', { payee: D.payments.upi.payee || L(D.org.name) }))}</p>
    ${G.amount > 100000 ? `<p class="note">${esc(t('upiLimit'))}</p>` : ''}
    ${G.who === 'nri' ? `<p class="small">${esc(t('nriUpi'))}</p>` : ''}`;
  } else if (G.method === 'bank') {
    const b = D.payments.bank;
    html += has.bank() ? `<p>${esc(t(G.who === 'nri' ? 'bankNriText' : 'bankText'))}</p>` + kv([[t('accName'), b.accountName], [t('accNo'), b.accountNumber], [t('ifsc'), b.ifsc], [t('bank'), [b.bank, b.branch].filter(Boolean).join(', ')], [t('accType'), b.type], [t('remarks'), ref()]])
      : `<p class="empty">${esc(t('bankNotSet'))}</p>`;
  } else {
    const url = M.by[G.project]?.p.gatewayUrl || D.payments.gateway.url;
    html += url ? `<p>${esc(t('cardText'))}</p><p><a class="btn give big" href="${esc(safe(url))}" target="_blank" rel="noopener">${esc(t('cardGo', { amt: G.amount ? inr(G.amount) : '' }))}</a></p><p class="small">${esc(t(G.who === 'nri' ? 'cardNri' : 'cardFees'))}</p>`
      : `<p class="empty">${esc(t('cardNotSet'))}</p>`;
  }
  box.innerHTML = html + '</div>';
  after();
}
function intlHtml() {
  const i = D.payments.international, tpl = (G.monthly && i.monthlyUrl) || i.url;
  const vals = { ref: ref(), amount: mineNum(), currency: G.cur, programme: G.project };
  const url = tpl.replace(/\{(\w+)\}/g, (m, k) => (k in vals ? encodeURIComponent(vals[k]) : m));
  return `<div class="paybox"><h3>${esc(t('intlTitle', { n: i.name }))}</h3><p>${esc(t('intlText', { n: i.name }))}</p>${L(i.note) ? `<p>${esc(L(i.note))}</p>` : ''}${i.held ? `<p class="note">${esc(t('intlHeld', { n: i.name }))}</p>` : ''}
    <a class="btn give big" href="${esc(safe(url))}" target="_blank" rel="noopener">${esc(t('intlGo', { a: mine() }))}</a>
    <p class="small">${esc(t('intlRef', { r: ref() }))}</p></div>`;
}
const pledgeMsg = () => t('pledgeMsg', { a: mine(), p: projTitle(G.project), m: t(G.monthly ? 'pledgeMonthly' : 'pledgeOnce'), w: t({ india: 'whoIndia', nri: 'whoNri', foreign: 'whoForeign' }[G.who] || 'whoForeign'), r: ref() });
function pledgeHtml() {
  const wa = D.org.contact.whatsapp.replace(/\D/g, ''), form = safe(D.payments.pledgeUrl);
  return `<div class="paybox"><h3>${esc(t('pledgeTitle'))}</h3><p>${esc(t(G.who === 'foreign' ? 'pledgeWorld' : 'pledgeIndia'))}</p>
    <p class="msg">${esc(pledgeMsg())}</p>
    <div class="row">${form ? `<a class="btn give" href="${esc(form)}" target="_blank" rel="noopener">${esc(t('pledgeForm'))}</a>` : ''}${wa ? `<a class="btn give" href="https://wa.me/${esc(wa)}?text=${encodeURIComponent(pledgeMsg())}" target="_blank" rel="noopener">${esc(t('pledgeWa'))}</a>` : ''}<button type="button" class="btn ghost" data-copy="${esc(pledgeMsg())}">${esc(t('pledgeCopy'))}</button></div>
    ${!form && !wa && D.org.contact.phone ? `<p>${esc(t('pledgeCall'))} <b>${esc(D.org.contact.phone)}</b></p>` : ''}
    <p class="note warn">${esc(t('pledgeWarn'))}</p></div>`;
}
function partnersHtml(list) {
  if (!list.length) return '';
  return `<div class="paybox" style="margin-top:14px"><h3>${esc(t('partnersTitle'))}</h3>${list.map(p => `<p><b>${esc(p.country)}:</b> <a href="${esc(safe(p.url))}" target="_blank" rel="noopener">${esc(p.name)}</a> — ${esc(L(p.note))}</p>`).join('')}<p class="small">${esc(t('partnersNote'))}</p></div>`;
}
function after() {
  const r = D.payments.receipt, box = $('#gAfter');
  if (!G.who || (G.who === 'nri' && !G.decl)) { box.innerHTML = `<p class="small">${esc(t('afterFirst'))}</p>`; return; }
  if (closed()) { box.innerHTML = `<p class="small">${esc(t('afterPledge'))}</p>`; return; }
  if (G.who === 'foreign') { box.innerHTML = `<p>${esc(t('afterIntl', { n: D.payments.international.name }))}</p>`; return; }
  const method = { upi: 'UPI', bank: 'Bank transfer', card: 'Card/netbanking' }[G.method] || '';
  let form = '';
  if (r.formUrl) {
    const q = new URLSearchParams({ usp: 'pp_url' });
    const f = r.fields || {};
    if (f.amount) q.set(f.amount, G.amount || '');
    if (f.project) q.set(f.project, projTitle(G.project));
    if (f.reference) q.set(f.reference, ref());
    if (f.method) q.set(f.method, method);
    form = `<a class="btn give" href="${esc(r.formUrl + (r.formUrl.includes('?') ? '&' : '?') + q)}" target="_blank" rel="noopener">${esc(t('receiptForm'))}</a>`;
  }
  const waText = t('waReceipt', { amt: inr(G.amount || 0), project: projTitle(G.project), ref: ref(), method });
  const wa = r.whatsapp ? `<a class="btn ghost" href="https://wa.me/${esc(r.whatsapp.replace(/\D/g, ''))}?text=${encodeURIComponent(waText)}" target="_blank" rel="noopener">${esc(t('receiptWa'))}</a>` : '';
  box.innerHTML = `<p>${esc(t(D.org.has80G ? 'afterText80' : 'afterText'))}</p>
    ${form || wa ? `<div class="row">${form}${wa}</div>` : `<p class="empty">${esc(t('receiptNotSet'))}</p>`}
    <p class="small">${esc(t('privacyShort'))} <a href="#privacy">${esc(t('navPolicies'))}</a></p>`;
}
function faq() {
  const fc = D.org.fcra.registered, g = D.org.has80G;
  const qa = [
    ['faqTaxQ', g ? 'faqTax80' : 'faqTaxNo'],
    ['faqAbroadQ', intl() ? 'faqAbroadIntl' : 'faqAbroadSoon'],
    ['faqOverQ', 'faqOverA'],
    ['faqReceiptQ', 'faqReceiptA'],
    ['faqCashQ', 'faqCashA'],
    ['faqUseQ', 'faqUseA'],
    ['faqSafeQ', 'faqSafeA'],
    ['faqGroupQ', 'faqGroupA']
  ];
  $('#faq').innerHTML = qa.map(([q, a]) => `<details><summary>${esc(t(q))}</summary><p>${esc(t(a))}</p></details>`).join('');
}

/* ---------- transparency ---------- */
const LT = { tab: 'e', project: 'all', q: '', limit: 25 };
let sheetProblem = false;
const cName = c => { try { return new Intl.DisplayNames([lang === 'pa' ? 'pa' : 'en'], { type: 'region' }).of(c); } catch (e) { return c; } };
function transparency() {
  $('#tHead').textContent = t('tHeadline2', { a: inr(M.spent) });
  $('#tSub').textContent = L(D.settings.ledgerNote) + ' ' + t('updatedOn', { date: fmtD(D.settings.lastUpdated) }) + '.' + (sheetProblem ? ' ' + t('sheetFail') : '');
  $('#tTiles').innerHTML = [
    [t('tileReceived'), inr(M.received), t('tileRecS')],
    [t('tileSpent2'), inr(M.spent), t('tileSpS')],
    [t('tileHeld'), inr(M.held), t('tileHeldS2')],
    [t('tileAssets'), inr(M.assets), t('tileAssetsS')]
  ].map(([l, v, s]) => `<div class="tile"><span>${esc(l)}</span><b>${esc(v)}</b><small>${esc(s)}</small></div>`).join('');
  $('#tSplit').innerHTML = barRows(catRows());
  $('#tAssets').innerHTML = barRows((D.assets || []).slice().sort((a, b) => b.amount - a.amount).map(a => [L(a.title), a.amount]));
  const w = Object.entries(M.world).sort((a, b) => b[1].a - a[1].a);
  $('#tWorld').hidden = !w.length;
  $('#tWorldBars').innerHTML = w.length ? barRows(w.map(([c, v]) => [`${cName(c)} · ${t(v.n === 1 ? 'nGift' : 'nGifts', { n: num(v.n) })}`, v.a])) : '';
  $('#tLegend').innerHTML = `<span><i class="sw c1"></i>${esc(t('serIn'))}</span><span><i class="sw c2"></i>${esc(t('serOut'))}</span>`;
  $('#tMonthTable').innerHTML = `<table><thead><tr><th>${esc(t('month'))}</th><th class="n">${esc(t('serIn'))}</th><th class="n">${esc(t('serOut'))}</th></tr></thead><tbody>${M.series.map(s => `<tr><td>${esc(monthLabel(s.y, s.m, true))}</td><td class="n">${inr(s.in)}</td><td class="n">${inr(s.out)}</td></tr>`).join('')}</tbody></table>`;
  drawChart();
  $('#tProjects').innerHTML = `<table class="stack"><thead><tr><th>${esc(t('project'))}</th><th class="n">${esc(t('goal'))}</th><th class="n">${esc(t('funded'))}</th><th class="n">${esc(t('spentCol'))}</th><th class="n">${esc(t('balance'))}</th><th>${esc(t('status'))}</th></tr></thead><tbody>${M.list.map(p => {
    const x = M.by[p.id];
    return `<tr><td class="pm"><a href="${p.id === 'general' ? '#donate' : '#project-' + esc(p.id)}">${esc(L(p.title))}</a>${p.goal ? meter(x, true) : ''}</td><td class="n">${p.goal ? inr(p.goal) : '—'}</td><td class="n">${inr(x.funded)}</td><td class="n">${inr(x.spent)}</td><td class="n">${inr(x.balance)}</td><td>${esc(t('st_' + p.status))}</td></tr>`;
  }).join('')}</tbody><tfoot><tr><td><b>${esc(t('total'))}</b></td><td></td><td class="n"><b>${inr(M.received)}</b></td><td class="n"><b>${inr(M.spent)}</b></td><td class="n"><b>${inr(M.held)}</b></td><td></td></tr></tfoot></table>`;
  $('#movesH').hidden = $('#tMoves').hidden = !D.allocations.length;
  $('#tMoves').innerHTML = D.allocations.length ? movesHtml(D.allocations) : `<p class="empty">${esc(t('noMoves'))}</p>`;
  const sel = $('#lProject');
  sel.innerHTML = `<option value="all">${esc(t('allProjectsOpt'))}</option>` + M.list.map(p => `<option value="${esc(p.id)}">${esc(L(p.title))}</option>`).join('');
  sel.value = LT.project;
  ledger();
  $('#docsCol').hidden = !D.documents.some(d => d.url);
  $('#tDocs').innerHTML = D.documents.map(d => `<li><span>${esc(L(d.title))}</span>${d.url ? `<a href="${esc(safe(d.url))}" target="_blank" rel="noopener">${esc(t('view'))}</a>` : `<span class="tba">${esc(t('toPublish'))}</span>`}</li>`).join('');
  $('#tGov').innerHTML = D.governance.map(g => `<li>${esc(L(g))}</li>`).join('');
}
function movesHtml(list) {
  return `<div class="moves">${list.map(a => `<div class="move"><span class="small">${esc(fmtD(a.date))}</span><span>${esc(projTitle(a.from))} → <b>${esc(projTitle(a.to))}</b></span><b>${inr(a.amount)}</b><small>${esc(L(a.note))}</small></div>`).join('')}</div>`;
}
function ledgerRows() {
  const q = LT.q.toLowerCase();
  const src = LT.tab === 'd' ? D.donations : D.expenses;
  return src.filter(r => LT.project === 'all' || (r.project || 'general') === LT.project || (LT.project === 'general' && !M.by[r.project]))
    .filter(r => !q || [fmtD(r.date), r.date, r.name || (LT.tab === 'd' ? t('anon') : ''), r.place, r.country, projTitle(r.project), r.mode, L(r.item), r.vendor, r.amount, inr(r.amount), num(r.amount)]
      .join(' ').toLowerCase().includes(q))
    .sort((a, b) => String(b.date).localeCompare(String(a.date)));
}
function ledger() {
  const rows = ledgerRows(), shown = rows.slice(0, LT.limit);
  $('#tabD').setAttribute('aria-pressed', LT.tab === 'd');
  $('#tabE').setAttribute('aria-pressed', LT.tab === 'e');
  const total = rows.reduce((s, r) => s + (+r.amount || 0), 0);
  const bills = D.expenses.some(e => safe(e.bill));
  $('#lTable').innerHTML = LT.tab === 'd'
    ? `<table class="stack"><thead><tr><th>${esc(t('date'))}</th><th>${esc(t('donor'))}</th><th>${esc(t('from'))}</th><th>${esc(t('project'))}</th><th>${esc(t('mode'))}</th><th class="n">${esc(t('amount'))}</th></tr></thead><tbody>${shown.map(r => `<tr><td>${esc(fmtD(r.date))}</td><td>${r.name ? esc(r.name) : `<span class="tba">${esc(t('anon'))}</span>`}</td><td>${esc([r.place, r.country].filter(Boolean).join(', '))}</td><td>${esc(projTitle(r.project))}</td><td>${esc(r.mode || '—')}</td><td class="n">${inr(r.amount)}${r.currency && r.original ? `<br><small>${esc(r.currency)} ${num(r.original)}</small>` : ''}</td></tr>`).join('')}</tbody></table>`
    : `<table class="stack"><thead><tr><th>${esc(t('date'))}</th><th>${esc(t('item'))}</th><th>${esc(t('project'))}</th><th>${esc(t('category'))}</th><th class="n">${esc(t('amount'))}</th>${bills ? `<th>${esc(t('billCol'))}</th>` : ''}</tr></thead><tbody>${shown.map(r => `<tr><td>${esc(fmtD(r.date))}</td><td>${esc(L(r.item))}${r.type === 'admin' ? ` <span class="chip">${esc(t('adminTag'))}</span>` : ''}</td><td>${esc(projTitle(r.project))}</td><td>${esc(r.vendor || (r.cat ? t('cat_' + r.cat) : ''))}</td><td class="n">${inr(r.amount)}</td>${bills ? `<td>${safe(r.bill) ? `<a href="${esc(safe(r.bill))}" target="_blank" rel="noopener">${esc(t('view'))}</a>` : `<span class="tba">${esc(t('billSoon'))}</span>`}</td>` : ""}</tr>`).join('')}</tbody></table>`;
  if (!rows.length) $('#lTable').innerHTML = `<p class="empty" style="margin:16px">${esc(t('noRows'))}</p>`;
  $('#lMore').hidden = rows.length <= LT.limit;
  $('#lNote').textContent = t('ledgerNote', { n: num(rows.length), total: inr(total) }) + (LT.tab === 'd' ? ' ' + t('anonNote') : '') + (D.settings.demo ? ' ' + t('sampleFigures') + '.' : '');
}
function csv() {
  const rows = ledgerRows();
  const head = LT.tab === 'd' ? ['date', 'name', 'place', 'country', 'project', 'mode', 'amount'] : ['date', 'item', 'project', 'type', 'vendor', 'mode', 'amount', 'bill'];
  const cell = v => /[",\n]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v ?? '');
  const body = rows.map(r => head.map(h => cell(h === 'item' ? L(r.item) : h === 'project' ? projTitle(r.project) : r[h])).join(',')).join('\n');
  const blob = new Blob(['\ufeff' + head.join(',') + '\n' + body], { type: 'text/csv;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = `shampura-${LT.tab === 'd' ? 'donations' : 'expenses'}.csv`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

/* column chart: money in (mustard) and out (green) per month */
function drawChart() {
  const svg = $('#tSvg'), W = svg.clientWidth;
  if (!W || !M) return;
  const H = 300, m = { l: 58, r: 6, t: 12, b: 30 };
  const S = M.series, n = S.length || 1;
  const raw = Math.max(1, ...S.map(s => Math.max(s.in, s.out)));
  const step = [1e3, 2e3, 5e3, 1e4, 2e4, 25e3, 5e4, 1e5, 2e5, 25e4, 5e5, 1e6].find(s => raw / s <= 5) || 2e6;
  const max = Math.ceil(raw / step) * step;
  const y = v => m.t + (H - m.t - m.b) * (1 - v / max);
  const band = (W - m.l - m.r) / n;
  const bw = Math.max(3, Math.min(24, (band - 10) / 2));
  const bar = (x, v, cls) => {
    if (v <= 0) return '';
    const top = y(v), h = y(0) - top, r = Math.min(4, h, bw / 2);
    return `<path fill="var(${cls})" d="M${x} ${y(0)}V${top + r}Q${x} ${top} ${x + r} ${top}H${x + bw - r}Q${x + bw} ${top} ${x + bw} ${top + r}V${y(0)}Z"/>`;
  };
  let g = '';
  for (let v = 0; v <= max; v += step) g += `<line x1="${m.l}" x2="${W - m.r}" y1="${y(v)}" y2="${y(v)}" stroke="var(${v ? '--grid' : '--axis'})" stroke-width="1"/><text x="${m.l - 8}" y="${y(v) + 4}" text-anchor="end">${axisLabel(v)}</text>`;
  const every = band < 34 ? 3 : band < 52 ? 2 : 1;
  S.forEach((s, i) => {
    const cx = m.l + band * i + band / 2;
    g += bar(cx - bw - 1, s.in, '--c1') + bar(cx + 1, s.out, '--c2');
    if (i % every === 0) g += `<text x="${cx}" y="${H - 8}" text-anchor="middle">${esc(monthLabel(s.y, s.m, s.m === 0 || i === 0))}</text>`;
    g += `<rect class="hit" role="img" data-i="${i}" x="${m.l + band * i}" y="${m.t}" width="${band}" height="${H - m.t - m.b}" fill="transparent" tabindex="0" aria-label="${esc(`${monthLabel(s.y, s.m, true)}: ${t('serIn')} ${inr(s.in)}, ${t('serOut')} ${inr(s.out)}`)}"/>`;
  });
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.innerHTML = g;
}
function tip(e) {
  const r = e.target.closest('.hit'), tp = $('#tTip');
  if (!r) { tp.hidden = true; return; }
  const s = M.series[+r.dataset.i];
  tp.innerHTML = `<div class="small">${esc(monthLabel(s.y, s.m, true))}</div>
    <div><span class="k" style="background:var(--c1)"></span><b>${inr(s.in)}</b> ${esc(t('serIn'))}</div>
    <div><span class="k" style="background:var(--c2)"></span><b>${inr(s.out)}</b> ${esc(t('serOut'))}</div>`;
  tp.hidden = false;
  const box = $('#tChart').getBoundingClientRect(), rb = r.getBoundingClientRect();
  let left = rb.left - box.left + rb.width / 2 - tp.offsetWidth / 2;
  left = Math.max(0, Math.min(box.width - tp.offsetWidth, left));
  tp.style.left = left + 'px';
  tp.style.top = Math.max(0, rb.top - box.top - 10) + 'px';
}

/* ---------- gallery, about, policies, contact, footer ---------- */
let wall = 'all';
function gallery() {
  const G4 = [['all', 'gAll'], ['class', 'gClass'], ['cert', 'gCert'], ['place', 'gPlace'], ['video', 'gVideo']];
  $('#gChips').innerHTML = G4.map(([k, w]) => `<button type="button" data-wall="${k}" aria-pressed="${k === wall}">${esc(t(w))}</button>`).join('');
  $('#picWall').innerHTML = D.gallery.map((g, i) => wall !== 'all' && g.group !== wall ? '' : `<button type="button" class="tilep" data-pic="${i}"><span class="im"><img src="${esc(safe(g.thumb || g.poster || g.src))}" alt="" loading="lazy">${g.type === 'video' ? `<span class="go">${PLAY}${esc(t('secs', { n: g.seconds }))}</span>` : ''}</span><span class="c">${esc(L(g.caption))}</span></button>`).join('') || `<p class="empty">${esc(t('noPhotos'))}</p>`;
  $('#allNews').innerHTML = news(D.updates.slice().sort((a, b) => b.date.localeCompare(a.date)));
}

/* ---------- viewer: one full-screen window for every photo and video ---------- */
const V = { list: [], i: 0, back: null };
function openViewer(list, i) {
  V.list = list; V.i = i; V.back = document.activeElement;
  $('#vPrev').innerHTML = ARROW(-1); $('#vNext').innerHTML = ARROW(1); $('#vPrev').setAttribute('aria-label', t('prev')); $('#vNext').setAttribute('aria-label', t('next')); $('#vClose').textContent = t('close');
  $('#vPrev').hidden = $('#vNext').hidden = list.length < 2;
  $('#viewer').showModal(); showItem(); $('#vClose').focus();
}
function showItem() {
  const g = V.list[V.i], cap = L(g.caption), sub = $('#vSub');
  sub.textContent = ''; sub.hidden = !g.track;
  if (g.type === 'video') {
    $('#vMedia').innerHTML = `<video src="${esc(safe(g.src))}" poster="${esc(safe(g.poster))}" controls autoplay playsinline${g.silent ? ' muted' : ''}>${g.track ? `<track kind="subtitles" srclang="en" label="English" src="${esc(safe(g.track))}" default>` : ''}</video>`;
    const v = $('#vMedia video'), tr = v.textTracks[0];
    // Subtitles get their own line under the picture, clear of the player's buttons. Full screen shows only the video, so there the player draws them.
    if (tr) {
      const line = () => { sub.textContent = [...(tr.activeCues || [])].map(c => c.text.replace(/\n/g, ' ')).join(' '); };
      const mode = full => { tr.mode = full ? 'showing' : 'hidden'; };
      mode(false); tr.addEventListener('cuechange', line);
      v.addEventListener('loadedmetadata', () => mode(false), { once: true });
      v.addEventListener('fullscreenchange', () => mode(document.fullscreenElement === v));
      v.addEventListener('webkitbeginfullscreen', () => mode(true)); v.addEventListener('webkitendfullscreen', () => mode(false));
    } v.play().catch(() => { /* the visitor presses play */ });
  } else $('#vMedia').innerHTML = `<img src="${esc(safe(g.src))}" alt="${esc(cap)}">`;
  $('#vCap').innerHTML = `${esc(cap)}${g.silent || g.track ? ` <small>· ${esc(t(g.silent ? 'silentNote' : 'subsNote'))}</small>` : ''}`;
}
const stepViewer = d => { V.i = (V.i + d + V.list.length) % V.list.length; showItem(); };
$('#vPrev').addEventListener('click', () => stepViewer(-1));
$('#vNext').addEventListener('click', () => stepViewer(1));
const closeViewer = () => { $('#vMedia').innerHTML = ''; $('#viewer').close(); V.back?.focus?.({ preventScroll: true }); };
$('#vClose').addEventListener('click', closeViewer);
$('#viewer').addEventListener('click', e => { if (e.target.id === 'vMedia') closeViewer(); });
$('#viewer').addEventListener('keydown', e => { if (e.target.tagName === 'VIDEO' || V.list.length < 2) return; if (e.key === 'ArrowLeft') stepViewer(-1); if (e.key === 'ArrowRight') stepViewer(1); });
$('#viewer').addEventListener('close', () => { if (!$('#viewer').open) $('#vMedia').innerHTML = ''; });   // Escape key
const storyItems = () => D.stories.map(st => ({ type: 'video', src: st.video, poster: st.photo, track: st.track, caption: st.name }));

/* ---------- walk around the centre (3D, with photographs when 3D is not available) ---------- */
const stopPic = (n, size) => n.startsWith('m:') ? `assets/media/photos/${n.slice(2)}${size === 'l' ? '' : '-480'}.jpg` : `assets/photos/centre/${n}${size === 'l' ? '' : '-640'}.webp`;
const TR = { i: -1, api: null, state: 'off', pins: {} };
const canGL = (() => { try { const c = document.createElement('canvas'); return !!c.getContext('webgl2'); } catch (e) { return false; } })();
const night = () => (document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light')) === 'dark';
function tourText() {
  $('#tourText').textContent = t(canGL && TR.state !== 'flat' ? 'tourText' : 'tourTextFlat');
  $('#stops').innerHTML = [{ id: 'all', title: { en: STR.en.tourAll, pa: STR.pa.tourAll } }, ...D.tour].map((s, k) => `<button type="button" data-stop="${k - 1}" aria-pressed="${k - 1 === TR.i}">${esc(L(s.title))}</button>`).join('');
  $('#pins').innerHTML = D.tour.map((s, k) => `<button type="button" class="pin" tabindex="-1" data-stop="${k}" data-pin="${esc(s.id)}"><span>${esc(L(s.title))}</span></button>`).join('');
  TR.pins = Object.fromEntries($$('#pins .pin').map(p => [p.dataset.pin, p]));
  $$('#zoom button').forEach((b, k) => b.setAttribute('aria-label', t(k ? 'zoomOut' : 'zoomIn')));
  stopCard(); TR.api?.redraw?.();
}
function stopCard() {
  const s = D.tour[TR.i], n = D.tour.length;
  $('#stop').className = 'stop' + (s ? '' : ' intro');
  $('#stop').innerHTML = s ? `<button type="button" class="stop-pic" data-photos="${TR.i}"><img src="${esc(stopPic(s.photos[0]))}" alt="${esc(L(s.title))}"><b>${esc(t('tourPhotos'))}${s.photos.length > 1 ? ' · ' + s.photos.length : ''}</b></button>
    <div class="stop-txt"><h3>${esc(L(s.title))}</h3><p>${esc(L(s.text))}</p><div class="stop-nav"><button type="button" class="btn ghost arrow" data-dir="-1" aria-label="${esc(t('tourPrev'))}">${ARROW(-1)}</button><small>${esc(t('stopOf', { n: TR.i + 1, all: n }))}</small><button type="button" class="btn give" data-dir="1" aria-label="${esc(t('tourNext'))}"><span>${esc(L((D.tour[TR.i + 1] || { title: { en: STR.en.tourAll, pa: STR.pa.tourAll } }).title))}</span>${ARROW(1)}</button></div></div>`
    : `<div class="stop-txt"><h3>${esc(t('tourIntroT'))}</h3><p>${esc(t('tourIntro'))}</p><div class="stop-nav"><button type="button" class="btn give" data-dir="1">${esc(t('tourStart'))}</button></div></div>`;
}
function goStop(i, focus) {
  const n = D.tour.length; TR.i = i >= n || i < -1 ? -1 : i;
  $$('#stops button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.stop === TR.i));
  const on = $('#stops [aria-pressed=true]'), wrap = $('.stops-wrap');
  if (on && wrap.scrollWidth > wrap.clientWidth) wrap.scrollTo({ left: on.offsetLeft - wrap.clientWidth / 2 + on.offsetWidth / 2, behavior: 'smooth' });
  stopCard();
  if (focus) $(`#stop [data-dir="${focus}"]`)?.focus({ preventScroll: true });
  if (TR.api) TR.api.go(D.tour[TR.i]?.id || 'all');
  else if (TR.state === 'flat') $('#stagePic').src = TR.i < 0 ? 'assets/centre-3d-poster.webp' : stopPic(D.tour[TR.i].photos[0], 'l');
}
function flatTour() { TR.state = 'flat'; $('#stageLoad').hidden = $('#stageOpen').hidden = true; tourText(); goStop(TR.i); }
async function load3d() {
  if (TR.state !== 'off') return;
  TR.state = 'loading'; $('#stageOpen').hidden = true; $('#stageLoad').textContent = t('tourLoading'); $('#stageLoad').hidden = false;
  try {
    const { createCentre } = await import(new URL('assets/centre-3d.js', document.baseURI).href);
    const api = await createCentre($('#stage'), {
      night: night(),
      shift: (w, h) => w > 860 ? [-Math.min(190, w * .13), 0] : [0, 0],
      pin(id, x, y, vis, now) { const p = TR.pins[id]; if (!p) return; p.classList.toggle('show', vis); p.classList.toggle('now', now); if (vis) p.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; }
    });
    TR.api = api; TR.state = 'on'; $('#stage').classList.add('on'); $('#zoom').hidden = false; $('#stageLoad').hidden = true;
    const hidePic = () => { $('#stagePic').hidden = true; };   // only once the 3D has fully faded in
    api.canvas.addEventListener('transitionend', hidePic, { once: true }); setTimeout(hidePic, 6000);
    if (TR.i >= 0) api.go(D.tour[TR.i].id);
    matchMedia('(prefers-color-scheme:dark)').addEventListener('change', () => api.setMode(night()));
    new MutationObserver(() => api.setMode(night())).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  } catch (e) { console.warn('3D view not available, showing photographs:', e); flatTour(); }
}
function tourInit() {
  if (!canGL) return flatTour();
  if (navigator.connection?.saveData) { $('#stageOpen').hidden = false; return; }
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { io.disconnect(); load3d(); } }, { rootMargin: '500px' });
  io.observe($('#stage'));
}

/* ---------- visit: opening hours, way in, drawn map ---------- */
const DAYS = { en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], pa: ['ਐਤਵਾਰ', 'ਸੋਮਵਾਰ', 'ਮੰਗਲਵਾਰ', 'ਬੁੱਧਵਾਰ', 'ਵੀਰਵਾਰ', 'ਸ਼ੁੱਕਰਵਾਰ', 'ਸ਼ਨੀਵਾਰ'] };
function openState(now = new Date()) {
  const h = D.place.hours, ist = new Date(now.getTime() + 330 * 6e4), day = ist.getUTCDay(), min = ist.getUTCHours() * 60 + ist.getUTCMinutes(), m = s => { const [a, b] = s.split(':'); return a * 60 + +b; };
  if (h.days.includes(day)) { if (min >= m(h.from) && min < m(h.to)) return { open: true, text: t('openNow') }; if (min < m(h.from)) return { open: false, text: t('openLater') }; }
  let d = day; do d = (d + 1) % 7; while (!h.days.includes(d));
  return { open: false, text: t('openTomorrow', { day: DAYS[lang][d] }) };
}
const mapSvg = () => `<svg class="map" viewBox="350 -70 860 970" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${esc(t('mapAlt'))}">
  <g fill="var(--m-field2)"><path d="M-200-200H380L486 250 330 420-200 300Z"/><path d="M700 170 1010-200H1600V40L1344 147 1120 330 900 180Z"/><path d="M-200 520 450 440 640 660 420 1100H-200Z"/><path d="M1000 560 1300 300 1700 200V700L1180 640Z"/></g>
  <g stroke="var(--m-line)" stroke-width="2.5" fill="none" opacity=".8">${[...Array(15)].map((_, i) => `<path d="M${-150 + i * 34} -100 L${20 + i * 34} 300"/><path d="M${880 + i * 38} ${-160 + i * 4} L${800 + i * 38} 170"/>`).join('')}</g>
  <path d="M780 760Q820 664 930 660T1096 750 1120 900 1000 1090 760 1060 740 880Z" fill="var(--m-village)"/>
  <g fill="var(--tile)" opacity=".5">${[[830, 770], [880, 740], [935, 735], [985, 760], [1035, 790], [850, 830], [905, 805], [960, 815], [1015, 850], [815, 880], [870, 880], [1060, 850]].map(([x, y], i) => `<rect x="${x}" y="${y}" width="${20 + i % 3 * 5}" height="${17 + i % 2 * 6}" rx="2" transform="rotate(${-38 + i * 3} ${x} ${y})"/>`).join('')}</g>
  <path d="M330 1090 538 890 896 506Q1100 320 1344 147L1600-60" fill="none" stroke="var(--m-road)" stroke-width="27"/><path d="M330 1090 538 890 896 506Q1100 320 1344 147L1600-60" fill="none" stroke="var(--sar)" stroke-width="13"/>
  <path d="M250-120 333 19 410 154 486 250 582 384 736 608 790 628" fill="none" stroke="var(--m-road)" stroke-width="13" stroke-linejoin="round"/>
  <path d="M448 198Q540 190 640 160L690 128" fill="none" stroke="var(--m-road)" stroke-width="10"/>
  <path d="M785 624 736 608 582 384 486 250 448 198Q540 190 640 160L686 131" fill="none" stroke="var(--phul)" stroke-width="6" stroke-dasharray="3 13" stroke-linecap="round" stroke-linejoin="round"/>
  <g fill="#4f7f45">${[...Array(9)].map((_, i) => `<circle cx="${478 + i * 21}" cy="${212 - i * 5 + (i > 5 ? -(i - 5) * 4 : 0)}" r="8"/>`).join('')}</g>
  <text transform="translate(992 392) rotate(-41)" text-anchor="middle">NH 354 · ${esc(t('mDbn'))} →</text>
  <text transform="translate(612 780) rotate(-47)" text-anchor="middle" class="soft">← ${esc(t('mAsr'))}</text>
  <text x="942" y="716" text-anchor="middle">${esc(t('mVillage'))}</text>
  <g transform="translate(701 118)"><path d="M0 0C-9-26-44-44-44-80A44 44 0 0 1 44-80C44-44 9-26 0 0Z" fill="var(--phul)"/><path d="M-20-62V-84C-20-88-17-91-13-91C-12-97-6-101 0-103C6-101 12-97 13-91C17-91 20-88 20-84V-62Z" fill="#fff"/></g>
  <text x="640" y="70" text-anchor="end" style="font:800 36px var(--f-head)">${esc(t('mCentre'))}</text>
</svg><div class="sat"><button type="button" class="btn ghost" data-sat>${esc(t('satellite'))}</button><small>${esc(t('satelliteNote'))}</small></div>`;
function visit() {
  const p = D.place, o = openState(), addr = L(D.org.contact.address), dir = `https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}`;
  const info = `<p class="open-now${o.open ? ' yes' : ''}"><i></i>${esc(o.text)}</p><p>${esc(t('hours'))}</p>
    <p class="addr">${esc(addr)}</p>
    <div class="row"><a class="btn give" href="${esc(dir)}" target="_blank" rel="noopener">${esc(t('directions'))}</a><button type="button" class="btn ghost" data-copy="${esc(addr + '\n' + D.org.mapUrl)}">${esc(t('copyAddress'))}</button><a class="btn ghost" href="https://wa.me/?text=${encodeURIComponent(t('shareWaText', { url: D.org.mapUrl }))}" target="_blank" rel="noopener">${esc(t('shareWa'))}</a></div>
    <h3>${esc(t('fromTitle'))}</h3><dl class="from">${p.from.map(f => `<div><dt>${esc(L(f.name))}</dt><dd>${esc(L(f.time))}</dd></div>`).join('')}</dl>
    <h3>${esc(t('routeTitle'))}</h3><ol class="way-in">${L_(p.route).map(x => `<li>${esc(x)}</li>`).join('')}</ol>`;
  $('#visitInfo').innerHTML = $('#cInfo').innerHTML = info;
  for (const m of [$('#visitMap'), $('#cMap')]) if (!m.querySelector('iframe')) m.innerHTML = mapSvg();
}
const L_ = v => v[lang] || v.en;
function about() {
  $('#aStory').innerHTML = (D.about.story[lang] || D.about.story.en).map(p => `<p class="lede">${esc(p)}</p>`).join('');
  const mem = D.about.memorial;
  $('#memorialBand').hidden = !mem;
  if (mem) $('#aMemorial').innerHTML = `<div class="memorial">${mem.image ? `<img src="${esc(safe(mem.image))}" alt="${esc(L(mem.source))}" loading="lazy">` : ''}<div><h2>${esc(L(mem.title))}</h2>${(mem.text[lang] || mem.text.en).map(p => `<p>${esc(p)}</p>`).join('')}<p class="small">${esc(t('source'))}: ${esc(L(mem.source))}</p></div></div>`;
  $('#aFacts').innerHTML = D.about.facts.length ? D.about.facts.map(f => `<div class="stat"><b>${esc(L(f.value))}</b><span>${esc(L(f.label))}</span></div>`).join('') : `<p>${esc(t('noFacts'))}</p>`;
  $('#aFactsSrc').textContent = D.about.factsSource ? t('source') + ': ' + L(D.about.factsSource) : '';
  $('#teamBand').hidden = !D.team.some(m => m.name);
  $('#aTeam').innerHTML = D.team.map(m => `<div class="member"><span class="av">${m.photo ? `<img src="${esc(safe(m.photo))}" alt="">` : esc((m.name || L(m.role)).trim().charAt(0))}</span><span><b>${m.name ? esc(m.name) : `<span class="tba">${esc(t('nameTba'))}</span>`}</b><small>${esc(L(m.role))}${m.place ? ' · ' + esc(m.place) : ''}</small></span></div>`).join('');
  $('#aGov').innerHTML = D.governance.map(g => `<li>${esc(L(g))}</li>`).join('');
  const lg = D.org.legal;
  $('#aReg').innerHTML = [['regEntity', lg.entity], ['regType', lg.type], ['regNo', lg.regNo], ['regPan', lg.pan], ['reg12A', lg.reg12A], ['reg80G', lg.reg80G], ['regDarpan', lg.darpan], ['regCsr', lg.csr1], ['regFcra', D.org.fcra.registered ? D.org.fcra.number : t('fcraNo')]]
    .concat(D.org.society ? [['regSociety', `${L(D.org.society.name)} · ${D.org.society.regNo}`]] : [])
    .filter(r => r[1]).map(([k, v]) => `<tr><th>${esc(t(k))}</th><td>${v ? esc(v) : `<span class="tba">${esc(t('tba'))}</span>`}</td></tr>`).join('');
  $('#aFcra').textContent = t(D.org.fcra.registered ? 'fcraYesNote' : 'fcraNoFoot2');
}
function policies() {
  const c = D.org.contact;
  const vars = { org: D.org.legal.entity || L(D.org.name) + ' (' + village() + ')', email: c.email || t('contactBelow'), grievance: c.grievance || c.email || t('contactBelow'), date: fmtD(D.settings.lastUpdated) };
  const sec = (id, h, body) => `<h2 id="${id}">${esc(t(h))}</h2>${t(body, vars).split('\n\n').map(p => p.startsWith('- ') ? `<ul>${p.split('\n').map(li => `<li>${esc(li.replace(/^- /, ''))}</li>`).join('')}</ul>` : `<p>${esc(p)}</p>`).join('')}`;
  $('#polBody').innerHTML = (lang === 'pa' ? `<p class="note">${esc(t('policyLang'))}</p>` : '') +
    (D.settings.demo ? `<p class="small">${esc(t('polDraft', vars))}</p>` : '') +
    sec('terms', 'polTermsH', 'polTerms') + sec('privacy', 'polPrivacyH', 'polPrivacy') + sec('refunds', 'polRefundH', 'polRefund');
}
function contact() {
  const c = D.org.contact, s = D.org.social;
  const rows = [
    c.whatsapp && `<p><a class="btn give" href="https://wa.me/${esc(c.whatsapp.replace(/\D/g, ''))}" target="_blank" rel="noopener">${esc(t('waUs'))}</a></p><p class="small">WhatsApp: +${esc(c.whatsapp.replace(/\D/g, ''))}</p>`,
    c.phone && `<p><b>${esc(t('phone'))}:</b> ${esc(c.phone)}</p>`,
    c.email && `<p><b>${esc(t('email'))}:</b> <a href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>`
  ].filter(Boolean);
  const soc = [['Facebook', s.facebook], ['Instagram', s.instagram], ['YouTube', s.youtube], [t('waChannel'), s.whatsappChannel]].filter(x => x[1]);
  $('#cDetails').innerHTML = `<h2>${esc(t('reachUs'))}</h2>${rows.length ? rows.join('') : `<p class="empty">${esc(t('contactTba'))}</p>`}
    ${soc.length ? `<p class="row">${soc.map(([n, u]) => `<a class="btn ghost" href="${esc(safe(u))}" target="_blank" rel="noopener">${esc(n)}</a>`).join('')}</p>` : ''}`;
  $('#cConcern').innerHTML = `<h2>${esc(t('concernTitle'))}</h2><p>${esc(t('concernText'))}</p><p><b>${esc(t('grievanceContact'))}:</b> ${c.grievance ? esc(c.grievance) : `<span class="tba">${esc(t('tba'))}</span>`}</p><p class="note">${esc(t('scamNote'))}</p>`;
}
const SOC = () => { const s = D.org.social; return [['Instagram', s.instagram], ['Facebook', s.facebook], ['YouTube', s.youtube], [t('waChannel'), s.whatsappChannel]].filter(x => safe(x[1])); };
function footer() {
  const so = SOC();
  $('#followBand').hidden = !so.length;
  $('#follow').innerHTML = so.map(([n, u]) => `<a class="btn ghost" href="${esc(safe(u))}" target="_blank" rel="me noopener">${esc(n)}</a>`).join('');
  $('#fName').textContent = `${L(D.org.name)} · ${village()}`;
  const lg = D.org.legal;
  $('#fLegal').textContent = !lg.entity && D.org.society ? `${L(D.org.society.name)} · ${D.org.society.regNo}` : lg.entity ? [lg.entity, lg.regNo && t('regNo') + ' ' + lg.regNo, lg.reg80G && '80G ' + lg.reg80G].filter(Boolean).join(' · ') : t('footLegalTba');
  $('#fFcra').textContent = t(D.org.fcra.registered ? 'fcraYesFoot' : 'fcraNoFoot2', { n: D.org.fcra.number });
  $('#fUpdated').textContent = t('updatedOn', { date: fmtD(D.settings.lastUpdated) });
}

/* ---------- routing ---------- */
const TITLES = { home: 'tHome', projects: 'navProjects', project: 'navProjects', donate: 'donate', transparency: 'navLedger', gallery: 'navPhotos', about: 'navAbout', policies: 'navPolicies', contact: 'navContact' };
function route(keepScroll) {
  let h = 'home';
  try { h = decodeURIComponent(location.hash.slice(1)) || 'home'; } catch (e) { h = 'home'; }
  let view = h, arg = '';
  if (h.startsWith('project-')) { view = 'project'; arg = h.slice(8); }
  else if (h.startsWith('donate-')) { view = 'donate'; arg = h.slice(7); }
  else if (['terms', 'privacy', 'refunds'].includes(h)) { view = 'policies'; arg = h; }
  const spot = ['tour', 'visit'].includes(h) ? h : '';
  if (!TITLES[view]) view = 'home';
  for (const v of $$('.view')) v.hidden = v.id !== 'v-' + view;
  if (view === 'project') projectDetail(arg);
  if (view === 'donate') { if (arg && M.by[arg] && !M.by[arg].p.hidden) G.project = arg; pickAmount(); donate(); }
  const navHref = '#' + (spot || (view === 'project' ? 'projects' : view));
  $$('#nav a').forEach(a => { if (a.getAttribute('href') === navHref) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  $('#nav').classList.remove('open'); $('#menu').setAttribute('aria-expanded', 'false');
  const name = view === 'project' && M.by[arg] ? L(M.by[arg].p.title) : t(TITLES[view]);
  document.title = `${name} · ${L(D.org.name)} ${village()}`;
  if (!keepScroll) { if (view === 'policies' && arg) document.getElementById(arg)?.scrollIntoView(); else if (spot) { document.getElementById(spot).scrollIntoView(); if (spot === 'tour') load3d(); } else window.scrollTo(0, 0); }
  if (view === 'transparency') requestAnimationFrame(drawChart);
}
function renderAll() {
  compute(); applyStatic(); home(); projects(); transparency(); gallery(); about(); policies(); contact(); footer();
}

/* ---------- events ---------- */
document.addEventListener('click', e => {
  const c = e.target.closest('[data-copy]'); if (c) { copy(c.dataset.copy); return; }
  const gv = e.target.closest('[data-give]'); if (gv) { G.amount = +gv.dataset.give; }
  const w = e.target.closest('[data-who]'); if (w) { G.who = w.dataset.who; G.decl = false; sess.set('who', G.who); }
  const a = e.target.closest('#gAmounts [data-a]'); if (a) { G.amount = +a.dataset.a; donateAmounts(); donatePay(); $(`#gAmounts [data-a="${G.amount}"]`)?.focus(); return; }
  const mth = e.target.closest('.methods [data-m]'); if (mth) { G.method = mth.dataset.m; donatePay(); $(`.methods [data-m="${G.method}"]`)?.focus(); return; }
  if (e.target.closest('[data-talk]')) { const k = D.talk; openViewer([{ type: 'video', src: k.video, poster: 'assets/media/posters/hall-meeting.jpg', track: k.track, silent: k.silent, caption: k.title }], 0); return; }
  const st = e.target.closest('[data-story]'); if (st) { openViewer(storyItems(), +st.dataset.story); return; }
  const wl = e.target.closest('[data-wall]'); if (wl) { wall = wl.dataset.wall; gallery(); $(`#gChips [data-wall="${wall}"]`)?.focus(); return; }
  const pc = e.target.closest('[data-pic]'); if (pc) { const shown = $$('#picWall [data-pic]').map(b => D.gallery[+b.dataset.pic]); openViewer(shown, shown.indexOf(D.gallery[+pc.dataset.pic])); return; }
  const ph = e.target.closest('[data-photos]'); if (ph) { const s = D.tour[+ph.dataset.photos]; openViewer(s.photos.map(n => ({ type: 'photo', src: stopPic(n, 'l'), caption: s.title })), 0); return; }
  const dr = e.target.closest('#stop [data-dir]'); if (dr) { load3d(); goStop(TR.i + +dr.dataset.dir, dr.dataset.dir); return; }
  const sp = e.target.closest('[data-stop]'); if (sp) { load3d(); goStop(+sp.dataset.stop); return; }
  const zm = e.target.closest('[data-zoom]'); if (zm) { TR.api?.zoom(+zm.dataset.zoom); return; }
  if (e.target.closest('#stageOpen')) { load3d(); return; }
  const sat = e.target.closest('[data-sat]'); if (sat) { sat.closest('.visit-map').innerHTML = `<iframe title="${esc(t('satellite'))}" src="https://www.google.com/maps?q=${D.place.lat},${D.place.lng}&t=k&z=17&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`; return; }
  const f = e.target.closest('#projFilter [data-f]'); if (f) { projFilter = f.dataset.f; projects(); $(`#projFilter [data-f="${projFilter}"]`)?.focus(); return; }
});
for (const b of ['#lang', '#lang2']) $(b).addEventListener('click', () => {
  lang = lang === 'pa' ? 'en' : 'pa'; store.set('lang', lang); renderAll(); route(true);
});
$('#menu').addEventListener('click', () => {
  const open = $('#nav').classList.toggle('open');
  $('#menu').setAttribute('aria-expanded', open);
});
addEventListener('keydown', e => {
  if (e.key === 'Escape' && $('#nav').classList.contains('open')) { $('#nav').classList.remove('open'); $('#menu').setAttribute('aria-expanded', 'false'); $('#menu').focus(); }
});
$('#give').addEventListener('submit', e => e.preventDefault());
$('#give').addEventListener('change', e => {
  const el = e.target;
  if (el.name === 'proj') { G.project = el.value; pickAmount(); donateAmounts(); donatePay(); }
  if (el.name === 'who') { G.who = el.value; G.decl = false; $('#gDecl').checked = false; sess.set('who', G.who); donatePay(); }
  if (el.id === 'gDecl') { G.decl = el.checked; donatePay(); }
  if (el.id === 'gMonthly') { G.monthly = el.checked; summary(); donatePay(); }
  if (el.id === 'gCur') { setCur(el.value); donateAmounts(); donatePay(); }
});
$('#gAmount').addEventListener('input', e => {
  const raw = Math.max(0, +e.target.value || 0);
  const v = G.cur === 'INR' ? Math.round(raw) : Math.round(raw * FX[G.cur]);
  G.amount = Math.min(1e7, v); G.raw = { c: G.cur, v: raw, a: G.amount };
  $$('#gAmounts button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.a === v));
  $('#gImpact').textContent = impactText();
  summary(); clearTimeout(donatePay.h); donatePay.h = setTimeout(donatePay, 300);
});
function setCur(c) { G.cur = c; store.set('cur', c); renderAll(); }
$('#menuCur').addEventListener('change', e => setCur(e.target.value));
$('#appeal').addEventListener('input', appealMsg);
$('#appeal').addEventListener('change', appealMsg);
$('#appeal').addEventListener('submit', e => e.preventDefault());
$('#apScript').addEventListener('click', () => copy(t('gurdwaraScript', { url: siteBase() })));
$('#apCopy').addEventListener('click', () => copy(appealMsg()));
$('#tabD').addEventListener('click', () => { LT.tab = 'd'; LT.limit = 25; ledger(); });
$('#tabE').addEventListener('click', () => { LT.tab = 'e'; LT.limit = 25; ledger(); });
$('#lProject').addEventListener('change', e => { LT.project = e.target.value; LT.limit = 25; ledger(); });
$('#lSearch').addEventListener('input', e => { LT.q = e.target.value; LT.limit = 25; ledger(); });
$('#lMore').addEventListener('click', () => { LT.limit += 50; ledger(); });
$('#lCsv').addEventListener('click', () => { try { csv(); } catch (x) { toast(t('copyFail')); } });
const chartBox = $('#tChart');
chartBox.addEventListener('pointermove', tip);
chartBox.addEventListener('pointerleave', () => { $('#tTip').hidden = true; });
chartBox.addEventListener('focusin', tip);
chartBox.addEventListener('focusout', () => { $('#tTip').hidden = true; });
const chartObserver = new ResizeObserver(() => drawChart());
chartObserver.observe($('#tSvg'));
addEventListener('hashchange', () => route());

/* ---------- optional live data from published Google Sheets (CSV) ---------- */
function parseCSV(text) {
  const rows = []; let row = [], cell = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) { if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; } else cell += ch; }
    else if (ch === '"') q = true;
    else if (ch === ',') { row.push(cell); cell = ''; }
    else if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
    else cell += ch;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  const head = (rows.shift() || []).map(h => h.trim().toLowerCase());
  return rows.filter(r => r.some(c => c.trim())).map(r => Object.fromEntries(head.map((h, i) => [h, (r[i] || '').trim()])));
}
const money = v => +String(v).replace(/[^\d.-]/g, '') || 0;
const MON = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12 };
// Accepts 2026-12-05, 05/12/2026, 5-12-2026 and 5-Dec-2026 (day first, as written in India). Anything else is rejected.
function isoDate(v) {
  v = String(v || '').trim();
  let m, y, mo, d;
  if ((m = v.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/))) [y, mo, d] = [+m[1], +m[2], +m[3]];
  else if ((m = v.match(/^(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{4})$/))) [d, mo, y] = [+m[1], +m[2], +m[3]];
  else if ((m = v.match(/^(\d{1,2})[ -]([A-Za-z]{3,4})[a-z]*[ -](\d{4})$/))) [d, mo, y] = [+m[1], MON[m[2].toLowerCase()] || 0, +m[3]];
  else return '';
  if (!(mo >= 1 && mo <= 12 && d >= 1 && d <= 31 && y > 2000 && y < 2100)) return '';
  return `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}
// A programme can be written as its id or its title; anything unrecognised is reported, then kept in the general fund.
function projId(v, unknown) {
  const k = String(v || '').trim().toLowerCase();
  if (!k || k === 'general') return 'general';
  const hit = D.projects.find(p => p.id.toLowerCase() === k || (p.title.en || '').toLowerCase() === k || (p.title.pa || '') === String(v).trim());
  if (hit) return hit.id;
  if (L(D.general.title).toLowerCase() === k || (D.general.title.en || '').toLowerCase() === k) return 'general';
  unknown.add(String(v));
  return 'general';
}
const NEED = { donations: ['date', 'amount', 'project'], expenses: ['date', 'amount', 'project'], allocations: ['date', 'from', 'to', 'amount'] };
const MAP = {
  donations: (r, u) => ({ currency: (r.currency || '').toUpperCase() === 'INR' ? '' : (r.currency || '').toUpperCase(), original: money(r.original), date: isoDate(r.date), name: r.name || '', place: r.place || '', country: r.country || '', amount: money(r.amount), project: projId(r.project, u), mode: r.mode || '' }),
  expenses: (r, u) => ({ date: isoDate(r.date), project: projId(r.project, u), type: (r.type || '').toLowerCase() === 'admin' ? 'admin' : 'project', cat: (r.cat || '').toLowerCase(), item: { en: r.item_en || r.item || '', pa: r.item_pa || '' }, vendor: r.vendor || '', amount: money(r.amount), mode: r.mode || '', bill: r.bill || '' }),
  allocations: (r, u) => ({ date: isoDate(r.date), from: projId(r.from, u), to: projId(r.to, u), amount: money(r.amount), note: { en: r.note_en || r.note || '', pa: r.note_pa || '' } })
};
async function loadSheets() {
  const jobs = Object.entries(D.settings.sheets || {}).filter(([k, u]) => u && MAP[k]);
  if (!jobs.length) return;
  const unknown = new Set(), next = {};
  try {
    for (const [k, u] of jobs) {
      const res = await fetch(u, { cache: 'no-store' });
      if (!res.ok) throw new Error(`${k}: HTTP ${res.status}`);
      const txt = await res.text();
      const head = (txt.split(/\r?\n/)[0] || '').toLowerCase();
      if (/<html|<!doctype/i.test(txt.slice(0, 300)) || !NEED[k].every(h => head.split(',').map(x => x.trim().replace(/^"|"$/g, '')).includes(h))) throw new Error(`${k}: not the expected CSV (first row must contain ${NEED[k].join(', ')})`);
      const all = parseCSV(txt), rows = all.map(r => MAP[k](r, unknown)).filter(x => x.date && x.amount > 0);
      if (rows.length < all.length) console.warn(`${k}: ${all.length - rows.length} row(s) skipped (date not understood, or no amount)`);
      if (!rows.length && k !== 'allocations') throw new Error(`${k}: no usable rows`);
      next[k] = rows;
    }
  } catch (e) {
    // All or nothing: never mix live rows with the saved ones.
    console.warn('Live sheet not used, showing the figures saved in data/site-data.js:', e.message);
    sheetProblem = true; transparency(); return;
  }
  if (unknown.size) console.warn('Programme names not recognised (counted under the general fund):', [...unknown].join(', '));
  Object.assign(D, next);
  renderAll(); route(true);
}

renderAll();
route();
tourInit();
setInterval(visit, 6e5);
loadSheets();

// Optional visitor counts without cookies: put your GoatCounter code in settings.goatcounter
if (D.settings.goatcounter && /^https/.test(location.protocol)) {
  const g = document.createElement('script');
  g.async = true; g.src = 'https://gc.zgo.at/count.js'; g.dataset.goatcounter = `https://${D.settings.goatcounter}.goatcounter.com/count`;
  document.head.append(g);
}
}
