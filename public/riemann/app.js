/* Proof map: static, lazy tree. Data layout is described in tools/build.py. */
(() => {
const $ = s => document.querySelector(s);
const tree = $('#tree'), detail = $('#detail'), crumbs = $('#crumbs'), results = $('#results');
const cache = new Map();
const get = url => { if (!cache.has(url)) cache.set(url, fetch(url).then(r => { if (!r.ok) throw new Error(url); return r.json(); })); return cache.get(url); };
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fmt = n => Number(n).toLocaleString('en-US');
const PAGE = 150;
let meta, top, selected = null;
const byId = new Map(), parentOf = new Map();

const shardOf = seq => { const b = meta.bounds; let lo = 0, hi = b.length - 1, r = b[0][1];
  while (lo <= hi) { const m = (lo + hi) >> 1; if (b[m][0] <= seq) { r = b[m][1]; lo = m + 1; } else hi = m - 1; } return r; };
const kidsOf = seq => get(`data/n/${shardOf(seq)}.json`).then(s => s[seq] || { c: [] });
const detailOf = seq => get(`data/d/${Math.floor(seq / meta.detail_shard)}.json`).then(s => s[seq]);

const center = el => { const w = $('#treewrap'); w.scrollTop += el.getBoundingClientRect().top - w.getBoundingClientRect().top - w.clientHeight / 2; document.scrollingElement.scrollTop = 0; };
/* ---- logical chains: rich text with formulas ---- */
const KIND = { theorem: 'Theorem', proposition: 'Proposition', lemma: 'Lemma', corollary: 'Corollary', definition: 'Definition', convention: 'Convention', remark: 'Remark', construction: 'Construction' };
const ctxOf = w => { const ch = (top.chains || {})[w] || { refs: {}, bib: {} };
  return { katex: window.katex, macros: ch.macros, ref: l => ch.refs[l] || null, cite: k => ch.bib[k] || null }; };
const rt = (n, text) => window.katex && window.Rich ? Rich.rich(text, ctxOf(n.w)) : `<p>${esc(text)}</p>`;
const rti = (n, text) => window.katex && window.Rich ? Rich.richInline(text, ctxOf(n.w)) : esc(text);
const headOf = n => KIND[n.k] ? KIND[n.k] + (n.r.num ? ' ' + n.r.num : '') : '';
const linkTo = (n, label) => { const ch = (top.chains || {})[n.w], r = ch && ch.refs[label], t = r && r.id && byId.get(r.id); if (!r) return '';
  const head = ((r.kind ? r.kind + ' ' : '') + r.num).trim();
  if (!t) return `<li><span class="tag">${esc(head)}</span><span class="muted">outside this map</span></li>`;
  return `<li><span class="tag">${esc(head || KIND[t.k] || '')}</span><a class="go" data-go="${esc(r.id)}">${rti(t, t.t)}</a></li>`; };
const card = (title, body, cls) => `<section class="card${cls ? ' ' + cls : ''}"><h3>${title}</h3>${body}</section>`;
const countIn = n => { let st = 0, res = 0; (function w(x) { if (x.k === 'cstep') st++; else if (x.r && KIND[x.k]) res++; (x.c || []).forEach(w); })(n); return [st, res]; };
const tiles = arr => `<div class="tiles">${arr.map(([v, l]) => `<div class="tile"><b>${fmt(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>`;
function chainDetail(n) {
  const r = n.r, h = [];
  if (n.k === 'paper' || n.k === 'root') {
    const [st, res] = countIn(n);
    h.push(`<p class="eyebrow">${n.k === 'root' ? 'Four papers, one chain' : 'Paper'}</p><h2>${rti(n, r.full || n.t)}</h2>`);
    if (n.k === 'paper') h.push(`<p class="links">${r.pdf ? `<a class="btn primary" href="${esc(r.pdf)}" target="_blank" rel="noopener">Read the paper (PDF)</a>` : ''}${r.repo ? `<a class="btn" href="${esc(r.repo)}" target="_blank" rel="noopener">Source on GitHub</a>` : ''}</p>`);
    h.push(tiles(n.k === 'root' ? [[n.c.length, 'papers'], [st, 'steps'], [res, 'definitions and results']] : [[st, 'steps'], [res, 'definitions and results']]));
    h.push(card(n.k === 'root' ? 'The problem and the plan' : 'What this paper does', `<div class="body rich">${rt(n, r.about)}</div>`));
  } else if (KIND[n.k]) {
    h.push(`<p class="eyebrow">${esc(headOf(n))}</p><h2>${rti(n, n.t)}</h2>`);
    if (r.statement) h.push(card('Statement', `<div class="body rich">${rt(n, r.statement)}</div>`, 'stmt'));
    if (r.why) h.push(card('Why it is needed', `<div class="body rich">${rt(n, r.why)}</div>`));
    if (r.proof) h.push(card('Proof', `<div class="body rich">${rt(n, r.proof)}</div>`));
    if (r.note) h.push(card('Note', `<div class="body rich">${rt(n, r.note)}</div>`));
    if (r.uses) h.push(card('Uses', `<ul class="list">${r.uses.map(l => linkTo(n, l)).join('')}</ul>`));
    if (r.usedby) h.push(card('Used by', `<ul class="list">${r.usedby.map(l => linkTo(n, l)).join('')}</ul>`));
    if (r.cites) { const bib = top.chains[n.w].bib; h.push(card('Literature used', `<ul class="list bib">${r.cites.map(([k, what]) => `<li>${rti(n, bib[k].tex)}${what ? `<div class="what">${rti(n, what)}</div>` : ''}</li>`).join('')}</ul>`)); }
  } else {
    const [st, res] = countIn(n);
    h.push(`<p class="eyebrow">${n.k === 'cstep' ? 'Step' : n.k === 'milestone' ? 'Row ' + n.w.toUpperCase() : 'Stage'}</p><h2>${rti(n, n.t)}</h2>`);
    if (n.k === 'part') h.push(tiles([[st, 'steps'], [res, 'definitions and results']]));
    h.push(card(n.k === 'cstep' ? 'What this step establishes' : 'About', `<div class="body rich">${rt(n, r.about || '')}</div>`));
  }
  if (n.c && n.c.length) h.push(card(n.k === 'root' ? 'The four rows' : n.k === 'paper' ? 'The chain' : n.k === 'cstep' ? 'In this step' : 'Stages',
    `<ul class="list">${n.c.map((c, i) => `<li><span class="${headOf(c) ? 'tag' : 'n'}">${headOf(c) ? esc(headOf(c)) : String(i + 1).padStart(2, '0')}</span><a class="go" data-go="${esc(c.id)}">${rti(c, c.t)}</a></li>`).join('')}</ul>`));
  return h.join('');
}

/* ---- node models ---- */
const topNode = n => ({ type: 'top', key: n.id, n, title: n.t || '(untitled)', kind: n.k, count: (n.c ? n.c.length : 0) + (n.f ? n.f.length : 0) });
const formalNode = r => ({ type: 'formal', key: 'f' + r[0], seq: r[0], title: r[1], size: r[2], count: r[3], auto: !!r[4], fam: !!r[5] });
const groupNode = (seq, name, recs) => ({ type: 'group', key: `g${seq}:${name}`, title: name, recs, count: recs.length });

async function children(node) {
  if (node.type === 'top') return [...(node.n.c || []).map(topNode), ...(node.n.f || []).map(formalNode)];
  if (node.type === 'group') return node.recs.map(formalNode);
  const e = await kidsOf(node.seq);
  return [...e.c.map(formalNode), ...(e.g || []).map(([name, recs]) => groupNode(node.seq, name, recs))];
}

/* ---- rendering ---- */
function rowFor(node) {
  const li = document.createElement('li'); li.dataset.key = node.key; li._node = node;
  if (node.type === 'formal') li.dataset.seq = node.seq;
  if (node.auto) li.classList.add('auto');
  const row = document.createElement('div');
  row.className = 'row' + (node.type !== 'top' ? ' formal' : '') + (node.auto ? ' auto' : '');
  row.tabIndex = 0; row.setAttribute('role', 'treeitem');
  const has = node.count > 0;
  const kcls = node.type === 'formal' ? (node.auto ? 'k-auto' : 'k-formal') : node.type === 'group' ? 'k-section' : 'k-' + node.kind;
  const rich = node.type === 'top' && node.n.r;
  const kindLabel = rich ? (headOf(node.n) ? `<span class="kind">${esc(headOf(node.n))}</span>` : '') : node.type === 'top' && !['section', 'subsection', 'subsubsection', 'group', 'paper', 'root', 'step'].includes(node.kind) ? `<span class="kind">${esc(node.kind)}</span>` : '';
  const cnt = node.type === 'formal' ? (node.size > 1 ? fmt(node.size - 1) : '') : node.type === 'group' ? fmt(node.count) : '';
  row.innerHTML = `<span class="tw">${has ? '▸' : ''}</span><i class="dot ${kcls}"></i><span class="lab">${kindLabel}${rich ? rti(node.n, node.title) : esc(node.title)}${node.type === 'top' && node.n.f ? '<span class="star" title="has a formal counterpart">◆</span>' : ''}</span>${cnt ? `<span class="cnt" title="theorems below">${cnt}</span>` : ''}`;
  if (node.type === 'group') row.querySelector('.lab').insertAdjacentHTML('afterbegin', '<span class="kind">lemmas in</span>');
  row.addEventListener('click', ev => { select(li); if (has) toggle(li); ev.stopPropagation(); });
  row.addEventListener('keydown', ev => {
    if (ev.key === 'Enter' || ev.key === ' ') { select(li); if (has) toggle(li); ev.preventDefault(); }
    else if (ev.key === 'ArrowRight' && has && !li.classList.contains('open')) { toggle(li); ev.preventDefault(); }
    else if (ev.key === 'ArrowLeft' && li.classList.contains('open')) { toggle(li); ev.preventDefault(); }
    else if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { const rows = [...tree.querySelectorAll('.row')].filter(r => r.offsetParent); const i = rows.indexOf(row) + (ev.key === 'ArrowDown' ? 1 : -1); if (rows[i]) rows[i].focus(); ev.preventDefault(); }
  });
  li.appendChild(row); return li;
}
function fill(ul, kids, from, all) {
  const end = all ? kids.length : Math.min(kids.length, from + PAGE);
  for (let i = from; i < end; i++) ul.appendChild(rowFor(kids[i]));
  if (end < kids.length) {
    const b = document.createElement('button'); b.className = 'more'; b.textContent = `Show ${Math.min(PAGE, kids.length - end)} more of ${fmt(kids.length - end)} remaining`;
    b.addEventListener('click', ev => { b.remove(); fill(ul, kids, end, false); ev.stopPropagation(); }); ul.appendChild(b);
  }
}
async function open(li, all) {
  if (li.classList.contains('open')) { if (all) { const ul = li.querySelector(':scope > ul'); const more = ul && ul.querySelector(':scope > .more'); if (more) { more.remove(); fill(ul, ul._kids, ul.querySelectorAll(':scope > li').length, true); } } return; }
  li.classList.add('open'); li.querySelector('.tw').textContent = '▾';
  let ul = li.querySelector(':scope > ul');
  if (!ul) {
    ul = document.createElement('ul'); ul.setAttribute('role', 'group'); li.appendChild(ul);
    const ld = document.createElement('div'); ld.className = 'load'; ld.textContent = 'loading…'; ul.appendChild(ld);
    try { const kids = await children(li._node); ul._kids = kids; ld.remove(); fill(ul, kids, 0, all); }
    catch (e) { ld.textContent = 'Could not load this branch.'; }
  } else ul.hidden = false;
}
function close(li) { li.classList.remove('open'); li.querySelector('.tw').textContent = '▸'; const ul = li.querySelector(':scope > ul'); if (ul) ul.hidden = true; }
const toggle = li => li.classList.contains('open') ? close(li) : open(li);

/* ---- detail panel ---- */
function pathOf(li) { const p = []; for (let x = li; x && x !== tree; x = x.parentElement) if (x.tagName === 'LI') p.unshift(x); return p; }
async function select(li) {
  if (selected) selected.querySelector('.row').classList.remove('sel');
  selected = li; li.querySelector('.row').classList.add('sel');
  const node = li._node, path = pathOf(li);
  crumbs.innerHTML = path.slice(0, -1).map((x, i) => `<a data-i="${i}">${(t => esc(t.length > 46 ? t.slice(0, 44) + '…' : t))(x._node.title.replace(/[$\\{}]/g, ''))}</a>`).join(' › ');
  crumbs.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { const t = path[+a.dataset.i]; center(t.querySelector('.row')); select(t); }));
  if (node.type === 'top') history.replaceState(null, '', '#' + encodeURIComponent(node.n.id));
  if (node.type === 'top' && node.n.r) {
    detail.innerHTML = chainDetail(node.n); detail.scrollTop = 0; $('#panel').scrollTop = 0;
  } else if (node.type === 'top') {
    const n = node.n;
    detail.innerHTML = `<h2>${esc(n.t || '(untitled)')}</h2><dl class="kv"><dt>Kind</dt><dd>${esc(n.k)}</dd>${n.l ? `<dt>Label</dt><dd><code>${esc(n.l)}</code></dd>` : ''}${n.c ? `<dt>Items inside</dt><dd>${fmt(n.c.length)}</dd>` : ''}</dl>` +
      (n.note ? `<h3>About</h3><p>${esc(n.note)}</p>` : '') +
      (n.s ? `<h3>Statement (LaTeX source)</h3><div class="tex">${esc(n.s)}${n.s.length >= 1600 ? ' …' : ''}</div>` : '') +
      (n.f ? `<h3>Formal counterpart</h3><p>${n.f.map(r => `<span class="pill">${esc(r[1])}</span>`).join('')}</p><p class="muted">Open this item in the tree to go down into the formal proof: ${fmt(n.f.reduce((a, r) => a + r[2], 0))} theorems below.</p>` : '');
  } else if (node.type === 'group') {
    detail.innerHTML = `<h2>${esc(node.title)}</h2><p>${fmt(node.count)} lemmas of this file group that are used only by the result above. They are grouped by source folder to keep the list readable.</p>`;
  } else {
    detail.innerHTML = `<h2>${esc(node.title)}</h2><p class="muted">loading…</p>`;
    try {
      const d = await detailOf(node.seq); if (selected !== li) return;
      detail.innerHTML = `<h2>${esc(node.title)}</h2>
        <dl class="kv"><dt>Full name</dt><dd><code>${esc(d.n)}</code></dd>
        <dt>Source</dt><dd><code>${esc(d.m.replace(/\./g, '/'))}.lean</code>${d.l ? `, line ${d.l}` : ''}</dd>
        <dt>Theorems below</dt><dd>${fmt(node.size - 1)} (every dependency path from the main theorem to them passes through this one)</dd>
        <dt>Direct sub-results</dt><dd>${fmt(node.count)}</dd>
        <dt>Uses directly</dt><dd>${fmt(d.nd)} definitions, ${fmt(d.nc)} statements of known mathematics</dd>
        ${node.auto ? '<dt>Origin</dt><dd>generated automatically by Lean (auxiliary)</dd>' : ''}
        ${node.fam ? '<dt>Depends on</dt><dd>the family object of step 5</dd>' : ''}</dl>
        <h3>Statement (Lean)</h3><pre>${d.t ? esc(d.t) + (d.t.length >= 600 ? '\n…' : '') : '(no separate source text: generated declaration)'}</pre>
        ${d.d && d.d.length ? `<h3>Definitions used (sample)</h3><p>${d.d.map(x => `<span class="pill">${esc(x)}</span>`).join('')}</p>` : ''}
        ${d.c && d.c.length ? `<h3>Known mathematics cited (sample)</h3><p>${d.c.map(x => `<span class="pill">${esc(x)}</span>`).join('')}</p>` : ''}`;
    } catch (e) { detail.innerHTML = `<h2>${esc(node.title)}</h2><p>Could not load the details.</p>`; }
  }
}

/* ---- reveal a formal theorem by sequence number ---- */
async function reveal(seq) {
  const chain = [seq]; let cur = seq;
  for (let i = 0; i < 80; i++) { const d = await detailOf(cur); if (!d || d.p < 0) break; chain.unshift(d.p); cur = d.p; }
  const host = [...byId.values()].find(n => n.k === 'group' && n.f && n.f[0][0] === chain[0]);
  if (!host) return;
  const ids = []; for (let x = host.id; x; x = parentOf.get(x)) ids.unshift(x);
  let li = tree.querySelector(':scope > ul > li');
  for (const id of ids.slice(1)) { await open(li, true); li = [...li.querySelectorAll(':scope > ul > li')].find(x => x.dataset.key === id); if (!li) return; }
  for (const s of chain) {
    await open(li, true);
    let nx = li.querySelector(`:scope > ul > li[data-seq="${s}"]`);
    if (!nx) { for (const g of li.querySelectorAll(':scope > ul > li')) { if (g._node.type === 'group' && g._node.recs.some(r => r[0] === s)) { await open(g, true); nx = g.querySelector(`:scope > ul > li[data-seq="${s}"]`); break; } } }
    if (!nx) return; li = nx;
  }
  if (li.classList.contains('auto')) tree.classList.remove('hide-auto');
  center(li.querySelector('.row')); select(li);
}
async function revealTop(id) {
  const ids = []; for (let x = id; x; x = parentOf.get(x)) ids.unshift(x);
  let li = tree.querySelector(':scope > ul > li');
  for (const k of ids.slice(1)) { await open(li, true); li = [...li.querySelectorAll(':scope > ul > li')].find(x => x.dataset.key === k); if (!li) return; }
  center(li.querySelector('.row')); select(li);
}

/* ---- search ---- */
let names = null, timer = null;
const loadNames = () => names || (names = Promise.all([...Array(meta.names_chunks).keys()].map(i => get(`data/names/${i}.json`))).then(a => a.flat()));
const hl = (s, q) => { const i = s.toLowerCase().indexOf(q); return i < 0 ? esc(s) : esc(s.slice(0, i)) + '<mark>' + esc(s.slice(i, i + q.length)) + '</mark>' + esc(s.slice(i + q.length)); };
async function search(q) {
  q = q.trim().toLowerCase();
  if (q.length < 3) { results.hidden = true; results.innerHTML = ''; return; }
  const hits = [];
  for (const n of byId.values()) { if (hits.length >= 60) break; const t = (n.r && headOf(n) ? headOf(n) + ' ' : '') + (n.t || '').replace(/[$\\{}]/g, '') + ' ' + (n.l || ''); if (t.toLowerCase().includes(q)) hits.push({ top: n }); }
  results.hidden = false; const hasFormal = [...byId.values()].some(n => n.f);
  const all = hasFormal ? await loadNames() : []; const fh = [];
  for (const r of all) { if (r[1].toLowerCase().includes(q)) { fh.push(r); if (fh.length >= 80) break; } }
  if ($('#q').value.trim().toLowerCase() !== q) return;
  results.innerHTML = (hits.length + fh.length ? '' : '<div class="hit muted">No match.</div>') +
    hits.map((h, i) => `<div class="hit" data-top="${h.top.id}">${h.top.r ? rti(h.top, h.top.t) : hl(h.top.t || '(untitled)', q)}<small>${esc(h.top.r ? (headOf(h.top) || 'stage') + ' · Row ' + h.top.w.toUpperCase() : h.top.k + ' in the papers')}</small></div>`).join('') +
    fh.map(r => `<div class="hit" data-seq="${r[0]}">${hl(r[1], q)}<small>formal theorem</small></div>`).join('') +
    (fh.length >= 80 ? '<div class="hit muted">More matches exist; refine the search.</div>' : '');
  results.querySelectorAll('.hit[data-seq]').forEach(e => e.addEventListener('click', () => reveal(+e.dataset.seq)));
  results.querySelectorAll('.hit[data-top]').forEach(e => e.addEventListener('click', () => revealTop(e.dataset.top)));
}

/* ---- boot ---- */
(async () => {
  try { [meta, top] = await Promise.all([get('data/meta.json'), get('data/top.json')]); }
  catch (e) { tree.textContent = 'Could not load the map data.'; return; }
  (function walk(n, p) { byId.set(n.id, n); if (p) parentOf.set(n.id, p.id); (n.c || []).forEach(c => walk(c, n)); })(top, null);
  const ul = document.createElement('ul'); const li = rowFor(topNode(top)); ul.appendChild(li); tree.appendChild(ul);
  tree.classList.add('hide-auto'); const st = document.createElement('style'); st.textContent = '.hide-auto li.auto{display:none}'; document.head.appendChild(st);
  const startAt = location.hash.length > 1 ? decodeURIComponent(location.hash.slice(1)) : '';
  await open(li); select(li);
  { const all = [...byId.values()], res = all.filter(n => n.r && KIND[n.k]).length, st = all.filter(n => n.k === 'cstep').length;
    $('#stats').textContent = `${fmt(st)} steps · ${fmt(res)} definitions and results` + (all.some(n => n.f) ? ` · ${fmt(meta.formal_total)} formal theorems` : ''); }
  $('#collapse').addEventListener('click', () => { tree.querySelectorAll('li.open').forEach(x => { if (x !== li) close(x); }); });
  detail.addEventListener('click', ev => { const a = ev.target.closest('a[data-go]'); if (a && a.dataset.go) { revealTop(a.dataset.go); ev.preventDefault(); } });
  if (startAt && byId.has(startAt)) await revealTop(startAt);
  { const cur = () => document.documentElement.dataset.theme || 'system';
    const paint = () => document.querySelectorAll('#theme button').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.themeSet === cur())));
    document.querySelectorAll('#theme button').forEach(x => x.addEventListener('click', () => { const t = x.dataset.themeSet;
      try { t === 'system' ? localStorage.removeItem('theme') : localStorage.setItem('theme', t); } catch (e) {}
      if (t === 'system') delete document.documentElement.dataset.theme; else document.documentElement.dataset.theme = t; paint(); }));
    paint(); }
  $('#q').addEventListener('input', e => { clearTimeout(timer); timer = setTimeout(() => search(e.target.value), 220); });
})();
})();
