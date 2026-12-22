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
