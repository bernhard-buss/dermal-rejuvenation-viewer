// Smoke test: run the page script end to end, with no browser.
//
// tests/page.mjs only checks that the script compiles. A script can compile and
// still fail the moment it runs — on 2026-11-06 a `const` read before its
// declaration (temporal dead zone) blanked the whole page and passed every other
// check. This test executes the inline script against a stub DOM, lets the first
// render and the background work run, and fails on any error thrown along the way.
// It checks that the page *runs*, not that it looks right.
// Run: node tests/smoke.mjs
import { readFileSync } from "node:fs";
import vm from "node:vm";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const script = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).at(-1);
const errors = [];

// An element stands in for any DOM node: settable properties are kept, a few
// numbers that layout code reads are fixed, and anything else is a harmless no-op.
function element(id = "") {
  const store = { id, dataset: {}, style: {}, hidden: false, value: "0", textContent: "", innerHTML: "", children: [] };
  const ctx = new Proxy({}, {
    get: (_, k) => k === "measureText" ? () => ({ width: 10 })
      : k === "createImageData" || k === "getImageData" ? (w = 1, h = 1) => ({ width: w, height: h, data: new Uint8ClampedArray(Math.max(1, w * h * 4)) })
      : k === "canvas" ? el : () => undefined,
    set: () => true
  });
  const fixed = { width: 720, height: 420, clientWidth: 720, clientHeight: 420, offsetWidth: 720, offsetHeight: 420,
    scrollHeight: 420, offsetParent: {} };
  const el = new Proxy(store, {
    get(t, k) {
      if (k in t) return t[k];
      if (k in fixed) return fixed[k];
      if (k === "classList") return { add() {}, remove() {}, toggle() {}, contains: () => false };
      if (k === "getContext") return () => ctx;
      if (k === "getBoundingClientRect") return () => ({ left: 0, top: 0, right: 720, bottom: 420, width: 720, height: 420 });
      if (k === "querySelectorAll") return () => [];
      if (k === "querySelector" || k === "closest") return () => null;
      if (k === "getAttribute") return () => null;
      if (k === Symbol.iterator) return undefined;
      return () => undefined;                             // addEventListener, setAttribute, click, showModal, …
    },
    set(t, k, v) { t[k] = v; return true; }
  });
  return el;
}

const elements = new Map();
const byId = id => elements.get(id) || elements.set(id, element(id)).get(id);
const document = {
  getElementById: byId,
  querySelectorAll: () => [],
  querySelector: () => null,
  createElement: tag => element(tag),
  addEventListener() {}, removeEventListener() {},
  body: element("body"), documentElement: element("html"),
  scripts: [{ textContent: script }]
};
const storage = new Map();
const timers = [];
const ctx = {
  document, console,
  window: {}, addEventListener() {}, removeEventListener() {}, devicePixelRatio: 2, innerWidth: 1600, innerHeight: 1000,
  localStorage: { getItem: k => storage.get(k) ?? null, setItem: (k, v) => storage.set(k, String(v)), removeItem: k => storage.delete(k) },
  location: { search: "", hash: "", pathname: "/", origin: "http://localhost", href: "http://localhost/" },
  history: { replaceState() {}, pushState() {} },
  navigator: { clipboard: { writeText: async () => {} } },
  matchMedia: () => ({ matches: false, addEventListener() {} }),
  requestAnimationFrame: fn => { timers.push(fn); return timers.length; },
  cancelAnimationFrame() {},
  setTimeout: (fn, ms) => { timers.push(fn); return timers.length; },
  clearTimeout() {},
  fetch: async () => ({ ok: true, text: async () => "# Changelog\n" }),
  Worker: function () { throw new Error("no workers in the smoke test"); },   // exercises the main-thread fallback
  Blob, URL: { createObjectURL: () => "blob:smoke", revokeObjectURL() {} }, URLSearchParams, FileReader: function () {},
  ImageData: function (a, b, c) {                         // new ImageData(w, h) or new ImageData(data, w, h)
    if (typeof a === "number") { this.width = a; this.height = b; this.data = new Uint8ClampedArray(a * b * 4); }
    else { this.data = a; this.width = b; this.height = c; }
  },
  Image: function () {}, Path2D: function () {}, DOMParser: function () { this.parseFromString = () => document; },
  Math, JSON, Date, Number, String, Array, Object, Map, Set, Float64Array, Uint8ClampedArray, Promise, Symbol, Error, Infinity, NaN, isFinite
};
ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(readFileSync(new URL("../data/parameters.js", import.meta.url), "utf8"), ctx);
vm.runInContext(readFileSync(new URL("../data/claims.js", import.meta.url), "utf8"), ctx);

try {
  vm.runInContext(script, ctx, { filename: "index.html" });
} catch (e) {
  errors.push("while loading: " + (e.stack || e).toString().split("\n").slice(0, 3).join(" | "));
}
// let the scheduled renders and the background work (run on the main thread here) happen
for (let i = 0; i < 400 && timers.length && !errors.length; i++) {
  const fn = timers.shift();
  try { fn(0); } catch (e) { errors.push("in a scheduled task: " + (e.stack || e).toString().split("\n").slice(0, 3).join(" | ")); }
}

const left = byId("left").innerHTML;
if (!errors.length && !/id="step_tissue"/.test(left)) errors.push("the control panel was not built (no step 1 in #left)");
if (!errors.length && !byId("metrics").innerHTML) errors.push("the coverage panel was not filled");
if (!errors.length && !/^v\d/.test(byId("ver").textContent)) errors.push("the version chip is empty");

// Save YAML must read back here, value for value; DRV_YAML_OUT=FILE also writes it, so the
// pipeline's test suite can load it with `python -m dermsim --params FILE`.
if (!errors.length) {
  try {
    const yaml = ctx.paramsYaml(), before = { ...ctx.window.__drv.params() };
    if (!/^groups:/m.test(yaml) || !/primary: true/.test(yaml)) errors.push("Save YAML lacks the groups or the primary flags the pipeline requires");
    const back = ctx.readYamlish(yaml);
    for (const [k, v] of Object.entries(before)) if (k !== "pattern" && Math.abs(back.parameters[k].value - v) > 1e-3 * Math.max(1, Math.abs(v))) errors.push(`Save YAML: ${k} reads back as ${back.parameters[k].value}, not ${v}`);
    if (process.env.DRV_YAML_OUT) (await import("node:fs")).writeFileSync(process.env.DRV_YAML_OUT, yaml);
    // Load YAML accepts normalized design.show names and clamps z0 / zv to H
    ctx.applyFile(JSON.stringify({ parameters: { H: 800, z0: 1500, zv: 1500 }, design: { show: "concentration" } }), "t.json");
    if (ctx.window.__drv.state().mode !== "log" || ctx.window.__drv.params().z0 !== 780 || ctx.window.__drv.params().zv !== 800) errors.push("Load YAML: show=concentration or z0/zv clamping failed");
    ctx.applyFile(yaml, "parameters.yaml");
  } catch (e) { errors.push("Save YAML: " + (e.stack || e).toString().split("\n")[0]); }
}
// The basic model: the viewer looks its values up in the exported table and must give, selection for
// selection, what dermsim.params.basic_values gives (golden.json, "basic"): every age group, a spread
// of ages in years, both sexes, the skin model and measured body sites, and the earlier group keys.
if (!errors.length) {
  try {
    const golden = JSON.parse(readFileSync(new URL("../data/golden.json", import.meta.url), "utf8")).basic || [];
    if (!golden.length) errors.push("golden.json has no cases of the basic model");
    const drv = ctx.window.__drv, renamed = ctx.window.DRV_PARAMS.presets.renamed || {};
    let bad = 0;
    for (const c of golden) {
      const sel = { ...ctx.window.DRV_PARAMS.basic.defaults, years: "", ...c.sel };
      if (renamed[sel.age]) sel.age = renamed[sel.age];
      if (sel.years !== "") sel.years = String(sel.years);
      const got = drv.basicValues(sel);
      for (const [k, v] of Object.entries(c.values)) if (got[k] !== v && bad++ < 5) errors.push(`basic model ${JSON.stringify(c.sel)}: ${k} = ${got[k]}, the pipeline gives ${v}`);
      if (Object.keys(got).length !== Object.keys(c.values).length && bad++ < 5) errors.push(`basic model ${JSON.stringify(c.sel)}: sets ${Object.keys(got)} instead of ${Object.keys(c.values)}`);
      const sp = drv.basicSpread(sel);                               // the spread between persons, as dermsim.params.basic_spread (claim K117)
      for (const [k, s] of Object.entries(c.spread || {})) for (const f of ["mean", "sd", "lo", "hi"])
        if (!sp[k] || sp[k][f] !== s[f]) { if (bad++ < 5) errors.push(`spread ${JSON.stringify(c.sel)}: ${k}.${f} = ${sp[k] && sp[k][f]}, the pipeline gives ${s[f]}`); }
      if (Object.keys(sp).length !== Object.keys(c.spread || {}).length && bad++ < 5) errors.push(`spread ${JSON.stringify(c.sel)}: layers ${Object.keys(sp)} instead of ${Object.keys(c.spread || {})}`);
      const jn = drv.junctionOf(sel), gj = c.junction;                 // the junction, as dermsim.params.basic_junction (claim K119)
      const jg = jn && { amplitude: jn.amplitude.value, amplitude_kind: jn.amplitude.kind, density: jn.density && jn.density.value, per_mm2: jn.density && jn.density.per_mm2,
        density_kind: jn.density && jn.density.kind, period: jn.period, spacing: jn.spacing };
      if (!gj !== !jg && bad++ < 5) errors.push(`junction ${JSON.stringify(c.sel)}: ${jg ? "given" : "missing"}, the pipeline ${gj ? "gives one" : "gives none"}`);
      if (gj && jg) for (const [k, v] of Object.entries(gj)) if (jg[k] !== v && bad++ < 5) errors.push(`junction ${JSON.stringify(c.sel)}: ${k} = ${jg[k]}, the pipeline gives ${v}`);
    }
    // an age in years decides its group, travels in the address, and an earlier group key is read as its successor
    drv.setBasic("years", "47");
    if (drv.basic().age !== "age40to54" || !/(^|&)years=47(&|$)/.test(drv.stateQuery()) || /(^|&)age=/.test(drv.stateQuery())) errors.push("an age of 47 years should select the group 40–54 and travel as years=47 only: " + drv.stateQuery());
    drv.setBasic("age", "age13to25");
    if (drv.basic().years !== "" || !/(^|&)age=age13to25(&|$)/.test(drv.stateQuery())) errors.push("choosing a group should clear the age in years: " + drv.stateQuery());
    drv.setBasic("age", ctx.window.DRV_PARAMS.basic.defaults.age);
    if (drv.stateQuery() !== "") errors.push("back at the default selection the address should be empty: " + drv.stateQuery());
    if (!/<svg/.test(byId("bodyFig").innerHTML) || !/Papillary dermis thickness/.test(byId("bodyData").innerHTML)) errors.push("the figure of whose skin or its data table was not drawn");
    drv.setBasic("site", "forearm"); drv.drawBody();                   // the junction: magnified under the legend, and in the table
    if (!/Junction, ×/.test(byId("bodyColumn").innerHTML) || !/Junction height/.test(byId("bodyData").innerHTML) || !/Dermal papillae/.test(byId("bodyData").innerHTML)) errors.push("the junction of the forearm should be drawn and listed");
    drv.setBasic("site", "cheek"); drv.drawBody();
    if (!/flat: no papillae/.test(byId("bodyColumn").innerHTML) || /Dermal papillae/.test(byId("bodyData").innerHTML)) errors.push("the cheek's junction is flat, without papillae");
    drv.setBasic("site", ctx.window.DRV_PARAMS.basic.defaults.site); drv.zoomBody("body");
    // the face: every facial site has a place on the face and nothing else does; a facial site shows the face, a body site the body
    const faceSites = ctx.window.DRV_PARAMS.sites.groups.filter(g => g.region === "face").map(g => g.key), drawn = drv.faceAreas();
    if ([...faceSites].sort().join() !== [...drawn].sort().join()) errors.push(`the face draws ${drawn} for the facial sites ${faceSites}`);
    drv.setBasic("site", "cheek"); drv.drawBody();
    if (drv.bodyView() !== "face" || (byId("bodyFig").innerHTML.match(/data-site="/g) || []).length < faceSites.length) errors.push("a facial site should show the face with all its areas");
    drv.zoomBody("body");
    if (drv.bodyView() !== "body" || !/data-zoom="face"/.test(byId("bodyFig").innerHTML) || drv.basic().site !== "cheek") errors.push("back to the body should keep the selection and show the head as the way into the face");
    // the ethnicity suggests the skin type; a skin type chosen afterwards stays and changes nothing else
    const sug = ctx.window.DRV_PARAMS.basic.phototype_suggested;
    drv.setBasic("ethnicity", "African or African-American");
    if (drv.basic().phototype !== sug["African or African-American"].value) errors.push("choosing an ethnicity should set the skin type it suggests");
    if (/(^|&)phototype=/.test(drv.stateQuery())) errors.push("the suggested skin type should not travel in the address: " + drv.stateQuery());
    drv.setBasic("phototype", "II");
    if (drv.basic().ethnicity !== "African or African-American" || !/(^|&)phototype=II(&|$)/.test(drv.stateQuery())) errors.push("a skin type chosen by hand should stay and travel: " + drv.stateQuery());
    drv.setBasic("ethnicity", "Southeast Asian");
    if (drv.basic().phototype !== "II") errors.push("a group without a suggestion should leave the skin type as it is");
    drv.setBasic("ethnicity", ctx.window.DRV_PARAMS.basic.defaults.ethnicity);
    if (drv.basic().phototype !== ctx.window.DRV_PARAMS.basic.defaults.phototype) errors.push("the default ethnicity should give the default skin type");
    drv.setBasic("site", ctx.window.DRV_PARAMS.basic.defaults.site); drv.drawBody();
    if (drv.bodyView() !== "body") errors.push("the skin model should show the body");
  } catch (e) { errors.push("basic model: " + (e.stack || e).toString().split("\n").slice(0, 2).join(" | ")); }
}
// DRV_PACK_OUT=DIR writes the hand-off pack of the default design, so the pipeline's test suite
// can compare it byte for byte with `python -m dermsim scaffold --out`.
if (!errors.length && process.env.DRV_PACK_OUT) {
  try {
    const fs = await import("node:fs"), dir = process.env.DRV_PACK_OUT;
    fs.mkdirSync(dir, { recursive: true });
    for (const [name, [text]] of Object.entries(ctx.window.__drv.scFiles())) fs.writeFileSync(`${dir}/${name}`, text);
  } catch (e) { errors.push("hand-off pack: " + (e.stack || e).toString().split("\n")[0]); }
}
if (errors.length) { for (const e of errors) console.error("✗ " + e); process.exit(1); }
console.log(`smoke OK: the page script runs, builds ${(left.match(/class="panel step"/g) || []).length} steps and fills the panels`);
