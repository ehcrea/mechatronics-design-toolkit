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
  'Overview', 'Section', 'Share link', 'Print report', 'Explanations, plots and tables are in English.', 'Copy this link:', 'Link copied', 'Report', 'Inputs', 'Open these inputs again:', 'Close', 'Language', 'Re-entrant length in {}'];

function strings() {
  const h = load();
  const out = new Set(UI);
  for (const m of h.TK.modules) {
    [m.title, m.short, m.blurb, m.lede, m.area].forEach((x) => x && out.add(x));
    for (const d of m.inputs) {
      out.add(d.label);
      if (d.help) out.add(d.help);
      if (d.group) out.add(d.group);
      if (d.options) d.options.forEach((o) => out.add(o[1]));
    }
    (m.presets || []).forEach((p) => out.add(p.name));
    // readout labels from every preset; a label with a value in it is kept as a template (TK.tpl)
    for (const p of [null, ...(m.presets || []).map((_, i) => i)]) for (const r of h.run(m.id, p).list) if (!/^Re-entrant/.test(r.label)) out.add(/\d/.test(r.label) ? h.TK.tpl(r.label) : r.label);
  }
  // page text marked data-i18n (inner HTML, whitespace collapsed, as index.html looks it up)
  const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const re = /<([a-z0-9]+)\b[^>]*\sdata-i18n(?:\s[^>]*)?>/g;
  let m;
  while ((m = re.exec(html))) {
    const end = html.indexOf(`</${m[1]}>`, re.lastIndex);
    out.add(html.slice(re.lastIndex, end).trim().replace(/\s+/g, ' '));
  }
  return [...out].filter((x) => x && /[A-Za-z]/.test(x.replace(/<[^>]+>/g, '')));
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
