/* Restricted LaTeX text -> HTML, with formulas typeset by KaTeX.
   Used by the app (browser) and by tools/check-chain.js (node) so that both see the same output.
   Supported in text: $..$, \[..\], \emph, \textbf, \textit, enumerate/itemize with \item and \item[..],
   \ref{label}, \cite[opt]{keys}, ~, --, ---, ``quotes'', a few accents. */
(function (root) {
const MACROS = {
  '\\C': '\\mathbb C', '\\R': '\\mathbb R', '\\N': '\\mathbb N', '\\Z': '\\mathbb Z', '\\Q': '\\mathbb Q',
  '\\dstar': '\\,d^{*}', '\\Rel': '\\operatorname{Re}', '\\Hom': '\\operatorname{Hom}', '\\supp': '\\operatorname{supp}',
  '\\vol': '\\operatorname{vol}', '\\sgn': '\\operatorname{sgn}', '\\id': '\\operatorname{id}', '\\Sh': '\\operatorname{Sh}',
  '\\Res': '\\operatorname{Res}', '\\Inf': '\\operatorname{Inf}', '\\Th': '\\widehat{T}', '\\Wh': '\\widehat{W}',
  '\\Ch': '\\widehat{C}_S', '\\DA': 'D_A', '\\Nrad': '\\mathcal N', '\\BT': 'B_T', '\\NAd': '\\overline{D}_A',
  '\\cond': '\\operatorname{cond}', '\\ind': '\\operatorname{ind}',
};
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ACC = { "'": '\u0301', '`': '\u0300', '"': '\u0308', '^': '\u0302', '~': '\u0303', 'c': '\u0327', 'v': '\u030C', 'u': '\u0306', 'H': '\u030B' };

/* ctx: { katex, ref(label) -> {num, id} | null, cite(key) -> {n, text} | null, onError(msg, src) } */
function rich(text, ctx) {
  if (!text) return '';
  const math = [];
  const err = (m, s) => { if (ctx.onError) ctx.onError(m, s); };
  const tex = (src, display) => {
    try { return ctx.katex.renderToString(src, { displayMode: display, macros: Object.assign({}, ctx.macros || MACROS), throwOnError: true, strict: 'ignore', trust: false }); }
    catch (e) { err(e.message, src); return `<code class="texerr">${esc(src)}</code>`; }
  };
  // 1. take the formulas out
  let out = '', i = 0; const n = text.length;
  while (i < n) {
    const ch = text[i];
    if (ch === '\\' && text[i + 1] === '[') {
      const j = text.indexOf('\\]', i + 2); if (j < 0) { err('unclosed \\[', text.slice(i, i + 80)); out += esc(text.slice(i)); break; }
      math.push(`<div class="dmath">${tex(text.slice(i + 2, j).trim(), true)}</div>`); out += `\n\n\u0001${math.length - 1}\u0001\n\n`; i = j + 2;
    } else if (ch === '\\' && (text[i + 1] === '$' || text[i + 1] === '%' || text[i + 1] === '&' || text[i + 1] === '#' || text[i + 1] === '_')) { out += '\u0002' + text[i + 1]; i += 2;
    } else if (ch === '$') {
      const dbl = text[i + 1] === '$'; const open = dbl ? 2 : 1; let j = i + open;
      for (; j < n; j++) { if (text[j] === '\\') { j++; continue; } if (text[j] === '$' && (!dbl || text[j + 1] === '$')) break; }
      if (j >= n) { err('unclosed $', text.slice(i, i + 80)); out += esc(text.slice(i)); break; }
      const src = text.slice(i + open, j);
      math.push(dbl ? `<div class="dmath">${tex(src.trim(), true)}</div>` : tex(src, false));
      out += dbl ? `\n\n\u0001${math.length - 1}\u0001\n\n` : `\u0001${math.length - 1}\u0001`; i = j + open;
    } else { out += ch; i++; }
  }
  // 2. text markup
  out = out.replace(/\\(['`"^])\{?([A-Za-z])\}?/g, (m, a, c) => (c + ACC[a]).normalize('NFC')).replace(/\\([cv])\{([A-Za-z])\}/g, (m, a, c) => (c + ACC[a]).normalize('NFC'));
  out = out.replace(/\{\\i\}/g, '{i}').replace(/\\i\b/g, 'i').replace(/\\S(?![A-Za-z])/g, '§').replace(/\\([cvuH])\s*\{([A-Za-z])\}/g, (m, a, c) => (c + ACC[a]).normalize('NFC')).replace(/\\([cvuH])\s+([A-Za-z])/g, (m, a, c) => (c + ACC[a]).normalize('NFC'));
  let t = esc(out);
  t = t.replace(/\\(?:url|nolinkurl)\{([^{}]*)\}/g, (m, u) => `<a href="${/^https?:/.test(u) ? u : 'https://' + u}" target="_blank" rel="noopener">${u}</a>`);
  t = t.replace(/\\ss\b\{?\}?/g, 'ß').replace(/\\o\b\{?\}?/g, 'ø').replace(/\\i\b\{?\}?/g, 'ı');
  t = t.replace(/\\cite(?:\[([^\]]*)\])?\{([^}]*)\}/g, (m, opt, keys) => '[' + keys.split(',').map(k => {
    k = k.trim(); const c = ctx.cite ? ctx.cite(k) : null; if (!c) { err('unknown citation', k); return esc(k); }
    return `<a class="cite" data-cite="${esc(k)}" title="${esc(c.plain)}">${esc(c.short)}</a>`; }).join('; ') + (opt ? ', ' + opt.replace(/~/g, ' ') : '') + ']');
  t = t.replace(/\\ref\{([^}]*)\}/g, (m, lab) => { const r = ctx.ref ? ctx.ref(lab) : null;
    if (!r) { err('unknown reference', lab); return '?'; }
    return r.id ? `<a class="xref" data-go="${esc(r.id)}">${esc(r.num)}</a>` : esc(r.num); });
  for (let k = 0; k < 4; k++) t = t.replace(/\\(emph|textit|textbf|textsc|texttt)\{([^{}]*)\}/g, (m, c, body) => {
    const tag = c === 'textbf' ? 'strong' : c === 'texttt' ? 'code' : c === 'textsc' ? 'span' : 'em'; return `<${tag}>${body}</${tag}>`; });
  t = t.replace(/\\begin\{(enumerate|itemize)\}(?:\[[^\]]*\])?/g, (m, e) => `\n\n\u0003${e === 'enumerate' ? 'ol' : 'ul'}\u0003\n\n`)
       .replace(/\\end\{(enumerate|itemize)\}/g, (m, e) => `\n\n\u0004${e === 'enumerate' ? 'ol' : 'ul'}\u0004\n\n`)
       .replace(/\\item\s*(?:\[([^\]]*)\])?/g, (m, lab) => `\n\n\u0005${lab || ''}\u0005`);
  t = t.replace(/---/g, '—').replace(/--/g, '–').replace(/``/g, '“').replace(/''/g, '”').replace(/~/g, ' ')
       .replace(/\\(?:,|;|:|!| )/g, ' ').replace(/\\(?:noindent|medskip|smallskip|bigskip|par)\b/g, ' ').replace(/\u0002(.)/g, '$1');
  const left = t.match(/\\[A-Za-z]+/); if (left) err('unsupported command in text', left[0]);
  // 3. blocks
  let html = '', inLi = [];
  for (let blk of t.split(/\n\s*\n/)) {
    blk = blk.trim(); if (!blk) continue;
    let m;
    if ((m = blk.match(/^\u0003(ol|ul)\u0003$/))) { html += `<${m[1]}>`; inLi.push(false); continue; }
    if ((m = blk.match(/^\u0004(ol|ul)\u0004$/))) { if (inLi.pop()) html += '</li>'; html += `</${m[1]}>`; continue; }
    if ((m = blk.match(/^\u0005([^\u0005]*)\u0005([\s\S]*)$/))) {
      if (!inLi.length) { err('\\item outside a list', blk.slice(0, 60)); html += `<p>${m[2]}</p>`; continue; }
      if (inLi[inLi.length - 1]) html += '</li>';
      inLi[inLi.length - 1] = true;
      html += m[1] ? `<li class="lab"><span class="ilab">${m[1]}</span> ${m[2].trim()}` : `<li>${m[2].trim()}`; continue;
    }
    if (/^\u0001\d+\u0001$/.test(blk)) { html += blk; continue; }
    html += inLi.length && inLi[inLi.length - 1] ? `<div class="lp">${blk}</div>` : `<p>${blk}</p>`;
  }
  while (inLi.length) { if (inLi.pop()) html += '</li>'; err('unclosed list', ''); html += '</ol>'; }
  return html.replace(/\u0001(\d+)\u0001/g, (m, k) => math[+k]);
}
/* a title: inline only */
function richInline(text, ctx) { return rich(text, ctx).replace(/^<p>|<\/p>$/g, ''); }
const api = { rich, richInline, MACROS };
if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Rich = api;
})(typeof window !== 'undefined' ? window : globalThis);
