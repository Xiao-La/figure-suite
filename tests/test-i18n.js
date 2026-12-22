// Chinese interface:  node tests/test-i18n.js
// Every text the interface can show needs a Chinese one in src/zh.js, and nothing else belongs there.
const fs = require('fs');
const path = require('path');
const { scan } = require('./scan-texts.js');

let passed = 0;
let failed = 0;
const eq = (got, want, label) => {
  if (JSON.stringify(got) === JSON.stringify(want)) { passed++; return; }
  failed++;
  console.log(`FAIL ${label}\n  got:  ${JSON.stringify(got)}\n  want: ${JSON.stringify(want)}`);
};
const read = (file) => fs.readFileSync(path.join(__dirname, '..', 'src', file), 'utf8');
const load = (lang) => new Function('require', `${read('i18n.js')}\n${read('zh.js')}\nreturn { T, ZH };`)(() => ({ getLanguage: () => lang }));
const { T, ZH } = load('zh');

const files = ['main.js', 'panel.js', 'suggest.js'];
const used = new Set(files.flatMap((file) => scan(read(file))));
// What the engine finds wrong in a source is translated when the panel shows it.
const engine = fs.readdirSync(path.join(__dirname, '..', 'src')).filter((file) => !['i18n.js', 'zh.js', 'fontdata.js', ...files].includes(file));
for (const file of engine) {
  for (const marker of [/\bmsg: /g, /\berror: /g, /new Error\(/g]) scan(read(file), marker).forEach((text) => used.add(text));
}
const { loadEngine } = require('./harness.js');
const api = loadEngine();
api.templates.forEach((t) => { used.add(t.group); used.add(t.name); });
// parts of other texts
['{}: {}', '{} (options: {})', 'rows', 'columns', 'Unknown directive "{}:" in {} (directives: {}; quote it if it is a node label)'].forEach((text) => used.add(text));

const real = [...used].filter((text) => /[A-Za-z]{2}/.test(text));
eq(real.filter((text) => !(text in ZH)), [], 'texts without a Chinese one');
eq(Object.keys(ZH).filter((text) => !used.has(text)), [], 'Chinese texts that nothing uses');
for (const [en, zh] of Object.entries(ZH)) {
  const parts = en.split('{}').length - 1;
  const taken = [...zh.matchAll(/\{(\d)T?\}/g)].map((m) => Number(m[1]));
  if (taken.some((n) => n < 1 || n > parts)) eq(zh, en, 'a part that does not exist');
}
// A text that is shown without T() would stay English.
for (const file of files) {
  const bare = [...read(file).matchAll(/(?:new Notice|\.setName|\.setDesc|\.setTitle|\.setButtonText|\.setTooltip)\((?=['"`])[^\n]{0,60}/g)].map((m) => m[0]);
  eq(bare, [], `${file}: texts shown without T()`);
}

// real messages, as the panel shows them
const settings = { fontSize: 15, background: '#ffffff', listFill: 'light' };
const shown = (source) => api.renderFigure(source, settings).errors.map((e) => T(e.msg));
const sources = ['array A foo=1\n  5 2\n  ptr: i', 'tree\n  a zzz\n  foo: 3', 'plot x=1..2\n  (n', 'graph\n  a -> b foo=1\n  rank: q', 'table\n  1 2\n  span: 4..9 {x}', 'zzz', 'plot x=a\n  n'];
for (const source of sources) {
  const texts = shown(source);
  eq(texts.length > 0 && texts.every((text) => /[一-鿿]/.test(text)), true, `Chinese messages for ${JSON.stringify(source)}: ${JSON.stringify(texts)}`);
}
eq(api.renderFigure('zzz', settings).errors.every((e) => !/[一-鿿]/.test(e.msg)), true, 'the engine itself, and so the API, stays English');
eq(T('Copied a b.svg as PNG (2×)'), '已将 a b.svg 复制为 PNG（2×）', 'parts that vary');
eq(T('Figure Suite: Nothing to export yet'), 'Figure Suite：还没有可导出的内容', 'a text inside a text');

eq(load('en').T('Edit figure'), 'Edit figure', 'English stays English');
eq(T('something new'), 'something new', 'an unknown text stays as it is');

console.log(`${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
