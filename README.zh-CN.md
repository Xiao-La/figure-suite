# Figure Suite

用几行文本画算法、数据结构和理论计算机科学里的示意图：数组和 DP 表、树、图和自动机、链表和散列表、函数曲线、韦恩图、消息时序图和时间轴，风格向《算法导论》这类教材看齐。在弹出面板里写源码、实时预览，导出成 PNG / SVG 文件、复制到剪贴板，或直接插入当前笔记。图片里保存了源码，之后可以随时重新打开编辑。

**打几行字就有教科书式的图，不用写 TikZ。**

![用几行文本写出数组和树：边打字边出图，最后插入笔记](docs/demo.gif)

[English](README.md)

界面语言跟随 Obsidian：中文界面下，命令、菜单和设置都显示中文。本文用英文名称指代它们。

![用 Figure Suite 画的六张图：数组划分、红黑树、最短路、LCS 表、拉链散列表、AVL 树](docs/showcase.png)

![用 Figure Suite 画的六张理论图：NFA、图灵机纸带、Hasse 图、语法分析树、马尔可夫链、CYK 表](docs/theory.png)

![另外六张：函数增长、PSPACE 里的 P/NP/coNP、TCP 握手、数组指向链表、韦恩图阴影区域、区间调度](docs/more.png)

## 用法

- **新建**：命令「Figure Suite: New figure」、左侧栏的形状图标，或编辑器右键「Insert figure…」。
- 新建时面板是空的（占位文字提示从模板开始）；上次没插入就关掉的内容会作为草稿恢复，标题显示「(draft restored)」。
- 面板左边写源码，右边实时预览；问题在下方列出（红色 = 错误，橙色 = 警告：拼错的选项/指令、越界的下标等，图照常画），点一下跳到该行。
- 工具栏：模板（模糊搜索，41 个，覆盖下面所有类型；回车替换当前源码，可 Cmd/Ctrl+Z 撤销，Shift+回车追加为新块）、清空、语法速查、缩放（Ctrl/Cmd+滚轮也可以）、适应窗口。
- **语法速查**：分章节的完整参考，顶部可以按章节跳转、按关键词搜索；每个示例都有「插入」按钮，点一下追加到源码末尾。默认跟随 Obsidian 的界面语言（中文 / English），右上角可以切换，设置里也可以固定。
- **拖动图（graph）的结点**：坐标自动写回源码（吸附 0.1，按住 Alt 不吸附），整次拖动只算一步撤销。
- **点击图形编辑**：点图上的格子、结点或边，左边会选中对应的源码，旁边弹出小框，可以直接改文字、选颜色；双击进入文字框。
- **自动补全**：输入块类型、选项、标志和颜色时给出候选和说明，<kbd>Tab</kbd> 采用，<kbd>↑</kbd> <kbd>↓</kbd> 选择，<kbd>Esc</kbd> 收起，<kbd>Ctrl</kbd>+空格随时打开。
- **历史草稿**：清空、换模板或放弃修改时，原来的内容留在工具栏的「Earlier drafts」里，最多 10 份；设置里可以全部删除。
- 底部：文件名、格式（PNG/SVG）、PNG 倍率；`Copy PNG`、`Copy SVG`、`Save file`（只存附件并复制嵌入链接）、`Insert`（存到附件目录，在光标处单独一行插入 `![[x.png|宽度]]`）。没有打开的笔记编辑器时（例如阅读视图），主按钮变成 `Save & copy link`。`Cmd/Ctrl+Enter` = 主按钮。
- 有未保存内容时按 Esc / 点关闭，会先弹出确认条：继续编辑 / 关闭（内容留作草稿）/ 直接保存。
- **再编辑**：鼠标移到笔记里的图上，右上角出现铅笔图标（编辑模式下合并在 Obsidian 自带的图片按钮里；阅读模式是「Edit」按钮）；或者光标放在图片链接那一行运行「Edit figure at cursor」/ 右键「Edit figure」；文件列表里右键 png/svg 也有「Edit with Figure Suite」。保存时原地覆盖文件；所有引用这张图、且宽度还是旧的 1× 宽度的链接会改成新宽度（手动改过的宽度不动）。
- **SVG 转 PNG**：SVG 图在导出 PDF 时是矢量的，最清晰；要发到 Word、Pandoc、聊天软件等不认 SVG 的地方时，在笔记里右键这张图选「Copy as PNG」（复制到剪贴板）或「Save PNG copy」（在 SVG 旁边另存一份 .png），也可以运行命令「Copy figure at cursor as PNG」。倍率用设置里的 PNG 倍率，PNG 里同样保存源码，可以继续编辑。

编辑器：Tab / Shift+Tab 缩进，回车保持缩进（在块头行回车自动缩进两格），`Cmd/Ctrl+/` 注释/取消注释选中行。

## 覆盖范围

10 类通用图元覆盖数据结构与算法、自动机与形式语言、可计算性与复杂度、离散数学、概率、计算机网络、分布式系统、操作系统等课程里的常见图（最初按《算法导论》各章统计，见 [docs/PLAN.md](docs/PLAN.md)）：

| 图元 | 用来画 |
|---|---|
| `array` | 数组、栈/队列、插入排序/快排分区、计数排序、串匹配对齐、图灵机纸带 |
| `table` | DP 表（LCS 箭头、CYK）、矩阵、邻接矩阵、真值表、状态转移表、二进制计数器、基数排序列 |
| `tree` | BST、堆、红黑树（NIL 哨兵）、B 树、旋转（子树三角）、递归树、Huffman 树、不相交集森林、顺序统计树、语法分析树、博弈树、Trie |
| `graph` | 有向/无向/带权图、BFS/DFS 状态、最短路、MST、流网络、SCC、DAG/拓扑排序、二分图、有限自动机（DFA/NFA）、马尔可夫链、Hasse 图（偏序）、归约构件、计算几何点集 |
| `list` / `chains` | 单/双向链表；链表表示的集合（`list S_1 set`，结点指回集合对象）；散列表拉链、邻接表、桶 |
| `plot` | 函数增长、渐近界（标出 n₀）、摊还代价柱形图、散点 |
| `sets` | 带阴影区域和元素的韦恩图、嵌套集合、复杂度类关系图 |
| `seq` | 协议消息时序图（TCP、两阶段提交）、分布式时空图（Lamport 时钟） |
| `timeline` | 区间调度、活动选择、截止时间、甘特图（CPU 调度） |
| `link` | 从一个块的某部分指向另一个块的箭头：指针、页表、B+ 树叶子链 |
| `panel` / `arrow` / `text` | (a)(b)(c) 多面板、面板间带标签箭头、文字 |

没做的（极少用）：FFT 蝶形、排序网络、电路、矩阵链斜三角表、vEB、斐波那契堆。

## 语法

```
figure cols=2 size=15 fill=light   ← 可选全局：每行面板数、字号、默认填充、gap、rowgap、align=top|center|bottom、background、packed
panel (a)                          ← 新面板 + 标题（"(a)" 自动加粗）；panel 可带 dir=row
array A start=1                    ← 块头顶格：类型 名字 key=value 标志
  5 2 4 6 1 3                      ← 块体缩进
  shade: 2..3 gray                 ← 指令行：关键字加冒号
arrow "RL"                         ← 面板之间的箭头
```

`cols=N` 每行放 N 个面板（`arrow` 不计数），放满换行。各行的列默认对齐：每列宽度取这一列最宽的面板，面板和标题在列里居中；写 `packed`（或 `columns=packed`）则每行各自从左往右紧排。`align` 控制同一行里面板的竖直对齐。

`//` 或 `%` 开头的行是注释；行尾也可以写注释（`//` 前要有空格，引号里的 `//` 不算）。编辑器里 `Cmd/Ctrl+/` 切换选中行的注释。

每个块都可以写 `size=` 单独设字号（比如小数组配大树）。数值选项写错（`gap=abc`、`unit=-5`）、未知的 `\命令`、`r=` 小到放不下标签，都会在错误列表里给出橙色警告。不写 `panel` 时，块按竖直方向堆在同一个面板里；`arrow` 总是把左右分成两个面板。

### 标签（迷你 TeX）

- 默认是数学：字母斜体、数字正体，`x_1`、`n^2`、`x'`、`\alpha`…`\Omega`、`\infty \le \ge \ne \gets \to \in \cup \cdots`、`\uparrow \nwarrow \leftarrow`（LCS）、`\lceil \rfloor`、`\frac{a}{b}`、`\sqrt{n}`、`\overline{x}`、`\log \lg \min`（正体）。
- 理论常用符号：逻辑 `\vdash \models \top \bot \neg \land \lor`，集合与序 `\subseteq \supseteq \setminus \sqsubseteq \prec \preceq \ll`，运算与箭头 `\oplus \otimes \sqcup \uplus \Rightarrow \Leftarrow \hookrightarrow \leadsto`，模态 `\Box \Diamond`，重音 `\hat{x} \tilde{x} \vec{v} \dot{x} \overrightarrow{AB}`。`\sqcup` 也可作纸带空白符。
- `\mathbb{N}`、`\mathcal{O}` 可用，但这两类字母 Computer Modern 里没有，会用系统字体绘制。
- `v1` 自动排成 v₁；`NIL` 排成小型大写；两个以上大写字母（`RL`）正体。
- 含空格的标签用引号把整个标签括起来：`"c(n/2) + 1"`、`"n \log n"`（引号只是分组，内容仍是数学，空格保留）；标签中间出现的 `"..."` 是正体文字；也可以用 `\text{...}`，小型大写 `\textsc{...}`，粗体 `\textbf{...}`。`\\` 换行。
- `text`、`arrow` 和面板标题默认是文字模式，`$...$` 里是数学。
- 字形取自插件自带的 Computer Modern 字体并转成路径，预览、SVG、PNG 完全一致，与系统字体无关（`\mathbb`、`\mathcal` 和中日韩文字除外）。

颜色：`white light shade gray dark black red pink blue lightblue green lightgreen yellow orange tan purple` 或 `#hex`。上色的写法在所有块里统一：
- 单个值写 `值@颜色`：数组格子、表格格子、链表/拉链结点、树结点（`7@black`）、图结点（`a@gray`、`a "x"@red`）都可以；
- 指令 `shade:`（同义 `color:`）一次给多个格子/结点上色，最后一个词是颜色（省略时是 shade 灰）：数组/链表按下标，表格按 `(行,列)`，拉链和树按标签，图按结点 id。

### array

```
array A start=1 index=above|below|none w=30 h=26 vertical fill=…
  5 2 _ 6                  _ = 空格子
  shade: 2..4 7 gray       区间可以多个，最后一个词是颜色（默认 shade）
  ptr: i=2 j=5 [below]     指针标签 + 箭头（同一格多个会合并；可以指到两端外一格，如 i=0）
  ptr: top 4
  span: 1..3 {\le x} [above|below] [square]   花括号/方括号区间
  bar: 3                   第 3 格后的粗竖线
  arc: 2 -> 1 [label] [below]                  格间弧形箭头
  index: a b c             自定义下标
```

### table

```
table c start=0 index grid=all|none|outer|rows|cols brackets w= h=
  0 0 0                    每行一行
  0 1 1
  cols: x A B              列表头（比列数多一个时，第一个放在角上）
  rows: 0 1                行表头（index 标志自动生成数字表头；比行数多一个时，第一个是行变量名，放在角上的斜线下）
  shade: (1,2) (0..1,2) row=1 col=2 [color]
  span: 3..4 {B} above     沿若干列的花括号（卡诺图）；span: row=2 {A} 画在行旁边
  arrow: (2,2) -> (1,1) -> (0,0)               格间箭头链；path: 同上不带箭头
```

`brackets`（或 `matrix`）画成矩阵：无网格 + 方括号。

### tree

```
tree r=14 levelgap= sibgap= shape=circle|box|ellipse|none arrows=up|down fill= trifill=
  26 black right=-2        缩进 = 孩子
    17 red edge=0 thick    edge= 父边标签；thick dashed noedge ecolor=red
      _                    空位：让唯一的孩子靠左/右
      nil                  NIL 哨兵（黑框）
    "α" tri h=1.5 w=1      子树三角（h、w 是倍数）
    [G M P]                B 树结点：边从关键字间隙引出
  level: 0 cn^2            右侧每层标注（递归树）
  shade: 17 26 gray        按标签给结点上色
```

结点选项：`left= right= above= below=` 四周注释，形状 `circle box ellipse none point tri`，`double`，`loop`（自环，不相交集的根），颜色。根的缩进更浅的行开始新的一棵树（森林）。标签太长的圆结点自动变椭圆。

### graph

```
graph layout=auto|manual|layered|force|circle|line|grid dir=right|up|left unit=60 r= shape= spread=1 directed|undirected
  s (0,0) "0" gray above=s       结点：id 坐标（y 向上）标签 颜色/形状 注释
  s -> t 10                      有向；-- 无向；<-> 双向；<- 反向；可连写 a -- b -- c
  t -> x 1 thick bend=20         bend=角度（正 = 向左弯），swap 标签换边，inline 标签压在线上
  x -> x 3 loop=above            自环：above|below|left|right 或角度；不写时放在空位最大的一侧
  shade: a b gray                结点上色（同 a@gray）
  group: a b c [color]           SCC 等分组底色（围住一组结点的色块）
  rank: a b                      layered 布局里放同一层
```

- `auto`：全部结点有坐标时手动；否则有向图用分层（Sugiyama），无向图用应力布局。只有部分结点写了坐标时，其余结点自动排布并对齐到这些坐标附近。
- `line`：结点按声明顺序排成一行，相邻的边是直线，跨过结点的边自动成弧线（向右的在上方、向左的在下方；边上写 `above` / `below` 指定，`straight` 强制直线）。适合拓扑排序、斐波那契之类的 DP 状态链。
- 直线边如果穿过其它结点会自动弯开；同一对结点的多条边自动错开。
- 结点形状：`circle box ellipse point none double`；`start` 画初始箭头（自动机）。
- **高亮**：`a -> b hl`（或 `hl=gray`）在边下面垫一条宽色带，适合 BFS 树、最短路；写在结点上是一圈色环，树的孩子行上也能用。
- **花括号和描边**：`span: a b c -> d "label"` 在一排结点下面（或 `above`）画花括号，尖端可以引出箭头；`stroke=red` 画彩色描边、结点内部保持白色（树也能用）。
- **路径和曲线**：`a -> b wavy` 是波浪边（任意长度的路径）；`curve: (0,1) (1,2) (2,1) -> "p"` 画过这些点的光滑曲线，适合割线。
- **Hasse 图**：`graph hasse`，用 `a < b < c` 写序关系（a 在 b 下方，也可以写 `>`）。自下而上分层、不画箭头、默认纯文字结点；能由传递性推出的边自动省略，所以可以直接写出完整的序关系；有环时给出警告。

```
graph hasse
  1 < 2 < 4 < 12
  1 < 3 < 6 < 12
  2 < 6
```

### list / chains

```
list L.head double fields=prev,key,next w= gap=
  9 16 4 1
  names: 2                 在第 2 个结点上方标出字段名
chains T double start=0
  0:                       空槽 = NIL 斜线
  1: k1 k4
  3: k5 k2 k7
```

### plot

```
plot x=1..8 y=0..64 xlabel=n ylabel= ticks=none grid w= h=
  n \lg n                  每行一个表达式（lg = log₂；ln exp sqrt sin min max floor ceil n!）
  n^2 "quadratic" dashed   表达式后写标签和样式；nolabel 不标注
  vline: 4 n_0             参考线（默认虚线）；hline: 同理
  xticks: 1 4:n_0          自定义刻度，值:标签
  bars: 1 2 1 4            柱形图；points: (1,2) (3,5) 散点
```

### sets

```
sets universe layout=venn|nested|manual unit=
  A                        venn 布局自动放 1–3 个集合
  NP (-0.6,0) rx=1.4 ry=1  manual：圆心与半径（单位）
  shade: A&B-C gray        区域公式：& 交 | 并 - 差 ~A 或 A' 补 U 全集
  in: A-B 1 2 3            把元素写在区域中央
```

### seq / timeline

```
seq dir=down|right dots time noboxes step= gap=
  C "client"               声明参与者（可省略）
  C -> S "SYN" delay=1     delay 让消息斜着到达；--> 虚线回复；lost 丢失；at= / same 指定时刻
  C -> C "retry"           自消息
  S * "crash"              生命线上的事件点

timeline from= to= unit= ticks=2|bounds|none gantt
  a 0..3 "text" lightblue  同名的区间在同一行
  d 9 "deadline"           时间点
  mark: 5 t                竖线
```

### link

```
link P[1] -> L[2] "next" dashed bend=20 route=hv|vh from=center|edge
link                       也可以在下面缩进写多条
  T[1,2] -> F[5]
```

引用写法：`A[i]` 数组格、`T[r,c]` 表格格、`L[k]` 链表结点、`H[k]` / `H[k,j]` chains 槽位与结点、`G.a` 图结点、`T[key]` 树结点或 B 树关键字、`A` 整个块。块用块头里的名字或 `id=` 指代。

### 其它

```
text "任意文字 $x^2$" size=13 bold align=left|center|right
arrow "label" len=60 dir=right|down|left|up both
space 20 10
```

## 设置

默认格式、PNG 倍率（插入时自动写 1× 宽度）、背景（白/透明）、字号、链表填充色、文件名前缀、是否在图片里嵌入源码、是否在链接里写宽度、语法速查的语言。

## 源码结构

```
figure-suite/
├── main.js / styles.css   ← 构建产物（发布时只需要它们和 manifest.json）
├── manifest.json / versions.json
├── build.py               ← 拼接 src/ → main.js
├── fonts/                 ← CMU Serif 原始字体 + OFL.txt 许可
├── tools/
│   ├── subset-fonts.js    ← 字体子集化 → src/fontdata.js（base64 内嵌进 main.js）
│   └── render-doc.js      ← 渲染文档用图（docs/showcase.png）
├── src/
│   ├── fontdata.js        ← 生成文件：子集字体
│   ├── font.js            ← TrueType 解析：cmap、hmtx、glyf → 字宽、字形路径
│   ├── mathtext.js        ← 迷你 TeX 排版 + 笔画符号（≤ ∞ ← ↖ …）
│   ├── svg.js             ← SVG 输出、箭头、颜色
│   ├── parse.js           ← 源码解析、选项检查
│   ├── blocks.js          ← array / table / list / chains / text / arrow
│   ├── tree.js            ← 树（轮廓法整齐布局）
│   ├── graph.js           ← 图（分层 / 应力 / 圆 / 行 / 网格布局，弯边、自环、分组）
│   ├── links.js           ← 跨块箭头 link
│   ├── plot.js            ← 表达式求值 + 函数图
│   ├── seq.js / timeline.js / sets.js
│   ├── compose.js         ← 面板组合
│   ├── edit.js            ← 拖动结点、点击图形后改写源码
│   ├── templates.js       ← 41 个模板
│   ├── help.js            ← 语法速查（中英双语数据）
│   ├── export.js          ← PNG 光栅化、PNG iTXt / SVG metadata 存源码、剪贴板
│   ├── complete.js / suggest.js ← 自动补全：候选内容、候选列表
│   ├── i18n.js / zh.js    ← 界面语言：T('英文')，中文译文
│   ├── panel.js           ← 弹出面板
│   └── main.js            ← 命令、菜单、悬停编辑按钮、设置
└── tests/
    ├── harness.js / scan-texts.js
    ├── test-engine.js
    └── test-i18n.js
```

```bash
python3 build.py          # 构建（字体有变化时自动重新子集化）
node tests/test-engine.js # 解析、标签、所有模板和速查示例、拖动写回、PNG/SVG 源码往返
node tests/test-i18n.js   # 每条界面文字都有中文
```

## 说明

- 只支持桌面端（PNG 导出、剪贴板）。
- 不联网，所有处理都在本地。源码保存在生成的 PNG（iTXt 块）/ SVG（`<metadata>`）里；不想保存可以在设置里关掉「Embed source in images」。
- 图的自动布局是起点：复杂的图拖一下结点最快。
- 字体里没有的字符（如中文）用系统衬线字体，SVG 在别的机器上可能换字体；PNG 不受影响。

## 从截图生成

装了 [Vision Paste](https://community.obsidian.md/plugins/vision-paste) 插件后，复制课本或课件里一张图的截图，执行它的 **Paste clipboard image as figure**：视觉模型写出图的源码，然后打开本插件的编辑面板，核对后即可插入。Figure Suite 本身仍然不联网；图片发给的是你在 Vision Paste 里配置的模型。

其他插件也可以通过 `app.plugins.getPlugin('figure-suite').api`（1.2.0 起）做同样的事：`version`（目前为 1，只在不兼容时增加）、`syntaxReference(lang)`（纯文本语法手册，`'en'` 或 `'zh'`）、`check(source)`（返回问题列表 `[{ line, msg, warn }]`）、`open(source)`（用这段源码打开面板，Insert 插入到当前笔记光标处）。1.5.0 起还有 `render(source, { maxSize })`（返回白底 PNG 的字节，长边不超过 `maxSize`，默认 1200 像素），并且 `open` 会返回一个句柄，供面板打开期间继续工作：`state()`（`'open'`、`'saved'` 或 `'closed'`）、`status(text)`（在预览下方显示一行字）、`propose(source, text)`（换上更好的源码；用户已经改过时只给一个按钮）。

## 许可

MIT（见 [LICENSE](LICENSE)）。内嵌的 CMU Serif 字体（Donald E. Knuth 的 Computer Modern，Andrey V. Panov 转换）使用 SIL Open Font License 1.1（见 [fonts/OFL.txt](fonts/OFL.txt)）。
