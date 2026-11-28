/* Proof map: a static, lazy tree of the logical chains of the papers (data/top.json, built by tools/build.py).
   Links to the papers come from data/links.json; a missing link shows as "link coming soon". */
(() => {
const $ = s => document.querySelector(s);
const tree = $('#tree'), detail = $('#detail'), crumbs = $('#crumbs'), results = $('#results');
const cache = new Map();
const get = url => { if (!cache.has(url)) cache.set(url, fetch(url).then(r => { if (!r.ok) throw new Error(url); return r.json(); })); return cache.get(url); };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fmt = n => Number(n).toLocaleString('en-US');
let top, links = {}, selected = null;
const byId = new Map(), parentOf = new Map();

const center = el => { const w = $('#treewrap'); w.scrollTop += el.getBoundingClientRect().top - w.getBoundingClientRect().top - w.clientHeight / 2; document.scrollingElement.scrollTop = 0; };
/* ---- rich text with formulas ---- */
const KIND = { theorem: 'Theorem', proposition: 'Proposition', lemma: 'Lemma', corollary: 'Corollary', definition: 'Definition', convention: 'Convention', remark: 'Remark', construction: 'Construction' };
const ctxOf = w => { const ch = (top.chains || {})[w] || { refs: {}, bib: {} };
  return { katex: window.katex, macros: ch.macros, ref: l => ch.refs[l] || null, cite: k => ch.bib[k] || null }; };
const rt = (n, text) => window.katex && window.Rich ? Rich.rich(text, ctxOf(n.w)) : `<p>${esc(text)}</p>`;
const rti = (n, text) => window.katex && window.Rich ? Rich.richInline(text, ctxOf(n.w)) : esc(text);
const headOf = n => KIND[n.k] ? KIND[n.k] + (n.r && n.r.num ? ' ' + n.r.num : '') : '';
const SHORT = { a: 'Row A', b: 'Row B', c: 'Row C', d: 'Row D', p49: 'Theta', p50: 'Hecke', p51: 'Moment', p52: 'Frames', p53: 'Exchange', p54: 'L-values', p55: 'Galois', p56: 'Hodge' };
/* a label of the same chain, or "p49@label" for a statement of another paper of the series */
const linkTo = (n, label) => {
  let w = n.w, l = label; const at = label.indexOf('@'); if (at > 0) { w = label.slice(0, at); l = label.slice(at + 1); }
  const ch = (top.chains || {})[w], r = ch && ch.refs[l], t = r && r.id && byId.get(r.id); if (!r) return '';
  const head = ((at > 0 ? SHORT[w] + ', ' : '') + (r.kind ? r.kind + ' ' : '') + r.num).trim();
  if (!t) return `<li><span class="tag">${esc(head)}</span><span class="muted">outside this map</span></li>`;
  return `<li><span class="tag">${esc(head || KIND[t.k] || '')}</span><a class="go" data-go="${esc(r.id)}">${rti(t, t.t)}</a></li>`; };
const card = (title, body, cls) => `<section class="card${cls ? ' ' + cls : ''}"><h3>${title}</h3>${body}</section>`;
const countIn = n => { let st = 0, res = 0; (function w(x) { if (x.k === 'cstep') st++; else if (x.r && KIND[x.k]) res++; (x.c || []).forEach(w); })(n); return [st, res]; };
const tiles = arr => `<div class="tiles">${arr.map(([v, l]) => `<div class="tile"><b>${fmt(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>`;
const paperLinks = no => { const L = links[no] || {};
  const pdf = L.pdf ? `<a class="btn primary" href="${esc(L.pdf)}" target="_blank" rel="noopener">Read the paper (PDF)</a>` : '';
  const gh = L.github ? `<a class="btn" href="${esc(L.github)}" target="_blank" rel="noopener">Folder on GitHub</a>` : '';
  return `<p class="links">${pdf}${gh}${!pdf && !gh ? '<span class="muted">Paper ' + esc(no) + ': link coming soon</span>' : ''}</p>`; };
const volumeLinks = () => { const L = links['58'] || {}; if (!L.pdf && !L.github) return '';
  const a = (u, t) => u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${t}</a>` : '';
  const parts = [a(L.pdf, 'PDF'), a(L.github, 'folder on GitHub'), a(L.notebook, 'notebook of numerical checks')].filter(Boolean).join(' · ');
  return `<p class="links"><span class="muted">Row D in one volume, with complete proofs (Paper 58, 659 pages): ${parts}</span></p>`; };
const EYEBROW = { root: 'The series', paper: 'Paper', guide: 'Start here', cgroup: 'Companion papers', cstep: 'Step', milestone: '', part: 'Stage' };
function chainDetail(n) {
  const r = n.r, h = [];
  if (n.k === 'paper' || n.k === 'root' || n.k === 'guide') {
    const [st, res] = countIn(n);
    h.push(`<p class="eyebrow">${n.k === 'paper' && r.no ? 'Paper ' + esc(r.no) : n.k === 'guide' ? 'Start here · Paper 57' : EYEBROW[n.k]}</p><h2>${rti(n, r.full || n.t)}</h2>`);
    if (r.no) h.push(paperLinks(r.no));
    if (n.k === 'root' || r.no === '46') h.push(volumeLinks());
    if (n.k !== 'guide') h.push(tiles(n.k === 'root' ? [[12, 'papers'], [st, 'steps'], [res, 'definitions and results']] : [[st, 'steps'], [res, 'definitions and results']]));
    h.push(card(n.k === 'root' ? 'The problem and the plan' : n.k === 'guide' ? 'The guide' : 'The paper', `<div class="body rich">${rt(n, r.about)}</div>`));
  } else if (KIND[n.k]) {
    h.push(`<p class="eyebrow">${esc(headOf(n))}${SHORT[n.w] && n.w.startsWith('p') ? ' · ' + SHORT[n.w] : ''}</p><h2>${rti(n, n.t)}</h2>`);
    if (r.statement) h.push(card('Statement', `<div class="body rich">${rt(n, r.statement)}</div>`, 'stmt'));
    if (r.why) h.push(card('Why it is needed', `<div class="body rich">${rt(n, r.why)}</div>`));
    if (r.proof) h.push(card(n.w.startsWith('p') ? 'Idea of the proof' : 'Proof', `<div class="body rich">${rt(n, r.proof)}</div>`));
    if (r.note) h.push(card('Note', `<div class="body rich">${rt(n, r.note)}</div>`));
    if (r.uses) h.push(card('Uses', `<ul class="list">${r.uses.map(l => linkTo(n, l)).join('')}</ul>`));
    if (r.usedby) h.push(card('Used by', `<ul class="list">${r.usedby.map(l => linkTo(n, l)).join('')}</ul>`));
    if (r.cites && r.cites.length) { const bib = top.chains[n.w].bib; h.push(card('Literature used', `<ul class="list bib">${r.cites.filter(([k]) => bib[k]).map(([k, what]) => `<li>${rti(n, bib[k].tex)}${what ? `<div class="what">${rti(n, what)}</div>` : ''}</li>`).join('')}</ul>`)); }
  } else {
    const [st, res] = countIn(n);
    const eb = n.k === 'milestone' ? (SHORT[n.w] || '') : EYEBROW[n.k] || 'Stage';
    h.push(`<p class="eyebrow">${esc(eb)}</p><h2>${rti(n, n.t)}</h2>`);
    if (n.k === 'part' || n.k === 'cgroup') h.push(tiles([[st, 'steps'], [res, 'definitions and results']]));
    h.push(card(n.k === 'cstep' ? 'This step' : 'About', `<div class="body rich">${rt(n, r.about || '')}</div>`));
  }
  if (n.c && n.c.length) h.push(card(n.k === 'root' ? 'The papers' : n.k === 'paper' ? 'The chain' : n.k === 'cstep' ? 'In this step' : n.k === 'cgroup' ? 'The papers' : 'Stages',
    `<ul class="list">${n.c.map((c, i) => `<li><span class="${headOf(c) ? 'tag' : 'n'}">${headOf(c) ? esc(headOf(c)) : String(i + 1).padStart(2, '0')}</span><a class="go" data-go="${esc(c.id)}">${rti(c, c.t)}</a></li>`).join('')}</ul>`));
  return h.join('');
}

/* ---- rendering ---- */
const nodeOf = n => ({ key: n.id, n, title: n.t || '(untitled)', kind: n.k, count: n.c ? n.c.length : 0 });
function rowFor(node) {
  const li = document.createElement('li'); li.dataset.key = node.key; li._node = node;
  const row = document.createElement('div');
  row.className = 'row'; row.tabIndex = 0; row.setAttribute('role', 'treeitem');
  const has = node.count > 0;
  const kcls = 'k-' + (node.kind === 'cgroup' ? 'part' : node.kind);
  const kindLabel = headOf(node.n) ? `<span class="kind">${esc(headOf(node.n))}</span>` : '';
  row.innerHTML = `<span class="tw">${has ? '▸' : ''}</span><i class="dot ${kcls}"></i><span class="lab">${kindLabel}${rti(node.n, node.title)}</span>`;
  row.addEventListener('click', ev => { select(li); if (has) toggle(li); ev.stopPropagation(); });
  row.addEventListener('keydown', ev => {
    if (ev.key === 'Enter' || ev.key === ' ') { select(li); if (has) toggle(li); ev.preventDefault(); }
    else if (ev.key === 'ArrowRight' && has && !li.classList.contains('open')) { toggle(li); ev.preventDefault(); }
    else if (ev.key === 'ArrowLeft' && li.classList.contains('open')) { toggle(li); ev.preventDefault(); }
    else if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { const rows = [...tree.querySelectorAll('.row')].filter(r => r.offsetParent); const i = rows.indexOf(row) + (ev.key === 'ArrowDown' ? 1 : -1); if (rows[i]) rows[i].focus(); ev.preventDefault(); }
  });
  li.appendChild(row); return li;
}
function open(li) {
  if (li.classList.contains('open')) return;
  li.classList.add('open'); li.querySelector('.tw').textContent = '▾';
  let ul = li.querySelector(':scope > ul');
  if (!ul) { ul = document.createElement('ul'); ul.setAttribute('role', 'group'); li.appendChild(ul); (li._node.n.c || []).forEach(c => ul.appendChild(rowFor(nodeOf(c)))); }
  else ul.hidden = false;
}
function close(li) { li.classList.remove('open'); li.querySelector('.tw').textContent = '▸'; const ul = li.querySelector(':scope > ul'); if (ul) ul.hidden = true; }
const toggle = li => li.classList.contains('open') ? close(li) : open(li);

/* ---- detail panel ---- */
function pathOf(li) { const p = []; for (let x = li; x && x !== tree; x = x.parentElement) if (x.tagName === 'LI') p.unshift(x); return p; }
function select(li) {
  if (selected) selected.querySelector('.row').classList.remove('sel');
  selected = li; li.querySelector('.row').classList.add('sel');
  const node = li._node, path = pathOf(li);
  crumbs.innerHTML = path.slice(0, -1).map((x, i) => `<a data-i="${i}">${(t => esc(t.length > 46 ? t.slice(0, 44) + '…' : t))(x._node.title.replace(/[$\\{}]/g, ''))}</a>`).join(' › ');
  crumbs.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { const t = path[+a.dataset.i]; center(t.querySelector('.row')); select(t); }));
  history.replaceState(null, '', '#' + encodeURIComponent(node.n.id));
  detail.innerHTML = chainDetail(node.n); detail.scrollTop = 0; $('#panel').scrollTop = 0;
}
function revealTop(id) {
  const ids = []; for (let x = id; x; x = parentOf.get(x)) ids.unshift(x);
  let li = tree.querySelector(':scope > ul > li');
  for (const k of ids.slice(1)) { open(li); li = [...li.querySelectorAll(':scope > ul > li')].find(x => x.dataset.key === k); if (!li) return; }
  center(li.querySelector('.row')); select(li);
}

/* ---- search ---- */
let timer = null;
const hl = (s, q) => { const i = s.toLowerCase().indexOf(q); return i < 0 ? esc(s) : esc(s.slice(0, i)) + '<mark>' + esc(s.slice(i, i + q.length)) + '</mark>' + esc(s.slice(i + q.length)); };
function search(q) {
  q = q.trim().toLowerCase();
  if (q.length < 3) { results.hidden = true; results.innerHTML = ''; return; }
  const hits = [];
  for (const n of byId.values()) { if (hits.length >= 80) break; const t = (headOf(n) ? headOf(n) + ' ' : '') + (n.t || '').replace(/[$\\{}]/g, ''); if (t.toLowerCase().includes(q)) hits.push(n); }
  results.hidden = false;
  results.innerHTML = (hits.length ? '' : '<div class="hit muted">No match.</div>') +
    hits.map(n => `<div class="hit" data-top="${esc(n.id)}">${n.r ? rti(n, n.t) : hl(n.t || '', q)}<small>${esc((headOf(n) || (n.k === 'paper' ? 'paper' : 'stage')) + (SHORT[n.w] ? ' · ' + SHORT[n.w] : ''))}</small></div>`).join('') +
    (hits.length >= 80 ? '<div class="hit muted">More matches exist; refine the search.</div>' : '');
  results.querySelectorAll('.hit[data-top]').forEach(e => e.addEventListener('click', () => revealTop(e.dataset.top)));
}

/* ---- boot ---- */
(async () => {
  try { top = await get('data/top.json'); }
  catch (e) { tree.textContent = 'Could not load the map data.'; return; }
  try { links = await get('data/links.json'); } catch (e) { links = {}; }
  (function walk(n, p) { byId.set(n.id, n); if (p) parentOf.set(n.id, p.id); (n.c || []).forEach(c => walk(c, n)); })(top, null);
  const ul = document.createElement('ul'); const li = rowFor(nodeOf(top)); ul.appendChild(li); tree.appendChild(ul);
  const startAt = location.hash.length > 1 ? decodeURIComponent(location.hash.slice(1)) : '';
  open(li); select(li);
  { const all = [...byId.values()], res = all.filter(n => n.r && KIND[n.k]).length, st = all.filter(n => n.k === 'cstep').length;
    $('#stats').textContent = `12 papers · ${fmt(st)} steps · ${fmt(res)} definitions and results`; }
  $('#collapse').addEventListener('click', () => { tree.querySelectorAll('li.open').forEach(x => { if (x !== li) close(x); }); });
  detail.addEventListener('click', ev => { const a = ev.target.closest('a[data-go]'); if (a && a.dataset.go) { revealTop(a.dataset.go); ev.preventDefault(); } });
  if (startAt && byId.has(startAt)) revealTop(startAt);
  { const cur = () => document.documentElement.dataset.theme || 'system';
    const paint = () => document.querySelectorAll('#theme button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.themeSet === cur())));
    document.querySelectorAll('#theme button').forEach(x => x.addEventListener('click', () => { const t = x.dataset.themeSet;
      try { t === 'system' ? localStorage.removeItem('theme') : localStorage.setItem('theme', t); } catch (e) {}
      if (t === 'system') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t; paint(); }));
    paint(); }
  $('#q').addEventListener('input', e => { clearTimeout(timer); timer = setTimeout(() => search(e.target.value), 220); });
})();
})();
