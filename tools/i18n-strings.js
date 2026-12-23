#!/usr/bin/env node
/*
 * Lists every interface string that js/i18n/<lang>.js should translate: module names, blurbs and
 * ledes, input labels, groups, options and presets, readout labels, and the page text marked
 * data-i18n in index.html. Explanations, plots and tables stay in English.
 *
 *   node tools/i18n-strings.js          print every string as  key<TAB>English
 *   node tools/i18n-strings.js de       print the strings js/i18n/de.js is missing
 * The key is TK.key(English): an FNV-1a hash, so a changed English text simply falls back to English.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { load, ROOT } = require('../tests/harness.js');

const UI = ['Preset', 'Choose a preset…', 'Reset to defaults', 'Download the inputs of every module as one JSON file', 'Save design', 'Load a design file saved earlier', 'Open design',
  'Overview', 'Section', 'Share link', 'Print report', 'Copy this link:', 'Link copied', 'Report', 'Inputs', 'Open these inputs again:', 'Close', 'Language', 'Re-entrant length in {}',
  'Compare', 'Add the current design as a reference', 'Add a reference from a design file…', 'Clear the references', 'Up to three references. Adding a fourth replaces the oldest.',
  'Reference', 'Reference #', 'Keep these inputs as a reference: plots and results then show it next to your changes',
  'This is not a Mechatronics Design Toolkit file.', 'This file has no inputs for this module.', 'Could not open this file.', 'Choose at least one module.',
  'Dotted curves and the “Reference” lines show the reference design.', 'Download the plotted data as CSV',
  'Play', 'Pause', 'Animation time', 'Animation speed', 'What the animation shows', 'input too fast to draw', 'Mass motion clipped: not to scale',
  'All modules', 'In one sentence', 'Continue with', 'Predict, then check', 'Try it', 'Again', 'Example values are loaded.', 'Put my inputs back', 'Keep these',
  'Worked example, step # of #', 'Back', 'Next step', 'Leave the example', 'Finish', 'Open the budget',
  'Round', 'Rectangle', 'width', 'height', 'Remove cut-out', 'Measured spectrum', 'No data yet: at least 2 rows with a frequency and a value are needed.', 'Outside the measured band this source counts as zero.',
  'a filter section has a pole outside the unit circle after rounding'];

/* Runs every module (defaults, every preset, every option of every select) in collection mode: each string the
   page would look up is recorded, values in dynamic texts replaced by # (TK.tpl). */
function strings() {
  const h = load();
  const { TK } = h;
  const out = new Set(UI);
  TK._collect = out;
  for (const m of TK.modules) {
    [m.title, m.short, m.blurb, m.lede, m.area].forEach((x) => x && out.add(x));
    for (const d of m.inputs) {
      out.add(d.label);
      if (d.help) out.add(d.help);
      if (d.group) out.add(d.group);
      if (d.options) d.options.forEach((o) => out.add(o[1]));
    }
    (m.presets || []).forEach((p) => out.add(p.name));
    TK.tHTML(m.explain || '');
    TK.tHTML(m.layout || '');
    const runs = [[null], ...(m.presets || []).map((_, i) => [i])];
    for (const d of m.inputs) if (d.options) for (const o of d.options) runs.push([null, { [d.id]: o[0] }]);
    for (const [p, over] of runs) h.run(m.id, p, over);
  }
  // the learning layer: groups, main ideas, experiments, worked example, and the hero at several bandwidths
  TK.groups.forEach((g) => { out.add(g.name); out.add(g.lead); });
  for (const L of Object.values(TK.learn)) { out.add(L.idea); L.tries.forEach((x) => { out.add(x.q); out.add(x.a); }); }
  TK.path.forEach((s) => { out.add(s.q); out.add(s.d); });
  { const el = { innerHTML: '', textContent: '', value: '', className: '', addEventListener() {} };
    for (const f of ['60', '150', '240', '500', '860']) TK.hero(el, { querySelector: (q) => (q === 'input' ? { ...el, value: f } : { ...el }) }); }
  // the tolerance analysis reads the PID designer's loop: run it on every PID preset, with and without a measured FRF
  TK.byId.pid.presets.forEach((_, i) => { h.run('pid', i); h.run('robust'); });
  TK.store.set('pid-frf', { text: TK.pidExampleFRF(), dB: '1' });
  TK.byId.pid.presets.forEach((p, i) => { if (p.values.plant === 'measured') { h.run('pid', i); h.run('robust'); } });
  // a heat source that falls inside the plate's hole
  h.run('plate', 0, { hd: 100, hx: 100, hy: 100, s: 20 });
  // two sources with different periods, and a cut-out smaller than the grid
  h.run('plate', 0, { P2: 3, du1: 50, du2: 30, per1: 120, per2: 77, cuts: 'o,5,5,1' });
  // the error budget with a measured spectrum, and the notes under its data
  { const h2 = load({ 'mtk:deb-rows': JSON.stringify([{ on: true, name: 'x', type: 'psd', p1: 1, p2: 'aasd', shape: 'S', data: '1 1e-6\n9 1e-6' }]) }); h2.TK._collect = out; h2.run('deb'); h2.TK._collect = null; }
  TK.td(`${120} points, ${TK.si(1, 'Hz')} to ${TK.si(1500, 'Hz')}`); TK.td(`σ = ${TK.si(1e-9, 'm')}`); TK.td(`condensed from ${4096} points`);
  // the error budget with each kind of slow drift switched on
  for (const p2 of ['thermal', 'air', 'plate']) { const h2 = load({ 'mtk:deb-rows': JSON.stringify([{ on: true, name: 'x', type: 'qs', p1: 1, p2 }]) }); h2.TK._collect = out; h2.run('deb'); h2.TK._collect = null; }
  TK._collect = null;
  // page text marked data-i18n (inner HTML, whitespace collapsed, as index.html looks it up)
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const re = /<([a-z0-9]+)\b[^>]*\sdata-i18n(?:\s[^>]*)?>/g;
  let m;
  while ((m = re.exec(html))) {
    const end = html.indexOf(`</${m[1]}>`, re.lastIndex);
    out.add(html.slice(re.lastIndex, end).trim().replace(/\s+/g, ' '));
  }
  // a template that only stands for a fixed name with a number in it ("Invar #" for "Invar 36") is not needed
  for (const x of [...out]) if (!x.includes('#')) { const tp = TK.tpl(x); if (tp !== x) out.delete(tp); }
  // number-and-unit strings ("# dB", "#/√Hz") and bare symbols ("II", "Re") have nothing to translate
  const UNIT = /^(?:dB|fF|nF|pF|mH|mJ|mT|ppb|ppm|min|fm|fA|Hz|kHz|MHz|nm|µm|mm|mK|rad|kg|g|s|m|K|V|A|W|N|Ω)$/;
  const words = (x) => (x.replace(/<[^>]+>/g, ' ').match(/[A-Za-z]+/g) || []);
  return [...out].filter((x) => typeof x === 'string' && /[A-Za-z]{2}/.test(x.replace(/<[^>]+>/g, ''))
    && !(x.includes('#') && words(x).every((w) => UNIT.test(w))) && !/^\s*(?:[IVX]+|Im|Re)\s*$/.test(x));
}

module.exports = { strings };
if (require.main === module) {
  const list = strings();
  const lang = process.argv[2];
  const { TK } = load();
  if (!lang) { console.log(list.map((x) => `${TK.key(x)}\t${x}`).join('\n')); process.exit(0); }
  const ctx = { TK_I18N: {} };
  ctx.window = ctx;
  require('vm').runInNewContext(fs.readFileSync(path.join(ROOT, 'js/i18n', lang + '.js'), 'utf8'), ctx);
  const d = ctx.TK_I18N[lang] || {};
  console.log(list.filter((s) => !d[TK.key(s)]).map((x) => `${TK.key(x)}\t${x}`).join('\n'));
}
