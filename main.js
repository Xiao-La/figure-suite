/*
 * Figure Suite — generated bundle. Edit files in src/ and run build.py.
 */

const {
  Plugin,
  Modal,
  Scope,
  FuzzySuggestModal,
  Notice,
  MarkdownView,
  TFile,
  PluginSettingTab,
  Setting,
  setIcon,
  normalizePath,
  getLinkpath,
} = require('obsidian');

// Interface language: T('English text') gives the Chinese text when Obsidian runs in Chinese.
// The English text is the key of ZH (zh.js). `{}` in a key stands for a part that varies; the
// Chinese text takes the parts back as {1}, {2} …, and {1T} translates that part as well.

/** Obsidian's interface language: 'zh' or 'en'. */
function uiLanguage() {
  let l = '';
  try {
    const obs = require('obsidian');
    if (typeof obs.getLanguage === 'function') l = obs.getLanguage(); // Obsidian 1.8.7+
    else if (obs.moment) l = obs.moment.locale(); // older: moment follows the interface language
  } catch (e) { /* fall back to English */ }
  return String(l || '').toLowerCase().startsWith('zh') ? 'zh' : 'en';
}

const I18N = { lang: null, patterns: null };

function T(text) {
  if (I18N.lang == null) I18N.lang = uiLanguage(); // a new language needs a restart anyway
  if (I18N.lang !== 'zh' || typeof text !== 'string') return text;
  if (Object.prototype.hasOwnProperty.call(ZH, text)) return ZH[text];
  if (!I18N.patterns) {
    // The most specific first.
    I18N.patterns = Object.keys(ZH).filter((key) => key.includes('{}'))
      .sort((a, b) => b.replace(/\{\}/g, '').length - a.replace(/\{\}/g, '').length)
      .map((key) => [new RegExp(`^${key.split('{}').map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('([\\s\\S]*?)')}$`), ZH[key]]);
  }
  for (const [pattern, zh] of I18N.patterns) {
    const m = pattern.exec(text);
    if (m) return zh.replace(/\{(\d)(T?)\}/g, (_, n, again) => (again ? T(m[n]) : m[n]));
  }
  return text;
}

// Chinese interface texts, by their English ones (see i18n.js).
const ZH = {
  /* ---- commands, menus, notices ---- */
  'New figure': '新建图形',
  'Edit figure at cursor': '编辑光标处的图形',
  'Copy figure at cursor as PNG': '将光标处的图形复制为 PNG',
  'Save PNG copy of figure at cursor': '将光标处的图形另存为 PNG',
  'Edit figure': '编辑图形',
  'Copy figure as PNG': '将图形复制为 PNG',
  'Insert figure…': '插入图形…',
  'Edit with Figure Suite': '用 Figure Suite 编辑',
  'Copy as PNG': '复制为 PNG',
  'Save PNG copy': '另存为 PNG',
  Edit: '编辑',
  'Copied {} as PNG ({}×)': '已将 {1} 复制为 PNG（{2}×）',
  'Could not copy {} as PNG: {}': '无法将 {1} 复制为 PNG：{2T}',
  'Saved {} ({}×)': '已保存 {1}（{2}×）',
  'Could not save a PNG copy of {}: {}': '无法将 {1} 另存为 PNG：{2T}',
  '{} was not made with Figure Suite (no embedded source).': '{1} 不是用 Figure Suite 制作的（其中没有图形源码）。',
  'Figure Suite: could not load its fonts ({})': 'Figure Suite：无法加载字体（{1}）',
  'Figure Suite: {}': 'Figure Suite：{1T}',

  /* ---- settings ---- */
  Export: '导出',
  'Default format': '默认格式',
  'Format for new figures. SVG stays sharp at any zoom and in PDF export; PNG works everywhere (Pandoc, Word, chat apps). An SVG figure can still be copied or saved as PNG from its right-click menu.':
    '新图形的格式。SVG 在任意缩放和 PDF 导出中都清晰；PNG 到处可用（Pandoc、Word、聊天软件）。SVG 图形仍可从右键菜单复制或另存为 PNG。',
  'PNG resolution': 'PNG 分辨率',
  'Pixel density of PNG exports, including “Copy as PNG” of SVG figures. Inserted links get the 1× width so the figure keeps its size in the note.':
    '导出 PNG 的像素密度，也用于 SVG 图形的“复制为 PNG”。插入的链接会带上 1× 宽度，图形在笔记中的大小不变。',
  Appearance: '外观',
  Background: '背景',
  'White reads well in dark themes too; transparent blends into light notes.': '白色在深色主题下也清楚；透明能融入浅色笔记。',
  White: '白色',
  Transparent: '透明',
  'Font size': '字号',
  'Label size in px (a figure can override it with `figure size=…`).': '文字大小，单位 px（单个图形可用 `figure size=…` 另行指定）。',
  'Linked-list fill': '链表填充色',
  'Default fill of list / chain records (CLRS uses light gray).': 'list / chains 结点的默认填充色（CLRS 用浅灰）。',
  'Light gray': '浅灰',
  Gray: '灰色',
  'Files and links': '文件与链接',
  'File name prefix': '文件名前缀',
  'Embed source in images': '在图片中保存源码',
  'Store the figure source inside the PNG / SVG so it can be reopened with “Edit figure”.': '把图形源码存进 PNG / SVG，之后可用“编辑图形”重新打开。',
  'Insert width in links': '在链接中写入宽度',
  'Add |width to inserted PNG links so high-resolution images display at their natural size.': '给插入的 PNG 链接加上 |宽度，让高分辨率图片按原本大小显示。',
  Panel: '面板',
  'Syntax reference language': '语法速查的语言',
  'Language of the built-in syntax reference. Auto follows Obsidian’s language.': '内置语法速查的语言。“自动”跟随 Obsidian 的语言。',
  Auto: '自动',
  'Earlier drafts': '历史草稿',
  'The last {} figures that were replaced before they were saved, under the history button of the panel. Kept now: {}.':
    '最近 {1} 份还没保存就被替换的图形，在面板的“历史草稿”按钮里。现有 {2} 份。',
  'Delete all': '全部删除',

  /* ---- panel ---- */
  'Edit figure — {}': '编辑图形 — {1}',
  'New figure (draft restored)': '新建图形（已恢复草稿）',
  Templates: '模板',
  'Pick a template…': '选择模板…',
  'replace the source (undo with Mod+Z)': '替换源码（可用 Mod+Z 撤销）',
  'append as another block': '追加为另一个块',
  'No earlier drafts.': '没有历史草稿。',
  'Go back to an earlier draft…': '回到之前的草稿…',
  'New (clear)': '新建（清空）',
  'Syntax help': '语法速查',
  'Language of this reference': '语法速查的语言',
  'Zoom out': '缩小',
  'Reset zoom': '重置缩放',
  'Zoom in': '放大',
  Fit: '适应窗口',
  'Pick a template (first toolbar button), or type e.g.\n\ntree\n  15\n    6\n    18\n\narray A\n  5 2 4 6 1 3\n  shade: 2':
    '选择模板（工具栏第一个按钮），或直接输入，例如\n\ntree\n  15\n    6\n    18\n\narray A\n  5 2 4 6 1 3\n  shade: 2',
  'Copy PNG': '复制 PNG',
  'Copy SVG': '复制 SVG',
  'Save file': '保存文件',
  Update: '更新',
  Insert: '插入',
  'Save & copy link': '保存并复制链接',
  Close: '关闭',
  Undo: '撤销',
  'Use it': '采用',
  'Internal error: {}': '内部错误：{1}',
  'Type a block (array, table, tree, graph, list, chains…) or pick a template.': '输入一个块（array、table、tree、graph、list、chains……），或选择模板。',
  'Line {}': '第 {1} 行',
  ' · click a shape to edit it': ' · 点击图形即可编辑',
  ' · drag graph nodes to move them': ' · 拖动图的结点可移动',
  Label: '文字',
  'Default colour': '默认颜色',
  'Nothing to export yet': '还没有可导出的内容',
  'Copied {} to clipboard': '已将 {1} 复制到剪贴板',
  'Inserted {}': '已插入 {1}',
  'Saved {} — embed link copied': '已保存 {1}，嵌入链接已复制',
  ' at {}× ({}×{} px, shown {} px wide)': '，{1}×（{2}×{3} px，显示宽度 {4} px）',
  'Updated {}{}': '已更新 {1}{2}',
  'Unsaved changes to this figure.': '这个图形有未保存的修改。',
  'Close the panel? The figure stays as a draft.': '关闭面板？图形会留作草稿。',
  'Keep editing': '继续编辑',
  Discard: '放弃',

  /* ---- templates ---- */
  'Arrays & tables': '数组与表格',
  'Array with pointers (partition)': '带指针的数组（划分）',
  'Insertion sort step': '插入排序的一步',
  'Counting sort (several arrays)': '计数排序（多个数组）',
  'Stack / queue': '栈 / 队列',
  'DP table (LCS)': '动态规划表（LCS）',
  Matrix: '矩阵',
  'Binary counter': '二进制计数器',
  Trees: '树',
  'Binary search tree': '二叉搜索树',
  'Heap: tree + array': '堆：树 + 数组',
  'Red-black tree': '红黑树',
  'Rotation (subtree triangles)': '旋转（子树用三角形）',
  'B-tree': 'B 树',
  'Recursion tree': '递归树',
  'Huffman tree': 'Huffman 树',
  'Disjoint-set forest': '不相交集合森林（并查集）',
  Graphs: '图',
  'Undirected graph': '无向图',
  'BFS / DFS state': 'BFS / DFS 状态',
  'Weighted digraph (shortest paths)': '带权有向图（最短路径）',
  'Flow network': '流网络',
  'DAG (auto layered)': 'DAG（自动分层）',
  'Topological order (line)': '拓扑序（排成一行）',
  'Strongly connected components': '强连通分量',
  'Bipartite matching': '二分图匹配',
  'Finite automaton': '有限自动机',
  'Points & segments (geometry)': '点与线段（几何）',
  'Hasse diagram (lattice)': '哈斯图（格）',
  'Linked structures': '链式结构',
  'Doubly linked list': '双向链表',
  'Singly linked list': '单向链表',
  'Hash table with chaining': '散列表（链接法）',
  'Adjacency list + matrix': '邻接表 + 邻接矩阵',
  'Pointers between blocks (page table)': '块之间的指针（页表）',
  'Plots & sets': '函数图与集合',
  'Growth of functions': '函数的增长',
  'Asymptotic bound (O)': '渐近上界（O）',
  'Amortised cost (bars)': '摊还代价（柱状图）',
  'Venn diagram': '维恩图',
  'Complexity classes': '复杂度类',
  'Time & protocols': '时间与协议',
  'Message sequence (TCP)': '消息序列（TCP）',
  'Space-time diagram': '时空图',
  'Interval scheduling': '区间调度',
  'Gantt chart': '甘特图',
  Layout: '布局',
  'Before → after panels': '前 → 后对比',

  /* ---- problems in the source (the API keeps them in English) ---- */
  '{}: {}': '{1}: {2T}',
  '{} (options: {})': '{1}（可用：{2}）',
  rows: '行',
  columns: '列',
  'Bad index range "{}"': '下标范围“{1}”有误',
  'Bad index "{}"': '下标“{1}”有误',
  'ptr: "{}" has no index (write ptr: i=3 or ptr: i 3)': 'ptr：“{1}”没有下标（写成 ptr: i=3 或 ptr: i 3）',
  'ptr: {} needs a number': 'ptr：{1} 需要一个数字',
  'ptr {}: bad index': 'ptr {1}：下标有误',
  'span: expected a range like 2..5': 'span：需要 2..5 这样的范围',
  'arc: expected "i -> j [label]"': 'arc：应写成“i -> j [文字]”',
  'bar: {} is outside {}..{}, skipped': 'bar：{1} 超出 {2}..{3}，已忽略',
  'Index {} is outside {}..{}, skipped': '下标 {1} 超出 {2}..{3}，已忽略',
  'Bad cell "{}" (use (r,c), (r1..r2,c), row=2 or col=3)': '单元格“{1}”有误（可用 (r,c)、(r1..r2,c)、row=2 或 col=3）',
  'Cell {} is outside rows {}..{}, cols {}..{}': '单元格 {1} 超出范围（行 {2}..{3}，列 {4}..{5}）',
  '{}: expected (r,c) -> (r,c) ...': '{1}：应写成 (r,c) -> (r,c) …',
  '{}: a cell is outside rows {}..{}, cols {}..{}': '{1}：有单元格超出范围（行 {2}..{3}，列 {4}..{5}）',
  'span: expected columns like span: 2..3 {x}, or span: row=2 {A}': 'span：应写成 span: 2..3 {x} 或 span: row=2 {A}',
  'span: {} run from {} to {}': 'span：{1T}的范围是 {2} 到 {3}',
  'names: node {} is outside 1..{}': 'names：结点 {1} 超出 1..{2}',
  'Unknown command {} (printed as is)': '未知命令 {1}（按原样显示）',
  'figure size={} is out of range (4–80)': 'figure size={1} 超出范围（4–80）',
  'figure background={}: unknown colour': 'figure background={1}：未知颜色',
  'PNG encoding failed': 'PNG 编码失败',
  'Could not rasterise the SVG': '无法将 SVG 转为位图',
  'this SVG has no width, height or viewBox': '这个 SVG 没有 width、height 或 viewBox',
  'Unknown edge option "{}=" (options: bend, label, color, width, loop, hl)': '未知的边选项“{1}=”（可用：bend, label, color, width, loop, hl）',
  'loop={}: expected above | below | left | right or an angle': 'loop={1}：应为 above | below | left | right 或角度',
  'Node "{}" declared twice (line {})': '结点“{1}”重复声明（第 {2} 行）',
  'Unknown node option "{}=" (options: at, label, left, right, above, below, fill, stroke, r, hl)': '未知的结点选项“{1}=”（可用：at, label, left, right, above, below, fill, stroke, r, hl）',
  'Bad position "{}" (use at=(x,y))': '位置“{1}”有误（写成 at=(x,y)）',
  'curve: bad point "{}"': 'curve：点“{1}”有误',
  'curve: needs at least 2 points like (0,1) (1,2)': 'curve：至少需要 2 个点，如 (0,1) (1,2)',
  'span: expected the names of nodes, like span: a b c -> d': 'span：需要结点名，如 span: a b c -> d',
  'hasse: {} lie on a cycle, so this is not a partial order': 'hasse：{1} 构成环，因此不是偏序',
  'hasse: {} ≤ {} is always true and is not drawn': 'hasse：{1} ≤ {2} 恒成立，不画出',
  'rank: unknown node {}': 'rank：未知结点 {1}',
  '{}: unknown node "{}"': '{1}：未知结点“{2}”',
  'graph r={} is too small for the labels (they need about r={})': 'graph r={1} 放不下文字（大约需要 r={2}）',
  'tree r={} is too small for the labels (they need about r={})': 'tree r={1} 放不下文字（大约需要 r={2}）',
  'group: unknown node in "{}"': 'group：“{1}”中有未知结点',
  'link: {} not found ({} {} has no "{}")': 'link：找不到 {1}（{2} {3} 中没有“{4}”）',
  'link: no block called "{}" (named blocks: {})': 'link：没有名为“{1}”的块（有名字的块：{2}）',
  'link: nothing to link (write link A[1] -> B[2])': 'link：没有内容（写成 link A[1] -> B[2]）',
  'Unknown link option "{}=" (options: bend, route, from, label, color, width)': '未知的 link 选项“{1}=”（可用：bend, route, from, label, color, width）',
  'link route={}: expected hv | vh': 'link route={1}：应为 hv | vh',
  'link from={}: expected center | edge': 'link from={1}：应为 center | edge',
  'link: expected "A[i] -> B[j] [\\"label\\"] [options]"': 'link：应写成“A[i] -> B[j] [\\"文字\\"] [选项]”',
  'Unknown option "{}=" for {}{}': '未知选项“{1}=”，用于 {2}{3T}',
  '{} {}={}: expected {}': '{1} {2}={3}：应为 {4}',
  '{}={}: expected a number': '{1}={2}：应为数字',
  '{}={}: must be at least {}': '{1}={2}：至少为 {3}',
  'Indented line outside a block': '缩进的行不属于任何块',
  'Unknown word "{}" on the figure line (options: {}; flag: packed)': 'figure 行有未知的词“{1}”（选项：{2}；标记：packed）',
  'Unknown block "{}" (expected {}, link, panel or figure)': '未知的块“{1}”（可用：{2}, link, panel 或 figure）',
  'Unknown directive "{}:" in {} (directives: {}{})': '{2} 中有未知指令“{1}:”（可用：{3}{4T}）',
  'Unknown directive "{}:" in {} (directives: {}; quote it if it is a node label)': '{2} 中有未知指令“{1}:”（可用：{3}；如果是结点文字，请加引号）',
  'hl={}: unknown colour': 'hl={1}：未知颜色',
  'plot: {} in "{}"': 'plot：“{2}”中{1T}',
  'points: expected (x,y) pairs': 'points：需要 (x,y) 坐标',
  'bars: expected numbers': 'bars：需要数字',
  '{}: "{}" is not a number (write 3 or 3:n_0)': '{1}：“{2}”不是数字（写成 3 或 3:n_0）',
  '{}: expected a number first': '{1}：开头需要一个数字',
  'plot x={}: expected a range like 0..10': 'plot x={1}：需要 0..10 这样的范围',
  'plot y={}: expected a range like 0..100': 'plot y={1}：需要 0..100 这样的范围',
  'plot: "{}" is not visible in x={}..{}, y={}..{}': 'plot：“{1}”在 x={2}..{3}, y={4}..{5} 内看不到',
  'unexpected "{}"': '出现了多余的“{1}”',
  'expression ends too early': '表达式不完整',
  'missing )': '缺少 )',
  'missing ) after {}(': '{1}( 后缺少 )',
  'unknown name "{}" (variable: n, x, t or k; functions: {})': '有未知的名称“{1}”（变量：n, x, t 或 k；函数：{2}）',
  'empty expression': '表达式为空',
  'Unknown message option "{}=" (options: delay, at, label, color)': '未知的消息选项“{1}=”（可用：delay, at, label, color）',
  'seq: expected an actor (A "label"), a message (A -> B "text") or an event (A * "text")': 'seq：需要参与者（A "文字"）、消息（A -> B "文字"）或事件（A * "文字"）',
  'sets: "{}" not understood (write id "label" (x,y) r= rx= ry= colour)': 'sets：无法识别“{1}”（写成 id "文字" (x,y) r= rx= ry= 颜色）',
  'Unknown set option "{}=" (options: r, rx, ry, label, color)': '未知的集合选项“{1}=”（可用：r, rx, ry, label, color）',
  'sets: "{}" is declared twice': 'sets：“{1}”重复声明',
  'sets: the venn layout draws 1–3 sets; use layout=manual with (x,y) positions for more': 'sets：venn 布局只能画 1–3 个集合；更多集合请用 layout=manual 并给出 (x,y) 位置',
  'sets: "{}" has no (x,y) position (layout=manual)': 'sets：“{1}”没有 (x,y) 位置（layout=manual）',
  'shade: {}': 'shade：{1T}',
  'shade: the region {} is empty in this drawing': 'shade：区域 {1} 在这张图中是空的',
  'in: expected a region and some labels (in: A&B x y)': 'in：需要一个区域和若干文字（in: A&B x y）',
  'in: {}': 'in：{1T}',
  'in: the region {} is empty in this drawing': 'in：区域 {1} 在这张图中是空的',
  'formula ends too early': '公式不完整',
  'no set called "{}" (sets: {})': '没有名为“{1}”的集合（现有：{2}）',
  'empty formula': '公式为空',
  'timeline: expected "name start..end [\\"text\\"] [colour]"': 'timeline：应写成“名称 起..止 [\\"文字\\"] [颜色]”',
  'timeline: "{}" is not a time or a range like 2..5': 'timeline：“{1}”不是时间，也不是 2..5 这样的范围',
  'timeline: {} runs backwards; read as {}..{}': 'timeline：{1} 起止颠倒，按 {2}..{3} 处理',
  'Unknown option "{}=" (options: label, color)': '未知选项“{1}=”（可用：label, color）',
  'mark: expected a time first': 'mark：开头需要一个时间',
  'timeline: to={} must be after from={}': 'timeline：to={1} 必须晚于 from={2}',
  'timeline: some intervals fall outside {}..{} and are cut': 'timeline：有区间超出 {1}..{2}，已截断',
  'timeline ticks={}: more than {} ticks; using a wider step': 'timeline ticks={1}：刻度超过 {2} 个，已改用更大的步长',
  'timeline ticks={}: expected a step, bounds or none': 'timeline ticks={1}：应为步长、bounds 或 none',
  'Unknown word "{}" on tree node (put labels with spaces in quotes; flags: {})': '树结点上有未知的词“{1}”（含空格的文字请加引号；标记：{2}）',
  'Unknown option "{}=" on tree node (options: {})': '树结点上有未知选项“{1}=”（可用：{2}）',
  'Indentation is shallower than the root — starting a new tree (forest)': '缩进比根结点还浅，从这里开始一棵新树（森林）',
  '{}: no node labelled "{}"': '{1}：没有文字为“{2}”的结点',
  'level: expected "<depth> <text>"': 'level：应写成“<层号> <文字>”',
  'level: {} is below the deepest level ({}); skipped': 'level：{1} 超过了最深的一层（{2}），已忽略',
};

/*
 * Generated by tools/subset-fonts.js: CMU Serif (Andrey V. Panov, from Knuth's
 * Computer Modern), subset to the characters figure labels use.
 * Licensed under the SIL Open Font License 1.1 (fonts/OFL.txt).
 */
const FONT_DATA = {
  r: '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AyAAOQMmAEQDGgAnBHAAQgQ3ACcFxgAlBDcAGQQ3ACcDjQA5BAAAlgI5APIEAACWBOMAqgKpAAACOQCuBAAARAUcAHEGAAAXA40AjQQAAM0I4wBxA40AVARwAOcFVgBzAqkAFAjjAHEEAACNAqkAcQY5AHMEAAG2BHAAPwTjAHECOQCuA40A0wONADcEcAB1A8YAcQYAAEIGAABCBgAAQgYAAEIGAABCBgAAQgc5AEIFxgBxBXAARAVwAEQFcABEBXAARALjADkC4wA5AuMAOQLjADkGHABGBgAARAY3AHMGNwBzBjcAcwY3AHMGNwBzBjkAcQYAAEQGAABEBgAARAYAAEQGAAAXBQAASAQAADcEAABWBAAAVgQAAFYEAABWBAAAVgQAAFYFxgBaA40ARAONADkDjQA5A40AOQONADkCN//4AjcARAI3ABUCqQArBAAANwRwAEIEAAA5BAAAOQQAADkEAAA5BAAAOQY5AHMEAABGBHAAQgRwAEIEcABCBHAAQgQ3ACcEcAA3BDcAJwYAAEIEAABWBgAAQgQAAFYGAABCBAAAVAXGAHMDjQBGBcYAcwONAEYFxgBzA40ARgXGAHMDjQBGBhoASAVmAEYGHABGBHAARAVwAEQDjQA5BXAARAONADkFcABEA40ANwVwAEQDjQA5BkUAcwQAADkGRwBxBAAAOQZFAHMEAAA5BkUAcwQAADkGAABEBHAAQgYAAEQEqQA1AuP//gI3/7YC4wA5AjcARALjADkCNwBEBBoAVAJw/64GNwBEBDcAOQUAAEQCNwBEBQAARAI3AEQFAABEAzkARAUAAEQDGABEBQAARAKwAHkGAABEBHAAQgYAAEQEcABCBgAARARwAEIGNwBzBAAAOQgcAI0GOQA3BeMASAMgADkF4wBIAyAAOQRwAHMDJgBEBHAAcwMmAEQEcABxAyYARARwAHMDJgA/BcYASAMcACUFxgBKAxwAJQYAAEQEcABCBgAARARwAEIGAABEBHAAQgYAAEQEcABCBgAARARwAEIGAAAXBOMAcwONADkE4wBzA40AOQTjAHMDjQA5BAAAGQRwAHMDJgBEBcYASgMaACcEAADsBAAAxQQAAMsCOQDLBgACOQI5ABcEAACqBAABCgGNAEwBjQAtAOMAIwI5AK4BVgAfAjkAGwYAAB8COQCuBsYAHwdWAB8EOQAfBuMAHwePAB8GcAAfAgD/wQYAAEIFqQBIBQAARAapAGIFcABEBOMAcwYAAEQGOQBxAuMAOQY5AEQFjQA/B1MATAYAAEQFVgBUBjcAcwYAAEQFcABGBcYAcwXGAEgGOQBxBcYAcQYAADEGOQB1BcYAWgLjADkGOQBxBAAAVANwAFQEAABKAgAAbQQAAFIEAABUBAAAIwRwADcDxgBUA3AAVAPGAFQEAABKBI0AHwIAAHEEOQA3BAAAOQQmAFQDxgAvA8YAVAQ5AFQEHAA9A8YAVAONAFIEjQBUA6kAPQQAAFIEqQBUBHAAVgSpAFQFVgBEAgD/hQQAAFIEOQBUBAAAUgVWAEQEjQAfBJ8AVgQAAEQEAABvBjkASAQAAEQFNwBEBAAAbQMcAHEGIABOBcYAVgVwAEQFcABEBuMASAUAAEQFxgBxBHAAcwLjADkC4wA5BBoAVAipADcIqQBEBhwASAY5AEQGOQBEBgAALQY5AEQGAABCBakASAWpAEoFAABEBjn/+AVwAEQJjQBUBOMAZgY5AEQGOQBEBjkARAY5ADcHUwBMBjkARAY3AHMGOQBEBXAASAXGAHMFxgBIBgAALQapAHEGAAAxBjkARAY5AEQJAABECQAARAccAEgHxgBIBakASAXGAHEJAABEBjkAVAQAAFYEAAA3BAAANwONADMEcAACA40AOQapACEDjQAtBHAAMwRwADMEcAAzBHAAJwVWAD0EcAAzBAAAOQRwADMEcAA3A40ARgQAADMEOQAnBjkARAQ5ABkEcAAzBHAAMwZwADMGcAAzBOMAMwXGADMEAAAzA40ANwYAADMEVgAhA40AOQONADkEOQAxA3AAMwODADcDJgBEAjkAQgI5//YCcP+uBhwAJwYcADMEcAAxBHAAMwRwADMEOQAnBHAAMwgAAHEGOQBEBo0AZgQAACUIjQBEBZkAMwdsAEYFjQArChYARAepADMIOQAhBqkAIQrjAEQJAAAzBHAAIQNWAC0GOQB1BRwAOwY5AHEDjQA3Bo0AJwSyACcGjQAnBLIAJweNAHEE4wA3CAAAcQY5AEQIAABxBjkARAXGAHEDgwA3A40AcQAA/okAAPvjAAD84wAA/RsAAPdQAAD27AY5AEQEcAAzBo0AZgQA/+4FcABGBHAANwUcAEQDjQAzBQAAJQONACUFqQBEBHAAMwmNAFQGqQAhBOMAZgONAC0GOQBEBHAAMwbjAEQFHAAzBjkAJQRwACUHqQBIBVYAMwY5AEQEcAAzB6kARAVWADMIqQBEBjkAMwY5AHEEAAA3BcYAcQONAEQFxgBIBAAAMwYAABcEOQAQBgAAFwQ5ABAGAAAvBDkAGQfjAAoFdgAzBjkARARwADMGOQBEBHAAMwY5AEQEcAA/Bn4ANwSbADcGfgA3BJsANwLjADkJjQBUBqkAIQY5AEQEcAAzBjkANwRwACcGOQBEBHAAMwY5AEQEcAAzBjkARARwADMHUwBMBVYAPQYAAEIEAABWBgAAQgQAAFYHOQBCBcYAWgVwAEQDjQA5BWgANwOpADcFxgA3A6kANwmNAFQGqQAhBOMAZgONAC0EcABUA40AVAY5AEQEcAAzBjkARARwADMGNwBzBAAAOQY5AHEEAAA3BjkAcQQAADcFxgBxA40ANwYAAC0EOQAnBgAALQQ5ACcGAAAtBDkAJwY5AEQEcAAzBQAARAONADMHxgBIBcYAMwYAAC8EOQAZBgAALwQ5ABkEAAAACAAAAAQAAAAIAAAAAqkAAAIAAAABVgAABAAAAAI5AAABmQAAADkAAAAAAAAAAAAAAAAAAAKpABQCqQAUBAAAAAQAAAAIAAAABAABZgI5AJECOQCuAjkAsAI5ALACqf/2AqkAEAKpABACqQASA40AcwONAHMEAABxBqwArgPGAHEBfwAACVMAcwwaAHMDjQDnA40A5QUIAHEDxgBxAqkAAgQAAFwEAABzAuMAmgLjAJYEAABzAqkAAgHeAAAFxgBxBRwAcQY5ACUIOQAlBHAARAXGAAQGRwBxBVYABgapAGIDxgArA3AAAASpADcEcAA3BHAANwapADcANwAAAAAAAAAAAUgAAAFIAAABSAAAAUgAAAH8AAAChAAABeQAAAhIAAAJ4AAAC3wAAAvMAAAMSAAADMQAAA3MAAAOdAAADugAAA8kAAAPdAAAD9QAABCgAAARPAAAEkAAABOUAAAUVAAAFZgAABa0AAAXZAAAGHAAABmAAAAZ6AAAGqQAABr8AAAbZAAAG/wAAB0QAAAepAAAH2wAACBgAAAhfAAAIjAAACOYAAAknAAAJgQAACdMAAAn8AAAKNgAACn0AAArBAAALEgAAC2AAAAuPAAALywAADC4AAAyOAAAM7gAADS4AAA1yAAANmgAADgUAAA5HAAAOgQAADrgAAA7NAAAO4gAADvcAAA8JAAAPGQAADzEAAA+GAAAPwAAAD/0AABA8AAAQdgAAELUAABEmAAARbwAAEaAAABHbAAASIAAAEkQAABKoAAAS7wAAExkAABNeAAATnAAAE9wAABQzAAAUZwAAFJ0AABTFAAAU/gAAFTkAABV0AAAVnwAAFdoAABXqAAAWKQAAFk4AABZOAAAWcAAAFrgAABcpAAAXlgAAGAAAABgeAAAYhAAAGN8AABkYAAAZLwAAGTYAABnEAAAZ0gAAGfcAABofAAAaOQAAGoQAABq6AAAazQAAGu0AABsmAAAbSgAAG5MAABvTAAAcEwAAHE0AAByaAAAc6wAAHTgAAB3CAAAeFAAAHoIAAB7uAAAfVgAAH8oAACADAAAgPAAAIG4AACCrAAAg9wAAIV8AACGeAAAh3AAAIhUAACJhAAAiqQAAIuwAACNAAAAjkwAAI+AAACQ6AAAkgwAAJMYAACUxAAAllAAAJfgAACZXAAAmzwAAJ0EAACexAAAoGgAAKGUAACisAAAo8wAAKTkAACmNAAApvgAAKewAACoXAAAqVAAAKqMAACsNAAArRQAAK30AACuvAAAsAAAALEQAACxqAAAsqQAALPAAAC01AAAteQAALcsAAC4TAAAuVgAALrIAAC7pAAAvRwAAL5sAADAIAAAwWQAAMMoAADEgAAAxawAAMbgAADH+AAAyTwAAMpYAADLtAAAzNQAAM3wAADPaAAA0JgAANHYAADTZAAA1HAAANYEAADXHAAA2LAAANoEAADb2AAA3PQAAN50AADgYAAA4gQAAOREAADlzAAA58wAAOmYAADryAAA7TAAAO58AADwDAAA8ZQAAPJQAADy8AAA9AgAAPU4AAD2FAAA9pwAAPekAAD4gAAA+ggAAPuUAAD86AAA/bQAAP8wAAEANAABAbgAAQLMAAEEEAABBNgAAQYwAAEHAAABCHQAAQnIAAELaAABDOgAAQ5wAAEPsAABEOgAARIIAAEUJAABFZQAARdkAAEYmAABGoQAARuwAAEdbAABHzQAASDQAAEiUAABJGwAASZoAAEoQAABKfwAAStUAAEsaAABLdAAAS8MAAEwOAABMSgAATKUAAEz7AABNUwAATaQAAE4HAABOXgAATr4AAE8SAABPZAAAT6oAAE/iAABQJwAAUGAAAFCrAABQ3gAAUN4AAFDeAABQ3gAAUN4AAFDeAABQ3gAAUN4AAFDeAABQ3gAAUN4AAFDeAABQ3gAAUN4AAFD4AABREgAAUSwAAFFSAABRbAAAUaAAAFHgAABR8wAAUk4AAFKyAABS7gAAUy0AAFOJAABT4AAAVDYAAFRoAABUsgAAVOIAAFUDAABVTgAAVYUAAFXXAABWIwAAVkwAAFadAABW2wAAVywAAFd6AABXzAAAV/sAAFg+AABYfwAAWK0AAFjzAABZQAAAWZkAAFnbAABaOgAAWoIAAFrJAABbMAAAW6cAAFv6AABcVAAAXJAAAFz2AABdUQAAXa0AAF3pAABeKQAAXm0AAF7EAABfDAAAX2cAAF+PAABf5QAAYBoAAGB0AABgngAAYQ0AAGE1AABheQAAYa0AAGHpAABiHgAAYk4AAGKHAABi1gAAYxcAAGN0AABjwAAAZAAAAGRWAABkjgAAZNgAAGU9AABlmAAAZewAAGYrAABmYgAAZqMAAGblAABnJgAAZ2YAAGeXAABn7AAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGgwAABoMAAAaDAAAGg3AABoPgAAaEQAAGhQAABoXAAAaHIAAGiEAABopAAAaLYAAGjZAABpFQAAaTQAAGlTAABpkgAAaeMAAGpQAABqaAAAan8AAGqwAABqsAAAa0kAAGwAAABsHQAAbDoAAGzNAABtNgAAbVEAAG13AABtlQAAbZUAAG2VAABtlQAAbZUAAG2VAABtlQAAbZUAAG2VAABtlQAAbZUAAG2VAABtlQAAbhIAAG4oAABujgAAbo4AAG6OAABujgAAbo4AAG6OAABujgAAQAAArwAngAIAAAAAAACAAEAAgAWAAABAAMTAAAAAAAAAAwAlgADAAEECQAAANAAAAADAAEECQABABIA0AADAAEECQACAAoA4gADAAEECQADAFYA7AADAAEECQAEAB4BQgADAAEECQAFABwBYAADAAEECQAGABwBfAADAAEECQAMAEQBmAADAAEECQANAZ4B3AADAAEECQAOADQDegADAAEECQDIABYDrgADAAEECQDJADADxABDAG8AbgB2AGUAcgB0AGUAZAAgAGIAeQAgAEEAbgBkAHIAZQB5ACAAVgAuACAAUABhAG4AbwB2ACAAZgByAG8AbQAgAFQAZQBYACAAZgBvAG4AdABzAC4AIABTAG8AbQBlACAAZwBsAHkAcABoAHMAIABhAHIAZQAgAGMAbwBwAGkAZQBkACAAZgByAG8AbQAgAEIAbAB1AGUAIABTAGsAeQAgAGYAbwBuAHQAcwAgAHIAZQBsAGUAYQBzAGUAZAAgAGIAeQAgAEEATQBTAC4AQwBNAFUAIABTAGUAcgBpAGYAUgBvAG0AYQBuAEYAbwBuAHQARgBvAHIAZwBlACAAMgAuADAAIAA6ACAAQwBNAFUAIABTAGUAcgBpAGYAIABSAG8AbQBhAG4AIAA6ACAAMQA4AC0ANgAtADIAMAAwADkAQwBNAFUAIABTAGUAcgBpAGYAIABSAG8AbQBhAG4AVgBlAHIAcwBpAG8AbgAgADAALgA3AC4AMAAgAEMATQBVAFMAZQByAGkAZgAtAFIAbwBtAGEAbgBoAHQAdABwADoALwAvAGMAbQAtAHUAbgBpAGMAbwBkAGUALgBzAG8AdQByAGMAZQBmAG8AcgBnAGUALgBuAGUAdAAvAFQAaABpAHMAIABGAG8AbgB0ACAAUwBvAGYAdAB3AGEAcgBlACAAaQBzACAAbABpAGMAZQBuAHMAZQBkACAAdQBuAGQAZQByACAAdABoAGUAIABTAEkATAAgAE8AcABlAG4AIABGAG8AbgB0ACAATABpAGMAZQBuAHMAZQAsACAAVgBlAHIAcwBpAG8AbgAgADEALgAxAC4ACgBUAGgAaQBzACAAbABpAGMAZQBuAHMAZQAgAGkAcwAgAGMAbwBwAGkAZQBkACAAdABvAGcAZQB0AGgAZQByACAAdwBpAHQAaAAgAHQAaABpAHMAIABmAG8AbgB0ACAAcABhAGMAawBhAGcAZQAgAGkAbgAgAE8ARgBMAC4AdAB4AHQALAAKAGEAbgBkACAAaQBzACAAYQBsAHMAbwAgAGEAdgBhAGkAbABhAGIAbABlACAAdwBpAHQAaAAgAGEAIABGAEEAUQAgAGEAdAA6ACAAaAB0AHQAcAA6AC8ALwBzAGMAcgBpAHAAdABzAC4AcwBpAGwALgBvAHIAZwAvAE8ARgBMAGgAdAB0AHAAOgAvAC8AcwBjAHIAaQBwAHQAcwAuAHMAaQBsAC4AbwByAGcALwBPAEYATABXAGUAYgBmAG8AbgB0ACAAMQAuADAAVwBlAGQAIABBAHUAZwAgADIAOQAgADEAMwA6ADUAMQA6ADAANQAgADIAMAAxADIAAA==',
  i: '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BEsAqgRLAKoESwCqBEsAqgPhAKoEFv/4A+EAqgXxAHkEFgDdBfEAeQQWAN0F8QB5BBYA2wW4ATMDrgDhBbgBMwOuAOEFuAEzA64A4QW4ATMDrgDhBgoAgQQWAN0GCgCBBBYA2wVsAH8DrgDpBWwAfwOuAOkFbAB/A64A5wVsAH8DrgDpBi8BMwOuAG0GLwExA64AbQYvATMDrgBtBfEAfwQWAJoDFAB1AnIAqgMUAHUCcgCqBDMAwQKn/7gFBAB/AgoAwQUEAH8CCgDBBQQAfQKNAIsF8QB/BH4AqgXxAH8EfgCqBiABLwQWAOEH4QFKBbgA2wXUAIEDXgCqBdQAgQNeAKoEfgCYA0UAmgR+AJgDQwCcBH4AmANFAGoEfgCYA0UAmgW4AWgCpwBqBbgBZgKnALwF8QGeBEkAqgXxAZ4ESQCqBfEBngRLAKoF8QGeBEsAqgXxAZ4E5wCkA0MAfwTnAKQDQwB/BOcApANDAH8Ccv/NBH4AmANDAJwFuAFmAqcAbAOuAc8DrgH4BBYCKQJ0AiEGgQOmAnQAGQQWAfwEFgInAY0BXAGN/9EA4//DAjkAdQFWAS8COQDsBgAAQgI5AW0GxgEvB1YBLwQ5AS8G4wEvBuMBLwZwAS8CAAB/BgAAQgWpAEoFAABEBqkAZgVwAEQE4wB5BgAARAY5AQYC4wA3BjkARAWNAD8HUwBMBgAARAVWAGYGOQEGBgAARAVwAEYFxgB7BcYBMQWNAWIFxgEXBgAALwY5AYsFxgCeAuMANwWNAWIEcACwAxwAbQQiAOECAACBBAAAzQRwALADjf/lBAAAwQO8ALADHABtA1YAkQQiAOEEHADuAgAAgQQ5AJgDmQAbBAD/6QNWAN8DVgCFA8YAsgSNAJwDxgCDA1YAuAQAALYDqQDpBCIAzQSpALoDxv/0BHAAzQVWAJMCAACBBAAAzQPGALIEAADNBVYAkwQcAO4EAADNBAAAzwY5ANkEAACmBTkARAQAABADHACWBiAATAXGAcEFbAB/BWwAfwa+AW0FBAB9BbgBMQR+AJgDFAB1AxQAdQQzAMEIZACPCGQAfwYIAWgGJAB/BiYAfwXxAV4GJgB/BfEAeQWhAIUFnwCFBQQAfQYm/9cFbAB/CTcAiwTnAOEGJgB/BiYAfwYkAH8GJgCPBysAhwYmAH8GIAEvBiYAfwVsAIEFuAEzBbgBbQXxAV4GiwE/BfEAaAYmAH8GJgHNCLQAfQi0AH8G8wFqB5UAgwWhAIUFuAD2CLIAfwYmAIsD8QC4A8wAuAPxAMUDYADNA8wAuAOJAMQIYgCRA64AhQR+AKoEfgCqBBYAqgRLAHEF7QBzBH4AqgPMALwEfgCqBAwAHwOJALwGiQCqBBYAqgVwALYEUQCHBIkAqgRLAKoGiwCqBpUAqgPhALwFTwCqBBYAqgOJAHMFyACqBEsAcwOJAMUDiQDZA64AaANgAM0DiQC4A0MAnAJyAKoCcgCqAnL/uAWFAHEFuACqBBYAaAQWAKoEfgCqBBYAqgRLAG0HxAElBOcAxQZyAVYFuACqCEkAfwWZAKoHOwB9BRwAcwmwAH8G8wCqB/0AXAW4AEIKcAB/B8QAqgR+AAgDeAAZBiABtgTnAKwGIAEtA64A2wZyAa4E6wCqBnIBrgTrAKoHXAEpBJ0AsgfEASUE5wDFB8QBJQTnAMUFuAElA4kAsAOuAHkAAP+oAAD9AAAA/goAAP4/AAD4RgAA9/oGJgB/BIkAqgZyAVYEFgEzBWwAgQQMAB8FHgB/BEsAUAUEAH0DYADNBaEAfwP7AQgJNwCLCGIAkQTnAOEDrgBcBiYAfwQgAKoGwgB/BH4AqgYmAH8DrgCaB3gBagUCAOwGJgB/BIkAqgd4AH8FagCqCGQAfwW4AKoGIAEbA+cAzQW4ATEDiQCiBbgBbQaVAKoF8QGeBOsAqgXxAaAE6wCqBfEAagQoAG0HrAExBcIA7AYmAc0EVgCsBiYBzQRLAKwGJgB/BBYAmgZ4AWYEnQEOBngBZgSdAQ4DFAB1CTcAiwhiAJEGJgB/BBYAqgYmAI8EVgBxBiYAfwQWAKoGJgB/BiYBzQRLAKwHKwCFBfcAcwXxAHkD8QC4BfEAeQPxALgHEAB5BbgA3QVsAH8DiQDFBWIA6QOJAKoFuADsA4kAqgk3AIsIYgCRBOcA4QOuAIUEfgC+A64AXAYmAH8EfgCqBiYAfwR+AKoGIAEvBBYA4QYgAS0EFgDdBiABLQQWAN0FuAD2A4kAcwXxAV4EFgCqBfEBXgQWAKoF8QFeBBYAqgYmAc0ESwCqBQQAfQNgAM0HlQCDBU8AqgXxAGoERwCHBfEAagRRAIcEFgAACC0AAAQWAAAILQAAAroAAAIMAAABXAAABBYAAAJ0AAABoQAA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AAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnhAAB54QAAeeEAAHnwAAB5/wAAeggAAHoWAAB6JAAAek0AAHpuAAB6jAAAepwAAHq6AAB63AAAexUAAHtJAAB7gQAAe9sAAHxEAAB8WwAAfHYAAHykAAB8pAAAfUQAAH33AAB+GQAAflsAAH77AAB/ZQAAf38AAH+fAAB/0AAAf9AAAH/QAAB/0AAAf9AAAH/QAAB/0AAAf9AAAH/QAAB/0AAAf9AAAH/QAAB/0AAAgGYAAIB4AACAnQAAgJ0AAICdAACAnQAAgJ0AAICdAACAnQAAQAAAqoA0gAIAAAAAAACAAEAAgAWAAABAAMhAAAAAAAAAAwAlgADAAEECQAAANAAAAADAAEECQABABIA0AADAAEECQACAAwA4gADAAEECQADAFgA7gADAAEECQAEACABRgADAAEECQAFABwBZgADAAEECQAGAB4BggADAAEECQAMAEQBoAADAAEECQANAZ4B5AADAAEECQAOADQDggADAAEECQDIABYDtgADAAEECQDJADADzABDAG8AbgB2AGUAcgB0AGUAZAAgAGIAeQAgAEEAbgBkAHIAZQB5ACAAVgAuACAAUABhAG4AbwB2ACAAZgByAG8AbQAgAFQAZQBYACAAZgBvAG4AdABzAC4AIABTAG8AbQBlACAAZwBsAHkAcABoAHMAIABhAHIAZQAgAGMAbwBwAGkAZQBkACAAZgByAG8AbQAgAEIAbAB1AGUAIABTAGsAeQAgAGYAbwBuAHQAcwAgAHIAZQBsAGUAYQBzAGUAZAAgAGIAeQAgAEEATQBTAC4AQwBNAFUAIABTAGUAcgBpAGYASQB0AGEAbABpAGMARgBvAG4AdABGAG8AcgBnAGUAIAAyAC4AMAAgADoAIABDAE0AVQAgAFMAZQByAGkAZgAgAEkAdABhAGwAaQBjACAAOgAgADEAOAAtADYALQAyADAAMAA5AEMATQBVACAAUwBlAHIAaQBmACAASQB0AGEAbABpAGMAVgBlAHIAcwBpAG8AbgAgADAALgA3AC4AMAAgAEMATQBVAFMAZQByAGkAZgAtAEkAdABhAGwAaQBjAGgAdAB0AHAAOgAvAC8AYwBtAC0AdQBuAGkAYwBvAGQAZQAuAHMAbwB1AHIAYwBlAGYAbwByAGcAZQAuAG4AZQB0AC8AVABoAGkAcwAgAEYAbwBuAHQAIABTAG8AZgB0AHcAYQByAGUAIABpAHMAIABsAGkAYwBlAG4AcwBlAGQAIAB1AG4AZABlAHIAIAB0AGgAZQAgAFMASQBMACAATwBwAGUAbgAgAEYAbwBuAHQAIABMAGkAYwBlAG4AcwBlACwAIABWAGUAcgBzAGkAbwBuACAAMQAuADEALgAKAFQAaABpAHMAIABsAGkAYwBlAG4AcwBlACAAaQBzACAAYwBvAHAAaQBlAGQAIAB0AG8AZwBlAHQAaABlAHIAIAB3AGkAdABoACAAdABoAGkAcwAgAGYAbwBuAHQAIABwAGEAYwBrAGEAZwBlACAAaQBuACAATwBGAEwALgB0AHgAdAAsAAoAYQBuAGQAIABpAHMAIABhAGwAcwBvACAAYQB2AGEAaQBsAGEAYgBsAGUAIAB3AGkAdABoACAAYQAgAEYAQQBRACAAYQB0ADoAIABoAHQAdABwADoALwAvAHMAYwByAGkAcAB0AHMALgBzAGkAbAAuAG8AcgBnAC8ATwBGAEwAaAB0AHQAcAA6AC8ALwBzAGMAcgBpAHAAdABzAC4AcwBpAGwALgBvAHIAZwAvAE8ARgBMAFcAZQBiAGYAbwBuAHQAIAAxAC4AMABXAGUAZAAgAEEAdQBnACAAMgA5ACAAMQAzADoANQAwADoANAA2ACAAMgAwADEAMgAA',
  b: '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BNkATgPIAEwDnwBOA5MAKwUaAFwE2QA1BqMAMwTZAC0E2QAtBBYAQgSZAKACjQEIBJkAoAWfAMMDEAAAAswAxQSZAE4F4QCBBvMAJwQ7AKQEmQDHCjcAgQQWAD8FHAEEBiAAgwMQABkKNwCBBJkApAMQAIMHJgCDBJkB8gUcAFoFnwCBAjMAeQQWANEEFgA/BRwAhQRYAIEG8wBUBvMAVAbzAFQG8wBUBvMAVAbzAFIIUwBSBqMAgQYKAFAGCgBQBgoAUAYKAFADfABEA3wARAN8AEQDfAA5Bw4AUAczAFAG5wCDBucAgwbnAIMG5wCDBucAgwcmAIEHEgBQBxIAUAcSAFAHEgBQBvMAJwXGAFAExgBIBHgAQgR4AEIEeABCBHgAQgR4AEIEeABCBqMATAQWAE4ENwBCBDcAQgQ3AEIENwBCAo3/9wKNAGACjQAWAxAAGwSZAD8FGgBcBJkAQgSZAEIEmQBCBJkAQgSZAEIHJgCDBJkAPwUaAFwFGgBcBRoAXAUaAFwE2QAtBRwASATZAC0G8wBUBHgAQgbzAFQEeABCBvMAUgR4AD8GowCDBBYATgajAIMEFgBOBqMAgwQWAE4GowCDBBYATgcMAFAGegBOBw4AUAUcAE4GCgBQBDcAQgYKAFAENwBCBgoAUAQ3AD8GCgBQBDcAQgc7AIMEmQBCBzsAgwSZAEIHOwCDBJkAQgczAFAFGgBcBV4AIwN8ABUCjf+yA3wARAKNAGAEwAAvAs7/jQWHAFACjQBgBYcAUAQEAGAFhwBQAxYAhQczAFAFGgBcBzMAUAUaAFwG5wCDBJkAQglaAKoHJgA/BuUAUAPIAEwG5QBQA8gATAUaAIMDoQBOBRoAgwOfAE4FHACBA6EATgUaAIMDoQBOBmYAVAOTACsGZgBWA5MAKwcSAFAFGgBcBxIAUAUaAFwHEgBQBRoAXAcSAFAFGgBcBvMAJwWdAIMEFgBCBZ0AgwQWAEIFnQCDBBYAQgTMAC0FGgCDA58ATgZmAFYDkwArBJkBBgSZAOwEmQDfAo0AxwbzAoMCjf/2BJkAwwSZAS0CFgCPAhYARAFJAC8C4wDRAdIAWALj//oHdgBYAuMA0QhaAFgJiQBYBZ8AWAhaAFgJgwBYCBAAWAKf/64HdgBzBwoAeQYAAHcIOQCaBocAdwYWAKQHtgB3B7AApAPMAGsHugB3Bu0AcQlPAH8HtgB3Bp8AgwdwAKQHtgB3BsYAdwcmAKQG6QB1B7AApAcmAKQHdgBmB7AApgcmAIkDzAAxB7AApAU9AIMEWgCDBQYARgKfAKQFBgB1BT0AgwUGADsFxgBgBMAAgQSTAIMEwACDBQYARgXpAC8C1wCkBYMAYAUGAGAFnwCDBPkATATAAIMFSQCDBSYAZAT5AIMEtgCBBbAAgwSfAGIFPQB1BdIAgwWNAIMGCgCDBp8AjwKf/3EFBgB1BUkAgwUGAHUGnwCPBekALwXEAIMFBgBvBQYAjQewAHUFBgCPBkMAdwUGAJMD8wCkB5UAugcmAIMGCgBQBgoAUAesAFQFhwBQBqMAgQUaAIMDfABEA3wAOQTAAC8J3wA/Cd8AUAcGAFQHNQBQBzUAUAbzAD8HNQBQBvMAVAaLAFAGiwBQBYcAUAc1//wGCgBQCu0AYAWfAHUHNQBQBzUAUAc1AFAHNQA/CLoAUgc1AFAG5wCDBzUAUAZJAFAGowCDBmYAVAbzAD8HqQCBBvMARgc1AFAHNQBQCqUAUAqlAFAIDgBUCQAAUAaLAFAGowCBCi8AUAc1AGAEeABCBJkAPwSZAEgD9wBEBRwACAQ3AEIHqQAnBBYANQUcAEQFHABEBRwARAUcAC0GIABUBRwARASZAEIFHABEBRwASAQWAE4EWgA5BNsALQcmAE4E2wAtBRwARAUcAEQHhwBEB4cARAV+ADkGowBEBJkARAQWAD8G5QBEBNsAJwQ3AEIENwBCBNsAQgPXAEIECgA/A58ATgKNAF4Cjf/bAs7/jQbnAC0G5wBEBRwAQgUcAEQFHABEBNsALQUcAEQJcACBB2YATgeRAHsEmQArCesAUAZwAEQJNwBcBu0ARAxYAFAJXABECYMAJwepACcMoQBQClgARAUcAC8D1AA1ByYAgwXhAEIG6QCBBBYAPweRADMFegAzB5EAMwV6ADMIsACBBZ8APwlwAIEHZgBOCXAAgQdmAE4GowCBBAoAPwQWAIEAAP4xAAD7IwAA/IsAAPysAAD18AAA9UwHNQBQBRwARAeRAHsEmf+6BkkAUAUcAEgFpwBQA/cARAWHACsD9wArBsgAUAUcAEQK7QBgB6kAJwWfAHUEFgA1BzUAUAUcAEQH+QBQBeEARAc1ACsFHAArCKkAVAYCADkHNQBQBRwARAi4AFAGAgBECf0AUAcmAEQHJgCBBJkAPwajAIEEFgBOBmYAVARaADkG8wAnBNsAGQbzACcE2wAZBvMARgTbAC0JNwAMBigAOQc1AFAFHABEBzUAUAUcAEQHNQBQBRwAWgfvAD8FxAA/B+8APwXEAD8DfABECu0AYAepACcHNQBQBRwARAc1AD8FHAAtBzUAUAUcAEQHNQBQBRwARAc1AFAFHABECLoAUgYgAFQG8wBUBHgAQgbzAFQEeABCCFMAUgajAEwGCgBQBDcAQgZcAD8ENwA/BqMAPwQ3AD8K7QBgB6kAJwWfAHUEFgA1BRwAYAQWAGAHNQBQBRwARAc1AFAFHABEBucAgwSZAEIG6QCBBJkAPwbpAIEEmQA/BqMAgQQWAD8G8wA/BNsALQbzAD8E2wAtBvMAPwTbAC0HNQBQBRwARAWHAFAD9wBECQAAUAajAEQG8wBGBNsALQbzAEYE2wArBJkAAAkzAAAEmQAACTMAAAMQAAACTQAAAYkAAASZAAACjQAAAdcAAABBAAAAAAAAAAAAAAAAAAADEAAZAxAAGQSZAAAEmQAACTMAAASZAX0CjQCFAo0ApgKNAKYCjQCmA0n/0QNJ//IDSf/yA0n/8gQWAIEEFgCBBJkAgQenAKYEWACBAX8AAAq6AIMOagCDBBYBCAQWAQgFPQCDBFgAgQNsAB0EmQBeBJkAgwNRAI8DUQCgBJkAgwNsAB0B3wAABqMAgQXhAIEHdAAkCYMAMQUcAE4HJgAhBzsAgwYgAAQIOQCaBFgAMwOPAAAFXgA/BRwAPwUcAD8HqQA/AD8AAAAAAAAAAAFIAAABSAAAAUgAAAFIAAAB3AAAAkAAAATsAAAGeAAACBQAAAmoAAAJ+AAACnQAAArsAAAL9AAADKwAAA0wAAANbAAADcAAAA4gAAAO/AAAD5wAABCkAAASAAAAEsgAABQkAAAVNAAAFhgAABcsAAAYXAAAGMwAABmIAAAZ3AAAGjgAABqQAAAbuAAAHTwAAB34AAAe9AAAIAAAACCcAAAiAAAAIwQAACRQAAAlVAAAJdAAACacAAAnmAAAKEwAACl8AAAqqAAAK2AAACw8AAAtzAAAL8QAADFcAAAyPAAAM0QAADPoAAA0wAAANbQAADaUAAA3cAAAN8QAADgMAAA4YAAAOKgAADjwAAA5UAAAOpAAADtwAAA8aAAAPWwAAD5YAAA/SAAAQRwAAEIgAABC3AAAQ8wAAETQAABFUAAARqwAAEekAABIVAAASVwAAEpIAABLKAAATWAAAE4wAABPEAAAT6AAAFCEAABRVAAAUjQAAFMMAABT/AAAVDwAAFVkAABWAAAAVgAAAFaUAABXyAAAWgQAAFuIAABc/AAAXXwAAF8gAABgeAAAYRgAAGGMAABhqAAAY7AAAGPoAABkhAAAZWQAAGW0AABm2AAAZ7wAAGgMAABokAAAaWAAAGnsAABrCAAAbAQAAG0IAABt5AAAbxAAAHBEAABxYAAAcsgAAHQsAAB14AAAd5QAAHkwAAB69AAAe7gAAHyQAAB9NAAAfiAAAH8QAACArAAAgagAAIKsAACDiAAAhMAAAIXcAACG4AAAiCgAAIl8AACKpAAAjBAAAI1EAACONAAAj+gAAJFsAACS2AAAlEQAAJYIAACXsAAAmXAAAJs4AACcdAAAnbAAAJ7QAACf7AAAoVgAAKIgAACi1AAAo3gAAKR0AACl0AAAp0wAAKhAAACpJAAAqgQAAKs8AACsZAAArQgAAK4YAACvOAAAsEgAALFQAACykAAAs6QAALSsAAC2IAAAtuwAALhMAAC5eAAAuyQAALxYAAC+BAAAv1gAAMCEAADBrAAAwtAAAMQIAADFJAAAxogAAMe4AADIvAAAyjQAAMskAADMZAAAzeQAAM7wAADQgAAA0aAAANMkAADUeAAA1kgAANdwAADY3AAA2tgAANxsAADetAAA4DAAAOI4AADjWAAA5IQAAOXQAADmZAAA5vgAAOesAADoLAAA6RwAAOn8AADrAAAA69AAAOz4AADt6AAA7tgAAO+EAADxAAAA8jgAAPO4AAD06AAA9jAAAPdQAAD4tAAA+iwAAPxsAAD9kAAA/+AAAQD4AAEC2AABBLAAAQZkAAEIyAABClQAAQxIAAEOLAABEAgAARE0AAESQAABE4QAARTUAAEV+AABFvAAARhkAAEZsAABGzQAARyUAAEeKAABH2wAASDQAAEh6AABIvQAASP4AAElDAABJjQAASdEAAEnRAABJ0QAASdEAAEnRAABJ0QAASdEAAEnRAABJ0QAASdEAAEnRAABJ0QAASdEAAEnRAABJ6wAASgMAAEocAABKRAAASlsAAEqFAABKxQAAStsAAEs1AABLiwAAS70AAEv/AABMVwAATLQAAEz/AABNMAAATXcAAE2nAABNxgAATg0AAE5CAABOhgAATtAAAE7vAABPNgAAT1sAAE+pAABP8QAAUEQAAFB2AABQrQAAUOgAAFEkAABRXQAAUaQAAFH1AABSMAAAUooAAFLYAABTGQAAU3kAAFPLAABUKgAAVHMAAFSoAABVGAAAVVYAAFW0AABV8wAAVjoAAFaIAABW1wAAVxAAAFd9AABXpwAAV/kAAFgsAABYggAAWKoAAFkqAABZUQAAWZIAAFnHAABZ+AAAWjAAAFpfAABanAAAWu4AAFsuAABbhgAAW9oAAFwdAABcdwAAXKkAAFz2AABdWwAAXcgAAF4oAABeXgAAXpUAAF7dAABfIgAAX2YAAF+kAABf1gAAYAMAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgUQAAYFEAAGBRAABgWAAAYF8AAGBlAABgcQAAYH0AAGCbAABgrQAAYMsAAGDeAABg/wAAYSAAAGFAAABhYAAAYZcAAGHUAABiOgAAYlAAAGJrAABimwAAYpsAAGLpAABjTAAAY2sAAGOHAABkPgAAZI4AAGSsAABk1AAAZPMAAGTzAABk8wAAZPMAAGTzAABk8wAAZPMAAGTzAABk8wAAZPMAAGTzAABk8wAAZPMAAGVnAABlewAAZbYAAGW2AABltgAAZbYAAGW2AABltgAAZbYAAEAAAKtAJsACAAAAAAAAgABAAIAFgAAAQAC0QAAAAAAAAAMAJYAAwABBAkAAADQAAAAAwABBAkAAQASANAAAwABBAkAAgAIAOIAAwABBAkAAwByAOoAAwABBAkABAAcAVwAAwABBAkABQAcAXgAAwABBAkABgAaAZQAAwABBAkADABEAa4AAwABBAkADQGeAfIAAwABBAkADgA0A5AAAwABBAkAyAAWA8QAAwABBAkAyQAwA9oAQwBvAG4AdgBlAHIAdABlAGQAIABiAHkAIABBAG4AZAByAGUAeQAgAFYALgAgAFAAYQBuAG8AdgAgAGYAcgBvAG0AIABUAGUAWAAgAGYAbwBuAHQAcwAuACAAUwBvAG0AZQAgAGcAbAB5AHAAaABzACAAYQByAGUAIABjAG8AcABpAGUAZAAgAGYAcgBvAG0AIABCAGwAdQBlACAAUwBrAHkAIABmAG8AbgB0AHMAIAByAGUAbABlAGEAcwBlAGQAIABiAHkAIABBAE0AUwAuAEMATQBVACAAUwBlAHIAaQBmAEIAbwBsAGQARgBvAG4AdABGAG8AcgBnAGUAIAAyAC4AMAAgADoAIABDAE0AVQAgAFMAZQByAGkAZgAgAEIAbwBsAGQAIABFAHgAdABlAG4AZABlAGQAIABSAG8AbQBhAG4AIAA6ACAAMQA4AC0ANgAtADIAMAAwADkAQwBNAFUAIABTAGUAcgBpAGYAIABCAG8AbABkAFYAZQByAHMAaQBvAG4AIAAwAC4ANwAuADAAIABDAE0AVQBTAGUAcgBpAGYALQBCAG8AbABkAGgAdAB0AHAAOgAvAC8AYwBtAC0AdQBuAGkAYwBvAGQAZQAuAHMAbwB1AHIAYwBlAGYAbwByAGcAZQAuAG4AZQB0AC8AVABoAGkAcwAgAEYAbwBuAHQAIABTAG8AZgB0AHcAYQByAGUAIABpAHMAIABsAGkAYwBlAG4AcwBlAGQAIAB1AG4AZABlAHIAIAB0AGgAZQAgAFMASQBMACAATwBwAGUAbgAgAEYAbwBuAHQAIABMAGkAYwBlAG4AcwBlACwAIABWAGUAcgBzAGkAbwBuACAAMQAuADEALgAKAFQAaABpAHMAIABsAGkAYwBlAG4AcwBlACAAaQBzACAAYwBvAHAAaQBlAGQAIAB0AG8AZwBlAHQAaABlAHIAIAB3AGkAdABoACAAdABoAGkAcwAgAGYAbwBuAHQAIABwAGEAYwBrAGEAZwBlACAAaQBuACAATwBGAEwALgB0AHgAdAAsAAoAYQBuAGQAIABpAHMAIABhAGwAcwBvACAAYQB2AGEAaQBsAGEAYgBsAGUAIAB3AGkAdABoACAAYQAgAEYAQQBRACAAYQB0ADoAIABoAHQAdABwADoALwAvAHMAYwByAGkAcAB0AHMALgBzAGkAbAAuAG8AcgBnAC8ATwBGAEwAaAB0AHQAcAA6AC8ALwBzAGMAcgBpAHAAdABzAC4AcwBpAGwALgBvAHIAZwAvAE8ARgBMAFcAZQBiAGYAbwBuAHQAIAAxAC4AMABXAGUAZAAgAEEAdQBnACAAMgA5ACAAMQAzADoANQAxADoAMAAzACAAMgAwADEAMg==',
};

/*
 * Figure Suite — minimal TrueType reader.
 *
 * Reads cmap / hmtx / loca / glyf straight from the bundled Computer Modern
 * fonts so every label is measured and drawn from the real outlines: preview,
 * SVG and PNG come out identical and no font has to be installed or embedded.
 */

class TTFont {
  constructor(buffer) {
    const bytes = buffer instanceof Uint8Array ? buffer : new Uint8Array(buffer);
    this.view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    this.tables = {};
    const count = this.view.getUint16(4);
    for (let i = 0; i < count; i++) {
      const rec = 12 + i * 16;
      const tag = String.fromCharCode(...[0, 1, 2, 3].map((k) => this.view.getUint8(rec + k)));
      this.tables[tag] = { offset: this.view.getUint32(rec + 8), length: this.view.getUint32(rec + 12) };
    }
    const v = this.view;
    const head = this.tables.head.offset;
    this.unitsPerEm = v.getUint16(head + 18);
    this.locFormat = v.getInt16(head + 50);
    const hhea = this.tables.hhea.offset;
    this.ascender = v.getInt16(hhea + 4);
    this.descender = v.getInt16(hhea + 6);
    this.numHMetrics = v.getUint16(hhea + 34);
    this.numGlyphs = v.getUint16(this.tables.maxp.offset + 4);
    this.cmap = this.readCmap();
    this.pathCache = new Map();
  }

  readCmap() {
    const v = this.view;
    const base = this.tables.cmap.offset;
    const n = v.getUint16(base + 2);
    let best = null;
    for (let i = 0; i < n; i++) {
      const platform = v.getUint16(base + 4 + i * 8);
      const encoding = v.getUint16(base + 6 + i * 8);
      const offset = base + v.getUint32(base + 8 + i * 8);
      const format = v.getUint16(offset);
      const unicode = platform === 0 || (platform === 3 && (encoding === 1 || encoding === 10));
      if (!unicode) continue;
      if (format === 12 && (!best || best.format !== 12)) best = { format, offset };
      else if (format === 4 && !best) best = { format, offset };
    }
    const map = new Map();
    if (!best) return map;
    const o = best.offset;
    if (best.format === 4) {
      const segX2 = v.getUint16(o + 6);
      const ends = o + 14;
      const starts = ends + segX2 + 2;
      const deltas = starts + segX2;
      const ranges = deltas + segX2;
      for (let s = 0; s < segX2 / 2; s++) {
        const end = v.getUint16(ends + s * 2);
        const start = v.getUint16(starts + s * 2);
        const delta = v.getInt16(deltas + s * 2);
        const rangeOffset = v.getUint16(ranges + s * 2);
        for (let c = start; c <= end && c !== 0xffff; c++) {
          let g;
          if (rangeOffset === 0) g = (c + delta) & 0xffff;
          else {
            const at = ranges + s * 2 + rangeOffset + (c - start) * 2;
            g = v.getUint16(at);
            if (g) g = (g + delta) & 0xffff;
          }
          if (g) map.set(c, g);
        }
      }
    } else {
      const groups = v.getUint32(o + 12);
      for (let i = 0; i < groups; i++) {
        const start = v.getUint32(o + 16 + i * 12);
        const end = v.getUint32(o + 20 + i * 12);
        const glyph = v.getUint32(o + 24 + i * 12);
        for (let c = start; c <= end; c++) map.set(c, glyph + c - start);
      }
    }
    return map;
  }

  glyphId(codePoint) {
    return this.cmap.get(codePoint) || 0;
  }

  has(codePoint) {
    return this.cmap.has(codePoint);
  }

  /** Advance width in em. */
  advance(glyph) {
    const hmtx = this.tables.hmtx.offset;
    const i = Math.min(glyph, this.numHMetrics - 1);
    return this.view.getUint16(hmtx + i * 4) / this.unitsPerEm;
  }

  glyphRange(glyph) {
    const loca = this.tables.loca.offset;
    const v = this.view;
    if (this.locFormat === 0) return [v.getUint16(loca + glyph * 2) * 2, v.getUint16(loca + glyph * 2 + 2) * 2];
    return [v.getUint32(loca + glyph * 4), v.getUint32(loca + glyph * 4 + 4)];
  }

  /** Ink box in em, y up: [xMin, yMin, xMax, yMax] (zeros for empty glyphs). */
  bbox(glyph) {
    const [start, end] = this.glyphRange(glyph);
    if (end <= start) return [0, 0, 0, 0];
    const o = this.tables.glyf.offset + start;
    const u = this.unitsPerEm;
    const v = this.view;
    return [v.getInt16(o + 2) / u, v.getInt16(o + 4) / u, v.getInt16(o + 6) / u, v.getInt16(o + 8) / u];
  }

  /** Contours as arrays of { x, y, on } in font units. */
  contours(glyph, depth = 0) {
    const [start, end] = this.glyphRange(glyph);
    if (end <= start || depth > 8) return [];
    const v = this.view;
    const o = this.tables.glyf.offset + start;
    const nContours = v.getInt16(o);
    if (nContours >= 0) return this.simpleContours(o, nContours);
    // composite
    const out = [];
    let p = o + 10;
    for (;;) {
      const flags = v.getUint16(p);
      const component = v.getUint16(p + 2);
      p += 4;
      let dx;
      let dy;
      if (flags & 1) { dx = v.getInt16(p); dy = v.getInt16(p + 2); p += 4; } else { dx = v.getInt8(p); dy = v.getInt8(p + 1); p += 2; }
      let a = 1; let b = 0; let c = 0; let d = 1;
      const f2 = (at) => v.getInt16(at) / 16384;
      if (flags & 8) { a = d = f2(p); p += 2; } else if (flags & 0x40) { a = f2(p); d = f2(p + 2); p += 4; } else if (flags & 0x80) {
        a = f2(p); b = f2(p + 2); c = f2(p + 4); d = f2(p + 6); p += 8;
      }
      if (!(flags & 2)) { dx = 0; dy = 0; } // point matching: not used by CM
      for (const contour of this.contours(component, depth + 1)) {
        out.push(contour.map((pt) => ({ x: a * pt.x + c * pt.y + dx, y: b * pt.x + d * pt.y + dy, on: pt.on })));
      }
      if (!(flags & 0x20)) break;
    }
    return out;
  }

  simpleContours(o, n) {
    const v = this.view;
    const ends = [];
    for (let i = 0; i < n; i++) ends.push(v.getUint16(o + 10 + i * 2));
    const total = n ? ends[n - 1] + 1 : 0;
    let p = o + 10 + n * 2;
    p += 2 + v.getUint16(p);
    const flags = [];
    while (flags.length < total) {
      const f = v.getUint8(p++);
      flags.push(f);
      if (f & 8) {
        let r = v.getUint8(p++);
        while (r-- > 0) flags.push(f);
      }
    }
    const xs = [];
    let x = 0;
    for (const f of flags) {
      if (f & 2) { const dx = v.getUint8(p++); x += f & 16 ? dx : -dx; } else if (!(f & 16)) { x += v.getInt16(p); p += 2; }
      xs.push(x);
    }
    const ys = [];
    let y = 0;
    for (const f of flags) {
      if (f & 4) { const dy = v.getUint8(p++); y += f & 32 ? dy : -dy; } else if (!(f & 32)) { y += v.getInt16(p); p += 2; }
      ys.push(y);
    }
    const out = [];
    let s = 0;
    for (const e of ends) {
      const contour = [];
      for (let i = s; i <= e; i++) contour.push({ x: xs[i], y: ys[i], on: !!(flags[i] & 1) });
      out.push(contour);
      s = e + 1;
    }
    return out;
  }

  /** SVG path for a glyph in em units, y pointing down, baseline at 0. */
  path(glyph) {
    if (this.pathCache.has(glyph)) return this.pathCache.get(glyph);
    const u = this.unitsPerEm;
    const r = (n) => Math.round(n / u * 10000) / 10000;
    const P = (pt) => `${r(pt.x)} ${r(-pt.y)}`;
    let d = '';
    for (const contour of this.contours(glyph)) {
      if (!contour.length) continue;
      // start on an on-curve point (synthesise one if none)
      let first = contour.findIndex((pt) => pt.on);
      let pts;
      if (first < 0) {
        const a = contour[0];
        const b = contour[contour.length - 1];
        pts = [{ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, on: true }, ...contour];
        first = 0;
      } else pts = contour.slice(first).concat(contour.slice(0, first));
      d += `M${P(pts[0])}`;
      let i = 1;
      const n = pts.length;
      while (i <= n) {
        const cur = pts[i % n];
        if (cur.on) { d += `L${P(cur)}`; i++; continue; }
        const next = pts[(i + 1) % n];
        const end = next.on ? next : { x: (cur.x + next.x) / 2, y: (cur.y + next.y) / 2 };
        d += `Q${P(cur)} ${P(end)}`;
        i += next.on ? 2 : 1;
      }
      d += 'Z';
    }
    this.pathCache.set(glyph, d);
    return d;
  }
}

/*
 * Figure Suite — label typesetting ("TeX lite").
 *
 * A label is math by default: letters italic, digits upright, `_` / `^`
 * scripts, Greek and common symbols via backslash commands, `\frac`, `\sqrt`.
 * `"..."` or `\text{...}` switch to upright text. `\\` breaks lines.
 *
 * Output is a box { w, asc, desc, items } in em units (baseline at y = 0,
 * y pointing down); items are glyph references into the bundled fonts or
 * stroked symbol paths, so rendering never depends on installed fonts.
 */

/** Widest label (in font sizes) a circle node grows to fit before it turns into an ellipse. */
const CIRCLE_MAX_W = 3.2;

/** A lookup table without Object.prototype, so user words like `constructor` are never found in it. */
const dict = (entries) => Object.assign(Object.create(null), entries);

const FS = {
  fonts: null, // { r, i, b } TTFont instances
};

/* ---------------- stroked symbols (glyphs the CM text fonts lack) ---------------- */

const AXIS = -0.25;
const arrowPath = (x1, y1, x2, y2, head = 0.17) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h1 = [x2 - head * Math.cos(a - 0.55), y2 - head * Math.sin(a - 0.55)];
  const h2 = [x2 - head * Math.cos(a + 0.55), y2 - head * Math.sin(a + 0.55)];
  const r = (n) => Math.round(n * 1000) / 1000;
  return `M${r(x1)} ${r(y1)}L${r(x2)} ${r(y2)}M${r(h1[0])} ${r(h1[1])}L${r(x2)} ${r(y2)}L${r(h2[0])} ${r(h2[1])}`;
};
const A = AXIS;
const CIRC = `M0.389 ${A - 0.27}A0.27 0.27 0 1 0 0.389 ${A + 0.27}A0.27 0.27 0 1 0 0.389 ${A - 0.27}Z`;
const SYMBOLS = {
  '−': { w: 0.778, d: `M0.083 ${A}H0.694`, ink: [A - 0.02, A + 0.02] },
  '+': { w: 0.778, d: `M0.083 ${A}H0.694M0.389 ${A - 0.31}V${A + 0.31}`, ink: [A - 0.31, A + 0.31] },
  '×': { w: 0.778, d: `M0.22 ${A - 0.17}L0.56 ${A + 0.17}M0.22 ${A + 0.17}L0.56 ${A - 0.17}`, ink: [A - 0.18, A + 0.18] },
  '≤': { w: 0.778, d: `M0.67 -0.58L0.11 -0.35L0.67 -0.12M0.11 0.03H0.67`, ink: [-0.6, 0.05] },
  '≥': { w: 0.778, d: `M0.11 -0.58L0.67 -0.35L0.11 -0.12M0.11 0.03H0.67`, ink: [-0.6, 0.05] },
  '≠': { w: 0.778, d: `M0.083 ${A - 0.117}H0.694M0.083 ${A + 0.117}H0.694M0.27 0.04L0.51 -0.54`, ink: [-0.56, 0.06] },
  '≡': { w: 0.778, d: `M0.083 ${A - 0.19}H0.694M0.083 ${A}H0.694M0.083 ${A + 0.19}H0.694`, ink: [A - 0.21, A + 0.21] },
  '∼': { w: 0.778, d: `M0.083 ${A + 0.04}C0.2 ${A - 0.14} 0.32 ${A - 0.1} 0.39 ${A}S0.58 ${A + 0.14} 0.694 ${A - 0.04}`, ink: [A - 0.1, A + 0.1] },
  '≈': { w: 0.778, d: `M0.083 ${A - 0.06}C0.2 ${A - 0.24} 0.32 ${A - 0.2} 0.39 ${A - 0.1}S0.58 ${A + 0.04} 0.694 ${A - 0.14}M0.083 ${A + 0.14}C0.2 ${A - 0.04} 0.32 ${A} 0.39 ${A + 0.1}S0.58 ${A + 0.24} 0.694 ${A + 0.06}`, ink: [A - 0.2, A + 0.2] },
  '←': { w: 1.0, d: arrowPath(0.917, A, 0.083, A), ink: [A - 0.12, A + 0.12] },
  '→': { w: 1.0, d: arrowPath(0.083, A, 0.917, A), ink: [A - 0.12, A + 0.12] },
  '↔': { w: 1.0, d: `${arrowPath(0.5, A, 0.083, A)}${arrowPath(0.5, A, 0.917, A)}`, ink: [A - 0.12, A + 0.12] },
  '↑': { w: 0.5, d: arrowPath(0.25, 0.19, 0.25, -0.69), ink: [-0.7, 0.2] },
  '↓': { w: 0.5, d: arrowPath(0.25, -0.69, 0.25, 0.19), ink: [-0.7, 0.2] },
  '↖': { w: 1.0, d: arrowPath(0.85, 0.17, 0.15, -0.67), ink: [-0.69, 0.19] },
  '↗': { w: 1.0, d: arrowPath(0.15, 0.17, 0.85, -0.67), ink: [-0.69, 0.19] },
  '↘': { w: 1.0, d: arrowPath(0.15, -0.67, 0.85, 0.17), ink: [-0.69, 0.19] },
  '↙': { w: 1.0, d: arrowPath(0.85, -0.67, 0.15, 0.17), ink: [-0.69, 0.19] },
  '⇒': { w: 1.0, d: `M0.083 ${A - 0.09}H0.82M0.083 ${A + 0.09}H0.82M0.72 ${A - 0.23}L0.917 ${A}L0.72 ${A + 0.23}`, ink: [A - 0.24, A + 0.24] },
  '⇔': { w: 1.0, d: `M0.18 ${A - 0.09}H0.82M0.18 ${A + 0.09}H0.82M0.72 ${A - 0.23}L0.917 ${A}L0.72 ${A + 0.23}M0.28 ${A - 0.23}L0.083 ${A}L0.28 ${A + 0.23}`, ink: [A - 0.24, A + 0.24] },
  '↦': { w: 1.0, d: `${arrowPath(0.083, A, 0.917, A)}M0.083 ${A - 0.12}V${A + 0.12}`, ink: [A - 0.12, A + 0.12] },
  '∞': { w: 1.0, d: `M0.5 ${A}C0.42 ${A - 0.15} 0.12 ${A - 0.18} 0.12 ${A}C0.12 ${A + 0.18} 0.42 ${A + 0.15} 0.5 ${A}C0.58 ${A - 0.15} 0.88 ${A - 0.18} 0.88 ${A}C0.88 ${A + 0.18} 0.58 ${A + 0.15} 0.5 ${A}Z`, ink: [A - 0.15, A + 0.15] },
  '∅': { w: 0.5, d: `M0.25 -0.69A0.2 0.36 0 1 0 0.25 0.02A0.2 0.36 0 1 0 0.25 -0.69ZM0.07 0.1L0.43 -0.77`, ink: [-0.77, 0.1] },
  '∈': { w: 0.667, d: `M0.583 ${A - 0.25}H0.333A0.25 0.25 0 0 0 0.333 ${A + 0.25}H0.583M0.083 ${A}H0.583`, ink: [A - 0.26, A + 0.26] },
  '∉': { w: 0.667, d: `M0.583 ${A - 0.25}H0.333A0.25 0.25 0 0 0 0.333 ${A + 0.25}H0.583M0.083 ${A}H0.583M0.22 0.1L0.45 -0.6`, ink: [-0.6, 0.1] },
  '⊂': { w: 0.778, d: `M0.694 ${A - 0.25}H0.333A0.25 0.25 0 0 0 0.333 ${A + 0.25}H0.694`, ink: [A - 0.26, A + 0.26] },
  '⊆': { w: 0.778, d: `M0.694 ${A - 0.3}H0.333A0.22 0.22 0 0 0 0.333 ${A + 0.14}H0.694M0.11 ${A + 0.3}H0.694`, ink: [A - 0.31, A + 0.31] },
  '∪': { w: 0.667, d: 'M0.111 -0.65V-0.25A0.222 0.222 0 0 0 0.555 -0.25V-0.65', ink: [-0.65, 0] },
  '∩': { w: 0.667, d: 'M0.111 0V-0.4A0.222 0.222 0 0 1 0.555 -0.4V0', ink: [-0.65, 0] },
  '∧': { w: 0.667, d: 'M0.111 0L0.333 -0.6L0.555 0', ink: [-0.6, 0] },
  '∨': { w: 0.667, d: 'M0.111 -0.6L0.333 0L0.555 -0.6', ink: [-0.6, 0] },
  '∘': { w: 0.5, d: `M0.25 ${A - 0.11}A0.11 0.11 0 1 0 0.25 ${A + 0.11}A0.11 0.11 0 1 0 0.25 ${A - 0.11}Z`, ink: [A - 0.12, A + 0.12] },
  '⌈': { w: 0.444, d: 'M0.36 -0.75H0.14V0.25', ink: [-0.75, 0.25] },
  '⌉': { w: 0.444, d: 'M0.08 -0.75H0.3V0.25', ink: [-0.75, 0.25] },
  '⌊': { w: 0.444, d: 'M0.14 -0.75V0.25H0.36', ink: [-0.75, 0.25] },
  '⌋': { w: 0.444, d: 'M0.3 -0.75V0.25H0.08', ink: [-0.75, 0.25] },
  '⟨': { w: 0.389, d: 'M0.31 -0.75L0.1 -0.25L0.31 0.25', ink: [-0.75, 0.25] },
  '⟩': { w: 0.389, d: 'M0.08 -0.75L0.29 -0.25L0.08 0.25', ink: [-0.75, 0.25] },
  '′': { w: 0.28, d: 'M0.2 -0.72L0.1 -0.44', ink: [-0.72, -0.44] },
  '∀': { w: 0.556, d: 'M0.06 -0.69L0.28 0L0.5 -0.69M0.14 -0.36H0.42', ink: [-0.69, 0] },
  '∃': { w: 0.556, d: 'M0.08 -0.69H0.47V0H0.08M0.16 -0.345H0.47', ink: [-0.69, 0] },
  '∇': { w: 0.833, d: 'M0.08 -0.68H0.75L0.415 0Z', ink: [-0.68, 0] },
  '∑': { w: 1.0, d: 'M0.86 -0.62V-0.75H0.12L0.5 -0.25L0.12 0.25H0.86V0.12', ink: [-0.75, 0.25] },
  '∏': { w: 0.9, d: 'M0.08 -0.75H0.82M0.22 -0.75V0.25M0.68 -0.75V0.25', ink: [-0.75, 0.25] },
  '⊥': { w: 0.778, d: 'M0.389 -0.68V0M0.083 0H0.694', ink: [-0.68, 0] },
  '∣': { w: 0.278, d: 'M0.139 -0.75V0.25', ink: [-0.75, 0.25] },
  '∥': { w: 0.5, d: 'M0.17 -0.75V0.25M0.33 -0.75V0.25', ink: [-0.75, 0.25] },
  '⋯': { w: 1.17, d: `M0.2 ${A}h0.001M0.585 ${A}h0.001M0.97 ${A}h0.001`, ink: [A - 0.05, A + 0.05], dots: true },
  '⋮': { w: 0.3, d: 'M0.15 -0.72h0.001M0.15 -0.4h0.001M0.15 -0.08h0.001', ink: [-0.77, -0.03], dots: true },
  '⋱': { w: 1.0, d: 'M0.2 -0.68h0.001M0.5 -0.38h0.001M0.8 -0.08h0.001', ink: [-0.73, -0.03], dots: true },
  '□': { w: 0.778, d: 'M0.11 -0.65H0.67V0H0.11Z', ink: [-0.65, 0] },
  '■': { w: 0.778, d: 'M0.11 -0.65H0.67V0H0.11Z', ink: [-0.65, 0], fill: true },
  '◇': { w: 0.778, d: `M0.389 ${A - 0.36}L0.66 ${A}L0.389 ${A + 0.36}L0.118 ${A}Z`, ink: [A - 0.37, A + 0.37] },
  '⊃': { w: 0.778, d: `M0.083 ${A - 0.25}H0.444A0.25 0.25 0 0 1 0.444 ${A + 0.25}H0.083`, ink: [A - 0.26, A + 0.26] },
  '⊇': { w: 0.778, d: `M0.083 ${A - 0.3}H0.444A0.22 0.22 0 0 1 0.444 ${A + 0.14}H0.083M0.083 ${A + 0.3}H0.694`, ink: [A - 0.31, A + 0.31] },
  '⊑': { w: 0.778, d: `M0.694 ${A - 0.3}H0.11V${A + 0.14}H0.694M0.11 ${A + 0.3}H0.694`, ink: [A - 0.31, A + 0.31] },
  '⊒': { w: 0.778, d: `M0.083 ${A - 0.3}H0.667V${A + 0.14}H0.083M0.083 ${A + 0.3}H0.667`, ink: [A - 0.31, A + 0.31] },
  '⊢': { w: 0.611, d: `M0.11 -0.69V0M0.11 ${A}H0.5`, ink: [-0.69, 0] },
  '⊣': { w: 0.611, d: `M0.5 -0.69V0M0.5 ${A}H0.11`, ink: [-0.69, 0] },
  '⊨': { w: 0.778, d: `M0.11 -0.69V0M0.11 ${A - 0.09}H0.67M0.11 ${A + 0.09}H0.67`, ink: [-0.69, 0] },
  '⊤': { w: 0.778, d: 'M0.083 -0.68H0.694M0.389 -0.68V0', ink: [-0.68, 0] },
  '≺': { w: 0.778, d: `M0.67 ${A - 0.29}C0.6 ${A - 0.1} 0.35 ${A} 0.11 ${A}C0.35 ${A} 0.6 ${A + 0.1} 0.67 ${A + 0.29}`, ink: [A - 0.28, A + 0.28] },
  '≻': { w: 0.778, d: `M0.11 ${A - 0.29}C0.18 ${A - 0.1} 0.43 ${A} 0.67 ${A}C0.43 ${A} 0.18 ${A + 0.1} 0.11 ${A + 0.29}`, ink: [A - 0.28, A + 0.28] },
  '⪯': { w: 0.778, d: `M0.67 ${A - 0.38}C0.6 ${A - 0.22} 0.35 ${A - 0.13} 0.11 ${A - 0.13}C0.35 ${A - 0.13} 0.6 ${A - 0.04} 0.67 ${A + 0.12}M0.11 ${A + 0.3}H0.67`, ink: [A - 0.37, A + 0.31] },
  '⪰': { w: 0.778, d: `M0.11 ${A - 0.38}C0.18 ${A - 0.22} 0.43 ${A - 0.13} 0.67 ${A - 0.13}C0.43 ${A - 0.13} 0.18 ${A - 0.04} 0.11 ${A + 0.12}M0.11 ${A + 0.3}H0.67`, ink: [A - 0.37, A + 0.31] },
  '≪': { w: 1.0, d: `M0.55 ${A - 0.23}L0.13 ${A}L0.55 ${A + 0.23}M0.87 ${A - 0.23}L0.45 ${A}L0.87 ${A + 0.23}`, ink: [A - 0.24, A + 0.24] },
  '≫': { w: 1.0, d: `M0.13 ${A - 0.23}L0.55 ${A}L0.13 ${A + 0.23}M0.45 ${A - 0.23}L0.87 ${A}L0.45 ${A + 0.23}`, ink: [A - 0.24, A + 0.24] },
  '∝': { w: 0.778, d: `M0.69 ${A - 0.14}C0.48 ${A - 0.14} 0.4 ${A + 0.14} 0.24 ${A + 0.14}C0.1 ${A + 0.14} 0.1 ${A - 0.14} 0.24 ${A - 0.14}C0.4 ${A - 0.14} 0.48 ${A + 0.14} 0.69 ${A + 0.14}`, ink: [A - 0.15, A + 0.15] },
  '≜': { w: 0.778, d: `M0.083 ${A - 0.03}H0.694M0.083 ${A + 0.15}H0.694M0.27 ${A - 0.17}L0.389 ${A - 0.42}L0.508 ${A - 0.17}Z`, ink: [A - 0.43, A + 0.16] },
  '≔': { w: 0.944, d: `M0.25 ${A - 0.09}H0.861M0.25 ${A + 0.09}H0.861`, dots: `M0.1 ${A - 0.1}h0.001M0.1 ${A + 0.1}h0.001`, ink: [A - 0.15, A + 0.15] },
  '∤': { w: 0.278, d: 'M0.139 -0.75V0.25M0.03 -0.12L0.25 -0.38', ink: [-0.75, 0.25] },
  '↪': { w: 1.0, d: `M0.18 ${A - 0.2}A0.1 0.1 0 0 0 0.18 ${A}${arrowPath(0.18, A, 0.917, A)}`, ink: [A - 0.21, A + 0.12] },
  '⇝': { w: 1.0, d: `M0.083 ${A}c0.06 -0.1 0.12 -0.1 0.18 0s0.12 0.1 0.18 0s0.12 -0.1 0.18 0s0.12 0.1 0.18 0H0.917M0.72 ${A - 0.13}L0.917 ${A}L0.72 ${A + 0.13}`, ink: [A - 0.13, A + 0.13] },
  '⇐': { w: 1.0, d: `M0.917 ${A - 0.09}H0.18M0.917 ${A + 0.09}H0.18M0.28 ${A - 0.23}L0.083 ${A}L0.28 ${A + 0.23}`, ink: [A - 0.24, A + 0.24] },
  '⇑': { w: 0.6, d: 'M0.21 0.19V-0.52M0.39 0.19V-0.52M0.07 -0.45L0.3 -0.69L0.53 -0.45', ink: [-0.7, 0.2] },
  '⇓': { w: 0.6, d: 'M0.21 -0.69V0.02M0.39 -0.69V0.02M0.07 -0.05L0.3 0.19L0.53 -0.05', ink: [-0.7, 0.2] },
  '⟹': { w: 1.5, d: `M0.083 ${A - 0.09}H1.32M0.083 ${A + 0.09}H1.32M1.22 ${A - 0.23}L1.417 ${A}L1.22 ${A + 0.23}`, ink: [A - 0.24, A + 0.24] },
  '⟶': { w: 1.5, d: arrowPath(0.083, A, 1.417, A), ink: [A - 0.12, A + 0.12] },
  '⊕': { w: 0.778, d: `${CIRC}M0.119 ${A}H0.659M0.389 ${A - 0.27}V${A + 0.27}`, ink: [A - 0.28, A + 0.28] },
  '⊗': { w: 0.778, d: `${CIRC}M0.198 ${A - 0.191}L0.58 ${A + 0.191}M0.198 ${A + 0.191}L0.58 ${A - 0.191}`, ink: [A - 0.28, A + 0.28] },
  '⊙': { w: 0.778, d: CIRC, dots: `M0.389 ${A}h0.001`, ink: [A - 0.28, A + 0.28] },
  '⊔': { w: 0.667, d: 'M0.111 -0.6V0H0.555V-0.6', ink: [-0.6, 0] },
  '⊓': { w: 0.667, d: 'M0.111 0V-0.6H0.555V0', ink: [-0.6, 0] },
  '⊎': { w: 0.667, d: 'M0.111 -0.65V-0.25A0.222 0.222 0 0 0 0.555 -0.25V-0.65M0.333 -0.47V-0.17M0.183 -0.32H0.483', ink: [-0.65, 0] },
  '∖': { w: 0.5, d: 'M0.08 -0.75L0.42 0.25', ink: [-0.75, 0.25] },
  '∙': { w: 0.5, d: `M0.25 ${A - 0.09}A0.09 0.09 0 1 0 0.25 ${A + 0.09}A0.09 0.09 0 1 0 0.25 ${A - 0.09}Z`, ink: [A - 0.1, A + 0.1], fill: true },
  '◁': { w: 0.778, d: `M0.65 ${A - 0.3}L0.13 ${A}L0.65 ${A + 0.3}Z`, ink: [A - 0.31, A + 0.31] },
  '▷': { w: 0.778, d: `M0.13 ${A - 0.3}L0.65 ${A}L0.13 ${A + 0.3}Z`, ink: [A - 0.31, A + 0.31] },
};

const COMMANDS = dict({
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ϵ', varepsilon: 'ε', zeta: 'ζ', eta: 'η', theta: 'θ',
  vartheta: 'ϑ', iota: 'ι', kappa: 'κ', lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π', varpi: 'ϖ', rho: 'ρ',
  sigma: 'σ', varsigma: 'ς', tau: 'τ', upsilon: 'υ', phi: 'ϕ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω',
  Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ', Xi: 'Ξ', Pi: 'Π', Sigma: 'Σ', Upsilon: 'Υ', Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω',
  infty: '∞', le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠', equiv: '≡', sim: '∼', approx: '≈',
  gets: '←', leftarrow: '←', to: '→', rightarrow: '→', leftrightarrow: '↔', uparrow: '↑', downarrow: '↓',
  nwarrow: '↖', nearrow: '↗', searrow: '↘', swarrow: '↙', Rightarrow: '⇒', implies: '⇒', Leftrightarrow: '⇔', iff: '⇔', mapsto: '↦',
  emptyset: '∅', varnothing: '∅', in: '∈', notin: '∉', subset: '⊂', subseteq: '⊆', cup: '∪', cap: '∩',
  land: '∧', wedge: '∧', lor: '∨', vee: '∨', lnot: '¬', neg: '¬', circ: '∘', cdot: '·', times: '×', pm: '±', div: '÷',
  lceil: '⌈', rceil: '⌉', lfloor: '⌊', rfloor: '⌋', langle: '⟨', rangle: '⟩', prime: '′', forall: '∀', exists: '∃',
  nabla: '∇', sum: '∑', prod: '∏', perp: '⊥', mid: '∣', parallel: '∥', cdots: '⋯', ldots: '…', dots: '…', vdots: '⋮', ddots: '⋱',
  lbrace: '{', rbrace: '}', backslash: '\\', '{': '{', '}': '}', '%': '%', '#': '#', '&': '&', $: '$', _: '_', square: '□', star: '∗', ast: '∗',
  colon: ':', vert: '|', lvert: '|', rvert: '|', S: '§', deg: '°',
  // logic, order, sets, operators
  vdash: '⊢', dashv: '⊣', models: '⊨', top: '⊤', bot: '⊥', supset: '⊃', supseteq: '⊇', sqsubseteq: '⊑', sqsupseteq: '⊒',
  prec: '≺', succ: '≻', preceq: '⪯', succeq: '⪰', ll: '≪', gg: '≫', propto: '∝', triangleq: '≜', coloneqq: '≔', defeq: '≜',
  nmid: '∤', hookrightarrow: '↪', leadsto: '⇝', rightsquigarrow: '⇝', Leftarrow: '⇐', Uparrow: '⇑', Downarrow: '⇓',
  Longrightarrow: '⟹', longrightarrow: '⟶', longmapsto: '↦',
  oplus: '⊕', otimes: '⊗', odot: '⊙', sqcup: '⊔', sqcap: '⊓', uplus: '⊎', setminus: '∖', bullet: '∙',
  triangleleft: '◁', lhd: '◁', triangleright: '▷', rhd: '▷', Box: '□', Diamond: '◇', blacksquare: '■', qed: '■',
});
/* Accents drawn above a body: path in em, x centred on 0, y = 0 at the accent's base. */
const ACCENTS = dict({
  hat: { d: () => 'M-0.13 0L0 -0.13L0.13 0', h: 0.13 },
  widehat: { d: (w) => `M${-w} 0L0 -0.13L${w} 0`, h: 0.13, wide: 0.2 },
  check: { d: () => 'M-0.13 -0.13L0 0L0.13 -0.13', h: 0.13 },
  tilde: { d: () => 'M-0.16 -0.02C-0.1 -0.13 -0.04 -0.1 0 -0.06S0.1 0.02 0.16 -0.09', h: 0.11 },
  widetilde: { d: (w) => `M${-w} -0.02C${-w * 0.6} -0.13 ${-w * 0.25} -0.1 0 -0.06S${w * 0.6} 0.02 ${w} -0.09`, h: 0.11, wide: 0.2 },
  vec: { d: () => 'M-0.17 -0.06H0.17M0.09 -0.12L0.17 -0.06L0.09 0', h: 0.12 },
  overrightarrow: { d: (w) => `M${-w} -0.06H${w}M${w - 0.08} -0.12L${w} -0.06L${w - 0.08} 0`, h: 0.12, wide: 0.17 },
  dot: { dots: 'M0 -0.05h0.001', h: 0.1 },
  ddot: { dots: 'M-0.09 -0.05h0.001M0.09 -0.05h0.001', h: 0.1 },
});
const letterMap = (special, base, lower) => (ch) => {
  if (special[ch]) return special[ch];
  if (/[A-Z]/.test(ch)) return String.fromCodePoint(base + ch.charCodeAt(0) - 65);
  if (lower && /[a-z]/.test(ch)) return String.fromCodePoint(lower + ch.charCodeAt(0) - 97);
  return null;
};
const DOUBLE_STRUCK = letterMap({ C: 'ℂ', H: 'ℍ', N: 'ℕ', P: 'ℙ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ', 1: '𝟙' }, 0x1d538, 0x1d552);
const SCRIPT = letterMap({ B: 'ℬ', E: 'ℰ', F: 'ℱ', H: 'ℋ', I: 'ℐ', L: 'ℒ', M: 'ℳ', R: 'ℛ' }, 0x1d49c, 0);
const OPERATOR_NAMES = new Set(['log', 'lg', 'ln', 'min', 'max', 'exp', 'sin', 'cos', 'tan', 'mod', 'gcd', 'lim', 'det', 'deg', 'Pr', 'argmin', 'argmax', 'sup', 'inf', 'poly', 'polylog', 'rank', 'dim', 'ker']);
const SPACES = dict({ ',': 0.167, ':': 0.222, '>': 0.222, ';': 0.278, ' ': 0.333, quad: 1, qquad: 2, '!': -0.167, enspace: 0.5 });
const BIN = new Set(['+', '−', '×', '·', '∪', '∩', '∧', '∨', '∘', '±', '÷', '∗', '⊕', '⊗', '⊙', '⊔', '⊓', '⊎', '∖', '∙', '◁', '▷']);
const REL = new Set(['=', '<', '>', '≤', '≥', '≠', '≡', '∼', '≈', '←', '→', '↔', '⇒', '⇔', '↦', '∈', '∉', '⊂', '⊆', '∣',
  '⊃', '⊇', '⊑', '⊒', '⊢', '⊣', '⊨', '≺', '≻', '⪯', '⪰', '≪', '≫', '∝', '≜', '≔', '∤', '↪', '⇝', '⇐', '⟹', '⟶']);
const OPEN = new Set(['(', '[', '{', '⌈', '⌊', '⟨', '|']);

/* ---------------- parsing ---------------- */

/**
 * Atoms:
 *  { t: 'c', ch, st }               st: 'i' italic, 'r' roman, 'b' bold, 'sc' small caps
 *  { t: 'sp', w }                   explicit space (em)
 *  { t: 'g', a: [...] }             group
 *  { t: 's', base, sub, sup }       scripts
 *  { t: 'frac', num, den } / { t: 'sqrt', a }
 */
const TEXT_COMMANDS = new Set([
  'text', 'textrm', 'mathrm', 'textup', 'operatorname', 'mbox', 'textnormal', 'textit', 'mathit', 'emph',
  'textbf', 'mathbf', 'bm', 'boldsymbol', 'textsc', 'mathsc',
]);
const STRUCT_COMMANDS = new Set([
  ...TEXT_COMMANDS, 'frac', 'dfrac', 'tfrac', 'sqrt', 'overline', 'bar',
  'left', 'right', 'big', 'Big', 'bigl', 'bigr', 'mathbb', 'mathcal',
]);

/** Whether `\name` means something to the label typesetter. */
function isKnownCommand(name) {
  return name in SPACES || name in COMMANDS || name in ACCENTS || OPERATOR_NAMES.has(name) || STRUCT_COMMANDS.has(name);
}

/** Alphabetic `\commands` in `text` the typesetter does not know (they would print literally). */
function unknownCommands(text) {
  const out = [];
  for (let i = 0; i < text.length; i++) {
    if (text[i] !== '\\') continue;
    if (text[i + 1] === '\\') { i++; continue; }
    const m = text.slice(i + 1).match(/^[A-Za-z]+/);
    if (m && !isKnownCommand(m[0])) out.push(m[0]);
    if (m) i += m[0].length;
  }
  return out;
}

/** One emoji with its joiners, variation selectors and skin tones. */
const EMOJI_AT = /^\p{Extended_Pictographic}(?:\uFE0F|\u200D\p{Extended_Pictographic}|[\u{1F3FB}-\u{1F3FF}])*/u;
/** The character at s[i]: a whole code point, or a whole emoji. */
function charAt(s, i) {
  const code = s.codePointAt(i);
  if (code < 0x2190) return s[i];
  const emoji = s.slice(i, i + 24).match(EMOJI_AT);
  return emoji ? emoji[0] : String.fromCodePoint(code);
}

function parseLabel(src, mode = 'math') {
  // \( \) are LaTeX's other way to write $ $
  const s = String(src).replace(/\\[()]/g, '$');
  let i = 0;

  const readArg = (m, st) => {
    while (s[i] === ' ') i++;
    if (s[i] === '{') { i++; return list(m, '}', st); }
    if (s[i] === '\\') { const out = []; command(out, m, st); return out; }
    if (i < s.length) { const ch = charAt(s, i); i += ch.length; return [charAtom(ch, m, st)]; }
    return [];
  };

  const charAtom = (ch, m, st) => {
    if (m === 'math' && !st) {
      if (/[A-Za-z]/.test(ch)) return { t: 'c', ch, st: 'i' };
      if (/[α-ωϵϑϖϕς]/.test(ch)) return { t: 'c', ch, st: 'i' };
      if (ch === '-') return { t: 'c', ch: '−', st: 'r' };
      if (ch === '*') return { t: 'c', ch: '∗', st: 'r' };
      if (ch === "'") return { t: 'c', ch: '′', st: 'r', prime: true };
      return { t: 'c', ch, st: 'r' };
    }
    // text-mode characters never get math spacing (B+ tree, a-b)
    return { t: 'c', ch, st: st || 'r', txt: m === 'text' };
  };

  const textRun = (out, text, st) => {
    for (const ch of text) out.push(ch === ' ' ? { t: 'sp', w: 0.333 } : { t: 'c', ch, st, txt: true });
  };

  function command(out, m, st) {
    i++; // backslash
    let name;
    if (/[A-Za-z]/.test(s[i] || '')) {
      const start = i;
      while (/[A-Za-z]/.test(s[i] || '')) i++;
      name = s.slice(start, i);
    } else name = s[i++] || '';
    if (name in SPACES) { out.push({ t: 'sp', w: SPACES[name] }); return; }
    if (/^(text|textrm|mathrm|textup|operatorname|mbox|textnormal)$/.test(name)) { out.push({ t: 'g', a: readArg(name === 'mathrm' ? 'math' : 'text', 'r') }); return; }
    if (/^(textit|mathit|emph)$/.test(name)) { out.push({ t: 'g', a: readArg(name === 'mathit' ? 'math' : 'text', 'i') }); return; }
    if (/^(textbf|mathbf|bm|boldsymbol)$/.test(name)) { out.push({ t: 'g', a: readArg(name === 'textbf' ? 'text' : 'math', 'b') }); return; }
    if (/^(textsc|mathsc)$/.test(name)) { out.push({ t: 'g', a: readArg('text', 'sc') }); return; }
    if (name === 'frac' || name === 'dfrac' || name === 'tfrac') { const num = readArg(m, st); const den = readArg(m, st); out.push({ t: 'frac', num, den }); return; }
    if (name === 'sqrt') { out.push({ t: 'sqrt', a: readArg(m, st) }); return; }
    if (name === 'overline' || name === 'bar') { out.push({ t: 'over', a: readArg(m, st) }); return; }
    if (name in ACCENTS) { out.push({ t: 'acc', kind: name, a: readArg(m, st) }); return; }
    if (name === 'mathbb' || name === 'mathcal') {
      const map = name === 'mathbb' ? DOUBLE_STRUCK : SCRIPT;
      for (const a of readArg('text', 'r')) out.push(a.t === 'c' && map(a.ch) ? { t: 'c', ch: map(a.ch), st: 'r' } : a);
      return;
    }
    if (name === 'left' || name === 'right' || name === 'big' || name === 'Big' || name === 'bigl' || name === 'bigr') return;
    if (OPERATOR_NAMES.has(name)) { const g = []; textRun(g, name, 'r'); out.push({ t: 'g', a: g, op: true }); return; }
    if (name in COMMANDS) {
      const ch = COMMANDS[name];
      const italic = m === 'math' && !st && /[α-ωϵϑϖϕς]/.test(ch);
      out.push({ t: 'c', ch, st: italic ? 'i' : (st === 'b' ? 'b' : 'r') });
      return;
    }
    textRun(out, `\\${name}`, 'r');
  }

  function list(m, stop, st) {
    const out = [];
    while (i < s.length) {
      const ch = charAt(s, i);
      if (stop && ch === stop) { i++; return out; }
      if (ch === '\\') { command(out, m, st); continue; }
      if (ch === '{') { i++; out.push({ t: 'g', a: list(m, '}', st) }); continue; }
      if (ch === '$') { i++; if (m === 'text') out.push({ t: 'g', a: list('math', '$') }); else if (stop === '$') return out; continue; }
      if (m === 'math') {
        if (ch === ' ' || ch === '\t') {
          // a typed space separates words ("a long label", "n \log n") but
          // vanishes next to operators, where math spacing already applies
          while (s[i] === ' ' || s[i] === '\t') i++;
          if (out.length && !(out[out.length - 1].t === 'sp')) out.push({ t: 'sp', w: 0.28, soft: true });
          continue;
        }
        if (ch === '~') { i++; out.push({ t: 'sp', w: 0.333 }); continue; }
        if (ch === '"') {
          i++;
          const end = s.indexOf('"', i);
          const text = end < 0 ? s.slice(i) : s.slice(i, end);
          i = end < 0 ? s.length : end + 1;
          const sub = parseLabel(text, 'text');
          out.push({ t: 'g', a: st ? sub.map((a) => (a.t === 'c' ? { ...a, st } : a)) : sub });
          continue;
        }
        if ((ch === '_' || ch === '^') && !st) {
          i++;
          const arg = readArg(m, st);
          let base = out.pop();
          if (!base) base = { t: 'g', a: [] };
          if (base.t !== 's') base = { t: 's', base, sub: null, sup: null };
          if (ch === '_') base.sub = arg; else base.sup = base.sup ? base.sup.concat(arg) : arg;
          out.push(base);
          continue;
        }
        if (/[A-Za-z]/.test(ch) && !st) {
          const start = i;
          while (/[A-Za-z]/.test(s[i] || '')) i++;
          const word = s.slice(start, i);
          if (word === 'NIL') out.push({ t: 'g', a: [...word.toLowerCase()].map((c) => ({ t: 'c', ch: c, st: 'sc' })) });
          else if (word.length >= 2 && /^[A-Z]+$/.test(word)) textRun(out, word, 'r');
          else if (OPERATOR_NAMES.has(word)) { const g = []; textRun(g, word, 'r'); out.push({ t: 'g', a: g, op: true }); }
          else if (word.length === 1 && /\d/.test(s[i] || '') && !/[A-Za-z]/.test(s[start - 1] || '')) {
            // single letter + digits: v1 → v₁ (CLRS style)
            const d0 = i;
            while (/\d/.test(s[i] || '')) i++;
            out.push({ t: 's', base: { t: 'c', ch: word, st: 'i' }, sub: [...s.slice(d0, i)].map((c) => ({ t: 'c', ch: c, st: 'r' })), sup: null });
          } else for (const c of word) out.push({ t: 'c', ch: c, st: 'i' });
          continue;
        }
        if (ch === "'") {
          i++;
          let base = out.pop() || { t: 'g', a: [] };
          if (base.t !== 's') base = { t: 's', base, sub: null, sup: null };
          base.sup = (base.sup || []).concat([{ t: 'c', ch: '′', st: 'r' }]);
          out.push(base);
          continue;
        }
      }
      if (m === 'text' && !/\w/.test(s[i - 1] || '')) {
        // x_1 in a caption is a variable, with or without dollars; snake_case words stay as they are
        const v = s.slice(i).match(/^[A-Za-z](?:[_^](?:[A-Za-z0-9]|\{[^{}]*\}))+(?!\w)/);
        if (v) { i += v[0].length; out.push({ t: 'g', a: parseLabel(v[0], 'math') }); continue; }
      }
      i += ch.length;
      if (m === 'text' && ch === '"') continue; // quotes only delimit text
      out.push(charAtom(ch, m, st));
    }
    return out;
  }

  return list(mode, null, null);
}

/* ---------------- layout ---------------- */

const SCRIPT_SCALE = 0.7;

/** Append b's items into a, shifted by (dx, dy) and scaled by k. */
function place(target, box, dx, dy, k = 1) {
  for (const it of box.items) {
    const copy = { ...it, x: dx + it.x * k, y: dy + it.y * k, s: (it.s || 1) * k };
    if (it.k === 'l') Object.assign(copy, { x2: dx + it.x2 * k, y2: dy + it.y2 * k, sw: it.sw * k });
    target.push(copy);
  }
}

function charBox(ch, st) {
  const fonts = FS.fonts;
  const cp = ch.codePointAt(0);
  if (st === 'sc') {
    const upper = ch.toUpperCase();
    const small = upper !== ch;
    const inner = charBox(upper, 'r');
    if (!small) return inner;
    const k = 0.78;
    return { w: inner.w * k, asc: inner.asc * k, desc: inner.desc * k, items: inner.items.map((it) => ({ ...it, x: it.x * k, y: it.y * k, s: (it.s || 1) * k })) };
  }
  const font = fonts && (st === 'i' ? fonts.i : st === 'b' ? fonts.b : fonts.r);
  // symbols drawn by stroke take priority for math operators (consistent weight)
  if (SYMBOLS[ch]) {
    const sym = SYMBOLS[ch];
    const sw = st === 'b' ? 0.07 : 0.045;
    const items = [{ k: 'p', d: sym.d, x: 0, y: 0, s: 1, sw, dots: sym.dots === true, fill: !!sym.fill }];
    if (typeof sym.dots === 'string') items.push({ k: 'p', d: sym.dots, x: 0, y: 0, s: 1, sw, dots: true });
    return { w: sym.w, asc: -sym.ink[0], desc: sym.ink[1], items };
  }
  if (font) {
    let f = font;
    let key = st === 'i' ? 'i' : st === 'b' ? 'b' : 'r';
    if (!f.has(cp) && fonts.r.has(cp)) { f = fonts.r; key = 'r'; }
    if (f.has(cp)) {
      const gid = f.glyphId(cp);
      const bb = f.bbox(gid);
      const adv = f.advance(gid);
      // italic correction: how far the slanted glyph overhangs its advance
      const ic = key === 'i' ? Math.min(0.15, Math.max(0, bb[2] - adv)) : 0;
      return { w: adv, ic, asc: Math.max(0, bb[3]), desc: Math.max(0, -bb[1]), items: [{ k: 'g', f: key, gid, x: 0, y: 0, s: 1 }] };
    }
  }
  // fallback: system font text
  const code = ch.codePointAt(0);
  const wide = (code >= 0x2e80 && code <= 0xffff) || code >= 0x1f000;   // CJK, emoji and other full-width text
  const mathLetter = /[ℂℍℕℙℚℝℤℬℰℱℋℐℒℳℛ]/.test(ch) || (code >= 0x1d400 && code <= 0x1d7ff);
  const w = ch === ' ' ? 0.333 : wide ? 1 : mathLetter ? 0.64 : /[il.,:;'|!]/.test(ch) ? 0.28 : /[mwMW]/.test(ch) ? 0.83 : 0.55;
  return { w, asc: 0.7, desc: wide ? 0.12 : 0.02, items: [{ k: 't', text: ch, x: 0, y: 0, s: 1, it: st === 'i', bold: st === 'b' }] };
}

function hbox(atoms, level = 0) {
  const items = [];
  let x = 0;
  let asc = 0;
  let desc = 0;
  let prevKind = 'start';
  const push = (box, kind, spaceBefore = 0) => {
    x += spaceBefore;
    place(items, box, x, 0);
    x += box.w;
    asc = Math.max(asc, box.asc);
    desc = Math.max(desc, box.desc);
    prevKind = kind;
  };
  const rawKind = (atom) => {
    if (!atom) return 'end';
    if (atom.t === 'sp') return 'sp';
    if (atom.t !== 'c' || atom.st === 'sc' || atom.txt) return 'ord';
    if (BIN.has(atom.ch)) return 'bin';
    if (REL.has(atom.ch)) return 'rel';
    if (OPEN.has(atom.ch)) return 'open';
    if (atom.ch === ',' || atom.ch === ';') return 'punct';
    return 'ord';
  };
  const isItalicLetter = (a) => a && a.t === 'c' && a.st === 'i' && /\p{L}/u.test(a.ch);
  atoms.forEach((atom, idx) => {
    const next = atoms[idx + 1];
    if (atom.t === 'sp') {
      if (atom.soft) {
        // drop at the ends and next to operators
        const nk = rawKind(next);
        if (prevKind === 'start' || ['bin', 'rel', 'open', 'punct', 'op'].includes(prevKind) || ['bin', 'rel', 'end', 'sp'].includes(nk)) return;
        if (nk === 'ord' && next.t === 'c' && /[)\]}⌉⌋⟩.,;:!]/.test(next.ch)) return;
      }
      x += atom.w;
      prevKind = 'sp';
      return;
    }
    const box = atomBox(atom, level);
    let kind = rawKind(atom);
    if (level > 0) { push(box, kind); if (box.ic && !isItalicLetter(next)) x += box.ic; return; }
    if (kind === 'bin' && (prevKind === 'start' || prevKind === 'bin' || prevKind === 'rel' || prevKind === 'open' || prevKind === 'punct' || !next)) kind = 'ord';
    const gap = kind === 'bin' ? 0.222 : kind === 'rel' ? 0.278 : 0;
    const first = prevKind === 'start';
    push(box, kind, first ? 0 : gap);
    if (box.ic && !isItalicLetter(next)) x += box.ic;
    if (next && !(next.t === 'sp' && !next.soft)) x += gap;
    if (kind === 'punct') x += 0.167;
    if (atom.op) {
      // \log n: thin space before an ordinary operand (typed spaces collapse into it)
      let j = idx + 1;
      while (atoms[j] && atoms[j].t === 'sp' && atoms[j].soft) j++;
      const after = atoms[j];
      const nk = rawKind(after);
      if (nk === 'ord' && !(after.t === 'c' && OPEN.has(after.ch))) x += 0.167;
      prevKind = 'op';
    }
  });
  return { w: x, asc, desc, items };
}

function atomBox(atom, level) {
  switch (atom.t) {
    case 'c': return charBox(atom.ch, atom.st);
    case 'g': return hbox(atom.a, level);
    case 's': {
      const base = atomBox(atom.base, level);
      const k = level >= 1 ? 0.8 : SCRIPT_SCALE;
      const items = [];
      place(items, base, 0, 0);
      let w = base.w;
      let asc = base.asc;
      let desc = base.desc;
      const italicBase = atom.base.t === 'c' && atom.base.st === 'i';
      let sw = 0;
      if (atom.sup) {
        const sup = hbox(atom.sup, level + 1);
        const primeOnly = atom.sup.every((a) => a.ch === '′');
        const shift = primeOnly ? Math.max(0.05, base.asc - 0.65) + 0.15 : Math.max(0.36, base.asc - 0.3);
        const dx = base.w + (italicBase ? 0.03 : 0.02);
        place(items, sup, dx, -shift, k);
        sw = Math.max(sw, dx - base.w + sup.w * k);
        asc = Math.max(asc, shift + sup.asc * k);
      }
      if (atom.sub) {
        const sub = hbox(atom.sub, level + 1);
        const shift = Math.max(0.15, base.desc + 0.05) + (atom.sup ? 0.08 : 0);
        const dx = base.w - (italicBase && !atom.sup ? 0.03 : 0) + 0.01;
        place(items, sub, dx, shift, k);
        sw = Math.max(sw, dx - base.w + sub.w * k);
        desc = Math.max(desc, shift + sub.desc * k);
        asc = Math.max(asc, -shift + sub.asc * k);
      }
      w += sw + 0.03;
      return { w, asc, desc, items };
    }
    case 'frac': {
      const k = level >= 1 ? 0.8 : 0.8;
      const num = hbox(atom.num, level + 1);
      const den = hbox(atom.den, level + 1);
      const inner = Math.max(num.w, den.w) * k;
      const w = inner + 0.24;
      const items = [];
      const barY = AXIS;
      const numY = barY - 0.12 - num.desc * k;
      const denY = barY + 0.12 + den.asc * k;
      place(items, num, 0.12 + (inner - num.w * k) / 2, numY, k);
      place(items, den, 0.12 + (inner - den.w * k) / 2, denY, k);
      items.push({ k: 'l', x: 0.06, y: barY, x2: w - 0.06, y2: barY, sw: 0.04 });
      return { w, asc: -numY + num.asc * k, desc: denY + den.desc * k, items };
    }
    case 'sqrt': {
      const body = hbox(atom.a, level);
      const top = -(Math.max(body.asc, 0.6) + 0.12);
      const bottom = Math.max(body.desc, 0) + 0.06;
      const items = [{ k: 'p', d: `M0.02 ${-0.3}L0.11 ${-0.36}L0.27 ${bottom}L0.5 ${top}H${(0.56 + body.w + 0.06).toFixed(3)}`, x: 0, y: 0, s: 1, sw: 0.04 }];
      place(items, body, 0.56, 0);
      return { w: 0.56 + body.w + 0.1, asc: -top + 0.03, desc: bottom + 0.02, items };
    }
    case 'over': {
      const body = hbox(atom.a, level);
      const y = -(body.asc + 0.1);
      const items = [];
      place(items, body, 0, 0);
      items.push({ k: 'l', x: 0.02, y, x2: body.w, y2: y, sw: 0.04 });
      return { w: body.w, asc: -y + 0.03, desc: body.desc, items };
    }
    case 'acc': {
      const acc = ACCENTS[atom.kind];
      const body = hbox(atom.a, level);
      const y = -(Math.max(body.asc, 0.45) + 0.08);
      // centre over the ink; italic letters lean right, so nudge the accent along
      const italic = atom.a.length === 1 && atom.a[0].st === 'i';
      const cx = body.w / 2 + (italic ? 0.06 : 0);
      const hw = acc.wide ? Math.max(acc.wide, body.w / 2 - 0.02) : 0;
      const items = [];
      place(items, body, 0, 0);
      if (acc.d) items.push({ k: 'p', d: acc.d(Math.round(hw * 1000) / 1000), x: cx, y, s: 1, sw: 0.04 });
      if (acc.dots) items.push({ k: 'p', d: acc.dots, x: cx, y, s: 1, sw: 0.04, dots: true });
      return { w: body.w, ic: body.ic, asc: -y + acc.h + 0.02, desc: body.desc, items };
    }
    default: return { w: 0, asc: 0, desc: 0, items: [] };
  }
}

/** Split on top-level `\\` (outside braces). */
function splitLines(src) {
  const out = [];
  const open = []; // the groups around this point, as written: "{" or "\\text{"
  let line = '';
  const s = String(src);
  for (let i = 0; i < s.length; i++) {
    // inside plain and text groups, the groups are closed at the break and opened again
    if (s[i] === '\\' && s[i + 1] === '\\' && open.every((g) => g != null)) { out.push(line + '}'.repeat(open.length)); line = open.join(''); i++; continue; }
    if (s[i] === '\\') { line += s.slice(i, i + 2); i++; continue; }
    if (s[i] === '{') {
      const command = line.match(/\\([A-Za-z]+)$/);
      open.push(!command ? (/[_^}]$/.test(line) ? null : '{') : TEXT_COMMANDS.has(command[1]) ? `${command[0]}{` : null);
    } else if (s[i] === '}') open.pop();
    line += s[i];
  }
  out.push(line);
  return out;
}

const labelCache = new Map();

/**
 * Typeset a label into a box (em units). Multi-line labels stack centred.
 * Returns { w, asc, desc, items, empty }; asc measured from the first
 * baseline, desc below the last.
 */
function typeset(src, mode = 'math') {
  const key = `${mode}\u0000${src}`;
  if (labelCache.has(key)) return labelCache.get(key);
  const lines = splitLines(src).map((line) => hbox(parseLabel(line.trim(), mode)));
  const gap = 1.2;
  const w = Math.max(0, ...lines.map((l) => l.w));
  const items = [];
  let y = 0;
  lines.forEach((line, idx) => {
    if (idx > 0) y += Math.max(gap, lines[idx - 1].desc + line.asc + 0.25);
    place(items, line, (w - line.w) / 2, y);
  });
  const box = {
    w,
    asc: lines[0].asc,
    desc: y + lines[lines.length - 1].desc,
    items,
    empty: !String(src).trim(),
  };
  if (labelCache.size > 3000) labelCache.clear();
  labelCache.set(key, box);
  return box;
}

FS.typeset = typeset;
FS.parseLabel = parseLabel;
FS.SYMBOLS = SYMBOLS;

/*
 * Figure Suite — SVG writer and drawing primitives.
 *
 * Everything is emitted as a string so the same code runs in the preview,
 * the exporters and Node tests.
 */

const COLORS = dict({
  white: { fill: '#ffffff', text: '#000000' },
  none: { fill: 'none', text: '#000000' },
  light: { fill: '#e6e6e6', text: '#000000' },
  shade: { fill: '#d0d0d0', text: '#000000' },
  gray: { fill: '#a8a8a8', text: '#000000' },
  grey: { fill: '#a8a8a8', text: '#000000' },
  dark: { fill: '#555555', text: '#ffffff' },
  black: { fill: '#000000', text: '#ffffff' },
  red: { fill: '#c8202f', text: '#ffffff' },
  pink: { fill: '#f6c9cd', text: '#000000' },
  blue: { fill: '#2f6db5', text: '#ffffff' },
  lightblue: { fill: '#c9dcf2', text: '#000000' },
  green: { fill: '#2e8b57', text: '#ffffff' },
  lightgreen: { fill: '#cdebd6', text: '#000000' },
  yellow: { fill: '#f7e08a', text: '#000000' },
  orange: { fill: '#f0a04b', text: '#000000' },
  tan: { fill: '#e9dcc0', text: '#000000' },
  purple: { fill: '#7b55a8', text: '#ffffff' },
});
const STROKES = dict({
  black: '#000000', gray: '#8c8c8c', grey: '#8c8c8c', light: '#bdbdbd', red: '#c8202f', blue: '#2f6db5', green: '#2e8b57', orange: '#e07b1a', purple: '#7b55a8', white: '#ffffff',
});

/** #rgb, #rgba, #rrggbb or #rrggbbaa. */
const HEX_COLOR = /^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;

/** Resolve a colour word or #hex into { fill, text }. */
function colorOf(name, fallback = 'white') {
  if (!name) return COLORS[fallback] || COLORS.white;
  if (COLORS[name]) return COLORS[name];
  if (HEX_COLOR.test(name)) return { fill: name, text: luminance(name) < 0.45 ? '#ffffff' : '#000000' };
  return COLORS[fallback] || COLORS.white;
}

function strokeOf(name, fallback = '#000000') {
  if (!name) return fallback;
  if (STROKES[name]) return STROKES[name];
  if (COLORS[name]) return COLORS[name].fill;
  if (HEX_COLOR.test(name)) return name;
  return fallback;
}

/** Colour of a highlight band: strong enough to be seen, light enough for a black line on top. */
const BANDS = dict({
  lightblue: '#93cfec', blue: '#8db3e2', orange: '#f2ad73', red: '#f0a0a6', green: '#9ed4b2', gray: '#a8a8a8', grey: '#a8a8a8', light: '#cfcfcf', shade: '#bdbdbd', purple: '#c3afe0', black: '#8c8c8c', dark: '#8c8c8c',
});
const bandOf = (name) => BANDS[name] || colorOf(name, 'lightblue').fill;

function luminance(hex) {
  let h = hex.slice(1);
  if (h.length <= 4) h = [...h].map((c) => c + c).join('');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

// Control characters and lone surrogates are not allowed in XML: one would make the whole SVG unreadable.
const xmlSafe = (s) => String(s).replace(/[\p{Cc}\p{Cs}\uFFFE\uFFFF]/gu, (c) => ('\t\n\r'.includes(c) ? c : ''));
const esc = (s) => xmlSafe(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const n2 = (v) => {
  const r = Math.round(v * 100) / 100;
  return Object.is(r, -0) ? '0' : String(r);
};

class SVG {
  constructor() {
    this.parts = [];
    this.glyphs = new Map(); // id -> d
  }

  push(s) { this.parts.push(s); }

  /** Typeset label box drawn with its baseline-left at (x, y), em = size px. */
  box(box, x, y, size, color = '#000000') {
    if (!box || !box.items.length) return;
    const out = [`<g transform="translate(${n2(x)} ${n2(y)}) scale(${n2(size * 1000) / 1000})" fill="${color}">`];
    for (const it of box.items) {
      if (it.k === 'g') {
        const id = `fs${it.f}${it.gid}`;
        if (!this.glyphs.has(id)) this.glyphs.set(id, FS.fonts[it.f].path(it.gid));
        const t = it.s === 1 ? `x="${r4(it.x)}" y="${r4(it.y)}"` : `transform="translate(${r4(it.x)} ${r4(it.y)}) scale(${r4(it.s)})"`;
        out.push(`<use href="#${id}" ${t}/>`);
      } else if (it.k === 'p') {
        const tr = `translate(${r4(it.x)} ${r4(it.y)})${it.s !== 1 ? ` scale(${r4(it.s)})` : ''}`;
        const sw = it.dots ? 0.11 : it.sw;
        out.push(`<path d="${it.d}" transform="${tr}" fill="${it.fill ? color : 'none'}" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round"/>`);
      } else if (it.k === 'l') {
        out.push(`<line x1="${r4(it.x)}" y1="${r4(it.y)}" x2="${r4(it.x2)}" y2="${r4(it.y2)}" stroke="${color}" stroke-width="${r4(it.sw)}"/>`);
      } else if (it.k === 't') {
        out.push(`<text x="${r4(it.x)}" y="${r4(it.y)}" font-size="${r4(it.s)}" font-family="'Times New Roman', 'Songti SC', serif"${it.it ? ' font-style="italic"' : ''}${it.bold ? ' font-weight="bold"' : ''}>${esc(it.text)}</text>`);
      }
    }
    out.push('</g>');
    this.parts.push(out.join(''));
  }

  /**
   * Draw a label centred on (cx, cy). The vertical centre is the ink centre,
   * so digits and letters sit visually centred in circles and cells.
   */
  label(text, cx, cy, size, color = '#000000', mode = 'math') {
    const b = typeset(text, mode);
    if (b.empty) return b;
    const x = cx - (b.w * size) / 2;
    const y = cy + ((b.asc - b.desc) / 2) * size;
    this.box(b, x, y, size, color);
    return b;
  }

  toString({ width, height, background, padding = 0, source }) {
    const defs = [...this.glyphs].map(([id, d]) => `<path id="${id}" d="${d}"/>`).join('');
    const bg = background && background !== 'transparent' ? `<rect x="0" y="0" width="${n2(width)}" height="${n2(height)}" fill="${background}"/>` : '';
    const meta = source != null ? `<metadata id="figure-suite-source">${esc(source)}</metadata>` : '';
    const [px, py] = Array.isArray(padding) ? padding : [padding, padding];
    return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${n2(width)}" height="${n2(height)}" viewBox="0 0 ${n2(width)} ${n2(height)}">${meta}<defs>${defs}${this.defs ? this.defs.join('') : ''}</defs>${bg}<g transform="translate(${n2(px)} ${n2(py)})">${this.parts.join('')}</g></svg>`;
  }
}

const r4 = (v) => {
  const r = Math.round(v * 10000) / 10000;
  return Object.is(r, -0) ? '0' : String(r);
};

/* ---------------- primitives ---------------- */

/** Label size helpers (em → px) for a given box. */
const labelSize = (text, size, mode = 'math') => {
  const b = typeset(text, mode);
  return { w: b.w * size, h: (b.asc + b.desc) * size, asc: b.asc * size, desc: b.desc * size, empty: b.empty };
};

/** Arrow head polygon at (x, y) pointing along angle a. CLRS-style slim filled head. */
function arrowHead(x, y, a, size = 1, color = '#000000') {
  const len = 9 * size;
  const half = 3.2 * size;
  const bx = x - len * Math.cos(a);
  const by = y - len * Math.sin(a);
  const nx = -Math.sin(a);
  const ny = Math.cos(a);
  const back = 0.82; // slight notch
  const mx = x - len * back * Math.cos(a);
  const my = y - len * back * Math.sin(a);
  return `<path d="M${n2(x)} ${n2(y)}L${n2(bx + nx * half)} ${n2(by + ny * half)}L${n2(mx)} ${n2(my)}L${n2(bx - nx * half)} ${n2(by - ny * half)}Z" fill="${color}"/>`;
}

const headLen = (size = 1) => 9 * size * 0.8;

/**
 * Line / quadratic curve with optional arrow heads.
 * opts: { width, color, dash, start, end (bools for heads), bend (px, signed), headSize }
 * Returns { mid: [x,y], normal: [nx,ny], angle } for label placement.
 */
function connector(svg, x1, y1, x2, y2, opts = {}) {
  const color = opts.color || '#000000';
  const width = opts.width || 1;
  const hs = opts.headSize || 1;
  const bend = opts.bend || 0;
  const dash = opts.dash ? ` stroke-dasharray="${opts.dash}"` : '';
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  let d;
  let a1;
  let a2;
  let mid;
  const cut = headLen(hs);
  if (bend) {
    const cx = (x1 + x2) / 2 + nx * bend * 2;
    const cy = (y1 + y2) / 2 + ny * bend * 2;
    a1 = Math.atan2(y1 - cy, x1 - cx);
    a2 = Math.atan2(y2 - cy, x2 - cx);
    const sx = opts.start ? x1 - cut * Math.cos(a1) : x1;
    const sy = opts.start ? y1 - cut * Math.sin(a1) : y1;
    const ex = opts.end ? x2 - cut * Math.cos(a2) : x2;
    const ey = opts.end ? y2 - cut * Math.sin(a2) : y2;
    d = `M${n2(sx)} ${n2(sy)}Q${n2(cx)} ${n2(cy)} ${n2(ex)} ${n2(ey)}`;
    mid = [(x1 + 2 * cx + x2) / 4, (y1 + 2 * cy + y2) / 4];
  } else {
    a2 = Math.atan2(dy, dx);
    a1 = a2 + Math.PI;
    const sx = opts.start ? x1 + cut * Math.cos(a2) : x1;
    const sy = opts.start ? y1 + cut * Math.sin(a2) : y1;
    const ex = opts.end ? x2 - cut * Math.cos(a2) : x2;
    const ey = opts.end ? y2 - cut * Math.sin(a2) : y2;
    d = `M${n2(sx)} ${n2(sy)}L${n2(ex)} ${n2(ey)}`;
    mid = [(x1 + x2) / 2, (y1 + y2) / 2];
  }
  svg.push(`<path d="${d}" fill="none" stroke="${color}" stroke-width="${n2(width)}"${dash} stroke-linecap="${opts.dash ? 'butt' : 'round'}"/>`);
  if (opts.end) svg.push(arrowHead(x2, y2, a2, hs, color));
  if (opts.start) svg.push(arrowHead(x1, y1, a1, hs, color));
  return { mid, normal: [nx, ny], angle: Math.atan2(dy, dx) };
}

/** Polyline path with optional end head (used for pointer arrows with elbows). */
function polyArrow(svg, pts, opts = {}) {
  const color = opts.color || '#000000';
  const width = opts.width || 1;
  const cut = headLen(opts.headSize || 1);
  const p = pts.map((q) => q.slice());
  const n = p.length;
  const a = Math.atan2(p[n - 1][1] - p[n - 2][1], p[n - 1][0] - p[n - 2][0]);
  const tip = p[n - 1].slice();
  if (opts.end !== false) { p[n - 1][0] -= cut * Math.cos(a); p[n - 1][1] -= cut * Math.sin(a); }
  const dash = opts.dash ? ` stroke-dasharray="${opts.dash}"` : '';
  svg.push(`<path d="M${p.map((q) => `${n2(q[0])} ${n2(q[1])}`).join('L')}" fill="none" stroke="${color}" stroke-width="${n2(width)}"${dash} stroke-linejoin="round"/>`);
  if (opts.end !== false) svg.push(arrowHead(tip[0], tip[1], a, opts.headSize || 1, color));
}

function rect(svg, x, y, w, h, fill, opts = {}) {
  const stroke = opts.stroke === undefined ? '#000000' : opts.stroke;
  const sw = opts.width || 1;
  const rx = opts.rx ? ` rx="${n2(opts.rx)}"` : '';
  svg.push(`<rect x="${n2(x)}" y="${n2(y)}" width="${n2(w)}" height="${n2(h)}"${rx} fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${n2(sw)}"` : ''}/>`);
}

function line(svg, x1, y1, x2, y2, opts = {}) {
  const dash = opts.dash ? ` stroke-dasharray="${opts.dash}"` : '';
  svg.push(`<line x1="${n2(x1)}" y1="${n2(y1)}" x2="${n2(x2)}" y2="${n2(y2)}" stroke="${opts.color || '#000000'}" stroke-width="${n2(opts.width || 1)}"${dash}${opts.cap ? ` stroke-linecap="${opts.cap}"` : ''}/>`);
}

/** Curly/square brace spanning x1..x2 at y, opening toward dir (+1 down, -1 up). */
function brace(svg, x1, x2, y, dir = 1, opts = {}) {
  const h = 6 * dir;
  const m = (x1 + x2) / 2;
  const color = opts.color || '#000000';
  let d;
  if (opts.square) d = `M${n2(x1)} ${n2(y)}V${n2(y + h)}H${n2(x2)}V${n2(y)}`;
  else {
    const q = Math.min(8, (x2 - x1) / 4);
    d = `M${n2(x1)} ${n2(y)}Q${n2(x1)} ${n2(y + h)} ${n2(x1 + q)} ${n2(y + h)}H${n2(m - q)}Q${n2(m)} ${n2(y + h)} ${n2(m)} ${n2(y + 2 * h)}Q${n2(m)} ${n2(y + h)} ${n2(m + q)} ${n2(y + h)}H${n2(x2 - q)}Q${n2(x2)} ${n2(y + h)} ${n2(x2)} ${n2(y)}`;
  }
  svg.push(`<path d="${d}" fill="none" stroke="${color}" stroke-width="${n2(opts.width || 1)}"/>`);
  return y + (opts.square ? h : 2 * h);
}

/*
 * Figure Suite — figure source parser.
 *
 *   figure cols=2            optional global options
 *   panel (a)                optional: starts a captioned panel
 *   array A start=1          block header at column 0: kind, name, key=value
 *     5 2 4 6 1 3            indented body
 *     shade: 2..3            directive lines: `word: ...`
 *
 * Lines whose first non-blank characters are `//` or `%` are comments, and
 * ` // ...` after whitespace ends a line with a comment.
 */

const BLOCK_KINDS = ['array', 'table', 'tree', 'graph', 'list', 'chains', 'plot', 'seq', 'timeline', 'sets', 'text', 'arrow', 'space'];
/** Bare words in a block header that act as boolean options. */
const HEADER_FLAGS = {
  array: ['vertical'],
  table: ['index', 'brackets', 'matrix'],
  tree: [],
  graph: ['directed', 'undirected', 'digraph', 'hasse'],
  list: ['double', 'doubly', 'single', 'singly', 'set'],
  chains: ['double', 'doubly', 'single', 'singly'],
  plot: ['grid'],
  seq: ['dots', 'time', 'boxes', 'noboxes'],
  timeline: ['gantt'],
  sets: ['venn', 'nested', 'manual', 'universe'],
  text: ['bold', 'math'],
  arrow: ['both'],
  space: [],
};
/** Options each header accepts (anything else is reported as a likely typo). */
const KNOWN_OPTS = {
  figure: ['cols', 'columns', 'gap', 'rowgap', 'size', 'fill', 'lw', 'align', 'padding', 'background'],
  panel: ['dir', 'gap'],
  array: ['start', 'index', 'w', 'h', 'fill', 'label', 'vertical', 'size', 'id'],
  table: ['start', 'index', 'brackets', 'matrix', 'grid', 'w', 'h', 'fill', 'uniform', 'size', 'id'],
  tree: ['r', 'levelgap', 'sibgap', 'shape', 'fill', 'arrows', 'trifill', 'size', 'id'],
  graph: ['layout', 'dir', 'unit', 'r', 'shape', 'fill', 'spread', 'cols', 'directed', 'undirected', 'hasse', 'size', 'id'],
  list: ['double', 'single', 'singly', 'set', 'fields', 'w', 'h', 'gap', 'fill', 'size', 'id'],
  chains: ['double', 'single', 'singly', 'start', 'w', 'slot', 'h', 'fill', 'slotfill', 'size', 'id'],
  plot: ['x', 'y', 'w', 'h', 'xlabel', 'ylabel', 'ticks', 'grid', 'size', 'id'],
  seq: ['dir', 'step', 'gap', 'delay', 'dots', 'time', 'boxes', 'noboxes', 'size', 'id'],
  timeline: ['from', 'to', 'unit', 'h', 'ticks', 'gantt', 'labels', 'fill', 'size', 'id'],
  sets: ['layout', 'unit', 'universe', 'venn', 'nested', 'manual', 'fill', 'size', 'id'],
  text: ['size', 'mode', 'math', 'bold', 'align', 'color', 'id'],
  arrow: ['len', 'dir', 'width', 'both', 'size'],
  space: [],
};
const OPT_VALUES = {
  'array.index': ['above', 'below', 'none', 'left', 'right'],
  'table.grid': ['all', 'none', 'outer', 'rows', 'cols'],
  'tree.shape': ['circle', 'box', 'ellipse', 'none', 'point', 'tri', 'triangle'],
  'tree.arrows': ['up', 'down', 'none'],
  'graph.layout': ['auto', 'manual', 'layered', 'tree', 'dag', 'force', 'spring', 'circle', 'line', 'row', 'grid'],
  'graph.dir': ['down', 'right', 'up', 'left'],
  'graph.shape': ['circle', 'box', 'ellipse', 'none', 'point', 'double'],
  'arrow.dir': ['right', 'left', 'up', 'down'],
  'panel.dir': ['row', 'col'],
  'figure.align': ['top', 'center', 'bottom'],
  'figure.columns': ['aligned', 'packed'],
  'text.align': ['left', 'center', 'right'],
  'plot.ticks': ['on', 'none', 'off'],
  'seq.dir': ['down', 'right'],
  'timeline.labels': ['left', 'none'],
  'sets.layout': ['venn', 'nested', 'manual'],
};

/** Options whose value must be a number (min, or null for any). */
const NUMERIC_OPTS = {
  cols: 1, gap: 0, rowgap: 0, size: 4, lw: 0.1, padding: 0, start: null, w: 1, h: 1, r: 1, levelgap: 0, sibgap: 0,
  unit: 1, spread: 0.05, len: 1, width: 0.1, slot: 1, step: 1, delay: 0, from: null, to: null,
};

function checkOpts(kind, opts, line, errors) {
  const known = KNOWN_OPTS[kind] || [];
  for (const [k, v] of Object.entries(opts)) {
    if (!known.includes(k)) {
      errors.push({ line, msg: `Unknown option "${k}=" for ${kind}${known.length ? ` (options: ${known.join(', ')})` : ''}`, warn: true });
      continue;
    }
    const allowed = OPT_VALUES[`${kind}.${k}`];
    // `shape=Box` means box: the drawing code compares lower-case words
    if (allowed && allowed.includes(String(v).toLowerCase())) opts[k] = String(v).toLowerCase();
    else if (allowed) errors.push({ line, msg: `${kind} ${k}=${v}: expected ${allowed.join(' | ')}`, warn: true });
    if (k in NUMERIC_OPTS) checkNumber(`${kind} ${k}`, v, NUMERIC_OPTS[k], line, errors);
  }
}

/** Warn when `v` is not a number (or below `min`). */
function checkNumber(what, v, min, line, errors) {
  const n = Number(v);
  if (v === '' || !Number.isFinite(n)) errors.push({ line, msg: `${what}=${v}: expected a number`, warn: true });
  else if (min != null && n < min) errors.push({ line, msg: `${what}=${v}: must be at least ${min}`, warn: true });
}

/** Drop a trailing ` // comment` (outside quotes). */
function stripComment(line) {
  let q = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '\\') { i++; continue; }
    if (ch === '"') q = !q;
    else if (!q && ch === '/' && line[i + 1] === '/' && (i === 0 || /\s/.test(line[i - 1]))) return line.slice(0, i);
  }
  return line;
}

const DIRECTIVES = {
  array: ['shade', 'ptr', 'span', 'bar', 'arc', 'index', 'values', 'color'],
  table: ['shade', 'cols', 'rows', 'arrow', 'path', 'color', 'span'],
  tree: ['level', 'shade', 'color'],
  graph: ['group', 'rank', 'shade', 'color', 'curve', 'span'],
  list: ['shade', 'names', 'color'],
  chains: ['shade', 'color'],
  plot: ['points', 'bars', 'xticks', 'yticks', 'hline', 'vline'],
  seq: [],
  timeline: ['mark'],
  sets: ['shade', 'in'],
  text: [],
  arrow: [],
  space: [],
};

/**
 * Split a line into tokens: whitespace separated, but quotes, (...), [...]
 * and {...} are kept whole. Returns [{ text, quoted, start, end }]: the token
 * is written at line.slice(start, end).
 */
function tokenize(line) {
  const out = [];
  let i = 0;
  const s = line;
  while (i < s.length) {
    while (i < s.length && /\s/.test(s[i])) i++;
    if (i >= s.length) break;
    const start = i;
    let text = '';
    let quoted = false;
    let depth = 0;
    while (i < s.length && (depth > 0 || !/\s/.test(s[i]))) {
      const ch = s[i];
      if (ch === '"' && depth === 0) {
        const end = s.indexOf('"', i + 1);
        const stop = end < 0 ? s.length : end;
        // whole token quoted → strip quotes; key="v" → strip too
        // A quote opening the token (or a key="..." value) only groups words:
        // it is dropped. Quotes inside a label stay and mean upright text.
        if (i === start) { quoted = true; text += s.slice(i + 1, stop); } else if (/^[A-Za-z][\w-]*=$/.test(text)) text += s.slice(i + 1, stop);
        else text += s.slice(i, Math.min(s.length, stop + 1));
        i = stop + 1;
        continue;
      }
      if (ch === '\\' && i + 1 < s.length) { text += ch + s[i + 1]; i += 2; continue; }
      if (ch === '(' || ch === '[' || ch === '{') depth++;
      else if ((ch === ')' || ch === ']' || ch === '}') && depth > 0) depth--;
      text += ch;
      i++;
    }
    out.push({ text, quoted, start, end: i });
  }
  return out;
}

const unquote = (t) => String(t).replace(/^"(.*)"$/s, '$1');

const KEYVAL = /^([A-Za-z][\w-]*)=(.*)$/s;

/** tokens → { pos: [string], opts: { key: value }, quoted: Set(indices of pos) } */
function splitArgs(tokens) {
  const pos = [];
  const opts = {};
  const quoted = new Set();
  for (const tok of tokens) {
    const m = tok.quoted ? null : tok.text.match(KEYVAL);
    // "highlight" is the long name of hl
    if (m) opts[m[1].toLowerCase().replace(/^highlight$/, 'hl')] = m[2];
    else {
      if (tok.quoted) quoted.add(pos.length);
      pos.push(!tok.quoted && tok.text === 'highlight' ? 'hl' : tok.text);
    }
  }
  return { pos, opts, quoted };
}

function parseFigure(source) {
  const lines = String(source || '').replace(/\r\n?/g, '\n').split('\n');
  const fig = { opts: {}, panels: [], errors: [], blocks: [], links: [] };
  let panel = null;
  let block = null;
  let implicit = false;

  const newPanel = (caption, opts, line, isImplicit) => {
    panel = { caption, opts: opts || {}, blocks: [], line };
    implicit = isImplicit;
    fig.panels.push(panel);
    return panel;
  };

  lines.forEach((raw, idx) => {
    const lineNo = idx + 1;
    const text = stripComment(raw).replace(/\s+$/, '');
    const trimmed = text.trim();
    if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('%')) return;
    const indent = text.length - text.replace(/^[\t ]+/, '').length;
    if (indent > 0) {
      if (!block) { fig.errors.push({ line: lineNo, msg: 'Indented line outside a block' }); return; }
      block.body.push({ line: lineNo, indent: text.slice(0, indent).replace(/\t/g, '    ').length, text: trimmed });
      return;
    }
    const tokens = tokenize(trimmed);
    const head = tokens[0].text.toLowerCase();
    block = null;
    if (head === 'figure') {
      const args = splitArgs(tokens.slice(1));
      for (const w of args.pos) {
        if (w === 'packed' || w === 'aligned') args.opts.columns = w;
        else fig.errors.push({ line: lineNo, msg: `Unknown word "${w}" on the figure line (options: ${KNOWN_OPTS.figure.join(', ')}; flag: packed)`, warn: true });
      }
      checkOpts('figure', args.opts, lineNo, fig.errors);
      fig.line = lineNo;
      Object.assign(fig.opts, args.opts);
      return;
    }
    if (head === 'panel') {
      const args = splitArgs(tokens.slice(1));
      checkOpts('panel', args.opts, lineNo, fig.errors);
      newPanel(args.pos.join(' '), args.opts, lineNo, false);
      return;
    }
    if (head === 'link') {
      // links sit on top of the whole figure: no panel, not a block
      block = { kind: 'link', line: lineNo, rest: trimmed.slice(tokens[0].text.length), body: [] };
      fig.links.push(block);
      return;
    }
    if (!BLOCK_KINDS.includes(head)) {
      fig.errors.push({ line: lineNo, msg: `Unknown block "${tokens[0].text}" (expected ${BLOCK_KINDS.join(', ')}, link, panel or figure)` });
      return;
    }
    const args = splitArgs(tokens.slice(1));
    const flagWords = HEADER_FLAGS[head] || [];
    args.pos = args.pos.filter((p, k) => {
      if (args.quoted.has(k) || !flagWords.includes(p)) return true;
      args.opts[p === 'doubly' ? 'double' : p === 'digraph' ? 'directed' : p] = 'true';
      return false;
    });
    checkOpts(head, args.opts, lineNo, fig.errors);
    block = { kind: head, line: lineNo, pos: args.pos, opts: args.opts, body: [], index: fig.blocks.length };
    fig.blocks.push(block);
    if (head === 'arrow') {
      // an arrow always sits between panels
      newPanel('', {}, lineNo, true).arrow = true;
      panel.blocks.push(block);
      panel = null;
      return;
    }
    if (!panel || (panel.arrow)) newPanel('', {}, lineNo, true);
    panel.blocks.push(block);
  });

  // split bodies into directives / data lines
  for (const b of fig.blocks) {
    const allowed = DIRECTIVES[b.kind] || [];
    b.directives = [];
    b.data = [];
    for (const entry of b.body) {
      const m = entry.text.match(/^([a-z]+):(?:\s+(.*))?$/);
      if (m && allowed.includes(m[1])) b.directives.push({ name: m[1], rest: m[2] || '', line: entry.line });
      else {
        // `word:` is almost surely a mistyped directive (chains use `name:` for slots).
        // Labels that really end in a colon can be quoted.
        if (m && b.kind !== 'chains' && b.kind !== 'text') {
          const hint = b.kind === 'tree' || b.kind === 'graph' ? '; quote it if it is a node label' : '';
          fig.errors.push({ line: entry.line, msg: `Unknown directive "${m[1]}:" in ${b.kind} (directives: ${allowed.join(', ')}${hint})` });
          continue;
        }
        b.data.push(entry);
      }
    }
  }
  void implicit;
  return fig;
}

/* ---------------- shared value helpers ---------------- */

/** "3" | "2..5" | "2-5" → [from, to] ints, or null */
function parseRange(text) {
  const m = String(text).match(/^(-?\d+)(?:\s*(?:\.\.|–|:)\s*(-?\d+))?$/);
  if (!m) return null;
  const a = parseInt(m[1], 10);
  const b = m[2] != null ? parseInt(m[2], 10) : a;
  return [Math.min(a, b), Math.max(a, b)];
}

/** "(r,c)" | "(r1..r2, c1..c2)" → { rows: [a,b], cols: [a,b] } */
function parseCellRef(text) {
  const m = String(text).match(/^\(\s*([^,]+?)\s*,\s*([^)]+?)\s*\)$/);
  if (!m) return null;
  const rows = parseRange(m[1]);
  const cols = parseRange(m[2]);
  return rows && cols ? { rows, cols } : null;
}

/** "(x,y)" → [x, y]; null for half-typed numbers such as "(2,.)" */
function parsePoint(text) {
  const m = String(text).match(/^\(\s*(-?(?:\d+\.?\d*|\.\d+))\s*,\s*(-?(?:\d+\.?\d*|\.\d+))\s*\)$/);
  return m ? [parseFloat(m[1]), parseFloat(m[2])] : null;
}

const isColor = (word) => !!word && (word in COLORS || HEX_COLOR.test(word));

/** The colour of `hl` / `hl=colour` (null when absent); unknown colours are reported. */
function highlightOf(opts, flags, line, errors) {
  if (opts.hl == null) return flags.has('hl') ? 'lightblue' : null;
  if (isColor(opts.hl)) return opts.hl;
  errors.push({ line, msg: `hl=${opts.hl}: unknown colour`, warn: true });
  return 'lightblue';
}

/** "label@color" → { label, color } */
function splitColor(token) {
  const m = String(token).match(/^(.*)@([#\w]+)$/s);
  if (m && isColor(m[2])) return { label: m[1], color: m[2] };
  return { label: token, color: null };
}

const num = (v, fallback) => {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : fallback;
};
const truthy = (v) => v !== undefined && v !== 'false' && v !== 'no' && v !== '0' && v !== 'off';

const MAX_TICKS = 400;
/** Multiples of `step` in from..to (at most MAX_TICKS, whatever the numbers). */
function tickValues(from, to, step) {
  const first = Math.ceil(from / step - 1e-9);
  const out = [];
  for (let k = 0; k <= MAX_TICKS; k++) {
    const v = (first + k) * step;
    if (!(v <= to + step * 1e-9)) break;
    out.push(v);
  }
  return out;
}

/*
 * Figure Suite — recorder + array / table / list / chains / text / arrow blocks.
 *
 * Each layout function returns { w, h, draw(svg, ox, oy), hits } where the
 * block occupies [ox, ox + w] × [oy, oy + h].
 */

/** Colours of index ranges; the last one written wins. (Kept as ranges: `shade: 1..100000000` costs nothing.) */
class RangeColors {
  constructor() { this.ranges = []; }

  add([from, to], color) { this.ranges.push({ from, to, color }); }

  get(k) {
    for (let i = this.ranges.length - 1; i >= 0; i--) if (k >= this.ranges[i].from && k <= this.ranges[i].to) return this.ranges[i].color;
    return undefined;
  }
}

/** Records draw operations with their bounding box, then replays them shifted. */
class Rec {
  constructor() {
    this.ops = [];
    this.box = [Infinity, Infinity, -Infinity, -Infinity];
    this.hits = [];
    this.picks = [];
    this.anchors = new Map();
  }

  /**
   * An area of the drawing that a click in the preview leads back to the source:
   * { type, line, tok, … } (see edit.js) with a centre and half sizes, or `path` for lines.
   */
  pick(spec) { if (spec.line) this.picks.push(spec); }

  /**
   * Name a shape that `link` lines can point at. shape: { kind: 'rect' | 'ellipse',
   * cx, cy, hw, hh, cell } in block coordinates; cell = pointer-style start (centre dot).
   */
  anchor(key, shape) {
    const k = String(key);
    if (k && !this.anchors.has(k)) this.anchors.set(k, shape);
  }

  ext(x1, y1, x2, y2) {
    const b = this.box;
    b[0] = Math.min(b[0], x1, x2); b[1] = Math.min(b[1], y1, y2);
    b[2] = Math.max(b[2], x1, x2); b[3] = Math.max(b[3], y1, y2);
  }

  op(fn) { this.ops.push(fn); }

  /** Centered label; returns its extents. */
  label(text, cx, cy, size, color = '#000000', mode = 'math') {
    const m = labelSize(text, size, mode);
    if (m.empty) return m;
    this.ext(cx - m.w / 2, cy - m.h / 2, cx + m.w / 2, cy + m.h / 2);
    this.op((svg, dx, dy) => svg.label(text, cx + dx, cy + dy, size, color, mode));
    return m;
  }

  /** Label anchored by side: align 'l' (left edge at x), 'r', 'c'; vertical centre at cy. */
  labelAt(text, x, cy, size, align, color = '#000000', mode = 'math') {
    const m = labelSize(text, size, mode);
    if (m.empty) return m;
    const cx = align === 'l' ? x + m.w / 2 : align === 'r' ? x - m.w / 2 : x;
    return this.label(text, cx, cy, size, color, mode);
  }

  rect(x, y, w, h, fill, opts = {}) {
    this.ext(x, y, x + w, y + h);
    this.op((svg, dx, dy) => rect(svg, x + dx, y + dy, w, h, fill, opts));
  }

  line(x1, y1, x2, y2, opts = {}) {
    this.ext(x1, y1, x2, y2);
    this.op((svg, dx, dy) => line(svg, x1 + dx, y1 + dy, x2 + dx, y2 + dy, opts));
  }

  connector(x1, y1, x2, y2, opts = {}) {
    this.ext(x1, y1, x2, y2);
    if (opts.bend) {
      const len = Math.hypot(x2 - x1, y2 - y1) || 1;
      const cx = (x1 + x2) / 2 + (-(y2 - y1) / len) * opts.bend;
      const cy = (y1 + y2) / 2 + ((x2 - x1) / len) * opts.bend;
      this.ext(cx, cy, cx, cy);
    }
    this.op((svg, dx, dy) => connector(svg, x1 + dx, y1 + dy, x2 + dx, y2 + dy, opts));
  }

  poly(pts, opts = {}) {
    pts.forEach((p) => this.ext(p[0], p[1], p[0], p[1]));
    this.op((svg, dx, dy) => polyArrow(svg, pts.map((p) => [p[0] + dx, p[1] + dy]), opts));
  }

  raw(fn, x1, y1, x2, y2) {
    this.ext(x1, y1, x2, y2);
    this.op(fn);
  }

  /** Freeze into a block result. */
  done(pad = 0) {
    let [x1, y1, x2, y2] = this.box;
    if (!Number.isFinite(x1)) { x1 = 0; y1 = 0; x2 = 0; y2 = 0; }
    x1 -= pad; y1 -= pad; x2 += pad; y2 += pad;
    const ops = this.ops;
    const { hits, picks } = this;
    const anchors = this.anchors;
    anchors.set('', { kind: 'rect', cx: (x1 + x2) / 2, cy: (y1 + y2) / 2, hw: (x2 - x1) / 2, hh: (y2 - y1) / 2, whole: true });
    const res = {
      w: x2 - x1,
      h: y2 - y1,
      anchors,
      shift: null, // set when drawn: block coordinates → figure coordinates
      draw(svg, ox, oy, sink) {
        const dx = ox - x1;
        const dy = oy - y1;
        res.shift = [dx, dy];
        for (const fn of ops) fn(svg, dx, dy);
        if (!sink) return;
        for (const h of hits) sink.hits.push({ ...h, x: h.x + dx, y: h.y + dy, ox: dx, oy: dy });
        for (const p of picks) sink.picks.push({ ...p, dx, dy });
      },
    };
    return res;
  }
}

/** Fill colour + text colour for a block, honouring figure defaults. */
function fillFor(name, ctx, kind) {
  return colorOf(name || ctx.fills[kind] || 'white');
}

/* ---------------- array ---------------- */

function layoutArray(block, ctx, errors) {
  const size = ctx.size;
  const small = size * 0.8;
  const o = block.opts;
  const cells = [];
  const pushToken = (tok, line, k) => {
    const { label, color } = splitColor(tok);
    cells.push({ label: label === '_' ? '' : label, color, line, tok: k });
  };
  for (const entry of block.data) tokenize(entry.text).forEach((t, k) => pushToken(t.text, entry.line, k));
  const shade = new RangeColors();
  const ptrs = [];
  const spans = [];
  const bars = [];
  const arcs = [];
  let indexLabels = null;
  const refs = []; // [index, line, slack] for range checks
  const barLines = [];
  for (const d of block.directives) {
    const toks = tokenize(d.rest).map((t) => t.text);
    if (d.name === 'values') toks.forEach((t, k) => pushToken(t, d.line, k + 1));
    else if (d.name === 'shade' || d.name === 'color') {
      const color = isColor(toks[toks.length - 1]) ? toks.pop() : 'shade';
      for (const t of toks) {
        const r = parseRange(t);
        if (!r) { errors.push({ line: d.line, msg: `Bad index range "${t}"` }); continue; }
        shade.add(r, color);
        refs.push([r[0], d.line], [r[1], d.line]);
      }
    } else if (d.name === 'ptr') {
      const args = splitArgs(tokenize(d.rest));
      const side = args.pos.includes('below') ? 'below' : 'above';
      const rest = args.pos.filter((p) => p !== 'above' && p !== 'below');
      for (const [k, v] of Object.entries(args.opts)) ptrs.push({ name: k, at: num(v, NaN), side, line: d.line });
      for (let k = 0; k + 1 < rest.length; k += 2) ptrs.push({ name: rest[k], at: num(rest[k + 1], NaN), side, line: d.line });
      if (rest.length % 2) errors.push({ line: d.line, msg: `ptr: "${rest[rest.length - 1]}" has no index (write ptr: i=3 or ptr: i 3)`, warn: true });
      for (const p of ptrs) if (p.line === d.line && !Number.isFinite(p.at)) errors.push({ line: d.line, msg: `ptr: ${p.name} needs a number`, warn: true });
    } else if (d.name === 'span') {
      const args = splitArgs(tokenize(d.rest));
      const r = parseRange(args.pos[0] || '');
      if (!r) { errors.push({ line: d.line, msg: 'span: expected a range like 2..5' }); continue; }
      const flags = new Set(args.pos.slice(1));
      const label = args.opts.label ?? args.pos.slice(1).filter((p) => !['above', 'below', 'square', 'brace'].includes(p)).join(' ');
      refs.push([r[0], d.line], [r[1], d.line]);
      spans.push({ r, label, side: flags.has('above') ? 'above' : 'below', square: flags.has('square') });
    } else if (d.name === 'bar') toks.forEach((t) => { const v = num(t, NaN); if (Number.isFinite(v)) { bars.push(v); barLines.push(d.line); } });
    else if (d.name === 'arc') {
      const args = splitArgs(tokenize(d.rest.replace(/->/g, ' -> ')));
      const p = args.pos;
      const at = p.indexOf('->');
      if (at !== 1 || !Number.isFinite(num(p[0], NaN)) || !Number.isFinite(num(p[2], NaN))) { errors.push({ line: d.line, msg: 'arc: expected "i -> j [label]"' }); continue; }
      const flags = p.slice(3);
      refs.push([num(p[0], NaN), d.line], [num(p[2], NaN), d.line]);
      arcs.push({
        from: num(p[0], NaN), to: num(p[2], NaN), side: flags.includes('below') ? 'below' : 'above',
        label: args.opts.label ?? flags.filter((f) => f !== 'above' && f !== 'below').join(' '),
      });
    } else if (d.name === 'index') indexLabels = toks;
  }
  const start = Math.round(num(o.start, 1));
  const n = cells.length;
  // pointers may sit one cell past either end (PARTITION's i = p - 1); bars go between cells
  const inside = (k, slack = 0) => !n || (k >= start - slack && k <= start + n - 1 + slack);
  const barOk = (b) => !n || (b >= start - 1 && b <= start + n - 1);
  for (const p of ptrs) refs.push([p.at, p.line, 1]);
  const reported = new Set();
  bars.forEach((b, i) => { if (!barOk(b) && !reported.has(barLines[i])) { reported.add(barLines[i]); errors.push({ line: barLines[i], msg: `bar: ${b} is outside ${start - 1}..${start + n - 1}, skipped`, warn: true }); } });
  for (const [k, line, slack] of refs) {
    if (Number.isFinite(k) && !inside(k, slack || 0) && !reported.has(line)) {
      reported.add(line);
      errors.push({ line, msg: `Index ${k} is outside ${start}..${start + n - 1}, skipped`, warn: true });
    }
  }
  // drop what would be drawn far outside the array
  const keep = (list, test) => { const ok = list.filter(test); list.length = 0; list.push(...ok); };
  keep(ptrs, (p) => Number.isFinite(p.at) && inside(p.at, 1));
  keep(arcs, (a) => inside(a.from) && inside(a.to));
  keep(spans, (sp) => inside(sp.r[0]) && inside(sp.r[1]));
  keep(bars, barOk);
  const cw = num(o.w, 0) || Math.max(size * 1.75, ...cells.map((c) => labelSize(c.label, size).w + size * 0.7));
  const ch = num(o.h, 0) || Math.max(size * 1.75, ...cells.map((c) => labelSize(c.label, size).h + size * 0.6));
  const rec = new Rec();
  const vertical = truthy(o.vertical);
  const cellX = (k) => (vertical ? 0 : (k - start) * cw); // k is a user index
  const cellY = (k) => (vertical ? (k - start) * ch : 0);
  const fillName = o.fill;
  // cells
  cells.forEach((c, k) => {
    const idx = k + start;
    const col = fillFor(c.color || shade.get(idx) || fillName, ctx, 'array');
    rec.rect(cellX(idx), cellY(idx), cw, ch, col.fill, { width: ctx.lw });
    rec.label(c.label, cellX(idx) + cw / 2, cellY(idx) + ch / 2, size, col.text);
    rec.anchor(idx, { kind: 'rect', cx: cellX(idx) + cw / 2, cy: cellY(idx) + ch / 2, hw: cw / 2, hh: ch / 2, cell: !c.label });
    rec.pick({ type: 'cell', line: c.line, tok: c.tok, cx: cellX(idx) + cw / 2, cy: cellY(idx) + ch / 2, hw: cw / 2, hh: ch / 2 });
  });
  if (!n) rec.ext(0, 0, cw, ch);
  // name
  if (block.pos[0] && o.label !== 'none') {
    if (vertical) rec.label(block.pos[0], cw / 2, -size * 0.9, size);
    else rec.labelAt(block.pos[0], -size * 0.6, ch / 2, size, 'r');
  }
  const showIndex = (o.index || 'above') !== 'none' && n > 0;
  const idxSide = o.index === 'below' ? 'below' : (o.index === 'left' || o.index === 'right' ? o.index : 'above');
  let top = 0;
  let bottom = vertical ? n * ch : ch;
  if (showIndex) {
    const ih = labelSize('0', small).h;
    cells.forEach((c, k) => {
      const idx = k + start;
      const text = indexLabels ? (indexLabels[k] ?? '') : String(idx);
      if (vertical) {
        if (idxSide === 'right') rec.labelAt(text, cw + size * 0.4, cellY(idx) + ch / 2, small, 'l');
        else rec.labelAt(text, -size * 0.4, cellY(idx) + ch / 2, small, 'r');
      } else if (idxSide === 'above') rec.label(text, cellX(idx) + cw / 2, -size * 0.35 - ih / 2, small);
      else rec.label(text, cellX(idx) + cw / 2, ch + size * 0.35 + ih / 2, small);
    });
    if (!vertical) {
      if (idxSide === 'above') top = -(size * 0.35 + ih);
      else bottom = ch + size * 0.35 + ih;
    }
  }
  // bars
  for (const b of bars) {
    if (vertical) rec.line(-4, cellY(b) + ch, cw + 4, cellY(b) + ch, { width: ctx.lw * 2.6 });
    else rec.line(cellX(b) + cw, -4, cellX(b) + cw, ch + 4, { width: ctx.lw * 2.6 });
  }
  if (vertical) return rec.done();
  // spans
  for (const side of ['above', 'below']) {
    const list = spans.filter((s) => s.side === side);
    if (!list.length) continue;
    const dir = side === 'above' ? -1 : 1;
    const y0 = (side === 'above' ? top : bottom) + dir * 4;
    let edge = y0;
    for (const s of list) {
      const x1 = cellX(s.r[0]) + 2;
      const x2 = cellX(s.r[1]) + cw - 2;
      const yEnd = y0 + dir * (s.square ? 6 : 12);
      rec.raw((svg, dx, dy) => brace(svg, x1 + dx, x2 + dx, y0 + dy, dir, { square: s.square, width: ctx.lw }), x1, y0, x2, yEnd);
      const m = labelSize(s.label, size);
      const cy = yEnd + dir * (3 + m.h / 2);
      rec.label(s.label, (x1 + x2) / 2, cy, size);
      edge = dir < 0 ? Math.min(edge, cy - m.h / 2) : Math.max(edge, cy + m.h / 2);
    }
    if (side === 'above') top = edge; else bottom = edge;
  }
  // arcs
  for (const side of ['above', 'below']) {
    const list = arcs.filter((a) => a.side === side);
    if (!list.length) continue;
    const dir = side === 'above' ? -1 : 1;
    const base = side === 'above' ? Math.min(top, 0) - 3 : Math.max(bottom, ch) + 3;
    let edge = base;
    for (const a of list) {
      const x1 = cellX(a.from) + cw / 2;
      const x2 = cellX(a.to) + cw / 2;
      const h = Math.min(60, 10 + Math.abs(x2 - x1) * 0.25);
      const bend = (x2 > x1 ? 1 : -1) * dir * h; // apex offset (see connector)
      rec.connector(x1, base, x2, base, { end: true, bend, width: ctx.lw });
      const apex = base + dir * h;
      if (a.label) {
        const m = labelSize(a.label, size);
        rec.label(a.label, (x1 + x2) / 2, apex + dir * (m.h / 2 + 3), size);
        edge = dir < 0 ? Math.min(edge, apex - m.h - 3) : Math.max(edge, apex + m.h + 3);
      } else edge = dir < 0 ? Math.min(edge, apex) : Math.max(edge, apex);
    }
    if (side === 'above') top = edge; else bottom = edge;
  }
  // pointers (grouped by cell)
  for (const side of ['above', 'below']) {
    const groups = new Map();
    for (const p of ptrs.filter((q) => q.side === side)) {
      if (!Number.isFinite(p.at)) { errors.push({ line: p.line, msg: `ptr ${p.name}: bad index` }); continue; }
      if (!groups.has(p.at)) groups.set(p.at, []);
      groups.get(p.at).push(p.name);
    }
    const dir = side === 'above' ? -1 : 1;
    const y0 = (side === 'above' ? top : bottom) + dir * 2;
    const len = size * 1.1;
    for (const [at, names] of groups) {
      const x = cellX(at) + cw / 2;
      const text = names.join(',\\,');
      const m = labelSize(text, size);
      rec.connector(x, y0 + dir * len, x, y0, { end: true, width: ctx.lw });
      rec.label(text, x, y0 + dir * (len + 2 + m.h / 2), size);
    }
  }
  return rec.done();
}

/* ---------------- table ---------------- */

function layoutTable(block, ctx, errors) {
  const size = ctx.size;
  const o = block.opts;
  const rows = block.data.map((entry) => tokenize(entry.text).map((t, tok) => {
    const { label, color } = splitColor(t.text);
    return { label: label === '_' ? '' : label, color, line: entry.line, tok };
  }));
  const R = rows.length;
  const C = Math.max(0, ...rows.map((r) => r.length));
  const start = Math.round(num(o.start, 1));
  const shade = new Map();
  let colHead = null;
  let rowHead = null;
  const arrows = [];
  const spans = [];
  for (const d of block.directives) {
    const toks = tokenize(d.rest.replace(/->/g, ' -> ')).map((t) => t.text);
    if (d.name === 'cols') colHead = toks.map((t) => (t === '_' ? '' : t));
    else if (d.name === 'rows') rowHead = toks.map((t) => (t === '_' ? '' : t));
    else if (d.name === 'shade' || d.name === 'color') {
      const color = isColor(toks[toks.length - 1]) ? toks.pop() : 'shade';
      for (const t of toks) {
        let ref = parseCellRef(t);
        const rm = t.match(/^(row|col)=(.+)$/);
        if (rm) {
          const r = parseRange(rm[2]);
          if (r) ref = rm[1] === 'row' ? { rows: r, cols: [start, start + C - 1] } : { rows: [start, start + R - 1], cols: r };
        }
        if (!ref) { errors.push({ line: d.line, msg: `Bad cell "${t}" (use (r,c), (r1..r2,c), row=2 or col=3)` }); continue; }
        if (ref.rows[0] < start || ref.rows[1] > start + R - 1 || ref.cols[0] < start || ref.cols[1] > start + C - 1) errors.push({ line: d.line, msg: `Cell ${t} is outside rows ${start}..${start + R - 1}, cols ${start}..${start + C - 1}`, warn: true });
        const [r1, r2] = [Math.max(ref.rows[0], start), Math.min(ref.rows[1], start + R - 1)];
        const [c1, c2] = [Math.max(ref.cols[0], start), Math.min(ref.cols[1], start + C - 1)];
        for (let r = r1; r <= r2; r++) for (let c = c1; c <= c2; c++) shade.set(`${r},${c}`, color);
      }
    } else if (d.name === 'arrow' || d.name === 'path') {
      const args = splitArgs(tokenize(d.rest.replace(/->/g, ' -> ')));
      const refs = args.pos.filter((t) => t !== '->').map(parseCellRef);
      if (refs.some((r) => !r) || refs.length < 2) { errors.push({ line: d.line, msg: `${d.name}: expected (r,c) -> (r,c) ...` }); continue; }
      if (refs.some((r) => r.rows[0] < start || r.rows[0] > start + R - 1 || r.cols[0] < start || r.cols[0] > start + C - 1)) errors.push({ line: d.line, msg: `${d.name}: a cell is outside rows ${start}..${start + R - 1}, cols ${start}..${start + C - 1}`, warn: true });
      arrows.push({ refs: refs.map((r) => [r.rows[0], r.cols[0]]), heads: d.name === 'arrow', color: strokeOf(args.opts.color, '#000000') });
    } else if (d.name === 'span') {
      const args = splitArgs(tokenize(d.rest));
      const onRows = args.opts.row != null || args.opts.rows != null;
      const r = parseRange(args.opts.row ?? args.opts.rows ?? args.opts.col ?? args.opts.cols ?? args.pos.shift() ?? '');
      if (!r) { errors.push({ line: d.line, msg: 'span: expected columns like span: 2..3 {x}, or span: row=2 {A}' }); continue; }
      if (r[0] < start || r[1] > start + (onRows ? R : C) - 1) { errors.push({ line: d.line, msg: `span: ${onRows ? 'rows' : 'columns'} run from ${start} to ${start + (onRows ? R : C) - 1}`, warn: true }); continue; }
      const words = ['above', 'below', 'left', 'right', 'square'];
      spans.push({ r, onRows, side: args.pos.find((p) => words.slice(0, 4).includes(p)), square: args.pos.includes('square'), label: args.opts.label ?? args.pos.filter((p, k) => args.quoted.has(k) || !words.includes(p)).join(' ') });
    }
  }
  // one header too many names the rows, as with the columns
  const rowName = rowHead && rowHead.length === R + 1 && !/^-?\d+$/.test(rowHead[0]) ? rowHead.shift() : '';
  if (truthy(o.index)) {
    if (!colHead) colHead = Array.from({ length: C }, (_, k) => String(k + start));
    if (!rowHead) rowHead = Array.from({ length: R }, (_, k) => String(k + start));
  }
  const grid = o.grid || (truthy(o.brackets) || truthy(o.matrix) ? 'none' : 'all');
  const minW = num(o.w, 0);
  const pad = size * 0.7;
  const colW = Array.from({ length: C }, (_, c) => minW || Math.max(size * 1.75, ...rows.map((r) => (r[c] ? labelSize(r[c].label, size).w + pad : 0)), colHead && colHead[c + ((colHead.length === C + 1) ? 1 : 0)] ? labelSize(colHead[c + ((colHead.length === C + 1) ? 1 : 0)], size).w + pad : 0));
  if (o.uniform !== 'false' && !minW && grid !== 'none') {
    const m = Math.max(...colW, 0);
    colW.fill(m);
  }
  const rowH = num(o.h, 0) || Math.max(size * 1.75, ...rows.flat().map((c) => labelSize(c.label, size).h + size * 0.6));
  const xs = [0];
  colW.forEach((w) => xs.push(xs[xs.length - 1] + w));
  const W = xs[C] || 0;
  const H = R * rowH;
  const rec = new Rec();
  const cell = (r, c) => ({ x: xs[c - start], y: (r - start) * rowH, w: colW[c - start], h: rowH });
  // fills
  rows.forEach((row, r) => row.forEach((c, k) => {
    const col = fillFor(c.color || shade.get(`${r + start},${k + start}`) || o.fill, ctx, 'table');
    if (col.fill !== '#ffffff' || grid === 'all') {
      rec.rect(xs[k], r * rowH, colW[k], rowH, col.fill, { stroke: grid === 'all' ? '#000000' : null, width: ctx.lw });
    }
  }));
  // labels
  rows.forEach((row, r) => row.forEach((c, k) => {
    const col = fillFor(c.color || shade.get(`${r + start},${k + start}`) || o.fill, ctx, 'table');
    rec.label(c.label, xs[k] + colW[k] / 2, r * rowH + rowH / 2, size, col.text);
    rec.anchor(`${r + start},${k + start}`, { kind: 'rect', cx: xs[k] + colW[k] / 2, cy: r * rowH + rowH / 2, hw: colW[k] / 2, hh: rowH / 2, cell: !c.label });
    rec.pick({ type: 'cell', line: c.line, tok: c.tok, cx: xs[k] + colW[k] / 2, cy: r * rowH + rowH / 2, hw: colW[k] / 2, hh: rowH / 2 });
  }));
  rec.ext(0, 0, W, H);
  // grid styles
  if (grid === 'outer' || grid === 'rows' || grid === 'cols') rec.rect(0, 0, W, H, 'none', { width: ctx.lw });
  if (grid === 'rows') for (let r = 1; r < R; r++) rec.line(0, r * rowH, W, r * rowH, { width: ctx.lw });
  if (grid === 'cols') for (let c = 1; c < C; c++) rec.line(xs[c], 0, xs[c], H, { width: ctx.lw });
  if (truthy(o.brackets) || truthy(o.matrix)) {
    const t = 5;
    const b = 3;
    rec.raw((svg, dx, dy) => {
      svg.push(`<path d="M${n2(-b + t + dx)} ${n2(-2 + dy)}H${n2(-b + dx)}V${n2(H + 2 + dy)}H${n2(-b + t + dx)}M${n2(W + b - t + dx)} ${n2(-2 + dy)}H${n2(W + b + dx)}V${n2(H + 2 + dy)}H${n2(W + b - t + dx)}" fill="none" stroke="#000" stroke-width="${n2(ctx.lw)}"/>`);
    }, -b, -2, W + b, H + 2);
  }
  // headers
  const small = size * (truthy(o.index) ? 0.8 : 1);
  let leftEdge = 0;
  const topEdge = colHead ? -rowH : 0;
  if (colHead) {
    const offset = colHead.length === C + 1 ? 1 : 0;
    for (let c = 0; c < C; c++) {
      const text = colHead[c + offset];
      if (text) rec.label(text, xs[c] + colW[c] / 2, -rowH / 2, small);
    }
    if (offset && colHead[0] && !rowName) rec.labelAt(colHead[0], -size * 0.5, -rowH / 2, small, 'r');
    if (offset && colHead[0] && rowName) {
      // both names, on either side of a slanted line (a backslash written for that line is dropped)
      const [cn, rn] = [colHead[0], rowName].map((t) => t.replace(/\\(?:backslash|setminus)(?![A-Za-z])|^[\s\\/]+|[\s\\/]+$/g, '').trim());
      const [c, r] = [cn, rn].map((t) => labelSize(t, small));
      const w = Math.max(rowH, c.w + r.w + size * 0.5);
      const h = Math.max(rowH, (c.h + r.h) * 1.15);
      rec.line(-w, -h, 0, 0, { width: ctx.lw });
      rec.label(cn, -c.w / 2 - size * 0.1, -h + c.h / 2, small);
      rec.label(rn, -w + r.w / 2, -r.h / 2 - size * 0.1, small);
      leftEdge = -w;
    }
  }
  if (rowName && !(colHead && colHead.length === C + 1 && colHead[0])) rec.labelAt(rowName, -size * 0.5, -rowH / 2, small, 'r');
  if (rowHead) {
    rowHead.forEach((text, r) => {
      if (r >= R) return;
      const m = rec.labelAt(text, -size * 0.5, r * rowH + rowH / 2, small, 'r');
      leftEdge = Math.min(leftEdge, -size * 0.5 - m.w);
    });
  }
  // braces along columns and rows, outside the headers
  for (const s of spans) {
    const m = labelSize(s.label, size);
    const tip = s.square ? 6 : 12;
    const draw = { square: s.square, width: ctx.lw };
    if (s.onRows) {
      const dir = s.side === 'right' ? 1 : -1;
      const x = dir > 0 ? W + 4 : -size * 0.5 - Math.max(0, ...(rowHead || []).map((t) => labelSize(t, small).w)) - 4;
      const [y1, y2] = [(s.r[0] - start) * rowH + 2, (s.r[1] - start + 1) * rowH - 2];
      // drawn downwards and turned by a quarter
      rec.raw((svg, dx, dy) => {
        svg.push(`<g transform="translate(${n2(x + dx)} ${n2((y1 + y2) / 2 + dy)}) rotate(${-90 * dir})">`);
        brace(svg, -(y2 - y1) / 2, (y2 - y1) / 2, 0, 1, draw);
        svg.push('</g>');
      }, x, y1, x + dir * tip, y2);
      rec.labelAt(s.label, x + dir * (tip + 4), (y1 + y2) / 2, size, dir > 0 ? 'l' : 'r');
      if (dir < 0) s.edge = x - tip - 4 - m.w;
    } else {
      const dir = s.side === 'above' ? -1 : 1;
      const y = dir > 0 ? H + 4 : topEdge - 2;
      const [x1, x2] = [xs[s.r[0] - start] + 2, xs[s.r[1] - start + 1] - 2];
      rec.raw((svg, dx, dy) => brace(svg, x1 + dx, x2 + dx, y + dy, dir, draw), x1, y, x2, y + dir * tip);
      rec.label(s.label, (x1 + x2) / 2, y + dir * (tip + 3 + m.h / 2), size);
    }
  }
  leftEdge = Math.min(leftEdge, ...spans.map((s) => s.edge || 0));
  if (block.pos[0]) rec.labelAt(block.pos.join(' '), leftEdge - size * 0.7, H / 2, size, 'r');
  // arrows
  for (const a of arrows) {
    for (let k = 0; k + 1 < a.refs.length; k++) {
      const p = cell(...a.refs[k]);
      const q = cell(...a.refs[k + 1]);
      if (!p.w || !q.w) continue;
      const x1 = p.x + p.w / 2;
      const y1 = p.y + p.h / 2;
      const x2 = q.x + q.w / 2;
      const y2 = q.y + q.h / 2;
      const len = Math.hypot(x2 - x1, y2 - y1) || 1;
      const cut = Math.min(rowH, p.w) * 0.32;
      const ux = (x2 - x1) / len;
      const uy = (y2 - y1) / len;
      rec.connector(x1 + ux * cut, y1 + uy * cut, x2 - ux * cut, y2 - uy * cut, { end: a.heads, width: ctx.lw * 1.2, color: a.color });
    }
  }
  return rec.done();
}

/* ---------------- linked records ---------------- */

/** Draw one record (fields left→right) at (x, y). Returns { w, h }. */
function drawRecord(rec, x, y, fields, fw, h, fillName, ctx) {
  const col = fillFor(fillName, ctx, 'list');
  fields.forEach((f, k) => {
    rec.rect(x + k * fw, y, fw, h, col.fill, { width: ctx.lw });
    // on a dark fill the NIL slash takes the text colour so it stays visible
    if (f.slash) rec.line(x + k * fw + fw * 0.25, y + h * 0.75, x + k * fw + fw * 0.75, y + h * 0.25, { width: ctx.lw, color: col.text });
    else if (f.label) rec.label(f.label, x + (k + 0.5) * fw, y + h / 2, ctx.size, col.text);
  });
  return { w: fields.length * fw, h };
}

/** Redraw the part of a pointer arrow inside a dark field in the text colour. */
function pointerStub(rec, x1, x2, y, fillName, ctx, kind = 'list') {
  const col = fillFor(fillName, ctx, kind);
  if (col.text === '#ffffff') rec.line(Math.min(x1, x2), y, Math.max(x1, x2), y, { width: ctx.lw, color: '#ffffff' });
}

function layoutList(block, ctx, errors) {
  const size = ctx.size;
  const o = block.opts;
  const doubly = truthy(o.double);
  const name = block.pos.length ? block.pos.join(' ') : '';
  const nodes = [];
  for (const entry of block.data) tokenize(entry.text).forEach((t, tok) => {
    const { label, color } = splitColor(t.text);
    nodes.push({ label, color, line: entry.line, tok });
  });
  const shade = new RangeColors();
  let namesAt = 0;
  for (const d of block.directives) {
    const toks = tokenize(d.rest).map((t) => t.text);
    if (d.name === 'shade' || d.name === 'color') {
      const color = isColor(toks[toks.length - 1]) ? toks.pop() : 'shade';
      toks.forEach((t) => { const r = parseRange(t); if (r) shade.add(r, color); else errors.push({ line: d.line, msg: `Bad index "${t}"` }); });
    } else if (d.name === 'names') {
      namesAt = Math.round(num(toks[0], 1));
      if (!(namesAt >= 1 && namesAt <= nodes.length)) errors.push({ line: d.line, msg: `names: node ${toks[0]} is outside 1..${nodes.length}`, warn: true });
    }
  }
  if (truthy(o.set)) return layoutSetList(name, nodes, (k) => nodes[k].color || shade.get(k + 1) || o.fill, block, ctx);
  const fieldNames = (o.fields || (doubly ? 'prev,key,next' : 'key,next')).split(',').map((s) => s.trim());
  const fw = num(o.w, 0) || Math.max(size * 1.75, ...nodes.map((nd) => labelSize(nd.label, size).w + size * 0.7));
  const h = num(o.h, 0) || size * 1.75;
  const gap = num(o.gap, 0) || fw * 1.6;
  const rec = new Rec();
  const nf = doubly ? 3 : 2;
  const nodeW = nf * fw;
  let x = 0;
  const mid = h / 2;
  if (name) {
    const m = rec.labelAt(name, 0, mid, size, 'l');
    x = m.w + size * 0.6;
    const ax2 = x + size * 2.6;
    if (nodes.length) rec.connector(x, mid, ax2, mid, { end: true, width: ctx.lw });
    else rec.label('\\textsc{nil}', ax2 + size, mid, size);
    x = ax2;
  }
  const starts = nodes.map((_, k) => x + k * (nodeW + gap));
  nodes.forEach((nd, k) => {
    const last = k === nodes.length - 1;
    const fields = doubly
      ? [{ slash: k === 0 }, { label: nd.label }, { slash: last }]
      : [{ label: nd.label }, { slash: last }];
    drawRecord(rec, starts[k], 0, fields, fw, h, nd.color || shade.get(k + 1) || o.fill, ctx);
    rec.anchor(k + 1, { kind: 'rect', cx: starts[k] + nodeW / 2, cy: h / 2, hw: nodeW / 2, hh: h / 2 });
    rec.pick({ type: 'cell', line: nd.line, tok: nd.tok, cx: starts[k] + nodeW / 2, cy: h / 2, hw: nodeW / 2, hh: h / 2 });
  });
  const off = doubly ? h * 0.16 : 0;
  for (let k = 0; k + 1 < nodes.length; k++) {
    const nx = starts[k] + nodeW - fw / 2;
    rec.connector(nx, mid - off, starts[k + 1], mid - off, { end: true, width: ctx.lw });
    pointerStub(rec, nx, starts[k] + nodeW, mid - off, nodes[k].color || shade.get(k + 1) || o.fill, ctx);
    if (doubly) {
      rec.connector(starts[k + 1] + fw / 2, mid + off, starts[k] + nodeW, mid + off, { end: true, width: ctx.lw });
      pointerStub(rec, starts[k + 1] + fw / 2, starts[k + 1], mid + off, nodes[k + 1].color || shade.get(k + 2) || o.fill, ctx);
    }
  }
  if (namesAt >= 1 && namesAt <= nodes.length) {
    const sx = starts[namesAt - 1];
    fieldNames.slice(0, nf).forEach((fname, k) => {
      const cx = sx + (k + 0.5) * fw;
      const slant = k === 0 ? -1 : k === nf - 1 ? 1 : 0;
      const spread = fw * 0.35 * slant;
      rec.line(cx + spread * 0.3, -3, cx + spread, -size * 0.9, { width: ctx.lw });
      rec.label(`\\textit{${fname}}`, cx + spread * 1.5, -size * 1.6, size);
    });
  }
  return rec.done();
}

/**
 * `list S set`: the linked-list representation of a set (CLRS, disjoint sets):
 * an object with head and tail, three-part nodes, every node points back to it.
 */
function layoutSetList(name, nodes, fillAt, block, ctx) {
  const { size, lw } = ctx;
  const o = block.opts;
  const rec = new Rec();
  const fw = num(o.w, 0) || Math.max(size * 1.6, ...nodes.map((nd) => labelSize(nd.label, size).w + size * 0.6));
  const h = num(o.h, 0) || size * 1.3;
  const gap = num(o.gap, 0) || fw * 1.15;
  const obj = fillFor('shade', ctx, 'list');
  const lh = Math.max(h, size * 1.45);
  const textW = Math.max(...['head', 'tail'].map((t) => labelSize(`\\textit{${t}}`, size).w));
  const pad = size * 0.4;
  const slot = size * 0.95;
  const n = nodes.length;
  // the back pointers come down on the object side by side, the first node's nearest to the list
  const lane = size * 0.42;
  const objW = Math.max(textW + slot + pad * 3, lane * (n + 1));
  const objH = lh * 2;
  // node cells, top to bottom: pointer to the set, element, next; `next` is level with head
  const objY = h * 2.5 - lh / 2;
  const objB = objY + objH;
  rec.rect(0, objY, objW, objH, obj.fill, { width: lw });
  const slotX = objW - pad - slot;
  ['head', 'tail'].forEach((t, k) => {
    const cy = objY + (k + 0.5) * lh;
    rec.labelAt(`\\textit{${t}}`, slotX - pad, cy, size, 'r');
    rec.rect(slotX, cy - slot / 2, slot, slot, '#ffffff', { width: lw });
    if (!n) rec.line(slotX + slot * 0.2, cy + slot * 0.3, slotX + slot * 0.8, cy - slot * 0.3, { width: lw });
  });
  if (name) rec.labelAt(name, -size * 0.4, objB - lh / 2, size, 'r');
  rec.anchor('head', { kind: 'rect', cx: slotX + slot / 2, cy: objY + lh / 2, hw: slot / 2, hh: slot / 2 });
  rec.anchor('tail', { kind: 'rect', cx: slotX + slot / 2, cy: objY + lh * 1.5, hw: slot / 2, hh: slot / 2 });
  if (!n) return rec.done();
  const x0 = objW + gap * 1.2;
  const starts = nodes.map((_, k) => x0 + k * (fw + gap));
  const nextY = h * 2.5;
  nodes.forEach((nd, k) => {
    const fill = fillAt(k);
    const col = fillFor(fill, ctx, 'list');
    const x = starts[k];
    for (let r = 0; r < 3; r++) rec.rect(x, r * h, fw, h, col.fill, { width: lw });
    rec.label(nd.label, x + fw / 2, h * 1.5, size, col.text);
    if (k === n - 1) rec.line(x + fw * 0.3, h * 2.75, x + fw * 0.7, h * 2.25, { width: lw, color: col.text });
    rec.anchor(k + 1, { kind: 'rect', cx: x + fw / 2, cy: h * 1.5, hw: fw / 2, hh: h * 1.5 });
    rec.pick({ type: 'cell', line: nd.line, tok: nd.tok, cx: x + fw / 2, cy: h * 1.5, hw: fw / 2, hh: h * 1.5 });
    const from = k ? starts[k - 1] + fw / 2 : slotX + slot / 2;
    rec.connector(from, nextY, x, nextY, { end: true, width: lw });
    if (k) pointerStub(rec, from, starts[k - 1] + fw, nextY, fillAt(k - 1), ctx);
    // back pointer: up from the top cell, over the nodes before it, down onto the object
    const top = -size * 0.55 - k * lane;
    const tx = objW - lane * (k + 1);
    rec.poly([[x + fw / 2, h / 2], [x + fw / 2, top], [tx, top], [tx, objY]], { width: lw });
    if (col.text === '#ffffff') rec.line(x + fw / 2, h / 2, x + fw / 2, 0, { width: lw, color: '#ffffff' });
  });
  const tailY = Math.max(objY + lh * 1.5, h * 3 + size * 0.5);
  const lastX = starts[n - 1] + fw / 2;
  const t0 = [slotX + slot / 2, objY + lh * 1.5];
  rec.poly(tailY - t0[1] < 1 ? [t0, [lastX, t0[1]], [lastX, h * 3]] : [t0, [objW + gap * 0.4, t0[1]], [objW + gap * 0.4, tailY], [lastX, tailY], [lastX, h * 3]], { width: lw });
  return rec.done();
}

function layoutChains(block, ctx, errors) {
  const size = ctx.size;
  const o = block.opts;
  const doubly = truthy(o.double);
  const name = block.pos.length ? block.pos.join(' ') : '';
  const start = Math.round(num(o.start, 0));
  const slots = block.data.map((entry, k) => {
    const m = entry.text.match(/^(\S+?):(?:\s+(.*))?$/) || entry.text.match(/^(\S+?):(.*)$/);
    const key = m ? m[1] : String(k + start);
    const rest = m ? (m[2] || '') : entry.text;
    // `1:a b` glues the first key to the slot: such a line can only be jumped to
    const type = m && !/^\S+?:(?:\s|$)/.test(entry.text) ? 'line' : 'cell';
    const items = tokenize(rest).map((t, tok) => ({ ...splitColor(t.text), type, line: entry.line, tok: tok + (m ? 1 : 0) })).filter((it) => it.label !== '/' && it.label !== '_' && it.label !== '');
    return { key, items, line: entry.line };
  });
  const shade = new Map();
  for (const d of block.directives) {
    const toks = tokenize(d.rest).map((t) => t.text);
    const color = isColor(toks[toks.length - 1]) ? toks.pop() : 'shade';
    toks.forEach((t) => shade.set(t, color));
  }
  const all = slots.flatMap((s) => s.items);
  const fw = num(o.w, 0) || Math.max(size * 1.75, ...all.map((it) => labelSize(it.label, size).w + size * 0.7));
  const sw = num(o.slot, 0) || size * 1.75;
  const rowH = num(o.h, 0) || size * 2.0;
  const rh = rowH - size * 0.5;
  const gap = fw * 1.3;
  const nf = doubly ? 3 : 2;
  const rec = new Rec();
  const slotFill = fillFor(o.slotfill, ctx, 'array');
  slots.forEach((slot, r) => {
    const y = r * rowH;
    rec.rect(0, y, sw, rowH, slotFill.fill, { width: ctx.lw });
    rec.anchor(slot.key, { kind: 'rect', cx: sw / 2, cy: y + rowH / 2, hw: sw / 2, hh: rowH / 2, cell: true });
    rec.pick({ type: 'line', line: slot.line, cx: sw / 2, cy: y + rowH / 2, hw: sw / 2, hh: rowH / 2 });
    rec.labelAt(slot.key, -size * 0.45, y + rowH / 2, size * 0.8, 'r');
    if (!slot.items.length) {
      rec.line(sw * 0.25, y + rowH * 0.75, sw * 0.75, y + rowH * 0.25, { width: ctx.lw });
      return;
    }
    const cy = y + rowH / 2;
    let x = sw + gap * 0.9;
    rec.raw((svg, dx, dy) => svg.push(`<circle cx="${n2(sw / 2 + dx)}" cy="${n2(cy + dy)}" r="${n2(1.8 * ctx.lw)}" fill="#000"/>`), sw / 2, cy, sw / 2, cy);
    rec.connector(sw / 2, cy, x, cy, { end: true, width: ctx.lw });
    slot.items.forEach((it, k) => {
      const last = k === slot.items.length - 1;
      const fields = doubly ? [{ slash: k === 0 }, { label: it.label }, { slash: last }] : [{ label: it.label }, { slash: last }];
      drawRecord(rec, x, cy - rh / 2, fields, fw, rh, it.color || shade.get(it.label) || o.fill, ctx);
      rec.anchor(`${slot.key},${k + 1}`, { kind: 'rect', cx: x + (nf * fw) / 2, cy, hw: (nf * fw) / 2, hh: rh / 2 });
      rec.pick({ type: it.type, line: it.line, tok: it.tok, cx: x + (nf * fw) / 2, cy, hw: (nf * fw) / 2, hh: rh / 2 });
      if (!last) {
        const nx = x + nf * fw + gap;
        const off = doubly ? rh * 0.16 : 0;
        rec.connector(x + (nf - 0.5) * fw, cy - off, nx, cy - off, { end: true, width: ctx.lw });
        pointerStub(rec, x + (nf - 0.5) * fw, x + nf * fw, cy - off, it.color || shade.get(it.label) || o.fill, ctx);
        if (doubly) {
          rec.connector(nx + fw / 2, cy + off, x + nf * fw, cy + off, { end: true, width: ctx.lw });
          const nxt = slot.items[k + 1];
          pointerStub(rec, nx + fw / 2, nx, cy + off, nxt.color || shade.get(nxt.label) || o.fill, ctx);
        }
        x = nx;
      }
    });
  });
  if (name) rec.label(name, sw / 2, -size * 0.9, size);
  return rec.done();
}

/* ---------------- text / arrow / space ---------------- */

function layoutText(block, ctx) {
  const o = block.opts;
  const size = num(o.size, ctx.size);
  const from = [{ type: 'text', line: block.line }, ...block.data.map((d) => ({ type: 'raw', line: d.line }))];
  const all = [block.pos.join(' '), ...block.data.map((d) => d.text)];
  const lines = all.filter((l) => l.trim());
  const picks = from.filter((_, k) => all[k].trim());
  const mode = o.mode === 'math' || truthy(o.math) ? 'math' : 'text';
  const rec = new Rec();
  let y = 0;
  const align = o.align || 'center';
  const widths = lines.map((l) => labelSize(truthy(o.bold) ? `\\textbf{${l}}` : l, size, mode));
  const W = Math.max(0, ...widths.map((m) => m.w));
  lines.forEach((l, k) => {
    const m = widths[k];
    const text = truthy(o.bold) ? `\\textbf{${l}}` : l;
    const x = align === 'left' ? m.w / 2 : align === 'right' ? W - m.w / 2 : W / 2;
    rec.label(text, x, y + m.h / 2, size, strokeOf(o.color), mode);
    rec.pick({ ...picks[k], cx: x, cy: y + m.h / 2, hw: m.w / 2, hh: m.h / 2 });
    y += Math.max(m.h, size) + size * 0.35;
  });
  return rec.done();
}

function layoutArrow(block, ctx) {
  const o = block.opts;
  const size = ctx.size;
  const label = block.pos.join(' ');
  const m = labelSize(label, size, 'text');
  const len = num(o.len, 0) || Math.max(size * 3, m.w + size * 1.2);
  const rec = new Rec();
  const dir = o.dir || 'right';
  const width = ctx.lw * num(o.width, 1.6);
  if (dir === 'down' || dir === 'up') {
    const [y1, y2] = dir === 'down' ? [0, len] : [len, 0];
    rec.connector(0, y1, 0, y2, { end: true, width, headSize: 1.3, start: truthy(o.both) });
    if (label) rec.labelAt(label, size * 0.6, len / 2, size, 'l', '#000', 'text');
  } else {
    const [x1, x2] = dir === 'left' ? [len, 0] : [0, len];
    rec.connector(x1, 0, x2, 0, { end: true, width, headSize: 1.3, start: truthy(o.both) });
    if (label) rec.label(label, len / 2, -size * 0.45 - m.h / 2, size, '#000', 'text');
    rec.ext(0, -4, len, 4);
  }
  const [x1, y1, x2, y2] = rec.box;
  rec.pick({ type: 'arrow', line: block.line, cx: (x1 + x2) / 2, cy: (y1 + y2) / 2, hw: (x2 - x1) / 2, hh: (y2 - y1) / 2 });
  return rec.done(2);
}

function layoutSpace(block) {
  const rec = new Rec();
  rec.ext(0, 0, num(block.pos[0], 20), num(block.pos[1], 20));
  return rec.done();
}

/*
 * Figure Suite — rooted trees (BST, heaps, red-black, B-trees, recursion
 * trees, Huffman trees, disjoint-set forests, subtree triangles).
 *
 * Children are given by indentation. `_` is an empty slot (keeps a lone
 * child on the left/right), `nil` a NIL sentinel, `[a b c]` a B-tree node.
 */

const TREE_SHAPES = ['circle', 'box', 'tri', 'none', 'point', 'nil', 'keys', 'ellipse'];
const TREE_FLAGS = ['circle', 'box', 'tri', 'triangle', 'none', 'point', 'ellipse', 'thick', 'bold', 'dashed', 'noedge', 'loop', 'double', 'gray-edge', 'hl'];
const TREE_KEYS = ['left', 'right', 'above', 'below', 'edge', 'ecolor', 'fill', 'stroke', 'h', 'w', 'hl'];

function parseTreeNodes(block, errors) {
  const roots = [];
  const stack = []; // { indent, node }
  for (const entry of block.data) {
    const toks = tokenize(entry.text);
    const first = toks.shift();
    const args = splitArgs(toks);
    // label@color, as in array cells
    const at = splitColor(first.text);
    if (at.color && at.label) first.text = at.label;
    const node = { label: first.text, opts: args.opts, flags: new Set(args.pos), children: [], line: entry.line };
    if (!first.quoted) {
      if (first.text === '_' || first.text === '.') node.ghost = true;
      else if (first.text.toLowerCase() === 'nil') node.shape = 'nil';
      else if (/^\[.*\]$/s.test(first.text)) {
        node.shape = 'keys';
        const inner = first.text.slice(1, -1).trim();
        node.keys = inner.includes('|') ? inner.split('|').map((k) => k.trim()) : tokenize(inner).map((t) => t.text);
      }
    }
    for (const f of node.flags) {
      if (!TREE_FLAGS.includes(f) && !isColor(f)) errors.push({ line: entry.line, msg: `Unknown word "${f}" on tree node (put labels with spaces in quotes; flags: ${TREE_FLAGS.join(' ')})`, warn: true });
    }
    for (const k of Object.keys(args.opts)) {
      if (!TREE_KEYS.includes(k)) errors.push({ line: entry.line, msg: `Unknown option "${k}=" on tree node (options: ${TREE_KEYS.join(', ')})`, warn: true });
    }
    node.hl = highlightOf(args.opts, node.flags, entry.line, errors);
    if (!node.shape) node.shape = TREE_SHAPES.find((s) => node.flags.has(s)) || block.opts.shape || 'circle';
    if (node.shape === 'triangle' || node.flags.has('triangle')) node.shape = 'tri';
    node.fill = args.opts.fill || [...node.flags].find((f) => isColor(f)) || (at.label ? at.color : null) || null;
    while (stack.length && stack[stack.length - 1].indent >= entry.indent) stack.pop();
    if (stack.length) stack[stack.length - 1].node.children.push(node);
    else {
      if (roots.length && block.data[0].indent !== entry.indent && !errors.reported) {
        errors.push({ line: entry.line, msg: 'Indentation is shallower than the root — starting a new tree (forest)' });
      }
      roots.push(node);
    }
    stack.push({ indent: entry.indent, node });
  }
  return roots;
}

function layoutTree(block, ctx, errors) {
  const size = ctx.size;
  const o = block.opts;
  const roots = parseTreeNodes(block, errors);
  const rec = new Rec();
  if (!roots.length) { rec.ext(0, 0, 10, 10); return rec.done(); }
  const all = [];
  const walk = (n, depth) => { n.depth = depth; all.push(n); n.children.forEach((c) => walk(c, depth + 1)); };
  roots.forEach((r) => walk(r, 0));

  // shade: / color: <labels...> [color] — fill nodes by label
  for (const d of block.directives.filter((q) => q.name === 'shade' || q.name === 'color')) {
    const toks = tokenize(d.rest).map((t) => t.text);
    const color = toks.length > 1 && isColor(toks[toks.length - 1]) ? toks.pop() : 'shade';
    for (const t of toks) {
      const hit = all.filter((n) => !n.ghost && (n.label === t || (n.keys && n.keys.includes(t))));
      if (!hit.length) errors.push({ line: d.line, msg: `${d.name}: no node labelled "${t}"`, warn: true });
      hit.forEach((n) => { n.fill = color; });
    }
  }

  // node sizes
  // Circles share one radius. Labels up to CIRCLE_MAX_W wide (n-1, s_{10}, 2^k) still fit
  // in it; only really long labels become ellipses, so one of them doesn't inflate every
  // circle. A node marked `circle` explicitly always stays a circle (with its own radius).
  const fitR = (m) => Math.hypot(m.w / 2, m.h / 2) + size * 0.22;
  const explicitCircle = (n) => n.flags.has('circle');
  for (const n of all) if (!n.ghost && n.shape === 'circle' && !o.r && !explicitCircle(n) && labelSize(n.label, size).w > size * CIRCLE_MAX_W) n.shape = 'ellipse';
  const circleLabels = all.filter((n) => !n.ghost && n.shape === 'circle' && labelSize(n.label, size).w <= size * CIRCLE_MAX_W).map((n) => labelSize(n.label, size));
  const R = num(o.r, 0) || Math.max(size * 0.95, ...circleLabels.map(fitR));
  if (num(o.r, 0) && circleLabels.some((m) => fitR(m) > R * 1.2)) {
    errors.push({ line: block.line, msg: `tree r=${o.r} is too small for the labels (they need about r=${Math.ceil(Math.max(...circleLabels.map(fitR)))})`, warn: true });
  }
  const keyW = Math.max(size * 1.4, ...all.filter((n) => n.shape === 'keys').flatMap((n) => n.keys.map((k) => labelSize(k, size).w + size * 0.5)));
  for (const n of all) {
    const m = labelSize(n.label, size);
    n.m = m;
    if (n.ghost) { n.hw = R; n.top = R; n.bot = R; continue; }
    switch (n.shape) {
      case 'box': n.hw = Math.max(R, m.w / 2 + size * 0.45); n.top = n.bot = Math.max(R * 0.85, m.h / 2 + size * 0.35); break;
      case 'ellipse': n.hw = Math.max(R, m.w / 2 + size * 0.6); n.top = n.bot = Math.max(R * 0.8, m.h / 2 + size * 0.35); break;
      case 'none': n.hw = m.w / 2 + 2; n.top = n.bot = m.h / 2 + 2; break;
      case 'point': n.hw = 3; n.top = n.bot = 3; break;
      case 'nil': n.hw = size * 0.95; n.top = 0; n.bot = size * 0.85; break;
      case 'keys': n.hw = (n.keys.length * keyW) / 2; n.top = 0; n.bot = size * 1.6; break;
      case 'tri': {
        const th = R * 2.6 * num(n.opts.h, 1);
        n.hw = Math.max(R * 0.95 * num(n.opts.w, 1), m.w / 2 + size * 0.5);
        n.top = 0; n.bot = th;
        break;
      }
      default: { const r = explicitCircle(n) && !o.r ? Math.max(R, fitR(m), m.w / 2 + size * 0.45) : R; n.hw = r; n.top = n.bot = r; }
    }
    // annotations widen the footprint
    if (n.opts.right) n.rx = labelSize(n.opts.right, size).w + size * 0.35;
    if (n.opts.left) n.lx = labelSize(n.opts.left, size).w + size * 0.35;
  }
  const sib = num(o.sibgap, 0) || R * 0.9;
  const vgap = num(o.levelgap, 0) || R * 1.5;

  // vertical positions per depth. rowY is the circle-centre line; triangles,
  // B-tree nodes and NIL boxes hang from just above it.
  const maxDepth = Math.max(...all.map((n) => n.depth));
  const hanging = (n) => n.shape === 'tri' || n.shape === 'keys' || n.shape === 'nil';
  const rowTop = [];
  const rowBot = [];
  for (let d = 0; d <= maxDepth; d++) {
    const row = all.filter((n) => n.depth === d);
    rowTop[d] = Math.max(0, ...row.filter((n) => !hanging(n)).map((n) => n.top));
    for (const n of row) n.oy = hanging(n) ? -Math.min(rowTop[d], R * 0.9) : 0;
    rowBot[d] = Math.max(0, ...row.map((n) => n.oy + (n.shape === 'tri' && !n.children.length ? Math.min(n.bot, R) : n.bot)));
  }
  const rowY = [0];
  for (let d = 1; d <= maxDepth; d++) rowY[d] = rowY[d - 1] + rowBot[d - 1] + vgap + rowTop[d];
  for (const n of all) n.y = rowY[n.depth] + n.oy;

  // horizontal: contour-based tidy layout
  const leftExt = (n) => n.hw + (n.lx || 0);
  const rightExt = (n) => n.hw + (n.rx || 0);
  // rows a node's outline reaches into (tall triangles cover rows below)
  const reach = (n) => {
    let k = 0;
    while (n.depth + k + 1 <= maxDepth && rowY[n.depth + k + 1] - rowTop[n.depth + k + 1] - vgap * 0.5 < n.y + n.bot) k++;
    return k;
  };
  function place(n) {
    if (!n.children.length) {
      const k = reach(n);
      n.cl = new Array(k + 1).fill(-leftExt(n));
      n.cr = new Array(k + 1).fill(rightExt(n));
      return;
    }
    n.children.forEach(place);
    let cl = null;
    let cr = null;
    const offsets = [];
    n.children.forEach((c, k) => {
      if (k === 0) { offsets.push(0); cl = c.cl.slice(); cr = c.cr.slice(); return; }
      let shift = -Infinity;
      for (let d = 0; d < Math.min(cr.length, c.cl.length); d++) shift = Math.max(shift, cr[d] - c.cl[d] + (d === 0 ? sib : sib * 1.1));
      offsets.push(shift);
      for (let d = 0; d < c.cl.length; d++) {
        if (d < cl.length) { cl[d] = Math.min(cl[d], c.cl[d] + shift); cr[d] = Math.max(cr[d], c.cr[d] + shift); } else { cl.push(c.cl[d] + shift); cr.push(c.cr[d] + shift); }
      }
    });
    // centre parent over first/last child (B-tree: over the key gaps works the same)
    const mid = (offsets[0] + offsets[offsets.length - 1]) / 2;
    n.children.forEach((c, k) => { c.dx = offsets[k] - mid; });
    n.cl = [-leftExt(n), ...cl.map((v) => v - mid)];
    n.cr = [rightExt(n), ...cr.map((v) => v - mid)];
    // a wide parent (B-tree) may need its children spread — handled by contour at depth 0 only
  }
  roots.forEach(place);
  let cursor = 0;
  roots.forEach((r, k) => {
    if (k > 0) {
      const prev = roots[k - 1];
      let shift = -Infinity;
      for (let d = 0; d < Math.min(prev.cr.length, r.cl.length); d++) shift = Math.max(shift, prev.cr[d] + prev.x - r.cl[d] + sib * 2);
      r.x = shift;
    } else r.x = 0;
    cursor = r.x;
    const assign = (n) => n.children.forEach((c) => { c.x = n.x + c.dx; assign(c); });
    assign(r);
  });
  void cursor;

  const arrows = o.arrows || 'none';
  const lw = ctx.lw;
  // highlight bands under all edges, edges under nodes
  const bandAt = rec.ops.length;
  const bands = new Rec();
  for (const n of all) {
    n.children.forEach((c, k) => {
      if (c.ghost || n.ghost) return;
      if (c.flags.has('noedge') || c.opts.edge === 'none') return;
      const from = edgePoint(n, c, k, keyW, true);
      const to = edgePoint(c, n, 0, keyW, false);
      const thick = c.flags.has('thick') || c.flags.has('bold');
      const opts = {
        width: thick ? lw * 2.6 : lw,
        color: strokeOf(c.opts.ecolor || (c.flags.has('gray-edge') ? 'gray' : null)),
        dash: c.flags.has('dashed') ? '4 3' : null,
        end: arrows === 'down',
        start: arrows === 'up',
      };
      if (c.hl) bands.connector(from[0], from[1], to[0], to[1], { width: size * 0.55, color: bandOf(c.hl) });
      const res = connectorRec(rec, from, to, opts);
      const elabel = c.opts.edge;
      if (elabel && elabel !== 'none') {
        const m = labelSize(elabel, size * 0.9);
        const side = c.x < n.x - 0.5 ? -1 : c.x > n.x + 0.5 ? 1 : 1;
        // outward normal: left children → label on the left, right → right
        let [nx, ny] = res.normal;
        if (nx * side < 0) { nx = -nx; ny = -ny; }
        const off = Math.abs(nx) * (m.w / 2) + Math.abs(ny) * (m.h / 2) + 3;
        rec.label(elabel, res.mid[0] + nx * off, res.mid[1] + ny * off, size * 0.9);
      }
    });
  }
  rec.ops.splice(bandAt, 0, ...bands.ops);
  // nodes
  for (const n of all) {
    if (n.ghost) continue;
    drawTreeNode(rec, n, ctx, keyW, R, o);
    const round = n.shape === 'circle' || n.shape === 'ellipse';
    rec.anchor(n.label, { kind: round ? 'ellipse' : 'rect', cx: n.x, cy: n.y + (n.bot - n.top) / 2, hw: n.hw, hh: (n.top + n.bot) / 2 });
    rec.pick({ type: 'node', line: n.line, tok: 0, name: n.label, round, cx: n.x, cy: n.y + (n.bot - n.top) / 2, hw: Math.max(n.hw, 6), hh: Math.max((n.top + n.bot) / 2, 6) });
    if (n.shape === 'keys') {
      const left = n.x - (n.keys.length * keyW) / 2;
      n.keys.forEach((k, i) => rec.anchor(k, { kind: 'rect', cx: left + (i + 0.5) * keyW, cy: n.y + n.bot / 2, hw: keyW / 2, hh: n.bot / 2 }));
    }
    if (n.flags.has('loop')) {
      const top = n.y - n.top;
      rec.raw((svg, dx, dy) => {
        const x = n.x + dx;
        const y = top + dy;
        const r = R * 0.55;
        svg.push(`<path d="M${n2(x - r * 0.9)} ${n2(y + 2)}C${n2(x - r * 1.6)} ${n2(y - r * 2.4)} ${n2(x + r * 1.6)} ${n2(y - r * 2.4)} ${n2(x + r * 0.9 + 3)} ${n2(y - 4)}" fill="none" stroke="#000" stroke-width="${n2(lw)}"/>`);
        svg.push(arrowHead(x + r * 0.9, y + 1, Math.atan2(r * 2.4, -r * 0.5), 1));
      }, n.x - R, top - R * 1.9, n.x + R, top);
    }
    // annotations
    const ann = n.opts;
    if (ann.right) rec.labelAt(ann.right, n.x + n.hw + size * 0.3, n.y + (n.shape === 'tri' ? n.bot * 0.6 : 0), size, 'l');
    if (ann.left) rec.labelAt(ann.left, n.x - n.hw - size * 0.3, n.y + (n.shape === 'tri' ? n.bot * 0.6 : 0), size, 'r');
    if (ann.above) { const m = labelSize(ann.above, size); rec.label(ann.above, n.x, n.y - n.top - size * 0.25 - m.h / 2, size); }
    if (ann.below) { const m = labelSize(ann.below, size); rec.label(ann.below, n.x, n.y + n.bot + size * 0.25 + m.h / 2, size); }
  }
  // level annotations (recursion trees)
  const levels = block.directives.filter((d) => d.name === 'level');
  if (levels.length) {
    let right = -Infinity;
    for (const n of all) if (!n.ghost) right = Math.max(right, n.x + n.hw + (n.rx || 0));
    const x = right + size * 2;
    for (const d of levels) {
      const m = d.rest.match(/^(\d+)\s+(.*)$/);
      if (!m) { errors.push({ line: d.line, msg: 'level: expected "<depth> <text>"' }); continue; }
      const depth = parseInt(m[1], 10);
      if (depth > maxDepth + 1) { errors.push({ line: d.line, msg: `level: ${depth} is below the deepest level (${maxDepth}); skipped`, warn: true }); continue; }
      const y = depth <= maxDepth ? rowY[depth] : rowY[maxDepth] + (depth - maxDepth) * (vgap + 2 * R);
      rec.labelAt(m[2], x, y, size, 'l');
    }
  }
  return rec.done();
}

/** Point on node n's outline toward node other. For keys nodes the parent end leaves from key gap k. */
function edgePoint(n, other, k, keyW, parentEnd) {
  const dx = other.x - n.x;
  const dy = other.y - n.y;
  switch (n.shape) {
    case 'tri': case 'nil': case 'keys':
      if (!parentEnd) return [n.x, n.y];
      if (n.shape === 'keys') {
        const count = n.keys.length;
        const kids = n.children.length;
        const left = n.x - (count * keyW) / 2;
        const gx = kids === count + 1 ? left + k * keyW : n.x + (k - (kids - 1) / 2) * keyW;
        return [gx, n.y + n.bot];
      }
      return [n.x, n.y + n.bot];
    case 'box': case 'none': case 'ellipse': {
      if (n.shape === 'ellipse') {
        const a = Math.atan2(dy, dx);
        return [n.x + n.hw * Math.cos(a), n.y + n.top * Math.sin(a)];
      }
      const sx = Math.abs(dx) > 1e-6 ? n.hw / Math.abs(dx) : Infinity;
      const sy = Math.abs(dy) > 1e-6 ? n.top / Math.abs(dy) : Infinity;
      const s = Math.min(sx, sy);
      return [n.x + dx * s, n.y + dy * s];
    }
    case 'point': return [n.x, n.y];
    default: {
      const len = Math.hypot(dx, dy) || 1;
      return [n.x + (dx / len) * n.hw, n.y + (dy / len) * n.hw];
    }
  }
}

function connectorRec(rec, from, to, opts) {
  rec.connector(from[0], from[1], to[0], to[1], opts);
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const len = Math.hypot(dx, dy) || 1;
  return { mid: [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2], normal: [-dy / len, dx / len] };
}

function drawTreeNode(rec, n, ctx, keyW, R, o) {
  const size = ctx.size;
  const col = fillFor(n.fill || o.fill, ctx, 'tree');
  const lw = ctx.lw;
  const line = strokeOf(n.opts.stroke);
  const stroke = n.opts.stroke ? lw * 1.6 : lw;
  const x = n.x;
  const y = n.y;
  switch (n.shape) {
    case 'circle':
      rec.raw((svg, dx, dy) => svg.push(`<circle cx="${n2(x + dx)}" cy="${n2(y + dy)}" r="${n2(n.hw)}" fill="${col.fill}" stroke="${line}" stroke-width="${n2(stroke)}"/>`), x - n.hw, y - n.hw, x + n.hw, y + n.hw);
      if (n.flags.has('double')) rec.raw((svg, dx, dy) => svg.push(`<circle cx="${n2(x + dx)}" cy="${n2(y + dy)}" r="${n2(n.hw - 3)}" fill="none" stroke="${line}" stroke-width="${n2(lw)}"/>`), x, y, x, y);
      rec.label(n.label, x, y, size, col.text);
      break;
    case 'ellipse':
      rec.raw((svg, dx, dy) => svg.push(`<ellipse cx="${n2(x + dx)}" cy="${n2(y + dy)}" rx="${n2(n.hw)}" ry="${n2(n.top)}" fill="${col.fill}" stroke="${line}" stroke-width="${n2(stroke)}"/>`), x - n.hw, y - n.top, x + n.hw, y + n.top);
      rec.label(n.label, x, y, size, col.text);
      break;
    case 'box':
      rec.rect(x - n.hw, y - n.top, n.hw * 2, n.top * 2, col.fill, { width: stroke, stroke: line });
      rec.label(n.label, x, y, size, col.text);
      break;
    case 'none':
      rec.label(n.label, x, y, size, n.fill ? col.fill : '#000');
      break;
    case 'point':
      rec.raw((svg, dx, dy) => svg.push(`<circle cx="${n2(x + dx)}" cy="${n2(y + dy)}" r="3" fill="#000"/>`), x - 3, y - 3, x + 3, y + 3);
      if (n.label && !n.opts.right && !n.opts.above) rec.labelAt(n.label, x + 6, y - size * 0.5, size, 'l');
      break;
    case 'nil': {
      const c = fillFor(n.fill || 'black', ctx, 'tree');
      rec.rect(x - n.hw, y, n.hw * 2, n.bot, c.fill, { width: lw });
      rec.label('\\textsc{nil}', x, y + n.bot / 2, size * 0.7, c.text);
      break;
    }
    case 'keys': {
      const left = x - (n.keys.length * keyW) / 2;
      n.keys.forEach((k, i) => {
        rec.rect(left + i * keyW, y, keyW, n.bot, col.fill, { width: lw });
        rec.label(k, left + (i + 0.5) * keyW, y + n.bot / 2, size, col.text);
      });
      if (!n.keys.length) rec.rect(left - keyW / 2, y, keyW, n.bot, col.fill, { width: lw });
      break;
    }
    case 'tri': {
      const h = n.bot;
      const pts = `${n2(x)},${n2(y)} ${n2(x - n.hw)},${n2(y + h)} ${n2(x + n.hw)},${n2(y + h)}`;
      const c = fillFor(n.fill || o.trifill || 'light', ctx, 'tree');
      rec.raw((svg, dx, dy) => {
        const p = pts.split(' ').map((pt) => pt.split(',').map(Number)).map(([px, py]) => `${n2(px + dx)},${n2(py + dy)}`).join(' ');
        svg.push(`<polygon points="${p}" fill="${c.fill}" stroke="#000" stroke-width="${n2(lw)}" stroke-linejoin="round"/>`);
      }, x - n.hw, y, x + n.hw, y + h);
      rec.label(n.label, x, y + h - size * 0.95, size, c.text);
      break;
    }
    default: break;
  }
}

/*
 * Figure Suite — graphs: directed / undirected, weighted, flow networks,
 * automata, bipartite graphs, DAGs, point sets.
 *
 * Coordinates are in units (1 unit = `unit` px, default 4 × font size) with
 * y pointing UP like TikZ. Nodes without coordinates are placed by the
 * selected layout; dragging a node in the preview writes `at=(x,y)` back.
 */

const EDGE_OPS = ['<->', '->', '<-', '--', '<', '>'];
const NODE_SHAPES = ['circle', 'box', 'point', 'none', 'ellipse', 'double'];

/** `label=x->y` is one option, not an edge inside it. */
const GRAPH_OPT = /^(?:bend|label|color|width|loop|hl|highlight|at|left|right|above|below|fill|stroke|r)=/i;

function parseGraph(block, errors) {
  const nodes = new Map();
  const order = [];
  const edges = [];
  const getNode = (raw, line) => {
    // id@color fills the node, as in array cells
    const at = splitColor(raw);
    const id = at.color && at.label ? at.label : raw;
    if (!nodes.has(id)) {
      const autoLabel = id.replace(/^([A-Za-z]+)(\d+)$/, '$1_{$2}');
      nodes.set(id, { id, label: autoLabel, opts: {}, flags: new Set(), line: null, refLine: line, pos: null });
      order.push(id);
    }
    if (at.color && at.label) nodes.get(id).flags.add(at.color);
    return nodes.get(id);
  };
  for (const entry of block.data) {
    const raw = tokenize(entry.text);
    const toks = [];
    for (const t of raw) {
      if (t.quoted || GRAPH_OPT.test(t.text)) { toks.push(t); continue; }
      t.text.split(/(<->|->|<-|--)/).filter((p) => p !== '').forEach((p) => toks.push({ text: p, quoted: false }));
    }
    const isEdge = toks.length >= 3 && !toks[1].quoted && EDGE_OPS.includes(toks[1].text);
    if (isEdge) {
      const chain = [toks[0].text];
      const ops = [];
      let i = 1;
      while (i + 1 < toks.length && !toks[i].quoted && EDGE_OPS.includes(toks[i].text)) {
        ops.push(toks[i].text);
        chain.push(toks[i + 1].text);
        i += 2;
      }
      const args = splitArgs(toks.slice(i));
      const flags = new Set();
      const words = [];
      args.pos.forEach((p, k) => {
        if (args.quoted.has(k)) words.push(p);
        else if (['thick', 'bold', 'dashed', 'dotted', 'swap', 'inline', 'bend', 'straight', 'noarrow', 'arrow', 'above', 'below', 'hl', 'wavy'].includes(p) || isColor(p)) flags.add(p);
        else words.push(p);
      });
      for (const k of Object.keys(args.opts)) {
        if (!['bend', 'label', 'color', 'width', 'loop', 'hl'].includes(k)) errors.push({ line: entry.line, msg: `Unknown edge option "${k}=" (options: bend, label, color, width, loop, hl)`, warn: true });
      }
      if (args.opts.bend != null) checkNumber('bend', args.opts.bend, null, entry.line, errors);
      if (args.opts.width != null) checkNumber('width', args.opts.width, 0.1, entry.line, errors);
      if (args.opts.loop != null && !['above', 'below', 'left', 'right', 'top', 'bottom'].includes(args.opts.loop) && !Number.isFinite(Number(args.opts.loop))) errors.push({ line: entry.line, msg: `loop=${args.opts.loop}: expected above | below | left | right or an angle`, warn: true });
      const hl = highlightOf(args.opts, flags, entry.line, errors);
      const label = args.opts.label ?? words.join(' ');
      for (let k = 0; k < ops.length; k++) {
        let a = getNode(chain[k], entry.line).id;
        let b = getNode(chain[k + 1], entry.line).id;
        const op = ops[k];
        if (op === '<-' || op === '>') [a, b] = [b, a];
        edges.push({ from: a, to: b, op, label: k === ops.length - 1 || ops.length === 1 ? label : '', opts: args.opts, flags, hl, line: entry.line });
      }
      continue;
    }
    const args = splitArgs(toks.slice(1));
    const node = getNode(toks[0].text, entry.line);
    if (node.line) errors.push({ line: entry.line, msg: `Node "${node.id}" declared twice (line ${node.line})` });
    node.line = entry.line;
    for (const k of Object.keys(args.opts)) {
      if (!['at', 'label', 'left', 'right', 'above', 'below', 'fill', 'stroke', 'r', 'hl'].includes(k)) errors.push({ line: entry.line, msg: `Unknown node option "${k}=" (options: at, label, left, right, above, below, fill, stroke, r, hl)`, warn: true });
    }
    Object.assign(node.opts, args.opts);
    if (args.opts.r != null) checkNumber('r', args.opts.r, 1, entry.line, errors);
    args.pos.forEach((p, k) => {
      const pt = parsePoint(p);
      if (pt && !args.quoted.has(k)) node.pos = pt;
      else if (!args.quoted.has(k) && (NODE_SHAPES.includes(p) || isColor(p) || ['start', 'thick', 'hl'].includes(p))) node.flags.add(p);
      else {
        const at = splitColor(p);
        if (at.color && at.label) { node.label = at.label; node.flags.add(at.color); } else node.label = p;
      }
    });
    node.hl = highlightOf(args.opts, node.flags, entry.line, errors);
    if (args.opts.at) {
      const pt = parsePoint(args.opts.at);
      if (pt) node.pos = pt; else errors.push({ line: entry.line, msg: `Bad position "${args.opts.at}" (use at=(x,y))` });
    }
    if (args.opts.label != null) node.label = args.opts.label;
  }
  return { nodes, order, edges };
}

/**
 * `curve: (x,y) (x,y) … [-> | <->] [style] [label]`: a smooth line through
 * points (a cut, a path beside the graph). The ends may be node names.
 */
function parseCurve(d, g, errors) {
  const c = { points: [], flags: new Set(), start: false, end: false, label: '' };
  const toks = tokenize(d.rest);
  const words = [];
  toks.forEach((t) => {
    const note = t.quoted ? null : t.text.match(/^(?:label|above|below|left|right)=(.*)$/);
    const pt = t.quoted ? null : parsePoint(t.text);
    if (pt) c.points.push({ at: pt });
    else if (t.quoted) words.push(t.text);
    else if (note) words.push(note[1]);
    else if (t.text === '->') c.end = true;
    else if (t.text === '<-') c.start = true;
    else if (t.text === '<->') { c.start = true; c.end = true; } else if (t.text === '--') { /* plain line */ } else if (['thick', 'bold', 'dashed', 'dotted'].includes(t.text)) c.flags.add(t.text);
    else if (isColor(t.text)) c.color = t.text;
    else if (g.nodes.has(t.text)) c.points.push({ node: t.text });
    else if (/^\(/.test(t.text)) errors.push({ line: d.line, msg: `curve: bad point "${t.text}"` });
    else words.push(t.text);
  });
  if (toks.some((t) => t.quoted)) words.splice(0, words.length, ...words.filter((w) => w !== 'above' && w !== 'below')); // the side is found by itself
  c.label = words.join(' ');
  if (c.points.length < 2) {
    errors.push({ line: d.line, msg: 'curve: needs at least 2 points like (0,1) (1,2)' });
    return null;
  }
  return c;
}

/** `span: a b c [-> d] [label] [above|below]`: a brace along a row of nodes, with an arrow from its tip to another node. */
function parseSpan(d, g, errors) {
  const s = { ids: [], side: null, square: false, to: null, label: '' };
  const words = [];
  let arrow = false;
  tokenize(d.rest.replace(/->/g, ' -> ')).forEach((t) => {
    if (t.quoted) words.push(t.text);
    else if (t.text === '->') arrow = true;
    else if (t.text === 'above' || t.text === 'below') s.side = t.text;
    else if (t.text === 'square') s.square = true;
    else if (!g.nodes.has(t.text)) words.push(t.text);
    else if (arrow) s.to = t.text;
    else s.ids.push(t.text);
  });
  s.label = words.join(' ');
  if (s.ids.length) return s;
  errors.push({ line: d.line, msg: 'span: expected the names of nodes, like span: a b c -> d' });
  return null;
}

/** Draw a span; `lead` is the arrow to its target. */
function drawSpan(rec, s, N, size, lw) {
  const on = s.ids.map((id) => N.get(id));
  const to = s.to && N.get(s.to);
  const [x1, x2] = [Math.min(...on.map((q) => q.px - q.hw)), Math.max(...on.map((q) => q.px + q.hw))];
  const mid = on.reduce((t, q) => t + q.py, 0) / on.length;
  const dir = s.side ? (s.side === 'above' ? -1 : 1) : to && to.py < mid ? -1 : 1;
  const y = (dir < 0 ? Math.min(...on.map((q) => q.py - q.hh)) : Math.max(...on.map((q) => q.py + q.hh))) + dir * size * 0.3;
  const tip = [(x1 + x2) / 2, y + dir * (s.square ? 6 : 12)];
  rec.raw((svg, dx, dy) => brace(svg, x1 + dx, x2 + dx, y + dy, dir, { square: s.square, width: lw }), x1, y, x2, tip[1]);
  if (to) { const t = boundary(to, tip[0], tip[1]); rec.connector(tip[0], tip[1], t[0], t[1], { end: true, width: lw }); }
  if (s.label) {
    const m = labelSize(s.label, size);
    rec.label(s.label, tip[0] + (to ? m.w / 2 + size * 0.5 : 0), tip[1] + dir * (3 + m.h / 2), size);
  }
}

/** Bézier segments [c1, c2, p] of a Catmull–Rom spline through `pts`. */
function splineThrough(pts) {
  const at = (i) => pts[Math.max(0, Math.min(pts.length - 1, i))];
  return pts.slice(1).map((p2, i) => {
    const [p0, p1, p3] = [at(i - 1), at(i), at(i + 2)];
    return [
      [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6],
      [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6],
      p2,
    ];
  });
}

/** A wavy line (a path of any length) along the edge s–C–t; the ends stay straight for the arrow head. */
function drawWavy(rec, s, C, t, opts, size) {
  const at = (u) => [0, 1].map((i) => (C ? (1 - u) ** 2 * s[i] + 2 * u * (1 - u) * C[i] + u * u * t[i] : s[i] + u * (t[i] - s[i])));
  const n = 120;
  const base = Array.from({ length: n + 1 }, (_, k) => at(k / n));
  let len = 0;
  const run = base.map((p, k) => (k ? (len += Math.hypot(p[0] - base[k - 1][0], p[1] - base[k - 1][1])) : 0));
  const pad = Math.min(len * 0.2, headLen() + 2);
  const waves = Math.max(1, Math.round((len - 2 * pad) / (size * 1.5)));
  const pts = base.map((p, k) => {
    const v = (run[k] - pad) / (len - 2 * pad);
    if (v <= 0 || v >= 1) return p;
    const [a, b] = [base[Math.max(0, k - 1)], base[Math.min(n, k + 1)]];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const h = size * 0.2 * Math.sin(v * waves * 2 * Math.PI);
    return [p[0] - ((b[1] - a[1]) / l) * h, p[1] + ((b[0] - a[0]) / l) * h];
  });
  const cut = headLen();
  const body = pts.filter((_, k) => (!opts.end || run[k] <= len - cut) && (!opts.start || run[k] >= cut));
  const a1 = Math.atan2(base[0][1] - base[6][1], base[0][0] - base[6][0]);
  const a2 = Math.atan2(base[n][1] - base[n - 6][1], base[n][0] - base[n - 6][0]);
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  rec.raw((svg, dx, dy) => {
    svg.push(`<path d="M${body.map((p) => `${n2(p[0] + dx)} ${n2(p[1] + dy)}`).join('L')}" fill="none" stroke="${opts.color}" stroke-width="${n2(opts.width)}"${opts.dash ? ` stroke-dasharray="${opts.dash}"` : ''} stroke-linejoin="round"/>`);
    if (opts.end) svg.push(arrowHead(t[0] + dx, t[1] + dy, a2, 1, opts.color));
    if (opts.start) svg.push(arrowHead(s[0] + dx, s[1] + dy, a1, 1, opts.color));
  }, Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys));
  return { mid: at(0.5) };
}

function drawCurve(rec, c, N, unit, size, lw) {
  const pts = c.points.map((p) => (p.node ? [N.get(p.node).px, N.get(p.node).py] : [p.at[0] * unit, -p.at[1] * unit]));
  // ends at a node stop at its border
  const last = pts.length - 1;
  const edgeOf = (k, towards) => (c.points[k].node ? boundary(N.get(c.points[k].node), towards[0], towards[1]) : pts[k]);
  [pts[0], pts[last]] = [edgeOf(0, pts[1]), edgeOf(last, pts[last - 1])];
  const segs = splineThrough(pts);
  const cut = headLen();
  const aim = (from, to) => Math.atan2(to[1] - from[1], to[0] - from[0]);
  const a1 = aim(segs[0][0], pts[0]);
  const a2 = aim(segs[last - 1][1], pts[last]);
  const back = (p, a) => [p[0] - Math.cos(a) * cut, p[1] - Math.sin(a) * cut];
  const from = c.start ? back(pts[0], a1) : pts[0];
  const to = c.end ? back(pts[last], a2) : pts[last];
  const color = strokeOf(c.color);
  const width = c.flags.has('thick') || c.flags.has('bold') ? lw * 2.6 : lw;
  const dash = c.flags.has('dashed') ? ' stroke-dasharray="5 3"' : c.flags.has('dotted') ? ' stroke-dasharray="1.5 2.5"' : '';
  const all = [...pts, ...segs.flat()];
  const xs = all.map((p) => p[0]);
  const ys = all.map((p) => p[1]);
  rec.raw((svg, dx, dy) => {
    const P = (p) => `${n2(p[0] + dx)} ${n2(p[1] + dy)}`;
    svg.push(`<path d="M${P(from)}${segs.map((s, k) => `C${P(s[0])} ${P(s[1])} ${P(k === last - 1 ? to : s[2])}`).join('')}" fill="none" stroke="${color}" stroke-width="${n2(width)}"${dash}/>`);
    if (c.end) svg.push(arrowHead(pts[last][0] + dx, pts[last][1] + dy, a2, 1, color));
    if (c.start) svg.push(arrowHead(pts[0][0] + dx, pts[0][1] + dy, a1, 1, color));
  }, Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys));
  if (!c.label) return;
  // beside the middle of the curve, on its outer side
  const m = labelSize(c.label, size * 0.9);
  const k = Math.floor((last - 1) / 2);
  const even = last % 2 === 0;
  const p = pts[k];
  const [q1, q2] = segs[k];
  const q = pts[even ? k + 2 : k + 1];
  const mid = even ? pts[k + 1] : [0, 1].map((i) => (p[i] + 3 * q1[i] + 3 * q2[i] + q[i]) / 8);
  const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
  let nx = (q[1] - p[1]) / l;
  let ny = (p[0] - q[0]) / l;
  if (nx * (mid[0] - (pts[0][0] + pts[last][0]) / 2) + ny * (mid[1] - (pts[0][1] + pts[last][1]) / 2) < 0) { nx = -nx; ny = -ny; }
  rec.label(c.label, mid[0] + nx * (Math.abs(nx) * m.w / 2 + 4), mid[1] + ny * (Math.abs(ny) * m.h / 2 + 4), size * 0.9);
}

/* ---------------- automatic layouts (unit coords, y up) ---------------- */

function circleLayout(ids) {
  const n = ids.length;
  const r = n <= 1 ? 0 : Math.max(1.1, 1.3 / (2 * Math.sin(Math.PI / n)));
  const out = new Map();
  ids.forEach((id, k) => {
    const a = Math.PI / 2 - (2 * Math.PI * k) / n;
    out.set(id, [r * Math.cos(a), r * Math.sin(a)]);
  });
  return out;
}

function gridLayout(ids, cols) {
  const c = cols || Math.ceil(Math.sqrt(ids.length));
  const out = new Map();
  ids.forEach((id, k) => out.set(id, [(k % c) * 1.3, -Math.floor(k / c) * 1.3]));
  return out;
}

function lineLayout(ids) {
  const out = new Map();
  ids.forEach((id, k) => out.set(id, [k * 1.2, 0]));
  return out;
}

/**
 * Stress majorization (SMACOF) on graph-theoretic distances: deterministic
 * and much tidier than spring embedders for the small graphs in textbooks.
 */
function forceLayout(ids, edges) {
  const n = ids.length;
  if (n <= 1) return new Map(ids.map((id) => [id, [0, 0]]));
  const index = new Map(ids.map((id, k) => [id, k]));
  const adj = ids.map(() => []);
  for (const e of edges) {
    if (e.from === e.to) continue;
    const a = index.get(e.from);
    const b = index.get(e.to);
    adj[a].push(b); adj[b].push(a);
  }
  // all-pairs BFS distances
  const D = ids.map((_, s) => {
    const d = new Array(n).fill(Infinity);
    d[s] = 0;
    const q = [s];
    while (q.length) { const u = q.shift(); for (const v of adj[u]) if (d[v] === Infinity) { d[v] = d[u] + 1; q.push(v); } }
    return d;
  });
  let maxD = 1;
  D.forEach((row) => row.forEach((v) => { if (v !== Infinity) maxD = Math.max(maxD, v); }));
  D.forEach((row) => row.forEach((v, j) => { if (v === Infinity) row[j] = maxD + 1; }));
  // initial positions: circle in declaration order (stable, readable)
  const init = circleLayout(ids);
  let X = ids.map((id) => init.get(id).slice());
  for (let it = 0; it < 300; it++) {
    const next = X.map(() => [0, 0]);
    for (let i = 0; i < n; i++) {
      let wsum = 0;
      for (let j = 0; j < n; j++) {
        if (i === j) continue;
        const dij = D[i][j];
        const w = 1 / (dij * dij);
        const dx = X[i][0] - X[j][0];
        const dy = X[i][1] - X[j][1];
        const dist = Math.hypot(dx, dy) || 1e-6;
        next[i][0] += w * (X[j][0] + (dij * dx) / dist);
        next[i][1] += w * (X[j][1] + (dij * dy) / dist);
        wsum += w;
      }
      next[i][0] /= wsum; next[i][1] /= wsum;
    }
    X = next;
  }
  // orient: principal axis horizontal (textbook graphs are wider than tall)
  let cx = 0; let cy = 0;
  X.forEach(([x, y]) => { cx += x; cy += y; });
  cx /= n; cy /= n;
  let sxx = 0; let sxy = 0; let syy = 0;
  X.forEach(([x, y]) => { sxx += (x - cx) ** 2; sxy += (x - cx) * (y - cy); syy += (y - cy) ** 2; });
  const theta = 0.5 * Math.atan2(2 * sxy, sxx - syy);
  const c = Math.cos(-theta); const s = Math.sin(-theta);
  const out = new Map();
  const unitLen = 1.35;
  ids.forEach((id, i) => {
    const x = X[i][0] - cx; const y = X[i][1] - cy;
    out.set(id, [(x * c - y * s) * unitLen, (x * s + y * c) * unitLen]);
  });
  return out;
}

function layeredLayout(ids, edges, rankGroups, dir, hasse = false) {
  const index = new Map(ids.map((id, k) => [id, k]));
  const n = ids.length;
  const succ = ids.map(() => []);
  const E = [];
  for (const e of edges) {
    if (e.from === e.to) continue;
    const a = index.get(e.from);
    const b = index.get(e.to);
    E.push([a, b]);
  }
  // break cycles: DFS in declaration order, reverse back edges
  const state = new Array(n).fill(0);
  const dag = [];
  const adj = ids.map(() => []);
  E.forEach(([a, b], k) => adj[a].push([b, k]));
  const reversed = new Set();
  const dfs = (u) => {
    state[u] = 1;
    for (const [v, k] of adj[u]) {
      if (state[v] === 1) reversed.add(k);
      else if (state[v] === 0) dfs(v);
    }
    state[u] = 2;
  };
  for (let u = 0; u < n; u++) if (!state[u]) dfs(u);
  E.forEach(([a, b], k) => dag.push(reversed.has(k) ? [b, a] : [a, b]));
  dag.forEach(([a, b]) => succ[a].push(b));
  // longest-path ranks
  const rank = new Array(n).fill(0);
  const indeg = new Array(n).fill(0);
  dag.forEach(([, b]) => indeg[b]++);
  const queue = [];
  for (let u = 0; u < n; u++) if (!indeg[u]) queue.push(u);
  while (queue.length) {
    const u = queue.shift();
    for (const v of succ[u]) {
      rank[v] = Math.max(rank[v], rank[u] + 1);
      if (--indeg[v] === 0) queue.push(v);
    }
  }
  if (hasse) {
    // minimal elements sit just below their lowest cover instead of all on the
    // bottom row, so long cover edges stay short
    const indeg2 = new Array(n).fill(0);
    dag.forEach(([, b]) => indeg2[b]++);
    for (let u = 0; u < n; u++) if (!indeg2[u] && succ[u].length) rank[u] = Math.min(...succ[u].map((v) => rank[v])) - 1;
  }
  for (const group of rankGroups) {
    const ks = group.map((id) => index.get(id)).filter((k) => k !== undefined);
    const r = Math.max(...ks.map((k) => rank[k]));
    ks.forEach((k) => { rank[k] = r; });
  }
  // long edges get a placeholder on every layer they cross, so they take part in
  // ordering and keep a lane free (nodes n.. are placeholders)
  const segs = [];
  let total = n;
  for (const [a0, b0] of dag) {
    const [a, b] = rank[a0] <= rank[b0] ? [a0, b0] : [b0, a0];
    let prev = a;
    for (let r = rank[a] + 1; r < rank[b]; r++) { const d = total++; rank[d] = r; segs.push([prev, d]); prev = d; }
    segs.push([prev, b]);
  }
  const dummy = (u) => u >= n;
  const layers = [];
  for (let u = 0; u < total; u++) (layers[rank[u]] = layers[rank[u]] || []).push(u);
  for (let r = 0; r < layers.length; r++) if (!layers[r]) layers[r] = [];
  const nb = Array.from({ length: total }, () => []);
  segs.forEach(([a, b]) => { nb[a].push(b); nb[b].push(a); });
  const posIn = new Array(total).fill(0);
  const refresh = () => layers.forEach((L) => L.forEach((u, k) => { posIn[u] = k; }));
  refresh();
  const crossings = () => {
    let c = 0;
    const span = segs.filter(([a, b]) => rank[b] === rank[a] + 1);
    for (let i = 0; i < span.length; i++) for (let j = i + 1; j < span.length; j++) {
      const [a, b] = span[i];
      const [c2, d] = span[j];
      if (rank[a] !== rank[c2]) continue;
      if ((posIn[a] - posIn[c2]) * (posIn[b] - posIn[d]) < 0) c++;
    }
    return c;
  };
  let best = layers.map((L) => L.slice());
  let bestC = crossings();
  for (let sweep = 0; sweep < 12 && bestC > 0; sweep++) {
    const down = sweep % 2 === 0;
    const seq = down ? layers.map((_, r) => r) : layers.map((_, r) => layers.length - 1 - r);
    for (const r of seq) {
      const ref = down ? r - 1 : r + 1;
      if (ref < 0 || ref >= layers.length) continue;
      const bc = new Map();
      layers[r].forEach((u) => {
        const ns = nb[u].filter((v) => rank[v] === ref);
        bc.set(u, ns.length ? ns.reduce((s, v) => s + posIn[v], 0) / ns.length : posIn[u]);
      });
      layers[r].sort((a, b) => bc.get(a) - bc.get(b) || posIn[a] - posIn[b]);
      refresh();
    }
    const c = crossings();
    if (c < bestC) { bestC = c; best = layers.map((L) => L.slice()); }
  }
  best.forEach((L, r) => { layers[r] = L; });
  refresh();
  // x coordinates: every node pulled to the mean of its neighbours, each layer kept
  // in order at least 1 apart. The per-layer step is an exact least-squares fit
  // (pool adjacent violators), so nothing drifts to one side: symmetric orders
  // come out symmetric.
  const fitLayer = (want, offs) => {
    const blocks = [];
    want.forEach((w, k) => {
      blocks.push({ sum: w - offs[k], cnt: 1 });
      while (blocks.length > 1 && blocks[blocks.length - 2].sum / blocks[blocks.length - 2].cnt > blocks[blocks.length - 1].sum / blocks[blocks.length - 1].cnt) {
        const b = blocks.pop();
        blocks[blocks.length - 1].sum += b.sum;
        blocks[blocks.length - 1].cnt += b.cnt;
      }
    });
    const out = [];
    for (const b of blocks) for (let j = 0; j < b.cnt; j++) out.push(b.sum / b.cnt + offs[out.length]);
    return out;
  };
  // placeholders need only half the room of a node
  const offsOf = (L) => { const o = [0]; for (let k = 1; k < L.length; k++) o.push(o[k - 1] + (dummy(L[k]) || dummy(L[k - 1]) ? (hasse ? 1 : 0.5) : 1)); return o; };
  let X = new Array(total).fill(0);
  layers.forEach((L) => { const o = offsOf(L); L.forEach((u, k) => { X[u] = o[k] - o[o.length - 1] / 2; }); });
  for (let it = 0; it < 80; it++) {
    // segments of long edges weigh more, so long edges come out straight
    const wt = (u, v) => (dummy(u) || dummy(v) ? 1.5 : 1);
    const want = X.map((x, u) => {
      if (!nb[u].length) return x;
      let sw = 0;
      let sx = 0;
      for (const v of nb[u]) { const w = wt(u, v); sw += w; sx += w * X[v]; }
      return sx / sw;
    });
    const next = X.slice();
    for (const L of layers) {
      if (!L.length) continue;
      const fit = fitLayer(L.map((u) => want[u]), offsOf(L));
      L.forEach((u, k) => { next[u] = 0.5 * X[u] + 0.5 * fit[k]; });
    }
    X = next;
  }
  const lo = Math.min(...X.slice(0, n));
  const hi = Math.max(...X.slice(0, n));
  X = X.map((x) => x - (lo + hi) / 2);
  const out = new Map();
  const gapX = 1.25;
  const gapY = 1.3;
  ids.forEach((id, u) => {
    const r = rank[u] * gapY;
    out.set(id, dir === 'right' ? [r * 1.15, -X[u] * gapX] : dir === 'left' ? [-r * 1.15, -X[u] * gapX] : dir === 'up' ? [X[u] * gapX, r] : [X[u] * gapX, -r]);
  });
  return out;
}

/**
 * `graph hasse`: the edges are an order relation (a -- b, a < b or a -> b: a is
 * below b). Keep only the covering pairs; warn about cycles, which no partial
 * order has.
 */
function hasseReduce(g, block, errors) {
  const ids = g.order;
  const index = new Map(ids.map((id, k) => [id, k]));
  const n = ids.length;
  const up = ids.map(() => new Set());
  for (const e of g.edges) if (e.from !== e.to) up[index.get(e.from)].add(index.get(e.to));
  // reachability by DFS from every node (posets in figures are small)
  const reach = ids.map(() => new Set());
  for (let s = 0; s < n; s++) {
    const stack = [...up[s]];
    while (stack.length) {
      const v = stack.pop();
      if (reach[s].has(v)) continue;
      reach[s].add(v);
      stack.push(...up[v]);
    }
  }
  const cyc = ids.filter((id, k) => reach[k].has(k));
  if (cyc.length) errors.push({ line: block.line, msg: `hasse: ${cyc.join(', ')} lie on a cycle, so this is not a partial order`, warn: true });
  const seen = new Set();
  g.edges = g.edges.filter((e) => {
    if (e.from === e.to) {
      errors.push({ line: e.line, msg: `hasse: ${e.from} ≤ ${e.from} is always true and is not drawn`, warn: true });
      return false;
    }
    const a = index.get(e.from);
    const b = index.get(e.to);
    const key = `${a},${b}`;
    if (seen.has(key)) return false;
    seen.add(key);
    if (cyc.length && reach[b].has(a)) return true; // inside a cycle: keep what was written
    // implied when some other element lies strictly between a and b
    for (const c of up[a]) if (c !== b && (reach[c].has(b))) return false;
    return true;
  });
}

/* ---------------- geometry helpers ---------------- */

function boundary(node, tx, ty) {
  const dx = tx - node.px;
  const dy = ty - node.py;
  const len = Math.hypot(dx, dy) || 1;
  switch (node.shape) {
    case 'point': return [node.px + (dx / len) * 3, node.py + (dy / len) * 3];
    case 'box': case 'none': {
      const sx = Math.abs(dx) > 1e-6 ? node.hw / Math.abs(dx) : Infinity;
      const sy = Math.abs(dy) > 1e-6 ? node.hh / Math.abs(dy) : Infinity;
      const s = Math.min(sx, sy);
      return [node.px + dx * s, node.py + dy * s];
    }
    case 'ellipse': {
      const a = Math.atan2(dy, dx);
      return [node.px + node.hw * Math.cos(a), node.py + node.hh * Math.sin(a)];
    }
    default: return [node.px + (dx / len) * node.hw, node.py + (dy / len) * node.hw];
  }
}

function convexHull(points) {
  const p = points.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  if (p.length < 3) return p;
  const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower = [];
  for (const q of p) { while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], q) <= 0) lower.pop(); lower.push(q); }
  const upper = [];
  for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], q) <= 0) upper.pop(); upper.push(q); }
  return lower.slice(0, -1).concat(upper.slice(0, -1));
}

/** Does the segment p–q pass through the box around (cx, cy)? */
function crossesBox(p, q, cx, cy, hw, hh) {
  let [lo, hi] = [0, 1];
  for (const [from, d, c, h] of [[p[0], q[0] - p[0], cx, hw], [p[1], q[1] - p[1], cy, hh]]) {
    if (Math.abs(d) < 1e-9) { if (Math.abs(from - c) > h) return false; continue; }
    const [u, v] = [(c - h - from) / d, (c + h - from) / d];
    lo = Math.max(lo, Math.min(u, v));
    hi = Math.min(hi, Math.max(u, v));
  }
  return lo < hi;
}

/**
 * Give every edge label the first of its spots that is clear of the other labels, the edges and
 * the nodes; without one, the spot with the least on it. Labels that lie on each other cannot
 * be read at all, so that counts most. Notes beside nodes choose first, then labels of loops.
 */
function placeTags(tags, tracks, nodes, size) {
  const placed = [];
  const cost = ({ e, m }, [x, y]) => {
    let sum = 0;
    for (const b of placed) if (Math.abs(b.x - x) < (b.w + m.w) / 2 + size * 0.45 && Math.abs(b.y - y) < (b.h + m.h) / 2 - 1) sum += 10;
    for (const { e: f, pts } of tracks) if (f !== e && pts.some((p, k) => k && crossesBox(pts[k - 1], p, x, y, m.w / 2, m.h / 2 - 1))) sum += 2;
    // how much of the label lies on a node
    nodes.forEach((nd) => {
      const [w, h] = [nd.hw + m.w / 2 - Math.abs(nd.px - x), nd.hh + m.h / 2 - Math.abs(nd.py - y)];
      if (nd.shape !== 'none' && w > 2 && h > 2) sum += 8 * Math.min(w / m.w, 1) * Math.min(h / m.h, 1);
    });
    return sum;
  };
  for (const tag of [...tags].sort((a, b) => !!b.note - !!a.note || a.spots.length - b.spots.length)) {
    let least = Infinity;
    for (const at of tag.spots) {
      const c = cost(tag, at);
      if (c < least) { least = c; tag.at = at; }
      if (!c) break;
    }
    placed.push({ x: tag.at[0], y: tag.at[1], w: tag.m.w, h: tag.m.h });
  }
  return tags;
}

/* ---------------- layout + draw ---------------- */

function layoutGraph(block, ctx, errors) {
  const size = ctx.size;
  const o = block.opts;
  const g = parseGraph(block, errors);
  const hasse = truthy(o.hasse);
  if (hasse) hasseReduce(g, block, errors);
  const directed = !hasse && (truthy(o.directed) || (!truthy(o.undirected) && g.edges.some((e) => !['--', '<', '>'].includes(e.op))));
  const unit = num(o.unit, 0) || size * 4;
  const rec = new Rec();
  const ids = g.order;
  if (!ids.length) { rec.ext(0, 0, 10, 10); return rec.done(); }
  const rankGroups = block.directives.filter((d) => d.name === 'rank').map((d) => {
    const toks = tokenize(d.rest).map((t) => t.text);
    const unknown = toks.filter((id) => !g.nodes.has(id));
    if (unknown.length) errors.push({ line: d.line, msg: `rank: unknown node ${unknown.map((u) => `"${u}"`).join(', ')}`, warn: true });
    return toks.filter((id) => g.nodes.has(id));
  });
  // shade: / color: <ids...> [color] — fill nodes, like shading cells in an array
  for (const d of block.directives.filter((q) => q.name === 'shade' || q.name === 'color')) {
    const toks = tokenize(d.rest).map((t) => t.text);
    const color = toks.length > 1 && isColor(toks[toks.length - 1]) ? toks.pop() : 'shade';
    for (const id of toks) {
      const nd = g.nodes.get(id);
      if (!nd) errors.push({ line: d.line, msg: `${d.name}: unknown node "${id}"`, warn: true });
      else nd.opts.fill = color;
    }
  }
  let layout = (o.layout || (hasse ? 'layered' : 'auto')).toLowerCase();
  const allPlaced = ids.every((id) => g.nodes.get(id).pos);
  if (layout === 'auto') layout = allPlaced ? 'manual' : directed ? 'layered' : 'force';
  let auto;
  if (layout === 'manual' && !allPlaced) auto = forceLayout(ids, g.edges);
  else if (layout === 'circle') auto = circleLayout(ids);
  else if (layout === 'grid') auto = gridLayout(ids, num(o.cols, 0));
  else if (layout === 'line' || layout === 'row') auto = lineLayout(ids);
  else if (layout === 'layered' || layout === 'tree' || layout === 'dag') auto = layeredLayout(ids, g.edges, rankGroups, ['right', 'left', 'up', 'down'].includes(o.dir) ? o.dir : hasse ? 'up' : 'down', hasse);
  else if (layout === 'force' || layout === 'spring') auto = forceLayout(ids, g.edges);
  else if (layout !== 'manual') auto = forceLayout(ids, g.edges); // unknown name: already warned by the header check
  const scale = num(o.spread, 1);
  // some nodes placed by hand, the rest automatically: move the automatic layout so
  // it lines up with the fixed nodes instead of piling onto them
  let shift = [0, 0];
  if (auto) {
    const fixed = ids.filter((id) => g.nodes.get(id).pos);
    if (fixed.length && fixed.length < ids.length) {
      fixed.forEach((id) => {
        const p = g.nodes.get(id).pos;
        const a = auto.get(id);
        shift[0] += (p[0] - a[0] * scale) / fixed.length;
        shift[1] += (p[1] - a[1] * scale) / fixed.length;
      });
    }
  }

  // node geometry
  const labels = ids.map((id) => labelSize(g.nodes.get(id).label, size));
  // one radius for all circles, sized by the short labels; long labels get ellipses
  const fitR = (k, dbl) => Math.hypot(labels[k].w / 2, labels[k].h / 2) + size * 0.22 + (dbl ? 3 : 0);
  const R = num(o.r, 0) || Math.max(size * 0.95, ...ids.map((id, k) => {
    const nd = g.nodes.get(id);
    const shape = NODE_SHAPES.find((s) => nd.flags.has(s)) || o.shape || (hasse ? 'none' : 'circle');
    if (labels[k].w > size * CIRCLE_MAX_W) return 0;
    return shape === 'circle' || shape === 'double' ? fitR(k, shape === 'double' || nd.flags.has('double')) : 0;
  }));
  if (num(o.r, 0)) {
    const need = Math.max(0, ...ids.map((id, k) => (labels[k].w <= size * CIRCLE_MAX_W ? fitR(k, false) : 0)));
    if (need > R * 1.2) errors.push({ line: block.line, msg: `graph r=${o.r} is too small for the labels (they need about r=${Math.ceil(need)})`, warn: true });
  }
  const N = new Map();
  ids.forEach((id, k) => {
    const nd = g.nodes.get(id);
    let shape = NODE_SHAPES.find((s) => nd.flags.has(s)) || o.shape || (hasse ? 'none' : 'circle');
    const double = shape === 'double' || nd.flags.has('double');
    if (shape === 'double') shape = 'circle';
    // a node marked `circle` explicitly stays a circle (own radius) however long its label
    const explicitCircle = nd.flags.has('circle') || nd.flags.has('double');
    if (shape === 'circle' && !num(o.r, 0) && !nd.opts.r && !explicitCircle && fitR(k, double) > R * 1.12) shape = 'ellipse';
    const u = nd.pos || (auto ? auto.get(id).map((v, i) => v * scale + shift[i]) : [0, 0]);
    const m = labels[k];
    let hw = R;
    let hh = R;
    if (shape === 'box') { hw = Math.max(R, m.w / 2 + size * 0.45); hh = Math.max(R * 0.85, m.h / 2 + size * 0.35); }
    if (shape === 'ellipse') { hw = Math.max(R, m.w / 2 + size * 0.6); hh = Math.max(R * 0.8, m.h / 2 + size * 0.35); }
    if (shape === 'none') { hw = m.w / 2 + 3; hh = m.h / 2 + 3; }
    if (shape === 'point') { hw = 3; hh = 3; }
    if (shape === 'circle' && explicitCircle && !num(o.r, 0)) hw = hh = Math.max(R, fitR(k, double), labels[k].w / 2 + size * 0.45 + (double ? 3 : 0));
    if (nd.opts.r) { hw = hh = num(nd.opts.r, R); }
    N.set(id, { ...nd, shape, double, ux: u[0], uy: u[1], px: u[0] * unit, py: -u[1] * unit, hw, hh, m });
  });

  // auto-placed nodes: make room for wide nodes
  const free = ids.filter((id) => !g.nodes.get(id).pos);
  if (free.length && (layout === 'line' || layout === 'row')) {
    let x = 0;
    free.forEach((id, k) => {
      const nd = N.get(id);
      if (k) x += N.get(free[k - 1]).hw + Math.max(size * 1.6, unit * 0.45) + nd.hw;
      nd.px = x; nd.py = 0; nd.ux = x / unit; nd.uy = 0;
    });
  } else if (free.length > 1) {
    let need = 1;
    for (let i = 0; i < free.length; i++) {
      for (let j = i + 1; j < free.length; j++) {
        const a = N.get(free[i]);
        const b = N.get(free[j]);
        const dx = Math.abs(a.px - b.px);
        const dy = Math.abs(a.py - b.py);
        // required gap along the dominant axis
        const reqX = a.hw + b.hw + size * 1.2;
        const reqY = a.hh + b.hh + size * 1.2;
        const fx = dx > 1e-6 ? reqX / dx : Infinity;
        const fy = dy > 1e-6 ? reqY / dy : Infinity;
        need = Math.max(need, Math.min(fx, fy));
      }
    }
    need = Math.min(need, 4);
    if (need > 1.001) for (const id of free) {
      const nd = N.get(id);
      nd.px *= need; nd.py *= need; nd.ux = nd.px / unit; nd.uy = -nd.py / unit;
    }
  }

  const lw = ctx.lw;
  const curves = block.directives.filter((q) => q.name === 'curve').map((d) => parseCurve(d, g, errors)).filter(Boolean);
  // groups (drawn first)
  for (const d of block.directives.filter((q) => q.name === 'group')) {
    const toks = tokenize(d.rest).map((t) => t.text);
    const color = isColor(toks[toks.length - 1]) ? toks.pop() : 'light';
    const members = toks.map((id) => N.get(id)).filter(Boolean);
    if (members.length !== toks.length) errors.push({ line: d.line, msg: `group: unknown node in "${d.rest}"` });
    if (!members.length) continue;
    const pad = size * 0.55;
    const pts = [];
    for (const nd of members) for (let k = 0; k < 16; k++) {
      const a = (k / 16) * 2 * Math.PI;
      pts.push([nd.px + Math.cos(a) * (nd.hw + pad), nd.py + Math.sin(a) * (nd.hh + pad)]);
    }
    const hull = convexHull(pts);
    const fill = colorOf(color).fill;
    let x1 = Infinity; let y1 = Infinity; let x2 = -Infinity; let y2 = -Infinity;
    hull.forEach(([x, y]) => { x1 = Math.min(x1, x); y1 = Math.min(y1, y); x2 = Math.max(x2, x); y2 = Math.max(y2, y); });
    rec.raw((svg, dx, dy) => svg.push(`<polygon points="${hull.map(([x, y]) => `${n2(x + dx)},${n2(y + dy)}`).join(' ')}" fill="${fill}" stroke="${fill}" stroke-width="6" stroke-linejoin="round"/>`), x1 - 3, y1 - 3, x2 + 3, y2 + 3);
  }

  // parallel edge bookkeeping
  const pairKey = (a, b) => (a < b ? `${a}\u0000${b}` : `${b}\u0000${a}`);
  const pairs = new Map();
  g.edges.forEach((e) => { if (e.from !== e.to) { const k = pairKey(e.from, e.to); pairs.set(k, (pairs.get(k) || 0) + 1); } });
  const seen = new Map();
  const isLine = layout === 'line' || layout === 'row';
  const index = new Map(ids.map((id, k) => [id, k]));
  let cx = 0; let cy = 0;
  N.forEach((nd) => { cx += nd.px; cy += nd.py; });
  cx /= N.size; cy /= N.size;

  // highlight bands go under all edges
  const bandAt = rec.ops.length;
  const bands = new Rec();
  const bandW = size * 0.55;
  const tracks = []; // where the edges run, as points: { e, pts }
  const tags = []; // labels to place once all edges are known: { e, m, size, spots } with the usual place first
  // the other edge of a pair has a bend of its own towards the side this one would take: this one stays straight
  const bendsOurWay = (e) => g.edges.some((f) => {
    const bend = num(f.opts.bend, f.flags.has('bend') ? 25 : 0);
    return f !== e && pairKey(f.from, f.to) === pairKey(e.from, e.to) && (f.from === e.from ? bend > 0 : bend < 0);
  });
  for (const e of g.edges) {
    const a = N.get(e.from);
    const b = N.get(e.to);
    const thick = e.flags.has('thick') || e.flags.has('bold');
    const colorWord = [...e.flags].find((f) => isColor(f));
    const opts = {
      width: num(e.opts.width, 0) * lw || (thick ? lw * 2.6 : lw),
      color: strokeOf(e.opts.color || colorWord),
      dash: e.flags.has('dashed') ? '5 3' : e.flags.has('dotted') ? '1.5 2.5' : null,
      end: e.flags.has('noarrow') ? false : (!hasse && (e.op === '->' || e.op === '<-' || e.op === '<->')) || e.flags.has('arrow'),
      start: !hasse && e.op === '<->',
    };
    const lsize = size * 0.9;
    if (e.from === e.to) {
      // self loop
      let base;
      if (e.opts.loop != null) {
        base = { above: -90, top: -90, below: 90, bottom: 90, left: 180, right: 0 }[e.opts.loop] ?? -num(e.opts.loop, 90);
      } else {
        // no side given: the side with the most room between this node's edges,
        // leaning away from the middle of the graph (above when there is no preference)
        const angs = [];
        for (const f of g.edges) {
          if (f === e || f.from === f.to || (f.from !== e.from && f.to !== e.from)) continue;
          const other = N.get(f.from === e.from ? f.to : f.from);
          angs.push(Math.atan2(other.py - a.py, other.px - a.px));
        }
        const away = Math.hypot(a.px - cx, a.py - cy) > 1 ? Math.atan2(a.py - cy, a.px - cx) : null;
        const gapTo = (c) => Math.min(Math.PI, ...angs.map((t) => Math.abs(Math.atan2(Math.sin(c - t), Math.cos(c - t)))));
        let best = -90; let bestScore = -Infinity;
        for (const deg of [-90, 0, 90, 180]) {
          const c = (deg * Math.PI) / 180;
          const score = gapTo(c) + (away == null ? 0 : 0.35 * Math.cos(c - away)) + (deg === -90 ? 0.01 : 0);
          if (score > bestScore + 1e-9) { bestScore = score; best = deg; }
        }
        base = best;
      }
      const ang = (base * Math.PI) / 180;
      const spread = 0.45;
      const p1 = boundary(a, a.px + Math.cos(ang - spread) * 100, a.py + Math.sin(ang - spread) * 100);
      const p2 = boundary(a, a.px + Math.cos(ang + spread) * 100, a.py + Math.sin(ang + spread) * 100);
      const far = a.hw + R * 1.8;
      const c1 = [a.px + Math.cos(ang - 0.7) * far, a.py + Math.sin(ang - 0.7) * far];
      const c2 = [a.px + Math.cos(ang + 0.7) * far, a.py + Math.sin(ang + 0.7) * far];
      const headA = Math.atan2(p2[1] - c2[1], p2[0] - c2[0]);
      const cut = headLen();
      const end = opts.end ? [p2[0] - Math.cos(headA) * cut, p2[1] - Math.sin(headA) * cut] : p2;
      if (e.hl) bands.op((svg, dx, dy) => svg.push(`<path d="M${n2(p1[0] + dx)} ${n2(p1[1] + dy)}C${n2(c1[0] + dx)} ${n2(c1[1] + dy)} ${n2(c2[0] + dx)} ${n2(c2[1] + dy)} ${n2(p2[0] + dx)} ${n2(p2[1] + dy)}" fill="none" stroke="${bandOf(e.hl)}" stroke-width="${n2(bandW)}"/>`));
      rec.raw((svg, dx, dy) => {
        svg.push(`<path d="M${n2(p1[0] + dx)} ${n2(p1[1] + dy)}C${n2(c1[0] + dx)} ${n2(c1[1] + dy)} ${n2(c2[0] + dx)} ${n2(c2[1] + dy)} ${n2(end[0] + dx)} ${n2(end[1] + dy)}" fill="none" stroke="${opts.color}" stroke-width="${n2(opts.width)}"${opts.dash ? ` stroke-dasharray="${opts.dash}"` : ''}/>`);
        if (opts.end) svg.push(arrowHead(p2[0] + dx, p2[1] + dy, headA, 1, opts.color));
      }, Math.min(c1[0], c2[0], p1[0]), Math.min(c1[1], c2[1], p1[1]), Math.max(c1[0], c2[0], p2[0]), Math.max(c1[1], c2[1], p2[1]));
      if (e.label) {
        const m = labelSize(e.label, lsize);
        const reach = (c, r) => r + Math.abs(Math.cos(c)) * (m.w / 2) + Math.abs(Math.sin(c)) * (m.h / 2) + 3;
        const spot = (c, r) => [a.px + Math.cos(c) * reach(c, r), a.py + Math.sin(c) * reach(c, r)];
        // at the tip of the loop, else beside it
        const beside = [0.75, -0.75].map((d) => spot(ang + d, a.hw + R * 0.95));
        tags.push({ e, m, size: lsize, spots: [spot(ang, a.hw + R * 1.35), ...beside] });
      }
      // once round the loop and back to its tip through the middle, so that nothing is put inside
      tracks.push({ e, pts: [0, 1, 2, 3, 4, 5, 6, 7, 8, 4].map((k) => k / 8).map((u) => [0, 1].map((i) => (1 - u) ** 3 * p1[i] + 3 * u * (1 - u) ** 2 * c1[i] + 3 * u * u * (1 - u) * c2[i] + u ** 3 * p2[i])) });
      continue;
    }
    // bend
    const key = pairKey(e.from, e.to);
    const count = pairs.get(key);
    const nth = seen.get(key) || 0;
    seen.set(key, nth + 1);
    const len = Math.hypot(b.px - a.px, b.py - a.py) || 1;
    let angle = 0;
    if (e.opts.bend != null) angle = num(e.opts.bend, 0);
    else if (e.flags.has('bend')) angle = 25;
    else if (count > 1 && !e.flags.has('straight') && !(count === 2 && bendsOurWay(e))) {
      // spread parallel edges symmetrically; opposite directions bend apart
      const slot = nth - (count - 1) / 2;
      angle = slot * 30;
      if (e.from > e.to) angle = -angle;
      if (count === 2) angle = 15;
    } else if (isLine && Math.abs(index.get(e.from) - index.get(e.to)) > 1 && !e.flags.has('straight')) {
      // arcs go above for left-to-right edges, below for right-to-left; `above` / `below` choose
      const fwd = index.get(e.from) < index.get(e.to) ? 1 : -1;
      const side = e.flags.has('above') ? fwd : e.flags.has('below') ? -fwd : 1;
      angle = side * fwd * Math.min(55, 20 + 8 * Math.abs(index.get(e.from) - index.get(e.to)));
    }
    if (!angle && e.opts.bend == null && !e.flags.has('straight')) {
      // a straight edge through another node gets bent around it
      const hitsNode = (sign) => {
        let worst = 0;
        N.forEach((other) => {
          if (other.id === e.from || other.id === e.to) return;
          const t = ((other.px - a.px) * (b.px - a.px) + (other.py - a.py) * (b.py - a.py)) / (len * len);
          if (t <= 0.05 || t >= 0.95) return;
          const qx = a.px + t * (b.px - a.px);
          const qy = a.py + t * (b.py - a.py);
          const dist = Math.hypot(other.px - qx, other.py - qy);
          const clear = Math.max(other.hw, other.hh) + size * 0.4;
          if (dist < clear) {
            const side = (b.px - a.px) * (other.py - a.py) - (b.py - a.py) * (other.px - a.px);
            worst = Math.max(worst, 1);
            if (sign && Math.sign(side) === sign) worst = 2;
          }
        });
        return worst;
      };
      if (hitsNode(0)) {
        // bend away from the obstacle: TikZ-left is the side with negative cross product
        let blockedLeft = 0;
        N.forEach((other) => {
          if (other.id === e.from || other.id === e.to) return;
          const side = (b.px - a.px) * (other.py - a.py) - (b.py - a.py) * (other.px - a.px);
          const t = ((other.px - a.px) * (b.px - a.px) + (other.py - a.py) * (b.py - a.py)) / (len * len);
          if (t > 0.05 && t < 0.95 && Math.abs(side) / len < Math.max(other.hw, other.hh) + size * 0.4) blockedLeft += side < 0 ? 1 : -1;
        });
        angle = blockedLeft > 0 ? -28 : 28;
      }
    }
    // control point in px; positive angle = bend left of travel (TikZ "bend left")
    const ux = (b.px - a.px) / len;
    const uy = (b.py - a.py) / len;
    const nx = uy; // left of travel in screen coords (y down)
    const ny = -ux;
    const h = Math.tan((angle * Math.PI) / 180) * (len / 2);
    const C = [(a.px + b.px) / 2 + nx * h, (a.py + b.py) / 2 + ny * h];
    const s = angle ? boundary(a, C[0], C[1]) : boundary(a, b.px, b.py);
    const t = angle ? boundary(b, C[0], C[1]) : boundary(b, a.px, a.py);
    let bendParam = 0;
    if (angle) {
      const mx = (s[0] + t[0]) / 2;
      const my = (s[1] + t[1]) / 2;
      const l2 = Math.hypot(t[0] - s[0], t[1] - s[1]) || 1;
      const cnx = -(t[1] - s[1]) / l2;
      const cny = (t[0] - s[0]) / l2;
      bendParam = ((C[0] - mx) * cnx + (C[1] - my) * cny) / 2;
    }
    if (e.hl) bands.connector(s[0], s[1], t[0], t[1], { width: bandW, color: bandOf(e.hl), bend: bendParam });
    const res = e.flags.has('wavy') ? drawWavy(rec, s, angle ? C : null, t, opts, size) : connectorRec(rec, s, t, { ...opts, bend: bendParam });
    if (bendParam) res.mid = [(s[0] + 2 * C[0] + t[0]) / 4, (s[1] + 2 * C[1] + t[1]) / 4];
    const along = (u) => [0, 1].map((i) => (angle ? (1 - u) ** 2 * s[i] + 2 * u * (1 - u) * C[i] + u * u * t[i] : s[i] + u * (t[i] - s[i])));
    tracks.push({ e, pts: angle ? Array.from({ length: 13 }, (_, k) => along(k / 12)) : [s, t] });
    if (e.label) {
      const m = labelSize(e.label, lsize);
      if (e.flags.has('inline')) {
        rec.rect(res.mid[0] - m.w / 2 - 2, res.mid[1] - m.h / 2 - 2, m.w + 4, m.h + 4, '#ffffff', { stroke: null });
        rec.label(e.label, res.mid[0], res.mid[1], lsize);
      } else {
        let [qx, qy] = [nx, ny];
        if (angle) {
          if (angle < 0) { qx = -qx; qy = -qy; }
        } else {
          // default side: away from the graph's centre
          const vx = res.mid[0] - cx;
          const vy = res.mid[1] - cy;
          if (qx * vx + qy * vy < -1e-6 || (Math.abs(qx * vx + qy * vy) <= 1e-6 && qy > 0)) { qx = -qx; qy = -qy; }
        }
        if (e.flags.has('swap')) { qx = -qx; qy = -qy; }
        const off = Math.abs(qx) * (m.w / 2) + Math.abs(qy) * (m.h / 2) + 3 + (e.hl ? bandW / 2 : 0) + (e.flags.has('wavy') ? size * 0.2 : 0);
        // the middle of the edge, else further along it, else on its other side
        const spot = (u, side) => { const p = u === 0.5 ? res.mid : along(u); return [p[0] + qx * off * side, p[1] + qy * off * side]; };
        const us = [0.5, 0.36, 0.64, 0.27, 0.73];
        tags.push({ e, m, size: lsize, spots: [...us.map((u) => spot(u, 1)), ...us.map((u) => spot(u, -1))] });
      }
    }
  }
  // notes beside nodes: where they are asked for, else a little around the node when an edge runs through them
  N.forEach((nd) => {
    const gap = size * 0.3;
    for (const [side, sx, sy] of [['above', 0, -1], ['below', 0, 1], ['left', -1, 0], ['right', 1, 0]]) {
      const text = nd.opts[side];
      if (!text) continue;
      const m = labelSize(text, size);
      const [dx, dy] = [nd.hw + gap + m.w / 2, nd.hh + gap + m.h / 2];
      const at = (x, y) => [nd.px + x * dx, nd.py + y * dy];
      const round = [-1, 1].map((t) => (sx ? at(sx * 0.8, t * 0.8) : at(t * 0.8, sy * 0.8)));
      const beyond = nd.shape === 'point' && !['above', 'below', 'left', 'right'].some((o2) => o2 !== side && nd.opts[o2]) ? [at(sy, sx), at(-sy, -sx), at(-sx, -sy)] : [];
      tags.push({ text, m, size, spots: [at(sx, sy), ...round, ...beyond], note: true });
    }
  });
  tracks.forEach(({ e, pts }) => rec.pick({ type: 'edge', line: e.line, path: pts }));
  placeTags(tags, tracks, N, size).forEach(({ e, text, m, size: s, at }) => {
    rec.label(text || e.label, at[0], at[1], s);
    if (e) rec.pick({ type: 'edge', line: e.line, cx: at[0], cy: at[1], hw: m.w / 2 + 2, hh: m.h / 2 + 2 });
  });

  rec.ops.splice(bandAt, 0, ...bands.ops);
  curves.forEach((c) => drawCurve(rec, c, N, unit, size, lw));
  block.directives.filter((q) => q.name === 'span').map((d) => parseSpan(d, g, errors)).filter(Boolean).forEach((s) => drawSpan(rec, s, N, size, lw));

  // nodes
  for (const id of ids) {
    const nd = N.get(id);
    const fillWord = nd.opts.fill || [...nd.flags].find((f) => isColor(f)) || o.fill;
    const col = fillFor(fillWord, ctx, 'graph');
    const x = nd.px;
    const y = nd.py;
    const sw = nd.flags.has('thick') ? lw * 2.2 : nd.opts.stroke ? lw * 1.6 : lw;
    const line = strokeOf(nd.opts.stroke);
    if (nd.hl) {
      // a ring around the node
      const pad = size * 0.28;
      const band = bandOf(nd.hl);
      if (nd.shape === 'box') rec.rect(x - nd.hw - pad, y - nd.hh - pad, (nd.hw + pad) * 2, (nd.hh + pad) * 2, band, { stroke: null, rx: pad });
      else rec.raw((svg, dx, dy) => svg.push(`<ellipse cx="${n2(x + dx)}" cy="${n2(y + dy)}" rx="${n2(nd.hw + pad)}" ry="${n2(nd.hh + pad)}" fill="${band}"/>`), x - nd.hw - pad, y - nd.hh - pad, x + nd.hw + pad, y + nd.hh + pad);
    }
    if (nd.shape === 'circle') {
      rec.raw((svg, dx, dy) => {
        svg.push(`<circle cx="${n2(x + dx)}" cy="${n2(y + dy)}" r="${n2(nd.hw)}" fill="${col.fill}" stroke="${line}" stroke-width="${n2(sw)}"/>`);
        if (nd.double) svg.push(`<circle cx="${n2(x + dx)}" cy="${n2(y + dy)}" r="${n2(nd.hw - 3)}" fill="none" stroke="${line}" stroke-width="${n2(lw)}"/>`);
      }, x - nd.hw, y - nd.hh, x + nd.hw, y + nd.hh);
      rec.label(nd.label, x, y, size, col.text);
    } else if (nd.shape === 'ellipse') {
      rec.raw((svg, dx, dy) => svg.push(`<ellipse cx="${n2(x + dx)}" cy="${n2(y + dy)}" rx="${n2(nd.hw)}" ry="${n2(nd.hh)}" fill="${col.fill}" stroke="${line}" stroke-width="${n2(sw)}"/>`), x - nd.hw, y - nd.hh, x + nd.hw, y + nd.hh);
      rec.label(nd.label, x, y, size, col.text);
    } else if (nd.shape === 'box') {
      rec.rect(x - nd.hw, y - nd.hh, nd.hw * 2, nd.hh * 2, col.fill, { width: sw, stroke: line });
      rec.label(nd.label, x, y, size, col.text);
    } else if (nd.shape === 'none') {
      rec.label(nd.label, x, y, size, '#000');
    } else if (nd.shape === 'point') {
      rec.raw((svg, dx, dy) => svg.push(`<circle cx="${n2(x + dx)}" cy="${n2(y + dy)}" r="3" fill="${fillWord ? col.fill : '#000'}"/>`), x - 3, y - 3, x + 3, y + 3);
      const hasAnn = nd.opts.above || nd.opts.below || nd.opts.left || nd.opts.right;
      if (!hasAnn && nd.label) rec.labelAt(nd.label, x + 6, y - size * 0.55, size, 'l');
    }
    if (nd.flags.has('start')) rec.connector(x - nd.hw - size * 2.2, y, x - nd.hw, y, { end: true, width: lw });
    rec.hits.push({ kind: 'gnode', block: block.index, id, x, y, r: Math.max(nd.hw, nd.hh, 6), unit, ux: nd.ux, uy: nd.uy, line: nd.line });
    rec.pick({ type: 'gnode', line: nd.line || nd.refLine, declared: !!nd.line, bare: nd.shape === 'none', name: id, round: nd.shape !== 'box' && nd.shape !== 'none', cx: x, cy: y, hw: Math.max(nd.hw, 6), hh: Math.max(nd.hh, 6) });
    rec.anchor(id, { kind: nd.shape === 'box' || nd.shape === 'none' ? 'rect' : 'ellipse', cx: x, cy: y, hw: Math.max(nd.hw, 3), hh: Math.max(nd.hh, 3) });
  }
  const res = rec.done(2);
  res.graph = { unit, ids, nodes: N };
  return res;
}

/*
 * Figure Suite — `link` lines: arrows between parts of different blocks.
 *
 *   link P[1] -> L.head[2] "next" dashed bend=20
 *   link
 *     T[1,2] -> T[3,1]
 *
 * A reference is a block name (id= or the name in its header) optionally
 * followed by [key] or .key; keys are the anchors a block registers with
 * Rec.anchor (array index, "r,c" table cell, list node, chains slot "k" or
 * "k,j", graph node id, tree node label or B-tree key, set, actor, row).
 */

const LINK_ARROWS = ['<->', '->', '<-', '--'];

/** Put spaces around arrows outside quotes and brackets so they tokenize alone. */
function spaceArrows(text) {
  let out = '';
  let q = false;
  let depth = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '\\') { out += ch + (text[i + 1] || ''); i++; continue; }
    if (ch === '"') q = !q;
    if (!q) {
      if (ch === '[' || ch === '(' || ch === '{') depth++;
      else if ((ch === ']' || ch === ')' || ch === '}') && depth > 0) depth--;
      if (!depth) {
        const arrow = LINK_ARROWS.find((a) => text.startsWith(a, i));
        if (arrow) { out += ` ${arrow} `; i += arrow.length - 1; continue; }
      }
    }
    out += ch;
  }
  return out;
}

/** Parse one link spec; returns { from, to, arrow, label, opts, flags } or { error }. */
function parseLinkSpec(text) {
  const toks = tokenize(spaceArrows(text));
  const at = toks.findIndex((t) => !t.quoted && LINK_ARROWS.includes(t.text));
  if (at !== 1 || toks.length < 3) return { error: 'link: expected "A[i] -> B[j] [\\"label\\"] [options]"' };
  const args = splitArgs(toks.slice(3));
  const flags = new Set();
  const labels = [];
  args.pos.forEach((p, k) => {
    if (args.quoted.has(k)) labels.push(p);
    else if (['dashed', 'dotted', 'thick', 'swap'].includes(p) || isColor(p)) flags.add(p);
    else labels.push(p);
  });
  return { from: toks[0].text, to: toks[2].text, arrow: toks[1].text, label: args.opts.label ?? labels.join(' '), opts: args.opts, flags };
}

/** Names a block answers to in link references. */
function blockNames(block) {
  const names = [];
  if (block.opts.id) names.push(unquote(block.opts.id));
  if (block.pos.length) {
    names.push(block.pos.join(' '));
    names.push(block.pos[0]);
  }
  return names;
}

/** Point where the ray from the shape's centre toward (px, py) leaves its outline. */
function shapeBoundary(sh, px, py) {
  const dx = px - sh.cx;
  const dy = py - sh.cy;
  if (Math.abs(dx) < 1e-9 && Math.abs(dy) < 1e-9) return [sh.cx, sh.cy];
  let t;
  if (sh.kind === 'ellipse') t = 1 / Math.sqrt((dx / sh.hw) ** 2 + (dy / sh.hh) ** 2);
  else t = Math.min(Math.abs(dx) > 1e-9 ? sh.hw / Math.abs(dx) : Infinity, Math.abs(dy) > 1e-9 ? sh.hh / Math.abs(dy) : Infinity);
  t = Math.min(t, 1);
  return [sh.cx + dx * t, sh.cy + dy * t];
}

/**
 * Draw every link of the figure on top of the placed blocks. `items` are the laid
 * out blocks ({ block, box }) after drawing. Returns the extents the links reach.
 */
function drawLinks(svg, fig, items, ctx, errors) {
  const ext = [Infinity, Infinity, -Infinity, -Infinity];
  const grow = (x, y, rx = 0, ry = 0) => {
    ext[0] = Math.min(ext[0], x - rx); ext[1] = Math.min(ext[1], y - ry);
    ext[2] = Math.max(ext[2], x + rx); ext[3] = Math.max(ext[3], y + ry);
  };
  if (!fig.links || !fig.links.length) return ext;
  const names = new Map();
  for (const it of items) for (const n of blockNames(it.block)) if (!names.has(n)) names.set(n, it);
  const known = () => [...new Set(items.flatMap((it) => blockNames(it.block).slice(0, 1)))].join(', ') || 'none';

  const lookup = (it, key, ref, line) => {
    const sh = it.box.anchors && it.box.anchors.get(key.replace(/\s+/g, ''));
    if (!sh) {
      errors.push({ line, msg: `link: ${ref} not found (${it.block.kind} ${blockNames(it.block)[0] || ''} has no "${key}")`, warn: true });
      return null;
    }
    return sh;
  };
  const resolve = (ref, line) => {
    let it = null;
    let sh = null;
    const m = ref.match(/^(.+?)\[(.+)\]$/);
    if (m && names.has(m[1])) { it = names.get(m[1]); sh = lookup(it, m[2], ref, line); if (!sh) return null; }
    else if (names.has(ref)) { it = names.get(ref); sh = it.box.anchors.get(''); }
    else {
      for (let i = ref.lastIndexOf('.'); i > 0; i = ref.lastIndexOf('.', i - 1)) {
        const n = ref.slice(0, i);
        if (names.has(n)) { it = names.get(n); sh = lookup(it, ref.slice(i + 1), ref, line); if (!sh) return null; break; }
      }
    }
    if (!it) { errors.push({ line, msg: `link: no block called "${ref.replace(/[[.].*$/, '')}" (named blocks: ${known()})`, warn: true }); return null; }
    if (!it.box.shift) return null;
    const [dx, dy] = it.box.shift;
    return { ...sh, cx: sh.cx + dx, cy: sh.cy + dy };
  };

  const lw = ctx.lw;
  const size = ctx.size;
  for (const L of fig.links) {
    const specs = [];
    if (L.rest.trim()) specs.push({ text: L.rest, line: L.line });
    for (const b of L.body) specs.push({ text: b.text, line: b.line });
    if (!specs.length) errors.push({ line: L.line, msg: 'link: nothing to link (write link A[1] -> B[2])', warn: true });
    for (const { text, line } of specs) {
      const spec = parseLinkSpec(text);
      if (spec.error) { errors.push({ line, msg: spec.error }); continue; }
      for (const k of Object.keys(spec.opts)) {
        if (!['bend', 'route', 'from', 'label', 'color', 'width'].includes(k)) errors.push({ line, msg: `Unknown link option "${k}=" (options: bend, route, from, label, color, width)`, warn: true });
      }
      if (spec.opts.bend != null) checkNumber('bend', spec.opts.bend, null, line, errors);
      if (spec.opts.route && !['hv', 'vh'].includes(spec.opts.route)) errors.push({ line, msg: `link route=${spec.opts.route}: expected hv | vh`, warn: true });
      if (spec.opts.from && !['center', 'edge'].includes(spec.opts.from)) errors.push({ line, msg: `link from=${spec.opts.from}: expected center | edge`, warn: true });
      const A = resolve(spec.from, line);
      const B = resolve(spec.to, line);
      if (!A || !B) continue;
      const color = strokeOf(spec.opts.color || [...spec.flags].find((f) => isColor(f)), '#000000');
      const width = lw * num(spec.opts.width, spec.flags.has('thick') ? 2.2 : 1);
      const dash = spec.flags.has('dashed') ? '4 3' : spec.flags.has('dotted') ? '1.5 3' : null;
      const heads = { end: spec.arrow === '->' || spec.arrow === '<->', start: spec.arrow === '<-' || spec.arrow === '<->' };
      const fromCenter = spec.opts.from === 'center' || (A.cell && spec.opts.from !== 'edge' && !heads.start);
      const angle = num(spec.opts.bend, 0);
      let mid;
      let normal;
      let s;
      let t;
      if (spec.opts.route === 'hv' || spec.opts.route === 'vh') {
        const corner = spec.opts.route === 'hv' ? [B.cx, A.cy] : [A.cx, B.cy];
        s = fromCenter ? [A.cx, A.cy] : shapeBoundary(A, corner[0], corner[1]);
        t = shapeBoundary(B, corner[0], corner[1]);
        const pts = [s, corner, t];
        pts.forEach((p) => grow(p[0], p[1]));
        svg.push(`<path d="M${pts.map((p) => `${n2(p[0])} ${n2(p[1])}`).join('L')}" fill="none" stroke="${color}" stroke-width="${n2(width)}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linejoin="round"/>`);
        // heads drawn over the line ends
        if (heads.end) {
          const a = Math.atan2(t[1] - corner[1], t[0] - corner[0]);
          svg.push(arrowHead(t[0], t[1], a, 1, color));
        }
        if (heads.start) {
          const a = Math.atan2(s[1] - corner[1], s[0] - corner[0]);
          svg.push(arrowHead(s[0], s[1], a, 1, color));
        }
        mid = corner;
        const horiz = spec.opts.route === 'hv';
        normal = horiz ? [0, -1] : [1, 0];
      } else {
        const len0 = Math.hypot(B.cx - A.cx, B.cy - A.cy) || 1;
        const ux = (B.cx - A.cx) / len0;
        const uy = (B.cy - A.cy) / len0;
        const lx = uy; // left of travel (screen coordinates)
        const ly = -ux;
        const h = Math.tan((Math.max(-80, Math.min(80, angle)) * Math.PI) / 180) * (len0 / 2);
        const C = [(A.cx + B.cx) / 2 + lx * h, (A.cy + B.cy) / 2 + ly * h];
        const aim = angle ? C : [B.cx, B.cy];
        s = fromCenter ? [A.cx, A.cy] : shapeBoundary(A, aim[0], aim[1]);
        t = shapeBoundary(B, angle ? C[0] : s[0], angle ? C[1] : s[1]);
        let bend = 0;
        if (angle) {
          const l2 = Math.hypot(t[0] - s[0], t[1] - s[1]) || 1;
          const cnx = -(t[1] - s[1]) / l2;
          const cny = (t[0] - s[0]) / l2;
          bend = ((C[0] - (s[0] + t[0]) / 2) * cnx + (C[1] - (s[1] + t[1]) / 2) * cny) / 2;
        }
        connector(svg, s[0], s[1], t[0], t[1], { ...heads, bend, width, color, dash });
        grow(s[0], s[1]); grow(t[0], t[1]);
        if (angle) {
          mid = [(s[0] + 2 * C[0] + t[0]) / 4, (s[1] + 2 * C[1] + t[1]) / 4];
          grow(mid[0], mid[1]);
          normal = angle > 0 ? [lx, ly] : [-lx, -ly];
        } else {
          mid = [(s[0] + t[0]) / 2, (s[1] + t[1]) / 2];
          // label above a horizontal-ish line, to the right of a vertical one
          normal = Math.abs(ly) >= Math.abs(lx) ? (ly < 0 ? [lx, ly] : [-lx, -ly]) : (lx > 0 ? [lx, ly] : [-lx, -ly]);
        }
      }
      if (fromCenter) svg.push(`<circle cx="${n2(s[0])}" cy="${n2(s[1])}" r="${n2(1.8 * lw)}" fill="${color}"/>`);
      if (spec.label) {
        if (spec.flags.has('swap')) normal = [-normal[0], -normal[1]];
        const m = labelSize(spec.label, size * 0.9);
        const off = Math.abs(normal[0]) * (m.w / 2) + Math.abs(normal[1]) * (m.h / 2) + 3;
        const x = mid[0] + normal[0] * off;
        const y = mid[1] + normal[1] * off;
        svg.label(spec.label, x, y, size * 0.9);
        grow(x, y, m.w / 2, m.h / 2);
      }
    }
  }
  return ext;
}

/*
 * Figure Suite — `plot`: function curves, points and bar charts on simple axes.
 *
 *   plot x=1..10 y=0..100 xlabel=n ylabel="T(n)"
 *     n^2                         curve; its label defaults to the expression (TeX)
 *     n \lg n "n \lg n" dashed    quoted text replaces the label
 *     vline: 3 n_0 dashed
 *     points: (1,1) (2,4) line
 *     bars: 3 1 4 1 5
 */

/* ---------------- expressions ---------------- */

const PLOT_FUNCS = dict({
  sqrt: Math.sqrt, lg: Math.log2, log: Math.log2, log2: Math.log2, ln: Math.log, log10: Math.log10,
  exp: Math.exp, abs: Math.abs, floor: Math.floor, ceil: Math.ceil, round: Math.round,
  sin: Math.sin, cos: Math.cos, tan: Math.tan, min: Math.min, max: Math.max,
});
const PLOT_CONSTS = dict({ e: Math.E, pi: Math.PI });
const PLOT_VARS = new Set(['n', 'x', 't', 'k']);

/** Γ(z) by the Lanczos approximation (for n!). */
function gammaFn(z) {
  if (z < 0.5) return Math.PI / (Math.sin(Math.PI * z) * gammaFn(1 - z));
  const g = 7;
  const c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059,
    12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  z -= 1;
  let a = c[0];
  const t = z + g + 0.5;
  for (let i = 1; i < g + 2; i++) a += c[i] / (z + i);
  return Math.sqrt(2 * Math.PI) * t ** (z + 0.5) * Math.exp(-t) * a;
}

/** TeX-ish expression → plain expression text. */
function plainExpr(src) {
  let s = String(src);
  for (let k = 0; k < 4; k++) s = s.replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, '(($1)/($2))');
  return s
    .replace(/\\(cdot|times|ast)/g, '*')
    .replace(/\\(left|right|big|Big)/g, '')
    .replace(/\\[,;:! ]/g, ' ')
    .replace(/\\([A-Za-z]+)/g, ' $1 ')
    .replace(/\blog\s*_\s*\{?\s*(2|10)\s*\}?/g, 'log$1')
    .replace(/\{/g, '(').replace(/\}/g, ')');
}

/**
 * Compile an expression in one variable (n, x, t or k) into a function.
 * Throws Error with a readable message on bad input.
 */
function compileExpr(src) {
  const s = plainExpr(src);
  const toks = [];
  const re = /\s*(\d+\.?\d*(?:e[+-]?\d+)?|\.\d+|[A-Za-z][A-Za-z0-9]*|\*\*|[-+*/^(),!])/gy;
  let m;
  let pos = 0;
  re.lastIndex = 0;
  while (pos < s.length) {
    if (/^\s*$/.test(s.slice(pos))) break;
    re.lastIndex = pos;
    m = re.exec(s);
    if (!m) throw new Error(`unexpected "${s.slice(pos).trim()[0]}"`);
    toks.push(m[1] === '**' ? '^' : m[1]);
    pos = re.lastIndex;
  }
  let i = 0;
  const peek = () => toks[i];
  const isNum = (t) => t != null && /^[\d.]/.test(t);
  const isIdent = (t) => t != null && /^[A-Za-z]/.test(t);
  const startsPrimary = (t) => isNum(t) || isIdent(t) || t === '(';

  function expr() {
    let f = term();
    while (peek() === '+' || peek() === '-') {
      const op = toks[i++];
      const a = f;
      const b = term();
      f = op === '+' ? (v) => a(v) + b(v) : (v) => a(v) - b(v);
    }
    return f;
  }
  function term() {
    let f = unary();
    for (;;) {
      const t = peek();
      if (t === '*' || t === '/') {
        i++;
        const a = f;
        const b = unary();
        f = t === '*' ? (v) => a(v) * b(v) : (v) => a(v) / b(v);
      } else if (startsPrimary(t)) {
        const a = f;
        const b = power();
        f = (v) => a(v) * b(v);
      } else return f;
    }
  }
  function unary() {
    if (peek() === '-') { i++; const a = unary(); return (v) => -a(v); }
    if (peek() === '+') { i++; return unary(); }
    return power();
  }
  function power() {
    const base = postfix();
    if (peek() === '^') {
      i++;
      const ex = unary();
      return (v) => base(v) ** ex(v);
    }
    return base;
  }
  function postfix() {
    let f = primary();
    while (peek() === '!') { i++; const a = f; f = (v) => gammaFn(a(v) + 1); }
    return f;
  }
  function primary() {
    const t = toks[i++];
    if (t == null) throw new Error('expression ends too early');
    if (isNum(t)) { const c = parseFloat(t); return () => c; }
    if (t === '(') {
      const f = expr();
      if (toks[i++] !== ')') throw new Error('missing )');
      return f;
    }
    if (isIdent(t)) {
      if (PLOT_VARS.has(t)) return (v) => v;
      if (t in PLOT_CONSTS) { const c = PLOT_CONSTS[t]; return () => c; }
      if (t in PLOT_FUNCS) {
        const fn = PLOT_FUNCS[t];
        if (peek() === '(') {
          i++;
          const args = [expr()];
          while (peek() === ',') { i++; args.push(expr()); }
          if (toks[i++] !== ')') throw new Error(`missing ) after ${t}(`);
          return (v) => fn(...args.map((a) => a(v)));
        }
        const a = power(); // lg n^2 = lg(n^2)
        return (v) => fn(a(v));
      }
      throw new Error(`unknown name "${t}" (variable: n, x, t or k; functions: ${Object.keys(PLOT_FUNCS).join(' ')})`);
    }
    throw new Error(`unexpected "${t}"`);
  }
  if (!toks.length) throw new Error('empty expression');
  const f = expr();
  if (i < toks.length) throw new Error(`unexpected "${toks[i]}"`);
  return f;
}

/* ---------------- axes helpers ---------------- */

function niceStep(range, target = 5) {
  if (!(range > 0)) return 1;
  const raw = range / target;
  const p = 10 ** Math.floor(Math.log10(raw));
  const f = raw / p;
  return (f < 1.5 ? 1 : f < 3 ? 2 : f < 7 ? 5 : 10) * p;
}

function fmtNum(v) {
  if (Math.abs(v) < 1e-12) return '0';
  const a = Math.abs(v);
  if (a >= 1e6 || a < 1e-4) {
    const e = Math.floor(Math.log10(a));
    const c = Number((v / 10 ** e).toPrecision(3));
    return c === 1 ? `10^{${e}}` : `${c} \\cdot 10^{${e}}`;
  }
  return String(Number(v.toPrecision(6)));
}

function parseFloatRange(text) {
  const m = String(text || '').match(/^\s*(-?[\d.]+(?:e[+-]?\d+)?)\s*(?:\.\.|:)\s*(-?[\d.]+(?:e[+-]?\d+)?)\s*$/i);
  if (!m) return null;
  const a = parseFloat(m[1]);
  const b = parseFloat(m[2]);
  return Number.isFinite(a) && Number.isFinite(b) && a !== b ? [Math.min(a, b), Math.max(a, b)] : null;
}

/** Clip segment p→q to the box [0,W]×[0,H] (Liang–Barsky); returns [p', q'] or null. */
function clipSeg(p, q, W, H) {
  let t0 = 0;
  let t1 = 1;
  const dx = q[0] - p[0];
  const dy = q[1] - p[1];
  const edges = [[-dx, p[0]], [dx, W - p[0]], [-dy, p[1]], [dy, H - p[1]]];
  for (const [pp, qq] of edges) {
    if (Math.abs(pp) < 1e-12) { if (qq < 0) return null; continue; }
    const r = qq / pp;
    if (pp < 0) { if (r > t1) return null; if (r > t0) t0 = r; } else { if (r < t0) return null; if (r < t1) t1 = r; }
  }
  return [[p[0] + t0 * dx, p[1] + t0 * dy], [p[0] + t1 * dx, p[1] + t1 * dy]];
}

/** Split a line's tokens into the expression part and trailing style options. */
function splitSeriesLine(text) {
  const toks = tokenize(text);
  const style = { flags: new Set(), opts: {}, label: null, color: null };
  let end = toks.length;
  while (end > 1) {
    const t = toks[end - 1];
    const kv = !t.quoted && t.text.match(KEYVAL);
    if (t.quoted) style.label = t.text;
    else if (kv) style.opts[kv[1].toLowerCase()] = unquote(kv[2]);
    else if (['dashed', 'dotted', 'solid', 'thick', 'nolabel', 'line', 'nodots'].includes(t.text)) style.flags.add(t.text);
    else if (isColor(t.text) && !PLOT_CONSTS[t.text]) style.color = t.text;
    else break;
    end--;
  }
  return { expr: toks.slice(0, end).map((t) => (t.quoted ? `"${t.text}"` : t.text)).join(' '), style };
}

const PLOT_BAR_FILLS = ['light', 'gray', 'lightblue', 'tan', 'pink', 'lightgreen'];

function layoutPlot(block, ctx, errors) {
  const size = ctx.size;
  const small = size * 0.8;
  const o = block.opts;
  const lw = ctx.lw;
  const W = num(o.w, size * 16);
  const H = num(o.h, size * 11);
  const curves = [];
  for (const entry of block.data) {
    const { expr, style } = splitSeriesLine(entry.text);
    try {
      const f = compileExpr(expr);
      curves.push({ f, expr, style, line: entry.line });
    } catch (err) {
      errors.push({ line: entry.line, msg: `plot: ${err.message} in "${expr}"` });
    }
  }
  const pointSets = [];
  const barSets = [];
  const ticks = { x: null, y: null };
  const refLines = [];
  for (const d of block.directives) {
    if (d.name === 'points') {
      const toks = tokenize(d.rest);
      const pts = [];
      const rest = [];
      for (const t of toks) { const p = !t.quoted && parsePoint(t.text); if (p) pts.push(p); else rest.push(t); }
      if (!pts.length) { errors.push({ line: d.line, msg: 'points: expected (x,y) pairs' }); continue; }
      const { style } = splitSeriesLine(`_ ${rest.map((t) => (t.quoted ? `"${t.text}"` : t.text)).join(' ')}`);
      pointSets.push({ pts, style, line: d.line });
    } else if (d.name === 'bars') {
      const toks = tokenize(d.rest);
      const vals = [];
      const rest = [];
      for (const t of toks) { const v = t.quoted ? NaN : Number(t.text); if (Number.isFinite(v)) vals.push(v); else rest.push(t); }
      if (!vals.length) { errors.push({ line: d.line, msg: 'bars: expected numbers' }); continue; }
      const { style } = splitSeriesLine(`_ ${rest.map((t) => (t.quoted ? `"${t.text}"` : t.text)).join(' ')}`);
      barSets.push({ vals, style, line: d.line });
    } else if (d.name === 'xticks' || d.name === 'yticks') {
      const list = [];
      for (const t of tokenize(d.rest)) {
        const mm = t.text.match(/^(-?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?)(?::(.*))?$/i);
        if (!mm) { errors.push({ line: d.line, msg: `${d.name}: "${t.text}" is not a number (write 3 or 3:n_0)`, warn: true }); continue; }
        list.push({ v: parseFloat(mm[1]), label: mm[2] != null ? mm[2] : null });
      }
      ticks[d.name[0]] = list;
    } else if (d.name === 'hline' || d.name === 'vline') {
      const toks = tokenize(d.rest);
      const v = toks.length ? Number(toks[0].text) : NaN;
      if (!Number.isFinite(v)) { errors.push({ line: d.line, msg: `${d.name}: expected a number first` }); continue; }
      const { style } = splitSeriesLine(`_ ${toks.slice(1).map((t) => (t.quoted ? `"${t.text}"` : t.text)).join(' ')}`);
      const words = toks.slice(1).filter((t) => !t.quoted && !['dashed', 'dotted', 'thick'].includes(t.text) && !isColor(t.text) && !KEYVAL.test(t.text));
      refLines.push({ axis: d.name === 'vline' ? 'x' : 'y', v, style, label: style.label ?? (words.map((t) => t.text).join(' ') || null) });
    }
  }

  // ranges
  let xr = parseFloatRange(o.x);
  if (o.x != null && !xr) errors.push({ line: block.line, msg: `plot x=${o.x}: expected a range like 0..10`, warn: true });
  let yr = parseFloatRange(o.y);
  if (o.y != null && !yr) errors.push({ line: block.line, msg: `plot y=${o.y}: expected a range like 0..100`, warn: true });
  const maxBars = Math.max(0, ...barSets.map((b) => b.vals.length));
  if (!xr) {
    const xs = pointSets.flatMap((p) => p.pts.map((q) => q[0])).concat(refLines.filter((r) => r.axis === 'x').map((r) => r.v));
    if (maxBars) xr = [0.4, maxBars + 0.6];
    else if (xs.length) {
      const lo = Math.min(0, ...xs);
      const hi = Math.max(...xs);
      xr = [lo, hi > lo ? hi : lo + 1];
    } else xr = [0, 10];
  }
  const N = 240;
  const samples = curves.map((c) => {
    const out = [];
    for (let k = 0; k <= N; k++) {
      const x = xr[0] + ((xr[1] - xr[0]) * k) / N;
      let y;
      try { y = c.f(x); } catch (e) { y = NaN; }
      out.push([x, y]);
    }
    return out;
  });
  if (!yr) {
    const ys = samples.flat().map((p) => p[1]).filter(Number.isFinite)
      .concat(pointSets.flatMap((p) => p.pts.map((q) => q[1])))
      .concat(barSets.flatMap((b) => b.vals))
      .concat(refLines.filter((r) => r.axis === 'y').map((r) => r.v));
    let lo = Math.min(0, ...ys);
    let hi = ys.length ? Math.max(...ys) : 1;
    if (!(hi > lo)) hi = lo + 1;
    const step = niceStep(hi - lo);
    lo = Math.floor(lo / step + 1e-9) * step;
    hi = Math.ceil(hi / step - 1e-9) * step;
    yr = [lo, hi];
  }
  const X = (x) => ((x - xr[0]) / (xr[1] - xr[0])) * W;
  const Y = (y) => H - ((y - yr[0]) / (yr[1] - yr[0])) * H;

  const rec = new Rec();
  rec.ext(0, 0, W, H);
  const showTicks = (o.ticks || 'on') !== 'none' && o.ticks !== 'off';
  const autoTicks = (r, isX) => {
    if (isX && maxBars && !parseFloatRange(o.x)) return Array.from({ length: maxBars }, (_, k) => ({ v: k + 1, label: null }));
    const step = niceStep(r[1] - r[0]);
    return tickValues(r[0], r[1], step).map((v) => ({ v: Math.abs(v) < step * 1e-9 ? 0 : v, label: null }));
  };
  const xt = ticks.x || (showTicks ? autoTicks(xr, true) : []);
  const yt = ticks.y || (showTicks ? autoTicks(yr, false) : []);
  // grid
  if (truthy(o.grid)) {
    for (const t of xt) if (t.v > xr[0] && t.v <= xr[1]) rec.line(X(t.v), 0, X(t.v), H, { width: lw * 0.6, color: '#d0d0d0' });
    for (const t of yt) if (t.v > yr[0] && t.v <= yr[1]) rec.line(0, Y(t.v), W, Y(t.v), { width: lw * 0.6, color: '#d0d0d0' });
  }
  // bars (grouped when several series)
  barSets.forEach((bs, s) => {
    const m = barSets.length;
    const bw = 0.8 / m;
    const col = fillFor(bs.style.color || PLOT_BAR_FILLS[s % PLOT_BAR_FILLS.length], ctx, 'array');
    const base = Math.max(yr[0], Math.min(yr[1], 0));
    bs.vals.forEach((v, k) => {
      const xc = k + 1 + (s - (m - 1) / 2) * bw;
      const x1 = X(xc - bw / 2);
      const x2 = X(xc + bw / 2);
      const vy = Math.max(yr[0], Math.min(yr[1], v));
      const top = Math.min(Y(vy), Y(base));
      const hgt = Math.abs(Y(vy) - Y(base));
      if (hgt > 0) rec.rect(x1, top, x2 - x1, hgt, col.fill, { width: lw });
    });
  });
  // reference lines
  for (const r of refLines) {
    const dash = r.style.flags.has('dotted') ? '1.5 3' : r.style.flags.has('dashed') || !r.style.flags.has('solid') ? '4 3' : null;
    const color = strokeOf(r.style.color, '#000000');
    if (r.axis === 'x' && r.v >= xr[0] && r.v <= xr[1]) {
      rec.line(X(r.v), 0, X(r.v), H, { width: lw, dash, color });
      if (r.label) { const m = labelSize(r.label, size); rec.label(r.label, X(r.v), H + size * 0.45 + (xt.length ? labelSize('0', small).h + 2 : 0) + m.h / 2, size); }
    } else if (r.axis === 'y' && r.v >= yr[0] && r.v <= yr[1]) {
      rec.line(0, Y(r.v), W, Y(r.v), { width: lw, dash, color });
      if (r.label) rec.labelAt(r.label, W + size * 0.3, Y(r.v), size, 'l');
    }
  }
  // curves
  const labels = [];
  curves.forEach((c, k) => {
    const pts = samples[k].map(([x, y]) => [X(x), Y(y)]);
    const runs = [];
    let run = null;
    for (let j = 0; j + 1 < pts.length; j++) {
      const p = pts[j];
      const q = pts[j + 1];
      if (![p[0], p[1], q[0], q[1]].every(Number.isFinite)) { run = null; continue; }
      const seg = clipSeg(p, q, W, H);
      if (!seg) { run = null; continue; }
      if (!run || Math.hypot(run[run.length - 1][0] - seg[0][0], run[run.length - 1][1] - seg[0][1]) > 0.01) { run = [seg[0]]; runs.push(run); }
      run.push(seg[1]);
    }
    if (!runs.length) { errors.push({ line: c.line, msg: `plot: "${c.expr}" is not visible in x=${fmtNum(xr[0])}..${fmtNum(xr[1])}, y=${fmtNum(yr[0])}..${fmtNum(yr[1])}`, warn: true }); return; }
    const st = c.style;
    const color = strokeOf(st.color, '#000000');
    const width = lw * num(st.opts.width, st.flags.has('thick') ? 2.2 : 1.2);
    const dash = st.flags.has('dashed') ? '5 3' : st.flags.has('dotted') ? '1.5 3' : null;
    for (const r of runs) {
      rec.raw((svg, dx, dy) => svg.push(`<path d="M${r.map((p) => `${n2(p[0] + dx)} ${n2(p[1] + dy)}`).join('L')}" fill="none" stroke="${color}" stroke-width="${n2(width)}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linejoin="round" stroke-linecap="round"/>`), 0, 0, 0, 0);
    }
    const label = st.opts.label ?? st.label ?? (st.flags.has('nolabel') ? '' : c.expr);
    if (label && label !== 'none') {
      const lastRun = runs[runs.length - 1];
      const end = lastRun[lastRun.length - 1];
      labels.push({ text: label, x: end[0], y: end[1], top: end[1] < 1, color });
    }
  });
  // points
  pointSets.forEach((ps) => {
    const st = ps.style;
    const color = strokeOf(st.color, '#000000');
    const pts = ps.pts.map(([x, y]) => [X(x), Y(y)]);
    if (st.flags.has('line')) rec.raw((svg, dx, dy) => svg.push(`<path d="M${pts.map((p) => `${n2(p[0] + dx)} ${n2(p[1] + dy)}`).join('L')}" fill="none" stroke="${color}" stroke-width="${n2(lw * 1.2)}"${st.flags.has('dashed') ? ' stroke-dasharray="5 3"' : ''} stroke-linejoin="round"/>`), 0, 0, 0, 0);
    if (!st.flags.has('nodots')) for (const p of pts) rec.raw((svg, dx, dy) => svg.push(`<circle cx="${n2(p[0] + dx)}" cy="${n2(p[1] + dy)}" r="${n2(2.6 * lw)}" fill="${color}"/>`), p[0] - 3, p[1] - 3, p[0] + 3, p[1] + 3);
    const label = st.opts.label ?? st.label;
    if (label) { const p = pts[pts.length - 1]; labels.push({ text: label, x: p[0], y: p[1], top: false, color }); }
  });
  // curve labels: at the right end, or above where the curve leaves the top; nudge apart
  labels.forEach((l) => { l.m = labelSize(l.text, size); l.cy = l.top ? l.y - l.m.h / 2 - 2 : l.y; l.cx = l.top ? l.x : l.x + 4 + l.m.w / 2; });
  const sideLabels = labels.filter((l) => !l.top).sort((a, b) => a.cy - b.cy);
  for (let k = 1; k < sideLabels.length; k++) {
    const a = sideLabels[k - 1];
    const b = sideLabels[k];
    const need = (a.m.h + b.m.h) / 2 + 2;
    if (Math.abs(a.cx - b.cx) < (a.m.w + b.m.w) / 2 && b.cy - a.cy < need) b.cy = a.cy + need;
  }
  const topLabels = labels.filter((l) => l.top).sort((a, b) => a.cx - b.cx);
  for (let k = 1; k < topLabels.length; k++) {
    const a = topLabels[k - 1];
    const b = topLabels[k];
    const need = (a.m.w + b.m.w) / 2 + 4;
    if (b.cx - a.cx < need && Math.abs(a.cy - b.cy) < (a.m.h + b.m.h) / 2) b.cy = a.cy - (a.m.h + b.m.h) / 2 - 1;
  }
  for (const l of labels) rec.label(l.text, l.cx, l.cy, size, l.color === '#000000' ? '#000000' : l.color);
  // axes
  const over = size * 0.7;
  rec.connector(0, H, W + over, H, { end: true, width: lw });
  rec.connector(0, H, 0, -over, { end: true, width: lw });
  const tl = size * 0.3;
  const th = labelSize('0', small).h;
  for (const t of xt) {
    if (t.v < xr[0] - 1e-9 || t.v > xr[1] + 1e-9) continue;
    rec.line(X(t.v), H, X(t.v), H + tl, { width: lw });
    const text = t.label != null ? t.label : fmtNum(t.v);
    if (text) rec.label(text, X(t.v), H + tl + 3 + th / 2, t.label != null ? size : small);
  }
  for (const t of yt) {
    if (t.v < yr[0] - 1e-9 || t.v > yr[1] + 1e-9) continue;
    rec.line(-tl, Y(t.v), 0, Y(t.v), { width: lw });
    const text = t.label != null ? t.label : fmtNum(t.v);
    if (text) rec.labelAt(text, -tl - 3, Y(t.v), t.label != null ? size : small, 'r');
  }
  if (o.xlabel) {
    // under the arrow tip, clear of the last tick label (curve labels sit to the right)
    const m = labelSize(unquote(o.xlabel), size);
    let right = -Infinity;
    for (const t of xt) {
      if (t.v < xr[0] - 1e-9 || t.v > xr[1] + 1e-9) continue;
      const text = t.label != null ? t.label : fmtNum(t.v);
      right = Math.max(right, X(t.v) + labelSize(text, t.label != null ? size : small).w / 2);
    }
    const cx = Math.max(W + over + m.w / 2, right + size * 0.7 + m.w / 2);
    rec.label(unquote(o.xlabel), cx, H + tl + 3 + Math.max(th, m.h) / 2, size);
  }
  if (o.ylabel) { const m = labelSize(unquote(o.ylabel), size); rec.label(unquote(o.ylabel), 0, -over - 4 - m.h / 2, size); }
  return rec.done();
}

/*
 * Figure Suite — `seq`: sequence diagrams (time down) and space-time diagrams (time right).
 *
 *   seq
 *     C "Client"                   declare an actor (optional; first use also creates one)
 *     C -> S "SYN" delay=1         message; arrives `delay` steps later (slanted)
 *     S --> C "reply"              dashed reply
 *     C -> C "retry"               self message
 *     S * "crash"                  event dot on a lifeline
 */

const SEQ_ARROWS = ['<-->', '<->', '-->', '<--', '->', '<-'];

function spaceSeqArrows(text) {
  let out = '';
  let q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '\\') { out += ch + (text[i + 1] || ''); i++; continue; }
    if (ch === '"') q = !q;
    if (!q) {
      const arrow = SEQ_ARROWS.find((a) => text.startsWith(a, i));
      if (arrow) { out += ` ${arrow} `; i += arrow.length - 1; continue; }
    }
    out += ch;
  }
  return out;
}

function layoutSeq(block, ctx, errors) {
  const size = ctx.size;
  const lw = ctx.lw;
  const o = block.opts;
  const dir = o.dir === 'right' ? 'right' : 'down';
  const defDelay = num(o.delay, dir === 'right' ? 1 : 0);
  const actors = new Map();
  const actor = (id, line) => {
    if (!actors.has(id)) actors.set(id, { id, label: id, index: actors.size, line });
    return actors.get(id);
  };
  const items = [];
  let clock = 0;
  let last = 0;
  const stepOf = (args) => {
    if (args.opts.at != null) {
      const v = num(args.opts.at, NaN);
      if (Number.isFinite(v)) return v;
    }
    return args.pos.includes('same') ? last : clock;
  };
  for (const entry of block.data) {
    const toks = tokenize(spaceSeqArrows(entry.text));
    const arrowAt = toks.findIndex((t) => !t.quoted && SEQ_ARROWS.includes(t.text));
    if (arrowAt === 1 && toks.length >= 3) {
      const args = splitArgs(toks.slice(3));
      for (const k of Object.keys(args.opts)) if (!['delay', 'at', 'label', 'color'].includes(k)) errors.push({ line: entry.line, msg: `Unknown message option "${k}=" (options: delay, at, label, color)`, warn: true });
      if (args.opts.delay != null) checkNumber('delay', args.opts.delay, 0, entry.line, errors);
      if (args.opts.at != null) checkNumber('at', args.opts.at, 0, entry.line, errors);
      let arrow = toks[1].text;
      let a = toks[0].text;
      let b = toks[2].text;
      if (arrow === '<-' || arrow === '<--') { [a, b] = [b, a]; arrow = arrow === '<-' ? '->' : '-->'; }
      const flags = new Set();
      const words = [];
      args.pos.forEach((p, k) => {
        if (!args.quoted.has(k) && ['same', 'lost', 'dashed', 'dotted', 'thick'].includes(p)) flags.add(p);
        else if (!args.quoted.has(k) && isColor(p)) flags.add(`color:${p}`);
        else words.push(p);
      });
      const s = stepOf(args);
      const delay = num(args.opts.delay, defDelay);
      items.push({
        kind: 'msg', from: actor(a, entry.line), to: actor(b, entry.line), t0: s, t1: s + Math.max(0, delay),
        both: arrow.startsWith('<'), dashed: arrow.includes('--') || flags.has('dashed'), dotted: flags.has('dotted'), thick: flags.has('thick'),
        lost: flags.has('lost'), label: args.opts.label ?? words.join(' '),
        color: strokeOf(args.opts.color || ([...flags].find((f) => f.startsWith('color:')) || '').slice(6), '#000000'), line: entry.line,
      });
      last = s;
      clock = Math.max(clock, s + Math.max(1, delay));
      continue;
    }
    if (toks.length >= 2 && toks[1].text === '*' && !toks[1].quoted) {
      const args = splitArgs(toks.slice(2));
      const s = stepOf(args);
      items.push({ kind: 'event', at: actor(toks[0].text, entry.line), t0: s, label: args.opts.label ?? args.pos.filter((p, k) => args.quoted.has(k) || p !== 'same').join(' '), line: entry.line });
      last = s;
      clock = Math.max(clock, s + 1);
      continue;
    }
    if (toks.length <= 2 && toks.length && !toks[0].quoted) {
      const a = actor(toks[0].text, entry.line);
      if (toks[1]) a.label = toks[1].text;
      continue;
    }
    errors.push({ line: entry.line, msg: 'seq: expected an actor (A "label"), a message (A -> B "text") or an event (A * "text")' });
  }
  const list = [...actors.values()];
  const rec = new Rec();
  if (!list.length) { rec.ext(0, 0, 10, 10); return rec.done(); }
  const maxT = Math.max(0, ...items.map((it) => (it.kind === 'msg' ? it.t1 : it.t0)));
  const lab = (t) => labelSize(t, size);
  const msgW = items.filter((it) => it.kind === 'msg' && it.from !== it.to)
    .map((it) => (lab(it.label).w + size * 1.2) / Math.max(1, Math.abs(it.from.index - it.to.index)));
  const showDots = truthy(o.dots) || (dir === 'right' && o.dots == null);
  const dot = (x, y, color = '#000000') => rec.raw((svg, dx, dy) => svg.push(`<circle cx="${n2(x + dx)}" cy="${n2(y + dy)}" r="${n2(2.4 * lw)}" fill="${color}"/>`), x - 3, y - 3, x + 3, y + 3);

  let P; // (actor index, step) → [x, y]
  let lineEnd;
  if (dir === 'down') {
    const boxes = !truthy(o.noboxes) && (o.boxes == null || truthy(o.boxes));
    const gap = num(o.gap, Math.max(size * 7, ...list.map((a) => lab(a.label).w + size * 2.2), ...msgW));
    const slanted = items.some((it) => it.kind === 'msg' && it.from !== it.to && it.t1 > it.t0);
    const stepH = num(o.step, size * (slanted ? 3.3 : 2.4));
    const headH = size * 1.9;
    const top = headH + size * 0.8;
    P = (i, t) => [i * gap, top + size * 0.6 + t * stepH];
    lineEnd = P(0, maxT)[1] + size * 1.4;
    list.forEach((a, i) => {
      const x = i * gap;
      const m = lab(a.label);
      if (boxes) rec.rect(x - m.w / 2 - size * 0.6, 0, m.w + size * 1.2, headH, '#ffffff', { width: lw });
      rec.label(a.label, x, headH / 2, size);
      rec.anchor(a.id, { kind: 'rect', cx: x, cy: headH / 2, hw: m.w / 2 + size * 0.6, hh: headH / 2 });
      if (truthy(o.time)) rec.connector(x, headH, x, lineEnd, { end: true, width: lw });
      else rec.line(x, headH, x, lineEnd, { width: lw });
    });
  } else {
    const labW = Math.max(...list.map((a) => lab(a.label).w));
    const gap = num(o.gap, size * 3.4);
    const stepW = num(o.step, size * 3.2);
    const x0 = labW + size * 0.8;
    P = (i, t) => [x0 + size * 0.8 + t * stepW, i * gap];
    lineEnd = P(0, maxT)[0] + size * 1.4;
    list.forEach((a, i) => {
      const y = i * gap;
      rec.labelAt(a.label, labW, y, size, 'r');
      rec.anchor(a.id, { kind: 'rect', cx: labW / 2, cy: y, hw: labW / 2 + 2, hh: size * 0.6 });
      if (truthy(o.time) || o.time == null) rec.connector(x0, y, lineEnd, y, { end: true, width: lw });
      else rec.line(x0, y, lineEnd, y, { width: lw });
    });
  }

  for (const it of items) {
    if (it.kind === 'event') {
      const [x, y] = P(it.at.index, it.t0);
      rec.pick({ type: 'event', line: it.line, cx: x, cy: y, hw: 7, hh: 7 });
      dot(x, y);
      if (it.label) {
        if (dir === 'down') rec.labelAt(it.label, x + size * 0.45, y, size, 'l');
        else { const m = lab(it.label); rec.label(it.label, x, y - size * 0.45 - m.h / 2, size); }
      }
      continue;
    }
    const width = lw * (it.thick ? 2.2 : 1);
    const dash = it.dotted ? '1.5 3' : it.dashed ? '5 3' : null;
    const [x1, y1] = P(it.from.index, it.t0);
    if (it.from === it.to) {
      // self message: a small loop beside the lifeline
      const [, y2raw] = P(it.to.index, it.t1);
      const y2 = dir === 'down' ? Math.max(y2raw, y1 + size * 1.2) : y1;
      if (dir === 'down') {
        const w = size * 1.8;
        rec.pick({ type: 'message', line: it.line, path: [[x1, y1], [x1 + w, y1], [x1 + w, y2], [x1, y2]] });
        rec.poly([[x1, y1], [x1 + w, y1], [x1 + w, y2], [x1, y2]], { width, color: it.color, dash });
        if (it.label) rec.labelAt(it.label, x1 + w + size * 0.4, (y1 + y2) / 2, size, 'l');
      } else {
        const [x2] = P(it.to.index, Math.max(it.t1, it.t0 + 0.6));
        const h = size * 1.2;
        rec.pick({ type: 'message', line: it.line, path: [[x1, y1], [x1, y1 - h], [x2, y1 - h], [x2, y1]] });
        rec.poly([[x1, y1], [x1, y1 - h], [x2, y1 - h], [x2, y1]], { width, color: it.color, dash });
        if (it.label) { const m = lab(it.label); rec.label(it.label, (x1 + x2) / 2, y1 - h - size * 0.3 - m.h / 2, size); }
      }
      continue;
    }
    let [x2, y2] = P(it.to.index, it.t1);
    if (it.lost) { x2 = x1 + (x2 - x1) * 0.62; y2 = y1 + (y2 - y1) * 0.62; }
    rec.pick({ type: 'message', line: it.line, path: [[x1, y1], [x2, y2]] });
    rec.connector(x1, y1, x2, y2, { end: !it.lost, start: it.both, width, color: it.color, dash });
    if (it.lost) {
      const k = size * 0.3;
      rec.line(x2 - k, y2 - k, x2 + k, y2 + k, { width: lw * 1.4, color: it.color });
      rec.line(x2 - k, y2 + k, x2 + k, y2 - k, { width: lw * 1.4, color: it.color });
    }
    if (showDots) { dot(x1, y1, it.color); if (!it.lost) dot(x2, y2, it.color); }
    if (it.label) {
      const m = lab(it.label);
      const len = Math.hypot(x2 - x1, y2 - y1) || 1;
      let nx = (y2 - y1) / len;
      let ny = -(x2 - x1) / len;
      if (ny > 0 || (Math.abs(ny) < 1e-6 && nx < 0)) { nx = -nx; ny = -ny; } // the side above the arrow
      const off = Math.abs(nx) * (m.w / 2) + Math.abs(ny) * (m.h / 2) + 3;
      const [lx, ly] = [(x1 + x2) / 2 + nx * off, (y1 + y2) / 2 + ny * off];
      rec.label(it.label, lx, ly, size);
      rec.pick({ type: 'message', line: it.line, cx: lx, cy: ly, hw: m.w / 2, hh: m.h / 2 });
    }
  }
  return rec.done();
}

/*
 * Figure Suite — `timeline`: intervals on a time axis (interval scheduling) and
 * Gantt charts (CPU scheduling).
 *
 *   timeline from=0 to=12        one row per name; repeated names share the row
 *     a 0..3 "1"
 *     b 2..6
 *     a 7..9
 *     d 10 "deadline"            a point event
 *     mark: 5 t dashed
 *
 *   timeline gantt               single row, ticks at every boundary
 *     P1 0..24
 *     P2 24..27
 */

function layoutTimeline(block, ctx, errors) {
  const size = ctx.size;
  const lw = ctx.lw;
  const o = block.opts;
  const gantt = truthy(o.gantt);
  const rows = new Map();
  const segs = [];
  for (const entry of block.data) {
    const toks = tokenize(entry.text);
    if (toks.length < 2) { errors.push({ line: entry.line, msg: 'timeline: expected "name start..end [\\"text\\"] [colour]"' }); continue; }
    const name = toks[0].text;
    const m = toks[1].text.match(/^(-?[\d.]+)\s*(?:\.\.|–)\s*(-?[\d.]+)$/);
    let a;
    let b;
    if (m) { a = parseFloat(m[1]); b = parseFloat(m[2]); } else { a = b = Number(toks[1].text); }
    if (!Number.isFinite(a) || !Number.isFinite(b)) { errors.push({ line: entry.line, msg: `timeline: "${toks[1].text}" is not a time or a range like 2..5` }); continue; }
    if (a > b) { errors.push({ line: entry.line, msg: `timeline: ${toks[1].text} runs backwards; read as ${b}..${a}`, warn: true }); [a, b] = [b, a]; }
    const args = splitArgs(toks.slice(2));
    for (const k of Object.keys(args.opts)) if (!['label', 'color'].includes(k)) errors.push({ line: entry.line, msg: `Unknown option "${k}=" (options: label, color)`, warn: true });
    let color = args.opts.color || null;
    const words = [];
    args.pos.forEach((p, k) => { if (!args.quoted.has(k) && isColor(p)) color = p; else words.push(p); });
    if (!rows.has(name)) rows.set(name, { name, index: rows.size, segs: [] });
    const seg = { row: rows.get(name), a, b, point: !m, text: args.opts.label ?? (words.length ? words.join(' ') : null), color, line: entry.line };
    rows.get(name).segs.push(seg);
    segs.push(seg);
  }
  const marks = [];
  for (const d of block.directives) {
    if (d.name !== 'mark') continue;
    const toks = tokenize(d.rest);
    const t = toks.length ? Number(toks[0].text) : NaN;
    if (!Number.isFinite(t)) { errors.push({ line: d.line, msg: 'mark: expected a time first' }); continue; }
    let color = null;
    let dash = '4 3';
    const words = [];
    toks.slice(1).forEach((tk) => {
      if (!tk.quoted && isColor(tk.text)) color = tk.text;
      else if (!tk.quoted && tk.text === 'solid') dash = null;
      else if (!tk.quoted && tk.text === 'dashed') dash = '4 3';
      else if (!tk.quoted && tk.text === 'dotted') dash = '1.5 3';
      else words.push(tk.text);
    });
    marks.push({ t, label: words.join(' '), color, dash });
  }
  const rec = new Rec();
  if (!segs.length) { rec.ext(0, 0, 10, 10); return rec.done(); }
  const lo = Math.min(...segs.map((s) => s.a), ...marks.map((mk) => mk.t));
  const hi = Math.max(...segs.map((s) => s.b), ...marks.map((mk) => mk.t));
  const from = num(o.from, gantt ? lo : Math.min(0, lo));
  const to = num(o.to, hi > from ? hi : from + 1);
  if (!(to > from)) errors.push({ line: block.line, msg: `timeline: to=${to} must be after from=${from}`, warn: true });
  const span = to > from ? to - from : 1;
  const unit = num(o.unit, Math.min(size * 3, Math.max(size * 0.5, (size * 24) / span)));
  const h = num(o.h, size * 1.7);
  const rowGap = size * 0.55;
  const showNames = !gantt && o.labels !== 'none';
  const labW = showNames ? Math.max(0, ...[...rows.values()].map((r) => labelSize(r.name, size).w)) + size * 0.8 : 0;
  const X = (t) => labW + (t - from) * unit;
  const rowY = (r) => (gantt ? 0 : r.index * (h + rowGap));
  const nRows = gantt ? 1 : rows.size;
  const bottom = nRows * h + (nRows - 1) * rowGap;
  const outside = segs.some((s) => s.a < from || s.b > to);
  if (outside) errors.push({ line: block.line, msg: `timeline: some intervals fall outside ${from}..${to} and are cut`, warn: true });

  if (showNames) for (const r of rows.values()) rec.labelAt(r.name, labW - size * 0.8, rowY(r) + h / 2, size, 'r');
  for (const s of segs) {
    const y = rowY(s.row);
    if (s.point) {
      const x = X(Math.max(from, Math.min(to, s.a)));
      const k = size * 0.32;
      const col = fillFor(s.color || 'black', ctx, 'array');
      rec.raw((svg, dx, dy) => svg.push(`<path d="M${n2(x + dx)} ${n2(y + h / 2 - k + dy)}L${n2(x + k + dx)} ${n2(y + h / 2 + dy)}L${n2(x + dx)} ${n2(y + h / 2 + k + dy)}L${n2(x - k + dx)} ${n2(y + h / 2 + dy)}Z" fill="${col.fill}" stroke="#000" stroke-width="${n2(lw)}"/>`), x - k, y + h / 2 - k, x + k, y + h / 2 + k);
      rec.pick({ type: 'interval', line: s.line, cx: x, cy: y + h / 2, hw: k + 3, hh: k + 3 });
      if (s.text) rec.labelAt(s.text, x + k + size * 0.25, y + h / 2, size, 'l');
      if (!rec.anchors.has(s.row.name)) rec.anchor(s.row.name, { kind: 'rect', cx: x, cy: y + h / 2, hw: k, hh: k });
      continue;
    }
    const a = Math.max(from, s.a);
    const b = Math.min(to, s.b);
    if (b < a) continue;
    const col = fillFor(s.color || o.fill || (gantt ? 'white' : 'light'), ctx, 'array');
    rec.rect(X(a), y, (b - a) * unit, h, col.fill, { width: lw });
    rec.anchor(s.row.name, { kind: 'rect', cx: (X(a) + X(b)) / 2, cy: y + h / 2, hw: ((b - a) * unit) / 2, hh: h / 2 });
    rec.pick({ type: 'interval', line: s.line, cx: (X(a) + X(b)) / 2, cy: y + h / 2, hw: ((b - a) * unit) / 2, hh: h / 2 });
    const text = s.text ?? (gantt ? s.row.name : null);
    if (text) {
      const m = labelSize(text, size);
      if (m.w + size * 0.3 <= (b - a) * unit) rec.label(text, (X(a) + X(b)) / 2, y + h / 2, size, col.text);
      else rec.label(text, (X(a) + X(b)) / 2, y - size * 0.25 - m.h / 2, size);
    }
  }
  // axis
  const small = size * 0.8;
  const th = labelSize('0', small).h;
  let tickVals;
  const tk = o.ticks;
  if (tk === 'none') tickVals = [];
  else if (tk === 'bounds' || (gantt && tk == null)) tickVals = [...new Set([from, to, ...segs.flatMap((s) => [s.a, s.b])])].filter((v) => v >= from && v <= to);
  else {
    let step = tk != null && Number(tk) > 0 ? Number(tk) : niceStep(span, 8);
    if (span / step > MAX_TICKS) {
      errors.push({ line: block.line, msg: `timeline ticks=${tk}: more than ${MAX_TICKS} ticks; using a wider step`, warn: true });
      step = niceStep(span, 8);
    }
    if (tk != null && !(Number(tk) > 0)) errors.push({ line: block.line, msg: `timeline ticks=${tk}: expected a step, bounds or none`, warn: true });
    tickVals = tickValues(from, to, step).map((v) => (Math.abs(v) < 1e-9 ? 0 : Number(v.toPrecision(10))));
  }
  const axisY = gantt ? bottom : bottom + size * 0.5;
  if (!gantt) rec.connector(X(from), axisY, X(to) + size * 0.8, axisY, { end: true, width: lw });
  for (const v of tickVals) {
    if (!gantt) rec.line(X(v), axisY, X(v), axisY + size * 0.3, { width: lw });
    rec.label(fmtNum(v), X(v), axisY + size * 0.3 + 2 + th / 2, small);
  }
  // marks
  for (const mk of marks) {
    const x = X(mk.t);
    rec.line(x, -size * 0.4, x, axisY, { width: lw, dash: mk.dash, color: strokeOf(mk.color, '#000000') });
    if (mk.label) { const m = labelSize(mk.label, size); rec.label(mk.label, x, -size * 0.4 - 2 - m.h / 2, size); }
  }
  return rec.done();
}

/*
 * Figure Suite — `sets`: Venn and Euler diagrams.
 *
 *   sets universe                  venn layout for 1–3 sets
 *     A
 *     B
 *     shade: A&~B lightblue        & ∩   | ∪   - minus   ~ or ' complement   ( )
 *     in: A&B x y                  element labels placed inside a region
 *
 *   sets nested                    each set inside the previous one
 *   sets layout=manual             NP (-0.6,0) rx=1.3 ry=0.9
 */

/** Parse a set formula into a predicate over a membership map (id → bool). */
function compileSetFormula(text, ids) {
  const s = String(text)
    .replace(/\\cap|∩/g, '&').replace(/\\cup|∪/g, '|').replace(/\\setminus|∖/g, '-')
    .replace(/\\overline\s*\{([^{}]*)\}/g, '~($1)').replace(/\\(bar|neg|lnot)/g, '~');
  const toks = s.match(/[\p{L}\p{N}_]+|[&|\-~!()']/gu) || [];
  let i = 0;
  const known = new Set(ids);
  function expr() {
    let f = term();
    while (toks[i] === '|' || toks[i] === '-') {
      const op = toks[i++];
      const a = f;
      const b = term();
      f = op === '|' ? (m) => a(m) || b(m) : (m) => a(m) && !b(m);
    }
    return f;
  }
  function term() {
    let f = factor();
    while (toks[i] === '&') { i++; const a = f; const b = factor(); f = (m) => a(m) && b(m); }
    return f;
  }
  function factor() {
    if (toks[i] === '~' || toks[i] === '!') { i++; const a = factor(); return (m) => !a(m); }
    let f;
    const t = toks[i++];
    if (t === '(') {
      f = expr();
      if (toks[i++] !== ')') throw new Error('missing )');
    } else if (t === 'U' && !known.has('U')) f = () => true;
    else if (t != null && known.has(t)) f = (m) => !!m[t];
    else if (t == null) throw new Error('formula ends too early');
    else throw new Error(`no set called "${t}" (sets: ${ids.join(', ')})`);
    while (toks[i] === "'") { i++; const a = f; f = (m) => !a(m); }
    return f;
  }
  if (!toks.length) throw new Error('empty formula');
  const f = expr();
  if (i < toks.length) throw new Error(`unexpected "${toks[i]}"`);
  return f;
}

function layoutSets(block, ctx, errors) {
  const size = ctx.size;
  const lw = ctx.lw;
  const o = block.opts;
  const unit = num(o.unit, 0) > 0 ? num(o.unit, 0) : size * 3.4;
  const sets = [];
  for (const entry of block.data) {
    const toks = tokenize(entry.text);
    if (!toks.length) continue;
    const st = { id: toks[0].text, label: toks[0].text, c: null, rx: null, ry: null, color: null, line: entry.line };
    const args = splitArgs(toks.slice(1));
    args.pos.forEach((p, k) => {
      const pt = !args.quoted.has(k) && parsePoint(p);
      if (pt) st.c = pt;
      else if (args.quoted.has(k)) st.label = p;
      else if (isColor(p)) st.color = p;
      else errors.push({ line: entry.line, msg: `sets: "${p}" not understood (write id "label" (x,y) r= rx= ry= colour)`, warn: true });
    });
    for (const [k, v] of Object.entries(args.opts)) {
      if (k === 'r') { st.rx = st.ry = num(v, null); checkNumber('r', v, 0.01, entry.line, errors); } else if (k === 'rx' || k === 'ry') { st[k] = num(v, null); checkNumber(k, v, 0.01, entry.line, errors); } else if (k === 'label') st.label = v;
      else if (k === 'color') st.color = v;
      else errors.push({ line: entry.line, msg: `Unknown set option "${k}=" (options: r, rx, ry, label, color)`, warn: true });
    }
    if (sets.some((q) => q.id === st.id)) errors.push({ line: entry.line, msg: `sets: "${st.id}" is declared twice`, warn: true });
    sets.push(st);
  }
  const rec = new Rec();
  if (!sets.length) { rec.ext(0, 0, 10, 10); return rec.done(); }
  let layout = o.layout || (truthy(o.nested) ? 'nested' : truthy(o.manual) ? 'manual' : truthy(o.venn) ? 'venn' : sets.some((q) => q.c) ? 'manual' : 'venn');
  if (layout === 'venn' && sets.length > 3) {
    errors.push({ line: block.line, msg: 'sets: the venn layout draws 1–3 sets; use layout=manual with (x,y) positions for more', warn: true });
    layout = 'row';
  }
  const n = sets.length;
  if (layout === 'venn') {
    const centres = n === 1 ? [[0, 0]] : n === 2 ? [[-0.62, 0], [0.62, 0]] : [[-0.58, 0.34], [0.58, 0.34], [0, -0.66]];
    sets.forEach((q, k) => { q.c = q.c || centres[k]; q.rx = q.rx || 1; q.ry = q.ry || q.rx; });
  } else if (layout === 'nested') {
    // inside out: each ring leaves room for its label at the top and a thin margin below
    const topGap = (q) => (labelSize(q.label, size).h + size * 0.8) / unit;
    const botGap = (size * 0.55) / unit;
    const fitW = (q, rx, ry) => {
      // half-width needed so the label fits under the top of the outline
      const d = Math.min(ry * 0.95, (size * 0.35 + labelSize(q.label, size).h) / unit);
      return (labelSize(q.label, size).w / 2 / unit + size * 0.3 / unit) / Math.sqrt(1 - (1 - d / ry) ** 2);
    };
    let inner = null;
    for (let k = n - 1; k >= 0; k--) {
      const q = sets[k];
      if (!inner) {
        const ry = q.ry || Math.max(0.5, topGap(q) + botGap);
        q.ry = ry;
        q.rx = q.rx || Math.max(ry * 1.6, fitW(q, 0, ry));
        q.c = q.c || [0, 0];
      } else {
        const dy = (topGap(q) + botGap) / 2;
        q.ry = q.ry || inner.ry + dy;
        q.rx = q.rx || Math.max(inner.rx + dy * 1.5, fitW(q, 0, q.ry));
        q.c = q.c || [inner.c[0], inner.c[1] + (topGap(q) - botGap) / 2];
      }
      inner = q;
    }
  } else if (layout === 'row') {
    sets.forEach((q, k) => { q.c = q.c || [k * 1.3, 0]; q.rx = q.rx || 1; q.ry = q.ry || q.rx; });
  } else {
    sets.forEach((q) => {
      if (!q.c) { errors.push({ line: q.line, msg: `sets: "${q.id}" has no (x,y) position (layout=manual)`, warn: true }); q.c = [0, 0]; }
      q.rx = q.rx || q.ry || 1;
      q.ry = q.ry || q.rx;
    });
  }
  // px, y down
  const P = (x, y) => [x * unit, -y * unit];
  const shapes = sets.map((q) => { const [cx, cy] = P(q.c[0], q.c[1]); return { ...q, cx, cy, hw: q.rx * unit, hh: q.ry * unit }; });
  let bx1 = Math.min(...shapes.map((q) => q.cx - q.hw));
  let by1 = Math.min(...shapes.map((q) => q.cy - q.hh));
  let bx2 = Math.max(...shapes.map((q) => q.cx + q.hw));
  let by2 = Math.max(...shapes.map((q) => q.cy + q.hh));
  const universe = o.universe != null && o.universe !== 'false';
  const margin = unit * 0.35;
  bx1 -= margin; by1 -= margin; bx2 += margin; by2 += margin;
  // venn labels sit outside the circles; keep them inside the universe box
  if (layout === 'venn' || layout === 'row') { const lh = labelSize('A', size).h + 6; by1 -= lh * 0.3; by2 += lh; bx1 -= lh * 0.3; bx2 += lh * 0.3; }
  const uLabel = universe ? (o.universe === 'true' ? 'U' : unquote(o.universe)) : '';
  if (universe) by1 -= labelSize(uLabel, size).h * 0.6;
  const inside = (q, x, y) => ((x - q.cx) / q.hw) ** 2 + ((y - q.cy) / q.hh) ** 2 <= 1;
  const ids = shapes.map((q) => q.id);
  const member = (x, y) => Object.fromEntries(shapes.map((q) => [q.id, inside(q, x, y)]));

  // sample grid shared by region tests
  const G = 72;
  const gx = (i) => bx1 + ((i + 0.5) * (bx2 - bx1)) / G;
  const gy = (j) => by1 + ((j + 0.5) * (by2 - by1)) / G;
  const grid = [];
  for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) grid.push(member(gx(i), gy(j)));
  /** Deepest grid point of a region (distance transform), or null if empty. */
  const deepest = (pred) => {
    const inR = grid.map((m) => pred(m));
    if (!inR.some(Boolean)) return null;
    const dist = inR.map((v) => (v ? Infinity : 0));
    const idx = (i, j) => j * G + i;
    for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) {
      const k = idx(i, j);
      if (!dist[k]) continue;
      const up = j ? dist[idx(i, j - 1)] : 0;
      const left = i ? dist[idx(i - 1, j)] : 0;
      dist[k] = Math.min(dist[k], up + 1, left + 1);
    }
    for (let j = G - 1; j >= 0; j--) for (let i = G - 1; i >= 0; i--) {
      const k = idx(i, j);
      if (!dist[k]) continue;
      const dn = j < G - 1 ? dist[idx(i, j + 1)] : 0;
      const rt = i < G - 1 ? dist[idx(i + 1, j)] : 0;
      dist[k] = Math.min(dist[k], dn + 1, rt + 1);
    }
    let best = -1;
    let bi = 0;
    dist.forEach((d, k) => { if (d > best) { best = d; bi = k; } });
    return { x: gx(bi % G), y: gy(Math.floor(bi / G)), depth: (best * (bx2 - bx1)) / G };
  };

  // shaded regions: each satisfying atom (inside I, outside O) via clip paths + mask.
  // Only atoms this drawing has: there are 2^n possible ones.
  const atoms = new Map();
  for (const g of grid) {
    const key = ids.map((id) => (g[id] ? 1 : 0)).reverse().join('');
    if (!atoms.has(key)) atoms.set(key, g);
  }
  const present = [...atoms.keys()].sort().map((key) => atoms.get(key));
  const regions = [];
  for (const d of block.directives.filter((q) => q.name === 'shade')) {
    const toks = tokenize(d.rest).map((t) => t.text);
    const color = toks.length > 1 && isColor(toks[toks.length - 1]) ? toks.pop() : 'shade';
    let pred;
    try { pred = compileSetFormula(toks.join(''), ids); } catch (err) { errors.push({ line: d.line, msg: `shade: ${err.message}` }); continue; }
    let any = false;
    for (const m of present) {
      if (!pred(m)) continue;
      any = true;
      regions.push({ inSets: shapes.filter((q) => m[q.id]), outSets: shapes.filter((q) => !m[q.id]), fill: colorOf(color).fill });
    }
    if (!any) errors.push({ line: d.line, msg: `shade: the region ${toks.join('')} is empty in this drawing`, warn: true });
  }
  const ell = (q, dx, dy, attrs) => `<ellipse cx="${n2(q.cx + dx)}" cy="${n2(q.cy + dy)}" rx="${n2(q.hw)}" ry="${n2(q.hh)}" ${attrs}/>`;
  rec.raw((svg, dx, dy) => {
    if (universe) svg.push(`<rect x="${n2(bx1 + dx)}" y="${n2(by1 + dy)}" width="${n2(bx2 - bx1)}" height="${n2(by2 - by1)}" fill="#ffffff" stroke="#000" stroke-width="${n2(lw)}"/>`);
    // set fills (translucent, so overlaps show)
    for (const q of shapes) if (q.color || o.fill) svg.push(ell(q, dx, dy, `fill="${colorOf(q.color || o.fill).fill}" fill-opacity="0.45" stroke="none"`));
    if (!svg.defs) svg.defs = [];
    svg.uid = (svg.uid || 0) + 1;
    const base = `fsset${svg.uid}`;
    regions.forEach((r, k) => {
      const clipIds = r.inSets.map((q, j) => {
        const id = `${base}c${k}_${j}`;
        svg.defs.push(`<clipPath id="${id}">${ell(q, dx, dy, '')}</clipPath>`);
        return id;
      });
      let maskAttr = '';
      if (r.outSets.length) {
        const mid = `${base}m${k}`;
        svg.defs.push(`<mask id="${mid}" maskUnits="userSpaceOnUse" x="${n2(bx1 + dx)}" y="${n2(by1 + dy)}" width="${n2(bx2 - bx1)}" height="${n2(by2 - by1)}"><rect x="${n2(bx1 + dx)}" y="${n2(by1 + dy)}" width="${n2(bx2 - bx1)}" height="${n2(by2 - by1)}" fill="#ffffff"/>${r.outSets.map((q) => ell(q, dx, dy, 'fill="#000000"')).join('')}</mask>`);
        maskAttr = ` mask="url(#${mid})"`;
      }
      let el = `<rect x="${n2(bx1 + dx)}" y="${n2(by1 + dy)}" width="${n2(bx2 - bx1)}" height="${n2(by2 - by1)}" fill="${r.fill}"${maskAttr}/>`;
      for (const id of clipIds.reverse()) el = `<g clip-path="url(#${id})">${el}</g>`;
      svg.push(el);
    });
    for (const q of shapes) svg.push(ell(q, dx, dy, `fill="none" stroke="#000" stroke-width="${n2(lw)}"`));
  }, bx1, by1, bx2, by2);
  if (universe) rec.labelAt(uLabel, bx1 + size * 0.4, by1 + size * 0.75, size, 'l');
  for (const q of shapes) rec.pick({ type: 'set', line: q.line, round: true, cx: q.cx, cy: q.cy, hw: q.hw, hh: q.hh });
  for (const q of shapes) rec.anchor(q.id, { kind: 'ellipse', cx: q.cx, cy: q.cy, hw: q.hw, hh: q.hh });

  // set labels
  const cxAll = shapes.reduce((t, q) => t + q.cx, 0) / n;
  const cyAll = shapes.reduce((t, q) => t + q.cy, 0) / n;
  for (const q of shapes) {
    const m = labelSize(q.label, size);
    if (layout === 'venn' || layout === 'row') {
      let vx = q.cx - cxAll;
      let vy = q.cy - cyAll;
      const len = Math.hypot(vx, vy);
      if (len < 1e-6) { vx = 0; vy = -1; } else { vx /= len; vy /= len; }
      vy -= 0.8; // lean upward
      const l2 = Math.hypot(vx, vy) || 1;
      vx /= l2; vy /= l2;
      const t = 1 / Math.sqrt((vx / q.hw) ** 2 + (vy / q.hh) ** 2);
      const off = Math.abs(vx) * (m.w / 2) + Math.abs(vy) * (m.h / 2) + 4;
      rec.label(q.label, q.cx + vx * (t + off), q.cy + vy * (t + off), size);
    } else {
      // inside, just under the top of the outline, unless another outline crosses
      // that spot; then in the middle of the part only this set covers
      let x = q.cx;
      let y = q.cy - q.hh + size * 0.35 + m.h / 2;
      const hits = (lx, ly) => shapes.some((r) => r !== q && Array.from({ length: 96 }, (_, k) => (k * Math.PI) / 48)
        .some((a) => Math.abs(r.cx + r.hw * Math.cos(a) - lx) < m.w / 2 + 2 && Math.abs(r.cy + r.hh * Math.sin(a) - ly) < m.h / 2 + 2));
      if (layout === 'manual' && hits(x, y)) {
        const inQ = grid.map((g) => g[q.id]);
        const supers = new Set(shapes.filter((r) => r !== q && inQ.every((v, k) => !v || grid[k][r.id])).map((r) => r.id));
        const spot = deepest((g) => g[q.id] && shapes.every((r) => r === q || supers.has(r.id) || !g[r.id]));
        if (spot && spot.depth > Math.min(m.w, m.h) / 2) { x = spot.x; y = spot.y; }
      }
      rec.label(q.label, x, y, size);
    }
  }

  // elements in regions
  for (const d of block.directives.filter((q) => q.name === 'in')) {
    const toks = tokenize(d.rest);
    if (!toks.length) { errors.push({ line: d.line, msg: 'in: expected a region and some labels (in: A&B x y)' }); continue; }
    let pred;
    try { pred = compileSetFormula(toks[0].text, ids); } catch (err) { errors.push({ line: d.line, msg: `in: ${err.message}` }); continue; }
    const spot = deepest(pred);
    if (!spot) { errors.push({ line: d.line, msg: `in: the region ${toks[0].text} is empty in this drawing`, warn: true }); continue; }
    const labs = toks.slice(1).map((t) => t.text);
    const perRow = labs.length > 4 ? Math.ceil(labs.length / 2) : labs.length;
    const rowsN = Math.ceil(labs.length / Math.max(1, perRow));
    const gap = size * 0.7;
    for (let r = 0; r < rowsN; r++) {
      const row = labs.slice(r * perRow, (r + 1) * perRow);
      const widths = row.map((t) => labelSize(t, size).w);
      const total = widths.reduce((a, b) => a + b, 0) + gap * (row.length - 1);
      let x = spot.x - total / 2;
      const y = spot.y + (r - (rowsN - 1) / 2) * size * 1.3;
      row.forEach((t, k) => { rec.label(t, x + widths[k] / 2, y, size); x += widths[k] + gap; });
    }
  }
  return rec.done();
}

/*
 * Figure Suite — figure composition: blocks → panels → rows → SVG.
 */

const LAYOUTS = {
  array: layoutArray,
  table: layoutTable,
  tree: layoutTree,
  graph: layoutGraph,
  list: layoutList,
  chains: layoutChains,
  plot: layoutPlot,
  seq: layoutSeq,
  timeline: layoutTimeline,
  sets: layoutSets,
  text: layoutText,
  arrow: layoutArrow,
  space: layoutSpace,
};

const DEFAULT_RENDER = {
  fontSize: 15,
  background: '#ffffff',
  fill: '',
  listFill: 'light',
};

/** `background=` → an SVG paint, null for transparent, undefined when it is no colour. */
function backgroundOf(name) {
  if (/^(transparent|none)$/i.test(name)) return null;
  if (name in COLORS) return COLORS[name].fill;
  if (HEX_COLOR.test(name)) return name;
  const known = typeof CSS !== 'undefined' && CSS.supports ? CSS.supports('color', name) : true;
  return known && /^[a-z]+$/i.test(name) ? name : undefined;
}

/**
 * Render figure source. Returns { svg, width, height, errors, hits, empty }.
 * `hits` lists draggable graph nodes, `picks` everything that can be clicked (see
 * edit.js), both in SVG pixel coordinates.
 */
function renderFigure(source, settings = {}, { embedSource = false } = {}) {
  const conf = { ...DEFAULT_RENDER, ...settings };
  const fig = parseFigure(source);
  const errors = fig.errors.slice();
  // typos like \\alpah would print literally: point at them
  String(source || '').split(/\r\n?|\n/).forEach((line, k) => {
    if (/^\s*(\/\/|%)/.test(line)) return;
    const bad = [...new Set(unknownCommands(stripComment(line)))];
    if (bad.length) errors.push({ line: k + 1, msg: `Unknown command ${bad.map((c) => `\\${c}`).join(', ')} (printed as is)`, warn: true });
  });
  const o = fig.opts;
  let size = num(o.size, conf.fontSize);
  if (!(size >= 4 && size <= 80)) {
    errors.push({ line: fig.line || 1, msg: `figure size=${o.size} is out of range (4–80)`, warn: true });
    size = Math.min(80, Math.max(4, size || conf.fontSize));
  }
  const globalFill = o.fill || conf.fill || '';
  const ctx = {
    size,
    lw: num(o.lw, 1),
    fills: {
      array: globalFill || 'white',
      table: globalFill || 'white',
      tree: globalFill || 'white',
      graph: globalFill || 'white',
      list: globalFill || conf.listFill || 'light',
    },
  };
  const svg = new SVG();
  const hits = [];
  const picks = [];
  /** Draw a block; its picks get its index, and the block itself is a pick under them. */
  const drawItem = (it, x, y) => {
    const own = [];
    it.box.draw(svg, x, y, { hits, picks: own });
    const { index, kind, line } = it.block;
    picks.push({ type: 'block', line, block: index, kind, dx: x, dy: y, cx: it.box.w / 2, cy: it.box.h / 2, hw: it.box.w / 2, hh: it.box.h / 2 });
    own.forEach((p) => picks.push({ ...p, block: index, kind }));
  };

  // lay out every block
  const panels = fig.panels.map((p) => {
    const items = p.blocks.map((b) => {
      try {
        // any block may set its own font size
        let bctx = ctx;
        if (b.opts.size != null && b.kind !== 'text') {
          const bs = num(b.opts.size, size);
          bctx = { ...ctx, size: Math.min(80, Math.max(4, bs)) };
        }
        return { block: b, box: LAYOUTS[b.kind](b, bctx, errors) };
      } catch (err) {
        errors.push({ line: b.line, msg: `${b.kind}: ${err && err.message ? err.message : err}` });
        return null;
      }
    }).filter(Boolean);
    const dir = p.opts.dir === 'row' ? 'row' : 'col';
    const gap = num(p.opts.gap, size * 1.6);
    let w = 0;
    let h = 0;
    if (dir === 'col') {
      items.forEach((it, k) => { w = Math.max(w, it.box.w); h += it.box.h + (k ? gap : 0); });
    } else {
      items.forEach((it, k) => { h = Math.max(h, it.box.h); w += it.box.w + (k ? gap : 0); });
    }
    const capText = unquote(p.caption || '');
    const tag = capText.match(/^(\([A-Za-z0-9]{1,3}\))(\s+.*)?$/s);
    const caption = !capText ? '' : tag ? `\\textbf{${tag[1]}}${tag[2] || ''}` : capText;
    const cap = caption ? labelSize(caption, size, 'text') : null;
    return { p, items, dir, gap, w, h, caption, cap, arrow: !!p.arrow };
  });

  // rows of panels
  const cols = Math.max(1, Math.round(num(o.cols, panels.length || 1)));
  const rows = [];
  let current = [];
  let counted = 0;
  for (const panel of panels) {
    current.push(panel);
    if (!panel.arrow) counted++;
    if (counted >= cols) { rows.push(current); current = []; counted = 0; }
  }
  if (current.length) rows.push(current);
  const pgap = num(o.gap, size * 2.2);
  const rgap = num(o.rowgap, size * 2);
  const align = o.align || 'center';
  const capGap = size * 0.9;

  // Column-aligned grid (default): every column is as wide as its widest panel and
  // panels are centred in it; arrows sit in the gaps between columns, which widen
  // to fit them. `columns=packed` packs each row left to right instead.
  const packed = o.columns === 'packed';
  const pwOf = (pn) => Math.max(pn.w, pn.cap ? pn.cap.w : 0);
  // slot of each panel: column index, or gap index (arrow after column g; -1 = leading)
  const slots = rows.map((row) => {
    let c = 0;
    return row.map((pn) => (pn.arrow ? { gap: c - 1 } : { col: c++ }));
  });
  const colW = [];
  const gapArrows = new Map(); // gap → max total arrow width in that gap
  rows.forEach((row, r) => {
    const perGap = new Map();
    row.forEach((pn, k) => {
      const s = slots[r][k];
      if (s.col !== undefined) colW[s.col] = Math.max(colW[s.col] || 0, pwOf(pn));
      else perGap.set(s.gap, (perGap.get(s.gap) || 0) + pn.w + pgap * 0.6);
    });
    for (const [g, w] of perGap) gapArrows.set(g, Math.max(gapArrows.get(g) || 0, w));
  });
  const gapW = (g) => (gapArrows.has(g) ? gapArrows.get(g) + pgap * 0.6 * (g >= 0 && g + 1 < colW.length ? 1 : 0) : g >= 0 && g + 1 < colW.length ? pgap : 0);
  const colX = [];
  {
    let x = gapW(-1);
    colW.forEach((w, c) => { colX[c] = x; x += w + gapW(c); });
  }

  let y = 0;
  let width = 0;
  const placed = [];
  rows.forEach((row, r) => {
    const contentH = Math.max(0, ...row.filter((pn) => !pn.arrow).map((pn) => pn.h), ...row.map((pn) => (pn.arrow ? pn.h : 0)));
    const capH = Math.max(0, ...row.map((pn) => (pn.cap ? pn.cap.h : 0)));
    const topOf = (pn) => (pn.arrow || align === 'center' ? y + (contentH - pn.h) / 2 : align === 'bottom' ? y + contentH - pn.h : y);
    const capY = y + contentH + capGap + capH / 2;
    if (packed) {
      let x = 0;
      row.forEach((pn, k) => {
        const pw = pwOf(pn);
        placed.push({ pn, x, top: topOf(pn), pw, capY });
        x += pw + (k + 1 < row.length ? (pn.arrow || (row[k + 1] && row[k + 1].arrow) ? pgap * 0.6 : pgap) : 0);
      });
      width = Math.max(width, x);
    } else {
      // arrows: spread the ones sharing a gap evenly across it
      const inGap = new Map();
      row.forEach((pn, k) => { const s = slots[r][k]; if (s.gap !== undefined) inGap.set(s.gap, (inGap.get(s.gap) || []).concat(pn)); });
      row.forEach((pn, k) => {
        const s = slots[r][k];
        if (s.col !== undefined) {
          placed.push({ pn, x: colX[s.col], top: topOf(pn), pw: colW[s.col], capY });
          width = Math.max(width, colX[s.col] + colW[s.col]);
          return;
        }
        const left = s.gap >= 0 ? colX[s.gap] + colW[s.gap] : 0;
        const right = s.gap + 1 < colX.length ? colX[s.gap + 1] : left + gapW(s.gap);
        const list = inGap.get(s.gap);
        const total = list.reduce((t, a) => t + a.w, 0);
        const space = (right - left - total) / (list.length + 1);
        let x = left + space;
        for (const a of list) { if (a === pn) break; x += a.w + space; }
        placed.push({ pn, x, top: topOf(pn), pw: pn.w, capY });
        width = Math.max(width, x + pn.w);
      });
    }
    y += contentH + (capH ? capGap + capH : 0) + rgap;
  });
  const height = Math.max(0, y - rgap);

  for (const { pn, x, top, pw, capY } of placed) {
    if (pn.dir === 'col') {
      let yy = top;
      for (const it of pn.items) {
        drawItem(it, x + (pw - it.box.w) / 2, yy);
        yy += it.box.h + pn.gap;
      }
    } else {
      let xx = x + (pw - pn.w) / 2;
      for (const it of pn.items) {
        drawItem(it, xx, top + (pn.h - it.box.h) / 2);
        xx += it.box.w + pn.gap;
      }
    }
    if (pn.caption) svg.label(pn.caption, x + pw / 2, capY, size, '#000', 'text');
  }

  // links between blocks, on top; the canvas grows to hold curves that leave the panels
  const linkExt = drawLinks(svg, fig, panels.flatMap((pn) => pn.items), ctx, errors);
  const minX = Math.min(0, linkExt[0]);
  const minY = Math.min(0, linkExt[1]);
  const maxX = Math.max(width, linkExt[2]);
  const maxY = Math.max(height, linkExt[3]);

  const pad = num(o.padding, Math.round(size * 0.6));
  const W = Math.ceil(maxX - minX + pad * 2);
  const H = Math.ceil(maxY - minY + pad * 2);
  let bg = backgroundOf(o.background || conf.background);
  if (bg === undefined) {
    errors.push({ line: fig.line || 1, msg: `figure background=${o.background}: unknown colour`, warn: true });
    bg = backgroundOf(conf.background);
  }
  const offX = pad - minX;
  const offY = pad - minY;
  const out = svg.toString({ width: W, height: H, background: bg, padding: [offX, offY], source: embedSource ? source : null });
  hits.forEach((h) => { h.x += offX; h.y += offY; h.ox += offX; h.oy += offY; });
  const placedPicks = picks.map(({ dx, dy, cx, cy, path, ...p }) => (path
    ? { ...p, path: path.map(([x, y]) => [x + dx + offX, y + dy + offY]) }
    : { ...p, cx: cx + dx + offX, cy: cy + dy + offY }));
  return { svg: out, width: W, height: H, errors: errors.sort((a, b) => a.line - b.line), hits, picks: placedPicks, empty: !fig.blocks.length };
}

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

/*
 * Figure Suite — starter templates, one per family of CLRS figures.
 */

const TEMPLATES = [
  {
    group: 'Arrays & tables',
    name: 'Array with pointers (partition)',
    source: `array A
  2 8 7 1 3 5 6 4
  shade: 1..3 lightblue
  shade: 4..6 tan
  ptr: p=1 i=3 j=6 r=8
  span: 1..3 {\\le x} below`,
  },
  {
    group: 'Arrays & tables',
    name: 'Insertion sort step',
    source: `array A
  5 2 4 6 1 3
  shade: 2 black
  arc: 2 -> 1 below
  arc: 1 -> 2 above`,
  },
  {
    group: 'Arrays & tables',
    name: 'Counting sort (several arrays)',
    source: `array A
  2 5 3 0 2 3 0 3
array C start=0
  2 0 2 3 0 1
array B
  _ _ _ _ _ _ 3 _
  shade: 7`,
  },
  {
    group: 'Arrays & tables',
    name: 'Stack / queue',
    source: `array Q
  _ _ _ _ _ 15 6 9 8 4 _ _
  shade: 6..10
  ptr: head=6 tail=11 below`,
  },
  {
    group: 'Arrays & tables',
    name: 'DP table (LCS)',
    source: `table c start=0
  cols: _ j 0 1 2 3
  rows: i 0 1 2
  _ y_j B D C
  0 0 0 0 0
  0 {\\uparrow\\,0} {\\nwarrow\\,1} {\\leftarrow\\,1}
  shade: (2,4)`,
  },
  {
    group: 'Arrays & tables',
    name: 'Matrix',
    source: `table "$A =$" brackets
  1 2 3
  4 5 6
  7 8 9`,
  },
  {
    group: 'Arrays & tables',
    name: 'Binary counter',
    source: `table grid=rows
  cols: "\\text{Counter value}" A[3] A[2] A[1] A[0] "\\text{Total cost}"
  0 0 0 0 0 0
  1 0 0 0 1 1
  2 0 0 1 0 3
  3 0 0 1 1 4
  shade: (2,4..5) (3,5)`,
  },
  {
    group: 'Trees',
    name: 'Binary search tree',
    source: `tree
  15
    6
      3
        2
        4
      7
        _
        13
          9
          _
    18
      17
      20`,
  },
  {
    group: 'Trees',
    name: 'Heap: tree + array',
    source: `panel (a)
tree
  16 above=1
    14 above=2
      8 left=4
        2
        4
      7
        1
        _
    10 above=3
      9
      3
panel (b)
array A
  16 14 10 8 7 9 3 2 4 1
  shade: 2`,
  },
  {
    group: 'Trees',
    name: 'Red-black tree',
    source: `tree
  26 black
    17 red
      14 black
        nil
        nil
      21 black
        nil
        nil
    41 black
      30 red
        nil
        nil
      47 black
        nil
        nil`,
  },
  {
    group: 'Trees',
    name: 'Rotation (subtree triangles)',
    source: `tree
  x
    "α" tri
    y
      "β" tri
      "γ" tri
arrow "\\textsc{Left-Rotate}$(T, x)$"
tree
  y
    x
      "α" tri
      "β" tri
    "γ" tri`,
  },
  {
    group: 'Trees',
    name: 'B-tree',
    source: `tree
  [M]
    [D H]
      [B C]
      [F G]
      [J K L]
    [Q T X]
      [N P]
      [R S]
      [V W]
      [Y Z]`,
  },
  {
    group: 'Trees',
    name: 'Recursion tree',
    source: `tree shape=none
  "cn^2"
    "c(n/4)^2"
      "T(n/16)"
      "T(n/16)"
    "c(n/4)^2"
      "T(n/16)"
      "T(n/16)"
  level: 0 cn^2
  level: 1 \\frac{2}{16}cn^2
  level: 2 \\vdots`,
  },
  {
    group: 'Trees',
    name: 'Huffman tree',
    source: `tree
  100 box
    "a:45" box edge=0
    55 box edge=1
      25 box edge=0
        "c:12" box edge=0
        "b:13" box edge=1
      30 box edge=1
        14 box edge=0
          "f:5" box edge=0
          "e:9" box edge=1
        "d:16" box edge=1`,
  },
  {
    group: 'Trees',
    name: 'Disjoint-set forest',
    source: `tree arrows=up
  c loop
    h
    e
      b
  f loop
    d
    g`,
  },
  {
    group: 'Graphs',
    name: 'Undirected graph',
    source: `graph
  1 (0,1)
  2 (1,1)
  3 (2,1)
  4 (2,0)
  5 (1,0)
  1 -- 2
  1 -- 5
  2 -- 5
  2 -- 4
  2 -- 3
  3 -- 4
  4 -- 5`,
  },
  {
    group: 'Graphs',
    name: 'BFS / DFS state',
    source: `graph
  r (0,1) "\\infty" above=r
  s (1,1) "0" gray above=s
  t (2,1) "\\infty" above=t
  u (3,1) "\\infty" above=u
  v (0,0) "\\infty" below=v
  w (1,0) "1" gray below=w
  x (2,0) "\\infty" below=x
  y (3,0) "\\infty" below=y
  r -- s
  s -- w thick
  r -- v
  w -- t
  w -- x
  t -- x
  t -- u
  x -- u
  x -- y
  u -- y`,
  },
  {
    group: 'Graphs',
    name: 'Weighted digraph (shortest paths)',
    source: `graph
  s (0,0) "0" gray below=s
  t (1,1) "\\infty" above=t
  x (2.4,1) "\\infty" above=x
  y (1,-1) "\\infty" below=y
  z (2.4,-1) "\\infty" below=z
  s -> t 10
  s -> y 5
  t -> x 1
  t -> y 2 bend=15
  y -> t 3 bend=15
  y -> x 9
  y -> z 2
  x -> z 4 bend=15
  z -> x 6 bend=15
  z -> s 7 bend=-40`,
  },
  {
    group: 'Graphs',
    name: 'Flow network',
    source: `graph
  s (0,0)
  v1 (1,1)
  v2 (1,-1)
  v3 (2.3,1)
  v4 (2.3,-1)
  t (3.3,0)
  s -> v1 11/16
  s -> v2 8/13
  v2 -> v1 1/4
  v1 -> v3 12/12
  v3 -> v2 4/9
  v2 -> v4 11/14
  v4 -> v3 7/7
  v3 -> t 15/20
  v4 -> t 4/4`,
  },
  {
    group: 'Graphs',
    name: 'DAG (auto layered)',
    source: `graph layout=layered
  undershorts -> pants
  undershorts -> shoes
  pants -> belt
  pants -> shoes
  shirt -> belt
  shirt -> tie
  tie -> jacket
  belt -> jacket
  socks -> shoes`,
  },
  {
    group: 'Graphs',
    name: 'Topological order (line)',
    source: `graph layout=line shape=ellipse
  socks
  undershorts
  pants
  shoes
  shirt
  belt
  undershorts -> pants
  undershorts -> shoes
  pants -> shoes
  pants -> belt
  shirt -> belt
  socks -> shoes`,
  },
  {
    group: 'Graphs',
    name: 'Strongly connected components',
    source: `graph
  a (0,1)
  b (1,1)
  c (2,1)
  d (3,1)
  e (0,0)
  f (1,0)
  g (2,0)
  h (3,0)
  group: a b e
  group: c d
  group: f g
  group: h
  a -> b
  b -> e
  e -> a
  b -> f
  e -> f
  b -> c
  c -> d
  d -> c
  c -> g
  f -> g
  g -> f
  g -> h
  d -> h
  h -> h`,
  },
  {
    group: 'Graphs',
    name: 'Bipartite matching',
    source: `graph layout=layered dir=right
  rank: l1 l2 l3
  rank: r1 r2 r3
  l1 -- r1 thick
  l1 -- r2
  l2 -- r2 thick
  l3 -- r2
  l3 -- r3 thick`,
  },
  {
    group: 'Graphs',
    name: 'Finite automaton',
    source: `graph layout=circle
  0 start
  1
  2
  3 double
  0 -> 1 a
  1 -> 2 b
  2 -> 3 a
  1 -> 1 a
  3 -> 1 a bend=20
  2 -> 0 b bend=20
  0 -> 0 b`,
  },
  {
    group: 'Graphs',
    name: 'Points & segments (geometry)',
    source: `graph undirected
  p0 (0,0) point below=p_0
  p1 (2,0.3) point right=p_1
  p2 (2.6,1.6) point right=p_2
  p3 (1.2,2.2) point above=p_3
  p4 (-0.3,1.4) point left=p_4
  q (1.2,1) point right=q
  p0 -- p1 -- p2 -- p3 -- p4 -- p0`,
  },
  {
    group: 'Linked structures',
    name: 'Doubly linked list',
    source: `list L.head double
  9 16 4 1
  names: 2`,
  },
  {
    group: 'Linked structures',
    name: 'Singly linked list',
    source: `list L.head
  9 16 4 1`,
  },
  {
    group: 'Linked structures',
    name: 'Hash table with chaining',
    source: `chains T
  0:
  1: k1 k4
  2:
  3: k5 k2 k7
  4:
  5: k3
  6: k8 k6
  7:`,
  },
  {
    group: 'Linked structures',
    name: 'Adjacency list + matrix',
    source: `panel (a)
graph layout=circle
  1 -- 2
  1 -- 5
  2 -- 5
  2 -- 3
  2 -- 4
  3 -- 4
  4 -- 5
panel (b)
chains Adj start=1
  1: 2 5
  2: 1 5 3 4
  3: 2 4
  4: 2 5 3
  5: 4 1 2
panel (c)
table index
  0 1 0 0 1
  1 0 1 1 1
  0 1 0 1 0
  0 1 1 0 1
  1 1 0 1 0`,
  },
  {
    group: 'Graphs',
    name: 'Hasse diagram (lattice)',
    source: `graph hasse shape=point
  0 below=0
  x left=x
  y right=y
  z right=z
  1 above=1
  0 < x < 1
  0 < y < 1
  0 < z < 1`,
  },
  {
    group: 'Linked structures',
    name: 'Pointers between blocks (page table)',
    source: `figure cols=2 gap=60
panel
table PT id=PT
  0 2
  1 ""
  2 5
panel
array F vertical start=0
  "" "" A "" "" B
link
  PT[1,2] -> F[2]
  PT[3,2] -> F[5]`,
  },
  {
    group: 'Plots & sets',
    name: 'Growth of functions',
    source: `plot x=1..8 y=0..64 xlabel=n
  \\lg n
  n
  n \\lg n
  n^2
  2^n`,
  },
  {
    group: 'Plots & sets',
    name: 'Asymptotic bound (O)',
    source: `plot x=0..10 y=0..10 ticks=none xlabel=n
  0.07 n^2 + 1.5 "c g(n)"
  1 + 0.6 n + 0.6 sin(2 n) "f(n)"
  vline: 4.2 n_0`,
  },
  {
    group: 'Plots & sets',
    name: 'Amortised cost (bars)',
    source: `plot ylabel=cost
  bars: 1 2 1 4 1 2 1 8`,
  },
  {
    group: 'Plots & sets',
    name: 'Venn diagram',
    source: `sets universe
  A
  B
  C
  shade: A&B&C gray
  in: A-B-C 1 2`,
  },
  {
    group: 'Plots & sets',
    name: 'Complexity classes',
    source: `sets layout=manual unit=40
  PSPACE (0,0.25) rx=2.6 ry=1.75
  NP (-0.65,0) rx=1.45 ry=1
  coNP "\\text{coNP}" (0.65,0) rx=1.45 ry=1
  P (0,-0.15) rx=0.55 ry=0.45 lightblue`,
  },
  {
    group: 'Time & protocols',
    name: 'Message sequence (TCP)',
    source: `seq
  C "client"
  S "server"
  C -> S SYN delay=1
  S -> C "SYN, ACK" delay=1
  C -> S ACK delay=1
  C -> S data delay=1 lost`,
  },
  {
    group: 'Time & protocols',
    name: 'Space-time diagram',
    source: `seq dir=right
  P
  Q
  R
  P * p_1
  P -> Q at=1 delay=2
  R -> Q at=0
  Q -> P at=4`,
  },
  {
    group: 'Time & protocols',
    name: 'Interval scheduling',
    source: `timeline
  a 0..3
  b 2..6
  c 4..7
  a 7..10
  mark: 5 t`,
  },
  {
    group: 'Time & protocols',
    name: 'Gantt chart',
    source: `timeline gantt
  P_1 0..24
  P_2 24..27
  P_3 27..30`,
  },
  {
    group: 'Layout',
    name: 'Before → after panels',
    source: `figure cols=3
panel (a)
array A
  5 2 4 6 1 3
  shade: 2
arrow "step"
panel (b)
array A
  2 5 4 6 1 3
  shade: 3`,
  },
];

/*
 * Figure Suite — syntax reference shown in the panel (English and Chinese).
 *
 * Plain data so the panel can build it with DOM calls and the tests can render
 * every example. In text, `backticks` mark code.
 *   { p }          paragraph
 *   { ref: [...] } two-column reference: [syntax, { en, zh }]
 *   { ex, note }   complete example with an "Insert" button
 */

const HELP = [
  {
    id: 'basics',
    title: { en: 'Basics', zh: '基础' },
    items: [
      { p: { en: 'A figure is a list of blocks. A block starts at the left margin with its kind, an optional name and options; its body is indented below it. Inside a body, a line `word: …` is a directive.', zh: '一张图由若干「块」组成。块头顶格写：类型、可选的名字和选项；块体缩进写在下面。块体里 `关键字: …` 形式的行是指令。' } },
      { ex: 'array A\n  5 2 4 6 1 3\n  shade: 2..3', note: { en: 'header, body, directive', zh: '块头、块体、指令' } },
      {
        ref: [
          ['array  table  tree  graph', { en: 'block kinds; also list, chains, text, arrow, space', zh: '块类型；另有 list、chains、text、arrow、space' }],
          ['kind name key=value flag', { en: 'block header, at the left margin', zh: '块头，顶格' }],
          ['  indented lines', { en: 'block body (2 spaces is usual)', zh: '块体，一般缩进两格' }],
          ['  word: …', { en: 'directive inside a body', zh: '块体里的指令' }],
          ['// comment', { en: 'comment line; also at the end of a line after a space. `%` starts a comment line too', zh: '注释行；也可以写在行尾（前面要有空格）。`%` 开头的行也是注释' }],
          ['figure cols=3 …', { en: 'options for the whole figure (see Panels & layout)', zh: '整张图的选项（见「面板与排版」）' }],
          ['panel (a) caption', { en: 'start a new panel with a caption', zh: '开始一个带标题的新面板' }],
          ['size=12', { en: 'any block can set its own font size', zh: '任何块都可以单独设置字号' }],
        ],
      },
      { p: { en: 'Problems are listed under the source: red = error, orange = warning (typos, out-of-range indices…; the figure still renders). Click one to jump to its line.', zh: '问题列在源码下方：红色是错误，橙色是警告（拼写错误、下标越界等，图照常画）。点一下跳到对应行。' } },
    ],
  },
  {
    id: 'labels',
    title: { en: 'Labels', zh: '标签' },
    items: [
      { p: { en: 'Every label is typeset like TeX math with Computer Modern: letters italic, digits upright. Quote a label that contains spaces — the quotes only group, the content stays math.', zh: '所有标签都按 TeX 数学排版（Computer Modern 字体）：字母斜体、数字正体。含空格的标签用引号括起来——引号只是分组，内容仍是数学。' } },
      { ex: 'array\n  x_1 n^2 a_{i,j} v1 "n - 1" \\infty NIL', note: { en: 'sub/superscripts, auto subscript, quoted label', zh: '上下标、自动下标、带引号的标签' } },
      {
        ref: [
          ['x_1  n^2  a_{i,j}', { en: 'sub- and superscripts', zh: '上下标' }],
          ['v1', { en: 'one letter + digits becomes v₁', zh: '单个字母加数字自动成 v₁' }],
          ['"n - 1"', { en: 'label with spaces', zh: '含空格的标签' }],
          ['\\alpha … \\Omega', { en: 'Greek letters', zh: '希腊字母' }],
          ['\\le \\ge \\ne \\in \\cup \\infty \\cdots', { en: 'symbols (most common TeX names work)', zh: '符号（常用 TeX 命令名都可以）' }],
          ['\\lceil \\rceil \\lfloor \\rfloor', { en: 'ceiling and floor', zh: '上取整、下取整' }],
          ['\\uparrow \\nwarrow \\leftarrow', { en: 'arrows (LCS tables)', zh: '箭头（LCS 表）' }],
          ['\\vdash \\models \\top \\bot \\neg \\land \\lor', { en: 'logic', zh: '逻辑' }],
          ['\\subseteq \\supseteq \\setminus \\emptyset \\sqsubseteq \\prec \\preceq', { en: 'sets and orders', zh: '集合与序关系' }],
          ['\\oplus \\otimes \\sqcup \\uplus \\Rightarrow \\hookrightarrow \\leadsto \\Box \\Diamond', { en: 'operators, arrows, modal (\\sqcup is also the blank tape symbol)', zh: '运算符、箭头、模态（\\sqcup 也是纸带空白符）' }],
          ['\\mathbb{N}  \\mathcal{O}', { en: 'blackboard and calligraphic letters (drawn with the system font)', zh: '黑板体、花体字母（用系统字体绘制）' }],
          ['\\hat{x} \\tilde{x} \\vec{v} \\dot{x} \\overrightarrow{AB}', { en: 'accents', zh: '重音符号' }],
          ['\\frac{a}{b}  \\sqrt{n}  \\overline{x}', { en: 'fraction, root, bar', zh: '分数、根号、上划线' }],
          ['\\log \\lg \\min \\max', { en: 'upright operator names', zh: '正体函数名' }],
          ['NIL   RL', { en: 'NIL in small caps; 2+ capitals upright', zh: 'NIL 小型大写；两个以上大写字母正体' }],
          ['\\text{…}  "…"', { en: 'upright text inside a label', zh: '标签里的正体文字' }],
          ['\\textbf{…} \\textsc{…}', { en: 'bold, small caps', zh: '粗体、小型大写' }],
          ['\\\\', { en: 'line break', zh: '换行' }],
          ['$…$', { en: 'in text, arrow labels and captions (text by default), math goes between dollars', zh: 'text、arrow 标签和面板标题默认是文字，数学写在 $…$ 里' }],
        ],
      },
      { p: { en: 'Unknown commands such as `\\alpah` are printed as they are and reported as a warning.', zh: '不认识的命令（如 `\\alpah`）会原样印出并给出警告。' } },
    ],
  },
  {
    id: 'colors',
    title: { en: 'Colours', zh: '颜色' },
    items: [
      { p: { en: 'Names: `white light shade gray dark black red pink blue lightblue green lightgreen yellow orange tan purple`, or `#hex`. Labels turn white on dark fills.', zh: '颜色名：`white light shade gray dark black red pink blue lightblue green lightgreen yellow orange tan purple`，或 `#hex`。深色底上的文字自动变白。' } },
      {
        ref: [
          ['5@red', { en: 'colour one cell or node — arrays, tables, lists, chains, tree and graph nodes', zh: '给单个格子或结点上色——数组、表格、链表、拉链、树结点、图结点通用' }],
          ['shade: … [colour]', { en: 'colour several at once: indices (array, list), (row,col) (table), labels (tree, chains), ids (graph). Default colour: shade', zh: '一次给多个上色：下标（数组、链表）、(行,列)（表格）、标签（树、拉链）、id（图）。默认颜色 shade' }],
          ['color: …', { en: 'same as shade:', zh: '同 shade:' }],
          ['fill=light', { en: 'on a block header: default fill of the block; on figure: of the whole figure', zh: '写在块头：整个块的默认填充；写在 figure：整张图' }],
        ],
      },
      { ex: 'array A\n  5 2@red 4 6 1\n  shade: 3..4 lightblue\ntree\n  7 black\n    3@red\n    9\n  shade: 9 gray', note: { en: 'one-off colours and shade:', zh: '单个上色与 shade:' } },
    ],
  },
  {
    id: 'array',
    title: { en: 'array', zh: 'array 数组' },
    items: [
      { p: { en: 'Arrays, stacks, queues, sorting steps. Body: the cell values (`_` = empty cell). Indices start at 1 unless `start=` says otherwise.', zh: '数组、栈、队列、排序过程。块体写格子的值（`_` = 空格子）。下标默认从 1 开始，可用 `start=` 修改。' } },
      { ex: 'array A\n  2 8 7 1 3 5 6 4\n  shade: 1..3 lightblue\n  ptr: p=1 i=3 j=6 r=8\n  span: 1..3 {\\le x} below', note: { en: 'partition', zh: '快排划分' } },
      {
        ref: [
          ['array A start=0', { en: 'name and first index', zh: '名字与起始下标' }],
          ['index=above|below|none', { en: 'where the indices go', zh: '下标的位置' }],
          ['vertical', { en: 'cells top to bottom', zh: '竖排' }],
          ['w=30 h=26', { en: 'cell size in px', zh: '格子大小（px）' }],
          ['shade: 2..4 7 [colour]', { en: 'colour cells (ranges allowed)', zh: '给格子上色（可写区间）' }],
          ['ptr: i=2 j=5 [below]', { en: 'pointer arrows; one cell past either end is allowed (i=0)', zh: '指针箭头；可以指到两端外一格（如 i=0）' }],
          ['span: 1..3 {label} [above|below] [square]', { en: 'brace (or bracket) under a range', zh: '区间下方（或上方）的花括号 / 方括号' }],
          ['bar: 3', { en: 'thick bar after cell 3', zh: '第 3 格后的粗竖线' }],
          ['arc: 2 -> 1 [label] [below]', { en: 'curved arrow between cells', zh: '格子之间的弧形箭头' }],
          ['index: a b c', { en: 'custom index labels', zh: '自定义下标' }],
        ],
      },
      { ex: 'array A\n  5 2 4 6 1 3\n  shade: 2 black\n  arc: 2 -> 1 below\n  arc: 1 -> 2 above', note: { en: 'insertion sort step', zh: '插入排序的一步' } },
    ],
  },
  {
    id: 'table',
    title: { en: 'table', zh: 'table 表格' },
    items: [
      { p: { en: 'DP tables, matrices, adjacency matrices, counters. Each body line is a row; quote or brace a cell that contains spaces.', zh: 'DP 表、矩阵、邻接矩阵、计数器。块体每行是一行；含空格的格子用引号或花括号括起来。' } },
      { ex: 'table c start=0\n  cols: _ j 0 1 2 3\n  rows: i 0 1 2\n  _ y_j B D C\n  0 0 0 0 0\n  0 {\\uparrow\\,0} {\\nwarrow\\,1} {\\leftarrow\\,1}\n  shade: (2,4)', note: { en: 'LCS table', zh: 'LCS 表' } },
      {
        ref: [
          ['table c start=0', { en: 'name and first row/column index', zh: '名字与起始行列号' }],
          ['index', { en: 'number the rows and columns', zh: '自动给行列编号' }],
          ['grid=all|none|outer|rows|cols', { en: 'which lines to draw', zh: '画哪些网格线' }],
          ['brackets  (or matrix)', { en: 'matrix style: no grid, square brackets', zh: '矩阵样式：无网格、方括号' }],
          ['cols: x A B', { en: 'column headers (one extra goes in the corner)', zh: '列表头（多一个时放在左上角）' }],
          ['rows: y 0 1', { en: 'row headers (likewise)', zh: '行表头（同上）' }],
          ['shade: (1,2) (0..1,2) [colour]', { en: 'colour cells or blocks of cells', zh: '给格子或一片格子上色' }],
          ['span: 3..4 {B} [above|below]', { en: 'brace along columns (Karnaugh maps)', zh: '沿若干列的花括号（卡诺图）' }],
          ['span: row=2 {A}', { en: 'brace along rows', zh: '沿若干行的花括号' }],
          ['arrow: (2,2) -> (1,1) -> (0,0)', { en: 'arrows between cells; path: draws the same without heads', zh: '格子间的箭头链；path: 同样但不带箭头' }],
        ],
      },
      { ex: 'table "$A =$" brackets\n  1 2 3\n  4 5 6\n  7 8 9', note: { en: 'matrix', zh: '矩阵' } },
    ],
  },
  {
    id: 'tree',
    title: { en: 'tree', zh: 'tree 树' },
    items: [
      { p: { en: 'Rooted trees: BST, heaps, AVL and red-black trees, B-trees, recursion trees, Huffman trees, disjoint-set forests. Indentation gives the children. A line indented less than the root starts another tree.', zh: '有根树：BST、堆、AVL、红黑树、B 树、递归树、Huffman 树、不相交集森林。缩进表示孩子；比根缩进还浅的行开始另一棵树（森林）。' } },
      { ex: 'tree\n  6 right=0\n    2 right=0\n      1\n      3\n    9 right=+1\n      _\n      10', note: { en: 'AVL tree with balance factors; _ keeps 10 on the right', zh: '带平衡因子的 AVL 树；_ 让 10 留在右边' } },
      {
        ref: [
          ['tree r=14 levelgap= sibgap=', { en: 'node radius and spacing', zh: '结点半径与间距' }],
          ['shape=circle|box|ellipse|none', { en: 'default node shape', zh: '默认结点形状' }],
          ['arrows=up|down', { en: 'directed edges (up: disjoint sets)', zh: '有向边（up 用于不相交集）' }],
          ['label [shape] [colour] [flags] key=…', { en: 'a node line', zh: '一行一个结点' }],
          ['_', { en: 'empty slot: keeps a lone child left or right', zh: '空位：让唯一的孩子靠左或靠右' }],
          ['nil', { en: 'NIL sentinel', zh: 'NIL 哨兵' }],
          ['[G M P]', { en: 'B-tree node; children hang from the key gaps', zh: 'B 树结点，孩子从关键字间隙引出' }],
          ['"α" tri h=1.5 w=1', { en: 'subtree triangle', zh: '子树三角' }],
          ['circle box ellipse none point', { en: 'node shapes; circle is never turned into an ellipse', zh: '结点形状；写了 circle 就不会自动变椭圆' }],
          ['stroke=red', { en: 'coloured outline instead of a coloured node', zh: '彩色描边（结点本身不上色）' }],
          ['left= right= above= below=', { en: 'notes beside the node (balance factors, heap indices)', zh: '结点四周的注释（平衡因子、堆下标）' }],
          ['edge=0', { en: 'label on the edge from the parent', zh: '父边上的标签' }],
          ['thick dashed noedge ecolor=red', { en: 'style of the edge from the parent', zh: '父边的样式' }],
          ['hl  hl=orange', { en: 'highlight band under the edge from the parent', zh: '父边下面垫一条色带' }],
          ['double loop', { en: 'double circle; self loop (set roots)', zh: '双圈；自环（集合的根）' }],
          ['level: 0 cn^2', { en: 'note at the right of a level (recursion trees)', zh: '某一层右侧的标注（递归树）' }],
          ['shade: 3 9 gray', { en: 'colour nodes by label', zh: '按标签给结点上色' }],
        ],
      },
      { ex: 'tree\n  26 black\n    17 red\n      nil\n      nil\n    41 black\n      nil\n      nil', note: { en: 'red-black tree', zh: '红黑树' } },
      { ex: 'tree\n  [M]\n    [D H]\n      [B C]\n      [F G]\n      [J K L]\n    [Q T]\n      [N P]\n      [R S]\n      [V W]', note: { en: 'B-tree', zh: 'B 树' } },
      { ex: 'tree shape=none\n  "cn^2"\n    "c(n/2)^2"\n    "c(n/2)^2"\n  level: 0 cn^2\n  level: 1 \\frac{1}{2}cn^2', note: { en: 'recursion tree', zh: '递归树' } },
    ],
  },
  {
    id: 'graph',
    title: { en: 'graph', zh: 'graph 图' },
    items: [
      { p: { en: 'Directed and undirected graphs, weights, BFS/DFS states, flows, automata, DAGs. Nodes are created by the edges that mention them; declare a node on its own line to give it a label, position, shape or colour.', zh: '有向/无向图、带权图、BFS/DFS 状态、流网络、自动机、DAG。边里出现的结点自动创建；要改标签、位置、形状或颜色时，单独写一行声明它。' } },
      { ex: 'graph\n  s (0,0) "0" gray below=s\n  t (1,1) "\\infty" above=t\n  x (2.2,1) "\\infty" above=x\n  y (1,-1) "\\infty" below=y\n  z (2.2,-1) "\\infty" below=z\n  s -> t 10\n  s -> y 5\n  t -> x 1\n  t -> y 2 bend=15\n  y -> t 3 bend=15\n  y -> z 2\n  z -> x 6', note: { en: 'weighted digraph with positions (shortest paths)', zh: '带坐标的带权有向图（最短路）' } },
      { ex: 'graph\n  shirt -> tie -> jacket\n  shirt -> belt -> jacket\n  pants -> belt\n  pants -> shoes', note: { en: 'automatic layered layout', zh: '自动分层布局' } },
      {
        ref: [
          ['a -> b   a -- b   a <-> b', { en: 'directed, undirected, both ways; chains like a -- b -- c', zh: '有向、无向、双向；可连写 a -- b -- c' }],
          ['a -> b 10', { en: 'edge label (weight)', zh: '边标签（权重）' }],
          ['thick dashed dotted red', { en: 'edge style', zh: '边的样式' }],
          ['bend=20  swap  inline  straight', { en: 'curve (+ = left), label on the other side, label on the line, never auto-bend', zh: '弯曲（正数向左）、标签换边、标签压在线上、不自动弯开' }],
          ['a -> b hl   a -- b hl=orange', { en: 'highlight band under the edge (tree edges, the current path); the line stays black. On a node line: a ring around the node', zh: '边下面垫一条色带（树边、当前路径），线本身仍是黑色；写在结点行上则是结点外的一圈' }],
          ['a -> b wavy', { en: 'wavy line: a path of any length from a to b', zh: '波浪线：从 a 到 b 的一条任意长度的路径' }],
          ['x -> x loop=above', { en: 'self loop; side above|below|left|right or an angle (default: where there is room)', zh: '自环；方向 above|below|left|right 或角度（默认放在空位最大的一侧）' }],
          ['id (x,y) label shape colour', { en: 'node line: position in units, y up', zh: '结点行：坐标以单位计，y 向上' }],
          ['above= below= left= right=', { en: 'notes beside a node (d values, names)', zh: '结点四周的注释（d 值、名字）' }],
          ['stroke=red', { en: 'coloured outline instead of a coloured node', zh: '彩色描边（结点本身不上色）' }],
          ['circle box ellipse point none double start', { en: 'node shapes; start = initial arrow (automata)', zh: '结点形状；start = 初始箭头（自动机）' }],
          ['a@gray', { en: 'colour a node where it is mentioned', zh: '在出现处直接给结点上色' }],
          ['shade: a b gray', { en: 'colour several nodes', zh: '给多个结点上色' }],
          ['group: a b c [colour]', { en: 'shaded region around nodes (SCCs)', zh: '围住一组结点的色块（SCC）' }],
          ['curve: (0,0) (1,1) (3,0) -> red "p"', { en: 'smooth line through points, for a cut or a path drawn beside the graph; arrow, style and label are optional, the ends may be node names', zh: '穿过若干点的光滑曲线，用来画割线或图旁边的路径；箭头、样式、标签可省略，两端可以写结点名' }],
          ['span: a b c -> d "label" above|below', { en: 'brace along nodes; the arrow from its tip and the label are optional', zh: '沿一排结点的花括号；尖端引出的箭头和标签可省略' }],
          ['rank: a b', { en: 'same layer in the layered layout', zh: '分层布局里放在同一层' }],
          ['layout=auto', { en: 'manual if every node has a position, else layered (directed) or force (undirected)', zh: '所有结点都有坐标时手动；否则有向图分层、无向图力导向' }],
          ['layout=layered dir=right', { en: 'Sugiyama layers; dir=down|up|right|left', zh: '分层布局；dir=down|up|right|left' }],
          ['graph hasse   a < b < c', { en: 'Hasse diagram: a < b means a is below b; implied pairs are dropped, plain labels, bottom-up, no arrows (> also works)', zh: 'Hasse 图：a < b 表示 a 在 b 下方；可由传递性推出的边自动省略，默认纯文字结点、自下而上、不画箭头（也可以写 >）' }],
          ['layout=circle|grid|line', { en: 'on a circle, in a grid (cols=), in a row', zh: '圆周、网格（cols=）、一行' }],
          ['a -> c above|below', { en: 'in layout=line: side of the arc that skips nodes', zh: 'layout=line 时跨越结点的弧线放上方或下方' }],
          ['unit=60 r= spread=1.2', { en: 'px per unit, node radius, stretch an automatic layout', zh: '每单位像素、结点半径、拉伸自动布局' }],
        ],
      },
      { p: { en: 'Drag nodes in the preview: positions are written back as `(x,y)` (snaps to 0.1; hold Alt for free movement). One drag is one undo step.', zh: '可以在预览里拖动结点：坐标自动写回源码为 `(x,y)`（吸附到 0.1，按住 Alt 不吸附），一次拖动是一步撤销。' } },
      { ex: 'graph layout=line\n  0 -> 1 -> 2 -> 3 -> 4\n  0 -> 2 above\n  1 -> 3 below\n  2 -> 4 above', note: { en: 'chain with skip arcs (Fibonacci DP)', zh: '带跨越弧的链（斐波那契 DP）' } },
      { ex: 'graph hasse\n  1 < 2 < 4 < 12\n  1 < 3 < 6 < 12\n  2 < 6\n  1 < 12', note: { en: 'Hasse diagram: divisors of 12 (1 < 12 is implied and left out)', zh: 'Hasse 图：12 的因子（1 < 12 可由传递性推出，自动省略）' } },
      { ex: 'graph\n  a (0,0) orange\n  b (1,1) orange\n  c (2.5,1) hl=orange\n  d (2.5,-0.6)\n  a -- b 4 hl\n  b -- c 8 hl=orange\n  c -- d 7\n  a -- d 9\n  curve: (-0.6,-0.4) (0.8,0.2) (1.7,1.5) (3,1.8) red', note: { en: 'highlighted edges and a cut (minimum spanning trees)', zh: '高亮的边与一条割线（最小生成树）' } },
      { ex: 'graph layout=circle\n  0 start\n  1\n  2\n  3 double\n  0 -> 1 a\n  1 -> 2 b\n  2 -> 3 a\n  1 -> 1 a\n  2 -> 0 b\n  0 -> 0 b', note: { en: 'finite automaton', zh: '有限自动机' } },
    ],
  },
  {
    id: 'lists',
    title: { en: 'list / chains', zh: 'list / chains 链表' },
    items: [
      { p: { en: '`list` draws a linked list; `chains` draws a table of slots with a list per slot (hash tables, adjacency lists, buckets).', zh: '`list` 画链表；`chains` 画一列槽位、每个槽位挂一条链（散列表、邻接表、桶）。' } },
      { ex: 'list L.head double\n  9 16 4 1\n  names: 2', note: { en: 'doubly linked list with field names', zh: '双向链表，标出字段名' } },
      {
        ref: [
          ['list L.head [double]', { en: 'name and singly/doubly linked', zh: '名字，单向或双向' }],
          ['list S_1 set', { en: 'a set as a linked list: object with head and tail, every node points back to it (disjoint sets)', zh: '用链表表示的集合：带 head、tail 的集合对象，每个结点都指回它（并查集）' }],
          ['fields=prev,key,next', { en: 'field names used by names:', zh: 'names: 用的字段名' }],
          ['names: 2', { en: 'label the fields of node 2', zh: '在第 2 个结点上方标出字段名' }],
          ['w= h= gap=', { en: 'field size and gap between nodes', zh: '字段大小与结点间距' }],
          ['chains T [double] start=0', { en: 'name, list type, first slot number', zh: '名字、链表类型、起始槽号' }],
          ['1: k1 k4', { en: 'slot 1 holds k1, k4', zh: '槽 1 挂着 k1、k4' }],
          ['0:', { en: 'empty slot (NIL)', zh: '空槽（NIL）' }],
          ['shade: 2 [colour]', { en: 'colour nodes (list: positions, chains: keys)', zh: '给结点上色（list 按位置，chains 按关键字）' }],
        ],
      },
      { ex: 'list S_1 set\n  f g d', note: { en: 'linked-list representation of the set {f, g, d}', zh: '集合 {f, g, d} 的链表表示' } },
      { ex: 'chains T\n  0:\n  1: k1 k4\n  2:\n  3: k5 k2 k7', note: { en: 'hash table with chaining', zh: '拉链法散列表' } },
    ],
  },
  {
    id: 'links',
    title: { en: 'link (between blocks)', zh: 'link 跨块箭头' },
    items: [
      { p: { en: 'A `link` line draws an arrow from a part of one block to a part of another — pointers from an array into a list, a page table into frames, B+-tree leaf links. Name a block with `id=` or by the name in its header (`array P`).', zh: '`link` 行画一条从某个块的某部分指向另一个块某部分的箭头——数组指向链表、页表指向物理帧、B+ 树叶子相连。用 `id=` 或块头里的名字（如 `array P`）指代块。' } },
      { ex: 'figure cols=1\npanel\narray P\n  "" "" ""\npanel\nlist L\n  a b c\nlink\n  P[1] -> L[1]\n  P[3] -> L[3] dashed', note: { en: 'pointers from array cells into a list', zh: '数组格子指向链表结点' } },
      {
        ref: [
          ['link A[2] -> B[1]', { en: 'one link; or put several on indented lines under a bare link', zh: '一条链接；也可在单独的 link 下缩进写多条' }],
          ['A[i]  T[r,c]  L[k]  H[k]  H[k,j]', { en: 'array cell, table cell, list node, chains slot, j-th node in slot k', zh: '数组格、表格格、链表结点、chains 槽位、槽位 k 的第 j 个结点' }],
          ['G.a  T[key]  A', { en: 'graph node, tree node or B-tree key, the whole block', zh: '图结点、树结点或 B 树关键字、整个块' }],
          ['->  <-  <->  --', { en: 'arrow heads', zh: '箭头方向' }],
          ['"label" bend=20 swap', { en: 'label; curve (+ = left); label on the other side', zh: '标签；弯曲（正数向左）；标签换边' }],
          ['route=hv|vh', { en: 'right-angle route: horizontal first or vertical first', zh: '直角折线：先横后竖或先竖后横' }],
          ['from=center|edge', { en: 'start with a dot in the cell (default for empty cells) or at its edge', zh: '从格子中心的圆点出发（空格子默认）或从边缘出发' }],
          ['dashed dotted thick red width=2', { en: 'style', zh: '样式' }],
        ],
      },
    ],
  },
  {
    id: 'plot',
    title: { en: 'plot', zh: 'plot 函数图' },
    items: [
      { p: { en: 'Function curves for growth rates and asymptotic bounds, plus bars, points and reference lines. Each data line is an expression in n (or x); the label is the expression itself unless you quote one.', zh: '画增长率、渐近界的函数曲线，以及柱形、散点、参考线。每个数据行是一个关于 n（或 x）的表达式；不另给引号标签时，标签就是表达式本身。' } },
      { ex: 'plot x=1..8 y=0..64 xlabel=n\n  \\lg n\n  n\n  n \\lg n\n  n^2\n  2^n', note: { en: 'growth of functions', zh: '函数增长' } },
      { ex: 'plot x=0..10 y=0..10 ticks=none xlabel=n\n  0.07 n^2 + 1.5 "c g(n)"\n  1 + 0.6 n + 0.6 sin(2 n) "f(n)"\n  vline: 4.2 n_0', note: { en: 'f(n) = O(g(n)) beyond n_0', zh: 'n_0 之后 f(n) = O(g(n))' } },
      {
        ref: [
          ['n \\lg n   2^n   n!   \\sqrt n   \\frac{n}{2}', { en: 'TeX-style expressions; lg = log = log2, ln, exp, sin, cos, min, max, floor, ceil', zh: '类 TeX 表达式；lg = log = log₂，另有 ln exp sin cos min max floor ceil' }],
          ['n^2 "quadratic" dashed red', { en: 'label and style after the expression; nolabel hides it', zh: '表达式后写标签和样式；nolabel 不标注' }],
          ['x=1..8 y=0..64', { en: 'ranges (y is automatic when left out)', zh: '坐标范围（省略 y 时自动）' }],
          ['xlabel=n ylabel=T(n) ticks=none grid', { en: 'axis names, hide ticks, light grid', zh: '坐标轴名、不画刻度、浅色网格' }],
          ['xticks: 1 4:n_0   yticks: …', { en: 'own tick positions; value:label', zh: '自定义刻度；值:标签' }],
          ['vline: 4 n_0   hline: 3 c dotted', { en: 'reference lines (dashed by default)', zh: '参考线（默认虚线）' }],
          ['bars: 1 2 1 4   points: (1,2) (3,5)', { en: 'bar chart (amortised cost), scattered points', zh: '柱形图（摊还代价）、散点' }],
          ['points: (0,0) (4,8) (4,2) line "\\Phi_i"', { en: 'points joined by straight lines (measured data, potential functions)', zh: '用折线连起来的点（实测数据、势函数）' }],
          ['w= h=', { en: 'size of the plot area in px', zh: '绘图区宽高（像素）' }],
        ],
      },
      { ex: 'plot ylabel=cost\n  bars: 1 2 1 4 1 2 1 8', note: { en: 'amortised cost of a dynamic table', zh: '动态表的摊还代价' } },
    ],
  },
  {
    id: 'seq',
    title: { en: 'seq', zh: 'seq 时序图' },
    items: [
      { p: { en: 'Message sequence charts for protocols (time runs down) and space-time diagrams for distributed algorithms (`dir=right`, time runs right). Actors appear in the order they are first named.', zh: '协议的消息时序图（时间向下），以及分布式算法的时空图（`dir=right`，时间向右）。参与者按第一次出现的顺序排列。' } },
      { ex: 'seq\n  C "client"\n  S "server"\n  C -> S SYN delay=1\n  S -> C "SYN, ACK" delay=1\n  C -> S ACK delay=1', note: { en: 'TCP handshake (slanted: messages take time)', zh: 'TCP 三次握手（斜线表示传输需要时间）' } },
      { ex: 'seq dir=right\n  P\n  Q\n  R\n  P * p_1\n  P -> Q at=1 delay=2\n  R -> Q at=0\n  Q -> P at=4', note: { en: 'space-time diagram (Lamport clocks)', zh: '时空图（Lamport 时钟）' } },
      {
        ref: [
          ['C "client"', { en: 'declare an actor with a label (optional)', zh: '声明参与者及其标签（可省略）' }],
          ['A -> B "text"   A --> B', { en: 'message; --> dashed (reply); <- and <-> also work', zh: '消息；--> 为虚线（回复）；也支持 <- 和 <->' }],
          ['delay=1  at=3  same', { en: 'arrival steps later (slanted); send at step 3; same step as the previous line', zh: '晚几步到达（斜线）；在第 3 步发送；与上一行同一步' }],
          ['lost', { en: 'message lost on the way (×)', zh: '消息丢失（画 ×）' }],
          ['A -> A "retry"', { en: 'self message', zh: '发给自己的消息' }],
          ['A * "crash"', { en: 'event dot on a lifeline', zh: '生命线上的事件点' }],
          ['dir=down|right  dots  time  noboxes', { en: 'direction; dots at send/receive; arrow on lifelines; no boxes', zh: '方向；收发处画点；生命线画箭头；不画方框' }],
          ['step= gap= delay=', { en: 'px per step, px between actors, default delay', zh: '每步像素、参与者间距、默认延迟' }],
        ],
      },
    ],
  },
  {
    id: 'timeline',
    title: { en: 'timeline', zh: 'timeline 时间轴' },
    items: [
      { p: { en: 'Intervals on a time axis — interval scheduling, activity selection, deadlines — and Gantt charts for CPU scheduling. One row per name; a repeated name continues its row.', zh: '时间轴上的区间——区间调度、活动选择、截止时间——以及 CPU 调度的甘特图。每个名字一行，重复的名字接在同一行。' } },
      { ex: 'timeline\n  a 0..3\n  b 2..6\n  c 4..7\n  a 7..10\n  d 9 d_j\n  mark: 5 t', note: { en: 'intervals, a point event, a marked time', zh: '区间、时间点事件、标记时刻' } },
      { ex: 'timeline gantt\n  P_1 0..24\n  P_2 24..27\n  P_3 27..30', note: { en: 'Gantt chart (FCFS)', zh: '甘特图（先来先服务）' } },
      {
        ref: [
          ['a 2..5 "text" lightblue', { en: 'interval with text inside and a colour', zh: '区间，内含文字并着色' }],
          ['d 9 "deadline"', { en: 'point event (diamond)', zh: '时间点事件（菱形）' }],
          ['mark: 5 t solid', { en: 'vertical line at a time (dashed by default)', zh: '某时刻的竖线（默认虚线）' }],
          ['from=0 to=12 unit=20 h=', { en: 'range, px per time unit, bar height', zh: '范围、每单位像素、条高' }],
          ['ticks=2|bounds|none', { en: 'tick step, ticks at interval ends, or none', zh: '刻度步长、只在区间端点、或不画' }],
          ['gantt  labels=none  fill=', { en: 'one row with names inside; hide row names; default fill', zh: '单行、名字在条内；不显示行名；默认填充色' }],
        ],
      },
    ],
  },
  {
    id: 'sets',
    title: { en: 'sets', zh: 'sets 集合图' },
    items: [
      { p: { en: 'Venn diagrams with shaded regions, nested sets, and freely placed ellipses (complexity classes). Region formulas use & | - and complements.', zh: '带阴影区域的韦恩图、嵌套集合、自由放置的椭圆（复杂度类）。区域公式用 & | - 和补集。' } },
      { ex: 'sets universe\n  A\n  B\n  shade: A-B lightblue', note: { en: 'A − B', zh: 'A − B' } },
      { ex: 'sets universe\n  A\n  B\n  C\n  shade: A&B&C gray\n  in: A&~B&~C 1 2', note: { en: 'three sets, a region and its elements', zh: '三个集合，阴影区域及其元素' } },
      { ex: 'sets layout=manual unit=40\n  PSPACE (0,0.25) rx=2.6 ry=1.75\n  NP (-0.65,0) rx=1.45 ry=1\n  coNP "\\text{coNP}" (0.65,0) rx=1.45 ry=1\n  P (0,-0.15) rx=0.55 ry=0.45 lightblue', note: { en: 'complexity classes', zh: '复杂度类' } },
      {
        ref: [
          ['A "label" colour', { en: 'a set (venn: 1–3 sets placed for you)', zh: '一个集合（venn 布局自动放置 1–3 个）' }],
          ['A (x,y) r= rx= ry=', { en: 'centre and radii in units (layout=manual)', zh: '圆心和半径，以单位计（layout=manual）' }],
          ['shade: A&B | C gray', { en: 'shade a region; & ∩, | ∪, - minus, ~A or A\' complement, U everything', zh: '给区域上色；& 交、| 并、- 差、~A 或 A\' 补、U 全集' }],
          ['in: A-B 1 2 3', { en: 'write elements in the middle of a region', zh: '把元素写在区域中央' }],
          ['layout=venn|nested|manual', { en: 'side by side, one inside the next, or your positions', zh: '并排、逐层嵌套、或自定位置' }],
          ['universe  universe=\\Omega', { en: 'box around everything, with a label', zh: '外框（全集）及其标签' }],
          ['unit= fill=', { en: 'px per unit, fill for every set', zh: '每单位像素、所有集合的填充色' }],
        ],
      },
      { ex: 'sets nested\n  EXP\n  PSPACE\n  NP\n  P', note: { en: 'nested classes', zh: '嵌套的类' } },
    ],
  },
  {
    id: 'layout',
    title: { en: 'Panels & layout', zh: '面板与排版' },
    items: [
      { p: { en: 'Blocks without `panel` lines are stacked in one panel. `panel` starts a new one; `arrow` always sits between two panels. `cols=` wraps panels into rows whose columns line up.', zh: '没有 `panel` 时所有块竖着叠在一个面板里。`panel` 开始新面板；`arrow` 总是放在两个面板之间。`cols=` 让面板换行排列，各行的列对齐。' } },
      { ex: 'figure cols=3\npanel (a) before\narray A\n  5 2 4 6 1 3\n  shade: 2\narrow "step"\npanel (b) after\narray A\n  2 5 4 6 1 3\n  shade: 3', note: { en: 'before → after', zh: '前 → 后' } },
      {
        ref: [
          ['figure cols=3', { en: 'panels per row (arrows not counted)', zh: '每行面板数（箭头不计）' }],
          ['figure packed', { en: 'pack each row instead of aligning columns', zh: '每行紧排，不按列对齐' }],
          ['figure align=top|center|bottom', { en: 'vertical alignment within a row', zh: '同一行面板的竖直对齐' }],
          ['figure size=15 lw=1 fill= background=', { en: 'font size, line width, default fill, background', zh: '字号、线宽、默认填充、背景' }],
          ['figure gap= rowgap= padding=', { en: 'spacing between panels, rows, around the figure', zh: '面板间距、行距、四周留白' }],
          ['panel (a) caption', { en: 'caption; "(a)" is set in bold', zh: '标题；"(a)" 自动加粗' }],
          ['panel dir=row', { en: 'blocks side by side inside the panel', zh: '面板内的块横排' }],
          ['arrow "label" len=60 dir=right|down|left|up both', { en: 'arrow between panels', zh: '面板之间的箭头' }],
          ['text "words $x^2$" size= bold align= color=', { en: 'a line of text', zh: '一行文字' }],
          ['space 20 10', { en: 'empty space (width height)', zh: '空白（宽 高）' }],
        ],
      },
    ],
  },
  {
    id: 'editor',
    title: { en: 'Editor & export', zh: '编辑与导出' },
    items: [
      {
        ref: [
          ['Templates', { en: 'fuzzy search; Enter replaces the source (Mod+Z undoes), Shift+Enter appends', zh: '模糊搜索；回车替换源码（Mod+Z 撤销），Shift+回车追加' }],
          ['Earlier drafts', { en: 'the last 10 figures that were replaced before they were saved', zh: '历史草稿：最近 10 份还没保存就被替换的图' }],
          ['Mod+Enter', { en: 'main button: Insert / Update / Save & copy link', zh: '主按钮：插入 / 更新 / 保存并复制链接' }],
          ['Ctrl+Space', { en: 'suggestions for the word at the cursor (they also open while you type): ↑ ↓ choose, Tab accepts', zh: '光标处的候选（输入时也会自动出现）：↑ ↓ 选择，Tab 采用' }],
          ['click a shape', { en: 'selects its source and offers its label and colour', zh: '点击图形：选中对应源码，并可直接改文字和颜色' }],
          ['Tab  Shift+Tab', { en: 'indent / outdent the selected lines', zh: '缩进 / 取消缩进选中行' }],
          ['Mod+/', { en: 'comment / uncomment the selected lines', zh: '注释 / 取消注释选中行' }],
          ['Mod+wheel', { en: 'zoom the preview', zh: '缩放预览' }],
          ['PNG 2×', { en: 'pixel density: sharper, not bigger — the link keeps the 1× width', zh: '像素密度：更清晰但不变大——链接里写的是 1× 宽度' }],
          ['Copy PNG / SVG', { en: 'to the clipboard', zh: '复制到剪贴板' }],
          ['Save file', { en: 'save to the attachment folder and copy the embed link', zh: '存到附件目录并复制嵌入链接' }],
          ['Copy as PNG', { en: 'right-click an SVG figure in a note: copy it as PNG, or “Save PNG copy” next to it', zh: '在笔记里右键 SVG 图：复制为 PNG，或「另存为 PNG」在旁边存一份' }],
        ],
      },
      { p: { en: 'The source is stored inside every PNG/SVG it makes. To change a figure later, hover it in the note and click the pencil (or right-click its link → Edit figure, or run “Edit figure at cursor”). Update overwrites the file and keeps the links.', zh: '源码保存在生成的 PNG/SVG 里。以后要修改：鼠标移到笔记里的图上点铅笔图标（或右键图片链接 →「编辑图形」，或运行「编辑光标处的图形」）。「更新」会原地覆盖文件，链接不变。' } },
      { p: { en: 'Closing the panel with unsaved work asks first; a new figure that was not inserted is kept as a draft for next time.', zh: '有未保存内容时关闭面板会先确认；没有插入的新图会作为草稿保留，下次新建时恢复。' } },
    ],
  },
];

/**
 * The reference as plain text, for other plugins (Vision Paste puts it in its
 * prompt so a model can write figure source). lang: 'en' or 'zh'.
 */
function helpText(lang = 'en') {
  const t = (o) => (o && (o[lang] || o.en)) || '';
  const out = [];
  for (const section of HELP) {
    out.push(`## ${t(section.title)}`);
    for (const item of section.items) {
      if (item.p) out.push(t(item.p).replace(/`/g, ''));
      if (item.ex) out.push(`Example${item.note ? ` (${t(item.note)})` : ''}:\n${item.ex.split('\n').map((l) => `    ${l}`).join('\n')}`);
      if (item.ref) out.push(item.ref.map(([syntax, desc]) => `- ${syntax} : ${t(desc).replace(/`/g, '')}`).join('\n'));
    }
    out.push('');
  }
  return out.join('\n').trim();
}

/*
 * Figure Suite — export: SVG → PNG, figure source embedded in PNG / SVG so
 * images can be reopened for editing, clipboard helpers.
 */

const SOURCE_KEY = 'figure-suite';

/* ---------------- PNG chunks ---------------- */

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function makeChunk(type, data) {
  const out = new Uint8Array(12 + data.length);
  const view = new DataView(out.buffer);
  view.setUint32(0, data.length);
  for (let i = 0; i < 4; i++) out[4 + i] = type.charCodeAt(i);
  out.set(data, 8);
  view.setUint32(8 + data.length, crc32(out.subarray(4, 8 + data.length)));
  return out;
}

function pngChunks(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const sig = [137, 80, 78, 71, 13, 10, 26, 10];
  if (bytes.length < 8 || sig.some((v, i) => bytes[i] !== v)) return null;
  const chunks = [];
  let p = 8;
  while (p + 12 <= bytes.length) {
    const len = view.getUint32(p);
    const type = String.fromCharCode(bytes[p + 4], bytes[p + 5], bytes[p + 6], bytes[p + 7]);
    chunks.push({ type, start: p, end: p + 12 + len, data: bytes.subarray(p + 8, p + 8 + len) });
    p += 12 + len;
    if (type === 'IEND') break;
  }
  return chunks;
}

/** Add pHYs (dpi) and an iTXt chunk holding the source; drops older copies. */
function pngWithSource(bytes, source, scale = 1) {
  const chunks = pngChunks(bytes);
  if (!chunks) return bytes;
  const enc = new TextEncoder();
  const key = enc.encode(SOURCE_KEY);
  const text = enc.encode(source);
  const itxt = new Uint8Array(key.length + 5 + text.length);
  itxt.set(key, 0);
  // null, compression flag 0, method 0, empty language tag, empty translated keyword
  itxt.set(text, key.length + 5);
  const ppm = Math.round((96 * scale) / 0.0254);
  const phys = new Uint8Array(9);
  new DataView(phys.buffer).setUint32(0, ppm);
  new DataView(phys.buffer).setUint32(4, ppm);
  phys[8] = 1;
  const parts = [bytes.subarray(0, 8)];
  for (const c of chunks) {
    if (c.type === 'pHYs') continue;
    if (c.type === 'iTXt' && isSourceChunk(c.data)) continue;
    if (c.type === 'IEND') parts.push(makeChunk('iTXt', itxt));
    parts.push(bytes.subarray(c.start, c.end));
    if (c.type === 'IHDR') parts.push(makeChunk('pHYs', phys));
  }
  const total = parts.reduce((s, p) => s + p.length, 0);
  const out = new Uint8Array(total);
  let o = 0;
  for (const p of parts) { out.set(p, o); o += p.length; }
  return out;
}

function isSourceChunk(data) {
  const key = SOURCE_KEY;
  if (data.length <= key.length || data[key.length] !== 0) return false;
  for (let i = 0; i < key.length; i++) if (data[i] !== key.charCodeAt(i)) return false;
  return true;
}

/** Figure source stored in a PNG or SVG file, or null. */
function extractSource(bytes, ext) {
  const u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  if (ext === 'svg') {
    const text = new TextDecoder().decode(u8);
    const m = text.match(/<metadata id="figure-suite-source">([\s\S]*?)<\/metadata>/);
    return m ? unescapeXml(m[1]) : null;
  }
  const chunks = pngChunks(u8);
  if (!chunks) return null;
  for (const c of chunks) {
    if (c.type !== 'iTXt' || !isSourceChunk(c.data)) continue;
    // keyword\0 flag method lang\0 translated\0 text
    let p = SOURCE_KEY.length + 3;
    while (p < c.data.length && c.data[p] !== 0) p++;
    p++;
    while (p < c.data.length && c.data[p] !== 0) p++;
    p++;
    return new TextDecoder().decode(c.data.subarray(p));
  }
  return null;
}

/** Pixel density (1×, 2×, …) recorded in a PNG's pHYs chunk; 1 when absent. */
function pngScale(bytes) {
  const chunks = pngChunks(bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes));
  const phys = chunks && chunks.find((c) => c.type === 'pHYs');
  if (!phys || phys.data.length < 9 || phys.data[8] !== 1) return 1;
  const ppm = new DataView(phys.data.buffer, phys.data.byteOffset, 9).getUint32(0);
  return Math.max(1, Math.round((ppm * 0.0254) / 96));
}

/** Display width (CSS px) of a PNG: pixel width divided by the pHYs density we wrote. */
function pngCssWidth(bytes) {
  const u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  const chunks = pngChunks(u8);
  if (!chunks || !chunks.length || chunks[0].type !== 'IHDR') return null;
  const ihdr = chunks[0].data;
  const px = new DataView(ihdr.buffer, ihdr.byteOffset, ihdr.byteLength).getUint32(0);
  return Math.round(px / pngScale(u8));
}

const unescapeXml = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');

/* ---------------- rasterising ---------------- */

/** Render an SVG string to PNG bytes at `scale`. */
function svgToPng(svg, width, height, scale) {
  return new Promise((resolve, reject) => {
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const img = new Image();
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(width * scale));
        canvas.height = Math.max(1, Math.round(height * scale));
        const g = canvas.getContext('2d');
        g.drawImage(img, 0, 0, canvas.width, canvas.height);
        URL.revokeObjectURL(url);
        canvas.toBlob(async (out) => {
          if (!out) { reject(new Error('PNG encoding failed')); return; }
          resolve(new Uint8Array(await out.arrayBuffer()));
        }, 'image/png');
      } catch (err) {
        URL.revokeObjectURL(url);
        reject(err);
      }
    };
    img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Could not rasterise the SVG')); };
    img.src = url;
  });
}

/** Width and height (CSS px) of an SVG document: its width/height, else its viewBox. */
function svgSize(text) {
  const tag = (String(text).match(/<svg\b[^>]*>/) || [''])[0];
  const attr = (name) => { const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*["']([^"']*)["']`)); return m ? m[1].trim() : null; };
  const px = (v) => (v != null && /^[\d.]+(px)?$/.test(v) ? parseFloat(v) : NaN);
  let width = px(attr('width'));
  let height = px(attr('height'));
  const vb = (attr('viewBox') || '').split(/[\s,]+/).map(Number);
  if (vb.length === 4 && vb[2] > 0 && vb[3] > 0) {
    if (!(width > 0) && !(height > 0)) { width = vb[2]; height = vb[3]; }
    else if (!(width > 0)) width = height * vb[2] / vb[3];
    else if (!(height > 0)) height = width * vb[3] / vb[2];
  }
  return width > 0 && height > 0 ? { width, height } : null;
}

/**
 * PNG of a saved SVG file at `scale`. A figure's source goes along, so the PNG
 * can be edited with Figure Suite as well.
 */
async function svgFileToPng(bytes, scale) {
  const u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  const text = new TextDecoder().decode(u8);
  const size = svgSize(text);
  if (!size) throw new Error('this SVG has no width, height or viewBox');
  const k = Math.max(1, num(scale, 2));
  let png = await svgToPng(text, size.width, size.height, k);
  const source = extractSource(u8, 'svg');
  if (source != null) png = pngWithSource(png, source, k);
  return { bytes: png, width: size.width, height: size.height, ext: 'png', scale: k };
}

/** Bytes for a format: { bytes, width (CSS px), height, ext }. */
async function exportFigure(source, format, settings) {
  const res = renderFigure(source, settings, { embedSource: format === 'svg' && settings.embedSource !== false });
  if (format === 'svg') {
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n${res.svg}`;
    return { bytes: new TextEncoder().encode(xml), width: res.width, height: res.height, ext: 'svg', scale: 1, errors: res.errors, svg: res.svg };
  }
  const scale = Math.max(1, num(settings.pngScale, 2));
  let png = await svgToPng(res.svg, res.width, res.height, scale);
  if (settings.embedSource !== false) png = pngWithSource(png, source, scale);
  return { bytes: png, width: res.width, height: res.height, ext: 'png', scale, errors: res.errors, svg: res.svg };
}

async function copyPng(bytes) {
  try {
    const item = new ClipboardItem({ 'image/png': new Blob([bytes], { type: 'image/png' }) });
    await navigator.clipboard.write([item]);
    return;
  } catch (err) {
    // Electron fallback
    const electron = require('electron');
    const image = electron.nativeImage.createFromBuffer(Buffer.from(bytes));
    electron.clipboard.writeImage(image);
  }
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (err) {
    require('electron').clipboard.writeText(text);
  }
}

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

/*
 * Figure Suite — the completion popup of the source editor (see complete.js).
 */

class SourceSuggest {
  /** `lang` is a function: 'en' or 'zh' for the notes. */
  constructor(textarea, lang) {
    this.ta = textarea;
    this.lang = lang;
    this.hit = null;
    this.index = 0;
    this.moved = false;
    this.el = textarea.parentElement.createDiv({ cls: 'fs-suggest', attr: { role: 'listbox' } });
    this.el.hide();
    textarea.addEventListener('input', (e) => {
      if (e.isComposing) return;
      // deleting narrows an open list but never opens one
      const typed = !e.inputType || e.inputType === 'insertText' || e.inputType === 'insertFromComposition';
      if (typed || this.hit) this.update(); else this.hide();
    });
    // some input methods send their last input event before the composition ends
    textarea.addEventListener('compositionend', () => this.update());
    textarea.addEventListener('blur', () => this.hide());
    textarea.addEventListener('scroll', () => this.hide());
    textarea.addEventListener('pointerdown', () => this.hide());
  }

  hide() {
    this.hit = null;
    this.el.hide();
  }

  update(explicit = false) {
    const { ta } = this;
    const hit = ta.selectionStart === ta.selectionEnd
      ? completionsAt(ta.value, ta.selectionStart, { lang: this.lang(), explicit }) : null;
    if (!hit) { this.hide(); return; }
    this.hit = hit;
    this.index = 0;
    this.moved = explicit;
    this.draw();
  }

  draw() {
    const { el, hit } = this;
    el.empty();
    this.rows = hit.items.map((it, k) => {
      const row = el.createDiv({ cls: 'fs-suggest-row', attr: { role: 'option' } });
      if (it.color) {
        const dot = row.createSpan('fs-swatch');
        dot.setCssProps({ '--fs-swatch': it.color === 'none' ? 'transparent' : it.color });
      }
      row.createSpan({ cls: 'fs-suggest-word', text: it.label });
      if (it.note) row.createSpan({ cls: 'fs-suggest-note', text: it.note });
      // pointerdown: a click would take the focus from the text first
      row.addEventListener('pointerdown', (e) => { e.preventDefault(); this.accept(k); });
      row.addEventListener('mousedown', (e) => e.preventDefault());
      return row;
    });
    el.show();
    this.mark();
    this.place();
  }

  mark() {
    // the first row stands out only when Enter would take it
    const strong = this.moved || this.hit.sure;
    this.rows.forEach((r, k) => {
      r.toggleClass('is-selected', k === this.index && strong);
      r.toggleClass('is-first', k === this.index && !strong);
    });
    this.rows[this.index].scrollIntoView({ block: 'nearest' });
  }

  /** Below the word being typed, or above it near the bottom edge. */
  place() {
    const { ta, el, hit } = this;
    const css = getComputedStyle(ta);
    const lineHeight = parseFloat(css.lineHeight) || 20;
    const before = ta.value.slice(0, hit.from);
    const row = before.split('\n').length - 1;
    // the width of the text before the word (wide characters, tabs)
    const probe = ta.parentElement.createDiv({ cls: 'fs-source fs-probe', text: before.slice(before.lastIndexOf('\n') + 1) });
    const x = ta.offsetLeft + parseFloat(css.paddingLeft) + probe.getBoundingClientRect().width - ta.scrollLeft;
    probe.remove();
    const top = ta.offsetTop + parseFloat(css.paddingTop) + row * lineHeight - ta.scrollTop;
    const h = el.offsetHeight;
    const below = top + lineHeight + 4;
    const fits = below + h <= ta.offsetTop + ta.offsetHeight || top - h - 2 < 0;
    el.setCssProps({
      '--fs-x': `${Math.max(0, Math.min(x, ta.parentElement.clientWidth - el.offsetWidth - 4))}px`,
      '--fs-y': `${fits ? below : top - h - 2}px`,
    });
  }

  accept(k) {
    const { hit, ta } = this;
    const it = hit.items[k];
    this.hide();
    ta.focus();
    ta.setSelectionRange(hit.from, hit.to);
    document.execCommand('insertText', false, it.text);
    // `grid=` goes on with its values
    if (it.text.endsWith('=')) this.update(true);
    else this.hide();
  }

  /** True when the popup used the key. */
  key(e) {
    if (e.ctrlKey && e.code === 'Space') { this.update(true); return true; }
    if (!this.hit) return false;
    if (e.metaKey || e.ctrlKey || e.altKey) { this.hide(); return false; }
    switch (e.key) {
      case 'ArrowDown':
      case 'ArrowUp': {
        const n = this.rows.length;
        if (this.moved || this.hit.sure || e.key === 'ArrowUp') this.index = (this.index + (e.key === 'ArrowDown' ? 1 : n - 1)) % n;
        this.moved = true;
        this.mark();
        return true;
      }
      case 'Tab':
        if (e.shiftKey) return false;
        this.accept(this.index);
        return true;
      case 'Enter':
        if (e.shiftKey || !(this.moved || this.hit.sure)) { this.hide(); return false; }
        this.accept(this.index);
        return true;
      case 'ArrowLeft': case 'ArrowRight': case 'Home': case 'End': case 'PageUp': case 'PageDown':
        this.hide();
        return false;
      default:
        return false;
    }
  }
}

/*
 * Figure Suite — the drawing panel: source editor, live preview, exports.
 */

class TemplatePicker extends FuzzySuggestModal {
  constructor(app, onPick) {
    super(app);
    this.onPick = onPick;
    this.append = false;
    this.setPlaceholder(T('Pick a template…'));
    this.setInstructions([
      { command: '↵', purpose: T('replace the source (undo with Mod+Z)') },
      { command: 'shift ↵', purpose: T('append as another block') },
    ]);
    this.scope.register(['Shift'], 'Enter', (evt) => {
      this.append = true;
      if (this.chooser && this.chooser.useSelectedItem) this.chooser.useSelectedItem(evt);
      return false;
    });
  }

  getItems() { return TEMPLATES; }

  getItemText(t) { return `${T(t.group)} › ${T(t.name)}`; }

  onChooseItem(t, evt) { this.onPick(t, this.append || !!(evt && evt.shiftKey)); }
}

/** The drafts kept from earlier: newest first. */
class DraftPicker extends FuzzySuggestModal {
  constructor(app, drafts, onPick) {
    super(app);
    this.drafts = drafts;
    this.onPick = onPick;
    this.emptyStateText = T('No earlier drafts.');
    this.setPlaceholder(T('Go back to an earlier draft…'));
    this.setInstructions([{ command: '↵', purpose: T('replace the source (undo with Mod+Z)') }]);
  }

  getItems() { return this.drafts; }

  getItemText(d) { return d.text.split('\n').map((l) => l.trim()).filter(Boolean).join(' · ').slice(0, 300); }

  renderSuggestion(match, el) {
    const d = match.item;
    el.addClass('fs-draft');
    el.createDiv({ cls: 'fs-draft-text', text: this.getItemText(d) });
    el.createDiv({ cls: 'fs-draft-time', text: window.moment(d.time).fromNow() });
  }

  onChooseItem(d) { this.onPick(d); }
}

/** Colours offered for a clicked shape; others can be typed in the source. */
const PICK_COLORS = ['white', 'light', 'shade', 'gray', 'dark', 'black', 'red', 'pink', 'orange', 'yellow', 'green', 'lightgreen', 'blue', 'lightblue', 'purple'].filter((c) => COLORS[c]);

/** Append text with `code` spans to el. */
function richText(el, text) {
  String(text).split('`').forEach((part, k) => {
    if (!part) return;
    if (k % 2) el.createEl('code', { text: part });
    else el.appendText(part);
  });
}

class FigureModal extends Modal {
  /**
   * opts: { source, target: { editor, file } | null, editing: { file } | null }
   */
  constructor(plugin, opts = {}) {
    super(plugin.app);
    this.plugin = plugin;
    this.target = opts.target || null;
    this.editing = opts.editing || null;
    this.initial = opts.source ?? '';
    this.restored = !!opts.restored;
    this.zoom = 1;
    this.result = null;
    this.dirty = false;
    this.finished = false;
    // Obsidian sees Escape before the page does, and its own handler closes the panel: a
    // scope of our own lets Escape first close what is open inside.
    const outer = this.scope;
    this.scope = new Scope(outer && outer.parent);
    if (this.scope.setTabFocusContainerEl) this.scope.setTabFocusContainerEl(this.containerEl);
    this.scope.register([], 'Escape', (event) => {
      if (event.isComposing) return undefined; // the input method's
      if (!this.escapeInside()) this.close();
      return false;
    });
  }

  /** Escape: close the innermost thing that is open. False when only the panel is left. */
  escapeInside() {
    const { activeElement } = activeDocument;
    if (this.confirming) this.keepEditing();
    else if (this.suggest.hit) this.suggest.hide();
    else if (this.pick) {
      this.closePick();
      this.textarea.focus();
    } else if (this.helpEl.isShown() && this.helpEl.contains(activeElement)) {
      if (this.helpSearch.value) this.clearHelpSearch(); else this.toggleHelp();
    } else return false;
    return true;
  }

  get settings() { return this.plugin.settings; }

  onOpen() {
    const { modalEl, contentEl } = this;
    modalEl.addClass('fs-modal');
    contentEl.empty();
    this.titleEl.setText(T(this.editing ? `Edit figure — ${this.editing.file.name}` : this.restored ? 'New figure (draft restored)' : 'New figure'));

    // toolbar
    const bar = contentEl.createDiv('fs-toolbar');
    this.button(bar, 'layout-template', T('Templates'), () => new TemplatePicker(this.app, (t, append) => this.insertTemplate(t, append)).open());
    this.button(bar, 'file-plus', T('New (clear)'), () => {
      this.plugin.keepDraft(this.textarea.value);
      this.setSource('', true);
    });
    this.button(bar, 'history', T('Earlier drafts'), () => {
      // the text on screen is not an earlier one
      const drafts = this.settings.drafts.filter((d) => d.text !== this.textarea.value);
      new DraftPicker(this.app, drafts, (d) => {
        this.plugin.keepDraft(this.textarea.value);
        this.replaceAll(d.text);
      }).open();
    });
    this.helpBtn = this.button(bar, 'circle-help', T('Syntax help'), () => this.toggleHelp());
    bar.createDiv('fs-spacer');
    this.button(bar, 'zoom-out', T('Zoom out'), () => this.setZoom(this.zoom / 1.25));
    this.zoomLabel = bar.createEl('button', { cls: 'fs-zoom-label', text: '100%', attr: { 'aria-label': T('Reset zoom') } });
    this.zoomLabel.onclick = () => this.setZoom(1);
    this.button(bar, 'zoom-in', T('Zoom in'), () => this.setZoom(this.zoom * 1.25));
    this.button(bar, 'maximize', T('Fit'), () => this.fit());

    // main area
    const main = contentEl.createDiv('fs-main');
    const left = main.createDiv('fs-left');
    this.textarea = left.createEl('textarea', {
      cls: 'fs-source',
      attr: {
        spellcheck: 'false',
        autocapitalize: 'off',
        autocomplete: 'off',
        placeholder: T('Pick a template (first toolbar button), or type e.g.\n\ntree\n  15\n    6\n    18\n\narray A\n  5 2 4 6 1 3\n  shade: 2'),
      },
    });
    this.errorsEl = left.createDiv('fs-errors');
    const right = main.createDiv('fs-right');
    this.previewEl = right.createDiv('fs-preview');
    if (this.settings.background === 'transparent') this.previewEl.addClass('fs-transparent');
    this.paper = this.previewEl.createDiv('fs-paper');
    // The drawing has a shadow root: theme rules like `svg * { rx: 0 }` (meant for icons) stay out,
    // and the browser need not match thousands of theme rules against every glyph of a big figure.
    this.canvas = this.paper.createDiv('fs-canvas').attachShadow({ mode: 'open' });
    this.statusEl = right.createDiv('fs-status');
    this.noteEl = right.createDiv('fs-note');
    this.noteEl.hide();
    this.isShown = true;
    this.helpEl = main.createDiv('fs-help');
    this.helpEl.hide();

    // footer
    const foot = contentEl.createDiv('fs-footer');
    const nameWrap = foot.createDiv('fs-name');
    this.nameInput = nameWrap.createEl('input', { type: 'text', cls: 'fs-name-input' });
    this.nameInput.value = this.editing ? this.editing.file.basename : this.defaultName();
    this.extLabel = nameWrap.createSpan({ cls: 'fs-ext' });
    if (this.editing) this.nameInput.disabled = true;
    this.formatSel = foot.createEl('select', { cls: 'dropdown' });
    [['png', 'PNG'], ['svg', 'SVG']].forEach(([v, t]) => this.formatSel.createEl('option', { value: v, text: t }));
    this.formatSel.value = this.editing ? this.editing.file.extension : this.settings.format;
    if (this.editing) this.formatSel.disabled = true;
    this.scaleSel = foot.createEl('select', { cls: 'dropdown' });
    [1, 2, 3, 4].forEach((v) => this.scaleSel.createEl('option', { value: String(v), text: `${v}×` }));
    const scale = this.editing && this.editing.scale ? Math.min(4, Math.max(1, this.editing.scale)) : this.settings.pngScale;
    this.scaleSel.value = String(scale);
    const syncFormat = () => {
      this.extLabel.setText(`.${this.formatSel.value}`);
      this.scaleSel.toggle(this.formatSel.value === 'png');
    };
    this.formatSel.onchange = syncFormat;
    syncFormat();
    foot.createDiv('fs-spacer');
    this.textBtn(foot, T('Copy PNG'), () => this.copy('png'));
    this.textBtn(foot, T('Copy SVG'), () => this.copy('svg'));
    const canInsert = this.editing || (this.target && this.target.editor);
    // without an editor the primary button already saves (and copies the link)
    if (!this.editing && canInsert) this.textBtn(foot, T('Save file'), () => this.save(false));
    this.primary = this.textBtn(foot, T(this.editing ? 'Update' : canInsert ? 'Insert' : 'Save & copy link'), () => (this.editing ? this.update() : this.save(!!canInsert)), true);
    this.primary.setAttr('aria-label', 'Mod+Enter');

    this.suggest = new SourceSuggest(this.textarea, () => this.noteLanguage());
    this.wireEditor();
    this.wirePreviewDrag();
    this.textarea.value = this.initial;
    this.render();
    setTimeout(() => this.textarea.focus(), 30);
    // fit once the modal has its final size
    this.resizeObs = new ResizeObserver(() => {
      if (this.userZoomed || !this.previewEl.clientWidth) return;
      this.fit(true);
    });
    this.resizeObs.observe(this.previewEl);
  }

  /* ---------- small UI helpers ---------- */

  button(parent, icon, label, onClick) {
    const b = parent.createEl('button', { cls: 'clickable-icon fs-icon-btn', attr: { 'aria-label': label } });
    setIcon(b, icon);
    if (!b.querySelector('svg')) b.setText(label); // icon name unknown to this Obsidian build
    b.onclick = onClick;
    return b;
  }

  textBtn(parent, text, onClick, cta = false) {
    const b = parent.createEl('button', { text, cls: cta ? 'mod-cta' : '' });
    b.onclick = async () => {
      if (b.disabled) return;
      b.disabled = true;
      try { await onClick(); } catch (err) { console.error(err); new Notice(T(`Figure Suite: ${err.message || err}`)); } finally { b.disabled = false; }
    };
    return b;
  }

  defaultName() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, '0');
    return `${this.settings.prefix || 'figure'}-${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`;
  }

  toggleHelp() {
    const show = !this.helpEl.isShown();
    if (show && !this.helpEl.childElementCount) this.buildHelp();
    this.helpEl.toggle(show);
    this.helpBtn.toggleClass('is-active', show);
    if (!show) this.textarea.focus();
    else if (this.helpSearch) this.helpSearch.focus();
  }

  /** Language of the syntax reference and of the completion notes. */
  noteLanguage() {
    const pref = this.settings.helpLanguage;
    return pref === 'en' || pref === 'zh' ? pref : uiLanguage();
  }

  /** The syntax reference: section links, search, and examples that can be inserted. */
  buildHelp() {
    const el = this.helpEl;
    el.empty();
    const lang = this.noteLanguage();
    const t = (o) => o[lang] || o.en;
    const L = lang === 'zh'
      ? { search: '搜索语法…', insert: '插入', none: '没有匹配的内容。', other: 'English', inserted: '已插入到末尾' }
      : { search: 'Search the syntax…', insert: 'Insert', none: 'Nothing matches.', other: '中文', inserted: 'Added at the end' };

    const head = el.createDiv('fs-help-head');
    this.helpSearch = head.createEl('input', { type: 'search', cls: 'fs-help-search', attr: { placeholder: L.search, spellcheck: 'false' } });
    const langBtn = head.createEl('button', { text: L.other, cls: 'fs-help-lang', attr: { 'aria-label': T('Language of this reference') } });
    langBtn.onclick = async () => {
      this.settings.helpLanguage = lang === 'zh' ? 'en' : 'zh';
      await this.plugin.saveSettings();
      this.buildHelp();
    };
    const close = head.createEl('button', { cls: 'fs-help-close clickable-icon', attr: { 'aria-label': T('Close') } });
    setIcon(close, 'x');
    if (!close.querySelector('svg')) close.setText('×');
    close.onclick = () => this.toggleHelp();

    const nav = el.createDiv('fs-help-nav');
    const body = el.createDiv('fs-help-body');
    const empty = body.createDiv({ cls: 'fs-help-empty', text: L.none });
    empty.hide();
    const sections = [];
    for (const sec of HELP) {
      const secEl = body.createDiv({ cls: 'fs-help-section' });
      secEl.createEl('h4', { text: t(sec.title) });
      const link = nav.createEl('button', { text: t(sec.title), cls: 'fs-help-chip' });
      link.onclick = () => secEl.scrollIntoView({ block: 'start', behavior: 'smooth' });
      const entries = [];
      for (const it of sec.items) {
        let itemEl;
        let text;
        if (it.p) {
          itemEl = secEl.createEl('p');
          richText(itemEl, t(it.p));
          text = t(it.p);
        } else if (it.ref) {
          itemEl = secEl.createDiv('fs-help-ref');
          const rows = [];
          for (const [syntax, desc] of it.ref) {
            const row = itemEl.createDiv('fs-help-row');
            row.createEl('code', { text: syntax, cls: 'fs-help-syntax' });
            richText(row.createDiv('fs-help-desc'), t(desc));
            rows.push({ el: row, text: `${syntax} ${t(desc)}`.toLowerCase() });
          }
          entries.push({ el: itemEl, rows });
          continue;
        } else if (it.ex) {
          itemEl = secEl.createDiv('fs-help-example');
          const bar = itemEl.createDiv('fs-help-example-bar');
          bar.createSpan({ text: t(it.note), cls: 'fs-help-note' });
          const ins = bar.createEl('button', { text: L.insert, cls: 'fs-help-insert' });
          ins.onclick = () => {
            this.insertTemplate({ source: it.ex }, true);
            new Notice(L.inserted);
          };
          itemEl.createEl('pre', { text: it.ex });
          text = `${t(it.note)} ${it.ex}`;
        }
        entries.push({ el: itemEl, text: String(text).toLowerCase() });
      }
      sections.push({ el: secEl, link, title: t(sec.title).toLowerCase(), entries });
    }

    const filter = () => {
      const q = this.helpSearch.value.trim().toLowerCase();
      let any = false;
      for (const sec of sections) {
        let hit = false;
        const all = !q || sec.title.includes(q);
        for (const e of sec.entries) {
          if (e.rows) {
            let rowHit = false;
            for (const r of e.rows) { const ok = all || r.text.includes(q); r.el.toggle(ok); rowHit = rowHit || ok; }
            e.el.toggle(rowHit);
            hit = hit || rowHit;
          } else {
            const ok = all || e.text.includes(q);
            e.el.toggle(ok);
            hit = hit || ok;
          }
        }
        sec.el.toggle(hit);
        sec.link.toggleClass('is-dim', !hit);
        any = any || hit;
      }
      empty.toggle(!any);
    };
    this.helpSearch.addEventListener('input', filter);
    this.clearHelpSearch = () => { this.helpSearch.value = ''; filter(); };
  }

  /* ---------- source editing ---------- */

  setSource(text, undoable) {
    const ta = this.textarea;
    if (undoable) {
      ta.focus();
      ta.select();
      const ok = text ? document.execCommand('insertText', false, text) : document.execCommand('delete');
      if (!ok) ta.value = text;
    } else ta.value = text;
    this.onInput();
  }

  /** A line below the preview from the plugin that opened the panel, with an optional button. */
  setNote(text, action) {
    if (!this.isShown) return;
    this.noteEl.empty();
    this.noteEl.toggle(!!text);
    if (!text) return;
    this.noteEl.createSpan({ text });
    if (action) this.noteEl.createEl('button', { text: action.label }).onclick = action.run;
  }

  /** A better source arrived: take it if the text is untouched (undo brings the old one back), else offer it. */
  propose(source, text) {
    if (!this.isShown || this.finished) return false;
    const before = this.textarea.value;
    const apply = () => {
      this.setSource(source, true);
      window.clearTimeout(this.timer);
      this.render();
    };
    if (!this.dirty && before === this.initial && !this.confirming && !this.drag) {
      apply();
      this.initial = this.textarea.value;
      this.dirty = false;
      this.setNote(text, { label: T('Undo'), run: () => { this.setSource(before, true); this.setNote(''); } });
    } else this.setNote(text, { label: T('Use it'), run: () => { apply(); this.setNote(''); } });
    return true;
  }

  insertTemplate(t, append) {
    const cur = this.textarea.value;
    const next = append && cur.trim() ? `${cur.replace(/\s+$/, '')}\n\n${t.source}\n` : `${t.source}\n`;
    if (!append) this.plugin.keepDraft(cur);
    this.replaceAll(next);
  }

  /** Another figure altogether (undo brings the old one back). */
  replaceAll(text) {
    this.setSource(text, true);
    this.userZoomed = false;
    window.clearTimeout(this.timer);
    this.render();
    this.fit(true);
    if (!this.editing) this.plugin.saveDraft(text);
  }

  onInput() {
    this.closePick(); // lines may have moved
    this.dirty = true;
    window.clearTimeout(this.timer);
    this.timer = window.setTimeout(() => {
      this.render();
      if (this.editing) return;
      const text = this.textarea.value;
      // everything deleted: the figure that was there stays among the drafts
      if (!text.trim()) this.plugin.keepDraft(this.settings.draft);
      this.plugin.saveDraft(text);
    }, 90);
  }

  wireEditor() {
    const ta = this.textarea;
    ta.addEventListener('input', () => this.onInput());
    ta.addEventListener('keydown', (e) => {
      if (e.isComposing || e.keyCode === 229) return; // Enter / Tab belong to the input method
      if (this.suggest.key(e)) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      const mod = e.metaKey || e.ctrlKey;
      if (mod && e.key === 'Enter') {
        e.preventDefault();
        this.primary.click();
        return;
      }
      if (e.key === 'Tab') {
        e.preventDefault();
        this.indent(e.shiftKey ? -1 : 1);
        return;
      }
      if (mod && (e.key === '/' || e.code === 'Slash')) {
        e.preventDefault();
        this.toggleComment();
        return;
      }
      if (e.key === 'Enter' && !mod && !e.shiftKey && !e.altKey) {
        e.preventDefault();
        const before = ta.value.slice(0, ta.selectionStart);
        const line = before.slice(before.lastIndexOf('\n') + 1);
        let indent = (line.match(/^[ \t]*/) || [''])[0];
        const head = line.trim().split(/\s+/)[0];
        if (!indent && BLOCK_KINDS.includes(head) && !['arrow', 'text', 'space'].includes(head)) indent = '  ';
        document.execCommand('insertText', false, `\n${indent}`);
        this.suggest.hide();
      }
    });
  }

  /** Indent / dedent the selected lines (or insert spaces at the caret). */
  indent(dir) {
    const ta = this.textarea;
    const v = ta.value;
    const s = ta.selectionStart;
    const e = ta.selectionEnd;
    const lineStart = v.lastIndexOf('\n', s - 1) + 1;
    if (dir > 0 && s === e) { document.execCommand('insertText', false, '  '); this.suggest.hide(); return; }
    const lineEnd = v.indexOf('\n', e - (e > s && v[e - 1] === '\n' ? 1 : 0));
    const end = lineEnd < 0 ? v.length : lineEnd;
    const block = v.slice(lineStart, end);
    const changed = block.split('\n').map((l) => (dir > 0 ? `  ${l}` : l.replace(/^( {1,2}|\t)/, ''))).join('\n');
    ta.setSelectionRange(lineStart, end);
    document.execCommand('insertText', false, changed);
    ta.setSelectionRange(lineStart, lineStart + changed.length);
  }

  /** Mod+/: comment out the selected lines with `//`, or uncomment them. */
  toggleComment() {
    const ta = this.textarea;
    const v = ta.value;
    const s = ta.selectionStart;
    const e = ta.selectionEnd;
    const lineStart = v.lastIndexOf('\n', s - 1) + 1;
    const lineEnd = v.indexOf('\n', e - (e > s && v[e - 1] === '\n' ? 1 : 0));
    const end = lineEnd < 0 ? v.length : lineEnd;
    const lines = v.slice(lineStart, end).split('\n');
    const filled = lines.filter((l) => l.trim());
    const allCommented = filled.length && filled.every((l) => /^\s*\/\//.test(l));
    const changed = lines.map((l) => {
      if (!l.trim()) return l;
      if (allCommented) return l.replace(/^(\s*)\/\/ ?/, '$1');
      const m = l.match(/^\s*/)[0];
      return `${m}// ${l.slice(m.length)}`;
    }).join('\n');
    ta.setSelectionRange(lineStart, end);
    document.execCommand('insertText', false, changed);
    ta.setSelectionRange(lineStart, lineStart + changed.length);
  }

  gotoLine(n) {
    const ta = this.textarea;
    const lines = ta.value.split('\n');
    let pos = 0;
    for (let i = 0; i < n - 1 && i < lines.length; i++) pos += lines[i].length + 1;
    ta.focus();
    ta.setSelectionRange(pos, pos + (lines[n - 1] || '').length);
    const lh = parseFloat(getComputedStyle(ta).lineHeight) || 18;
    ta.scrollTop = Math.max(0, (n - 4) * lh);
  }

  /* ---------- preview ---------- */

  render() {
    let res;
    try {
      res = renderFigure(this.textarea.value, this.plugin.renderSettings());
    } catch (err) {
      console.error(err);
      this.errorsEl.empty();
      this.errorsEl.createDiv({ cls: 'fs-error', text: T(`Internal error: ${err.message}`) });
      return;
    }
    this.result = res;
    this.paper.querySelector('.fs-empty')?.remove();
    if (res.empty) {
      this.canvas.replaceChildren();
      this.drawn = null;
      this.paper.addClass('is-empty');
      this.paper.createDiv({ cls: 'fs-empty', text: T('Type a block (array, table, tree, graph, list, chains…) or pick a template.') });
    } else {
      this.paper.removeClass('is-empty');
      if (res.svg !== this.drawn) { // a comment or a blank line changes nothing
        const doc = new DOMParser().parseFromString(res.svg, 'image/svg+xml');
        const svg = document.importNode(doc.documentElement, true);
        svg.setAttribute('display', 'block');
        this.canvas.replaceChildren(svg);
        this.svgEl = svg;
        this.drawn = res.svg;
      }
      if (!this.userZoomed && !this.drag) this.fit(true); else this.applyZoom();
    }
    this.errorsEl.empty();
    for (const err of res.errors) {
      const row = this.errorsEl.createDiv({ cls: err.warn ? 'fs-error is-warn' : 'fs-error' });
      row.createSpan({ cls: 'fs-error-line', text: T(`Line ${err.line}`) });
      row.createSpan({ text: ` ${T(err.msg)}` });
      row.onclick = () => this.gotoLine(err.line);
    }
    this.statusEl.setText(res.empty ? '' : `${res.width} × ${res.height} px${res.picks.length ? T(' · click a shape to edit it') : ''}${res.hits.length ? T(' · drag graph nodes to move them') : ''}`);
  }

  applyZoom() {
    if (!this.svgEl || !this.result) return;
    this.svgEl.setAttribute('width', String(this.result.width * this.zoom));
    this.svgEl.setAttribute('height', String(this.result.height * this.zoom));
    this.zoomLabel.setText(`${Math.round(this.zoom * 100)}%`);
    this.placePick();
  }

  setZoom(z, user = true) {
    if (user) this.userZoomed = true;
    this.zoom = Math.min(6, Math.max(0.2, z));
    this.applyZoom();
  }

  /** Fit to the pane (only shrinking/enlarging up to 2× when `soft`). */
  fit(soft) {
    if (!this.result || this.result.empty) return;
    const box = this.previewEl.getBoundingClientRect();
    if (!box.width) return;
    const z = Math.min((box.width - 48) / this.result.width, (box.height - 48) / this.result.height);
    this.setZoom(soft ? Math.min(2, Math.max(0.3, z)) : z, !soft);
  }

  wirePreviewDrag() {
    const el = this.previewEl;
    const toSvg = (e) => {
      const rect = this.svgEl.getBoundingClientRect();
      const k = this.result.width / rect.width;
      return [(e.clientX - rect.left) * k, (e.clientY - rect.top) * k];
    };
    const hitAt = (e) => {
      if (!this.svgEl || !this.result) return null;
      const [x, y] = toSvg(e);
      let best = null;
      for (const h of this.result.hits) {
        const d = Math.hypot(h.x - x, h.y - y);
        if (d <= h.r + 3 && (!best || d < best.d)) best = { h, d };
      }
      return best && best.h;
    };
    el.addEventListener('pointermove', (e) => {
      if (this.drag) return;
      const drag = !!hitAt(e);
      el.toggleClass('fs-can-drag', drag);
      el.toggleClass('fs-can-pick', !drag && this.hasFigure() && !!pickAt(this.result.picks, ...toSvg(e)));
    });
    // a click on a shape: its line in the source, its label and its colour
    let press = null;
    el.addEventListener('pointerdown', (e) => { press = e.button === 0 ? [e.clientX, e.clientY] : null; });
    el.addEventListener('pointerup', (e) => {
      if (!press || Math.hypot(e.clientX - press[0], e.clientY - press[1]) > 3) return;
      press = null;
      if (e.target.closest('.fs-pick') || !this.hasFigure() || (this.drag && this.drag.moved)) return;
      // the text may be newer than the drawing
      window.clearTimeout(this.timer);
      this.render();
      const pick = this.hasFigure() && pickAt(this.result.picks, ...toSvg(e));
      if (pick) this.openPick(pick); else this.closePick();
    });
    el.addEventListener('dblclick', (e) => {
      if (this.pickInput && !e.target.closest('.fs-pick')) { this.pickInput.focus(); this.pickInput.select(); }
    });
    el.addEventListener('scroll', () => this.placePick());
    el.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || e.target.closest('.fs-pick')) return;
      const hit = hitAt(e);
      if (!hit) return;
      e.preventDefault();
      el.setPointerCapture(e.pointerId);
      // measure the move from the pointer delta: the paper re-centres as the figure grows
      const k = this.result.width / this.svgEl.getBoundingClientRect().width;
      const base = new Map(this.result.hits.filter((h) => h.block === hit.block).map((h) => [h.id, [h.ux, h.uy]]));
      this.drag = { hit, cx: e.clientX, cy: e.clientY, k, base, source: this.textarea.value, moved: false, block: hit.block };
      el.addClass('fs-dragging');
    });
    el.addEventListener('pointermove', (e) => {
      const d = this.drag;
      if (!d) return;
      if (!d.moved && Math.hypot(e.clientX - d.cx, e.clientY - d.cy) <= 3) return; // still a click
      this.closePick();
      let ux = d.hit.ux + ((e.clientX - d.cx) * d.k) / d.hit.unit;
      let uy = d.hit.uy - ((e.clientY - d.cy) * d.k) / d.hit.unit;
      if (!e.altKey) { ux = Math.round(ux * 10) / 10; uy = Math.round(uy * 10) / 10; }
      const pos = new Map(d.base);
      pos.set(d.hit.id, [ux, uy]);
      d.next = setGraphPositions(d.source, d.block, pos);
      d.moved = true;
      this.textarea.value = d.next;
      this.render();
    });
    const end = () => {
      const d = this.drag;
      if (!d) return;
      this.drag = null;
      el.removeClass('fs-dragging');
      if (!d.moved || d.next === d.source) return;
      // one undo step for the whole drag
      this.textarea.value = d.source;
      this.setSource(d.next, true);
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('wheel', (e) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      this.setZoom(this.zoom * (e.deltaY < 0 ? 1.1 : 1 / 1.1));
    }, { passive: false });
  }

  /* ---------- editing a clicked shape ---------- */

  hasFigure() { return !!(this.svgEl && this.result && !this.result.empty); }

  /** Select the shape's source and show its label and colours next to it. */
  openPick(pick) {
    this.closePick();
    const now = readPick(this.textarea.value, pick);
    if (!now) return;
    this.selectSource(now.from, now.to, pick.line);
    this.pick = pick;
    if (now.text !== undefined || now.color !== undefined) this.buildPick(now);
    this.markPick();
  }

  closePick() {
    this.pick = null;
    this.pickInput = null;
    if (this.pickEl) this.pickEl.remove();
    this.pickEl = null;
    if (this.markEl) this.markEl.remove();
    this.markEl = null;
  }

  buildPick(now) {
    const box = this.previewEl.createDiv('fs-pick');
    this.pickEl = box;
    if (now.text !== undefined) {
      const input = box.createEl('input', { type: 'text', cls: 'fs-pick-text', attr: { spellcheck: 'false', 'aria-label': T('Label') } });
      input.value = now.text;
      this.pickInput = input;
      input.addEventListener('keydown', (e) => {
        if (e.isComposing || e.keyCode === 229) return;
        if (e.key !== 'Enter') return;
        e.preventDefault();
        e.stopPropagation();
        this.applyPick({ text: input.value }, true);
      });
      input.addEventListener('change', () => this.applyPick({ text: input.value }));
    }
    if (now.color !== undefined) {
      const row = box.createDiv('fs-pick-colors');
      const add = (name, label) => {
        const b = row.createEl('button', { cls: 'fs-swatch-btn', attr: { 'aria-label': label, 'aria-pressed': String((now.color || null) === name) } });
        if (name) b.createSpan('fs-swatch').setCssProps({ '--fs-swatch': COLORS[name].fill });
        else setIcon(b, 'ban');
        b.toggleClass('is-active', (now.color || null) === name);
        // keep the text field's focus, so that its `change` does not come in between
        b.addEventListener('pointerdown', (e) => e.preventDefault());
        b.onclick = () => {
          if (this.pickInput && this.pickInput.value !== now.text) this.applyPick({ text: this.pickInput.value });
          this.applyPick({ color: name });
        };
      };
      add(null, T('Default colour'));
      PICK_COLORS.forEach((c) => add(c, c));
    }
  }

  /** Change the source, draw again and stay on the same shape. */
  applyPick(change, close = false) {
    const { pick } = this;
    if (!pick || this.applying) return; // focusing the source below makes the text field report its change again
    const nth = this.result.picks.filter((p) => p.block === pick.block && p.type === pick.type).indexOf(pick);
    const before = this.textarea.value;
    const next = editPick(before, pick, change);
    const inInput = activeDocument.activeElement === this.pickInput;
    if (next !== before) {
      this.replaceSource(next);
      window.clearTimeout(this.timer);
      this.render();
      if (!this.editing) this.plugin.saveDraft(next);
    }
    const same = this.result.picks.filter((p) => p.block === pick.block && p.type === pick.type)[nth];
    if (close || !same) {
      this.closePick();
      this.textarea.focus();
      return;
    }
    this.openPick(same);
    if (inInput && this.pickInput) this.pickInput.focus();
  }

  /** Replace the changed part only: one undo step, and the rest keeps its place. */
  replaceSource(next) {
    const ta = this.textarea;
    const old = ta.value;
    this.applying = true;
    let a = 0;
    while (a < old.length && a < next.length && old[a] === next[a]) a++;
    let b = 0;
    while (b < old.length - a && b < next.length - a && old[old.length - 1 - b] === next[next.length - 1 - b]) b++;
    ta.focus();
    ta.setSelectionRange(a, old.length - b);
    const put = next.slice(a, next.length - b);
    const ok = put ? document.execCommand('insertText', false, put) : document.execCommand('delete');
    if (!ok || ta.value !== next) ta.value = next;
    this.applying = false;
    this.suggest.hide();
    this.dirty = true;
  }

  /** Outline the picked shape in the drawing. */
  markPick() {
    const p = this.pick;
    if (this.markEl) this.markEl.remove();
    this.markEl = null;
    if (!p || !this.hasFigure()) return;
    const NS = 'http://www.w3.org/2000/svg';
    const el = activeDocument.createElementNS(NS, p.path ? 'polyline' : 'rect');
    const set = (o) => Object.entries(o).forEach(([k, v]) => el.setAttribute(k, String(v)));
    if (p.path) set({ points: p.path.map((q) => q.join(',')).join(' '), fill: 'none', 'stroke-width': 7, 'stroke-opacity': 0.35 });
    else set({ x: p.cx - p.hw - 2, y: p.cy - p.hh - 2, width: p.hw * 2 + 4, height: p.hh * 2 + 4, rx: p.round ? Math.min(p.hw, p.hh) + 2 : 3, fill: 'none', 'stroke-width': 2 });
    set({ stroke: getComputedStyle(this.previewEl).getPropertyValue('--interactive-accent').trim() || '#4a7dff', 'pointer-events': 'none' });
    this.svgEl.appendChild(el);
    this.markEl = el;
    this.placePick();
  }

  /** The little editor sits under the shape, or above it near the bottom. */
  placePick() {
    const [p, box, pane] = [this.pick, this.pickEl, this.previewEl];
    if (!p || !box || !this.markEl) return;
    const shape = this.markEl.getBoundingClientRect();
    const frame = pane.getBoundingClientRect();
    const room = { w: pane.clientWidth, h: pane.clientHeight };
    const below = shape.bottom - frame.top + 8;
    const y = below + box.offsetHeight <= room.h ? below : Math.max(4, shape.top - frame.top - box.offsetHeight - 8);
    const x = Math.max(4, Math.min((shape.left + shape.right) / 2 - frame.left - box.offsetWidth / 2, room.w - box.offsetWidth - 4));
    // in the scrolled content
    box.setCssProps({ '--fs-x': `${x + pane.scrollLeft}px`, '--fs-y': `${y + pane.scrollTop}px` });
  }

  /** Select a part of the source and bring its line into view. */
  selectSource(from, to, line) {
    const ta = this.textarea;
    ta.focus();
    ta.setSelectionRange(from, to);
    const lh = parseFloat(getComputedStyle(ta).lineHeight) || 18;
    const y = (line - 1) * lh;
    if (y < ta.scrollTop + lh || y > ta.scrollTop + ta.clientHeight - 3 * lh) ta.scrollTop = Math.max(0, y - 3 * lh);
    this.suggest.hide();
  }

  /* ---------- output ---------- */

  exportSettings(format) {
    return { ...this.plugin.renderSettings(), pngScale: Number(this.scaleSel.value), embedSource: this.settings.embedSource, format };
  }

  async build(format) {
    // the preview lags behind fast typing: check the text as it is now
    window.clearTimeout(this.timer);
    this.render();
    const source = this.textarea.value;
    if (!source.trim() || (this.result && this.result.empty)) throw new Error(T('Nothing to export yet'));
    return exportFigure(source, format, this.exportSettings(format));
  }

  async copy(format) {
    const out = await this.build(format);
    if (format === 'png') await copyPng(out.bytes);
    else await copyText(new TextDecoder().decode(out.bytes));
    new Notice(T(`Copied ${format.toUpperCase()} to clipboard`));
  }

  async save(insert) {
    const format = this.formatSel.value;
    const out = await this.build(format);
    const raw = (this.nameInput.value.trim() || this.defaultName()).replace(/\.(png|svg)$/i, '').replace(/[\\/:*?"<>|#^[\]]/g, '-');
    const notePath = this.target && this.target.file ? this.target.file.path : '';
    const path = await this.app.fileManager.getAvailablePathForAttachment(`${raw}.${out.ext}`, notePath);
    const file = await this.app.vault.createBinary(path, out.bytes.buffer.slice(out.bytes.byteOffset, out.bytes.byteOffset + out.bytes.byteLength));
    const link = this.plugin.embedLink(file, notePath, out);
    if (insert && this.target && this.target.editor) {
      this.plugin.insertOnOwnLine(this.target.editor, link);
      new Notice(T(`Inserted ${file.name}`));
    } else {
      await copyText(link).catch(() => {});
      new Notice(T(`Saved ${file.path} — embed link copied`));
    }
    this.finished = true;
    this.plugin.saveDraft('');
    this.plugin.dropDraft(this.textarea.value);
    this.close();
  }

  async update() {
    const file = this.editing.file;
    const out = await this.build(file.extension);
    const oldWidth = file.extension === 'png' ? pngCssWidth(new Uint8Array(await this.app.vault.readBinary(file))) : null;
    await this.app.vault.modifyBinary(file, out.bytes.buffer.slice(out.bytes.byteOffset, out.bytes.byteOffset + out.bytes.byteLength));
    await this.plugin.refreshLinkWidths(file, oldWidth, out);
    this.plugin.refreshEmbeds(file);
    this.plugin.sourceCache.delete(file.path);
    const px = out.ext === 'png' ? T(` at ${out.scale}× (${Math.round(out.width * out.scale)}×${Math.round(out.height * out.scale)} px, shown ${Math.round(out.width)} px wide)`) : '';
    new Notice(T(`Updated ${file.name}${px}`));
    this.finished = true;
    this.close();
  }

  close() {
    if (this.dirty && !this.finished && !this.confirming && this.textarea.value.trim()) {
      this.confirming = true;
      const bar = this.contentEl.createDiv('fs-confirm');
      bar.createSpan({ text: T(this.editing ? 'Unsaved changes to this figure.' : 'Close the panel? The figure stays as a draft.') });
      const keep = bar.createEl('button', { text: T('Keep editing') });
      const leave = bar.createEl('button', { text: T(this.editing ? 'Discard' : 'Close'), cls: this.editing ? 'mod-warning' : '' });
      const save = bar.createEl('button', { text: this.primary.textContent, cls: 'mod-cta' });
      const done = () => { bar.remove(); this.confirming = false; };
      this.keepEditing = () => { done(); this.textarea.focus(); };
      keep.onclick = this.keepEditing;
      leave.onclick = () => {
        if (this.editing) this.plugin.keepDraft(this.textarea.value); // discarded by mistake?
        this.finished = !!this.editing;
        done();
        this.dirty = false;
        super.close();
      };
      save.onclick = () => { done(); this.primary.click(); };
      keep.focus();
      return;
    }
    if (this.confirming) return;
    super.close();
  }

  onClose() {
    this.isShown = false;
    window.clearTimeout(this.timer);
    if (this.resizeObs) this.resizeObs.disconnect();
    if (!this.editing && !this.finished) this.plugin.saveDraft(this.textarea.value);
    this.contentEl.empty();
  }
}

/*
 * Figure Suite — plugin entry: commands, menus, hover "Edit" buttons, settings.
 */

const DEFAULT_SETTINGS = {
  format: 'png',
  pngScale: 2,
  background: 'white',
  fontSize: 15,
  prefix: 'figure',
  embedSource: true,
  insertWidth: true,
  listFill: 'light',
  draft: '',
  drafts: [],
  helpLanguage: 'auto',
};

class FigureSuitePlugin extends Plugin {
  async onload() {
    await this.loadSettings();
    this.sourceCache = new Map(); // path → { mtime, has }

    this.addRibbonIcon('shapes', T('New figure'), () => this.openNew());
    this.addCommand({ id: 'new-figure', name: T('New figure'), callback: () => this.openNew() });
    this.addCommand({
      id: 'edit-figure-at-cursor',
      name: T('Edit figure at cursor'),
      editorCheckCallback: (checking, editor, view) => {
        const hit = this.embedAtCursor(editor, view.file);
        if (checking) return !!hit;
        if (hit) this.openEdit(hit.file);
        return true;
      },
    });

    // SVG figures can still go out as PNG (chat apps, Word, Pandoc)
    const svgAtCursor = (checking, editor, view, run) => {
      const hit = this.embedAtCursor(editor, view.file);
      const ok = !!hit && hit.file.extension === 'svg';
      if (!checking && ok) run(hit.file);
      return ok;
    };
    this.addCommand({
      id: 'copy-figure-as-png',
      name: T('Copy figure at cursor as PNG'),
      editorCheckCallback: (checking, editor, view) => svgAtCursor(checking, editor, view, (f) => this.copyAsPng(f)),
    });
    this.addCommand({
      id: 'save-figure-as-png',
      name: T('Save PNG copy of figure at cursor'),
      editorCheckCallback: (checking, editor, view) => svgAtCursor(checking, editor, view, (f) => this.savePngCopy(f)),
    });

    this.registerEvent(this.app.workspace.on('editor-menu', (menu, editor, view) => {
      const hit = this.embedAtCursor(editor, view.file);
      if (hit) {
        menu.addItem((item) => item.setTitle(T('Edit figure')).setIcon('shapes').onClick(() => this.openEdit(hit.file)));
        if (hit.file.extension === 'svg') menu.addItem((item) => item.setTitle(T('Copy figure as PNG')).setIcon('copy').onClick(() => this.copyAsPng(hit.file)));
      } else menu.addItem((item) => item.setTitle(T('Insert figure…')).setIcon('shapes').onClick(() => this.openNew()));
    }));
    // also the menu of an image in a note (right-click the picture), the file list, and links
    this.registerEvent(this.app.workspace.on('file-menu', (menu, file) => {
      if (!(file instanceof TFile) || !['png', 'svg'].includes(file.extension)) return;
      menu.addItem((item) => item.setTitle(T('Edit with Figure Suite')).setIcon('shapes').onClick(() => this.openEdit(file)));
      if (file.extension !== 'svg') return;
      menu.addItem((item) => item.setTitle(T('Copy as PNG')).setIcon('copy').onClick(() => this.copyAsPng(file)));
      menu.addItem((item) => item.setTitle(T('Save PNG copy')).setIcon('image-down').onClick(() => this.savePngCopy(file)));
    }));

    // hover "Edit" button on embedded figures (reading view and live preview)
    this.registerDomEvent(document, 'mouseover', (e) => this.decorateEmbed(e.target));
    // …and in pop-out windows
    this.registerEvent(this.app.workspace.on('window-open', (win) => {
      this.registerDomEvent(win.doc, 'mouseover', (e) => this.decorateEmbed(e.target));
    }));

    this.addSettingTab(new FigureSettingTab(this.app, this));

    /*
     * Public API for other plugins, e.g. Vision Paste's "paste image as figure":
     *   app.plugins.getPlugin('figure-suite').api
     * Bump `version` only for incompatible changes.
     */
    this.api = {
      version: 1,
      /** The syntax reference as plain text ('en' or 'zh'). */
      syntaxReference: (lang = 'en') => helpText(lang),
      /** Check a source without showing anything: resolves to [{ line, msg, warn }]. */
      check: async (source) => {
        await this.loadFonts();
        return renderFigure(String(source || ''), this.renderSettings()).errors;
      },
      /** The drawing as PNG bytes on white, its longer side at most `maxSize` pixels; null when there is nothing to draw. */
      render: async (source, { maxSize = 1200 } = {}) => {
        await this.loadFonts();
        const res = renderFigure(String(source || ''), { ...this.renderSettings(), background: '#ffffff' });
        if (res.empty) return null;
        return svgToPng(res.svg, res.width, res.height, Math.min(2, maxSize / Math.max(res.width, res.height)));
      },
      /**
       * Open the figure panel with this source; Insert puts the figure at the cursor of the active note.
       * Resolves to false, or to a handle for work that goes on while the panel is open:
       *   state()          'open', 'saved' (inserted or saved as a file) or 'closed'
       *   status(text)     a line below the preview; '' removes it
       *   propose(source, text)  put in a better source. If the user changed the text, offer it with a
       *                    button instead. Returns false when the panel is not open any more.
       */
      open: async (source) => {
        const target = this.activeTarget();
        if (!(await this.ready())) return false;
        this.keepDraft(this.settings.draft); // the new figure becomes the draft
        const modal = new FigureModal(this, { source: String(source || ''), target });
        modal.open();
        return {
          state: () => (modal.finished ? 'saved' : modal.isShown ? 'open' : 'closed'),
          status: (text) => modal.setNote(text),
          propose: (next, text) => modal.propose(String(next || ''), text),
        };
      },
    };
  }

  async loadSettings() {
    this.settings = Object.assign({}, DEFAULT_SETTINGS, await this.loadData());
    const { drafts } = this.settings;
    this.settings.drafts = (Array.isArray(drafts) ? drafts : []).filter((d) => d && typeof d.text === 'string').slice(0, DRAFT_LIMIT);
  }

  /** data.json changed on disk (sync, or edited by hand): pick it up without a reload. */
  async onExternalSettingsChange() {
    await this.loadSettings();
  }

  /* ---------- SVG → PNG ---------- */

  async pngOf(file) {
    return svgFileToPng(new Uint8Array(await this.app.vault.readBinary(file)), this.settings.pngScale);
  }

  async copyAsPng(file) {
    try {
      const out = await this.pngOf(file);
      await copyPng(out.bytes);
      new Notice(T(`Copied ${file.name} as PNG (${out.scale}×)`));
    } catch (err) {
      console.error(err);
      new Notice(T(`Could not copy ${file.name} as PNG: ${err.message || err}`));
    }
  }

  /** Save "<name>.png" next to the SVG (or "<name> 1.png", … if taken). */
  async savePngCopy(file) {
    try {
      const out = await this.pngOf(file);
      const dir = file.parent && file.parent.path !== '/' ? `${file.parent.path}/` : '';
      let path = `${dir}${file.basename}.png`;
      for (let i = 1; this.app.vault.getAbstractFileByPath(path); i++) path = `${dir}${file.basename} ${i}.png`;
      const saved = await this.app.vault.createBinary(path, out.bytes.buffer.slice(out.bytes.byteOffset, out.bytes.byteOffset + out.bytes.byteLength));
      new Notice(T(`Saved ${saved.path} (${out.scale}×)`));
    } catch (err) {
      console.error(err);
      new Notice(T(`Could not save a PNG copy of ${file.name}: ${err.message || err}`));
    }
  }

  async saveSettings() {
    await this.saveData(this.settings);
  }

  /** Put a figure that is about to be replaced among the earlier drafts. */
  keepDraft(text) {
    this.settings.drafts = withDraft(this.settings.drafts, text, Date.now());
    this.saveSoon();
  }

  /** This figure is in a file now: no need to keep it as a draft. */
  dropDraft(text) {
    const clean = text.trimEnd();
    this.settings.drafts = this.settings.drafts.filter((d) => d.text !== clean);
    this.saveSoon();
  }

  saveDraft(text) {
    this.settings.draft = text;
    this.saveSoon();
  }

  saveSoon() {
    window.clearTimeout(this.draftTimer);
    this.draftTimer = window.setTimeout(() => { this.draftTimer = null; this.saveSettings(); }, 500);
  }

  onunload() {
    if (this.draftTimer) {
      window.clearTimeout(this.draftTimer);
      this.saveSettings();
    }
    for (const doc of this.openDocuments()) {
      doc.querySelectorAll('.fs-edit-btn, .fs-edit-action').forEach((b) => b.remove());
      doc.querySelectorAll('.fs-has-edit').forEach((e) => e.removeClass('fs-has-edit'));
    }
  }

  /** The main window's document and those of pop-out windows. */
  openDocuments() {
    const docs = new Set([document]);
    this.app.workspace.iterateAllLeaves((leaf) => { if (leaf.view && leaf.view.containerEl) docs.add(leaf.view.containerEl.ownerDocument); });
    return docs;
  }

  /** Fonts travel inside main.js (src/fontdata.js); decode them on first use. */
  async loadFonts() {
    if (FS.fonts) return;
    const decode = (b64) => {
      const bin = atob(b64);
      const out = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
      return new TTFont(out);
    };
    FS.fonts = { r: decode(FONT_DATA.r), i: decode(FONT_DATA.i), b: decode(FONT_DATA.b) };
  }

  renderSettings() {
    return {
      fontSize: Number(this.settings.fontSize) || 15,
      background: this.settings.background === 'transparent' ? 'transparent' : '#ffffff',
      listFill: this.settings.listFill,
    };
  }

  /* ---------- opening the panel ---------- */

  activeTarget() {
    const view = this.app.workspace.getActiveViewOfType(MarkdownView);
    if (!view || !view.file) return null;
    return { editor: view.getMode() === 'source' ? view.editor : null, file: view.file };
  }

  async openNew() {
    const target = this.activeTarget();
    if (!(await this.ready())) return;
    const draft = this.settings.draft && this.settings.draft.trim() ? this.settings.draft : '';
    new FigureModal(this, { source: draft, restored: !!draft, target }).open();
  }

  async openEdit(file) {
    const target = this.activeTarget();
    const source = await this.readSource(file);
    if (source == null) {
      new Notice(T(`${file.name} was not made with Figure Suite (no embedded source).`));
      return;
    }
    if (!(await this.ready())) return;
    // reopen at the resolution the PNG was saved with, not the default from settings
    const scale = file.extension === 'png' ? pngScale(new Uint8Array(await this.app.vault.readBinary(file))) : null;
    new FigureModal(this, { source, target, editing: { file, scale } }).open();
  }

  async ready() {
    try {
      await this.loadFonts();
      return true;
    } catch (err) {
      console.error(err);
      new Notice(T(`Figure Suite: could not load its fonts (${err.message || err})`));
      return false;
    }
  }

  /** Put an embed on a line of its own (figures are block content). */
  insertOnOwnLine(editor, link) {
    const cur = editor.getCursor('from');
    const line = editor.getLine(cur.line);
    const before = line.slice(0, cur.ch).trim() ? '\n' : '';
    const end = editor.getCursor('to');
    const after = editor.getLine(end.line).slice(end.ch).trim() ? '\n' : '';
    editor.replaceSelection(`${before}${link}${after}`);
  }

  async readSource(file) {
    if (!(file instanceof TFile) || !['png', 'svg'].includes(file.extension)) return null;
    const bytes = await this.app.vault.readBinary(file);
    const source = extractSource(new Uint8Array(bytes), file.extension);
    this.sourceCache.set(file.path, { mtime: file.stat.mtime, has: source != null });
    return source;
  }

  /* ---------- links ---------- */

  /** Embed link for a new figure file; PNGs get |width so they show at 1× size. */
  embedLink(file, notePath, out) {
    const width = this.settings.insertWidth && out.ext === 'png' && out.scale !== 1 ? String(Math.round(out.width)) : '';
    return embedWithWidth(this.app.fileManager.generateMarkdownLink(file, notePath), width, file.basename);
  }

  /** The figure embed under the cursor (or the only one on the line). */
  embedAtCursor(editor, noteFile) {
    if (!editor || !noteFile) return null;
    const cur = editor.getCursor();
    const line = editor.getLine(cur.line);
    const found = [];
    for (const m of line.matchAll(EMBED_RE)) {
      const target = m[1] || decodeTarget(m[5] || m[6] || '');
      const file = this.app.metadataCache.getFirstLinkpathDest(getLinkpath(target), noteFile.path);
      if (file && ['png', 'svg'].includes(file.extension)) found.push({ file, from: m.index, to: m.index + m[0].length });
    }
    if (!found.length) return null;
    return found.find((f) => cur.ch >= f.from && cur.ch <= f.to) || found[0];
  }

  /**
   * After an update the figure's natural width may change. Embeds whose
   * |width equals the old natural width (i.e. the one we wrote) follow it, in
   * every note that links the file; widths the user picked stay as they are.
   */
  async refreshLinkWidths(file, oldWidth, out) {
    if (out.ext !== 'png' || !oldWidth) return;
    const width = Math.round(out.width);
    if (width === oldWidth) return;
    const rewrite = (text, notePath) => rewriteWidths(text, (target) => (
      this.app.metadataCache.getFirstLinkpathDest(getLinkpath(target), notePath) === file), oldWidth, width);
    const linked = Object.entries(this.app.metadataCache.resolvedLinks || {}).filter(([, to]) => to && to[file.path]).map(([p]) => p);
    const view = this.app.workspace.getActiveViewOfType(MarkdownView);
    for (const notePath of linked) {
      const note = this.app.vault.getAbstractFileByPath(notePath);
      if (!(note instanceof TFile)) continue;
      if (view && view.file === note && view.getMode() === 'source') {
        // edit through the editor so the change is undoable and the cursor stays put
        const editor = view.editor;
        for (let i = 0; i < editor.lineCount(); i++) {
          const text = editor.getLine(i);
          const next = rewrite(text, notePath);
          if (next !== text) editor.replaceRange(next, { line: i, ch: 0 }, { line: i, ch: text.length });
        }
      } else {
        await this.app.vault.process(note, (text) => rewrite(text, notePath));
      }
    }
  }

  /**
   * Reload every <img> showing `file`. Obsidian's image URL is "<path>?<mtime>"; an embed
   * that is not re-rendered keeps the old URL, so Chromium shows the cached old picture
   * until the app reloads. Point those images at a fresh URL instead.
   */
  refreshEmbeds(file) {
    const base = this.app.vault.getResourcePath(file).split('?')[0];
    const run = () => {
      const fresh = `${base}?${Date.now()}`;
      for (const doc of this.openDocuments()) {
        for (const img of doc.querySelectorAll('img')) {
          const src = img.getAttribute('src') || '';
          if (src.split('?')[0] === base) img.setAttribute('src', fresh);
        }
      }
    };
    run();
    // the editor may re-render the embed (new |width) a moment later with a stale URL
    window.setTimeout(run, 400);
  }

  /* ---------- hover edit button ---------- */

  decorateEmbed(target) {
    if (!target || typeof target.closest !== 'function') return; // works across pop-out windows
    const embed = target.closest('.internal-embed.image-embed');
    if (!embed || embed.querySelector('.fs-edit-btn, .fs-edit-action') || embed.dataset.fsChecked === 'no') return;
    const src = embed.getAttribute('src');
    if (!src) return;
    const notePath = (this.app.workspace.getActiveFile() || {}).path || '';
    const file = this.app.metadataCache.getFirstLinkpathDest(getLinkpath(src.split('|')[0]), notePath);
    if (!file || !['png', 'svg'].includes(file.extension)) return;
    const add = () => {
      if (embed.querySelector('.fs-edit-btn, .fs-edit-action')) return;
      // Live preview (Obsidian 1.8+) already shows a toolbar in the top-right corner of
      // images (.embed-actions): join it as one more icon instead of covering it.
      const actions = embed.querySelector(':scope > .embed-actions');
      let btn;
      if (actions) {
        btn = createDiv({ cls: 'embed-action fs-edit-action', attr: { 'aria-label': T('Edit figure') } });
        setIcon(btn, 'pencil');
        actions.prepend(btn);
      } else {
        btn = embed.createEl('button', { cls: 'fs-edit-btn', text: T('Edit'), attr: { 'aria-label': T('Edit figure') } });
        embed.addClass('fs-has-edit');
      }
      btn.addEventListener('mousedown', (e) => { e.preventDefault(); e.stopPropagation(); });
      btn.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); this.openEdit(file); });
    };
    const cached = this.sourceCache.get(file.path);
    if (cached && cached.mtime === file.stat.mtime) {
      if (cached.has) add(); else embed.dataset.fsChecked = 'no';
      return;
    }
    this.readSource(file).then((source) => { if (source != null) add(); else embed.dataset.fsChecked = 'no'; }).catch(() => {});
  }
}

/* ---------------- settings ---------------- */

class FigureSettingTab extends PluginSettingTab {
  constructor(app, plugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display() {
    const { containerEl } = this;
    const s = this.plugin.settings;
    const save = () => this.plugin.saveSettings();
    containerEl.empty();
    new Setting(containerEl).setName(T('Export')).setHeading();
    new Setting(containerEl).setName(T('Default format')).setDesc(T('Format for new figures. SVG stays sharp at any zoom and in PDF export; PNG works everywhere (Pandoc, Word, chat apps). An SVG figure can still be copied or saved as PNG from its right-click menu.'))
      .addDropdown((d) => d.addOptions({ png: 'PNG', svg: 'SVG' }).setValue(s.format).onChange((v) => { s.format = v; save(); }));
    new Setting(containerEl).setName(T('PNG resolution')).setDesc(T('Pixel density of PNG exports, including “Copy as PNG” of SVG figures. Inserted links get the 1× width so the figure keeps its size in the note.'))
      .addDropdown((d) => d.addOptions({ 1: '1×', 2: '2×', 3: '3×', 4: '4×' }).setValue(String(s.pngScale)).onChange((v) => { s.pngScale = Number(v); save(); }));
    new Setting(containerEl).setName(T('Appearance')).setHeading();
    new Setting(containerEl).setName(T('Background')).setDesc(T('White reads well in dark themes too; transparent blends into light notes.'))
      .addDropdown((d) => d.addOptions({ white: T('White'), transparent: T('Transparent') }).setValue(s.background).onChange((v) => { s.background = v; save(); }));
    new Setting(containerEl).setName(T('Font size')).setDesc(T('Label size in px (a figure can override it with `figure size=…`).'))
      .addText((t) => t.setValue(String(s.fontSize)).onChange((v) => {
        const n = Number(v);
        t.inputEl.toggleClass('fs-invalid', !(n >= 6 && n <= 60));
        if (n >= 6 && n <= 60) { s.fontSize = n; save(); }
      }));
    new Setting(containerEl).setName(T('Linked-list fill')).setDesc(T('Default fill of list / chain records (CLRS uses light gray).'))
      .addDropdown((d) => d.addOptions({ light: T('Light gray'), white: T('White'), shade: T('Gray') }).setValue(s.listFill).onChange((v) => { s.listFill = v; save(); }));
    new Setting(containerEl).setName(T('Files and links')).setHeading();
    new Setting(containerEl).setName(T('File name prefix')).addText((t) => t.setValue(s.prefix).onChange((v) => { s.prefix = v.trim() || 'figure'; save(); }));
    new Setting(containerEl).setName(T('Embed source in images')).setDesc(T('Store the figure source inside the PNG / SVG so it can be reopened with “Edit figure”.'))
      .addToggle((t) => t.setValue(s.embedSource).onChange((v) => { s.embedSource = v; save(); }));
    new Setting(containerEl).setName(T('Insert width in links')).setDesc(T('Add |width to inserted PNG links so high-resolution images display at their natural size.'))
      .addToggle((t) => t.setValue(s.insertWidth).onChange((v) => { s.insertWidth = v; save(); }));
    new Setting(containerEl).setName(T('Panel')).setHeading();
    new Setting(containerEl).setName(T('Syntax reference language')).setDesc(T('Language of the built-in syntax reference. Auto follows Obsidian’s language.'))
      .addDropdown((d) => d.addOptions({ auto: T('Auto'), en: 'English', zh: '中文' }).setValue(s.helpLanguage || 'auto').onChange((v) => { s.helpLanguage = v; save(); }));
    const drafts = new Setting(containerEl).setName(T('Earlier drafts'));
    const showDrafts = () => drafts.setDesc(T(`The last ${DRAFT_LIMIT} figures that were replaced before they were saved, under the history button of the panel. Kept now: ${s.drafts.length}.`));
    showDrafts();
    drafts.addButton((b) => b.setButtonText(T('Delete all')).onClick(async () => {
      s.drafts = [];
      await save();
      showDrafts();
    }));
  }
}

module.exports = FigureSuitePlugin;

