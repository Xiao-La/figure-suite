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
