/* Engine tests: parsing, labels, layouts, every template, source round-trips. */
const { loadEngine, check, finish } = require('./harness');

const api = loadEngine();
const R = (src) => api.renderFigure(src, {});

// tokenizer
const toks = api.tokenize('a "b c" key="x y" (1, 2) [A B] {p q}').map((t) => t.text);
check('tokenize groups', JSON.stringify(toks) === JSON.stringify(['a', 'b c', 'key=x y', '(1, 2)', '[A B]', '{p q}']), JSON.stringify(toks));
check('inner quotes kept', api.tokenize('T"(n)"')[0].text === 'T"(n)"');

// parser structure
let fig = api.parseFigure('figure cols=2\npanel (a)\narray A\n  1 2\narrow RL\ntree\n  x\n// comment\n  % also comment\ngraph\n  a -> b');
check('panels', fig.panels.length === 3, fig.panels.length);
check('arrow panel', fig.panels[1].arrow === true);
check('opts', fig.opts.cols === '2');
fig = api.parseFigure('table c start=0 index brackets');
check('header flags', fig.blocks[0].opts.index === 'true' && fig.blocks[0].opts.brackets === 'true' && fig.blocks[0].pos.join() === 'c');
fig = api.parseFigure('  stray\nbogus x');
check('errors reported', fig.errors.length === 2, JSON.stringify(fig.errors));

// labels
const w = (s) => api.typeset(s).w;
check('label width', w('x') > 0.4 && w('x') < 0.7, w('x'));
check('subscript narrower', w('x_1') < w('x1x'));
check('auto subscript', JSON.stringify(api.parseLabel('v1')).includes('"t":"s"'));
check('NIL small caps', JSON.stringify(api.parseLabel('NIL')).includes('"sc"'));
check('quoted = text', JSON.stringify(api.parseLabel('"ab"')).includes('"st":"r"'));
check('symbols', api.typeset('\\le \\infty \\nwarrow').w > 2);
check('frac', api.typeset('\\frac{n}{2}').asc > 0.6);
check('empty', api.typeset('').empty);

// every template renders without errors
for (const t of api.templates) {
  const r = R(t.source);
  check(`template ${t.name}`, !r.errors.length && r.width > 20 && r.height > 20 && !r.svg.includes('NaN'), JSON.stringify(r.errors));
}

// error tolerance: garbage never throws
for (const src of ['array\n  shade: x..y', 'table\n  arrow: nope', 'tree\n      a\n  b', 'graph\n  a -> ', 'graph layout=zzz\n  a -- b', 'list\n', 'chains\n  :', 'text', 'figure cols=0\narray\n  1']) {
  let ok = true;
  try { R(src); } catch (e) { ok = false; console.log(e); }
  check(`robust: ${JSON.stringify(src)}`, ok);
}

// tree layout: siblings never overlap
{
  const r = R('tree\n  1\n    2\n      4\n      5\n    3\n      6\n      7');
  const cs = [...r.svg.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g)].map((m) => m.slice(1).map(Number));
  let overlap = false;
  for (let i = 0; i < cs.length; i++) for (let j = i + 1; j < cs.length; j++) if (Math.hypot(cs[i][0] - cs[j][0], cs[i][1] - cs[j][1]) < cs[i][2] + cs[j][2]) overlap = true;
  check('tree no overlap', cs.length === 7 && !overlap);
}

// graph hits and position write-back
{
  const src = 'graph\n  a (0,0)\n  b\n  a -> b\n  b -> c';
  const r = R(src);
  check('graph hits', r.hits.length === 3 && r.hits.every((h) => h.block === 0));
  const pos = new Map(r.hits.map((h) => [h.id, [h.ux, h.uy]]));
  pos.set('a', [1.234, -2]);
  const out = api.setGraphPositions(src, 0, pos);
  check('a moved', /\n  a \(1\.23,-2\)/.test(out), out);
  check('b got coords', /\n  b \(-?[\d.]+,-?[\d.]+\)/.test(out), out);
  check('c declared', /\n  c \(-?[\d.]+,-?[\d.]+\)/.test(out), out);
  const r2 = R(out);
  check('manual after drag', r2.hits.find((h) => h.id === 'a').ux === 1.23);
  const at = api.setGraphPositions('graph\n  a at=(0,0) gray\n  a -- b', 0, new Map([['a', [2, 3]]]));
  check('at= replaced', at.includes('a at=(2,3) gray'), at);
}

// PNG source round trip (hand-made minimal PNG)
{
  const sig = [137, 80, 78, 71, 13, 10, 26, 10];
  const chunk = (type, data) => {
    const b = Buffer.alloc(12 + data.length);
    b.writeUInt32BE(data.length, 0); b.write(type, 4, 'ascii'); Buffer.from(data).copy(b, 8);
    return b;
  };
  const png = new Uint8Array(Buffer.concat([Buffer.from(sig), chunk('IHDR', new Array(13).fill(0)), chunk('IDAT', [1, 2, 3]), chunk('IEND', [])]));
  const src = 'tree\n  "中文 ok" right=-2';
  const once = api.pngWithSource(png, src, 2);
  const twice = api.pngWithSource(once, src + '\n', 2);
  check('png source', api.extractSource(once, 'png') === src);
  check('png source replaced', api.extractSource(twice, 'png') === `${src}\n` && twice.length === once.length + 1);
  const svg = api.renderFigure(src, {}, { embedSource: true }).svg;
  check('svg source', api.extractSource(new TextEncoder().encode(svg), 'svg') === src);
  check('no source', api.extractSource(png, 'png') === null);
}

// label spacing (regressions)
check('space in quoted label', w('a b') > w('ab') + 0.2);
check('space dropped by operators', Math.abs(w('a = b') - w('a=b')) < 1e-9);
check('log thin space', w('n \\log n') > w('nlog') + w('n') && Math.abs(w('n \\log n') - w('n\\log n') - 0.28) < 0.01);
check('italic correction', w('f:') > api.typeset('\\text{f:}').w - 0.2 && w('f:') > w('f') + 0.2);

// typo / range warnings
const msgs = (src) => R(src).errors.map((e) => e.msg).join(' | ');
check('unknown header option', /Unknown option "layot="/.test(msgs('graph layot=circle\n  a -- b')));
check('bad option value', /expected/.test(msgs('table grid=some\n  1')));
check('unknown directive', /Unknown directive "ptrs:"/.test(msgs('array A\n  1 2\n  ptrs: i=2')));
check('array range', /outside 1..2/.test(msgs('array A\n  1 2\n  ptr: i=5')));
check('ptr one past the end is fine', !msgs('array A\n  1 2\n  ptr: i=0 j=3\n  bar: 0 2'));
check('far ptr dropped', R('array A\n  1 2\n  ptr: j=40').width === R('array A\n  1 2').width);
check('far bar warned', /bar: 5/.test(msgs('array A\n  1 2\n  bar: 5')));
{
  const g = 'panel\narray\n  1\npanel\narray\n  1 2 3 4 5 6\npanel\narray\n  1 2 3 4 5 6\npanel\narray\n  1';
  const aligned = R('figure cols=2\n' + g);
  const packed = R('figure cols=2 packed\n' + g);
  check('aligned columns widen the grid', aligned.width > packed.width && !aligned.errors.length && !packed.errors.length);
  check('columns=packed same as flag', R('figure cols=2 columns=packed\n' + g).width === packed.width);
  check('stray figure word warned', /Unknown word "colss"/.test(msgs('figure colss\narray\n  1')));
  check('arrows in aligned grid', !R('figure cols=2\narray\n  1\narrow "a"\narray\n  2\narray\n  3 3 3\narrow\narray\n  4').errors.length);
}
{
  const svgOf = (src) => R(src).svg;
  check('n-1 graph node stays a circle', !/<ellipse/.test(svgOf('graph\n  a -- n-1')));
  check('n-1 tree node stays a circle', !/<ellipse/.test(svgOf('tree\n  n\n    n-1')));
  check('long label becomes ellipse', /<ellipse/.test(svgOf('graph\n  a -- b\n  b "a very long label"')));
  check('explicit circle kept', !/<ellipse/.test(svgOf('graph\n  a -- b\n  b "a very long label" circle')) && !/<ellipse/.test(svgOf('tree\n  "a very long label" circle')));
}
{
  const base = 'graph layout=line\n  0 -> 1 -> 2\n  0 -> 2';
  const up = R(base), down = R(base + ' below');
  check('line arc below differs', up.svg !== down.svg && !down.errors.length);
  check('line arc above is default for forward edges', R(base + ' above').svg === up.svg);
}
check('table range', /outside rows/.test(msgs('table\n  1 2\n  shade: (3,1)')));
check('tree flag typo', /Unknown word "blak"/.test(msgs('tree\n  1 blak')));
check('graph key typo', /Unknown edge option "bnd="/.test(msgs('graph\n  a -> b bnd=20')));
check('size clamp', /out of range/.test(msgs('figure size=0\narray\n  1')) && R('figure size=0\narray\n  1').width > 20);
check('colors are not typos', !msgs('tree\n  1 red\n    2 #abc thick').length);

// PNG display width from pHYs
{
  const sig = [137, 80, 78, 71, 13, 10, 26, 10];
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(600, 0); ihdr.writeUInt32BE(300, 4);
  const chunk = (type, data) => { const b = Buffer.alloc(12 + data.length); b.writeUInt32BE(data.length, 0); b.write(type, 4, 'ascii'); Buffer.from(data).copy(b, 8); return b; };
  const png = new Uint8Array(Buffer.concat([Buffer.from(sig), chunk('IHDR', ihdr), chunk('IEND', Buffer.alloc(0))]));
  check('css width 1x (no pHYs)', api.pngCssWidth(png) === 600);
  check('css width 2x', api.pngCssWidth(api.pngWithSource(png, 'x', 2)) === 300);
  check('scale read back', api.pngScale(png) === 1 && api.pngScale(api.pngWithSource(png, 'x', 4)) === 4);
  check('css width 3x', api.pngCssWidth(api.pngWithSource(png, 'x', 3)) === 200);
}

// ---- review round 3 ----
{
  const W = (src) => R(src).errors.map((e) => e.msg).join(' | ');
  const svgOf = (src) => R(src).svg;
  check('graph unknown directive is an error', /Unknown directive "groups:"/.test(W('graph\n  groups: a b\n  a -- b')));
  check('tree unknown directive is an error', /Unknown directive "levels:"/.test(W('tree\n  1\n  levels: 0 x')));
  check('quoted colon label is a node', !W('tree\n  "x:"\n    2'));
  check('inline comment', !W('array A // the input\n  1 2 // values\n  shade: 1 // first') && R('array A // c\n  1 2').width === R('array A\n  1 2').width);
  check('// inside quotes kept', R('text "a // b"').width > R('text "a"').width + 10);
  check('tree label@color', /fill="#000000"/.test(svgOf('tree\n  7@black')) && !/@/.test(svgOf('tree\n  7@black').replace(/<metadata[\s\S]*<\/metadata>/, '')));
  check('graph id@color', svgOf('graph\n  a@black -- b') === svgOf('graph\n  a black\n  a -- b'));
  check('tree shade directive', svgOf('tree\n  7\n    3\n  shade: 3 black') === svgOf('tree\n  7\n    3 black'));
  check('tree shade unknown label warns', /no node labelled "4"/.test(W('tree\n  7\n  shade: 4')));
  check('graph shade fills nodes', svgOf('graph\n  a -- b\n  shade: a black') === svgOf('graph\n  a black\n  a -- b'));
  check('graph color: alias', svgOf('graph\n  a -- b\n  color: a black') === svgOf('graph\n  a black\n  a -- b'));
  check('per-block size', R('tree size=30\n  1').width > R('tree\n  1').width * 1.5 && !W('array size=10\n  1'));
  check('numeric options checked', /gap=abc: expected a number/.test(W('figure gap=abc\narray\n  1')) && /unit=-5: must be at least 1/.test(W('graph unit=-5\n  a -- b')));
  check('edge option checks', /loop=up/.test(W('graph\n  a -> a loop=up')) && /bend=xx/.test(W('graph\n  a -> b bend=xx')));
  check('rank unknown node warns', /rank: unknown node "z"/.test(W('graph\n  a -> b\n  rank: a z')));
  check('ptr without index warns', /has no index/.test(W('array\n  1 2\n  ptr: i')) && /needs a number/.test(W('array\n  1 2\n  ptr: i=x')));
  check('ptr NaN not drawn', !/NaN/.test(svgOf('array\n  1 2\n  ptr: i=x')));
  check('level far below skipped', /below the deepest level/.test(W('tree\n  1\n  level: 5 x')) && !W('tree\n  1\n  level: 1 x'));
  check('unknown command warns', /Unknown command \\alpah/.test(W('array\n  \\alpah \\alpha \\log a\\\\b')) && !W('array\n  \\alpha \\frac{1}{2} \\cdots \\text{x}'));
  check('r too small warns', /too small/.test(W('tree r=3\n  10')) && /too small/.test(W('graph r=4\n  a -- b')) && !W('tree r=20\n  1'));
  check('NIL slash visible on dark list node', /stroke="#ffffff"/.test(svgOf('list L\n  1 2@black')));
  {
    const a = R('graph\n  a (0,0)\n  a -- b -- c -- d\n  b -- d');
    const pts = a.hits.map((h) => [h.x, h.y]);
    let minD = Infinity;
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) minD = Math.min(minD, Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]));
    check('partial coordinates do not pile up', minD > 25, `min distance ${minD}`);
  }
}

// theory-CS additions: symbols, accents, blackboard/calligraphic letters, bottom-up layers
{
  const syms = '\\vdash \\models \\top \\bot \\supseteq \\sqsubseteq \\prec \\preceq \\ll \\gg \\oplus \\otimes \\odot \\sqcup \\sqcap \\uplus \\setminus \\bullet \\lhd \\rhd \\Box \\Diamond \\blacksquare \\hookrightarrow \\leadsto \\Leftarrow \\Uparrow \\Downarrow \\triangleq \\coloneqq \\propto \\nmid';
  const r = R(`array\n  "${syms}"`);
  check('theory symbols are known', !r.errors.length, r.errors.map((e) => e.msg).join('; '));
  const acc = R('array\n  \\hat{x} \\tilde{y} \\vec{v} \\dot{x} \\ddot{q} "\\overrightarrow{AB}" "\\widehat{xyz}" \\mathbb{N} "\\mathcal{O}(n)"');
  check('accents and letter styles render cleanly', !acc.errors.length && !acc.empty, acc.errors.map((e) => e.msg).join('; '));
  const b = api.typeset('\\mathbb{R}');
  check('\\mathbb maps to double-struck', b.items.some((it) => it.k === 't' && it.text === 'ℝ'));
  const up = R('graph layout=layered dir=up\n  a -> b').hits;
  check('dir=up puts sources at the bottom', up[0].y > up[1].y, JSON.stringify(up.map((h) => h.y)));
  const left = R('graph layout=layered dir=left\n  a -> b').hits;
  check('dir=left puts sources on the right', left[0].x > left[1].x, JSON.stringify(left.map((h) => h.x)));
  const theory = R(require('fs').readFileSync(require('path').join(__dirname, '..', 'docs', 'theory.fig'), 'utf8'));
  check('theory showcase renders cleanly', !theory.errors.length, theory.errors.map((e) => `${e.line}: ${e.msg}`).join('; '));
}

// ---- 1.1: links, plot, seq, timeline, sets ----
/** Lay out the first block of `src` alone; labels drawn are recorded with their centres. */
const L = (src) => {
  const f = api.parseFigure(src);
  const errors = [...f.errors];
  const b = f.blocks[0];
  const box = api.LAYOUTS[b.kind](b, { size: 16, lw: 1, fills: { array: 'white', table: 'white', tree: 'white', graph: 'white', list: 'light' } }, errors);
  const svg = new api.SVG();
  const labels = [];
  const orig = svg.label.bind(svg);
  svg.label = (text, x, y, ...rest) => { labels.push({ text, x, y }); return orig(text, x, y, ...rest); };
  box.draw(svg, 0, 0, null);
  // back to layout coordinates (the ones anchors use)
  const [sx, sy] = box.shift || [0, 0];
  for (const l of labels) { l.x -= sx; l.y -= sy; }
  return { box, errors, labels, svg: svg.toString ? svg.toString(box.w, box.h, 0) : '' };
};
const warns = (r) => r.errors.map((e) => e.msg).join('; ');
const near = (a, b, eps = 1e-6) => Math.abs(a - b) < eps;

// headers, line breaks and captions as models write them
{
  const t = L('table\n  cols: BC 00 01\n  rows: A 0 1\n  0 1\n  1 0');
  const at = (x) => t.labels.filter((l) => l.text === x);
  check('a row header too many names the rows', at('A').length === 1 && at('A')[0].y < 0 && at('BC')[0].y < at('A')[0].y && at('1').some((l) => l.x < 0 && l.y > 28), JSON.stringify(t.labels));
  const plain = L('table\n  rows: 0 1\n  5');
  check('numbers alone are no name', plain.labels.some((l) => l.text === '0' && l.y > 0));
  const lines = (x) => { const b = api.typeset(x); return b.asc + b.desc; };
  check('line break inside braces', lines('{a \\\\ b}') > 1.5 && lines('\\text{a \\\\ b}') > 1.5 && lines('{a \\\\ b}') === lines('a \\\\ b'));
  check('no break inside a fraction', lines('\\frac{a \\\\ b}{c}') < 2.5);
  const sub = (x) => JSON.stringify(api.parseLabel(x, 'text')).includes('"t":"s"');
  check('a variable in a caption gets its subscript', sub('M_1') && sub('(a) K_{2,3}') && !sub('S_idle') && !sub('my_var') && !sub('a_bc'));
}

// braces along nodes, columns and rows; outlines; notes out of the way of edges
{
  const g = L('graph\n  a (0,1) stroke=red\n  b (1,1)\n  c (0.5,-1)\n  span: a b -> c "k"');
  check('span in a graph', !warns(g) && g.labels.some((l) => l.text === 'k') && /<path d="M[^"]*Q[^"]*Q/.test(g.svg) && /Z" fill/.test(g.svg), warns(g) + g.svg.length);
  check('coloured outline keeps the node white', /fill="#ffffff" stroke="#(?!000)[0-9a-f]{6}"/.test(g.svg));
  check('coloured outline in a tree', /fill="#ffffff" stroke="#(?!000)[0-9a-f]{6}"/.test(L('tree\n  1 stroke=blue').svg));
  const t = L('table\n  cols: Bx 00 01 11 10\n  rows: A 0 1\n  0 1 1 0\n  1 0 0 1\n  span: 3..4 B above\n  span: 2..3 x\n  span: row=2 Q');
  const at = (x) => t.labels.find((l) => l.text === x);
  check('spans of a table', !warns(t) && at('B').y < -28 && at('x').y > 56 && at('Q').x < 0 && at('Q').y > 28, `${warns(t)} ${JSON.stringify(['B', 'x', 'Q'].map(at))}`);
  check('span outside the table warns', /columns run from 1 to 4/.test(warns(L('table\n  0 1 1 0\n  span: 3..5 {B}'))));
  const loop = L('graph\n  v (0,0) "" point above=a\n  v -> v loop=above');
  check('a note makes room for a loop', Math.abs(loop.labels.find((l) => l.text === 'a').x) > 5, JSON.stringify(loop.labels));
}

// \( \) as math delimiters; the backslash drawn for a corner's slanted line
{
  const glyphs = (x) => (L(`graph\n  a\npanel ${x}`).svg.match(/<(?:path|use|text)\b/g) || []).length;
  check('\\( \\) work like $', glyphs('\\(G_1\\)') === glyphs('$G_1$'), `${glyphs('\\(G_1\\)')} ${glyphs('$G_1$')}`);
  const k = L('table\n  cols: "Bx \\backslash" 00 01\n  rows: A 0 1\n  0 1\n  1 0');
  check('corner drops a written backslash', k.labels.some((l) => l.text === 'Bx'), JSON.stringify(k.labels.map((l) => l.text)));
}

// highlight is another name of hl
{
  const g = L('graph\n  a (0,0)\n  b (2,0)\n  a -> b "0/0" highlight\n  b -> a "1/1" bend=20 highlight=orange');
  check('highlight works like hl', !warns(g) && !g.labels.some((l) => /highlight/.test(l.text)) && g.svg.length > L('graph\n  a (0,0)\n  b (2,0)\n  a -> b "0/0"\n  b -> a "1/1" bend=20').svg.length && g.labels.some((l) => l.text === '0/0'), `${warns(g)} ${JSON.stringify(g.labels.map((l) => l.text))}`);
}

// edge labels keep clear of each other and of curved edges
{
  const g = L('graph\n  A (0,0)\n  B (2,0)\n  C (4,0)\n  D (6,0)\n  A -> B p\n  B -> C q\n  C -> C r loop=above\n  B -> A s bend=-25\n  D -> B t bend=-25\n  D -> A u bend=-40');
  const tags = g.labels.filter((l) => /^[p-u]$/.test(l.text));
  check('edge labels do not lie on each other', tags.length === 6 && tags.every((a) => tags.every((b) => a === b || Math.hypot(a.x - b.x, a.y - b.y) > 9)), JSON.stringify(tags));
  const p = tags.find((l) => l.text === 'p'); const q = tags.find((l) => l.text === 'q');
  check('beside a bent edge on its side, the other one is straight', near(p.y, q.y), `${p.y} ${q.y}`);
}

// links
{
  const f = api.parseFigure('array P id=P\n  1 2\nlist L\n  a b\nlink P[1] -> L[2] "next"\nlink\n  P[2] -> L[1] dashed');
  check('link lines are not panels or blocks', f.panels.length === 1 && f.blocks.length === 2 && f.links.length === 2, `${f.panels.length} ${f.blocks.length} ${f.links.length}`);
  const spec = api.parseLinkSpec('T[1,2]->T.x[3] "a b" bend=20 dashed red');
  check('link spec parses', spec.from === 'T[1,2]' && spec.to === 'T.x[3]' && spec.arrow === '->' && spec.label === 'a b' && spec.opts.bend === '20' && spec.flags.has('dashed') && spec.flags.has('red'), JSON.stringify(spec));
  check('arrows inside brackets stay put', api.parseLinkSpec('A[x->y] <- B').to === 'B');
  check('bad link spec is an error', !!api.parseLinkSpec('A B').error);
  const rect = { kind: 'rect', cx: 0, cy: 0, hw: 10, hh: 5 };
  const pb = api.shapeBoundary(rect, 100, 0);
  check('rect boundary', near(pb[0], 10) && near(pb[1], 0), pb);
  const pc = api.shapeBoundary(rect, 100, 100);
  check('rect boundary at a corner side', near(pc[0], 5) && near(pc[1], 5), pc);
  const pe = api.shapeBoundary({ kind: 'ellipse', cx: 0, cy: 0, hw: 10, hh: 5 }, 0, -50);
  check('ellipse boundary', near(pe[0], 0) && near(pe[1], -5), pe);
  const ok = R('figure cols=2\npanel\narray P\n  1 2 3\npanel\nlist L\n  a b c\nlink P[1] -> L[2] "next"\nlink P -> L');
  check('links resolve cleanly', !ok.errors.length, warns(ok));
  const plain = R('figure cols=2\npanel\narray P\n  1 2 3\npanel\nlist L\n  a b c');
  check('links add paths', (ok.svg.match(/<path/g) || []).length > (plain.svg.match(/<path/g) || []).length);
  const bad = R('array P\n  1 2\nlink P[9] -> Q[1]\nlink X -> P');
  check('unknown link targets warn', bad.errors.length === 3 && bad.errors.every((e) => e.warn), warns(bad));
  check('unknown block lists the names', /named blocks: P/.test(warns(bad)), warns(bad));
  const grow = R('array P\n  1 2\nlink P[1] -> P[2] bend=80 "far above"');
  const base = R('array P\n  1 2');
  check('links grow the canvas', grow.height > base.height, `${grow.height} vs ${base.height}`);
  const many = R('table T id=T\n  1 2\n  3 4\ntree B id=B\n  [3 7]\n    [1 2]\n    [5]\n    [9]\ngraph G id=G\n  a -> b\nchains H id=H\n  0: x y\nlink\n  T[1,1] -> T[2,2]\n  B[5] -> B[9] dashed\n  G.a -> H[0]\n  H[0,2] -> T[1,2] route=hv');
  check('links reach table cells, B-tree keys, graph nodes, chains', !many.errors.length, warns(many));
}

// plot: expression evaluator
{
  const ev = (src, x) => api.compileExpr(src)(x);
  check('n lg n', near(ev('n \\lg n', 8), 24));
  check('n log n (log = lg)', near(ev('n log n', 8), 24));
  check('2^n', near(ev('2^n', 5), 32));
  check('-n^2 is -(n^2)', near(ev('-n^2', 3), -9));
  check('\\frac{n}{2}', near(ev('\\frac{n}{2}', 7), 3.5));
  check('implicit product 2n', near(ev('2n', 4), 8));
  check('n! via gamma', near(ev('n!', 5), 120, 1e-6), ev('n!', 5));
  check('functions without parentheses', near(ev('\\sqrt n', 16), 4) && near(ev('sin(0)', 0), 0));
  check('n^{1/2}', near(ev('n^{1/2}', 9), 3));
  check('2^2^3 is right-associative', near(ev('2^2^3', 0), 256));
  check('x and t also work', near(ev('x^2', 3), 9) && near(ev('3t', 2), 6));
  let threw = false;
  try { api.compileExpr('n + * 2'); } catch (e) { threw = true; }
  check('bad expression throws', threw);
  threw = false;
  try { api.compileExpr('foo(n)'); } catch (e) { threw = true; }
  check('unknown function throws', threw);
}

// plot: layout
{
  const r = R('plot x=1..8\n  n\n  n^2 "quadratic" dashed\n  \\lg n');
  check('plot renders cleanly', !r.errors.length && !r.empty, warns(r));
  const lab = L('plot x=1..8\n  n\n  n^2\n  \\lg n').labels.map((l) => l.text);
  check('every curve is labelled', ['n', 'n^2', '\\lg n'].every((t) => lab.includes(t)), lab.join('|'));
  const auto = L('plot x=0..4\n  n^2').labels.map((l) => l.text);
  check('auto y range covers the curve', auto.includes('20') && !auto.includes('40'), auto.join('|'));
  const bad = R('plot\n  n +* 2');
  check('bad expression warns with the line', bad.errors.length === 1 && bad.errors[0].line === 2, warns(bad));
  const ext = R('plot\n  bars: 1 2 3\n  points: (1,1) (2,4)\n  vline: 2 n_0\n  hline: 3 c dotted');
  check('bars, points and reference lines', !ext.errors.length && /stroke-dasharray/.test(ext.svg) && (ext.svg.match(/<rect/g) || []).length >= 3, warns(ext));
  const v = L('plot x=0..10 ticks=none\n  n\n  vline: 4 n_0');
  check('vline is labelled', v.labels.some((l) => l.text === 'n_0'));
  check('ticks=none drops tick labels', !v.labels.some((l) => l.text === '2'), v.labels.map((l) => l.text).join('|'));
  const xt = L('plot x=0..4 y=0..100\n  n\n  xticks: 1 2:n_0').labels.map((l) => l.text);
  check('xticks with labels', xt.includes('n_0') && xt.includes('1') && !xt.includes('3'), xt.join('|'));
  const rng = R('plot x=abc\n  n');
  check('bad range warns', rng.errors.some((e) => /x=abc/.test(e.msg)), warns(rng));
}

// seq
{
  const s = L('seq\n  C "client"\n  S "server"\n  C -> S "SYN" delay=1\n  S --> C "ACK"\n  C -> C "retry"\n  S * "crash"');
  check('seq renders cleanly', !s.errors.length, warns(s));
  const a = s.box.anchors;
  check('actors in declaration order', a.get('C').cx < a.get('S').cx);
  check('actor labels drawn', ['client', 'server', 'SYN', 'ACK', 'retry', 'crash'].every((t) => s.labels.some((l) => l.text === t)), s.labels.map((l) => l.text).join('|'));
  const auto = L('seq\n  A -> B\n  B -> C').box.anchors;
  check('actors created on first use', auto.has('A') && auto.has('B') && auto.has('C') && auto.get('B').cx < auto.get('C').cx);
  const flat = L('seq\n  A -> B "m"');
  const slant = L('seq\n  A -> B "m" delay=1');
  check('delay slants the arrow (taller diagram)', slant.box.h > flat.box.h, `${slant.box.h} vs ${flat.box.h}`);
  const right = L('seq dir=right\n  P -> Q\n  Q -> R');
  check('dir=right: actors stacked vertically', right.box.anchors.get('P').cy < right.box.anchors.get('Q').cy && right.box.anchors.get('Q').cy < right.box.anchors.get('R').cy);
  check('dir=right: wider than tall for long runs', L('seq dir=right\n  P -> Q\n  Q -> P\n  P -> Q\n  Q -> P').box.w > right.box.w);
  const both = R('seq\n  A <-> B\n  A <- B\n  A -> B lost red');
  check('both-way, reversed and lost messages', !both.errors.length, warns(both));
  const bad = R('seq\n  A -> B wat=1\n  A B C D');
  check('seq bad lines warn', bad.errors.length === 2, warns(bad));
  check('seq in a figure has an anchor for links', !R('seq id=S\n  A -> B\narray X\n  1\nlink S.A -> X[1]').errors.length);
}

// timeline
{
  const t = L('timeline\n  a 0..3\n  b 2..5 "x"\n  a 6..8\n  d 9 "due"');
  check('timeline renders cleanly', !t.errors.length, warns(t));
  const names = t.labels.filter((l) => ['a', 'b', 'd'].includes(l.text));
  check('repeated names share a row', names.length === 3, names.map((l) => l.text).join('|'));
  const ya = names.find((l) => l.text === 'a').y;
  const yb = names.find((l) => l.text === 'b').y;
  check('rows go down in order', ya < yb);
  check('point event labelled', t.labels.some((l) => l.text === 'due'));
  const g = L('timeline gantt\n  P_1 0..24\n  P_2 24..27\n  P_3 27..30');
  const ticks = g.labels.map((l) => l.text);
  check('gantt ticks at every boundary', ['0', '24', '27', '30'].every((v) => ticks.includes(v)) && !ticks.includes('10'), ticks.join('|'));
  check('gantt names inside the bars', ['P_1', 'P_2', 'P_3'].every((v) => ticks.includes(v)));
  check('gantt is one row', g.box.h < t.box.h);
  const rev = R('timeline\n  a 5..2');
  check('reversed range warns', rev.errors.length === 1 && rev.errors[0].warn && /backwards/.test(rev.errors[0].msg), warns(rev));
  const cut = R('timeline to=3\n  a 0..5');
  check('interval past to= warns', cut.errors.some((e) => /outside/.test(e.msg)), warns(cut));
  const mk = L('timeline\n  a 0..4\n  mark: 2 t');
  check('mark is labelled', mk.labels.some((l) => l.text === 't') && /stroke-dasharray/.test(mk.svg));
}

// sets
{
  const f = api.compileSetFormula;
  const ids = ['A', 'B', 'C'];
  const m = (a, b, c) => ({ A: a, B: b, C: c });
  check('A-B', f('A-B', ids)(m(1, 0, 0)) && !f('A-B', ids)(m(1, 1, 0)));
  check('A&B|C precedence', f('A&B|C', ids)(m(0, 0, 1)) && !f('A&B|C', ids)(m(1, 0, 0)));
  check('complement forms', f("A'", ids)(m(0, 1, 0)) && f('~A', ids)(m(0, 0, 0)) && !f('!A', ids)(m(1, 0, 0)));
  check('TeX operators', f('A \\cap (B \\cup C)', ids)(m(1, 0, 1)) && !f('A \\setminus B', ids)(m(1, 1, 0)));
  check('U is everything', f('U-A', ids)(m(0, 1, 0)) && !f('U-A', ids)(m(1, 0, 0)));
  let threw = false;
  try { f('A&D', ids); } catch (e) { threw = /no set called "D"/.test(e.message); }
  check('unknown set in formula throws', threw);

  const v2 = L('sets\n  A\n  B');
  const A = v2.box.anchors.get('A');
  const B = v2.box.anchors.get('B');
  check('two-set venn: side by side, overlapping', near(A.cy, B.cy) && A.cx < B.cx && B.cx - A.cx < A.hw + B.hw);
  const v3 = L('sets\n  A\n  B\n  C').box.anchors;
  check('three-set venn: C below', v3.get('C').cy > v3.get('A').cy && near(v3.get('A').cy, v3.get('B').cy));
  const sh = R('sets universe\n  A\n  B\n  shade: A-B');
  check('shading uses a clip path and a mask', /<clipPath/.test(sh.svg) && /<mask/.test(sh.svg) && /<defs>/.test(sh.svg), sh.svg.slice(0, 200));
  const two = R('figure cols=2\npanel\nsets\n  A\n  B\n  shade: A&B\npanel\nsets\n  A\n  B\n  shade: A&B');
  const idsUsed = [...two.svg.matchAll(/<clipPath id="([^"]+)"/g)].map((x) => x[1]);
  check('clip ids are unique across blocks', idsUsed.length >= 4 && new Set(idsUsed).size === idsUsed.length, idsUsed.join(' '));
  const el = L('sets\n  A\n  B\n  C\n  in: A&B&C x\n  in: A-B-C y');
  const ins = (q, p) => ((p.x - q.cx) / q.hw) ** 2 + ((p.y - q.cy) / q.hh) ** 2 < 1;
  const an = el.box.anchors;
  const x = el.labels.find((l) => l.text === 'x');
  const y = el.labels.find((l) => l.text === 'y');
  check('in: puts x inside A, B and C', x && ins(an.get('A'), x) && ins(an.get('B'), x) && ins(an.get('C'), x));
  check('in: puts y in A only', y && ins(an.get('A'), y) && !ins(an.get('B'), y) && !ins(an.get('C'), y));
  const empty = R('sets nested\n  A\n  B\n  in: B-A z');
  check('empty region warns', empty.errors.some((e) => /empty/.test(e.msg)), warns(empty));
  const unk = R('sets\n  A\n  shade: A&Q');
  check('unknown set warns', unk.errors.some((e) => /no set called "Q"/.test(e.msg)), warns(unk));
  const nest = L('sets nested\n  EXP\n  PSPACE\n  NP\n  P').box.anchors;
  const inside = (o, i) => i.cx - i.hw >= o.cx - o.hw && i.cx + i.hw <= o.cx + o.hw && i.cy - i.hh >= o.cy - o.hh && i.cy + i.hh <= o.cy + o.hh;
  check('nested sets contain each other', inside(nest.get('EXP'), nest.get('PSPACE')) && inside(nest.get('PSPACE'), nest.get('NP')) && inside(nest.get('NP'), nest.get('P')));
  const man = L('sets layout=manual\n  NP (-0.6,0) rx=1.4 ry=1\n  coNP (0.6,0) rx=1.4 ry=1');
  const np = man.labels.find((l) => l.text === 'NP');
  check('manual: overlapping set label moves into its own part', np && !ins(man.box.anchors.get('coNP'), np), JSON.stringify(np));
  const many = R('sets\n  A\n  B\n  C\n  D');
  check('more than three venn sets warns', many.errors.some((e) => /1–3 sets/.test(e.msg)), warns(many));
  const nopos = R('sets layout=manual\n  A');
  check('manual set without a position warns', nopos.errors.some((e) => /no \(x,y\)/.test(e.msg)), warns(nopos));
}

{
  const more = R(require('fs').readFileSync(require('path').join(__dirname, '..', 'docs', 'more.fig'), 'utf8'));
  check('1.1 showcase renders cleanly', !more.errors.length, more.errors.map((e) => `${e.line}: ${e.msg}`).join('; '));
}

// Hasse diagrams and symmetric layered layouts (1.1.1)
{
  const A = (src) => L(src).box.anchors;
  const m3 = A('graph hasse\n  0 < x < 1\n  0 < y < 1\n  0 < z < 1');
  check('hasse: bottom-up by default', m3.get('0').cy > m3.get('x').cy && m3.get('x').cy > m3.get('1').cy);
  check('hasse: M3 is a symmetric diamond', near(m3.get('0').cx, m3.get('1').cx, 0.01) && near(m3.get('y').cx, m3.get('0').cx, 0.01) && near(m3.get('x').cx + m3.get('z').cx, 2 * m3.get('y').cx, 0.01),
    ['0', 'x', 'y', 'z', '1'].map((k) => m3.get(k).cx.toFixed(1)).join(' '));
  const n5 = A('graph hasse\n  0 < a < b < 1\n  0 < c < 1');
  check('hasse: N5 has 0 under 1', Math.abs(n5.get('0').cx - n5.get('1').cx) < 12, `${n5.get('0').cx} ${n5.get('1').cx}`);
  const chainSym = A('graph hasse\n  p1 < p2 < p3 < p5\n  p2 < p4 < p5');
  check('hasse: lone chain nodes centred', near(chainSym.get('p1').cx, chainSym.get('p5').cx, 0.01) && near(chainSym.get('p2').cx, chainSym.get('p5').cx, 0.01));
  const ng = A('graph hasse\n  a < b < c < d\n  a < e < d\n  f < d');
  check('hasse: a minimal element sits just under its cover', near(ng.get('f').cy, ng.get('c').cy, 0.01), `${ng.get('f').cy} vs ${ng.get('c').cy}`);
  const full = R('graph hasse\n  1 < 2 < 4\n  1 < 4\n  1 < 3');
  const covers = R('graph hasse\n  1 < 2 < 4\n  1 < 3');
  check('hasse: transitive edges are left out', full.svg === covers.svg && !full.errors.length, warns(full));
  const arrows = R('graph hasse\n  1 -> 2 -> 4\n  1 -> 3');
  check('hasse: -> draws plain lines', arrows.svg === covers.svg);
  const gt = R('graph hasse\n  1\n  2\n  4\n  3\n  2 > 1\n  4 > 2\n  3 > 1');
  check('hasse: > is the same order reversed', gt.svg === R('graph hasse\n  1\n  2\n  4\n  3\n  1 < 2 < 4\n  1 < 3').svg);
  const dup = R('graph hasse\n  1 < 2\n  1 < 2\n  1 -- 2');
  check('hasse: repeated pairs drawn once', dup.svg === R('graph hasse\n  1 < 2').svg);
  const cyc = R('graph hasse\n  a < b < c < a');
  check('hasse: a cycle warns', cyc.errors.some((e) => /cycle/.test(e.msg) && e.warn), warns(cyc));
  const self = R('graph hasse\n  a < a\n  a < b');
  check('hasse: a ≤ a warns', self.errors.some((e) => /always true/.test(e.msg)), warns(self));
  check('hasse: labels without circles by default', !/<circle/.test(covers.svg));
  check('hasse: shape= still works', /<circle/.test(R('graph hasse shape=point\n  a < b').svg));
  const plain = R('graph\n  a < b');
  check('< in a plain graph draws no arrow head', plain.svg === R('graph\n  a -- b').svg);
  const pow = A('graph hasse\n  e < a < ab < abc\n  e < b < bc < abc\n  e < c < ac < abc\n  a < ac\n  b < ab\n  c < bc');
  check('hasse: Boolean lattice symmetric', near(pow.get('e').cx, pow.get('abc').cx, 0.01) && near(pow.get('b').cx, pow.get('e').cx, 0.5),
    ['e', 'a', 'b', 'c', 'abc'].map((k) => pow.get(k).cx.toFixed(1)).join(' '));
  const sym = A('graph layout=layered\n  r -> a\n  r -> b\n  a -> c\n  b -> c');
  check('layered: diamond DAG is symmetric', near(sym.get('r').cx, sym.get('c').cx, 0.01) && near(sym.get('a').cx + sym.get('b').cx, 2 * sym.get('r').cx, 0.01));
}

// highlight bands, curves, wavy edges, sets as linked lists
{
  const clean = (name, src, re, n) => {
    const r = R(src);
    const hits = (r.svg.match(re) || []).length;
    check(name, !r.errors.length && hits === n, `${hits} hits; ${r.errors.map((e) => e.msg).join('; ')}`);
    return r;
  };
  const band = /stroke="#[0-9a-fA-F]+" stroke-width="(?:[6-9]|1\d)(?:\.\d+)?"/g;
  clean('hl draws a band under an edge', 'graph\n  a (0,0)\n  b (2,0)\n  c (4,0)\n  a -> b 4 hl=gray\n  b -> c', band, 1);
  clean('no band without hl', 'graph\n  a (0,0)\n  b (2,0)\n  a -> b 4', band, 0);
  clean('hl on a tree child', 'tree\n  1\n    2 hl\n    3', band, 1);
  check('hl with an unknown colour is reported', R('graph\n  a -> b hl=foo').errors.length === 1);
  check('a curve needs two points', R('graph\n  a (0,0)\n  curve: (0,1)').errors.some((e) => /at least 2 points/.test(e.msg)));
  check('a curve takes its label in several ways', ['"p"', 'above="p"', '"p" below'].every((l) => {
    const r = R(`graph\n  a (0,0)\n  curve: (0,1) (1,2) (2,1) -> ${l}`);
    return !r.errors.length && r.svg === R('graph\n  a (0,0)\n  curve: (0,1) (1,2) (2,1) -> "p"').svg;
  }));
  check('a wavy edge is not a straight one', !R('graph\n  a (0,0)\n  b (3,0)\n  a -> b wavy "p"').errors.length
    && R('graph\n  a (0,0)\n  b (3,0)\n  a -> b wavy').svg.length > R('graph\n  a (0,0)\n  b (3,0)\n  a -> b').svg.length + 500);
  check('a linked-list set renders', !R('list S_1 set\n  f g d').errors.length);
}

// the preview is shielded from theme rules like `svg * { rx: 0 }` (LaTeX theme)
{
  const css = require('fs').readFileSync(require('path').join(__dirname, '..', 'styles.css'), 'utf8');
  const panel = require('fs').readFileSync(require('path').join(__dirname, '..', 'src', 'panel.js'), 'utf8');
  check('preview SVG ignores theme rules', /this\.canvas = .*attachShadow/.test(panel) && /this\.canvas\.replaceChildren\(svg\)/.test(panel));
  check('reference code sets its own colours', /\.fs-help code \{[^}]*color: var\(--text-normal\)[^}]*background-color/.test(css));
}

// every example in the syntax reference renders cleanly, and both languages are filled in
for (const sec of api.help) {
  check(`help ${sec.id} has both languages`, sec.title.en && sec.title.zh && sec.items.every((it) => (it.p ? it.p.en && it.p.zh : it.ref ? it.ref.every(([, d]) => d.en && d.zh) : it.note ? it.note.en && it.note.zh : true)));
  for (const it of sec.items) if (it.ex) {
    const r = R(it.ex);
    check(`help example (${sec.id}: ${it.note.en}) renders cleanly`, !r.errors.length && !r.empty, r.errors.map((e) => `${e.line}: ${e.msg}`).join('; '));
  }
}

// plain-text reference for other plugins
const ref = api.helpText('en');
check('helpText lists every section', api.help.every((sec) => ref.includes(`## ${sec.title.en}`)));
check('helpText has every example', api.help.every((sec) => sec.items.every((it) => !it.ex || ref.includes(it.ex.split('\n')[0]))));
check('helpText has no backticks', !ref.includes('`'));
check('helpText zh', api.helpText('zh').includes('## 基础'));

// SVG → PNG export of saved figures: size comes from the file itself
{
  const res = api.renderFigure('list\n  1 2 3', {}, { embedSource: true });
  const size = api.svgSize(`<?xml version="1.0" encoding="UTF-8"?>\n${res.svg}`);
  check('svgSize of a figure', size && Math.abs(size.width - res.width) < 0.01 && Math.abs(size.height - res.height) < 0.01, JSON.stringify(size));
  check('svgSize viewBox only', JSON.stringify(api.svgSize('<svg viewBox="0 0 120 40">')) === '{"width":120,"height":40}');
  check('svgSize width + viewBox', JSON.stringify(api.svgSize('<svg width="60px" viewBox="0 0 120 40">')) === '{"width":60,"height":20}');
  check('svgSize percent → viewBox', JSON.stringify(api.svgSize("<svg width='100%' height='100%' viewBox='0,0,30,10'>")) === '{"width":30,"height":10}');
  check('svgSize none', api.svgSize('<svg xmlns="http://www.w3.org/2000/svg">') === null);
}

// words that are also names on Object.prototype are ordinary words
for (const src of ['array\n  1@constructor 2\n  shade: 1 constructor', 'graph\n  a constructor\n  a -> b color=constructor', 'figure background=constructor\narray\n  1', 'plot\n  constructor', 'text \\constructor']) {
  const r = R(src);
  check(`prototype word: ${src.split('\n')[0]}`, !/undefined|function|\[object/.test(r.svg), r.svg.match(/.{20}(undefined|function|\[object)/));
}
{
  check('hex colours have 3, 4, 6 or 8 digits', !api.renderFigure('array\n  1@#12345').svg.includes('fill="#12345"') && api.renderFigure('array\n  1@#123456').svg.includes('fill="#123456"'));
  check('background colour word', R('figure background=light\narray\n  1').svg.includes('fill="#e6e6e6"'));
  check('background CSS name', R('figure background=ivory\narray\n  1').svg.includes('fill="ivory"'));
  const bad = R('figure background="x\'<y"\narray\n  1');
  check('bad background is reported', bad.errors.some((e) => /background/.test(e.msg)) && bad.svg.includes('height="' + bad.height + '" fill="#ffffff"'));
  check('background=none is transparent', !/<rect x="0" y="0"/.test(R('figure background=none\narray\n  1').svg));
  check('option values ignore case', R('tree shape=Box\n  a\n    b').svg === R('tree shape=box\n  a\n    b').svg);
  check('sets unit=0 falls back', !R('sets unit=0\n  A\n  B').svg.includes('NaN'));
  const zh = R('sets\n  甲\n  乙\n  shade: 甲&乙\n  shade: 甲-乙 light');
  check('set names in Chinese work in formulas', !zh.errors.length, JSON.stringify(zh.errors));
  const ids = [...zh.svg.matchAll(/<clipPath id="([^"]+)"/g)].map((m) => m[1]);
  check('clip ids are unique', ids.length === 3 && new Set(ids).size === ids.length, ids.join());
}

// an arrow inside an option value is text, not an edge
{
  const edge = R('graph\n  a (0,0)\n  b (2,0)\n  a -> b label="x->y"');
  check('edge label with an arrow', !edge.errors.length && edge.hits.length === 2, JSON.stringify(edge.hits.map((h) => h.id)));
  const node = R('graph\n  a (0,0) above="p--q"\n  b (2,0)');
  check('node note with dashes', !node.errors.length && node.hits.length === 2);
  check('edges without spaces still split', R('graph\n  a->b--c').hits.length === 3);
}

// dragging nodes rewrites only the coordinate
{
  const move = (src, id = 'a') => api.setGraphPositions(src, 0, new Map([[id, [3, 4]]]));
  check('move: quoted id', move('graph\n  "a b" red', 'a b') === 'graph\n  "a b" (3,4) red', move('graph\n  "a b" red', 'a b'));
  check('move: undeclared quoted id', move('graph\n  "c d" -> e', 'c d') === 'graph\n  "c d" (3,4)\n  "c d" -> e', move('graph\n  "c d" -> e', 'c d'));
  check('move: coordinate in the label stays', move('graph\n  a "p (1,2) q" (5, 6)') === 'graph\n  a "p (1,2) q" (3,4)');
  check('move: coordinate in a comment stays', move('graph\n  a // was (1,2)') === 'graph\n  a (3,4) // was (1,2)', move('graph\n  a // was (1,2)'));
  check('move: at=', move('graph\n  a at=(1, 2) red') === 'graph\n  a at=(3,4) red');
}

// huge ranges and tiny steps cost nothing
{
  const t0 = Date.now();
  R('array\n  1 2\n  shade: 1..900000000');
  R('list\n  1 2\n  shade: 1..900000000');
  R('table\n  1 2\n  shade: (1..90000000,1..900000)');
  R('timeline ticks=0.0000001\n  A 0..1000');
  R('timeline ticks=1\n  A 100000000000000000..100000000000000100');
  R('plot x=100000000000000000..100000000000000100\n  x');
  check('huge ranges do not freeze', Date.now() - t0 < 2000, `${Date.now() - t0} ms`);
  check('shade order: the last one wins', R('array\n  1 2 3\n  shade: 1..3 red\n  shade: 2 blue').svg.split('#c8202f').length === 3);
}

// emoji and stray characters
{
  const svg = R('array\n  😀 👨‍👩‍👧 "a👍🏽b"').svg;
  check('emoji stay whole', ['>😀<', '>👨‍👩‍👧<', '>👍🏽<'].every((t) => svg.includes(t)) && !/\p{Cs}/u.test(svg));
  check('control characters are dropped', !/[\u0000-\u0008]/.test(api.renderFigure('text a\u0001b', {}, { embedSource: true }).svg));
}

// embeds in notes
{
  const { embedWithWidth: w, rewriteWidths, EMBED_RE } = api;
  check('width: wikilink from Obsidian', w('![[f.png]]', '300', 'f') === '![[f.png|300]]' && w('[[f.png]]', '300', 'f') === '![[f.png|300]]');
  check('width: Markdown link', w('![](a/f%20(1).png)', '300', 'f') === '![f|300](a/f%20(1).png)');
  check('width: none', w('[[f.png]]', '', 'f') === '![[f.png]]');
  const targets = (s) => [...s.matchAll(EMBED_RE)].map((m) => m[1] || m[5] || m[6]);
  check('embeds: tables, parentheses, <…>', targets('| ![[a.png\\|300]] | ![x](b(1).png) | ![[c.png#p|2]] ![](<d e.png>) |').join() === 'a.png,b(1).png,c.png,d e.png', targets('| ![[a.png\\|300]] | ![x](b(1).png) |').join());
  const re = (s) => rewriteWidths(s, (t) => t === 'a (1).png', 300, 360);
  check('widths follow the figure', re('![[a (1).png\\|300]] ![[a (1).png|300]] ![x|300](a%20(1).png) ![x|300](<a (1).png>)')
    === '![[a (1).png\\|360]] ![[a (1).png|360]] ![x|360](a%20(1).png) ![x|360](<a (1).png>)');
  check('widths of the user stay', re('![[a (1).png|200]] ![[b.png|300]]') === '![[a (1).png|200]] ![[b.png|300]]');
}

// completion
{
  const { completionsAt } = api;
  /** `|` marks the caret. */
  const at = (text, opts) => { const c = text.indexOf('|'); return completionsAt(text.slice(0, c) + text.slice(c + 1), c, opts); };
  const labels = (text, opts) => { const r = at(text, opts); return r ? r.items.map((i) => i.label).join(' ') : null; };
  check('complete: block kinds', labels('t|') === 'table tree timeline text' && at('t|').sure, labels('t|'));
  check('complete: nothing for an empty word', at('|') === null && at('array |') === null && at('tree\n  |') === null);
  check('complete: asked for', labels('|', { explicit: true }).includes('figure') && labels('array A |', { explicit: true }).includes('index='));
  check('complete: options and flags', labels('table T in|') === 'index' && labels('array A st|') === 'start=');
  check('complete: used options are left out', at('array A start=0 st|') === null);
  check('complete: values', labels('array A index=b|') === 'below' && labels('array A index=|').startsWith('above below none') && at('array A index=|').sure);
  check('complete: colours', labels('array A fill=light|') === 'light lightblue lightgreen' && labels('tree\n  5@re|') === 'red' && labels('graph\n  a -> b color=pu|') === 'purple');
  check('complete: directives', labels('array A\n  1 2\n  sh|') === 'shade:' && at('array A\n  1 2\n  sh|').sure === false);
  check('complete: one letter is a label', at('tree\n  s|') === null && at('graph\n  a|') === null);
  check('complete: directive colours', labels('array A\n  shade: 2 bl|') === 'black blue' && labels('array A\n  ptr: i=2 be|') === 'below');
  check('complete: tree words', labels('tree\n  5 da|') === 'dashed dark' && labels('tree\n  5 e|') === 'ellipse edge= ecolor=');
  check('complete: graph edges and nodes', labels('graph\n  a -> b wa|') === 'wavy' && labels('graph\n  a st|') === 'start stroke=' && at('graph\n  a -> wa|') === null);
  check('complete: link', labels('link A[1] -> B[2] route=|') === 'hv vh' && at('link A[1] -> da|') === null);
  check('complete: not in comments, quotes or words', at('// ta|') === null && at('tree\n  "da|') === null && at('text "a da|') === null && at('ta|ble') === null && at('array A // st|') === null);
  check('complete: finished words', at('array|') === null && at('array A vertical|') === null);
  check('complete: range', (() => { const r = at('array A index=b| '); return r.from === 14 && r.to === 15; })());
  check('complete: Chinese notes', at('tab|', { lang: 'zh' }).items[0].note.includes('表格'));
  // every word has a note in both languages
  const none = [];
  const need = (kind, w) => { if (!api.COMPLETE_NOTES[`${kind}.${w}`] && !api.COMPLETE_NOTES[`.${w}`]) none.push(`${kind}.${w}`); };
  api.BLOCK_KINDS.concat('link', 'panel', 'figure').forEach((k) => need('block', k));
  for (const [k, list] of Object.entries(api.KNOWN_OPTS)) list.forEach((w) => need(k, w));
  for (const [k, list] of Object.entries(api.HEADER_FLAGS)) list.forEach((w) => need(k, w));
  for (const [k, list] of Object.entries(api.OPT_VALUES)) list.forEach((w) => need(k.split('.')[0], w));
  for (const [k, b] of Object.entries(api.BODY_WORDS)) [...b.flags, ...b.opts].forEach((w) => need(k.split(' ')[0], w));
  for (const [k, list] of Object.entries(api.DIRECTIVES)) list.forEach((w) => { if (!api.COMPLETE_NOTES[`${k}:${w}`]) none.push(`${k}:${w}`); });
  check('complete: every word has a note', !none.length, none.join(' '));
  check('complete: notes in two languages', Object.values(api.COMPLETE_NOTES).every((n) => n.length === 2 && n[0] && n[1]));
}

// clicking a shape: label and colour
{
  const { readPick, editPick, pickAt } = api;
  const picksOf = (src) => R(src).picks;
  const nth = (src, type, n = 0) => picksOf(src).filter((p) => p.type === type)[n];
  const edit = (src, type, n, change) => editPick(src, nth(src, type, n), change);
  const eq = (name, got, want) => check(`pick: ${name}`, got === want, JSON.stringify(got));
  eq('cell label', edit('array A\n  5 2@red 4', 'cell', 1, { text: '7' }), 'array A\n  5 7@red 4');
  eq('cell with spaces', edit('array A\n  5 2@red 4', 'cell', 1, { text: 'n - 1' }), 'array A\n  5 "n - 1"@red 4');
  eq('quoted cell', edit('array A\n  "a b" 4 // n', 'cell', 0, { text: 'c d' }), 'array A\n  "c d" 4 // n');
  eq('empty cell', edit('table\n  1 2', 'cell', 0, { text: '' }), 'table\n  _ 2');
  eq('cell colour', edit('table\n  1 2\n  3 4', 'cell', 3, { color: 'blue' }), 'table\n  1 2\n  3 4@blue');
  eq('cell colour off', edit('list L\n  1 2@red', 'cell', 1, { color: null }), 'list L\n  1 2');
  eq('chains', edit('chains T\n  0: a b\n  1: c', 'cell', 1, { color: 'red' }), 'chains T\n  0: a b@red\n  1: c');
  eq('values:', edit('array\n  values: 1 2', 'cell', 1, { text: '9' }), 'array\n  values: 1 9');
  eq('tree label', edit('tree\n  5 red\n    x_1', 'node', 1, { text: 'y' }), 'tree\n  5 red\n    y');
  eq('tree colour word', edit('tree\n  5 red', 'node', 0, { color: 'blue' }), 'tree\n  5 blue');
  eq('tree colour', edit('tree\n  5 right=3', 'node', 0, { color: 'blue' }), 'tree\n  5@blue right=3');
  eq('tree: out of shade:', edit('tree\n  5\n    3\n  shade: 3 5 gray', 'node', 1, { color: 'blue' }), 'tree\n  5\n    3@blue\n  shade: 5 gray');
  eq('tree: last of shade:', edit('tree\n  5\n  shade: 5', 'node', 0, { color: null }), 'tree\n  5');
  eq('B-tree node', edit('tree\n  [G M]\n    [A B]', 'node', 0, { text: 'G P' }), 'tree\n  [G P]\n    [A B]');
  eq('graph node only in edges: colour', edit('graph\n  a -> b', 'gnode', 1, { color: 'red' }), 'graph\n  a -> b@red');
  eq('graph node only in edges: label', edit('graph\n  a -> b', 'gnode', 0, { text: 'x y' }), 'graph\n  a -> b\n  a "x y"');
  eq('graph node: @', edit('graph\n  a@red->b', 'gnode', 0, { color: 'blue' }), 'graph\n  a@blue->b');
  eq('graph node line', edit('graph\n  a (0,1) "foo" gray\n  a -> b', 'gnode', 0, { text: 'bar' }), 'graph\n  a (0,1) bar gray\n  a -> b');
  eq('graph label like a word', edit('graph\n  a (0,1)\n  a -> b', 'gnode', 0, { text: 'box' }), 'graph\n  a "box" (0,1)\n  a -> b');
  eq('graph: out of shade:', edit('graph\n  shade: b\n  a -> b', 'gnode', 1, { color: 'red' }), 'graph\n  a -> b@red');
  eq('edge weight', edit('graph\n  a->b 10 red', 'edge', 0, { text: '12' }), 'graph\n  a->b 12 red');
  eq('edge without weight', edit('graph\n  a->b red', 'edge', 0, { text: '3' }), 'graph\n  a->b 3 red');
  eq('edge weight off', edit('graph\n  a -> b 10 red', 'edge', 0, { text: '' }), 'graph\n  a -> b red');
  eq('edge colour', edit('graph\n  a -- b 10 // w', 'edge', 0, { color: 'red' }), 'graph\n  a -- b 10 red // w');
  eq('message', edit('seq\n  A -> B "x y"', 'message', 0, { text: 'ACK' }), 'seq\n  A -> B ACK');
  eq('interval', edit('timeline\n  a 2..5 "x" blue', 'interval', 0, { color: 'red' }), 'timeline\n  a 2..5 "x" red');
  eq('set', edit('sets\n  A\n  B', 'set', 0, { text: 'Foo' }), 'sets\n  A "Foo"\n  B');
  eq('text', edit('text hello big world bold', 'text', 0, { text: 'bye' }), 'text bye bold');
  eq('text colour', edit('text "a"', 'text', 0, { color: 'red' }), 'text "a" color=red');
  eq('quotes inside a label', edit('text "a"', 'text', 0, { text: 'say "x" now' }), 'text "say \\text{x} now"');
  eq('comment signs', edit('array\n  1 2', 'cell', 0, { text: '//' }), 'array\n  "//" 2');
  eq('directive look-alike', edit('array\n  1 2', 'cell', 0, { text: 'shade:' }), 'array\n  "shade:" 2');
  eq('open bracket', edit('array\n  1 2', 'cell', 0, { text: '(' }), 'array\n  "(" 2');
  const at = (src, type, n) => { const r = readPick(src, nth(src, type, n)); return `${src.slice(r.from, r.to)}|${r.text}|${r.color}`; };
  eq('read cell', at('array A\n\n  5 "n - 1"@red', 'cell', 1), 'n - 1|n - 1|red');
  eq('read edge', at('graph\n  a -> b "x y"', 'edge', 0), 'x y|x y|null');
  eq('read node', at('graph\n  a -> b', 'gnode', 1), 'b|b|null');
  eq('read block', at('array A // c\n  1', 'block', 0), 'array A|undefined|undefined');
  // hit testing: the centre of a cell is the cell, its block elsewhere
  const src = 'array A\n  1 2 3';
  const ps = picksOf(src);
  const c = ps.filter((p) => p.type === 'cell')[1];
  check('pick: at a point', pickAt(ps, c.cx, c.cy) === c && pickAt(ps, c.cx, c.cy - c.hh - 6).type === 'block' && pickAt(ps, -50, -50) === null);

  // every shape of every template and example: edits read back, and add no problems
  const bad = [];
  let count = 0;
  const sources = [...api.templates.map((t) => t.source), ...api.help.flatMap((h) => h.items.filter((i) => i.ex).map((i) => i.ex))];
  for (const s0 of sources) {
    const base = R(s0);
    const seen = new Map();
    for (const p of base.picks) {
      const k = `${p.block} ${p.type}`;
      const n = seen.get(k) || 0;
      seen.set(k, n + 1);
      const now = readPick(s0, p);
      if (!now) { bad.push(`${k}: nothing at line ${p.line}`); continue; }
      const again = (next) => R(next).picks.filter((q) => q.block === p.block && q.type === p.type)[n];
      for (const change of [{ text: 'q 9' }, { color: 'purple' }, { color: null }]) {
        const key = Object.keys(change)[0];
        if (now[key] === undefined) continue;
        count++;
        const next = editPick(s0, p, change);
        const res = R(next);
        const q = again(next);
        const got = q && readPick(next, q)[key];
        const keys = /^\[/.test(s0.split('\n')[p.line - 1].trim());
        if (got !== change[key] && !keys) bad.push(`${p.type} ${JSON.stringify(change)} → ${JSON.stringify(got)}: ${next.split('\n')[(q || p).line - 1]}`);
        if (change.color && !res.svg.includes(p.type === 'edge' || p.type === 'message' || p.type === 'text' ? '#7b55a8' : api.colorOf('purple').fill)) bad.push(`${p.type} purple is not drawn: ${next.split('\n')[p.line - 1]}`);
        // renaming may leave a shade: line pointing at the old label
        const fresh = res.errors.filter((e) => !base.errors.some((b) => b.msg === e.msg) && !(change.text && /no node labelled|unknown block|not found|link/i.test(e.msg)));
        if (fresh.length) bad.push(`${p.type} ${JSON.stringify(change)}: ${fresh[0].msg}`);
      }
    }
  }
  check(`pick: all shapes of all examples (${count} edits)`, count > 1000 && !bad.length, `${bad.length}\n${[...new Set(bad)].slice(0, 14).join('\n')}`);
}

// half-typed numbers must not break the drawing
for (const src of ['graph\n  a (0,1)\n  b (2,.)\n  a -- b', 'graph\n  a (0,..5)\n  b (1,0)\n  a -- b', 'sets layout=manual\n  A (0,0)\n  B (.,1)', 'graph\n  a at=(.,.)\n  b\n  a -- b', 'plot x=0..5 y=0..5\n  points: (1,.) (2,2)\n  xticks: . 1']) {
  const r = R(src);
  check(`half-typed number: ${src.split('\n')[1].trim()}`, r.width > 0 && r.height > 0 && !/NaN/.test(r.svg), `${r.width}x${r.height}`);
}
check('numbers like .5 and 2. are fine in a point', !R('graph\n  a (.5,2.)\n  b (-.5,0)\n  a -- b').errors.length);

// shading with many sets: 2^n regions are possible, few exist
{
  const names = Array.from({ length: 40 }, (_, k) => `S${k}`);
  const started = Date.now();
  const r = R(`sets layout=manual\n${names.map((s, k) => `  ${s} (${k % 8},${Math.floor(k / 8)})`).join('\n')}\n  shade: S0&S1 gray`);
  check('sets: shading among 40 sets', Date.now() - started < 1500 && !r.errors.length && (r.svg.match(/<mask /g) || []).length >= 1, `${Date.now() - started} ms ${JSON.stringify(r.errors)}`);
}

// earlier drafts
{
  const { withDraft } = api;
  let d = withDraft([], 'a\n', 1);
  d = withDraft(withDraft(d, 'b', 2), '  \n', 3);
  check('drafts: newest first, blanks ignored', d.map((x) => x.text).join() === 'b,a');
  check('drafts: nothing twice', withDraft(d, 'a', 4).map((x) => `${x.text}${x.time}`).join() === 'a4,b2');
  check('drafts: limit', withDraft(d, 'c', 5, 2).map((x) => x.text).join() === 'c,b' && d.length === 2);
}

finish();
