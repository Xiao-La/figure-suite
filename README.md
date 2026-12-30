# Figure Suite

Draw figures for algorithms, data structures and theoretical computer science from a few lines of text: arrays and DP tables, trees, graphs and automata, linked lists and hash tables, function plots, Venn diagrams, message sequences and timelines, in the clean style of textbooks such as *Introduction to Algorithms* (CLRS). Edit the text in a panel with a live preview, then insert the figure into your note as PNG or SVG. The source is stored inside the image, so you can reopen and change the figure at any time.

**Type a few lines, get a textbook figure. No TikZ needed.**

![Typing an array and a tree as short text: the figure is drawn as you type, then inserted into the note](docs/demo.gif)

[中文说明](README.zh-CN.md)

The interface follows Obsidian's language: English, or Chinese when Obsidian runs in Chinese.

![Six figures drawn with Figure Suite: an array partition, a red-black tree, a shortest-path graph, an LCS table, a hash table with chaining, and an AVL tree](docs/showcase.png)

![Six theory figures drawn with Figure Suite: an NFA, a Turing machine tape, a Hasse diagram, a parse tree, a Markov chain, and a CYK table](docs/theory.png)

![Six more figures: growth of functions, P/NP/coNP inside PSPACE, a TCP handshake, pointers from an array into a list, a shaded Venn region, and interval scheduling](docs/more.png)

## Features

- **Ten building blocks** cover most figures in algorithms, data structures, automata and formal languages, complexity, logic, discrete math, networking and operating systems: `array`, `table`, `tree`, `graph`, `list` / `chains`, `plot`, `sets`, `seq`, `timeline`, plus panels, arrows and text to combine them.
- **Arrows between blocks.** `link P[2] -> L[1]` points from an array cell to a list node, a table cell to a frame, a B-tree leaf to the next.
- **Automatic layout.** Trees use a tidy layout, and graphs can be layered, force-directed, circular, in a grid or in a row. You can also place nodes yourself, or drag them in the preview and the coordinates are written back to the source.
- **TeX-quality labels**: `x_1`, `n^2`, `\frac{n}{2}`, `\alpha`, `\le`, `\vdash`, `\subseteq`, `\oplus`, `\hat{x}`, `NIL` in small caps, all in Computer Modern. The fonts are built into the plugin, so the preview, PNG and SVG look the same on every machine.
- **Export** to a PNG at 1–4× resolution or an SVG, to the clipboard, or straight into the note. Inserted links carry the 1× width, so high-resolution images keep their size. SVG figures stay sharp in PDF export, and you can still right-click one in a note to **Copy as PNG** or **Save PNG copy** for apps that don't take SVG.
- **Re-editable.** Hover over a figure in a note and click the pencil icon to reopen it. **Update** overwrites the file in place and keeps the links working.
- **Helpful editor.**
  - 41 starter templates and a searchable built-in syntax reference (English and 中文) whose examples you can insert with one click.
  - Errors and warnings point at the line, including typos, out-of-range indices and unknown commands.
- **Edit in the drawing.** Click a cell, node or edge to select its source and change its label or colour on the spot.
- **Suggestions while you type**: block types, options, flags and colours, each with a short note. <kbd>Tab</kbd> accepts; <kbd>Ctrl</kbd>+<kbd>Space</kbd> opens the list any time.
- **Earlier drafts**: the last 10 figures that were replaced before they were saved stay behind the history button.

## Getting started

1. Run **Figure Suite: New figure** from the command palette or the ribbon, or right-click in the editor and choose **Insert figure…**.
2. Pick a template (the first toolbar button), or type a figure:

   ```
   tree
     6 right=0
       2 right=0
         1
         3
       9 right=+1
         _
         10
   ```

3. Press **Insert** (or `Mod+Enter`). The figure is saved to your attachment folder and embedded at the cursor.
4. To change it later, hover over the image and click the pencil icon. You can also right-click the link and choose **Edit figure**, or run **Edit figure at cursor**.
5. Need a PNG of an SVG figure (for Word, Pandoc or a chat app)? Right-click the image and choose **Copy as PNG** or **Save PNG copy**, or run **Copy figure at cursor as PNG**. It uses the PNG resolution from the settings and keeps the source, so the PNG can be edited too.

Open **Syntax help** (the `?` button in the panel) for the full reference with examples.

## What you can draw

| Block | For |
|---|---|
| `array` | arrays, stacks and queues, sorting steps (pointers, braces, shaded ranges, arcs), counting sort, string matching, Turing machine tapes |
| `table` | DP tables with arrows (LCS, CYK), matrices, adjacency matrices, truth tables, transition tables, binary counters, radix sort |
| `tree` | BSTs, heaps, AVL and red-black trees (NIL sentinels), B-trees, rotations (subtree triangles), recursion trees, Huffman trees, disjoint-set forests, parse trees, game trees, tries |
| `graph` | directed, undirected and weighted graphs, BFS/DFS states, shortest paths, MSTs, flow networks, SCCs, DAGs, bipartite matchings, finite automata (DFA, NFA), Markov chains, Hasse diagrams, reduction gadgets, point sets |
| `list`, `chains` | singly and doubly linked lists; hash tables with chaining, adjacency lists, buckets |
| `plot` | growth of functions, asymptotic bounds (n₀), amortised cost bars, points |
| `sets` | Venn diagrams with shaded regions and elements, nested sets, complexity-class pictures |
| `seq` | protocol message sequences (TCP, two-phase commit), space-time diagrams (Lamport clocks) |
| `timeline` | interval scheduling, activity selection, deadlines, Gantt charts (CPU scheduling) |
| `link` | arrows from part of one block to part of another: pointers, page tables, B+-tree leaves |
| `panel`, `arrow`, `text` | (a) (b) (c) panels, labelled arrows between them, text |

By course, that covers the usual figures of data structures and algorithms, automata and formal languages, computability and complexity (machines, reductions), discrete math (relations, posets, sets, graphs), probability (Markov chains), networking (protocols), distributed systems (space-time diagrams) and operating systems (scheduling, page tables).

## Syntax at a glance

A figure is a list of blocks. A block header starts at the left margin; its body is indented. Lines like `shade: …` inside a body are directives. `//` starts a comment.

```
figure cols=2                    // optional: options for the whole figure
panel (a) before                 // a captioned panel
array A
  5 2 4 6 1 3
  shade: 2 black                 // colour cells
  arc: 2 -> 1 below
arrow "insert"                   // arrow to the next panel
panel (b) after
array A
  2 5 4 6 1 3
```

- **Labels** are TeX math: `x_1`, `a_{i,j}`, `v1` (shown as v₁), `\infty`, `\lceil n/2 \rceil`, `\frac{a}{b}`, `\Gamma \vdash \phi`, `A \subseteq B`, `\hat{q}`. Quote a label with spaces: `"n - 1"`.
- **Colours**: `5@red` colours one cell or node. `shade: 2..4 gray` colours several. Names: `white light shade gray dark black red pink blue lightblue green lightgreen yellow orange tan purple`, or `#hex`.
- **array**: `ptr: i=2 j=5`, `span: 1..3 {\le x}`, `bar: 3`, `arc: 2 -> 1`, `index=below`, `start=0`.
- **table**: one line per row, plus `cols:`, `rows:`, `shade: (1,2)`, `arrow: (2,2) -> (1,1)`, `brackets` for matrices. For Karnaugh maps, one header too many in `cols:` and `rows:` puts both variable names in the corner, and `span: 3..4 {B} above` or `span: row=2 {A}` draws a brace along columns or rows.
- **tree**: indentation gives the children.
  - `_` is an empty slot, `nil` a NIL sentinel, `[G M P]` a B-tree node, `"α" tri` a subtree triangle.
  - `left= right= above= below=` add notes next to a node; `edge=`, `thick` and `dashed` style the edge to the parent.
  - `level:` adds a note to a whole level.
- **graph**: edges are written `a -> b 10`, `a -- b` or `a <-> b`.
  - Declare a node to set its label, position (`(x,y)`), shape or colour.
  - `layout=auto|layered|force|circle|grid|line|manual`; `dir=down|up|right|left` for layered layouts.
  - `graph hasse` with `a < b < c` draws a Hasse diagram: bottom-up, plain lines, and pairs implied by transitivity are left out, so you can write the whole order.
  - `group:`, `rank:` and `shade:` work on nodes; `bend=`, `loop=` and `swap` shape edges.
  - `a -> b hl` (or `hl=gray`) puts a broad band under an edge, as for BFS trees or shortest paths; on a node, `hl` is a ring. `hl` also works on a tree child.
  - `span: a b c -> d "label"` draws a brace along nodes, with an optional arrow from its tip; `stroke=red` gives a node a coloured outline (also in trees).
  - `a -> b wavy` is a path of any length; `curve: (0,1) (1,2) (2,1) -> "p"` draws a smooth line through points, such as a cut.
- **list / chains**: `list L.head double` with the keys in the body; `chains T` with a line like `1: k1 k4` for each slot; `list S_1 set` is a linked-list set whose nodes point back to the set object.
- **plot**: one expression per line, `n \lg n`, `2^n`, `\frac{n}{2}` (label and style after it: `n^2 "quadratic" dashed`); `x=1..8 y=0..64 xlabel=n`; `vline: 4 n_0`, `bars: 1 2 1 4`, `points: (1,2)`.
- **sets**: one set per line; `shade: A&B-C gray` (`& | -`, `~A` or `A'`); `in: A-B 1 2` writes elements in a region; `layout=venn|nested|manual` with `(x,y) rx= ry=` for your own ellipses; `universe`.
- **seq**: `C -> S "SYN" delay=1` (slanted when it takes time), `-->` for a reply, `lost`, `A -> A` self message, `A * "crash"` event; `dir=right` for space-time diagrams.
- **timeline**: `a 0..3`, a repeated name continues its row, `d 9 "deadline"` point event, `mark: 5 t`; `gantt` for a single row.
- **link**: `link A[2] -> B[1] "label" dashed bend=20`; references are `A[i]`, `T[r,c]`, `L[k]`, `H[k,j]`, `G.node`, `T[key]` or a whole block; name a block by its header name or `id=`.

The in-app reference lists every option.

## Settings

- Default format (PNG or SVG) and PNG resolution
- Background (white or transparent)
- Font size
- Fill colour for linked lists
- File name prefix
- Whether the source is stored in the image
- Whether `|width` is added to inserted links
- Language of the syntax reference

## Notes

- **Desktop only.** PNG export and the clipboard rely on desktop features.
- **No network access.** Everything runs locally. The figure source is stored in the PNG (`iTXt` chunk) or SVG (`<metadata>`) it produces; turn off **Embed source in images** if you'd rather not keep it.
- **Characters missing from Computer Modern** (for example CJK, and the letters of `\mathbb` and `\mathcal`) fall back to the system serif font. That font isn't embedded in SVG exports, so an SVG may look different on another machine; PNG is unaffected.
- Automatic graph layouts are a starting point; for complex graphs, dragging a few nodes is the quickest fix.

## From a screenshot

With the [Vision Paste](https://community.obsidian.md/plugins/vision-paste) plugin, copy a screenshot of a figure from a textbook or slides and run its **Paste clipboard image as figure** command: a vision model writes the figure source and this panel opens with it, ready to check and insert. Figure Suite itself still makes no network requests; the image goes to the model you configure in Vision Paste.

Other plugins can do the same through `app.plugins.getPlugin('figure-suite').api` (since 1.2.0):

| Member | |
|---|---|
| `version` | `1`; raised only for incompatible changes |
| `syntaxReference(lang)` | the syntax reference as plain text, `'en'` or `'zh'` |
| `check(source)` | resolves to the problems in a source, `[{ line, msg, warn }]` |
| `render(source, { maxSize })` | resolves to the drawing as PNG bytes on white, longer side at most `maxSize` pixels (1200), or `null` when there is nothing to draw (since 1.5.0) |
| `open(source)` | opens the panel with a source; **Insert** puts the figure at the cursor of the active note. Resolves to `false`, or since 1.5.0 to a handle for work that goes on while the panel is open: `state()` is `'open'`, `'saved'` or `'closed'`; `status(text)` shows a line below the preview; `propose(source, text)` puts in a better source, or offers it with a button when the user has changed the text |

## Development

The plugin is plain JavaScript with no dependencies. `build.py` concatenates `src/` into `main.js`, and `tools/subset-fonts.js` subsets the fonts into `src/fontdata.js`.

```bash
python3 build.py            # build main.js and styles.css
node tests/test-engine.js   # parser, labels, every template and help example, PNG/SVG round trips
node tests/test-i18n.js     # every interface text has a Chinese one
```

| File | Purpose |
|---|---|
| `src/font.js` | TrueType reader (cmap, hmtx, glyf) |
| `src/mathtext.js` | mini TeX typesetter |
| `src/parse.js` | figure source parser and option checks |
| `src/blocks.js` | array, table, list, chains, text, arrow |
| `src/tree.js` | tidy tree layout |
| `src/graph.js` | graph layouts, edges, loops, groups |
| `src/links.js` | `link` arrows between blocks |
| `src/plot.js` | expression evaluator and `plot` |
| `src/seq.js`, `src/timeline.js`, `src/sets.js` | `seq`, `timeline`, `sets` |
| `src/compose.js` | panels and the final SVG |
| `src/export.js` | PNG rasterising, source embedding, clipboard |
| `src/complete.js`, `src/suggest.js` | suggestions while typing: what to offer, and the list |
| `src/i18n.js`, `src/zh.js` | interface language: `T('English text')` and the Chinese texts |
| `src/panel.js` | the editor panel |
| `src/help.js` | the syntax reference |
| `src/main.js` | commands, menus, the edit button, settings |

## License

MIT, see [LICENSE](LICENSE). The bundled CMU Serif fonts (Computer Modern by Donald E. Knuth, converted by Andrey V. Panov) are licensed under the SIL Open Font License 1.1, see [fonts/OFL.txt](fonts/OFL.txt).
