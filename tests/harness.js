/*
 * Loads the toolkit's browser scripts (js/lib.js and js/m-*.js) into a Node VM with a minimal
 * DOM stand-in, so the real module code can be run and checked without a browser.
 * Plots are not drawn; readouts are captured as { label: value-string }.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');

function fakeEl() {
  const kids = new Map();
  const el = {
    innerHTML: '', textContent: '', value: '', hidden: false, style: {}, dataset: {}, children: [],
    addEventListener() {}, removeEventListener() {}, appendChild() {}, setAttribute() {}, toggleAttribute() {},
    querySelectorAll() { return []; }, closest() { return null; }, focus() {}, click() {},
    querySelector(sel) { if (!kids.has(sel)) kids.set(sel, fakeEl()); return kids.get(sel); },
  };
  return el;
}

function load(initial) {
  const mem = new Map(Object.entries(initial || {}));
  const localStorage = {
    getItem: (k) => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => mem.set(k, String(v)),
    removeItem: (k) => mem.delete(k),
    key: (i) => [...mem.keys()][i] ?? null,
    get length() { return mem.size; },
    clear: () => mem.clear(),
  };
  const ctx = {
    console, Math, JSON, Date, Number, String, Array, Object, Map, Set, Promise, Error, isFinite, parseFloat, parseInt, Infinity, NaN,
    localStorage,
    setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {},
    requestAnimationFrame: () => 0, cancelAnimationFrame() {},
    matchMedia: () => ({ matches: true, addEventListener() {} }),
    addEventListener() {}, removeEventListener() {}, dispatchEvent() {},
    CustomEvent: function CustomEvent(type) { this.type = type; },
    Blob: function Blob() {}, URL: { createObjectURL: () => '', revokeObjectURL() {} },
    navigator: {}, TextEncoder, TextDecoder, atob, btoa, Uint8Array,
    document: { activeElement: null, createElement: fakeEl, createElementNS: fakeEl, querySelector: () => null, getElementById: () => null, body: fakeEl(), documentElement: fakeEl() },
  };
  ctx.window = ctx;
  ctx.globalThis = ctx;
  vm.createContext(ctx);
  const lang = mem.get('ehcrea.lang');
  const files = [...(lang && lang !== 'en' ? [`js/i18n/${lang}.js`] : []), 'js/lib.js', ...fs.readdirSync(path.join(ROOT, 'js')).filter((f) => /^m-.*\.js$/.test(f)).sort().map((f) => 'js/' + f), 'js/learn.js'];
  for (const f of files) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), ctx, { filename: f });
  const TK = ctx.TK;
  let captured = [];
  // plots are not drawn and readouts are captured; texts still go through the translation (collection mode),
  // and a reference run (TK._cap) uses the real functions, which only record
  const { plot, bode, readouts } = TK;
  TK.plot = (host, cfg) => (TK._cap ? plot(host, cfg) : void TK.tPlot(cfg));
  TK.bode = (host, cfg) => (TK._cap ? bode(host, cfg) : void cfg.series.forEach((x) => x.name && TK.td(x.name)), cfg.title && TK.td(cfg.title));
  TK.readouts = (host, list) => { if (TK._cap) return readouts(host, list); list.forEach(TK.tRO); captured = list; };
  TK.tex = () => {};
  // animations: setup and draw on a stand-in stage at a few times in each mode, so their texts are looked up too;
  // the last options per host stay in TK._anims for the tests
  TK._anims = {};
  TK.anim = (host, o) => {
    if (TK._cap || !host) return null;
    TK._anims[o.id || Object.keys(TK._anims).length] = o;
    for (const [mode] of o.modes || [[null]]) {
      const st = fakeEl(), D = typeof o.dur === 'function' ? o.dur(mode) : o.dur;
      if (o.setup) o.setup(st, mode);
      for (const f of [0, 0.3, 0.5, 1]) { o.draw(f * D, st, mode); if (o.label) o.label(f * D, mode); }
      (o.modes || []).forEach((m) => TK.t(m[1]));
    }
    return null;
  };

  /* default values of a module, then a preset (by index or name), then overrides */
  function values(id, preset, over) {
    const m = TK.byId[id];
    if (!m) throw new Error('no module ' + id);
    const v = Object.fromEntries(m.inputs.map((d) => [d.id, d.value]));
    if (preset !== undefined && preset !== null) {
      const p = typeof preset === 'number' ? m.presets[preset] : m.presets.find((q) => q.name.startsWith(preset));
      if (!p) throw new Error(`no preset ${preset} in ${id}`);
      Object.assign(v, p.values);
    }
    return Object.assign(v, over || {});
  }
  /* run a module: returns { ro: {label: value}, sub: {label: sub}, list, el, v } */
  function run(id, preset, over) {
    const m = TK.byId[id];
    const v = values(id, preset, over);
    TK.store.set(id, v); // modules that read each other's settings (PID → error budget) see this
    const el = fakeEl();
    if (m.init) m.init(el);
    captured = [];
    m.update({ ...v }, el);
    const ro = {}, sub = {};
    for (const r of captured) { ro[r.label] = r.value; sub[r.label] = r.sub || ''; }
    return { ro, sub, list: captured, el, v };
  }
  return { TK, ctx, run, values, localStorage };
}

/* "31.0 kN/m" → 31000, "667 g" → 0.667 (kg), "−21.4 dB" → -21.4, "10.0 · 31.6 · 316" → [10, 31.6, 316] */
const PFX = { T: 1e12, G: 1e9, M: 1e6, k: 1e3, m: 1e-3, 'µ': 1e-6, u: 1e-6, n: 1e-9, p: 1e-12, f: 1e-15 };
function parse(str) {
  const s = String(str).replace(/<[^>]+>/g, '').replace(/−/g, '-').trim();
  if (s.includes('·')) return s.split('·').map((x) => parse(x));
  const m = s.match(/^([-+]?\d*\.?\d+(?:e[-+]?\d+)?)\s*([TGMkmµunpf])?/);
  if (!m) return NaN;
  let v = parseFloat(m[1]);
  const rest = s.slice(m[0].length);
  // a prefix letter only counts when a unit follows (so "5 m" is metres, "5 mm" is milli-metres)
  let unit = rest;
  if (m[2] && /^[A-Za-zΩ°%√]/.test(rest)) v *= PFX[m[2]];
  else if (m[2] && m[2] !== 'm') v *= PFX[m[2]];
  else if (m[2] === 'm') unit = 'm' + rest;
  if (/^g\b/.test(unit)) v *= 1e-3; // TK.si shows masses below 1 kg in grams: return kg
  return v;
}

module.exports = { load, parse, ROOT };
