/*
 * Figure Suite — completion for the source editor: what can be typed at the caret.
 *
 * No DOM here (the popup lives in panel.js), so tests can ask completionsAt()
 * directly. The words come from the parser's own tables; only notes and the
 * words of body lines are written down here.
 */

/** Notes as [en, zh]. Looked up as "kind.word", then ".word". */
const COMPLETE_NOTES = {
  // blocks
  'block.array': ['cells in a row, with pointers and braces', '一排格子，可带指针和花括号'],
  'block.table': ['grid of cells: DP tables, matrices', '表格：DP 表、矩阵'],
  'block.tree': ['rooted tree, children by indentation', '有根树，用缩进表示孩子'],
  'block.graph': ['nodes and edges', '结点和边'],
  'block.list': ['linked list', '链表'],
  'block.chains': ['hash table with chaining', '拉链法散列表'],
  'block.plot': ['curves of functions, bars, points', '函数曲线、柱形、散点'],
  'block.seq': ['messages between actors', '时序图：参与者之间的消息'],
  'block.timeline': ['intervals and events in time', '时间轴：区间和事件'],
  'block.sets': ['Venn diagram and nested sets', '集合图：韦恩图、嵌套集合'],
  'block.text': ['a line of text', '一行文字'],
  'block.arrow': ['arrow between panels', '面板之间的箭头'],
  'block.space': ['empty space: width height', '空白：宽 高'],
  'block.link': ['arrow from one block to another', '跨块的箭头'],
  'block.panel': ['new panel with a caption', '新面板，可带标题'],
  'block.figure': ['options for the whole figure', '整张图的选项'],

  // options shared by several blocks
  '.size': ['font size', '字号'],
  '.id': ['name for link lines', '给 link 用的名字'],
  '.fill': ['fill colour', '填充色'],
  '.stroke': ['outline colour', '描边颜色'],
  '.start': ['first index', '起始下标'],
  '.w': ['cell width in px', '格子宽度（px）'],
  '.h': ['cell height in px', '格子高度（px）'],
  '.r': ['node radius in px', '结点半径（px）'],
  '.gap': ['spacing in px', '间距（px）'],
  '.unit': ['px per unit', '每单位像素'],
  '.shape': ['default node shape', '默认结点形状'],
  '.dir': ['direction', '方向'],
  '.layout': ['how things are placed', '布局方式'],
  '.label': ['label', '标签'],
  '.color': ['colour', '颜色'],
  '.width': ['line width', '线宽'],
  '.bend': ['curve; + bends to the left', '弯曲程度，正数向左'],
  '.hl': ['highlight band', '高亮色带'],
  '.left': ['on the left', '左侧'],
  '.right': ['on the right', '右侧'],
  '.above': ['above', '上方'],
  '.below': ['below', '下方'],
  '.up': ['upwards', '向上'],
  '.down': ['downwards', '向下'],
  '.top': ['top', '顶部'],
  '.center': ['centre', '居中'],
  '.bottom': ['bottom', '底部'],
  '.none': ['nothing', '不画'],
  '.circle': ['circle', '圆'],
  '.box': ['box', '方框'],
  '.ellipse': ['ellipse', '椭圆'],
  '.point': ['small dot', '小圆点'],
  '.tri': ['triangle', '三角形'],
  '.triangle': ['triangle', '三角形'],
  '.thick': ['thick line', '粗线'],
  '.dashed': ['dashed line', '虚线'],
  '.dotted': ['dotted line', '点线'],
  '.solid': ['solid line', '实线'],
  '.swap': ['label on the other side', '标签换到另一侧'],
  '.square': ['bracket instead of a brace', '用方括号代替花括号'],
  '.double': ['double', '双向'],
  '.single': ['singly linked', '单向'],
  '.singly': ['singly linked', '单向'],
  '.doubly': ['doubly linked', '双向'],
  '.shade': ['colour several at once', '一次给多个上色'],
  '.span': ['brace with a label', '带标签的花括号'],

  // array
  'array.index': ['where the indices go', '下标的位置'],
  'array.vertical': ['cells top to bottom', '竖排'],
  'array:ptr': ['pointer arrows: i=2 j=5', '指针箭头：i=2 j=5'],
  'array:shade': ['colour cells: 2..4 7 blue', '给格子上色：2..4 7 blue'],
  'array:color': ['same as shade:', '同 shade:'],
  'array:span': ['brace under cells: 1..3 {label}', '一段格子下的花括号：1..3 {标签}'],
  'array:bar': ['thick bar after a cell: 3', '某格后的粗竖线：3'],
  'array:arc': ['curved arrow: 2 -> 1', '弧形箭头：2 -> 1'],
  'array:index': ['your own index labels', '自定义下标'],
  'array:values': ['more cells', '更多格子'],

  // table
  'table.index': ['number rows and columns', '给行列编号'],
  'table.brackets': ['matrix with square brackets', '矩阵样式，方括号'],
  'table.matrix': ['same as brackets', '同 brackets'],
  'table.grid': ['which lines to draw', '画哪些网格线'],
  'table.uniform': ['false: each column its own width', 'false：各列按内容定宽'],
  'table.all': ['all lines', '全部网格线'],
  'table.outer': ['frame only', '只画外框'],
  'table.rows': ['lines between rows', '只画行线'],
  'table.cols': ['lines between columns', '只画列线'],
  'table:shade': ['colour cells: (1,2) row=2 col=3', '给格子上色：(1,2) row=2 col=3'],
  'table:color': ['same as shade:', '同 shade:'],
  'table:cols': ['column headers', '列表头'],
  'table:rows': ['row headers', '行表头'],
  'table:arrow': ['arrows between cells: (2,2) -> (1,1)', '格子间的箭头：(2,2) -> (1,1)'],
  'table:path': ['like arrow:, without heads', '同 arrow:，不带箭头'],
  'table:span': ['brace: 2..3 {x} or row=2 {A}', '花括号：2..3 {x} 或 row=2 {A}'],

  // tree
  'tree.levelgap': ['space between levels', '层间距'],
  'tree.sibgap': ['space between siblings', '兄弟间距'],
  'tree.arrows': ['edges with arrow heads', '边带箭头'],
  'tree.trifill': ['fill of subtree triangles', '子树三角的填充色'],
  'tree:level': ['note beside a level: 0 cn^2', '某一层右侧的标注：0 cn^2'],
  'tree:shade': ['colour nodes by label: 3 9 gray', '按标签给结点上色：3 9 gray'],
  'tree:color': ['same as shade:', '同 shade:'],
  'tree.edge': ['label on the edge from the parent', '父边上的标签'],
  'tree.ecolor': ['colour of the edge from the parent', '父边的颜色'],
  'tree.noedge': ['no edge from the parent', '不画父边'],
  'tree.thick': ['thick edge from the parent', '父边加粗'],
  'tree.dashed': ['dashed edge from the parent', '父边用虚线'],
  'tree.loop': ['self loop (set roots)', '自环（集合的根）'],
  'tree.double': ['double circle', '双圈'],
  'tree.hl': ['highlight the edge from the parent', '高亮父边'],
  'tree.h': ['height of a triangle', '三角形的高'],
  'tree.w': ['width of a triangle', '三角形的宽'],

  // graph
  'graph.directed': ['edges are directed', '有向图'],
  'graph.undirected': ['edges are undirected', '无向图'],
  'graph.digraph': ['same as directed', '同 directed'],
  'graph.hasse': ['Hasse diagram: a < b', 'Hasse 图：a < b'],
  'graph.spread': ['stretch the automatic layout', '拉伸自动布局'],
  'graph.cols': ['columns of layout=grid', 'layout=grid 的列数'],
  'graph.auto': ['pick a layout for the graph', '自动选择布局'],
  'graph.manual': ['your own (x,y) positions', '自己给坐标'],
  'graph.layered': ['layers, for directed graphs', '分层，适合有向图'],
  'graph.dag': ['same as layered', '同 layered'],
  'graph.tree': ['same as layered', '同 layered'],
  'graph.force': ['springs, for undirected graphs', '力导向，适合无向图'],
  'graph.spring': ['same as force', '同 force'],
  'graph.line': ['all in one row', '排成一行'],
  'graph.row': ['same as line', '同 line'],
  'graph.grid': ['in a grid', '排成网格'],
  'graph.double': ['double circle (accepting state)', '双圈（接受状态）'],
  'graph.start': ['initial arrow (automata)', '初始箭头（自动机）'],
  'graph.at': ['position (x,y), y up', '坐标 (x,y)，y 向上'],
  'graph.loop': ['side of a self loop', '自环的方向'],
  'graph.inline': ['label on the line', '标签压在线上'],
  'graph.straight': ['never bend this edge', '不自动弯开'],
  'graph.wavy': ['a path of any length', '任意长度的路径'],
  'graph.noarrow': ['without an arrow head', '不画箭头'],
  'graph:group': ['shaded region around nodes', '围住一组结点的色块'],
  'graph:rank': ['same layer', '放在同一层'],
  'graph:shade': ['colour nodes: a b gray', '给结点上色：a b gray'],
  'graph:color': ['same as shade:', '同 shade:'],
  'graph:curve': ['smooth line through points', '穿过若干点的曲线'],
  'graph:span': ['brace along nodes: a b c -> d', '沿一排结点的花括号：a b c -> d'],

  // list, chains
  'list.set': ['a set with head and tail', '带 head、tail 的集合'],
  'list.fields': ['names used by names:', 'names: 用的字段名'],
  'list:names': ['label the fields of a node: 2', '标出某个结点的字段名：2'],
  'list:shade': ['colour nodes by position', '按位置给结点上色'],
  'list:color': ['same as shade:', '同 shade:'],
  'chains.start': ['first slot number', '起始槽号'],
  'chains.slot': ['slot width in px', '槽宽（px）'],
  'chains.slotfill': ['fill of the slots', '槽的填充色'],
  'chains:shade': ['colour nodes by key', '按关键字给结点上色'],
  'chains:color': ['same as shade:', '同 shade:'],

  // plot
  'plot.x': ['range of x: 1..8', 'x 的范围：1..8'],
  'plot.y': ['range of y: 0..64', 'y 的范围：0..64'],
  'plot.w': ['plot width in px', '绘图区宽度（px）'],
  'plot.h': ['plot height in px', '绘图区高度（px）'],
  'plot.xlabel': ['name of the x axis', 'x 轴名'],
  'plot.ylabel': ['name of the y axis', 'y 轴名'],
  'plot.ticks': ['tick marks', '坐标刻度'],
  'plot.on': ['draw ticks', '画刻度'],
  'plot.off': ['no ticks', '不画刻度'],
  'plot.grid': ['light grid', '浅色网格'],
  'plot.nolabel': ['no label on the curve', '曲线不加标签'],
  'plot:points': ['points: (1,2) (3,5)', '散点：(1,2) (3,5)'],
  'plot:bars': ['bar chart: 1 2 1 4', '柱形图：1 2 1 4'],
  'plot:xticks': ['own ticks: 1 4:n_0', '自定义刻度：1 4:n_0'],
  'plot:yticks': ['own ticks: 1 4:n_0', '自定义刻度：1 4:n_0'],
  'plot:hline': ['horizontal reference line', '水平参考线'],
  'plot:vline': ['vertical reference line', '竖直参考线'],

  // seq
  'seq.step': ['px per step', '每步像素'],
  'seq.gap': ['px between actors', '参与者间距'],
  'seq.delay': ['steps until a message arrives', '几步后到达'],
  'seq.dots': ['dots at send and receive', '收发处画点'],
  'seq.time': ['arrow heads on the lifelines', '生命线画箭头'],
  'seq.boxes': ['boxes around the names', '名字画方框'],
  'seq.noboxes': ['names without boxes', '名字不画方框'],
  'seq.at': ['send at this step', '在第几步发送'],
  'seq.same': ['same step as the line above', '与上一行同一步'],
  'seq.lost': ['lost on the way (×)', '途中丢失（×）'],

  // timeline
  'timeline.from': ['start of the axis', '起点'],
  'timeline.to': ['end of the axis', '终点'],
  'timeline.h': ['bar height in px', '条高（px）'],
  'timeline.ticks': ['step, bounds or none', '步长、bounds 或 none'],
  'timeline.gantt': ['one row, names inside', '单行，名字在条内'],
  'timeline.labels': ['row names', '行名'],
  'timeline:mark': ['vertical line at a time: 5 t', '某时刻的竖线：5 t'],

  // sets
  'sets.venn': ['1–3 overlapping sets', '1–3 个相交的集合'],
  'sets.nested': ['one inside the next', '逐层嵌套'],
  'sets.manual': ['your own positions', '自定位置'],
  'sets.universe': ['box around everything', '外框（全集）'],
  'sets.rx': ['horizontal radius', '水平半径'],
  'sets.ry': ['vertical radius', '竖直半径'],
  'sets.r': ['radius in units', '半径，以单位计'],
  'sets:shade': ['shade a region: A&B gray', '给区域上色：A&B gray'],
  'sets:in': ['elements in a region: A-B 1 2', '在区域里写元素：A-B 1 2'],

  // text, arrow, link, panel, figure
  'text.mode': ['math: the whole line is math', 'math：整行按数学排'],
  'text.math': ['the whole line is math', '整行按数学排'],
  'text.bold': ['bold', '粗体'],
  'text.align': ['alignment of several lines', '多行时的对齐'],
  'arrow.len': ['length in px', '长度（px）'],
  'arrow.both': ['heads on both ends', '两端都有箭头'],
  'link.route': ['right-angle route', '直角折线'],
  'link.hv': ['horizontal first', '先横后竖'],
  'link.vh': ['vertical first', '先竖后横'],
  'link.from': ['where the arrow starts', '起点位置'],
  'link.edge': ['edge of the cell', '格子边缘'],
  'link.center': ['dot in the cell', '格子中心的圆点'],
  'panel.dir': ['row: blocks side by side', 'row：块横排'],
  'panel.row': ['side by side', '横排'],
  'panel.col': ['top to bottom', '竖排'],
  'figure.cols': ['panels per row', '每行面板数'],
  'figure.columns': ['align columns or pack rows', '按列对齐或紧排'],
  'figure.aligned': ['columns line up', '按列对齐'],
  'figure.packed': ['pack each row', '每行紧排'],
  'figure.rowgap': ['space between rows', '行距'],
  'figure.lw': ['line width', '线宽'],
  'figure.align': ['alignment within a row', '同一行的竖直对齐'],
  'figure.padding': ['space around the figure', '四周留白'],
  'figure.background': ['background colour', '背景色'],
};

/** Words after the first one on a body line: { flags, opts }. Graph has two kinds of lines. */
const BODY_WORDS = {
  tree: {
    flags: ['circle', 'box', 'ellipse', 'tri', 'point', 'none', 'thick', 'dashed', 'noedge', 'double', 'loop', 'hl'],
    opts: ['edge', 'ecolor', 'left', 'right', 'above', 'below', 'fill', 'stroke', 'hl', 'h', 'w'],
  },
  'graph node': {
    flags: ['circle', 'box', 'ellipse', 'double', 'point', 'none', 'start', 'hl'],
    opts: ['at', 'label', 'left', 'right', 'above', 'below', 'fill', 'stroke', 'r', 'hl'],
  },
  'graph edge': {
    flags: ['thick', 'dashed', 'dotted', 'wavy', 'swap', 'inline', 'straight', 'noarrow', 'above', 'below', 'hl'],
    opts: ['label', 'bend', 'color', 'width', 'loop', 'hl'],
  },
  plot: { flags: ['dashed', 'dotted', 'thick', 'nolabel'], opts: [] },
  seq: { flags: ['dashed', 'dotted', 'thick', 'same', 'lost'], opts: ['delay', 'at', 'label', 'color'] },
  timeline: { flags: [], opts: ['label', 'color'] },
  sets: { flags: [], opts: ['r', 'rx', 'ry', 'label', 'color'] },
  link: { flags: ['swap', 'dashed', 'dotted', 'thick'], opts: ['label', 'bend', 'route', 'from', 'color', 'width'] },
};

/** Words that may follow a directive (colours are added where `colors` is set). */
const DIRECTIVE_WORDS = {
  shade: { colors: true },
  color: { colors: true },
  group: { colors: true },
  'array:ptr': { flags: ['above', 'below'] },
  'array:arc': { flags: ['above', 'below'] },
  'array:span': { flags: ['above', 'below', 'square'] },
  'table:span': { flags: ['above', 'below', 'left', 'right', 'square'] },
  'table:arrow': { opts: ['color'] },
  'table:path': { opts: ['color'] },
  'graph:span': { flags: ['above', 'below', 'left', 'right'] },
  'graph:curve': { flags: ['thick', 'dashed', 'dotted'], colors: true },
  'plot:hline': { flags: ['solid', 'dotted'], colors: true },
  'plot:vline': { flags: ['solid', 'dotted'], colors: true },
  'timeline:mark': { flags: ['solid', 'dotted'], colors: true },
};

/** Values of body options (header options have theirs in OPT_VALUES). */
const BODY_VALUES = {
  'graph.loop': ['above', 'below', 'left', 'right'],
  'link.route': ['hv', 'vh'],
  'link.from': ['center', 'edge'],
};

const COLOR_OPTS = ['fill', 'color', 'stroke', 'ecolor', 'hl', 'background', 'slotfill', 'trifill'];
const COLOR_WORDS = Object.keys(COLORS).filter((c) => c !== 'grey');
/** Colour after a label or a node: `5@red`. */
const AT_KINDS = ['array', 'table', 'tree', 'graph', 'list', 'chains'];

/**
 * What can be typed at `caret`: { from, to, items: [{ text, label, note, color }], sure }
 * or null. Replacing source.slice(from, to) by an item's text completes it.
 * `sure`: nothing else makes sense here, so Enter may accept; elsewhere the word may
 * be a label, and Enter must keep starting a new line.
 * Without `explicit` nothing is offered for an empty word.
 */
function completionsAt(source, caret, { lang = 'en', explicit = false } = {}) {
  const lineStart = source.lastIndexOf('\n', caret - 1) + 1;
  const nl = source.indexOf('\n', caret);
  const after = source.slice(caret, nl < 0 ? source.length : nl);
  if (after && !/^\s/.test(after)) return null; // in the middle of a word
  const before = source.slice(lineStart, caret);
  if (/^\s*(\/\/|%)/.test(before) || stripComment(before) !== before) return null;

  const tokens = tokenize(before);
  const last = tokens[tokens.length - 1];
  const open = last && last.end === before.length && !/\s$/.test(before) ? tokens.pop() : null;
  // an unfinished quote or bracket is text, not a word to complete
  if (open && (open.quoted || /["([{]/.test(open.text))) return null;
  if (!open && (before.split('"').length % 2 === 0)) return null;
  const word = open ? open.text : '';
  const wordAt = lineStart + (open ? open.start : before.length);
  const indented = /^[ \t]/.test(before);
  const note = (kind, name) => {
    const n = COMPLETE_NOTES[`${kind}.${name}`] || COMPLETE_NOTES[`.${name}`];
    return n ? n[lang === 'zh' ? 1 : 0] : '';
  };
  const used = new Set(tokens.map((t) => (t.quoted ? '' : t.text.replace(/=.*$/s, '='))));

  const result = (items, typed, sure, from = caret - typed.length) => {
    const q = typed.toLowerCase();
    const list = items.filter((it) => it.label.toLowerCase().startsWith(q));
    // a finished word needs no help
    if (!list.length || (list.length === 1 && list[0].text.trim() === typed)) return null;
    return { from, to: caret, items: list, sure: sure && list.every((it) => it.label !== typed) };
  };
  const colours = () => COLOR_WORDS.map((c) => ({ text: c, label: c, note: '', color: COLORS[c].fill }));
  const words = (kind, flags, opts) => [
    ...flags.filter((f) => !used.has(f)).map((f) => ({ text: f, label: f, note: note(kind, f) })),
    ...opts.filter((o) => !used.has(`${o}=`)).map((o) => ({ text: `${o}=`, label: `${o}=`, note: note(kind, o) })),
  ];
  /** `key=…`: its values. */
  const values = (kind) => {
    const m = word.match(/^([A-Za-z][\w-]*)=(.*)$/s);
    if (!m) return undefined;
    const key = m[1].toLowerCase();
    if (COLOR_OPTS.includes(key)) return result(colours(), m[2], true);
    const list = OPT_VALUES[`${kind}.${key}`] || BODY_VALUES[`${kind}.${key}`];
    return list ? result(list.map((v) => ({ text: v, label: v, note: note(kind, v) })), m[2], true) : null;
  };

  if (!indented) {
    if (!tokens.length) {
      if (!word && !explicit) return null;
      const heads = [...BLOCK_KINDS, 'link', 'panel', 'figure'];
      return result(heads.map((k) => ({ text: `${k} `, label: k, note: note('block', k) })), word, true, wordAt);
    }
    const kind = tokens[0].text.toLowerCase();
    if (kind === 'link') return bodyWords('link', tokens.length > 3);
    if (!KNOWN_OPTS[kind]) return null;
    const byValue = values(kind);
    if (byValue !== undefined) return byValue;
    if (!word && !explicit) return null;
    const flags = kind === 'figure' ? ['packed'] : HEADER_FLAGS[kind] || [];
    const items = words(kind, flags, KNOWN_OPTS[kind].filter((o) => !flags.includes(o)));
    // the first word of a header is usually the block's name
    return result(items, word, kind === 'figure' || (tokens.length > 1 && !['panel', 'text', 'arrow'].includes(kind)));
  }

  // a body line: find its block
  const above = source.slice(0, lineStart).split('\n');
  let kind = '';
  for (let i = above.length - 1; i >= 0 && !kind; i--) {
    if (/^\S/.test(above[i]) && !/^(\/\/|%)/.test(above[i])) kind = above[i].trim().split(/\s+/)[0].toLowerCase();
  }
  if (!DIRECTIVES[kind] && kind !== 'link') return null;

  if (!tokens.length) {
    const at = coloured();
    if (at !== undefined) return at;
    // Two letters at least: one letter is most often a label
    if (word.length < 2 && !explicit) return null;
    return result((DIRECTIVES[kind] || []).map((d) => {
      const n = COMPLETE_NOTES[`${kind}:${d}`];
      return { text: `${d}: `, label: `${d}:`, note: n ? n[lang === 'zh' ? 1 : 0] : '' };
    }), word, false, wordAt);
  }

  const directive = tokens[0].text.match(/^([a-z]+):$/);
  if (directive && (DIRECTIVES[kind] || []).includes(directive[1])) {
    const name = directive[1];
    const spec = DIRECTIVE_WORDS[`${kind}:${name}`] || (kind === 'sets' && name === 'in' ? null : DIRECTIVE_WORDS[name]);
    if (!spec) return null;
    const byValue = values(kind);
    if (byValue !== undefined) return byValue;
    if (!word && !explicit) return null;
    const items = [...words(kind, spec.flags || [], spec.opts || []), ...(spec.colors ? colours() : [])];
    return result(items, word, false);
  }
  const at = coloured();
  if (at !== undefined) return at;
  if (kind === 'graph') {
    const edge = tokens.some((t) => !t.quoted && /(<->|->|<-|--)/.test(t.text) && !/=/.test(t.text));
    // the word right after the arrow is a node
    if (edge && /(->|<-|--)$/.test(tokens[tokens.length - 1].text)) return null;
    return bodyWords(edge ? 'graph edge' : 'graph node', true);
  }
  if (kind === 'link') return bodyWords('link', tokens.length > 2);
  return BODY_WORDS[kind] ? bodyWords(kind, true) : null;

  /** `label@…`: colours; undefined when the word is not of that form. */
  function coloured() {
    const m = AT_KINDS.includes(kind) ? word.match(/^(.+)@([#\w]*)$/s) : null;
    return m ? result(colours(), m[2], true) : undefined;
  }

  function bodyWords(group, ready) {
    const k = group.split(' ')[0];
    const byValue = values(k);
    if (byValue !== undefined) return byValue;
    if (!ready || (!word && !explicit)) return null;
    const { flags, opts } = BODY_WORDS[group];
    // nodes of a tree take no free words, so a flag there is certain
    return result([...words(k, flags, opts), ...colours()], word, group === 'tree');
  }
}
