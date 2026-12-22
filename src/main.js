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
