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
  const indentOf = (lineNo) => (lines[lineNo - 1].match(/^[ \t]*/) || [''])[0];
  const bodyIndent = block.body.length ? indentOf(block.body[0].line) : '  ';
  const coord = ([x, y]) => `(${fmtCoord(x)},${fmtCoord(y)})`;
  // a name the parser would not read back as one plain word is quoted
  const nameOf = (id) => (/^[\p{L}\p{N}_.'^]+$/u.test(id) ? id : `"${id}"`);
  const missing = [];
  for (const [id, pos] of positions) {
    const node = g.nodes.get(id);
    if (!node) continue;
    if (!node.line) { missing.push(`${bodyIndent}${nameOf(id)} ${coord(pos)}`); continue; }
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
