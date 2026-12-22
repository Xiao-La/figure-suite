/*
 * Figure Suite — source rewriting for direct manipulation in the preview.
 */

const fmtCoord = (v) => {
  const r = Math.round(v * 100) / 100;
  return String(Object.is(r, -0) ? 0 : r);
};

/**
 * Write `at=(x,y)` for every node in `positions` (Map id → [x, y]) into the
 * graph block `blockIndex`. Existing coordinates are replaced; nodes only
 * mentioned in edges get a declaration line at the top of the block body.
 */
function setGraphPositions(source, blockIndex, positions) {
  const fig = parseFigure(source);
  const block = fig.blocks[blockIndex];
  if (!block || block.kind !== 'graph') return source;
  const lines = String(source).replace(/\r\n?/g, '\n').split('\n');
  const g = parseGraph(block, []);
  const bodyIndent = bodyIndentOf(lines, block);
  const coord = ([x, y]) => `(${fmtCoord(x)},${fmtCoord(y)})`;
  const missing = [];
  for (const [id, pos] of positions) {
    const node = g.nodes.get(id);
    if (!node) continue;
    if (!node.line) { missing.push(`${bodyIndent}${nameWord(id)} ${coord(pos)}`); continue; }
    const text = lines[node.line - 1];
    // tokens, so that "(1,2)" in a quoted label or a comment is left alone
    const toks = tokenize(stripComment(text));
    if (!toks.length) continue;
    const plain = toks.slice(1).filter((t) => !t.quoted);
    const at = plain.filter((t) => /^at=/i.test(t.text)).pop();
    const bare = plain.filter((t) => parsePoint(t.text)).pop();
    const put = (from, to, s) => { lines[node.line - 1] = text.slice(0, from) + s + text.slice(to); };
    if (at) put(at.start, at.end, `at=${coord(pos)}`);
    else if (bare) put(bare.start, bare.end, coord(pos));
    else put(toks[0].end, toks[0].end, ` ${coord(pos)}`); // right after the id keeps the line readable
  }
  if (missing.length) lines.splice(block.line, 0, ...missing);
  return lines.join('\n');
}

/* ---------------- clicking a shape: its label and colour ---------------- */

/*
 * Every drawn shape remembers where it was written as a "pick" (Rec.pick):
 *   cell      token `tok` of a line: `label@colour` (array, table, list, chains)
 *   node      tree node: first token, then words and options
 *   gnode     graph node: its own line, or only mentioned in edges (declared: false)
 *   edge, message, event, interval, set, arrow, text   a line with free words as the label
 *   raw       a body line of a text block, as it is
 *   line, block   only a place to jump to
 */

const EDGE_WORDS = ['thick', 'bold', 'dashed', 'dotted', 'swap', 'inline', 'bend', 'straight', 'noarrow', 'arrow', 'above', 'below', 'hl', 'wavy'];
/** How a line's label and colour are written: words that are not a label, and the options naming a colour. */
const WORD_LINES = {
  edge: { flags: EDGE_WORDS, colorOpts: ['color'], colorWords: true },
  gnode: { flags: [...NODE_SHAPES, 'start', 'thick', 'hl', 'highlight'], colorOpts: ['fill'], colorWords: true, points: true },
  message: { flags: ['same', 'lost', 'dashed', 'dotted', 'thick'], colorOpts: ['color'], colorWords: true },
  event: { flags: ['same'], colorOpts: null },
  interval: { flags: [], colorOpts: ['color'], colorWords: true },
  set: { flags: [], colorOpts: ['color'], colorWords: true, points: true, quote: true },
  arrow: { flags: HEADER_FLAGS.arrow, colorOpts: null },
  text: { flags: HEADER_FLAGS.text, colorOpts: ['color'], colorWords: false },
};

const linesOf = (source) => String(source).replace(/\r\n?/g, '\n').split('\n');

/** The tokens of a source line; in graphs and sequences `a->b` counts as three. */
function lineTokens(line, type) {
  const toks = tokenize(stripComment(line));
  const ops = type === 'edge' || type === 'gnode' ? /(<->|->|<-|--)/ : type === 'message' ? /(<-->|<->|-->|<--|->|<-)/ : null;
  if (!ops) return toks;
  return toks.flatMap((t) => {
    // only tokens written exactly as they read can be cut
    if (t.quoted || t.end - t.start !== t.text.length || KEYVAL.test(t.text) || !ops.test(t.text)) return [t];
    let at = t.start;
    return t.text.split(ops).filter(Boolean).map((text) => { const from = at; at += text.length; return { text, quoted: false, start: from, end: at }; });
  });
}

/** Index of the first token after the names of the line (`a -> b`, `T1 2..5`, `text`). */
function wordsFrom(toks, type) {
  if (type === 'edge' || type === 'message') {
    let i = 1;
    while (i + 1 < toks.length && !toks[i].quoted && /^[<>-]+$/.test(toks[i].text)) i += 2;
    return i;
  }
  return type === 'interval' || type === 'event' ? 2 : 1;
}

/** `label@colour` as written: where the label is, and the colour behind it. */
function cellParts(line, tok) {
  const raw = line.slice(tok.start, tok.end);
  const { label, color } = splitColor(tok.text);
  const end = color && raw.endsWith(`@${color}`) ? tok.end - color.length - 1 : tok.end;
  return { text: label, color: end < tok.end ? color : null, start: tok.start, end, tail: tok.end };
}

/** Label and colour tokens among the words of a line. */
function wordParts(toks, type) {
  const spec = WORD_LINES[type === 'node' ? 'gnode' : type];
  const from = wordsFrom(toks, type);
  const rest = toks.slice(from);
  const opt = (names) => rest.filter((t) => !t.quoted && KEYVAL.test(t.text) && names.includes(t.text.match(KEYVAL)[1].toLowerCase())).pop() || null;
  const plain = rest.filter((t) => !t.quoted && !KEYVAL.test(t.text));
  const isWord = (t) => spec.colorWords && isColor(t.text);
  const free = rest.filter((t) => t.quoted || (!KEYVAL.test(t.text) && !isWord(t) && !spec.flags.includes(t.text) && !(spec.points && parsePoint(t.text))));
  return {
    spec,
    after: toks[Math.min(from, toks.length) - 1],
    labelOpt: opt(['label']),
    free,
    colorOpt: spec.colorOpts ? opt(spec.colorOpts) : null,
    colorWord: plain.find(isWord) || null,
  };
}

const optValue = (tok) => tok.text.match(KEYVAL)[2];

/**
 * What can be changed about a clicked shape: { text, color, from, to } — its label as
 * written, its own colour (null: the default), and the part of the source to select
 * (offsets). `text` is undefined when it has no label here, `color` when it takes none.
 */
function readPick(source, pick) {
  const lines = linesOf(source);
  const line = lines[pick.line - 1];
  if (line == null) return null;
  const base = lines.slice(0, pick.line - 1).reduce((n, l) => n + l.length + 1, 0);
  const whole = { from: base + line.match(/^\s*/)[0].length, to: base + stripComment(line).trimEnd().length };
  const inside = (start, end) => {
    const q = line[start] === '"' && line[end - 1] === '"' && end - start > 1 ? 1 : 0;
    return { from: base + start + q, to: base + end - q };
  };
  if (pick.type === 'line' || pick.type === 'block') return whole;
  if (pick.type === 'raw') return { ...whole, text: stripComment(line).trim() };
  const toks = lineTokens(line, pick.type);
  if (pick.type === 'cell') {
    const tok = toks[pick.tok];
    if (!tok) return whole;
    const c = cellParts(line, tok);
    const text = c.text === '_' && (pick.kind === 'array' || pick.kind === 'table') ? '' : c.text;
    return { ...inside(c.start, c.end), text, color: c.color };
  }
  if (!toks.length) return whole;
  const w = wordParts(toks, pick.type);
  const ownColor = w.colorOpt ? optValue(w.colorOpt) : w.colorWord ? w.colorWord.text : null;
  if (pick.type === 'node') {
    const c = cellParts(line, toks[0]);
    const keys = !toks[0].quoted && /^\[.*\]$/s.test(c.text);
    return { ...inside(c.start, c.end), text: keys ? c.text.slice(1, -1).trim() : c.text, color: ownColor || c.color };
  }
  if (pick.type === 'gnode' && !pick.declared) {
    const tok = toks.find((t) => t.text === pick.name || splitColor(t.text).label === pick.name);
    const c = tok && cellParts(line, tok);
    return { ...(c ? inside(c.start, c.end) : whole), text: pick.name, color: pick.bare ? undefined : c ? c.color : null };
  }
  const shown = w.labelOpt || w.free[0];
  let text = w.labelOpt ? optValue(w.labelOpt) : w.free.map((t) => t.text).join(' ');
  let range = shown ? { from: base + shown.start, to: base + shown.end } : whole;
  if (!w.labelOpt && w.free.length === 1) range = inside(shown.start, shown.end);
  let color = w.spec.colorOpts ? ownColor : undefined;
  if (pick.type === 'gnode' || pick.type === 'set') {
    const c = cellParts(line, toks[0]);
    if (!shown) { text = c.text; range = inside(c.start, c.end); }
    // a node drawn as plain text has nothing to fill
    if (pick.type === 'gnode') color = pick.bare ? undefined : color || c.color;
  }
  return { ...range, text, color };
}

/** `text` as one token: as it is when the parser reads it back unchanged, else in quotes. */
function wordFor(text, { quote = false, taken = () => false } = {}) {
  const t = text.replace(/\s+/g, ' ').trim();
  const probe = tokenize(`${t} x`);
  const plain = !quote && probe.length === 2 && !probe[0].quoted && probe[0].text === t
    && !KEYVAL.test(t) && !/^(\/\/|%)/.test(t) && !/^[a-z]+:$/.test(t) && !taken(t);
  if (plain) return t;
  // a quoted word cannot hold quotes: "x" inside a label means upright text
  return `"${t.replace(/"([^"]*)"/g, '\\text{$1}').replace(/"/g, '')}"`;
}

/** Take a name out of `shade:` / `color:` lines: there it would win over the node's own colour. */
function unshade(lines, block, name) {
  const gone = [];
  for (const d of block.directives) {
    if (d.name !== 'shade' && d.name !== 'color') continue;
    const line = lines[d.line - 1];
    const toks = tokenize(stripComment(line)).slice(1);
    const last = toks[toks.length - 1];
    const names = toks.length > 1 && isColor(last.text) ? toks.slice(0, -1) : toks;
    const mine = names.filter((t) => t.text === name);
    if (!mine.length) continue;
    if (mine.length === names.length) { gone.push(d.line); continue; }
    lines[d.line - 1] = mine.reverse().reduce((s, t) => s.slice(0, t.start).trimEnd() + s.slice(t.end), line);
  }
  return gone;
}

/**
 * Write a new label (`change.text`) or colour (`change.color`, null = back to the default)
 * for a clicked shape, one of the two at a time. Returns the new source; unchanged when that is not possible.
 */
function editPick(source, pick, change) {
  const now = readPick(source, pick);
  if (!now) return source;
  const lines = linesOf(source);
  const at = pick.line - 1;
  const put = (start, end, s) => { lines[at] = lines[at].slice(0, start) + s + lines[at].slice(end); };
  /** Drop a token with the space before it. */
  const drop = (tok) => { const s = lines[at].slice(0, tok.start); put(s.trimEnd().length || tok.start, tok.end, ''); };
  const toks = lineTokens(lines[at], pick.type);
  const end = () => stripComment(lines[at]).trimEnd().length;
  const block = parseFigure(source).blocks[pick.block];
  if (!block) return source;
  const gone = [];

  if (change.text !== undefined) {
    const text = change.text.replace(/\s+/g, ' ').trim();
    if (now.text === undefined || text === now.text) return source;
    if (pick.type === 'raw') {
      if (!text) return source;
      put(lines[at].match(/^\s*/)[0].length, end(), text);
    } else if (pick.type === 'cell' || pick.type === 'node') {
      const c = cellParts(lines[at], toks[pick.tok]);
      const blank = pick.kind === 'array' || pick.kind === 'table' ? '_' : '""';
      if (!text && pick.kind === 'chains') return source; // an empty key would vanish
      const keys = pick.type === 'node' && !toks[0].quoted && /^\[.*\]$/s.test(c.text);
      put(c.start, c.end, keys ? `[${text}]` : text ? wordFor(text) : blank);
    } else if (pick.type === 'gnode' && !pick.declared) {
      // after the edges: declared before them, the node would move in an automatic layout
      const last = block.data[block.data.length - 1].line;
      lines.splice(last, 0, `${bodyIndentOf(lines, block)}${nameWord(pick.name)} ${text ? wordFor(text, { taken: takenIn('gnode') }) : '""'}`);
    } else {
      const w = wordParts(toks, pick.type);
      const { quote } = w.spec;
      // a set or a node without a label would show its name again
      const keep = pick.type === 'set' || pick.type === 'gnode';
      if (!text && pick.type === 'text') return source; // nothing left to see
      const word = text || keep ? wordFor(text, { quote, taken: takenIn(pick.type) }) : '';
      if (w.labelOpt) {
        if (word) put(w.labelOpt.start, w.labelOpt.end, `label=${word}`); else drop(w.labelOpt);
      } else if (w.free.length) {
        w.free.slice(1).reverse().forEach(drop);
        if (word) put(w.free[0].start, w.free[0].end, word); else drop(w.free[0]);
      } else if (word) put(w.after.end, w.after.end, ` ${word}`);
    }
  }

  if (change.color !== undefined) {
    const { color } = change;
    if (now.color === undefined) return source;
    if (pick.type === 'node' || pick.type === 'gnode') gone.push(...unshade(lines, block, pick.name));
    if (pick.type === 'cell') {
      const c = cellParts(lines[at], toks[pick.tok]);
      put(c.end, c.tail, color ? `@${color}` : '');
    } else if (pick.type === 'gnode' && !pick.declared) {
      const mine = toks.filter((t) => t.text === pick.name || splitColor(t.text).label === pick.name);
      const tok = mine.find((t) => splitColor(t.text).color) || mine[0];
      if (!tok) return source;
      const c = cellParts(lines[at], tok);
      put(c.end, c.tail, color ? `@${color}` : '');
    } else {
      const w = wordParts(toks, pick.type);
      const own = pick.type === 'node' || pick.type === 'gnode' ? cellParts(lines[at], toks[0]) : null;
      if (w.colorOpt) {
        const key = w.colorOpt.text.match(KEYVAL)[1];
        if (color) put(w.colorOpt.start, w.colorOpt.end, `${key}=${color}`); else drop(w.colorOpt);
      } else if (w.colorWord) {
        if (color) put(w.colorWord.start, w.colorWord.end, color); else drop(w.colorWord);
      } else if (own && (own.color || pick.type === 'node')) put(own.end, own.tail, color ? `@${color}` : '');
      else if (color) {
        const elsewhere = pick.type === 'gnode' && [...parseGraph(block, []).nodes.get(pick.name).flags].some((f) => isColor(f));
        put(end(), end(), w.spec.colorWords && !elsewhere ? ` ${color}` : ` ${w.spec.colorOpts[0]}=${color}`);
      }
    }
    gone.sort((a, b) => b - a).forEach((n) => lines.splice(n - 1, 1));
  }
  return lines.join('\n');
}

const takenIn = (type) => {
  const spec = WORD_LINES[type];
  return (t) => spec.flags.includes(t) || (spec.colorWords && isColor(t)) || !!parsePoint(t) || /<->|->|<-|--/.test(t) || !!splitColor(t).color;
};
/** A graph node's name as one word. */
const nameWord = (id) => (/^[\p{L}\p{N}_.'^]+$/u.test(id) ? id : `"${id}"`);
const bodyIndentOf = (lines, block) => (block.body.length ? lines[block.body[0].line - 1].match(/^[ \t]*/)[0] : '  ');

/** The pick under a point of the figure: the smallest area there, a line when nothing else is, the block last. */
function pickAt(picks, x, y) {
  let best = null;
  const offer = (p, score) => { if (!best || score < best.score) best = { p, score }; };
  for (const p of picks) {
    if (p.path) {
      for (let k = 0; k + 1 < p.path.length; k++) {
        const [[x1, y1], [x2, y2]] = [p.path[k], p.path[k + 1]];
        const len = (x2 - x1) ** 2 + (y2 - y1) ** 2 || 1;
        const t = Math.max(0, Math.min(1, ((x - x1) * (x2 - x1) + (y - y1) * (y2 - y1)) / len));
        const d = Math.hypot(x - x1 - t * (x2 - x1), y - y1 - t * (y2 - y1));
        if (d <= 6) offer(p, 1e8 + d);
      }
      continue;
    }
    const [u, v] = [(x - p.cx) / (p.hw || 1), (y - p.cy) / (p.hh || 1)];
    if (p.round ? u * u + v * v > 1 : Math.abs(u) > 1 || Math.abs(v) > 1) continue;
    offer(p, p.type === 'block' ? 1e10 : p.hw * p.hh);
  }
  return best && best.p;
}

/* ---------------- drafts ---------------- */

/** How many earlier drafts are kept. */
const DRAFT_LIMIT = 10;

/** `drafts` (newest first) with `text` put in front: no blanks, nothing twice, at most `limit`. */
function withDraft(drafts, text, time, limit = DRAFT_LIMIT) {
  const clean = String(text || '').trimEnd();
  if (!clean.trim()) return drafts;
  return [{ text: clean, time }, ...drafts.filter((d) => d.text !== clean)].slice(0, limit);
}

/* ---------------- embeds in notes ---------------- */

// Inside a table the pipe is escaped: ![[a.png\|300]]. A Markdown target may be
// in <…> or contain balanced parentheses.
const MD_TARGET = '(?:<([^<>\\n]+)>|((?:[^()\\s<>]|\\([^()\\s]*\\))+))';
/** Groups: 1 wikilink target, 2 #subpath, 3 alias; 4 alt text, 5 <target>, 6 target. */
const EMBED_RE = new RegExp(`!\\[\\[([^\\]|#]+?)(#[^\\]|]*?)?(?:\\\\?\\|([^\\]]*))?\\]\\]|!\\[([^\\]]*)\\]\\(${MD_TARGET}(?:\\s+"[^"]*")?\\)`, 'g');

/** Markdown targets are URL-encoded; a stray % must not break anything. */
function decodeTarget(target) {
  try { return decodeURIComponent(target); } catch (e) { return target; }
}

/** `link` (from Obsidian, with or without the leading "!") as an embed `width` pixels wide ('' = no width). */
function embedWithWidth(link, width, name) {
  const embed = link.startsWith('!') ? link : `!${link}`;
  if (!width) return embed;
  if (embed.startsWith('![[')) return embed.replace(/\]\]$/, `|${width}]]`);
  return embed.replace(/^!\[([^\]]*)\]/, (m, alt) => `![${alt || name}|${width}]`);
}

/** Change |oldWidth to |width in every embed whose target `isFigure` accepts. */
function rewriteWidths(text, isFigure, oldWidth, width) {
  const same = (w) => Math.abs(Number(w) - oldWidth) <= 1;
  return text
    .replace(/(!\[\[([^\]|#]+?)(?:#[^\]|]*?)?\\?\|)(\d+)\]\]/g, (m, head, target, w) => (same(w) && isFigure(target) ? `${head}${width}]]` : m))
    .replace(new RegExp(`(!\\[[^\\]|]*\\|)(\\d+)(\\]\\(${MD_TARGET}(?:\\s+"[^"]*")?\\))`, 'g'), (m, head, w, tail, angled, bare) => (
      same(w) && isFigure(decodeTarget(angled || bare)) ? `${head}${width}${tail}` : m));
}
