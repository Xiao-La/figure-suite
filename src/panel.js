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
