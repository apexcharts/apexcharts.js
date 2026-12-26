var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a, b) => {
  for (var prop in b || (b = {}))
    if (__hasOwnProp.call(b, prop))
      __defNormalProp(a, prop, b[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b)) {
      if (__propIsEnum.call(b, prop))
        __defNormalProp(a, prop, b[prop]);
    }
  return a;
};
var __spreadProps = (a, b) => __defProps(a, __getOwnPropDescs(b));
var __objRest = (source, exclude) => {
  var target = {};
  for (var prop in source)
    if (__hasOwnProp.call(source, prop) && exclude.indexOf(prop) < 0)
      target[prop] = source[prop];
  if (source != null && __getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(source)) {
      if (exclude.indexOf(prop) < 0 && __propIsEnum.call(source, prop))
        target[prop] = source[prop];
    }
  return target;
};
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
/*!
 * ApexCharts v8.10.2
 * (c) 2018-2026 ApexCharts
 * License: https://apexcharts.com/license/ (MIT notices: NOTICE.md)
 */
import * as _core from "apexcharts/core";
import _core__default from "apexcharts/core";
const S = 1e3;
function x(t, e) {
  const n = t.length;
  if (0 === n) return NaN;
  if (1 === n) return t[0];
  const r = (n - 1) * e, s = Math.floor(r), i = Math.ceil(r);
  return s === i ? t[s] : t[s] + (t[i] - t[s]) * (r - s);
}
function A(t, e, n) {
  const r = t.length, s = (t2) => e / Math.max(1, Math.ceil(t2)), i = () => s(Math.log2(r) + 1);
  switch (n) {
    case "sqrt":
      return { width: s(Math.sqrt(r)), rule: "sqrt" };
    case "rice":
      return { width: s(2 * Math.cbrt(r)), rule: "rice" };
    case "scott": {
      const e2 = (function(t2) {
        const e3 = t2.length;
        if (e3 < 2) return 0;
        let n2 = 0;
        for (let r3 = 0; r3 < e3; r3++) n2 += t2[r3];
        const r2 = n2 / e3;
        let s2 = 0;
        for (let n3 = 0; n3 < e3; n3++) {
          const e4 = t2[n3] - r2;
          s2 += e4 * e4;
        }
        return Math.sqrt(s2 / e3);
      })(t);
      return e2 > 0 ? { width: 3.49 * e2 * Math.pow(r, -1 / 3), rule: "scott" } : { width: i(), rule: "sturges" };
    }
    case "fd": {
      const e2 = x(t, 0.75) - x(t, 0.25);
      return e2 > 0 ? { width: 2 * e2 * Math.pow(r, -1 / 3), rule: "fd" } : { width: i(), rule: "sturges" };
    }
    case "auto": {
      const e2 = i(), n2 = x(t, 0.75) - x(t, 0.25);
      if (n2 <= 0) return { width: e2, rule: "sturges" };
      const s2 = 2 * n2 * Math.pow(r, -1 / 3);
      return s2 < e2 ? { width: s2, rule: "fd" } : { width: e2, rule: "sturges" };
    }
    default:
      return { width: i(), rule: "sturges" };
  }
}
function k(t, e = {}) {
  if (!Array.isArray(t) || 0 === t.length) return null;
  const n = t.slice().sort(((t2, e2) => t2 - e2));
  let r = n[0], s = n[n.length - 1];
  const i = e.range;
  if (Array.isArray(i) && 2 === i.length) {
    const t2 = Number(i[0]), e2 = Number(i[1]);
    Number.isFinite(t2) && Number.isFinite(e2) && e2 > t2 && (r = t2, s = e2);
  }
  if (!(s > r)) {
    const t2 = Math.abs(r) > 0 ? 0.05 * Math.abs(r) : 0.5;
    return { edges: [r - t2, r + t2], binWidth: 2 * t2, rule: "single", capped: false };
  }
  const o = s - r;
  let l, a;
  if ("number" == typeof e.binWidth && e.binWidth > 0) l = e.binWidth, a = "binWidth";
  else if ("number" == typeof e.bins && e.bins >= 1) l = o / Math.floor(e.bins), a = "count";
  else {
    const t2 = A(n, o, "string" == typeof e.bins ? e.bins : "auto");
    l = t2.width, a = t2.rule;
  }
  (!Number.isFinite(l) || l <= 0) && (l = o);
  let c = Math.ceil(o / l);
  (!Number.isFinite(c) || c < 1) && (c = 1);
  let u = false;
  c > S && (c = S, u = true), l = o / c;
  const d = new Array(c + 1);
  for (let t2 = 0; t2 <= c; t2++) d[t2] = r + t2 * l;
  return d[c] = Math.max(d[c], s), { edges: d, binWidth: l, rule: a, capped: u };
}
function N(t, e) {
  const n = e.length - 1;
  if (!(t >= e[0]) || t > e[n]) return -1;
  if (t === e[n]) return n - 1;
  const r = (e[n] - e[0]) / n;
  if (r > 0) {
    let s2 = Math.floor((t - e[0]) / r);
    return s2 < 0 && (s2 = 0), s2 > n - 1 && (s2 = n - 1), t < e[s2] ? s2-- : t >= e[s2 + 1] && s2++, s2 < 0 || s2 > n - 1 ? -1 : s2;
  }
  let s = 0, i = n - 1;
  for (; s <= i; ) {
    const n2 = s + i >> 1;
    if (t < e[n2]) i = n2 - 1;
    else {
      if (!(t >= e[n2 + 1])) return n2;
      s = n2 + 1;
    }
  }
  return -1;
}
function C(t, e) {
  const n = new Array(Math.max(0, e.length - 1)).fill(0);
  for (let r = 0; r < t.length; r++) {
    const s = N(t[r], e);
    s >= 0 && n[s]++;
  }
  return n;
}
function pt(t) {
  const e = t.getRootNode ? t.getRootNode() : null;
  return e && (9 === e.nodeType || 11 === e.nodeType && "host" in e) ? e : t.ownerDocument || document;
}
function gt(t) {
  const e = "function" == typeof t.composedPath ? t.composedPath() : null;
  return (null == e ? void 0 : e.length) ? e[0] : t.target;
}
function St(t) {
  const e = [];
  let n = t;
  for (; n; ) {
    const t2 = pt(n);
    e.unshift(t2), n = 11 === t2.nodeType ? t2.host : null;
  }
  const r = [];
  for (const t2 of e) {
    for (const e3 of Array.from(t2.styleSheets || [])) r.push(e3);
    const e2 = t2.adoptedStyleSheets;
    if (e2) for (const t3 of e2) r.push(t3);
  }
  return r;
}
function ge({ background: t, dark: e, designSystemPaper: n, fromVariant: r, light: s, mode: i }) {
  return t && "transparent" !== t ? t : "dark" === i ? r && n || e : s || "#fff";
}
class ye {
  constructor(t = {}) {
    var _a;
    this.dark = null, this.contrast = null, this.handler = null;
    const e = (_a = t.host) != null ? _a : "undefined" == typeof window ? {} : window;
    if (this.dark = ve(e, "(prefers-color-scheme: dark)"), this.contrast = ve(e, "(prefers-contrast: more)"), !this.dark && !this.contrast) return;
    const n = t.onChange;
    n && (this.handler = () => n(this.state), we(this.dark, this.handler), we(this.contrast, this.handler));
  }
  get state() {
    var _a;
    var t, e;
    return { highContrast: (_a = null == (t = this.contrast) ? void 0 : t.matches) != null ? _a : false, mode: (null == (e = this.dark) ? void 0 : e.matches) ? "dark" : "light" };
  }
  get supports() {
    return { contrast: be(this.contrast), scheme: be(this.dark) };
  }
  dispose() {
    this.handler && (Me(this.dark, this.handler), Me(this.contrast, this.handler), this.handler = null), this.dark = null, this.contrast = null;
  }
}
function ve(t, e) {
  var _a;
  var n;
  try {
    return (_a = null == (n = t.matchMedia) ? void 0 : n.call(t, e)) != null ? _a : null;
  } catch (e2) {
    return null;
  }
}
function be(t) {
  return !!t && "not all" !== t.media;
}
function we(t, e) {
  t && ("function" == typeof t.addEventListener ? t.addEventListener("change", e) : "function" == typeof t.addListener && t.addListener(e));
}
function Me(t, e) {
  t && ("function" == typeof t.removeEventListener ? t.removeEventListener("change", e) : "function" == typeof t.removeListener && t.removeListener(e));
}
const AxesUtils = _core.__apex_axes_AxesUtils;
const Defaults = _core.__apex_Defaults;
const Series = _core.__apex_Series;
const Utils = _core.__apex_Utils;
const DateTime = _core.__apex_DateTime;
const Environment = _core.__apex_Environment_Environment;
const BrowserAPIs = _core.__apex_BrowserAPIs_BrowserAPIs;
const SVGNS = _core.__apex_math_SVGNS;
const fontFetches = {};
const fetchFont = (url, get) => fontFetches[url] || (fontFetches[url] = get(url).then(
  (v) => (setTimeout(() => delete fontFetches[url], 6e4), v),
  (e) => {
    delete fontFetches[url];
    throw e;
  }
));
class Exports {
  /**
   * @param {import('../types/internal').ChartStateW} w
   * @param {import('../types/internal').ChartContext} ctx
   */
  constructor(w, ctx) {
    this.w = w;
    this.ctx = ctx;
  }
  /**
   * @param {string} svgString
   */
  svgStringToNode(svgString) {
    const svgDoc = BrowserAPIs.getDOMParser().parseFromString(
      svgString,
      "image/svg+xml"
    );
    return svgDoc.documentElement;
  }
  /**
   * @param {any} svg
   * @param {number} scale
   */
  scaleSvgNode(svg, scale) {
    const svgWidth = parseFloat(svg.getAttributeNS(null, "width"));
    const svgHeight = parseFloat(svg.getAttributeNS(null, "height"));
    svg.setAttributeNS(null, "width", svgWidth * scale);
    svg.setAttributeNS(null, "height", svgHeight * scale);
    svg.setAttributeNS(null, "viewBox", "0 0 " + svgWidth + " " + svgHeight);
  }
  /**
   * Inline any Strata canvas series layer into the clone as an SVG `<image>`.
   * A serialized `<canvas>` loses its bitmap, so a canvas-mode export would drop
   * the series; an `<image>` carrying the canvas `toDataURL()` preserves it in
   * place. Because it replaces the `<foreignObject>` at the same DOM position,
   * the grid-behind / annotations-in-front z-order is retained automatically.
   * No-op in SVG mode (no series canvas present).
   * @param {any} clonedNode the cloned elWrap about to be serialized
   */
  inlineCanvasLayers(clonedNode) {
    const w = this.w;
    const XLINK = "http://www.w3.org/1999/xlink";
    const origCanvases = w.dom.elWrap.querySelectorAll(
      ".apexcharts-series-canvas"
    );
    if (!origCanvases.length) return;
    const clonedFOs = clonedNode.querySelectorAll(".apexcharts-canvas-series");
    for (let i = 0; i < origCanvases.length && i < clonedFOs.length; i++) {
      let dataURL;
      try {
        dataURL = /** @type {HTMLCanvasElement} */
        origCanvases[i].toDataURL();
      } catch (e) {
        continue;
      }
      const fo = clonedFOs[i];
      const img = BrowserAPIs.createElementNS(SVGNS, "image");
      img.setAttribute("x", fo.getAttribute("x") || "0");
      img.setAttribute("y", fo.getAttribute("y") || "0");
      img.setAttribute("width", fo.getAttribute("width") || "0");
      img.setAttribute("height", fo.getAttribute("height") || "0");
      img.setAttribute("href", dataURL);
      img.setAttributeNS(XLINK, "xlink:href", dataURL);
      if (fo.parentNode) fo.parentNode.replaceChild(img, fo);
    }
  }
  /**
   * `querySelectorAll` as a typed array. Both HTML and SVG elements carry
   * `style` / `classList`, but `NodeListOf<Element>` does not.
   * @param {ParentNode} root
   * @param {string} selector
   * @returns {Array<HTMLElement | SVGElement>}
   */
  queryStyleable(root, selector) {
    return (
      /** @type {Array<HTMLElement | SVGElement>} */
      Array.prototype.slice.call(root.querySelectorAll(selector))
    );
  }
  /**
   * Applies `styles` only where the element has no inline value for that
   * property yet.
   *
   * The rules being re-applied here came from a stylesheet, so anything a
   * module set inline has to keep winning exactly like it does in the live
   * DOM: `legend.fontSize` (Legend.js) and the heatmap gradient legend's
   * deliberate `display`/`overflow`/`padding` overrides on the legend wrap
   * (HeatmapGradientLegend.js) would otherwise be clobbered in the export.
   * @param {HTMLElement | SVGElement} el
   * @param {Record<string, string>} styles
   */
  setStyleDefaults(el, styles) {
    Object.keys(styles).forEach((prop) => {
      if (el.style.getPropertyValue(prop) === "") {
        el.style.setProperty(prop, styles[prop]);
      }
    });
  }
  /**
   * Bake CSS variables into the clone. A fill like `var(--brand)` or
   * `color-mix(in srgb, var(--brand) 85%, transparent)` only means something
   * under the page that defines the variable; in a saved SVG or PNG it has
   * nothing to resolve against and the mark loses its colour. Each such
   * attribute or inline style is replaced with the live element's computed
   * value. Runs on the fresh clone, before anything changes its shape, so
   * the two trees line up element for element.
   * @param {Element} live the chart's elWrap
   * @param {Element} clone its deep clone
   */
  resolveCssVars(live, clone) {
    const liveEls = [live, ...Array.from(live.querySelectorAll("*"))];
    const cloneEls = [clone, ...Array.from(clone.querySelectorAll("*"))];
    if (liveEls.length !== cloneEls.length) return;
    const attrs = ["fill", "stroke", "stop-color", "flood-color", "color"];
    cloneEls.forEach((el, k2) => {
      let cs = null;
      const value = (prop) => {
        cs = cs || BrowserAPIs.getComputedStyle(
          /** @type {any} */
          liveEls[k2]
        );
        return cs && cs.getPropertyValue ? cs.getPropertyValue(prop) : "";
      };
      attrs.forEach((a) => {
        const v = el.getAttribute(a);
        if (v && v.indexOf("var(") !== -1) {
          const resolved = value(a);
          if (resolved) el.setAttribute(a, resolved);
        }
      });
      const style = (
        /** @type {any} */
        el.style
      );
      if (!style || style.cssText.indexOf("var(") === -1) return;
      Array.from(style).forEach((prop) => {
        if (style.getPropertyValue(prop).indexOf("var(") !== -1) {
          const resolved = value(prop);
          if (resolved) style.setProperty(prop, resolved);
        }
      });
    });
  }
  /**
   * Re-applies, as inline styles on the clone, the rules that used to reach
   * the exported SVG through an injected `<style>` block. A strict
   * Content-Security-Policy without `'unsafe-inline'` blocks that block and
   * breaks the export, so the export must not depend on one. See #5146.
   *
   * Mirrors `src/assets/apexcharts-legend.css`. Interaction-only rules
   * (`cursor`, `pointer-events`) are carried over for parity even though they
   * do nothing in a static image; the layout rules are what matter.
   * @param {HTMLElement} clonedNode the cloned elWrap about to be serialized
   */
  applyExportStyles(clonedNode) {
    const w = this.w;
    this.queryStyleable(clonedNode, "style").forEach((el) => el.remove());
    this.queryStyleable(
      clonedNode,
      [
        ".apexcharts-tooltip",
        ".apexcharts-toolbar",
        ".apexcharts-xaxistooltip",
        ".apexcharts-yaxistooltip",
        ".apexcharts-xcrosshairs",
        ".apexcharts-ycrosshairs",
        ".apexcharts-zoom-rect",
        ".apexcharts-selection-rect"
      ].join(", ")
    ).forEach((el) => {
      el.style.setProperty("display", "none", "important");
    });
    this.queryStyleable(clonedNode, ".apexcharts-flip-y").forEach((el) => {
      this.setStyleDefaults(el, {
        transform: "scaleY(-1) translateY(-100%)",
        "transform-origin": "top",
        "transform-box": "fill-box"
      });
    });
    this.queryStyleable(clonedNode, ".apexcharts-flip-x").forEach((el) => {
      this.setStyleDefaults(el, {
        transform: "scaleX(-1)",
        "transform-origin": "center",
        "transform-box": "fill-box"
      });
    });
    if (!w.config.legend.show || !w.dom.elLegendWrap || !w.dom.elLegendWrap.children.length) {
      return;
    }
    this.queryStyleable(clonedNode, ".apexcharts-legend").forEach((el) => {
      this.setStyleDefaults(el, {
        display: "flex",
        overflow: "auto",
        padding: "0 10px"
      });
      const cl = el.classList;
      const isSide = cl.contains("apx-legend-position-left") || cl.contains("apx-legend-position-right");
      const isTopOrBottom = cl.contains("apx-legend-position-top") || cl.contains("apx-legend-position-bottom");
      if (cl.contains("apexcharts-legend-group-horizontal")) {
        this.setStyleDefaults(el, { "flex-direction": "column" });
      }
      if (isSide) {
        this.setStyleDefaults(el, { "flex-direction": "column", bottom: "0" });
      }
      if (isTopOrBottom) {
        this.setStyleDefaults(el, { "flex-wrap": "wrap" });
      }
      if (isSide || isTopOrBottom && cl.contains("apexcharts-align-left")) {
        this.setStyleDefaults(el, {
          "justify-content": "flex-start",
          "align-items": "flex-start"
        });
      } else if (isTopOrBottom && cl.contains("apexcharts-align-center")) {
        this.setStyleDefaults(el, {
          "justify-content": "center",
          "align-items": "center"
        });
      } else if (isTopOrBottom && cl.contains("apexcharts-align-right")) {
        this.setStyleDefaults(el, {
          "justify-content": "flex-end",
          "align-items": "flex-end"
        });
      }
    });
    this.queryStyleable(clonedNode, ".apexcharts-legend-group").forEach(
      (el) => {
        this.setStyleDefaults(el, { display: "flex" });
      }
    );
    this.queryStyleable(
      clonedNode,
      ".apexcharts-legend-group-vertical"
    ).forEach((el) => {
      this.setStyleDefaults(el, { "flex-direction": "column-reverse" });
    });
    this.queryStyleable(clonedNode, ".apexcharts-legend-series").forEach(
      (el) => {
        this.setStyleDefaults(el, {
          cursor: el.classList.contains("apexcharts-no-click") ? "auto" : "pointer",
          "line-height": "normal",
          display: "flex",
          "align-items": "center"
        });
      }
    );
    this.queryStyleable(clonedNode, ".apexcharts-legend-text").forEach((el) => {
      this.setStyleDefaults(el, {
        position: "relative",
        "font-size": "14px"
      });
    });
    this.queryStyleable(clonedNode, ".apexcharts-legend-marker").forEach(
      (el) => {
        this.setStyleDefaults(el, {
          position: "relative",
          display: "flex",
          "align-items": "center",
          "justify-content": "center",
          cursor: "pointer",
          "margin-right": "1px"
        });
      }
    );
    this.queryStyleable(clonedNode, ".apexcharts-inactive-legend").forEach(
      (el) => {
        this.setStyleDefaults(el, { opacity: "0.45" });
      }
    );
    this.queryStyleable(
      clonedNode,
      ".apexcharts-legend .apexcharts-hidden-zero-series, .apexcharts-legend .apexcharts-hidden-null-series"
    ).forEach((el) => {
      el.style.setProperty("display", "none", "important");
    });
  }
  /**
   * The colour a raster export paints under the chart.
   *
   * A PNG needs an opaque base, so `dataURI` fills the canvas before drawing
   * the SVG onto it. That fill used to be `#fff` whenever `chart.background`
   * was unset *or* `'transparent'`, which is wrong for a dark theme:
   * `theme.mode: 'dark'` moves `chart.foreColor` to a near-white `#f6f7f8` but
   * leaves the background alone, so `background: 'transparent'` produced
   * near-white labels, axes and legend on white — a PNG that looked like it had
   * lost all its text. See #2920.
   *
   * The unset-background case was already covered: `Core.setupElements` paints
   * the SVG paper `#343A3F` for a dark theme, and the clone carries that inline
   * style into the export. `'transparent'` is the gap, because it makes that
   * paper style transparent too and nothing is left to cover the white fill.
   *
   * An explicit non-transparent `chart.background` still wins, including one
   * written by the Facet `--apx-surface` token (Theme assigns it into the same
   * field).
   *
   * A dark mode the design system's variant filled leaves the paper
   * transparent on screen, over the page's own surface, so its raster base is
   * that surface when the sheet declares one (Ignite UI `--ig-surface-base`,
   * else `--ig-surface-500`), and the dark paper otherwise.
   * @returns {string}
   */
  resolveExportBackground() {
    var _a, _b, _c;
    const w = this.w;
    return ge({
      background: w.config.chart.background,
      mode: w.config.theme.mode,
      fromVariant: !!w.globals.variantModeApplied,
      designSystemPaper: (_c = (_b = (_a = this.ctx) == null ? void 0 : _a.theme) == null ? void 0 : _b.designSystem) == null ? void 0 : _c.paperCheck,
      dark: "#343A3F",
      light: "#fff"
    });
  }
  /**
   * Font families the rendered chart actually paints with.
   *
   * Read off the live DOM rather than the config: computed styles resolve
   * `chart.fontFamily`, every per-element `style.fontFamily` override, and any
   * family the chart inherits from the page, none of which are reliably
   * enumerable from config alone. The clone is not in the document, so its
   * computed styles would come back empty.
   * @returns {Set<string>}
   */
  collectFontFamilies() {
    const families = /* @__PURE__ */ new Set();
    const w = this.w;
    if (!Environment.isBrowser() || !w.dom.elWrap) return families;
    const els = this.queryStyleable(
      w.dom.elWrap,
      "text, tspan, .apexcharts-legend-text, .apexcharts-title-text, .apexcharts-subtitle-text"
    );
    const all = [w.dom.elWrap, ...els];
    all.forEach((el) => {
      const cs = (
        /** @type {any} */
        BrowserAPIs.getComputedStyle(
          /** @type {any} */
          el
        )
      );
      const ff = cs && cs.fontFamily;
      if (!ff) return;
      ff.split(",").forEach((name) => {
        const clean = name.trim().replace(/^['"]|['"]$/g, "");
        if (clean) families.add(clean.toLowerCase());
      });
    });
    return families;
  }
  /**
   * Every `@font-face` rule reachable from the document, as
   * `{ family, css, base }`, where `base` is the URL the rule's relative
   * `url()`s resolve against: its stylesheet, not the page.
   *
   * Same-origin sheets are read through `cssRules`, descending into `@import`
   * and grouping rules (`@media`, `@supports`, `@layer`). A cross-origin sheet
   * throws on that access, so it is re-fetched by href and its `@font-face`
   * blocks are pulled out of the text: that is the path that matters in
   * practice, since hosted webfonts (the subject of #3617) are exactly the
   * cross-origin case.
   * @returns {Promise<Array<{family: string, css: string, base: string}>>}
   */
  collectFontFaceRules() {
    if (!Environment.isBrowser()) return Promise.resolve([]);
    const found = [];
    const remote = [];
    const pushFromText = (cssText, base) => {
      const blocks = cssText.match(/@font-face\s*\{[^}]*\}/gi) || [];
      blocks.forEach((css) => {
        const m = css.match(/font-family\s*:\s*([^;}]+)/i);
        if (!m) return;
        const family = m[1].trim().replace(/^['"]|['"]$/g, "");
        found.push({ family: family.toLowerCase(), css, base });
      });
    };
    const walkRules = (rules, base) => {
      Array.from(rules).forEach((rule) => {
        if (rule.type === 5) {
          if (rule.cssText) pushFromText(rule.cssText, base);
        } else if (rule.styleSheet) {
          walkSheet(rule.styleSheet);
        } else if (rule.cssRules) {
          walkRules(rule.cssRules, base);
        }
      });
    };
    const walkSheet = (sheet) => {
      let rules = null;
      try {
        rules = sheet.cssRules;
      } catch (e) {
      }
      if (rules) {
        walkRules(rules, sheet.href || document.baseURI);
      } else if (sheet.href) {
        remote.push(
          fetchFont(
            sheet.href,
            (u) => fetch(u).then((r) => r.ok ? r.text() : Promise.reject())
          ).then((text) => pushFromText(text, sheet.href)).catch(() => {
          })
        );
      }
    };
    const el = this.w.dom.elWrap;
    (el ? St(el) : Array.from(document.styleSheets || [])).forEach(
      walkSheet
    );
    return Promise.all(remote).then(() => found);
  }
  /**
   * Inline the `@font-face` rules for the families the chart uses, with the
   * font files themselves as base64 data URIs, into the exported SVG.
   *
   * Needed because the export is a standalone document: rasterizing it through
   * `<img src="data:image/svg+xml,...">` gives it no access to the page's
   * stylesheets *or* its loaded fonts, and an SVG-as-image may not fetch
   * external resources at all. Without this the text silently reflows into a
   * generic fallback face. See #3617.
   *
   * `@font-face` only exists as a stylesheet construct, so unlike the rules in
   * `applyExportStyles` this cannot be expressed as inline styles and has to
   * ship as a `<style>` element. A page whose CSP forbids inline styles will
   * drop it and fall back to today's behaviour, which is why the whole thing is
   * best-effort: any failure leaves the export exactly as it was.
   * @param {any} svgNode the parsed outer <svg> about to be serialized
   * @returns {Promise<void>}
   */
  embedFonts(svgNode) {
    const w = this.w;
    if (!Environment.isBrowser() || !w.config.chart.toolbar.export.embedFonts || typeof fetch !== "function") {
      return Promise.resolve();
    }
    const used = this.collectFontFamilies();
    if (!used.size) return Promise.resolve();
    return this.collectFontFaceRules().then((faces) => {
      const wanted = faces.filter((f) => used.has(f.family));
      if (!wanted.length) return Promise.resolve([]);
      return Promise.all(
        wanted.map(
          (face) => this.inlineFontFaceUrls(face.css, face.base).catch(() => null)
        )
      );
    }).then((cssBlocks) => {
      const css = (cssBlocks || []).filter(Boolean).join("\n");
      if (!css) return;
      const style = BrowserAPIs.createElementNS(SVGNS, "style");
      style.textContent = css;
      svgNode.insertBefore(style, svgNode.firstChild);
    }).catch(() => {
    });
  }
  /**
   * Replace every remote `url(...)` in one `@font-face` block with a base64
   * data URI. Resolves to null if no url could be fetched, so the caller can
   * drop a block that would only reference unreachable files.
   * @param {string} css
   * @param {string} [base] the URL relative `url()`s resolve against
   * @returns {Promise<string | null>}
   */
  inlineFontFaceUrls(css, base) {
    const urls = [];
    const re = /url\(\s*(['"]?)([^'")]+)\1\s*\)/gi;
    let m;
    while ((m = re.exec(css)) !== null) {
      if (!m[2].startsWith("data:")) urls.push(m[2]);
    }
    if (!urls.length) return Promise.resolve(css.includes("data:") ? css : null);
    return Promise.all(
      urls.map((url) => {
        const href = base ? new URL(url, base).href : url;
        return fetchFont(href, (u) => this.fetchAsDataUri(u)).catch(() => {
        });
      })
    ).then((dataUris) => {
      let out = css;
      urls.forEach((url, i) => {
        if (dataUris[i]) out = out.split(url).join(dataUris[i]);
      });
      return out === css ? null : out;
    });
  }
  /**
   * Fetch a binary asset as a base64 data URI.
   *
   * Uses `fetch` rather than the `<img>`+canvas route in `getBase64FromUrl`:
   * that route only works for raster images and taints the canvas for any
   * response without CORS headers, whereas this works for fonts too and fails
   * cleanly when CORS denies it.
   * @param {string} url
   * @returns {Promise<string>}
   */
  fetchAsDataUri(url) {
    if (typeof fetch !== "function" || typeof btoa !== "function") {
      return Promise.reject(new Error("fetch unavailable"));
    }
    return fetch(url).then((res) => {
      if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
      const type = res.headers.get("content-type") || "application/octet-stream";
      return res.arrayBuffer().then((buf) => {
        const bytes = new Uint8Array(buf);
        let binary = "";
        const CHUNK = 32768;
        for (let i = 0; i < bytes.length; i += CHUNK) {
          binary += String.fromCharCode.apply(
            null,
            /** @type {any} */
            bytes.subarray(i, i + CHUNK)
          );
        }
        return `data:${type};base64,${btoa(binary)}`;
      });
    });
  }
  /**
   * Browser only: it reads the live chart's computed styles, fonts and
   * stylesheets. Parsing and serializing go through BrowserAPIs like the
   * rest of its DOM access.
   * @param {number} [_scale]
   */
  getSvgString(_scale) {
    return new Promise((resolve) => {
      var _a, _b, _c;
      const w = this.w;
      let scale = _scale || w.config.chart.toolbar.export.scale || w.config.chart.toolbar.export.width / w.globals.svgWidth;
      if (!scale) {
        scale = 1;
      }
      const width = w.globals.svgWidth * scale;
      const height = w.globals.svgHeight * scale;
      (_a = w.globals.layoutTween) == null ? void 0 : _a.finish();
      (_b = w.globals.circleTween) == null ? void 0 : _b.finish();
      (_c = w.globals.highlightTween) == null ? void 0 : _c.finish();
      [...w.globals.chromeTweens || []].forEach((finish) => finish());
      const clonedNode = (
        /** @type {HTMLElement} */
        w.dom.elWrap.cloneNode(true)
      );
      this.resolveCssVars(w.dom.elWrap, clonedNode);
      if (w.globals.variantModeApplied) {
        const paper = (
          /** @type {HTMLElement | null} */
          clonedNode.querySelector(".apexcharts-svg")
        );
        if (paper) paper.style.background = this.resolveExportBackground();
      }
      clonedNode.style.width = width + "px";
      clonedNode.style.height = height + "px";
      this.inlineCanvasLayers(clonedNode);
      this.applyExportStyles(clonedNode);
      const serializedNode = BrowserAPIs.getXMLSerializer().serializeToString(clonedNode);
      let svgString = `
        <svg xmlns="http://www.w3.org/2000/svg"
          version="1.1"
          xmlns:xlink="http://www.w3.org/1999/xlink"
          class="apexcharts-svg"
          xmlns:data="ApexChartsNS"
          transform="translate(0, 0)"
          width="${w.globals.svgWidth}px" height="${w.globals.svgHeight}px">
          <foreignObject width="100%" height="100%">
            <div xmlns="http://www.w3.org/1999/xhtml" style="width:${width}px; height:${height}px;">
              ${serializedNode}
            </div>
          </foreignObject>
        </svg>
      `;
      const svgNode = this.svgStringToNode(svgString);
      if (scale !== 1) {
        this.scaleSvgNode(svgNode, scale);
      }
      Promise.all([
        this.convertImagesToBase64(svgNode),
        this.embedFonts(svgNode)
      ]).then(() => {
        svgString = BrowserAPIs.getXMLSerializer().serializeToString(svgNode);
        resolve(svgString.replace(/&nbsp;/g, "&#160;"));
      });
    });
  }
  /**
   * Turn every remote `<image>` in the export into an inline data URI.
   *
   * This is not an optimisation: an SVG rasterized through `<img src="data:...">`
   * is not allowed to fetch external resources, so any href left pointing at a
   * URL vanishes from the PNG entirely. Image annotations and `hollow.image`
   * were disappearing from downloads for exactly this reason. See #3170.
   *
   * Two things were missing before. `SVGContainer.image()` writes `xlink:href`,
   * but Strata's inlined canvas layers and hand-authored `customSVG` markup use
   * the plain `href` form, and only the namespaced attribute was being read.
   * And conversion went through `<img>`+canvas, which taints (and therefore
   * throws) for any response without CORS headers, so a cross-origin icon,
   * the common case, silently failed. `fetch` is tried first and only falls
   * back to the canvas route, which still helps for a same-origin image on a
   * page whose CSP blocks `connect-src`.
   * @param {any} svgNode
   */
  convertImagesToBase64(svgNode) {
    const XLINK = "http://www.w3.org/1999/xlink";
    const images = svgNode.getElementsByTagName("image");
    const promises = Array.from(images).map((img) => {
      const nsHref = img.getAttributeNS(XLINK, "href");
      const plainHref = img.getAttribute("href");
      const href = nsHref || plainHref;
      if (!href || href.startsWith("data:")) return Promise.resolve();
      const write = (base64) => {
        if (nsHref) img.setAttributeNS(XLINK, "href", base64);
        if (plainHref || !nsHref) img.setAttribute("href", base64);
      };
      return this.fetchAsDataUri(href).then(write).catch(
        () => this.getBase64FromUrl(href).then(write).catch((error) => {
          console.error("Error converting image to base64:", error);
        })
      );
    });
    return Promise.all(promises);
  }
  /**
   * @param {string} url
   */
  getBase64FromUrl(url) {
    if (Environment.isSSR()) return Promise.resolve(url);
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = "Anonymous";
      img.onload = () => {
        const canvas = document.createElement("canvas");
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext("2d");
        if (ctx) ctx.drawImage(img, 0, 0);
        resolve(canvas.toDataURL());
      };
      img.onerror = reject;
      img.src = url;
    });
  }
  svgUrl() {
    return new Promise((resolve) => {
      this.getSvgString().then((svgData) => {
        const svgBlob = new Blob([svgData], {
          type: "image/svg+xml;charset=utf-8"
        });
        resolve(URL.createObjectURL(svgBlob));
      });
    });
  }
  /**
   * Resolves `{ imgURI: '' }` when the PNG cannot be made (no 2d context for
   * a canvas that size, an SVG the browser will not decode, a tainted
   * canvas), so a caller is never left waiting.
   * @param {Record<string, any> | undefined} options
   */
  dataURI(options) {
    if (Environment.isSSR()) return Promise.resolve({ imgURI: "" });
    return new Promise((resolve) => {
      const w = this.w;
      const fail = () => {
        console.warn("ApexCharts: the PNG export could not be rendered");
        resolve({ imgURI: "" });
      };
      const scale = options ? options.scale || options.width / w.globals.svgWidth : 1;
      const canvas = document.createElement("canvas");
      canvas.width = w.globals.svgWidth * scale;
      canvas.height = parseInt(w.dom.elWrap.style.height, 10) * scale;
      const canvasBg = this.resolveExportBackground();
      const ctx = canvas.getContext("2d");
      if (!ctx) return fail();
      ctx.fillStyle = canvasBg;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      this.getSvgString(scale).then((svgData) => {
        const svgUrl = "data:image/svg+xml," + encodeURIComponent(svgData);
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => {
          try {
            ctx.drawImage(img, 0, 0);
            const edgeCanvas = canvas;
            if (edgeCanvas.msToBlob) {
              const blob = edgeCanvas.msToBlob();
              resolve({ blob });
            } else {
              const imgURI = canvas.toDataURL("image/png");
              resolve({ imgURI });
            }
          } catch (e) {
            fail();
          }
        };
        img.onerror = fail;
        img.src = svgUrl;
      }).catch(fail);
    });
  }
  exportToSVG() {
    this.svgUrl().then((url) => {
      this.triggerDownload(
        url,
        this.w.config.chart.toolbar.export.svg.filename,
        ".svg"
      );
    });
  }
  exportToPng() {
    const scale = this.w.config.chart.toolbar.export.scale;
    const width = this.w.config.chart.toolbar.export.width;
    const option = scale ? { scale } : width ? { width } : void 0;
    this.dataURI(option).then(({ imgURI, blob }) => {
      if (blob) {
        navigator.msSaveOrOpenBlob(blob, this.w.globals.chartID + ".png");
      } else if (imgURI) {
        this.triggerDownload(
          imgURI,
          this.w.config.chart.toolbar.export.png.filename,
          ".png"
        );
      }
    });
  }
  /** @param {{ series?: any, fileName?: any, columnDelimiter?: string, lineDelimiter?: string }} opts */
  exportToCSV({
    series,
    fileName,
    columnDelimiter = ",",
    lineDelimiter = "\n"
  }) {
    const w = this.w;
    const gl = w.globals;
    const csvCfg = w.config.chart.toolbar.export.csv;
    const raw = !series && (gl.streamgraphRawSeries || gl.waterfallRawSeries || gl.dumbbellRawSeries);
    if (!series) series = raw || w.config.series;
    const hidden = new Set(
      raw && raw === gl.dumbbellRawSeries ? w.dumbbellData.hidden : gl.collapsedSeriesIndices
    );
    const rows = [];
    const body = [];
    const isDatetime = w.config.xaxis.type === "datetime";
    const utc = w.config.xaxis.labels.datetimeUTC;
    const csvSafe = (val, first) => {
      if (val == null || Utils.isNumber(val)) return val;
      const s = String(val);
      if (!isNaN(+s) || !first && /^\s*[+-]\s*$/.test(s)) return s;
      const t = s.replace(/([,;\t\r\n])(?=[\t\r"]*[=+\-@])/g, "$1'");
      return /^[=+\-@\t\r]/.test(t) ? `'${t}` : t;
    };
    const quote = (val, anySeparator) => {
      if (val == null) return "";
      const s = String(val);
      return /["\r\n]/.test(s) || anySeparator && /[,;\t]/.test(s) || columnDelimiter && s.includes(columnDelimiter) || lineDelimiter && s.includes(lineDelimiter) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const cell = (val, first) => quote(csvSafe(val, first), true);
    const formulaFree = (v) => v == null || typeof v === "number" || typeof v === "boolean" || v instanceof Date || typeof v === "string" && (v.trim() === "" || Number.isFinite(Number(v)));
    const formatterCell = (raw2, out, first) => (
      // A lone sign starting a row is guarded whatever the raw value was:
      // a reader using another list separator reads the row as one field.
      formulaFree(raw2) && !(first && /^\s*[+-]\s*$/.test(String(out != null ? out : ""))) ? quote(out) : cell(out, first)
    );
    const isDateCat = (cat) => {
      if (!isDatetime || cat == null || cat === "") return false;
      if (cat instanceof Date) return !isNaN(cat.getTime());
      if (typeof cat === "number") {
        return Number.isFinite(cat) && String(Math.abs(Math.trunc(cat))).length >= 10;
      }
      if (typeof cat !== "string") return false;
      const s = cat.trim();
      return s.length >= 10 && /\d{4}/.test(s) && !isNaN(new Date(s).getTime());
    };
    const datetimeText = (cat, withTime2) => {
      const d = new Date(cat);
      if (!utc) d.setTime(d.getTime() - d.getTimezoneOffset() * 6e4);
      if (withTime2) {
        return d.toISOString().slice(0, 23).replace("T", " ").replace(".000", "");
      }
      const [day, date, month, year] = d.toUTCString().split(" ");
      return `${day.slice(0, 3)} ${month} ${date} ${year}`;
    };
    const getFormattedCategory = (cat, withTime2) => {
      if (typeof csvCfg.categoryFormatter === "function") {
        return formatterCell(cat, csvCfg.categoryFormatter(cat), true);
      }
      if (cat == null) return "";
      if (isDateCat(cat)) return cell(datetimeText(cat, withTime2), true);
      return cell(cat, true);
    };
    const getFormattedValue = (value) => {
      return typeof csvCfg.valueFormatter === "function" ? formatterCell(value, csvCfg.valueFormatter(value)) : cell(value);
    };
    const dt = new DateTime(w);
    const formatChartDatetime = (value) => {
      const date = dt.getDate(value);
      if (!(date instanceof Date) || isNaN(date.getTime())) return value;
      const format = w.config.xaxis.labels.format;
      if (format) return dt.formatDate(date, format);
      const ms = utc ? date.getUTCMilliseconds() : date.getMilliseconds();
      return dt.formatDate(
        date,
        ms ? "yyyy-MM-dd HH:mm:ss.fff" : "yyyy-MM-dd HH:mm:ss"
      );
    };
    const rangeDatetime = (type, x2, value) => {
      if (typeof csvCfg.valueFormatter === "function") return false;
      if (type !== "rangeBar" && type !== "rangeArea") return false;
      if (!isDatetime || value == null || value === "") return false;
      if (typeof value !== "number" && !(value instanceof Date)) return false;
      if (gl.isBarHorizontal) return true;
      if (isDateCat(x2)) return false;
      if (value instanceof Date) return true;
      return Number.isFinite(value) && String(Math.abs(Math.trunc(value))).length >= 10;
    };
    const axesUtils = new AxesUtils(this.w, {
      theme: this.ctx.theme,
      timeScale: this.ctx.timeScale
    });
    const xFromScale = w.axisFlags.isXNumeric && !w.labelData.timescaleLabels.length;
    const xFormatter = w.config.xaxis.labels.formatter;
    const formatScaleX = typeof xFormatter === "function" && !Defaults.isFloorXLabelFormatter(w.config.xaxis);
    const dateFormatter = new DateTime(w).formatDate;
    const rowX = (i) => {
      if (!w.axisFlags.dataFormatXNumeric) return i + 1;
      const d = series.map((s) => {
        var _a;
        return (_a = s.data) == null ? void 0 : _a[i];
      }).find((d2) => d2 != null && typeof d2 === "object");
      const x2 = d == null ? void 0 : Array.isArray(d) ? d[0] : d.x;
      return x2 instanceof Date ? x2.getTime() : x2;
    };
    const scaleCat = (i) => {
      const x2 = rowX(i);
      if (x2 == null) return "";
      if (!formatScaleX) return String(x2);
      const label = xFormatter(x2, x2, { i, dateFormatter, w });
      if (label == null) return "";
      return Array.isArray(label) ? label : String(label);
    };
    const getCat = (i) => {
      let cat = "";
      if (!gl.axisCharts) {
        cat = w.config.labels[i];
      } else {
        if (w.config.xaxis.type === "category" || w.config.xaxis.convertedCatToNumeric) {
          if (gl.isBarHorizontal) {
            const lbFormatter = w.formatters.yLabelFormatters[0];
            const sr = new Series(this.ctx.w);
            const activeSeries = sr.getActiveConfigSeriesIndex();
            cat = lbFormatter(w.labelData.labels[i], {
              seriesIndex: activeSeries,
              dataPointIndex: i,
              w
            });
          } else if (xFromScale) {
            cat = scaleCat(i);
          } else {
            cat = axesUtils.getLabel(
              w.labelData.labels,
              w.labelData.timescaleLabels,
              0,
              i
            ).text;
          }
        }
        if (isDatetime) {
          if (w.config.xaxis.categories.length) {
            cat = w.config.xaxis.categories[i];
          } else if (w.config.labels.length) {
            cat = w.config.labels[i];
          }
        }
      }
      return Array.isArray(cat) ? cat.join(" ") : cat;
    };
    const cd = w.candleData;
    const rd = w.rangeData;
    const vd = w.violinData;
    const multi = series.length > 1;
    const cols = series.map((s, sI) => {
      var _a;
      const type = raw ? "" : s.type || w.config.chart.type;
      const fields = type === "candlestick" ? {
        open: cd.seriesCandleO,
        high: cd.seriesCandleH,
        low: cd.seriesCandleL,
        close: cd.seriesCandleC
      } : type === "boxPlot" ? {
        minimum: cd.seriesCandleO,
        q1: cd.seriesCandleH,
        median: cd.seriesCandleM,
        q3: cd.seriesCandleL,
        maximum: cd.seriesCandleC
      } : type === "rangeBar" || type === "rangeArea" ? { minimum: rd.seriesRangeStart, maximum: rd.seriesRangeEnd } : type === "violin" ? {
        minimum: vd.seriesViolinMin,
        maximum: vd.seriesViolinMax,
        observations: vd.seriesViolinPoints
      } : null;
      const name = String((_a = s.name) != null ? _a : `series-${sI}`) || `series-${sI}`;
      const keys = fields ? Object.keys(fields) : [name];
      return {
        head: (fields && multi ? keys.map((k2) => `${name} ${k2}`) : keys).map(
          (v) => cell(v)
        ),
        /** @param {number} i */
        cells: (i) => {
          var _a2, _b;
          const off = hidden.has(sI);
          if (!fields) {
            const d = off ? void 0 : (_a2 = s.data) == null ? void 0 : _a2[i];
            return [
              getFormattedValue(
                d && typeof d === "object" ? Array.isArray(d) ? d[1] : d.y : d
              )
            ];
          }
          const datum = off ? void 0 : (_b = s.data) == null ? void 0 : _b[i];
          const x2 = datum && typeof datum === "object" ? Array.isArray(datum) ? datum[0] : datum.x : void 0;
          return Object.values(fields).map((src) => {
            var _a3;
            const v = off ? void 0 : (_a3 = src == null ? void 0 : src[sI]) == null ? void 0 : _a3[i];
            if (Array.isArray(v)) return getFormattedValue(v.length);
            if (rangeDatetime(type, x2, v)) {
              return cell(formatChartDatetime(v));
            }
            return getFormattedValue(v);
          });
        }
      };
    });
    if (!gl.axisCharts) {
      rows.push(
        [csvCfg.headerCategory, csvCfg.headerValue].map((v) => cell(v)).join(columnDelimiter)
      );
      series.forEach((_, sI) => {
        rows.push(
          [
            getFormattedCategory(w.labelData.labels[sI]),
            getFormattedValue(hidden.has(sI) ? "" : w.seriesData.series[sI])
          ].join(columnDelimiter)
        );
      });
    } else {
      rows.push(
        [cell(csvCfg.headerCategory), ...cols.flatMap((c) => c.head)].join(
          columnDelimiter
        )
      );
      if (!gl.allSeriesHasEqualX && !w.config.xaxis.categories.length && !w.config.labels.length) {
        const byCategory = /* @__PURE__ */ new Map();
        series.forEach((s, sI) => {
          var _a;
          const seen = /* @__PURE__ */ new Map();
          (_a = s == null ? void 0 : s.data) == null ? void 0 : _a.forEach((d, i) => {
            if (!d || typeof d !== "object") return;
            const cat = Array.isArray(d) ? d[0] : d.x;
            const x2 = String(cat);
            const n = seen.get(x2) || 0;
            seen.set(x2, n + 1);
            const key = `${n}:${x2}`;
            let row = byCategory.get(key);
            if (!row) {
              row = { cat, values: cols.map((c) => c.head.map(() => "")) };
              byCategory.set(key, row);
            }
            row.values[sI] = cols[sI].cells(i);
          });
        });
        Array.from(byCategory.values()).sort((a, b) => {
          const aText = typeof a.cat === "string";
          const bText = typeof b.cat === "string";
          if (aText !== bText) return aText ? 1 : -1;
          if (!aText) return a.cat - b.cat;
          if (!w.axisFlags.isXNumeric) return 0;
          return a.cat < b.cat ? -1 : a.cat > b.cat ? 1 : 0;
        }).forEach(({ cat, values }) => body.push([cat, ...values.flat()]));
      } else {
        const len = Math.max(
          0,
          ...series.map((s) => {
            var _a;
            return ((_a = s.data) == null ? void 0 : _a.length) || 0;
          })
        );
        for (let i = 0; i < len; i++) {
          let cat = getCat(i);
          if (cat === null) continue;
          if (cat === void 0 || cat === "") {
            const d = series.map((s) => {
              var _a;
              return (_a = s.data) == null ? void 0 : _a[i];
            }).find((d2) => d2 != null);
            cat = d == null ? "" : Array.isArray(d) ? d[0] : d.x;
          }
          body.push([cat, ...cols.flatMap((c) => c.cells(i))]);
        }
      }
    }
    const dates = body.map((r) => r[0]).filter(isDateCat);
    const stamps = new Set(dates.map((c) => +new Date(c)));
    const withTime = new Set([...stamps].map((t) => datetimeText(t))).size < stamps.size;
    body.forEach(
      (r) => rows.push(
        [getFormattedCategory(r[0], withTime), ...r.slice(1)].join(
          columnDelimiter
        )
      )
    );
    this.triggerDownload(
      "data:text/csv; charset=utf-8," + encodeURIComponent("\uFEFF" + rows.join(lineDelimiter)),
      fileName ? fileName : csvCfg.filename,
      ".csv"
    );
  }
  /**
   * @param {string} href
   * @param {string} filename
   * @param {string} ext
   */
  triggerDownload(href, filename, ext) {
    if (Environment.isSSR()) return;
    const downloadLink = document.createElement("a");
    downloadLink.href = href;
    downloadLink.download = (filename ? filename : this.w.globals.chartID) + ext;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  }
}
_core__default.registerFeatures({ exports: Exports });
const CoreUtils = _core.__apex_CoreUtils;
const Dimensions = _core.__apex_dimensions_Dimensions;
const Graphics = _core.__apex_Graphics;
const apexchartsLegendCSS = ".apexcharts-flip-y{transform:scaleY(-1) translateY(-100%);transform-origin:top;transform-box:fill-box}.apexcharts-flip-x{transform:scaleX(-1);transform-origin:center;transform-box:fill-box}.apexcharts-legend{display:flex;overflow:auto;padding:0 10px}.apexcharts-legend.apexcharts-legend-group-horizontal{flex-direction:column}.apexcharts-legend-group{display:flex}.apexcharts-legend-group-vertical{flex-direction:column-reverse}.apexcharts-legend.apx-legend-position-bottom,.apexcharts-legend.apx-legend-position-top{flex-wrap:wrap}.apexcharts-legend.apx-legend-position-right,.apexcharts-legend.apx-legend-position-left{flex-direction:column;bottom:0}.apexcharts-legend.apx-legend-position-bottom.apexcharts-align-left,.apexcharts-legend.apx-legend-position-top.apexcharts-align-left,.apexcharts-legend.apx-legend-position-right,.apexcharts-legend.apx-legend-position-left{justify-content:flex-start;align-items:flex-start}.apexcharts-legend.apx-legend-position-bottom.apexcharts-align-center,.apexcharts-legend.apx-legend-position-top.apexcharts-align-center{justify-content:center;align-items:center}.apexcharts-legend.apx-legend-position-bottom.apexcharts-align-right,.apexcharts-legend.apx-legend-position-top.apexcharts-align-right{justify-content:flex-end;align-items:flex-end}.apexcharts-legend-series{cursor:pointer;line-height:normal;display:flex;align-items:center}.apexcharts-legend-text{position:relative;font-size:14px}.apexcharts-legend-text *,.apexcharts-legend-marker *{pointer-events:none}.apexcharts-legend-marker{position:relative;display:flex;align-items:center;justify-content:center;cursor:pointer;margin-right:1px}.apexcharts-legend-series.apexcharts-no-click{cursor:auto}.apexcharts-legend .apexcharts-hidden-zero-series,.apexcharts-legend .apexcharts-hidden-null-series{display:none!important}.apexcharts-inactive-legend{opacity:.45}";
let Helpers$1 = class Helpers {
  /**
   * @param {import('./Legend').default} lgCtx
   */
  constructor(lgCtx) {
    this.w = lgCtx.w;
    this.lgCtx = lgCtx;
  }
  getLegendStyles() {
    if (Environment.isSSR()) return null;
    const stylesheet = document.createElement("style");
    stylesheet.setAttribute("type", "text/css");
    const nonce = this.w.config.chart.nonce;
    if (nonce) {
      stylesheet.setAttribute("nonce", nonce);
    }
    const rule = document.createTextNode(apexchartsLegendCSS);
    stylesheet.appendChild(rule);
    return stylesheet;
  }
  getLegendDimensions() {
    const w = this.w;
    const currLegendsWrap = w.dom.baseEl.querySelector(".apexcharts-legend");
    if (!currLegendsWrap) {
      return { clwh: 0, clww: 0 };
    }
    const { width: currLegendsWrapWidth, height: currLegendsWrapHeight } = currLegendsWrap.getBoundingClientRect();
    return {
      clwh: currLegendsWrapHeight,
      clww: currLegendsWrapWidth
    };
  }
  appendToForeignObject() {
    var _a;
    const legendStyles = this.getLegendStyles();
    if (this.w.config.chart.injectStyleSheet !== false && legendStyles) {
      (_a = this.w.dom.elLegendForeign) == null ? void 0 : _a.appendChild(legendStyles);
    }
  }
  /**
   * @param {number} seriesCnt
   * @param {boolean} isHidden
   */
  toggleDataSeries(seriesCnt, isHidden) {
    var _a, _b, _c;
    const w = this.w;
    if (!w.dom.baseEl) return;
    if (w.globals.axisCharts || w.config.chart.type === "radialBar") {
      w.globals.resized = true;
      let seriesEl = null;
      let realIndex = null;
      w.globals.risingSeries = [];
      if (w.globals.axisCharts) {
        seriesEl = (_a = Array.prototype.find.call(
          w.dom.baseEl.querySelectorAll(".apexcharts-series"),
          (el) => el.getAttribute("data:realIndex") === String(seriesCnt)
        )) != null ? _a : null;
        if (!seriesEl) return;
        realIndex = parseInt((_b = seriesEl.getAttribute("data:realIndex")) != null ? _b : "", 10);
      } else {
        seriesEl = w.dom.baseEl.querySelector(
          `.apexcharts-series[rel='${seriesCnt + 1}']`
        );
        if (!seriesEl) return;
        realIndex = parseInt((_c = seriesEl.getAttribute("rel")) != null ? _c : "", 10) - 1;
      }
      if (isHidden) {
        const seriesToMakeVisible = [
          {
            cs: w.globals.collapsedSeries,
            csi: w.globals.collapsedSeriesIndices
          },
          {
            cs: w.globals.ancillaryCollapsedSeries,
            csi: w.globals.ancillaryCollapsedSeriesIndices
          }
        ];
        seriesToMakeVisible.forEach((r) => {
          const cs = (
            /** @type {any} */
            r.cs
          );
          const csi = (
            /** @type {any} */
            r.csi
          );
          this.riseCollapsedSeries(
            cs,
            csi,
            /** @type {number} */
            realIndex
          );
        });
      } else {
        this.hideSeries({ seriesEl, realIndex });
      }
    } else {
      w.globals.resized = true;
      w.globals.risingSeries = [];
      if (isHidden) {
        this.riseCollapsedSeries(
          w.globals.collapsedSeries,
          w.globals.collapsedSeriesIndices,
          seriesCnt
        );
      } else {
        const series = this.getSeriesAfterCollapsing({ realIndex: seriesCnt });
        this.lgCtx.updateSeries(
          series,
          w.config.chart.animations.dynamicAnimation.enabled
        );
      }
    }
  }
  /**
   * Non-axis "slice" container. A pie/donut/polarArea slice is normally a
   * top-level series element (numeric form: `series = [n, n, n]`), but object
   * form (`series = [{ data: [{ x, y, drilldown }, ...] }]`, which pie/donut
   * drilldown requires) packs every slice as a data point inside a single
   * series. Return the array that actually holds the slice values so a
   * slice/legend index addresses the right thing. Scoped to the pie family so
   * unit charts (which share this non-axis path) are untouched.
   * @param {any[]} series
   * @returns {any[]}
   */
  _nonAxisSliceContainer(series) {
    const type = this.w.config.chart.type;
    if ((type === "pie" || type === "donut" || type === "polarArea" || type === "sunburst" || type === "icicle") && series.length === 1 && series[0] && typeof series[0] === "object" && Array.isArray(series[0].data)) {
      return series[0].data;
    }
    return series;
  }
  /**
   * Read a non-axis slice value (handles `{ x, y }` data points and plain
   * numbers).
   * @param {any} sliceEntry
   * @returns {number}
   */
  _readSliceValue(sliceEntry) {
    if (this.w.config.chart.type === "unit" && sliceEntry && Array.isArray(sliceEntry.data)) {
      return sliceEntry.data;
    }
    return sliceEntry && typeof sliceEntry === "object" ? sliceEntry.y : sliceEntry;
  }
  /**
   * Write a non-axis slice value in place, preserving `{ x, drilldown, ... }`
   * on object data points.
   * @param {any[]} container
   * @param {number} i
   * @param {number} value
   */
  _writeSliceValue(container, i, value) {
    const entry = container[i];
    if (this.w.config.chart.type === "unit" && entry && Array.isArray(entry.data)) {
      entry.data = Array.isArray(value) ? value : [];
      return;
    }
    if (entry && typeof entry === "object") {
      entry.y = value;
    } else {
      container[i] = value;
    }
  }
  /** @param {{realIndex: any}} opts */
  getSeriesAfterCollapsing({ realIndex }) {
    var _a, _b;
    const w = this.w;
    const gl = w.globals;
    const series = gl.axisCharts ? Utils.copySeriesShallow(w.config.series) : Utils.clone(w.config.series);
    if (gl.axisCharts) {
      const yaxis = w.config.yaxis[gl.seriesYAxisReverseMap[realIndex]];
      const collapseData = {
        index: realIndex,
        data: series[realIndex].data.slice(),
        type: series[realIndex].type || w.config.chart.type,
        // The category name pins the hide across a data update that reorders or
        // regroups categories (e.g. a storyboard beat): the collapse is
        // reconciled by name, not index. See Series.reconcileCollapsedByName.
        name: (gl.seriesNames || [])[realIndex]
      };
      if (yaxis && yaxis.show && yaxis.showAlways) {
        if (gl.ancillaryCollapsedSeriesIndices.indexOf(realIndex) < 0) {
          gl.ancillaryCollapsedSeries.push(collapseData);
          gl.ancillaryCollapsedSeriesIndices.push(realIndex);
        }
      } else {
        if (gl.collapsedSeriesIndices.indexOf(realIndex) < 0) {
          gl.collapsedSeries.push(collapseData);
          gl.collapsedSeriesIndices.push(realIndex);
          const removeIndexOfRising = gl.risingSeries.indexOf(realIndex);
          gl.risingSeries.splice(removeIndexOfRising, 1);
        }
      }
    } else {
      if (gl.collapsedSeriesIndices.indexOf(realIndex) < 0) {
        const container = this._nonAxisSliceContainer(series);
        gl.collapsedSeries.push({
          index: realIndex,
          // Store the original slice VALUE so it can be restored on rise. In
          // object form this is a data point's `y`, not the whole series entry.
          data: this._readSliceValue(container[realIndex]),
          type: (
            /** @type {any} */
            (_b = (_a = w.config.series[realIndex]) == null ? void 0 : _a.type) != null ? _b : "line"
          ),
          // Pin the hide by category name so it survives a regroup (see above).
          name: (gl.seriesNames || [])[realIndex]
        });
        gl.collapsedSeriesIndices.push(realIndex);
      }
    }
    const seriesCount = gl.axisCharts ? w.config.series.length : this._nonAxisSliceContainer(series).length;
    gl.allSeriesCollapsed = gl.collapsedSeries.length + gl.ancillaryCollapsedSeries.length === seriesCount;
    return this._getSeriesBasedOnCollapsedState(series);
  }
  /** @param {{seriesEl: any, realIndex: any}} opts */
  hideSeries({ seriesEl, realIndex }) {
    const w = this.w;
    const series = this.getSeriesAfterCollapsing({
      realIndex
    });
    const seriesChildren = seriesEl.childNodes;
    for (let sc = 0; sc < seriesChildren.length; sc++) {
      if (seriesChildren[sc].classList.contains("apexcharts-series-markers-wrap")) {
        if (seriesChildren[sc].classList.contains("apexcharts-hide")) {
          seriesChildren[sc].classList.remove("apexcharts-hide");
        } else {
          seriesChildren[sc].classList.add("apexcharts-hide");
        }
      }
    }
    const animate = w.config.chart.animations.dynamicAnimation.enabled;
    if (animate) {
      w.globals.collapsingSeriesIndices = [realIndex];
    }
    const clearCollapsing = () => {
      w.globals.collapsingSeriesIndices = [];
    };
    const updated = this.lgCtx.updateSeries(series, animate);
    clearCollapsing();
    if (updated && typeof updated.then === "function") {
      updated.then(clearCollapsing, clearCollapsing);
    }
  }
  /**
   * @param {any[]} collapsedSeries
   * @param {number[]} seriesIndices
   * @param {number} realIndex
   */
  riseCollapsedSeries(collapsedSeries, seriesIndices, realIndex) {
    const w = this.w;
    let series = Utils.clone(w.config.series);
    if (collapsedSeries.length > 0) {
      for (let c = 0; c < collapsedSeries.length; c++) {
        if (collapsedSeries[c].index === realIndex) {
          if (w.globals.axisCharts) {
            series[realIndex].data = collapsedSeries[c].data.slice();
            series[realIndex].hidden = false;
          } else {
            const container = this._nonAxisSliceContainer(series);
            this._writeSliceValue(container, realIndex, collapsedSeries[c].data);
          }
          collapsedSeries.splice(c, 1);
          seriesIndices.splice(c, 1);
          w.globals.risingSeries.push(realIndex);
          c--;
        }
      }
      series = this._getSeriesBasedOnCollapsedState(series);
      const updated = this.lgCtx.updateSeries(
        series,
        w.config.chart.animations.dynamicAnimation.enabled
      );
      const settled = () => {
        w.globals.risingSeries = [];
      };
      if (updated && typeof updated.then === "function") {
        updated.then(settled, settled);
      } else {
        settled();
      }
    }
  }
  /**
   * @param {any[]} series
   */
  _getSeriesBasedOnCollapsedState(series) {
    const w = this.w;
    let collapsed = 0;
    if (w.globals.axisCharts) {
      series.forEach((s, sI) => {
        if (!(w.globals.collapsedSeriesIndices.indexOf(sI) < 0 && w.globals.ancillaryCollapsedSeriesIndices.indexOf(sI) < 0)) {
          series[sI].data = [];
          collapsed++;
        }
      });
    } else {
      const container = this._nonAxisSliceContainer(series);
      container.forEach((s, sI) => {
        if (!(w.globals.collapsedSeriesIndices.indexOf(sI) < 0)) {
          this._writeSliceValue(container, sI, 0);
          collapsed++;
        }
      });
    }
    const seriesCount = w.globals.axisCharts ? series.length : this._nonAxisSliceContainer(series).length;
    w.globals.allSeriesCollapsed = collapsed === seriesCount;
    return series;
  }
};
const DEFAULT_DIVERGING = ["#cf4d3f", "#8f9499", "#26a75b"];
const lerp = (a, b, t) => a + (b - a) * t;
function toHexPair(n) {
  const v = Math.max(0, Math.min(255, Math.round(n)));
  return v.toString(16).padStart(2, "0");
}
function mixColors(c1, c2, t) {
  const a = Utils.parseColor(normalizeHex(c1));
  const b = Utils.parseColor(normalizeHex(c2));
  if (!a || !b) return c1;
  return toHex(a.map((v, k2) => lerp(v, b[k2], t)));
}
function toHex(c) {
  return "#" + c.slice(0, 3).map(toHexPair).join("") + (c[3] < 1 ? toHexPair(c[3] * 255) : "");
}
function normalizeHex(c) {
  const rgba = typeof c === "string" ? Utils.parseColor(c.trim()) : null;
  return rgba ? toHex(rgba) : "#000000";
}
function colorValueOf(w, i, j) {
  const series = (
    /** @type {any} */
    w.config.series[i]
  );
  const datum = series && Array.isArray(series.data) ? series.data[j] : null;
  return colorValueOfDatum(w, datum, i, j);
}
function colorValueOfDatum(w, datum, i, j) {
  var _a, _b, _c;
  if (!datum || typeof datum !== "object") return null;
  const accessor = (_c = (_b = (_a = w.config.plotOptions) == null ? void 0 : _a.treemap) == null ? void 0 : _b.colorScale) == null ? void 0 : _c.colorValue;
  let raw;
  if (typeof accessor === "function") {
    raw = accessor(datum, { seriesIndex: i, dataPointIndex: j, w });
  } else if (typeof accessor === "string") {
    raw = datum[accessor];
  } else {
    raw = datum.colorValue;
  }
  if (raw == null) return null;
  const n = Number(raw);
  return Number.isFinite(n) ? n : null;
}
function resolveStops(cfg, min, max, midpoint, explicit, el) {
  const hex = (c) => normalizeHex(Utils.getThemeColor(c, el));
  if (explicit) {
    return cfg.stops.filter((s) => s && Number.isFinite(Number(s.value))).map((s) => ({
      value: Number(s.value),
      color: hex(s.color)
    })).sort((a, b) => a.value - b.value);
  }
  const colors = (Array.isArray(cfg.colors) && cfg.colors.length >= 2 ? cfg.colors : DEFAULT_DIVERGING).map(hex);
  const n = colors.length;
  if (midpoint != null && n >= 3) {
    const mid = Math.floor((n - 1) / 2);
    const out = [];
    for (let k2 = 0; k2 <= mid; k2++) {
      out.push({ value: lerp(min, midpoint, k2 / mid), color: colors[k2] });
    }
    for (let k2 = mid + 1; k2 < n; k2++) {
      out.push({
        value: lerp(midpoint, max, (k2 - mid) / (n - 1 - mid)),
        color: colors[k2]
      });
    }
    return out;
  }
  return colors.map((c, k2) => ({
    value: lerp(min, max, k2 / (n - 1)),
    color: c
  }));
}
function buildContinuousScale(w) {
  var _a, _b, _c, _d;
  const cs = (_c = (_b = (_a = w.config) == null ? void 0 : _a.plotOptions) == null ? void 0 : _b.treemap) == null ? void 0 : _c.colorScale;
  const cfg = cs && cs.gradient;
  if (!cfg) return null;
  if (cfg.enabled === false) return null;
  const series = (
    /** @type {any} */
    w.config.series || []
  );
  let dataMin = Infinity;
  let dataMax = -Infinity;
  let found = false;
  for (let i = 0; i < series.length; i++) {
    const data = series[i] && series[i].data;
    if (!Array.isArray(data)) continue;
    for (let j = 0; j < data.length; j++) {
      const v = colorValueOfDatum(w, data[j], i, j);
      if (v == null) continue;
      found = true;
      if (v < dataMin) dataMin = v;
      if (v > dataMax) dataMax = v;
    }
  }
  if (!found && cfg.enabled !== true) return null;
  if (!Number.isFinite(dataMin)) {
    dataMin = 0;
    dataMax = 0;
  }
  const pin = (v) => Number.isFinite(Number(v)) ? Number(v) : null;
  const pinMin = pin(cfg.min);
  const pinMax = pin(cfg.max);
  let min = pinMin != null ? pinMin : dataMin;
  let max = pinMax != null ? pinMax : dataMax;
  let midpoint = null;
  if (cfg.midpoint === null) {
    midpoint = null;
  } else if (Number.isFinite(Number(cfg.midpoint))) {
    midpoint = Number(cfg.midpoint);
  } else if (min < 0 && max > 0) {
    midpoint = 0;
  }
  if (midpoint != null && cfg.symmetric !== false && pinMin == null && pinMax == null) {
    const reach = Math.max(Math.abs(min - midpoint), Math.abs(max - midpoint));
    min = midpoint - reach;
    max = midpoint + reach;
  }
  if (max === min) {
    min -= 0.5;
    max += 0.5;
  }
  const explicit = Array.isArray(cfg.stops) && cfg.stops.length >= 2;
  const stops = resolveStops(cfg, min, max, midpoint, explicit, (_d = w.dom) == null ? void 0 : _d.elWrap);
  if (stops.length < 2) return null;
  if (explicit) {
    if (pinMin == null) min = Math.min(min, stops[0].value);
    if (pinMax == null) max = Math.max(max, stops[stops.length - 1].value);
  }
  const at = (v) => {
    if (!Number.isFinite(v)) return stops[Math.floor(stops.length / 2)].color;
    if (v <= stops[0].value) return stops[0].color;
    const last = stops[stops.length - 1];
    if (v >= last.value) return last.color;
    for (let k2 = 1; k2 < stops.length; k2++) {
      const hi = stops[k2];
      if (v <= hi.value) {
        const lo = stops[k2 - 1];
        const span2 = hi.value - lo.value;
        const t = span2 === 0 ? 0 : (v - lo.value) / span2;
        return mixColors(lo.color, hi.color, t);
      }
    }
    return last.color;
  };
  const span = max - min;
  const legendStops = stops.map((s) => {
    const v = Math.min(max, Math.max(min, s.value));
    return {
      percent: span && (v - min) / span,
      color: v === s.value ? s.color : at(v)
    };
  });
  return { min, max, midpoint, stops, at, legendStops };
}
function shadePercent(w, chartType, p, negRange) {
  const opts = w.config.plotOptions[chartType];
  const shadeIntensity = opts.shadeIntensity;
  const k2 = shadeIntensity * 1.25;
  if (w.globals.hasNegs || negRange) {
    return opts.reverseNegativeShade ? (p < 0 ? p : 1 - p) * k2 : p <= 0 ? 1 - (1 + p) * shadeIntensity : (1 - p) * shadeIntensity;
  }
  return chartType === "treemap" ? (1 - p) * k2 : 1 - p;
}
const TooltipUtils = _core.__apex_tooltip_Utils;
const Theme = _core.__apex_Theme;
const SVG_NS = "http://www.w3.org/2000/svg";
class HeatmapGradientLegend {
  /**
   * @param {import('../../types/internal').ChartStateW} w
   * @param {import('../../types/internal').ChartContext} ctx
   */
  constructor(w, ctx) {
    this.w = w;
    this.ctx = ctx;
    this.svgEl = null;
    this.arrowEl = null;
    this.hoverValueEl = null;
    this._min = 0;
    this._max = 0;
    this._geom = null;
    this._grad = null;
    this._bandHitEls = [];
    this._activeBandIndex = -1;
    this._targetEl = null;
    this.panelsW = null;
    this._onCellEnter = this._onCellEnter.bind(this);
    this._onCellLeave = this._onCellLeave.bind(this);
    this._onBandEnter = this._onBandEnter.bind(this);
    this._onBandLeave = this._onBandLeave.bind(this);
  }
  /** Default value formatter for min/max labels and the hover tooltip. */
  _getFormatter() {
    const cfg = this._cfg();
    if (typeof cfg.formatter === "function") return cfg.formatter;
    return (v) => {
      if (!Number.isFinite(v)) return String(v);
      const abs = Math.abs(v);
      if (abs >= 1e3) return v.toFixed(0);
      if (abs >= 10) return v.toFixed(1);
      return v.toFixed(2);
    };
  }
  /**
   * The colorScale of whichever chart type is being drawn. Every chart type
   * that encodes a value as colour carries the same `colorScale` shape, so one
   * strip serves them all rather than a near-copy per type.
   * @param {any} w
   */
  static colorScaleOf(w) {
    var _a, _b, _c, _d, _e;
    const type = (_b = (_a = w == null ? void 0 : w.config) == null ? void 0 : _a.chart) == null ? void 0 : _b.type;
    if (!type) return null;
    return ((_e = (_d = (_c = w == null ? void 0 : w.config) == null ? void 0 : _c.plotOptions) == null ? void 0 : _d[type]) == null ? void 0 : _e.colorScale) || null;
  }
  /**
   * @param {any} w
   */
  static configFor(w) {
    const cs = HeatmapGradientLegend.colorScaleOf(w);
    return cs && cs.gradientLegend || null;
  }
  /** This instance's gradient-legend config. */
  _cfg() {
    return HeatmapGradientLegend.configFor(this.w) || {};
  }
  /**
   * True when the user has opted into the gradient legend variant.
   * @param {any} w
   */
  static isEnabled(w) {
    if (!HeatmapGradientLegend.supports(w)) return false;
    const cfg = HeatmapGradientLegend.configFor(w);
    return !!(cfg && cfg.enabled);
  }
  /**
   * Chart types this legend can serve: those that encode a value as colour
   * through a `colorScale`. Everything else gets the categorical legend.
   * @param {any} w
   */
  static supports(w) {
    var _a, _b;
    const type = (_b = (_a = w == null ? void 0 : w.config) == null ? void 0 : _a.chart) == null ? void 0 : _b.type;
    return type === "heatmap" || type === "treemap";
  }
  /**
   * Build the gradient legend DOM into `elLegendWrap`.
   * Caller is responsible for clearing the wrap first.
   * @param {HTMLElement|null} [targetEl] detached mode: draw into this
   *   element instead (a trellis's shared legend slot); the host owns layout,
   *   so all plot-relative positioning is skipped.
   */
  draw(targetEl = null) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    const w = this.w;
    this._targetEl = targetEl;
    const elLegendWrap = (
      /** @type {HTMLElement} */
      targetEl || w.dom.elLegendWrap
    );
    if (!elLegendWrap) return;
    const cfg = this._cfg();
    const position = w.config.legend.position;
    const isVertical = position === "left" || position === "right";
    const arrowSize = (_b = (_a = cfg.arrow) == null ? void 0 : _a.size) != null ? _b : 8;
    const arrowGutter = arrowSize + 4;
    const labelPadAlongStrip = cfg.showLabels ? 28 : 4;
    const labelPadAcrossStrip = cfg.showLabels ? 20 : 4;
    const minLabelWidth = cfg.showLabels ? 44 : 0;
    const stripLength = this._resolveStripLength(isVertical ? cfg.height : cfg.width, isVertical);
    const stripThickness = cfg.thickness;
    const svgWidth = isVertical ? Math.max(stripThickness + arrowGutter + 4, minLabelWidth) : stripLength + labelPadAlongStrip * 2;
    const svgHeight = isVertical ? stripLength + labelPadAcrossStrip * 2 : stripThickness + arrowGutter + 4;
    const verticalGroupWidth = stripThickness + arrowGutter;
    const verticalGroupLeftPad = (svgWidth - verticalGroupWidth) / 2;
    const stripX = isVertical ? position === "left" ? verticalGroupLeftPad : verticalGroupLeftPad + arrowGutter : labelPadAlongStrip;
    const stripY = isVertical ? labelPadAcrossStrip : position === "top" ? arrowGutter : 4;
    const svg = BrowserAPIs.createElementNS(SVG_NS, "svg");
    svg.setAttribute(
      "class",
      "apexcharts-heatmap-gradient-legend apexcharts-gradient-legend"
    );
    svg.setAttribute("width", String(svgWidth));
    svg.setAttribute("height", String(svgHeight));
    svg.setAttribute("overflow", "visible");
    const defs = BrowserAPIs.createElementNS(SVG_NS, "defs");
    const gradId = `apexcharts-heatmap-gradient-${w.globals.cuid}`;
    const linearGrad = BrowserAPIs.createElementNS(SVG_NS, "linearGradient");
    linearGrad.setAttribute("id", gradId);
    if (isVertical) {
      linearGrad.setAttribute("x1", "0");
      linearGrad.setAttribute("y1", "1");
      linearGrad.setAttribute("x2", "0");
      linearGrad.setAttribute("y2", "0");
    } else {
      linearGrad.setAttribute("x1", "0");
      linearGrad.setAttribute("y1", "0");
      linearGrad.setAttribute("x2", "1");
      linearGrad.setAttribute("y2", "0");
    }
    this._grad = linearGrad;
    const { min, max, bands } = this._paintStops();
    defs.appendChild(linearGrad);
    svg.appendChild(defs);
    const rect = BrowserAPIs.createElementNS(SVG_NS, "rect");
    rect.setAttribute("x", String(stripX));
    rect.setAttribute("y", String(stripY));
    rect.setAttribute("width", String(isVertical ? stripThickness : stripLength));
    rect.setAttribute("height", String(isVertical ? stripLength : stripThickness));
    rect.setAttribute("rx", String(Theme.radius(w, 2)));
    rect.setAttribute("fill", `url(#${gradId})`);
    svg.appendChild(rect);
    if (cfg.showLabels) {
      const labelColor = ((_c = cfg.labelStyle) == null ? void 0 : _c.colors) || (Array.isArray(w.config.legend.labels.colors) ? w.config.legend.labels.colors[0] : w.config.legend.labels.colors) || w.config.chart.foreColor;
      const labelFontSize = ((_d = cfg.labelStyle) == null ? void 0 : _d.fontSize) || "11px";
      const labelFontFamily = ((_e = cfg.labelStyle) == null ? void 0 : _e.fontFamily) || w.config.chart.fontFamily;
      const fmt = this._getFormatter();
      const makeLabel = (text, x2, y, anchor) => {
        const t = BrowserAPIs.createElementNS(SVG_NS, "text");
        t.setAttribute("x", String(x2));
        t.setAttribute("y", String(y));
        t.setAttribute("text-anchor", anchor);
        t.setAttribute("dominant-baseline", "middle");
        t.setAttribute("fill", labelColor);
        t.setAttribute("font-size", labelFontSize);
        if (labelFontFamily) t.setAttribute("font-family", labelFontFamily);
        t.textContent = String(text);
        return t;
      };
      if (isVertical) {
        const midX = stripX + stripThickness / 2;
        svg.appendChild(makeLabel(fmt(min), midX, stripY + stripLength + 10, "middle"));
        svg.appendChild(makeLabel(fmt(max), midX, stripY - 10, "middle"));
      } else {
        const midY = stripY + stripThickness / 2;
        svg.appendChild(makeLabel(fmt(min), stripX - 6, midY, "end"));
        svg.appendChild(makeLabel(fmt(max), stripX + stripLength + 6, midY, "start"));
      }
    }
    const arrowColor = ((_f = cfg.arrow) == null ? void 0 : _f.color) || w.config.chart.foreColor;
    const arrow = this._buildArrow(arrowColor);
    svg.appendChild(arrow);
    this.arrowEl = arrow;
    this._bandHitEls = [];
    if (w.config.legend.onItemHover.highlightDataSeries && bands.length > 0) {
      bands.forEach((b) => {
        const hit = BrowserAPIs.createElementNS(SVG_NS, "rect");
        if (isVertical) {
          const yTop = stripY + stripLength - b.p2 * stripLength;
          const yBot = stripY + stripLength - b.p1 * stripLength;
          hit.setAttribute("x", String(stripX));
          hit.setAttribute("y", String(yTop));
          hit.setAttribute("width", String(stripThickness));
          hit.setAttribute("height", String(Math.max(0, yBot - yTop)));
        } else {
          hit.setAttribute("x", String(stripX + b.p1 * stripLength));
          hit.setAttribute("y", String(stripY));
          hit.setAttribute(
            "width",
            String(Math.max(0, (b.p2 - b.p1) * stripLength))
          );
          hit.setAttribute("height", String(stripThickness));
        }
        hit.setAttribute("fill", "transparent");
        hit.setAttribute("class", "apexcharts-heatmap-gradient-band");
        hit.setAttribute("data:range-index", String(b.index));
        hit.style.cursor = "pointer";
        svg.appendChild(hit);
        this._bandHitEls.push(hit);
      });
    }
    this._geom = {
      isVertical,
      position,
      stripX,
      stripY,
      stripLength,
      stripThickness,
      arrowSize,
      svgWidth,
      svgHeight
    };
    if (cfg.showHoverValue) {
      const tt = BrowserAPIs.createElement("div");
      tt.classList.add("apexcharts-heatmap-gradient-legend-value");
      tt.style.position = "absolute";
      tt.style.fontSize = ((_g = cfg.labelStyle) == null ? void 0 : _g.fontSize) || "11px";
      tt.style.fontFamily = ((_h = cfg.labelStyle) == null ? void 0 : _h.fontFamily) || w.config.chart.fontFamily || "";
      tt.style.background = "rgba(0,0,0,0.65)";
      tt.style.color = "#fff";
      tt.style.padding = "2px 6px";
      tt.style.borderRadius = `${Theme.radius(w, 3)}px`;
      tt.style.pointerEvents = "none";
      tt.style.whiteSpace = "nowrap";
      tt.style.opacity = "0";
      tt.style.transition = "opacity 120ms ease";
      this.hoverValueEl = tt;
    }
    elLegendWrap.classList.add("apexcharts-heatmap-gradient-legend-wrap");
    elLegendWrap.classList.add(
      "apx-legend-position-" + position
    );
    elLegendWrap.appendChild(svg);
    if (this.hoverValueEl) elLegendWrap.appendChild(this.hoverValueEl);
    this.svgEl = svg;
    if (targetEl) {
      elLegendWrap.style.width = svgWidth + "px";
      elLegendWrap.style.height = svgHeight + "px";
      elLegendWrap.style.position = "relative";
      elLegendWrap.style.overflow = "visible";
    } else {
      this._applyWrapAlignment(elLegendWrap, position, isVertical, svgWidth, svgHeight);
    }
    this._attachHoverListeners();
    this._attachBandHoverListeners();
  }
  /**
   * Resolve a configured length (number = px, string ending in '%' =
   * percentage of the chart's SVG width/height) to a pixel length.
   * @param {number|string} value
   * @param {boolean} isVertical
   * @returns {number}
   */
  _resolveStripLength(value, isVertical) {
    const w = this.w;
    const basis = isVertical ? w.globals.svgHeight || w.config.chart.height || 300 : w.globals.svgWidth || w.config.chart.width || 600;
    if (typeof value === "string") {
      const trimmed = value.trim();
      if (trimmed.endsWith("%")) {
        const pct = parseFloat(trimmed) || 0;
        return Math.max(20, basis * pct / 100);
      }
      const n = parseFloat(trimmed);
      return Number.isFinite(n) ? n : 200;
    }
    if (typeof value === "number" && Number.isFinite(value)) return value;
    return 200;
  }
  /**
   * Position the legend wrap and align the gradient strip within it. The
   * wrap spans the chart's long axis (full width for top/bottom; full
   * height for left/right) and uses flexbox to honor the `align` config.
   * Bypasses the standard `setLegendWrapXY` which sizes the wrap to its
   * content.
   * @param {HTMLElement} elLegendWrap
   * @param {'top'|'right'|'bottom'|'left'} position
   * @param {boolean} isVertical
   * @param {number} svgWidth
   * @param {number} svgHeight
   */
  _applyWrapAlignment(elLegendWrap, position, isVertical, svgWidth, svgHeight) {
    const w = this.w;
    const cfg = this._cfg();
    const align = cfg.align || "center";
    const edgePad = 12;
    const chartWidth = w.globals.svgWidth || w.config.chart.width || 600;
    const chartHeight = w.globals.svgHeight || w.config.chart.height || 300;
    const userOffsetX = w.config.legend.offsetX || 0;
    const userOffsetY = w.config.legend.offsetY || 0;
    elLegendWrap.style.position = "absolute";
    elLegendWrap.style.display = "block";
    elLegendWrap.style.overflow = "visible";
    elLegendWrap.style.padding = "0";
    elLegendWrap.style.width = svgWidth + "px";
    elLegendWrap.style.height = svgHeight + "px";
    elLegendWrap.style.right = "auto";
    elLegendWrap.style.bottom = "auto";
    if (isVertical) {
      const availableHeight = chartHeight - svgHeight - edgePad * 2;
      let y;
      if (align === "start") y = edgePad;
      else if (align === "end") y = edgePad + Math.max(0, availableHeight);
      else y = edgePad + Math.max(0, availableHeight) / 2;
      elLegendWrap.style.top = y + userOffsetY + "px";
      if (position === "left") {
        elLegendWrap.style.left = edgePad + userOffsetX + "px";
      } else {
        elLegendWrap.style.left = chartWidth - svgWidth - edgePad + userOffsetX + "px";
      }
    } else {
      const availableWidth = chartWidth - svgWidth - edgePad * 2;
      let x2;
      if (align === "start") x2 = edgePad;
      else if (align === "end") x2 = edgePad + Math.max(0, availableWidth);
      else x2 = edgePad + Math.max(0, availableWidth) / 2;
      elLegendWrap.style.left = x2 + userOffsetX + "px";
      if (position === "top") {
        elLegendWrap.style.top = edgePad + userOffsetY + "px";
      } else {
        elLegendWrap.style.top = chartHeight - svgHeight - edgePad + userOffsetY + "px";
      }
    }
  }
  /**
   * Re-position the strip once the final layout is known.
   *
   * `_applyWrapAlignment` (called during `draw()`, before `plotCoords()`) can
   * only pin to the chart's outer edge. This runs after layout — when
   * `translateX/Y`, `gridWidth/Height` and `xAxisHeight` are populated — and:
   *   - centers the strip within its reserved band on the perpendicular axis
   *     (between the title and the plot for `top`; the x-axis and the chart
   *     bottom for `bottom`; the chart edge and the plot for `left`/`right`),
   *     so the slack is split evenly instead of dumped on one side, and
   *   - aligns it along the plot's own extent (so `align: 'center'` centers
   *     over the heatmap, not the whole canvas).
   * Honors `legend.offsetX/offsetY` for user nudging. Safe to call repeatedly.
   */
  repositionToPlot() {
    var _a, _b;
    if (this._grad) this._paintStops();
    if (!Environment.isBrowser()) return;
    if (this._targetEl) return;
    const w = this.w;
    const g = w.globals;
    const wrap = (
      /** @type {HTMLElement} */
      w.dom.elLegendWrap
    );
    if (!wrap || !this._geom) return;
    if (!Number.isFinite(g.gridWidth) || !Number.isFinite(g.gridHeight)) return;
    const { isVertical, position, svgWidth, svgHeight, stripX, stripY, stripThickness } = this._geom;
    const align = this._cfg().align || "center";
    const ox = w.config.legend.offsetX || 0;
    const oy = w.config.legend.offsetY || 0;
    const dimHelpers = (_b = (_a = this.ctx) == null ? void 0 : _a.dimensions) == null ? void 0 : _b.dimHelpers;
    const titleArea = dimHelpers ? dimHelpers.getTitleSubtitleCoords("title").height + dimHelpers.getTitleSubtitleCoords("subtitle").height : 0;
    const xAxisArea = w.layout.xAxisHeight || 0;
    const alongOffset = (extent, size) => {
      const avail = Math.max(0, extent - size);
      if (align === "start") return 0;
      if (align === "end") return avail;
      return avail / 2;
    };
    if (isVertical) {
      wrap.style.top = g.translateY + alongOffset(g.gridHeight, svgHeight) + oy + "px";
      const bandStart = position === "left" ? 0 : g.translateX + g.gridWidth;
      const bandEnd = position === "left" ? g.translateX : g.svgWidth;
      const stripCenter = (bandStart + bandEnd) / 2;
      wrap.style.left = stripCenter - stripX - stripThickness / 2 + ox + "px";
    } else {
      wrap.style.left = g.translateX + alongOffset(g.gridWidth, svgWidth) + ox + "px";
      const bandStart = position === "top" ? titleArea : g.translateY + g.gridHeight + xAxisArea;
      const bandEnd = position === "top" ? g.translateY : g.svgHeight;
      const stripCenter = (bandStart + bandEnd) / 2;
      wrap.style.top = stripCenter - stripY - stripThickness / 2 + oy + "px";
    }
    BrowserAPIs.requestAnimationFrame(() => this._enforceMinPlotGap());
  }
  /**
   * Guarantee a minimum gap between the strip's chart-facing edge and the plot.
   * Measured in viewport space (immune to the wrap↔SVG coordinate offset) and
   * applied as a *relative* shift to the wrap's current position, so it only
   * nudges a strip that ended up too close — placements with ample room are
   * left exactly where centering put them. Runs post-paint (see caller).
   */
  _enforceMinPlotGap() {
    const w = this.w;
    const wrap = (
      /** @type {HTMLElement} */
      w.dom.elLegendWrap
    );
    const strip = this.svgEl && this.svgEl.querySelector("rect");
    if (!wrap || !strip || !this._geom) return;
    if (!w.dom.baseEl || !w.dom.baseEl.querySelector(".apexcharts-svg")) return;
    const s = strip.getBoundingClientRect();
    const plot = TooltipUtils.plotRect(w);
    if (!s.width || !s.height || !plot.width || !plot.height) return;
    const gr = {
      left: plot.left,
      right: plot.left + plot.width,
      top: plot.top,
      bottom: plot.top + plot.height
    };
    const zoom = plot.zoom;
    const MIN_GAP = 16;
    const { isVertical, position } = this._geom;
    if (isVertical) {
      const gap = (position === "left" ? gr.left - s.right : s.left - gr.right) / zoom;
      if (gap < MIN_GAP) {
        const curLeft = parseFloat(wrap.style.left) || 0;
        const shift = MIN_GAP - gap;
        wrap.style.left = curLeft + (position === "left" ? -shift : shift) + "px";
      }
    } else {
      const gap = (position === "top" ? gr.top - s.bottom : s.top - gr.bottom) / zoom;
      if (gap < MIN_GAP) {
        const curTop = parseFloat(wrap.style.top) || 0;
        const shift = MIN_GAP - gap;
        wrap.style.top = curTop + (position === "top" ? -shift : shift) + "px";
      }
    }
  }
  /**
   * Tear down listeners (called before re-render).
   */
  destroy() {
    var _a, _b, _c, _d, _e, _f, _g;
    for (let i = 0; i < this._bandHitEls.length; i++) {
      const el = this._bandHitEls[i];
      (_a = el.removeEventListener) == null ? void 0 : _a.call(el, "mousemove", this._onBandEnter);
      (_b = el.removeEventListener) == null ? void 0 : _b.call(el, "mouseout", this._onBandLeave);
    }
    this._bandHitEls = [];
    this._activeBandIndex = -1;
    if (!((_c = this.ctx) == null ? void 0 : _c.events)) return;
    try {
      (_e = (_d = this.ctx.events).removeEventListener) == null ? void 0 : _e.call(
        _d,
        "dataPointMouseEnter",
        this._onCellEnter
      );
      (_g = (_f = this.ctx.events).removeEventListener) == null ? void 0 : _g.call(
        _f,
        "dataPointMouseLeave",
        this._onCellLeave
      );
    } catch (_) {
    }
  }
  /** Wire mousemove/mouseout on each per-band hit-region (ranges mode). */
  _attachBandHoverListeners() {
    if (!Environment.isBrowser()) return;
    for (let i = 0; i < this._bandHitEls.length; i++) {
      const el = this._bandHitEls[i];
      el.addEventListener("mousemove", this._onBandEnter);
      el.addEventListener("mouseout", this._onBandLeave);
    }
  }
  /**
   * Hovering a gradient band highlights its cells and dims the rest. Guarded
   * so the repeated mousemove stream only re-applies on an actual band change.
   * @param {Event} e
   */
  _onBandEnter(e) {
    var _a, _b, _c, _d;
    const w = this.w;
    const target = (
      /** @type {Element} */
      e.currentTarget
    );
    const idx = parseInt((_a = target.getAttribute("data:range-index")) != null ? _a : "-1", 10);
    if (idx < 0 || idx === this._activeBandIndex) return;
    this._activeBandIndex = idx;
    (_d = (_c = (_b = this.ctx) == null ? void 0 : _b.events) == null ? void 0 : _c.fireEvent) == null ? void 0 : _d.call(_c, "legendHover", [this.ctx, idx, w]);
    this._highlightRange(idx, "highlight");
  }
  /** Leaving a band clears the highlight. */
  _onBandLeave() {
    if (this._activeBandIndex < 0) return;
    const idx = this._activeBandIndex;
    this._activeBandIndex = -1;
    this._highlightRange(idx, "reset");
  }
  /**
   * A shared trellis strip sets `panelsW` so a band reaches every panel.
   * @param {number} idx
   * @param {'highlight'|'reset'} action
   */
  _highlightRange(idx, action) {
    var _a;
    (((_a = this.panelsW) == null ? void 0 : _a.call(this)) || [this.w]).forEach(
      (w) => new Series(w).highlightRangeInSeries(idx, action)
    );
  }
  _attachHoverListeners() {
    var _a, _b;
    if (!Environment.isBrowser()) return;
    if (!((_b = (_a = this.ctx) == null ? void 0 : _a.events) == null ? void 0 : _b.addEventListener)) return;
    this.ctx.events.addEventListener(
      "dataPointMouseEnter",
      this._onCellEnter
    );
    this.ctx.events.addEventListener(
      "dataPointMouseLeave",
      this._onCellLeave
    );
  }
  /**
   * dataPointMouseEnter fires as `(e, ctx, { seriesIndex, dataPointIndex, w })`.
   * Graphics._fireEvent forwards listener args in the same shape.
   * @param {...any} args
   */
  _onCellEnter(...args) {
    var _a, _b, _c;
    if (!this.arrowEl) return;
    const opts = args[args.length - 1];
    if (!opts || typeof opts !== "object") return;
    const w = opts.w || this.w;
    const i = opts.seriesIndex;
    const j = opts.dataPointIndex;
    if (typeof i !== "number" || typeof j !== "number") return;
    if (!HeatmapGradientLegend.supports(w)) return;
    let val;
    if (this._continuous) {
      val = colorValueOf(w, i, j);
    } else {
      val = (_c = (_b = (_a = w.seriesData) == null ? void 0 : _a.series) == null ? void 0 : _b[i]) == null ? void 0 : _c[j];
    }
    if (val == null || Number.isNaN(val)) return;
    this._positionArrow(val);
  }
  _onCellLeave() {
    if (!this.arrowEl) return;
    this.arrowEl.setAttribute("opacity", "0");
    if (this.hoverValueEl) {
      this.hoverValueEl.style.opacity = "0";
    }
  }
  /**
   * Move the arrow to the position corresponding to `val` along the strip.
   * @param {number} val
   */
  _positionArrow(val) {
    if (!this.arrowEl || !this._geom) return;
    const { isVertical, position, stripX, stripY, stripLength, stripThickness, arrowSize } = this._geom;
    const min = this._min;
    const max = this._max;
    const span = max - min;
    let pct;
    if (span === 0) {
      pct = 0.5;
    } else {
      pct = (val - min) / span;
    }
    if (pct < 0) pct = 0;
    if (pct > 1) pct = 1;
    if (isVertical) {
      const yCenter = stripY + stripLength - pct * stripLength;
      let tipX, baseX;
      if (position === "left") {
        tipX = stripX + stripThickness;
        baseX = tipX + arrowSize;
      } else {
        tipX = stripX;
        baseX = tipX - arrowSize;
      }
      const points = [
        `${tipX},${yCenter}`,
        `${baseX},${yCenter - arrowSize / 2}`,
        `${baseX},${yCenter + arrowSize / 2}`
      ].join(" ");
      this.arrowEl.setAttribute("points", points);
    } else {
      const xCenter = stripX + pct * stripLength;
      let tipY, baseY;
      if (position === "top") {
        tipY = stripY + stripThickness;
        baseY = tipY + arrowSize;
      } else {
        tipY = stripY;
        baseY = tipY - arrowSize;
      }
      const points = [
        `${xCenter},${tipY}`,
        `${xCenter - arrowSize / 2},${baseY}`,
        `${xCenter + arrowSize / 2},${baseY}`
      ].join(" ");
      this.arrowEl.setAttribute("points", points);
    }
    this.arrowEl.setAttribute("opacity", "1");
    if (this.hoverValueEl) {
      const fmt = this._getFormatter();
      this.hoverValueEl.textContent = fmt(val);
      if (isVertical) {
        const yCenter = stripY + stripLength - pct * stripLength;
        if (position === "left") {
          this.hoverValueEl.style.left = `${stripX + stripThickness + arrowSize + 8}px`;
        } else {
          this.hoverValueEl.style.left = `${stripX - arrowSize - 8}px`;
          this.hoverValueEl.style.transform = "translateX(-100%)";
        }
        this.hoverValueEl.style.top = `${yCenter - 9}px`;
      } else {
        const xCenter = stripX + pct * stripLength;
        this.hoverValueEl.style.left = `${xCenter}px`;
        this.hoverValueEl.style.transform = "translateX(-50%)";
        if (position === "top") {
          this.hoverValueEl.style.top = `${stripY + stripThickness + arrowSize + 8}px`;
        } else {
          this.hoverValueEl.style.top = `${stripY - arrowSize - 18}px`;
        }
      }
      this.hoverValueEl.style.opacity = "1";
    }
  }
  /**
   * @param {string} color
   */
  _buildArrow(color) {
    const polygon = BrowserAPIs.createElementNS(SVG_NS, "polygon");
    polygon.setAttribute("fill", color);
    polygon.setAttribute("opacity", "0");
    polygon.setAttribute("class", "apexcharts-heatmap-gradient-arrow");
    polygon.setAttribute("points", "0,0 0,0 0,0");
    polygon.setAttribute("pointer-events", "none");
    return polygon;
  }
  /** (Re)write the strip's stops; returns `_computeStops()`. */
  _paintStops() {
    const r = this._computeStops();
    const grad = this._grad;
    this._min = r.min;
    this._max = r.max;
    grad.innerHTML = "";
    r.stops.forEach((s) => {
      const stopEl = BrowserAPIs.createElementNS(SVG_NS, "stop");
      stopEl.setAttribute("offset", `${(s.percent * 100).toFixed(2)}%`);
      stopEl.setAttribute("stop-color", s.color);
      grad.appendChild(stopEl);
    });
    return r;
  }
  /**
   * Build gradient stops + return effective min/max.
   * - If `colorScale.ranges` is set, stops are placed at each range boundary
   *   so the gradient reflects the user's discrete palette.
   * - Otherwise, samples N stops from the same shadeColor function the cells
   *   use, so the strip visually matches the heatmap.
   * @returns {{ min: number, max: number, stops: Array<{percent:number,color:string}>, bands: Array<{index:number,p1:number,p2:number}> }}
   */
  _computeStops() {
    var _a;
    const w = this.w;
    const cs = HeatmapGradientLegend.colorScaleOf(w) || {};
    const cfg = this._cfg();
    const continuous = buildContinuousScale(w);
    if (continuous) {
      this._continuous = true;
      return {
        min: continuous.min,
        max: continuous.max,
        stops: continuous.legendStops,
        bands: []
      };
    }
    this._continuous = false;
    let dataMin = Infinity;
    let dataMax = -Infinity;
    const rows = ((_a = w.seriesData) == null ? void 0 : _a.series) || [];
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      if (!row) continue;
      for (let j = 0; j < row.length; j++) {
        const v = row[j];
        if (v == null || Number.isNaN(v)) continue;
        if (v < dataMin) dataMin = v;
        if (v > dataMax) dataMax = v;
      }
    }
    if (!Number.isFinite(dataMin)) dataMin = 0;
    if (!Number.isFinite(dataMax)) dataMax = 0;
    let min = dataMin;
    let max = dataMax;
    const csWindow = typeof cs.min !== "undefined" && typeof cs.max !== "undefined" && cs.max > cs.min;
    if (csWindow) {
      min = cs.min;
      max = cs.max;
    } else {
      if (typeof cs.min !== "undefined") {
        min = cs.min < dataMin ? cs.min : dataMin;
      }
      if (typeof cs.max !== "undefined") {
        max = cs.max > dataMax ? cs.max : dataMax;
      }
    }
    const stops = [];
    const bands = [];
    if (cs.ranges && cs.ranges.length > 0) {
      const ranges = cs.ranges.map((r, originalIndex) => __spreadProps(__spreadValues({}, r), {
        _originalIndex: originalIndex
      })).sort((a, b) => a.from - b.from);
      const lo = ranges[0].from;
      const hi = ranges[ranges.length - 1].to;
      min = lo;
      max = hi;
      const span = hi - lo || 1;
      ranges.forEach((r) => {
        const p1 = (r.from - lo) / span;
        const p2 = (r.to - lo) / span;
        stops.push({ percent: (p1 + p2) / 2, color: r.color });
        bands.push({ index: r._originalIndex, p1, p2 });
      });
    } else {
      const baseColor = w.globals.colors[0] || "#008FFB";
      const utils = new Utils();
      const type = w.config.chart.type;
      const plot = w.config.plotOptions[type] || {};
      const g = (
        /** @type {any} */
        w.globals
      );
      const yExt = type === "heatmap" && !plot.distributed && !csWindow && g.maxY >= g.minY;
      const hi = yExt ? g.maxY : max;
      const total = Math.abs(hi) + Math.abs(yExt ? cs.min < g.minY ? cs.min : g.minY : min);
      const n = Math.max(2, cfg.stops || 16);
      for (let s = 0; s < n; s++) {
        const t = s / (n - 1);
        const p = total === 0 ? 0 : Math.min(min + t * (max - min), hi) / total;
        const c = Math.max(-1, Math.min(1, shadePercent(w, type, p, false)));
        const shaded = plot.enableShades ? utils.shadeColor(
          w.config.theme.mode === "dark" ? -c : c,
          baseColor,
          w.dom.elWrap
        ) : baseColor;
        stops.push({ percent: t, color: shaded });
      }
    }
    return { min, max, stops, bands };
  }
}
function textAsHtml(value) {
  return String(value != null ? value : "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
const fold = (s) => /[\u0080-\uffff]/.test(s) ? s.normalize("NFKD").replace(new RegExp("\\p{M}", "gu"), "") : s;
const HARMFUL_ATTRS = new Set(
  "style href xlinkhref src srcset srcdoc action formaction data background poster ping codebase dynsrc lowsrc".split(
    " "
  )
);
const ATTR_EQ = /([^\s"'>/=]+)\s*=/g;
function canWriteMarkup(s) {
  if (typeof s !== "string") return false;
  const f = fold(s);
  if (/<[\p{L}!/?]/u.test(f)) return true;
  const q = f.search(/["']/);
  if (q < 0) return false;
  for (const m of f.slice(q + 1).matchAll(ATTR_EQ)) {
    const n = m[1].toUpperCase().toLowerCase().replace(/[^a-z]/g, "");
    if (n.startsWith("on") || HARMFUL_ATTRS.has(n)) return true;
  }
  return false;
}
function inputCanWriteMarkup(input) {
  const strings = [];
  const seen = /* @__PURE__ */ new WeakSet();
  const walk = (v) => {
    if (typeof v === "string") {
      strings.push(v);
      return;
    }
    if (!isPlain(v) || seen.has(v)) return;
    seen.add(v);
    for (const k2 of Object.keys(v)) {
      if (k2 === "_parent") continue;
      if (!Array.isArray(v)) strings.push(k2);
      walk(v[k2]);
    }
  };
  walk(input);
  return canWriteMarkup(strings.join(""));
}
const isPlain = (v) => {
  if (!v || typeof v !== "object") return false;
  if (Array.isArray(v)) return true;
  const p = Object.getPrototypeOf(v);
  return p === Object.prototype || p === null;
};
const HOLD = 64976;
const HELD = /[﷐-﷯]/g;
function heldInput(input) {
  const hold = /* @__PURE__ */ new Map();
  const refs = /* @__PURE__ */ new Map();
  const ref = (ch) => "&#" + ch.codePointAt(0) + ";";
  const sub = (ch) => {
    const known = hold.get(ch);
    if (known) return known;
    if (hold.size >= 32) return ref(ch);
    const p = String.fromCharCode(HOLD + hold.size);
    hold.set(ch, p);
    refs.set(p, ref(ch));
    return p;
  };
  const str = (s) => s.replace(
    /[<>"'&]|[\u0080-\u{10ffff}]/gu,
    (ch) => ch < "" || /[﷐-﷯]/.test(ch) || /[<>"'&]/.test(fold(ch)) ? sub(ch) : ch
  );
  const seen = /* @__PURE__ */ new WeakMap();
  const copy = (v) => {
    if (typeof v === "string") return str(v);
    if (!isPlain(v)) return v;
    if (seen.has(v)) return seen.get(v);
    const arr = Array.isArray(v);
    const c = arr ? [] : Object.create(Object.getPrototypeOf(v));
    seen.set(v, c);
    for (const k2 of Object.keys(v)) {
      const val = k2 === "_parent" ? v[k2] : copy(v[k2]);
      if (arr) c[k2] = val;
      else {
        Object.defineProperty(c, str(k2), {
          value: val,
          enumerable: true,
          writable: true,
          configurable: true
        });
      }
    }
    return c;
  };
  const back = (out) => {
    if (Array.isArray(out)) return out.map(back);
    if (typeof out !== "string") return out;
    return out.replace(HELD, (p) => {
      var _a;
      return (_a = refs.get(p)) != null ? _a : ref(p);
    });
  };
  return { input: copy(input), back };
}
const SPACE = /[\t\n\f\r ]/;
const ALPHA = /[a-zA-Z]/;
function markupShape(html) {
  var _a;
  const s = String((_a = Array.isArray(html) ? html.join(" ") : html) != null ? _a : "");
  const n = s.length;
  const parts = [];
  let i = 0;
  while (i < n) {
    const lt = s.indexOf("<", i);
    if (lt < 0) break;
    const c = s[lt + 1] || "";
    if (s.startsWith("<!--", lt)) {
      parts.push("!--");
      const j = lt + 4;
      if (s[j] === ">") i = j + 1;
      else if (s.startsWith("->", j)) i = j + 2;
      else {
        const a = s.indexOf("-->", j);
        const b = s.indexOf("--!>", j);
        i = a < 0 && b < 0 ? n : a < 0 || b >= 0 && b < a ? b + 4 : a + 3;
      }
      continue;
    }
    if (c === "/" && s[lt + 2] === ">") {
      i = lt + 3;
      continue;
    }
    if (c === "!" || c === "?" || c === "/" && !ALPHA.test(s[lt + 2] || "")) {
      parts.push(c);
      const end = s.indexOf(">", lt + 2);
      i = end < 0 ? n : end + 1;
      continue;
    }
    const close = c === "/";
    if (!close && !ALPHA.test(c)) {
      i = lt + 1;
      continue;
    }
    let k2 = lt + (close ? 2 : 1);
    const nameStart = k2;
    while (k2 < n && !SPACE.test(s[k2]) && s[k2] !== "/" && s[k2] !== ">") k2++;
    parts.push((close ? "/" : "") + s.slice(nameStart, k2).toLowerCase());
    while (k2 < n) {
      const ch = s[k2];
      if (SPACE.test(ch) || ch === "/") {
        k2++;
        continue;
      }
      if (ch === ">") {
        k2++;
        break;
      }
      let a = ch === "=" ? k2 + 1 : k2;
      while (a < n && !SPACE.test(s[a]) && !"/>=".includes(s[a])) a++;
      parts.push("@" + s.slice(k2, a).toLowerCase());
      k2 = a;
      while (k2 < n && SPACE.test(s[k2])) k2++;
      if (s[k2] !== "=") continue;
      k2++;
      while (k2 < n && SPACE.test(s[k2])) k2++;
      const q = s[k2];
      if (q === '"' || q === "'") {
        const end = s.indexOf(q, k2 + 1);
        k2 = end < 0 ? n : end + 1;
      } else {
        while (k2 < n && !SPACE.test(s[k2]) && s[k2] !== ">") k2++;
      }
    }
    i = k2;
  }
  return parts.join(" ");
}
const INERT_TAGS = new Set(
  "a abbr address b bdi bdo big blockquote br caption center cite code col colgroup dd del details dfn div dl dt em figcaption figure font h1 h2 h3 h4 h5 h6 hr i img ins kbd label li mark nobr ol p pre q rp rt ruby s samp small span strike strong sub summary sup table tbody td tfoot th thead time tr tt u ul var wbr".split(
    " "
  )
);
const INERT_ATTRS = new Set(
  "abbr align alt bgcolor border cellpadding cellspacing class color colspan datetime dir face headers height hidden lang nowrap open reversed role rowspan scope size span start tabindex title translate valign width".split(
    " "
  )
);
function hasRiskyMarkup(out) {
  return markupShape(out).split(" ").some((p) => {
    if (!p || p[0] === "/" || p[0] === "!" || p[0] === "?") return false;
    if (p[0] !== "@") return !INERT_TAGS.has(p);
    const name = p.slice(1);
    return !INERT_ATTRS.has(name) && !name.startsWith("aria-");
  });
}
function formatLabel(raw, run, opts = {}) {
  const out = "out" in opts ? opts.out : run(raw);
  if (!hasRiskyMarkup(out) || !inputCanWriteMarkup(raw)) return out;
  const held = heldInput(raw);
  let safe;
  try {
    safe = held.back(run(held.input));
  } catch (e) {
    return textAsHtml(Array.isArray(out) ? out.join(" ") : out);
  }
  return markupShape(out) === markupShape(safe) ? out : safe;
}
function legendItemNames(w) {
  const cnf = w.config;
  if (cnf.legend.customLegendItems.length) return cnf.legend.customLegendItems;
  if (cnf.chart.type === "heatmap") {
    return cnf.plotOptions.heatmap.colorScale.ranges.map(
      (r) => r.name ? r.name : r.from + " - " + r.to
    );
  }
  if (cnf.chart.type === "bar" && cnf.plotOptions.bar.distributed && cnf.series.length === 1) {
    return w.labelData.labels.slice();
  }
  return w.seriesData.seriesNames;
}
function nameSpellings(name) {
  const s = String(name != null ? name : "");
  const forms = Array.isArray(name) ? [s, name.join(" ")] : [s];
  return [...new Set(forms.concat(forms.map((f) => f.trim())))].filter((f) => f !== "").sort((a, b) => b.length - a.length);
}
function legendHtml(out, name, ...more) {
  var _a;
  const shown = String((_a = Array.isArray(out) ? out.join(" ") : out) != null ? _a : "");
  const forms = [
    ...new Set([name, ...more].flatMap((n) => nameSpellings(n)))
  ].sort((a, b) => b.length - a.length);
  const re = forms.length ? new RegExp(
    forms.map((f) => f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"),
    "g"
  ) : null;
  if (!/[<&]/.test(re ? shown.replace(re, "") : shown)) return null;
  const risky = forms.filter((f) => /<[a-zA-Z/!?]/.test(f));
  if (!risky.length) return shown;
  const esc = new RegExp(
    risky.map((f) => f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"),
    "g"
  );
  return shown.replace(esc, (m) => textAsHtml(m));
}
function writeLegendText(el, out, name, ...more) {
  var _a;
  const html = legendHtml(out, name, ...more);
  if (html === null) {
    el.textContent = String((_a = Array.isArray(out) ? out.join(" ") : out) != null ? _a : "");
  } else {
    el.innerHTML = html;
  }
  return html;
}
function legendFormatterHtmlResult(format, raw, text) {
  if (legendHtml(text, raw) === null) return text;
  return formatLabel(raw, format, { out: text });
}
const Markers = _core.__apex_Markers;
function isLegendItem(el) {
  return el.classList.contains("apexcharts-legend-series") || el.classList.contains("apexcharts-legend-text") || el.classList.contains("apexcharts-legend-marker");
}
class Legend {
  /**
   * @param {import('../../types/internal').ChartStateW} w
   * @param {import('../../types/internal').ChartContext} ctx
   */
  constructor(w, ctx) {
    this.w = w;
    this.ctx = ctx;
    this.updateSeries = (...a) => ctx.updateHelpers._updateSeries(...a);
    this.onLegendClick = this.onLegendClick.bind(this);
    this.onLegendHovered = this.onLegendHovered.bind(this);
    this.onLegendClickEvent = this.onLegendClickEvent.bind(this);
    this.onLegendPointerDown = this.onLegendPointerDown.bind(this);
    this.onLegendPointerUp = this.onLegendPointerUp.bind(this);
    this.legendPress = null;
    this.recoveredRel = null;
    this.isBarsDistributed = this.w.config.chart.type === "bar" && this.w.config.plotOptions.bar.distributed && this.w.config.series.length === 1;
    this.legendHelpers = new Helpers$1(this);
  }
  init() {
    var _a;
    const w = this.w;
    const gl = w.globals;
    const cnf = w.config;
    (_a = this.heatmapGradientLegend) == null ? void 0 : _a.destroy();
    this.heatmapGradientLegend = null;
    this.isBarsDistributed = cnf.chart.type === "bar" && cnf.plotOptions.bar.distributed && cnf.series.length === 1;
    const showLegendAlways = cnf.legend.showForSingleSeries && this.w.seriesData.series.length === 1 || this.isBarsDistributed || // Heatmap legends are colorScale-driven (discrete ranges or the
    // gradient strip), not series-driven, so they must render even for a
    // single-row heatmap.
    cnf.chart.type === "heatmap" || // Same for a treemap once it has a gradient strip: a nested treemap is
    // usually one series, and the strip describes the colour metric rather
    // than the series.
    HeatmapGradientLegend.isEnabled(w) || this.w.seriesData.series.length > 1;
    this.legendHelpers.appendToForeignObject();
    if ((showLegendAlways || !gl.axisCharts) && cnf.legend.show) {
      const elLegendWrap = (
        /** @type {HTMLElement} */
        w.dom.elLegendWrap
      );
      while (elLegendWrap.firstChild) {
        elLegendWrap.removeChild(elLegendWrap.firstChild);
      }
      if (HeatmapGradientLegend.isEnabled(w)) {
        this.heatmapGradientLegend = new HeatmapGradientLegend(w, this.ctx);
        this.heatmapGradientLegend.draw();
      } else {
        this.drawLegends();
        if (cnf.legend.position === "bottom" || cnf.legend.position === "top") {
          this.legendAlignHorizontal();
        } else if (cnf.legend.position === "right" || cnf.legend.position === "left") {
          this.legendAlignVertical();
        }
      }
    }
  }
  createLegendMarker({ i, fillcolor, markers }) {
    const w = this.w;
    const elMarker = BrowserAPIs.createElement("span");
    elMarker.classList.add("apexcharts-legend-marker");
    const mShape = w.config.legend.markers.shape || w.config.markers.shape;
    let shape = mShape;
    if (Array.isArray(mShape)) {
      shape = mShape[i];
    }
    const mSize = Array.isArray(w.config.legend.markers.size) ? parseFloat(w.config.legend.markers.size[i]) : parseFloat(w.config.legend.markers.size);
    const mOffsetX = Array.isArray(w.config.legend.markers.offsetX) ? parseFloat(w.config.legend.markers.offsetX[i]) : parseFloat(w.config.legend.markers.offsetX);
    const mOffsetY = Array.isArray(w.config.legend.markers.offsetY) ? parseFloat(w.config.legend.markers.offsetY[i]) : parseFloat(w.config.legend.markers.offsetY);
    const mBorderWidth = Array.isArray(w.config.legend.markers.strokeWidth) ? parseFloat(w.config.legend.markers.strokeWidth[i]) : parseFloat(w.config.legend.markers.strokeWidth);
    const mStyle = elMarker.style;
    mStyle.height = (mSize + mBorderWidth) * 2 + "px";
    mStyle.width = (mSize + mBorderWidth) * 2 + "px";
    mStyle.left = mOffsetX + "px";
    mStyle.top = mOffsetY + "px";
    if (w.config.legend.markers.customHTML) {
      mStyle.background = "transparent";
      mStyle.color = fillcolor[i];
      if (Array.isArray(w.config.legend.markers.customHTML)) {
        if (w.config.legend.markers.customHTML[i]) {
          elMarker.innerHTML = w.config.legend.markers.customHTML[i]();
        }
      } else {
        elMarker.innerHTML = w.config.legend.markers.customHTML();
      }
    } else {
      const markerConfig = markers.getMarkerConfig({
        cssClass: `apexcharts-legend-marker apexcharts-marker apexcharts-marker-${shape}`,
        seriesIndex: i,
        strokeWidth: mBorderWidth,
        size: mSize
      });
      if (w.config.legend.customLegendItems.length) {
        markerConfig.pointFillOpacity = 1;
      }
      const SVG = (
        /** @type {any} */
        globalThis.SVG
      );
      const SVGMarker = SVG().addTo(elMarker).size("100%", "100%");
      const marker = new Graphics(this.w).drawMarker(0, 0, __spreadProps(__spreadValues({}, markerConfig), {
        pointFillColor: Array.isArray(fillcolor) ? fillcolor[i] : markerConfig.pointFillColor,
        shape
      }));
      marker.node.style.transform = shape === "triangle" ? "translate(50%, 45%)" : "translate(50%, 50%)";
      SVGMarker.add(marker);
    }
    return elMarker;
  }
  drawLegends() {
    var _a, _b;
    const me = this;
    const w = this.w;
    const elLegendWrap = (
      /** @type {HTMLElement} */
      w.dom.elLegendWrap
    );
    const fontFamily = w.config.legend.fontFamily;
    const legendNames = legendItemNames(w);
    let fillcolor = w.config.legend.markers.fillColors ? w.config.legend.markers.fillColors.slice() : w.globals.colors.slice();
    if (w.config.chart.type === "heatmap") {
      const ranges = w.config.plotOptions.heatmap.colorScale.ranges;
      fillcolor = ranges.map((color) => color.color);
    }
    const legendFormatter = w.formatters.legendFormatter;
    const userFormatter = typeof w.config.legend.formatter === "function";
    const isLegendInversed = w.config.legend.inverseOrder;
    const markers = new Markers(w, this.ctx);
    const legendGroups = [];
    if (w.labelData.seriesGroups.length > 1 && w.config.legend.clusterGroupedSeries) {
      w.labelData.seriesGroups.forEach((_, gi) => {
        legendGroups[gi] = BrowserAPIs.createElement("div");
        legendGroups[gi].classList.add(
          "apexcharts-legend-group",
          `apexcharts-legend-group-${gi}`
        );
        if (w.config.legend.clusterGroupedSeriesOrientation === "horizontal") {
          elLegendWrap.classList.add("apexcharts-legend-group-horizontal");
        } else {
          legendGroups[gi].classList.add("apexcharts-legend-group-vertical");
        }
      });
    }
    for (let i = isLegendInversed ? legendNames.length - 1 : 0; isLegendInversed ? i >= 0 : i <= legendNames.length - 1; isLegendInversed ? i-- : i++) {
      const text = legendFormatter(legendNames[i], { seriesIndex: i, w });
      let collapsedSeries = false;
      let ancillaryCollapsedSeries = false;
      if (w.globals.collapsedSeries.length > 0) {
        for (let c = 0; c < w.globals.collapsedSeries.length; c++) {
          if (w.globals.collapsedSeries[c].index === i) {
            collapsedSeries = true;
          }
        }
      }
      if (w.globals.ancillaryCollapsedSeriesIndices.length > 0) {
        for (let c = 0; c < w.globals.ancillaryCollapsedSeriesIndices.length; c++) {
          if (w.globals.ancillaryCollapsedSeriesIndices[c] === i) {
            ancillaryCollapsedSeries = true;
          }
        }
      }
      const elMarker = this.createLegendMarker({ i, fillcolor, markers });
      Graphics.setAttrs(elMarker, {
        rel: i + 1,
        "data:collapsed": collapsedSeries || ancillaryCollapsedSeries
      });
      if (collapsedSeries || ancillaryCollapsedSeries) {
        elMarker.classList.add("apexcharts-inactive-legend");
      }
      const elLegend = BrowserAPIs.createElement("div");
      if (w.config.chart.accessibility.enabled && w.config.chart.accessibility.keyboard.enabled) {
        elLegend.setAttribute("role", "button");
        elLegend.setAttribute("tabindex", "0");
        const seriesName = Array.isArray(text) ? text.join(" ") : text;
        const isCollapsed = collapsedSeries || ancillaryCollapsedSeries;
        const a11y = ((_a = w.globals.locale) == null ? void 0 : _a.a11y) || {};
        const statusText = isCollapsed ? a11y.hidden || "hidden" : a11y.visible || "visible";
        const template = a11y.legendItem || "{name}, {state}. Press Enter or Space to toggle.";
        elLegend.setAttribute(
          "aria-label",
          template.replace(
            /\{(name|state)\}/g,
            (_, key) => key === "name" ? seriesName : statusText
          )
        );
        elLegend.setAttribute("aria-pressed", isCollapsed ? "true" : "false");
      }
      const elLegendText = BrowserAPIs.createElement("span");
      elLegendText.classList.add("apexcharts-legend-text");
      const shown = userFormatter ? legendFormatterHtmlResult(
        (n) => legendFormatter(n, { seriesIndex: i, w }),
        legendNames[i],
        text
      ) : text;
      const html = writeLegendText(elLegendText, shown, legendNames[i]);
      if (html !== null) {
        elLegendText.setAttribute("data:html", "1");
      }
      let textColor = w.config.legend.labels.useSeriesColors ? w.globals.colors[i] : Array.isArray(w.config.legend.labels.colors) ? (_b = w.config.legend.labels.colors) == null ? void 0 : _b[i] : w.config.legend.labels.colors;
      if (!textColor) {
        textColor = w.config.chart.foreColor;
      }
      elLegendText.style.color = textColor;
      elLegendText.style.fontSize = w.config.legend.fontSize;
      elLegendText.style.fontWeight = w.config.legend.fontWeight;
      elLegendText.style.fontFamily = fontFamily || w.config.chart.fontFamily;
      Graphics.setAttrs(elLegendText, {
        rel: i + 1,
        i,
        // what a hover hands legend.tooltipHoverFormatter and writes back on
        // reset: the escaped HTML of a marked-up item, never its raw name
        "data:default-text": encodeURIComponent(html != null ? html : shown),
        "data:collapsed": collapsedSeries || ancillaryCollapsedSeries
      });
      elLegend.appendChild(elMarker);
      elLegend.appendChild(elLegendText);
      const coreUtils = new CoreUtils(this.w);
      if (!w.config.legend.showForZeroSeries) {
        const total = coreUtils.getSeriesTotalByIndex(i);
        if (total === 0 && coreUtils.seriesHaveSameValues(i) && !coreUtils.isSeriesNull(i) && w.globals.collapsedSeriesIndices.indexOf(i) === -1 && w.globals.ancillaryCollapsedSeriesIndices.indexOf(i) === -1) {
          elLegend.classList.add("apexcharts-hidden-zero-series");
        }
      }
      if (!w.config.legend.showForNullSeries) {
        if (coreUtils.isSeriesNull(i) && w.globals.collapsedSeriesIndices.indexOf(i) === -1 && w.globals.ancillaryCollapsedSeriesIndices.indexOf(i) === -1) {
          elLegend.classList.add("apexcharts-hidden-null-series");
        }
      }
      const lg = legendGroups[w.labelData.seriesGroupIndex[i]];
      if (lg && !lg.parentNode) elLegendWrap.appendChild(lg);
      (lg || elLegendWrap).appendChild(elLegend);
      elLegendWrap.classList.add(
        `apexcharts-align-${w.config.legend.horizontalAlign}`
      );
      elLegendWrap.classList.add(
        "apx-legend-position-" + w.config.legend.position
      );
      elLegend.classList.add("apexcharts-legend-series");
      elLegend.style.margin = `${w.config.legend.itemMargin.vertical}px ${w.config.legend.itemMargin.horizontal}px`;
      elLegendWrap.style.width = w.config.legend.width ? w.config.legend.width + "px" : "";
      elLegendWrap.style.height = w.config.legend.height ? w.config.legend.height + "px" : "";
      Graphics.setAttrs(elLegend, {
        rel: i + 1,
        seriesName: Utils.escapeString(legendNames[i]),
        "data:collapsed": collapsedSeries || ancillaryCollapsedSeries
      });
      if (collapsedSeries || ancillaryCollapsedSeries) {
        elLegend.classList.add("apexcharts-inactive-legend");
      }
      if (!w.config.legend.onItemClick.toggleDataSeries) {
        elLegend.classList.add("apexcharts-no-click");
      }
    }
    w.dom.elWrap.addEventListener("click", me.onLegendClickEvent, true);
    w.dom.elWrap.addEventListener("pointerdown", me.onLegendPointerDown, true);
    w.dom.elWrap.addEventListener("pointerup", me.onLegendPointerUp, true);
    if (w.config.legend.onItemHover.highlightDataSeries && w.config.legend.customLegendItems.length === 0) {
      w.dom.elWrap.addEventListener("mousemove", me.onLegendHovered, true);
      w.dom.elWrap.addEventListener("mouseout", me.onLegendHovered, true);
    }
    if (w.config.chart.accessibility.enabled && w.config.chart.accessibility.keyboard.enabled) {
      w.dom.elWrap.addEventListener(
        "keydown",
        me.onLegendKeyDown.bind(me),
        true
      );
    }
  }
  /**
   * @param {number} offsetX
   * @param {number} offsetY
   */
  setLegendWrapXY(offsetX, offsetY) {
    const w = this.w;
    const elLegendWrap = (
      /** @type {HTMLElement} */
      w.dom.elLegendWrap
    );
    const legendHeight = elLegendWrap.clientHeight;
    let x2 = 0;
    let y = 0;
    if (w.config.legend.position === "bottom") {
      y = w.globals.svgHeight - Math.min(legendHeight, w.globals.svgHeight / 2) - 5;
    } else if (w.config.legend.position === "top") {
      const dim = new Dimensions(this.w, this.ctx);
      const titleH = dim.dimHelpers.getTitleSubtitleCoords("title").height;
      const subtitleH = dim.dimHelpers.getTitleSubtitleCoords("subtitle").height;
      y = (titleH > 0 ? titleH - 10 : 0) + (subtitleH > 0 ? subtitleH - 10 : 0);
    }
    elLegendWrap.style.position = "absolute";
    x2 = x2 + offsetX + w.config.legend.offsetX;
    y = y + offsetY + w.config.legend.offsetY;
    elLegendWrap.style.left = x2 + "px";
    elLegendWrap.style.top = y + "px";
    if (w.config.legend.position === "right") {
      elLegendWrap.style.left = "auto";
      elLegendWrap.style.right = 25 + w.config.legend.offsetX + "px";
    }
    const fixedHeigthWidth = (
      /** @type {const} */
      ["width", "height"]
    );
    fixedHeigthWidth.forEach((hw) => {
      if (elLegendWrap && elLegendWrap.style[hw]) {
        elLegendWrap.style[hw] = parseInt(String(w.config.legend[hw]), 10) + "px";
      }
    });
  }
  legendAlignHorizontal() {
    const w = this.w;
    const elLegendWrap = (
      /** @type {HTMLElement} */
      w.dom.elLegendWrap
    );
    elLegendWrap.style.right = "0";
    const dimensions = new Dimensions(this.w, this.ctx);
    const titleRect = dimensions.dimHelpers.getTitleSubtitleCoords("title");
    const subtitleRect = dimensions.dimHelpers.getTitleSubtitleCoords("subtitle");
    const offsetX = 20;
    let offsetY = 0;
    if (w.config.legend.position === "top") {
      offsetY = titleRect.height + subtitleRect.height + w.config.title.margin + w.config.subtitle.margin - 10;
    }
    this.setLegendWrapXY(offsetX, offsetY);
  }
  legendAlignVertical() {
    this.setLegendWrapXY(this.w.config.legend.position === "left" ? 20 : 0, 20);
  }
  /**
   * @param {MouseEvent} e
   */
  onLegendHovered(e) {
    const w = this.w;
    const target = (
      /** @type {Element} */
      e.target
    );
    if (!isLegendItem(target)) return;
    const rel = target.getAttribute("rel");
    const move = e.type === "mousemove";
    const to = (
      /** @type {Element | null} */
      e.relatedTarget
    );
    const c = (
      /** @type {any} */
      w.globals.cachedSelectors
    );
    if (move ? c.legendRel === rel : to && isLegendItem(to) && to.getAttribute("rel") === rel && w.dom.elWrap.contains(to)) {
      return;
    }
    c.legendRel = move ? rel : null;
    const series = new Series(this.ctx.w);
    if (w.config.chart.type !== "heatmap" && !this.isBarsDistributed) {
      if (!target.closest(".apexcharts-inactive-legend")) {
        series.toggleSeriesOnHover(e, target);
      }
    } else {
      const seriesCnt = parseInt(rel != null ? rel : "0", 10) - 1;
      if (move) {
        this.ctx.events.fireEvent("legendHover", [this.ctx, seriesCnt, this.w]);
      }
      series.highlightRangeInSeries(seriesCnt, move ? "highlight" : "reset");
    }
  }
  /**
   * @param {KeyboardEvent} e
   */
  onLegendKeyDown(e) {
    const me = this;
    const w = this.w;
    const target = (
      /** @type {Element} */
      e.target
    );
    if (!isLegendItem(target)) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      const rel = target.getAttribute("rel");
      me.onLegendClick(e);
      if (rel !== null && w.config.legend.onItemClick.toggleDataSeries) {
        requestAnimationFrame(() => {
          var _a;
          const restored = (_a = w.dom.baseEl) == null ? void 0 : _a.querySelector(
            `.apexcharts-legend-series[rel="${rel}"]`
          );
          if (restored) restored.focus();
        });
      }
    }
  }
  /**
   * @param {PointerEvent} e
   */
  onLegendPointerDown(e) {
    const target = (
      /** @type {Element} */
      e.target
    );
    this.recoveredRel = null;
    this.legendPress = e.button === 0 && isLegendItem(target) ? { el: target, rel: target.getAttribute("rel") } : null;
  }
  /**
   * @param {PointerEvent} e
   */
  onLegendPointerUp(e) {
    const press = this.legendPress;
    this.legendPress = null;
    const target = (
      /** @type {Element} */
      e.target
    );
    if (press && !press.el.isConnected && isLegendItem(target) && target.getAttribute("rel") === press.rel) {
      this.recoveredRel = press.rel;
      this.onLegendClick(e);
    }
  }
  /**
   * @param {MouseEvent} e
   */
  onLegendClickEvent(e) {
    const rel = this.recoveredRel;
    this.recoveredRel = null;
    const target = (
      /** @type {Element} */
      e.target
    );
    if (rel !== null && e.isTrusted && target.getAttribute("rel") === rel) {
      return;
    }
    this.onLegendClick(e);
  }
  /**
   * @param {Event} e
   */
  onLegendClick(e) {
    var _a;
    const w = this.w;
    const target = (
      /** @type {Element} */
      e.target
    );
    if (w.config.legend.customLegendItems.length) return;
    if (isLegendItem(target)) {
      const seriesCnt = parseInt((_a = target.getAttribute("rel")) != null ? _a : "0", 10) - 1;
      const isHidden = target.getAttribute("data:collapsed") === "true";
      const legendClick = this.w.config.chart.events.legendClick;
      if (typeof legendClick === "function") {
        legendClick(this.ctx, seriesCnt, this.w);
      }
      this.ctx.events.fireEvent("legendClick", [this.ctx, seriesCnt, this.w]);
      const markerClick = this.w.config.legend.markers.onClick;
      if (typeof markerClick === "function" && target.classList.contains("apexcharts-legend-marker")) {
        markerClick(this.ctx, seriesCnt, this.w);
        this.ctx.events.fireEvent("legendMarkerClick", [
          this.ctx,
          seriesCnt,
          this.w
        ]);
      }
      const clickAllowed = w.config.chart.type !== "treemap" && w.config.chart.type !== "heatmap" && !this.isBarsDistributed;
      if (clickAllowed && w.config.legend.onItemClick.toggleDataSeries) {
        this.legendHelpers.toggleDataSeries(seriesCnt, isHidden);
      }
    }
  }
}
_core__default.registerFeatures({ legend: Legend });
const icoPan = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\n    <path d="M5 9 2 12l3 3"/>\n    <path d="M9 5l3-3 3 3"/>\n    <path d="M15 19l-3 3-3-3"/>\n    <path d="M19 9l3 3-3 3"/>\n    <path d="M2 12h20"/>\n    <path d="M12 2v20"/>\n</svg>\n';
const icoZoom = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\n    <circle cx="11" cy="11" r="7"/>\n    <path d="m21 21-4.3-4.3M8 11h6M11 8v6"/>\n</svg>\n';
const icoReset = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\n    <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>\n    <path d="M3 3v5h5"/>\n</svg>\n';
const icoZoomIn = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\n    <path d="M12 5v14M5 12h14"/>\n</svg>\n';
const icoZoomOut = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\n    <path d="M5 12h14"/>\n</svg>\n';
const icoSelect = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\n    <path d="M5 3a2 2 0 0 0-2 2"/>\n    <path d="M19 3a2 2 0 0 1 2 2"/>\n    <path d="M21 19a2 2 0 0 1-2 2"/>\n    <path d="M5 21a2 2 0 0 1-2-2"/>\n    <path d="M9 3h1M14 3h1M9 21h1M14 21h1M3 9v1M3 14v1M21 9v1M21 14v1"/>\n</svg>\n';
const icoMeasure = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\n    <path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.4 2.4 0 0 1 0-3.4l2.6-2.6a2.4 2.4 0 0 1 3.4 0Z"/>\n    <path d="m14.5 12.5 2-2"/>\n    <path d="m11.5 9.5 2-2"/>\n    <path d="m8.5 6.5 2-2"/>\n    <path d="m17.5 15.5 2-2"/>\n</svg>\n';
const icoMenu = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">\n    <path d="M4 6h16M4 12h16M4 18h16"/>\n</svg>\n';
class Toolbar {
  /**
   * @param {import('../types/internal').ChartStateW} w
   * @param {import('../types/internal').ChartContext} ctx
   */
  constructor(w, ctx) {
    this.w = w;
    this.ctx = ctx;
    this.ev = this.w.config.chart.events;
    this.selectedClass = "apexcharts-selected";
    this.localeValues = this.w.globals.locale.toolbar;
    this.elZoom = null;
    this.elZoomIn = null;
    this.elZoomOut = null;
    this.elPan = null;
    this.elSelection = null;
    this.elMeasure = null;
    this.elZoomReset = null;
    this.elMenuIcon = null;
    this.elMenu = null;
    this.elMenuItems = [];
    this.t = null;
    this._drawnForZoom = null;
  }
  /**
   * Whether this chart's built-in ways back out of a zoom are switched on.
   *
   * The gate `chart.zoom.resetControl` opens, and the one the Escape shortcut
   * reads too, so a page that says it supplies its own reset gets neither.
   * 'auto' means "supply one when nothing else on screen can": a toolbar
   * showing its reset tool is a way back, and anything else is not.
   *
   * @returns {boolean}
   */
  resetControlAllowed() {
    const c = this.w.config.chart;
    if (!c.zoom || !c.zoom.enabled) return false;
    const setting = c.zoom.resetControl === void 0 ? "auto" : c.zoom.resetControl;
    if (setting !== "auto") return !!setting;
    const onScreen = c.toolbar && c.toolbar.show && c.toolbar.tools && c.toolbar.tools.reset;
    return !onScreen;
  }
  /**
   * Whether a reset control has to be drawn for the state the chart is in now.
   *
   * Only while the chart is actually zoomed, which is the whole idea: the
   * control appears at the moment the viewer changed the view, where they are
   * already looking, and goes again when the range does. A page that never
   * zooms never sees it, so `toolbar: { show: false }` still means an empty
   * chart for everyone who does not zoom.
   *
   * @returns {boolean}
   */
  resetControlDue() {
    return !!this.w.interact.zoomed && this.resetControlAllowed();
  }
  /**
   * @param {{ resetOnly?: boolean }} [opts] `resetOnly` draws the on-demand
   *   reset control and nothing else, for a chart whose page asked for no
   *   toolbar at all. See {@link Toolbar#resetControlDue}.
   */
  createToolbar(opts = {}) {
    var _a, _b, _c;
    const w = this.w;
    const resetOnly = !!opts.resetOnly;
    const createDiv = () => {
      return BrowserAPIs.createElementNS("http://www.w3.org/1999/xhtml", "div");
    };
    const createBtn = () => {
      const btn = (
        /** @type {HTMLButtonElement} */
        BrowserAPIs.createElementNS("http://www.w3.org/1999/xhtml", "button")
      );
      btn.setAttribute("type", "button");
      return btn;
    };
    const elToolbarWrap = createDiv();
    elToolbarWrap.setAttribute("class", "apexcharts-toolbar");
    elToolbarWrap.style.top = w.config.chart.toolbar.offsetY + "px";
    elToolbarWrap.style.right = -w.config.chart.toolbar.offsetX + 3 + "px";
    w.dom.elWrap.appendChild(elToolbarWrap);
    this.elZoom = createBtn();
    this.elZoomIn = createBtn();
    this.elZoomOut = createBtn();
    this.elPan = createBtn();
    this.elSelection = createBtn();
    this.elMeasure = createBtn();
    this.elZoomReset = createBtn();
    this.elMenuIcon = createBtn();
    this.elMenu = createDiv();
    this.elCustomIcons = [];
    this.t = w.config.chart.toolbar.tools;
    this._drawnForZoom = null;
    if (resetOnly) {
      this.t = {
        zoom: false,
        zoomin: false,
        zoomout: false,
        selection: false,
        pan: false,
        measure: false,
        download: false,
        customIcons: [],
        reset: true
      };
      this._drawnForZoom = "wrap";
    } else if (!this.t.reset && this.resetControlDue()) {
      this.t = __spreadProps(__spreadValues({}, this.t), { reset: true });
      this._drawnForZoom = "control";
    }
    if (Array.isArray(this.t.customIcons)) {
      for (let i = 0; i < this.t.customIcons.length; i++) {
        this.elCustomIcons.push(createBtn());
      }
    }
    const toolbarControls = [];
    const appendZoomControl = (type, el, ico) => {
      const tool = type.toLowerCase();
      if (this.t[tool] && w.config.chart.zoom.enabled) {
        toolbarControls.push({
          el,
          icon: typeof this.t[tool] === "string" ? this.t[tool] : ico,
          title: (
            /** @type {any} */
            this.localeValues[type]
          ),
          class: `apexcharts-${tool}-icon`
        });
      }
    };
    appendZoomControl("zoomIn", this.elZoomIn, icoZoomIn);
    appendZoomControl("zoomOut", this.elZoomOut, icoZoomOut);
    const zoomSelectionCtrls = (z) => {
      if (this.t[z] && w.config.chart[z].enabled) {
        toolbarControls.push({
          el: z === "zoom" ? this.elZoom : this.elSelection,
          icon: typeof this.t[z] === "string" ? this.t[z] : z === "zoom" ? icoZoom : icoSelect,
          title: (
            /** @type {any} */
            this.localeValues[z === "zoom" ? "selectionZoom" : "selection"]
          ),
          class: `apexcharts-${z}-icon`
        });
      }
    };
    zoomSelectionCtrls("zoom");
    zoomSelectionCtrls("selection");
    if (this.t.pan && w.config.chart.zoom.enabled) {
      toolbarControls.push({
        el: this.elPan,
        icon: typeof this.t.pan === "string" ? this.t.pan : icoPan,
        title: this.localeValues.pan,
        class: "apexcharts-pan-icon"
      });
    }
    if (this.t.measure && w.config.chart.measure && w.config.chart.measure.enabled) {
      toolbarControls.push({
        el: this.elMeasure,
        icon: typeof this.t.measure === "string" ? this.t.measure : icoMeasure,
        title: (
          /** @type {any} */
          this.localeValues.measure || "Measure"
        ),
        class: "apexcharts-measure-icon"
      });
    }
    appendZoomControl("reset", this.elZoomReset, icoReset);
    if (this.t.download) {
      toolbarControls.push({
        el: this.elMenuIcon,
        icon: typeof this.t.download === "string" ? this.t.download : icoMenu,
        title: this.localeValues.menu,
        class: "apexcharts-menu-icon"
      });
    }
    for (let i = 0; i < this.elCustomIcons.length; i++) {
      toolbarControls.push({
        el: this.elCustomIcons[i],
        icon: this.t.customIcons[i].icon,
        title: this.t.customIcons[i].title,
        index: this.t.customIcons[i].index,
        class: "apexcharts-toolbar-custom-icon " + this.t.customIcons[i].class
      });
    }
    toolbarControls.forEach((t, index) => {
      if (t.index) {
        Utils.moveIndexInArray(toolbarControls, index, t.index);
      }
    });
    for (let i = 0; i < toolbarControls.length; i++) {
      Graphics.setAttrs(toolbarControls[i].el, {
        class: toolbarControls[i].class,
        title: toolbarControls[i].title,
        "aria-label": toolbarControls[i].title
      });
      toolbarControls[i].el.innerHTML = toolbarControls[i].icon;
      elToolbarWrap.appendChild(toolbarControls[i].el);
    }
    if (this.elZoom.parentNode) {
      this.elZoom.setAttribute("aria-pressed", String(!!w.interact.zoomEnabled));
    }
    if (this.elSelection.parentNode) {
      this.elSelection.setAttribute(
        "aria-pressed",
        String(!!w.interact.selectionEnabled)
      );
    }
    if (this.elPan.parentNode) {
      this.elPan.setAttribute("aria-pressed", String(!!w.interact.panEnabled));
    }
    if (this.elMeasure.parentNode) {
      this.elMeasure.setAttribute(
        "aria-pressed",
        String(!!w.interact.measureEnabled)
      );
    }
    if (this.elMenuIcon.parentNode) {
      this.elMenuIcon.setAttribute("aria-haspopup", "true");
      this.elMenuIcon.setAttribute("aria-expanded", "false");
    }
    if (!resetOnly) this._createHamburgerMenu(elToolbarWrap);
    if (resetOnly) {
      (_a = this.elZoomReset) == null ? void 0 : _a.addEventListener(
        "click",
        this.handleZoomReset.bind(this)
      );
      return;
    }
    if (w.interact.zoomEnabled) {
      this.elZoom.classList.add(this.selectedClass);
    } else if (w.interact.panEnabled) {
      this.elPan.classList.add(this.selectedClass);
    } else if (w.interact.selectionEnabled) {
      this.elSelection.classList.add(this.selectedClass);
    } else if (w.interact.measureEnabled && this.elMeasure) {
      this.elMeasure.classList.add(this.selectedClass);
      (_c = (_b = this.ctx.measure) == null ? void 0 : _b.startMeasure) == null ? void 0 : _c.call(_b);
    }
    this.addToolbarEventListeners();
  }
  /**
   * @param {Element} parent
   */
  _createHamburgerMenu(parent) {
    this.elMenuItems = [];
    parent.appendChild(
      /** @type {Node} */
      this.elMenu
    );
    Graphics.setAttrs(this.elMenu, {
      class: "apexcharts-menu",
      role: "menu"
    });
    const menuItems = [
      {
        name: "exportSVG",
        title: this.localeValues.exportToSVG
      },
      {
        name: "exportPNG",
        title: this.localeValues.exportToPNG
      },
      {
        name: "exportCSV",
        title: this.localeValues.exportToCSV
      }
    ];
    for (let i = 0; i < menuItems.length; i++) {
      this.elMenuItems.push(
        BrowserAPIs.createElementNS("http://www.w3.org/1999/xhtml", "div")
      );
      this.elMenuItems[i].innerHTML = menuItems[i].title;
      Graphics.setAttrs(this.elMenuItems[i], {
        class: `apexcharts-menu-item ${menuItems[i].name}`,
        title: menuItems[i].title,
        role: "menuitem",
        tabindex: "-1"
      });
      this.elMenu.appendChild(this.elMenuItems[i]);
    }
  }
  addToolbarEventListeners() {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i;
    (_a = this.elZoomReset) == null ? void 0 : _a.addEventListener("click", this.handleZoomReset.bind(this));
    (_b = this.elSelection) == null ? void 0 : _b.addEventListener(
      "click",
      this.toggleZoomSelection.bind(this, "selection")
    );
    (_c = this.elZoom) == null ? void 0 : _c.addEventListener(
      "click",
      this.toggleZoomSelection.bind(this, "zoom")
    );
    (_d = this.elZoomIn) == null ? void 0 : _d.addEventListener("click", this.handleZoomIn.bind(this));
    (_e = this.elZoomOut) == null ? void 0 : _e.addEventListener("click", this.handleZoomOut.bind(this));
    (_f = this.elPan) == null ? void 0 : _f.addEventListener("click", this.togglePanning.bind(this));
    (_g = this.elMeasure) == null ? void 0 : _g.addEventListener("click", this.toggleMeasure.bind(this));
    (_h = this.elMenuIcon) == null ? void 0 : _h.addEventListener("click", this.toggleMenu.bind(this));
    this.elMenuItems.forEach((m) => {
      if (m.classList.contains("exportSVG")) {
        m.addEventListener("click", this.handleDownload.bind(this, "svg"));
      } else if (m.classList.contains("exportPNG")) {
        m.addEventListener("click", this.handleDownload.bind(this, "png"));
      } else if (m.classList.contains("exportCSV")) {
        m.addEventListener("click", this.handleDownload.bind(this, "csv"));
      }
    });
    for (let i = 0; i < this.t.customIcons.length; i++) {
      this.elCustomIcons[i].addEventListener(
        "click",
        this.t.customIcons[i].click.bind(this, this.ctx, this.ctx.w)
      );
    }
    const toolbarButtons = [
      this.elZoomReset,
      this.elSelection,
      this.elZoom,
      this.elZoomIn,
      this.elZoomOut,
      this.elPan,
      this.elMeasure,
      this.elMenuIcon,
      ...this.elCustomIcons
    ];
    toolbarButtons.forEach((btn) => {
      btn.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          const btnClass = btn.className;
          btn.click();
          requestAnimationFrame(() => {
            const baseEl = this.w.dom.baseEl;
            if (!baseEl) return;
            const apexClass = btnClass.split(" ").find((c) => c.startsWith("apexcharts-"));
            if (!apexClass) return;
            const restored = baseEl.querySelector(`.${apexClass}`);
            if (restored) restored.focus();
          });
        }
      });
    });
    (_i = this.elMenuIcon) == null ? void 0 : _i.addEventListener(
      "keydown",
      (e) => {
        var _a2;
        if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          if (!((_a2 = this.elMenu) == null ? void 0 : _a2.classList.contains("apexcharts-menu-open"))) {
            this.toggleMenu();
          }
          window.setTimeout(() => {
            const idx = e.key === "ArrowDown" ? 0 : this.elMenuItems.length - 1;
            if (this.elMenuItems[idx])
              this.elMenuItems[idx].focus();
          }, 20);
        }
      }
    );
    this.elMenuItems.forEach((m, idx) => {
      m.addEventListener("keydown", (e) => {
        var _a2;
        if (e.key === "ArrowDown") {
          e.preventDefault();
          const next = this.elMenuItems[idx + 1] || this.elMenuItems[0];
          next.focus();
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          const prev = this.elMenuItems[idx - 1] || this.elMenuItems[this.elMenuItems.length - 1];
          prev.focus();
        } else if (e.key === "Escape" || e.key === "Tab") {
          this._closeMenu();
          (_a2 = this.elMenuIcon) == null ? void 0 : _a2.focus();
          if (e.key === "Tab") ;
          else {
            e.preventDefault();
          }
        } else if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          m.click();
        }
      });
    });
  }
  /**
   * @param {string} type
   */
  toggleZoomSelection(type) {
    const charts = this.ctx.getSyncedCharts();
    charts.forEach((ch) => {
      const tb = ch.ctx.toolbar;
      const enabledType = type === "selection" ? "selectionEnabled" : "zoomEnabled";
      const wasEnabled = !!ch.w.interact[enabledType];
      tb.toggleOtherControls();
      const el = type === "selection" ? tb.elSelection : tb.elZoom;
      if (!wasEnabled) {
        ch.w.interact[enabledType] = true;
        el == null ? void 0 : el.classList.add(tb.selectedClass);
      }
      el == null ? void 0 : el.setAttribute("aria-pressed", String(!!ch.w.interact[enabledType]));
    });
  }
  /**
   * Toggle the measure ruler tool. Mutually exclusive with zoom/pan/selection
   * (toggleOtherControls deselects those and disarms any active measure), so a
   * fresh enable arms the ruler via the Measure module's sticky mode.
   */
  toggleMeasure() {
    var _a, _b, _c, _d;
    const w = this.w;
    const enabling = !w.interact.measureEnabled;
    this.toggleOtherControls();
    if (enabling) {
      w.interact.measureEnabled = true;
      (_a = this.elMeasure) == null ? void 0 : _a.classList.add(this.selectedClass);
      (_c = (_b = this.ctx.measure) == null ? void 0 : _b.startMeasure) == null ? void 0 : _c.call(_b);
    }
    (_d = this.elMeasure) == null ? void 0 : _d.setAttribute(
      "aria-pressed",
      String(w.interact.measureEnabled)
    );
  }
  getToolbarIconsReference() {
    const w = this.w;
    if (!this.elZoom) {
      this.elZoom = w.dom.baseEl.querySelector(".apexcharts-zoom-icon");
    }
    if (!this.elPan) {
      this.elPan = w.dom.baseEl.querySelector(".apexcharts-pan-icon");
    }
    if (!this.elSelection) {
      this.elSelection = w.dom.baseEl.querySelector(
        ".apexcharts-selection-icon"
      );
    }
    if (!this.elMeasure) {
      this.elMeasure = w.dom.baseEl.querySelector(".apexcharts-measure-icon");
    }
  }
  /**
   * @param {string} type
   */
  enableZoomPanFromToolbar(type) {
    this.toggleOtherControls();
    type === "pan" ? this.w.interact.panEnabled = true : this.w.interact.zoomEnabled = true;
    const el = type === "pan" ? this.elPan : this.elZoom;
    const el2 = type === "pan" ? this.elZoom : this.elPan;
    if (el) {
      el.classList.add(this.selectedClass);
    }
    if (el2) {
      el2.classList.remove(this.selectedClass);
    }
  }
  togglePanning() {
    const charts = this.ctx.getSyncedCharts();
    charts.forEach((ch) => {
      var _a, _b;
      const tb = ch.ctx.toolbar;
      const wasEnabled = !!ch.w.interact.panEnabled;
      tb.toggleOtherControls();
      if (!wasEnabled) {
        ch.w.interact.panEnabled = true;
        (_a = tb.elPan) == null ? void 0 : _a.classList.add(tb.selectedClass);
      }
      (_b = tb.elPan) == null ? void 0 : _b.setAttribute("aria-pressed", String(!!ch.w.interact.panEnabled));
    });
  }
  toggleOtherControls() {
    var _a, _b, _c;
    const w = this.w;
    w.interact.panEnabled = false;
    w.interact.zoomEnabled = false;
    w.interact.selectionEnabled = false;
    if (w.interact.measureEnabled) {
      w.interact.measureEnabled = false;
      (_b = (_a = this.ctx.measure) == null ? void 0 : _a.stopMeasure) == null ? void 0 : _b.call(_a);
      (_c = this.elMeasure) == null ? void 0 : _c.setAttribute("aria-pressed", "false");
    }
    this.getToolbarIconsReference();
    const toggleEls = [this.elPan, this.elSelection, this.elZoom, this.elMeasure];
    toggleEls.forEach((el) => {
      if (el) {
        el.classList.remove(this.selectedClass);
      }
    });
  }
  /**
   * Read the current x-range from globals at click time.
   * Toolbar instance is kept alive across updates (Phase 8 lazy
   * instantiation), so a range cached on it would go stale after a zoom.
   * @returns {{minX: number, maxX: number}}
   */
  _currentXRange() {
    const w = this.w;
    if (w.axisFlags.isRangeBar) {
      return { minX: w.globals.minY, maxX: w.globals.maxY };
    }
    return { minX: w.globals.minX, maxX: w.globals.maxX };
  }
  handleZoomIn() {
    const w = this.w;
    const { minX, maxX } = this._currentXRange();
    const centerX = (minX + maxX) / 2;
    const newMinX = (minX + centerX) / 2;
    const newMaxX = (maxX + centerX) / 2;
    const newMinXMaxX = this._getNewMinXMaxX(newMinX, newMaxX);
    if (!w.interact.disableZoomIn) {
      this.zoomUpdateOptions(newMinXMaxX.minX, newMinXMaxX.maxX);
    }
  }
  handleZoomOut() {
    const w = this.w;
    const { minX, maxX } = this._currentXRange();
    if (w.config.xaxis.type === "datetime" && new Date(minX).getUTCFullYear() < 1e3) {
      return;
    }
    const centerX = (minX + maxX) / 2;
    const newMinX = minX - (centerX - minX);
    const newMaxX = maxX - (centerX - maxX);
    const newMinXMaxX = this._getNewMinXMaxX(newMinX, newMaxX);
    if (!w.interact.disableZoomOut) {
      this.zoomUpdateOptions(newMinXMaxX.minX, newMinXMaxX.maxX);
    }
  }
  /**
   * @param {number} newMinX
   * @param {number} newMaxX
   */
  _getNewMinXMaxX(newMinX, newMaxX) {
    const shouldFloor = this.w.config.xaxis.convertedCatToNumeric;
    return {
      minX: shouldFloor ? Math.floor(newMinX) : newMinX,
      maxX: shouldFloor ? Math.floor(newMaxX) : newMaxX
    };
  }
  /**
   * The y axes an x-window change (zoom buttons, zoomX, keyboard +/-, pan,
   * wheel, pinch, pixel pan) renders with and reports in `zoomed`. Rebuilt
   * from the initial config, except that the y window a zoom box chose on a
   * 'xy' or 'y' chart is kept: moving x must not throw the y half of the zoom
   * away (#5369). autoScaleYaxis fits y to the x window itself, so it keeps
   * starting from the initial config.
   * @returns {any[]}
   */
  yaxisForXWindow() {
    const w = this.w;
    const initial = w.globals.initialConfig;
    if (!initial) return [];
    const yaxis = Utils.clone(initial.yaxis);
    const zoom = w.config.chart.zoom || {};
    if (!w.interact.zoomed || zoom.autoScaleYaxis || zoom.type !== "xy" && zoom.type !== "y" || !Array.isArray(yaxis)) {
      return yaxis;
    }
    yaxis.forEach((y, i) => {
      const cur = w.config.yaxis[i];
      if (!y || !cur) return;
      y.min = cur.min;
      y.max = cur.max;
    });
    return yaxis;
  }
  /**
   * @param {number} newMinX
   * @param {number} newMaxX
   */
  zoomUpdateOptions(newMinX, newMaxX) {
    const w = this.w;
    if (newMinX === void 0 && newMaxX === void 0) {
      this.handleZoomReset();
      return;
    }
    if (w.config.xaxis.convertedCatToNumeric) {
      if (newMinX < 1) {
        newMinX = 1;
        newMaxX = w.globals.dataPoints;
      }
      if (newMaxX - newMinX < 2) {
        return;
      }
    }
    let xaxis = {
      min: newMinX,
      max: newMaxX
    };
    const beforeZoomRange = this.getBeforeZoomRange(
      xaxis,
      /** @type {any} */
      void 0
    );
    if (beforeZoomRange) {
      xaxis = beforeZoomRange.xaxis;
    }
    const options = {
      xaxis
    };
    if (!w.globals.initialConfig) return;
    const yaxis = this.yaxisForXWindow();
    if (!w.config.chart.group) {
      options.yaxis = yaxis;
    }
    this.w.interact.zoomed = true;
    this.ctx.updateHelpers._updateOptions(
      options,
      false,
      this.w.config.chart.animations.dynamicAnimation.enabled
    );
    this.zoomCallback(xaxis, yaxis);
  }
  /**
   * @param {Record<string, any>} xaxis
   * @param {Record<string, any>} yaxis
   */
  zoomCallback(xaxis, yaxis) {
    if (typeof this.ev.zoomed === "function") {
      this.ev.zoomed(this.ctx, { xaxis, yaxis });
      this.ctx.events.fireEvent("zoomed", { xaxis, yaxis });
    }
  }
  /**
   * @param {Record<string, any>} xaxis
   * @param {Record<string, any>} yaxis
   */
  getBeforeZoomRange(xaxis, yaxis) {
    let newRange = null;
    if (typeof this.ev.beforeZoom === "function") {
      newRange = this.ev.beforeZoom(this, { xaxis, yaxis });
    }
    return newRange;
  }
  toggleMenu() {
    window.setTimeout(() => {
      var _a, _b, _c;
      if ((_a = this.elMenu) == null ? void 0 : _a.classList.contains("apexcharts-menu-open")) {
        this._closeMenu();
      } else {
        (_b = this.elMenu) == null ? void 0 : _b.classList.add("apexcharts-menu-open");
        (_c = this.elMenuIcon) == null ? void 0 : _c.setAttribute("aria-expanded", "true");
        this._watchOutside();
      }
    }, 0);
  }
  _closeMenu() {
    var _a, _b;
    (_a = this.elMenu) == null ? void 0 : _a.classList.remove("apexcharts-menu-open");
    (_b = this.elMenuIcon) == null ? void 0 : _b.setAttribute("aria-expanded", "false");
    this._unwatchOutside();
  }
  /**
   * Close the open menu on a press anywhere on the page outside it. The chart's
   * own click listener only hears presses inside the chart, so a click on the
   * page around it left the menu open. Bound only while the menu is open, and
   * read through eventOrigin so a press inside a shadow root is not mistaken
   * for one outside.
   */
  _watchOutside() {
    var _a;
    const doc = (_a = this.elMenu) == null ? void 0 : _a.ownerDocument;
    if (!doc || this._onOutside) return;
    this._onOutside = (e) => {
      var _a2, _b;
      const origin = (
        /** @type {Node} */
        gt(e)
      );
      if (((_a2 = this.elMenu) == null ? void 0 : _a2.contains(origin)) || ((_b = this.elMenuIcon) == null ? void 0 : _b.contains(origin))) {
        return;
      }
      this._closeMenu();
    };
    this._outsideDoc = doc;
    doc.addEventListener("pointerdown", this._onOutside, true);
  }
  _unwatchOutside() {
    if (!this._onOutside || !this._outsideDoc) return;
    this._outsideDoc.removeEventListener("pointerdown", this._onOutside, true);
    this._onOutside = null;
    this._outsideDoc = null;
  }
  /**
   * @param {string} type
   */
  handleDownload(type) {
    const w = this.w;
    const exprt = new Exports(this.w, this.ctx);
    switch (type) {
      case "svg":
        exprt.exportToSVG();
        break;
      case "png":
        exprt.exportToPng();
        break;
      case "csv":
        exprt.exportToCSV({
          series: w.config.series,
          columnDelimiter: w.config.chart.toolbar.export.csv.columnDelimiter
        });
        break;
    }
  }
  /**
   * Take down whatever the zoom alone put on screen.
   *
   * By hand, and not left to the next render, because of the order in
   * {@link Toolbar#handleZoomReset}: the re-render happens while
   * `interact.zoomed` is still true, so the control is drawn once more and then
   * the flag clears with no further pass to notice. Reversing that order would
   * change what every listener downstream of the update sees, which is a much
   * larger promise than this control is worth.
   */
  clearZoomAffordance() {
    const drawn = this._drawnForZoom;
    this._drawnForZoom = null;
    if (!drawn || !this.elZoomReset) return;
    const parent = this.elZoomReset.parentNode;
    const gone = drawn === "wrap" ? parent : this.elZoomReset;
    if (gone && gone.parentNode) gone.parentNode.removeChild(gone);
  }
  handleZoomReset() {
    const charts = this.ctx.getSyncedCharts();
    charts.forEach((ch) => {
      var _a;
      const w = ch.w;
      if (!w.interact.zoomed) return;
      w.globals.lastXAxis.min = w.globals.initialConfig.xaxis.min;
      w.globals.lastXAxis.max = w.globals.initialConfig.xaxis.max;
      ch.updateHelpers.revertDefaultAxisMinMax();
      if (typeof w.config.chart.events.beforeResetZoom === "function") {
        const resetZoomRange = w.config.chart.events.beforeResetZoom(ch, w);
        if (resetZoomRange) {
          ch.updateHelpers.revertDefaultAxisMinMax(resetZoomRange);
        }
      }
      if (typeof w.config.chart.events.zoomed === "function") {
        ch.ctx.toolbar.zoomCallback({
          min: w.config.xaxis.min,
          max: w.config.xaxis.max
        });
      }
      const series = ch.ctx.series.emptyCollapsedSeries(
        Utils.clone(w.globals._initialSeriesPeek)
      );
      ch.updateHelpers._updateSeries(
        series,
        w.config.chart.animations.dynamicAnimation.enabled
      );
      w.interact.zoomed = false;
      (_a = ch.ctx.toolbar) == null ? void 0 : _a.clearZoomAffordance();
    });
  }
  destroy() {
    this.elZoom = null;
    this.elZoomIn = null;
    this.elZoomOut = null;
    this.elPan = null;
    this.elSelection = null;
    this.elMeasure = null;
    this.elZoomReset = null;
    this.elMenuIcon = null;
  }
}
class AxisMapping {
  /**
   * Pixels per data-unit on the x-axis. Derived from `minX..maxX` so it is the
   * exact inverse used by both {@link dataXToPx} and {@link pxToDataX}.
   * @param {import('../types/internal').ChartStateW} w
   * @returns {number}
   */
  static xRatio(w) {
    const gw = w.layout.gridWidth || 1;
    return (w.globals.maxX - w.globals.minX) / gw;
  }
  /**
   * Data-x -> pixels from the plot origin (usable as an SVG `x` attribute).
   * @param {import('../types/internal').ChartStateW} w
   * @param {number} dataX
   * @returns {number}
   */
  static dataXToPx(w, dataX) {
    return (dataX - w.globals.minX) / AxisMapping.xRatio(w);
  }
  /**
   * Pixels from the plot origin -> data-x. Feed it `screenX - svgLeft - translateX`.
   * @param {import('../types/internal').ChartStateW} w
   * @param {number} px
   * @returns {number}
   */
  static pxToDataX(w, px) {
    return w.globals.minX + px * AxisMapping.xRatio(w);
  }
  /**
   * The plot area on screen, in client px: its corner is where the plot's
   * group is translated to (translateX, translateY into the svg), and it is
   * gridWidth by gridHeight. The one screen-to-plot measurement: the tooltip,
   * zoom, selection and every other pointer reader map through it, so x and y
   * cannot disagree under CSS zoom.
   *
   * Never the `.apexcharts-grid` group's box: a group measures to the union
   * of what it happens to draw (fact 2 above). The plot's outline starts a
   * pixel down (`Grid.drawGridArea`), so unless gridlines or row bands reach
   * the top edge the box starts a pixel below the plot, and on a numeric-x bar
   * chart the horizontal gridlines run `barPadForNumericAxis` out past both
   * sides.
   *
   * `zoom` is the CSS zoom of any container the chart sits in (screen px per
   * plot px): the measured svg width over `svgWidth`, the unscaled width it
   * was drawn at. A distance measured on screen from this corner is divided
   * by it to land in plot px, the space the series are laid out and painted in.
   * With nothing mounted to measure, screen px are taken as svg px.
   *
   * @param {import('../types/internal').ChartStateW} w
   * @returns {{ left: number, top: number, width: number, height: number, zoom: number }}
   */
  static plotRect(w) {
    var _a, _b, _c;
    const svg = ((_a = w.dom.Paper) == null ? void 0 : _a.node) || ((_b = w.dom.baseEl) == null ? void 0 : _b.querySelector(".apexcharts-svg"));
    const box = ((_c = svg || w.dom.elWrap) == null ? void 0 : _c.getBoundingClientRect()) || {
      left: 0,
      top: 0,
      width: 0
    };
    const zoom = (svg && w.globals.svgWidth ? box.width / w.globals.svgWidth : 1) || 1;
    return {
      left: box.left + w.layout.translateX * zoom,
      top: box.top + w.layout.translateY * zoom,
      width: w.layout.gridWidth * zoom,
      height: w.layout.gridHeight * zoom,
      zoom
    };
  }
  /**
   * Client (screen) x -> pixels from the plot origin of {@link plotRect}.
   * Pass the rect when the caller has already measured it.
   * @param {import('../types/internal').ChartStateW} w
   * @param {number} screenX
   * @param {{ left: number, zoom: number }} [plot]
   * @returns {number}
   */
  static screenXToPlotPx(w, screenX, plot = AxisMapping.plotRect(w)) {
    return (screenX - plot.left) / plot.zoom;
  }
}
const Box = _core.__apex_index_Box;
const SVGElement = _core.__apex_SVGElement;
function installDraggable(ElementClass) {
  ElementClass.prototype.draggable = function(opts) {
    if (opts === false) {
      if (this._dragCleanup) {
        this._dragCleanup();
        this._dragCleanup = null;
      }
      return this;
    }
    const el = this;
    const constraints = opts || {};
    const onPointerDown = (e) => {
      if (e.button && e.button !== 0) return;
      e.stopPropagation();
      const isTouch = e.type === "touchstart";
      const ev = isTouch ? e.touches[0] : e;
      const svgEl = el.node;
      const startAttrX = parseFloat(svgEl.getAttribute("x")) || 0;
      const startAttrY = parseFloat(svgEl.getAttribute("y")) || 0;
      const startClientX = ev.clientX;
      const startClientY = ev.clientY;
      const svgRoot = svgEl.ownerSVGElement;
      let ctm = null;
      if (svgRoot) {
        ctm = svgRoot.getScreenCTM();
      }
      const onMove = (me) => {
        const mev = me.type === "touchmove" ? me.touches[0] : me;
        let dx = mev.clientX - startClientX;
        let dy = mev.clientY - startClientY;
        if (ctm) {
          dx = dx / ctm.a;
          dy = dy / ctm.d;
        }
        let newX = startAttrX + dx;
        let newY = startAttrY + dy;
        const w = parseFloat(svgEl.getAttribute("width")) || 0;
        const h = parseFloat(svgEl.getAttribute("height")) || 0;
        if (constraints.minX !== void 0 && newX < constraints.minX)
          newX = constraints.minX;
        if (constraints.minY !== void 0 && newY < constraints.minY)
          newY = constraints.minY;
        if (constraints.maxX !== void 0 && newX + w > constraints.maxX)
          newX = constraints.maxX - w;
        if (constraints.maxY !== void 0 && newY + h > constraints.maxY)
          newY = constraints.maxY - h;
        const box = {
          x: newX,
          y: newY,
          w,
          h,
          x2: newX + w,
          y2: newY + h
        };
        const event = new CustomEvent("dragmove", {
          detail: {
            handler: {
              /**
               * @param {number} x
               * @param {number} y
               */
              move: function(x2, y) {
                svgEl.setAttribute("x", x2);
                svgEl.setAttribute("y", y);
              }
            },
            box
          }
        });
        svgEl.dispatchEvent(event);
      };
      const onUp = () => {
        if (Environment.isBrowser()) {
          document.removeEventListener("mousemove", onMove);
          document.removeEventListener("touchmove", onMove);
          document.removeEventListener("mouseup", onUp);
          document.removeEventListener("touchend", onUp);
        }
        el._activeDrag = null;
      };
      if (Environment.isBrowser()) {
        document.addEventListener("mousemove", onMove);
        document.addEventListener("touchmove", onMove);
        document.addEventListener("mouseup", onUp);
        document.addEventListener("touchend", onUp);
        el._activeDrag = { onMove, onUp };
      }
    };
    el.node.addEventListener("mousedown", onPointerDown);
    el.node.addEventListener("touchstart", onPointerDown);
    el._dragCleanup = () => {
      el.node.removeEventListener("mousedown", onPointerDown);
      el.node.removeEventListener("touchstart", onPointerDown);
      if (el._activeDrag && Environment.isBrowser()) {
        document.removeEventListener("mousemove", el._activeDrag.onMove);
        document.removeEventListener("touchmove", el._activeDrag.onMove);
        document.removeEventListener("mouseup", el._activeDrag.onUp);
        document.removeEventListener("touchend", el._activeDrag.onUp);
        el._activeDrag = null;
      }
    };
    return el;
  };
}
const SVGContainer = _core.__apex_SVGContainer;
function installSelectable(ElementClass) {
  ElementClass.prototype.select = function(opts) {
    if (opts === false) {
      if (this._selectCleanup) {
        this._selectCleanup();
        this._selectCleanup = null;
      }
      return this;
    }
    const el = this;
    const { createHandle, updateHandle } = opts;
    const handleGroup = document.createElementNS(SVGNS, "g");
    handleGroup.setAttribute("class", "svg_select_points");
    const parent = el.node.parentNode;
    if (parent) {
      parent.appendChild(handleGroup);
    }
    const handles = {};
    const handleNames = ["t", "b", "l", "r", "lt", "rt", "lb", "rb"];
    handleNames.forEach((name, index) => {
      const subGroup = new SVGContainer(document.createElementNS(SVGNS, "g"));
      handleGroup.appendChild(subGroup.node);
      const handle = createHandle(subGroup, [0, 0], index, [], name);
      handles[name] = { group: subGroup, handle };
    });
    const updatePositions = () => {
      const x2 = parseFloat(el.attr("x")) || 0;
      const y = parseFloat(el.attr("y")) || 0;
      const w = parseFloat(el.attr("width")) || 0;
      const h = parseFloat(el.attr("height")) || 0;
      const elTransform = el.node.getAttribute("transform");
      if (elTransform) {
        handleGroup.setAttribute("transform", elTransform);
      } else {
        handleGroup.removeAttribute("transform");
      }
      const positions = {
        t: [x2 + w / 2, y],
        b: [x2 + w / 2, y + h],
        l: [x2, y + h / 2],
        r: [x2 + w, y + h / 2],
        lt: [x2, y],
        rt: [x2 + w, y],
        lb: [x2, y + h],
        rb: [x2 + w, y + h]
      };
      handleNames.forEach((name) => {
        if (handles[name] && positions[name]) {
          updateHandle(handles[name].group, positions[name]);
        }
      });
    };
    updatePositions();
    el._selectHandles = handleGroup;
    el._selectHandlesMap = handles;
    el._updateSelectPositions = updatePositions;
    el._selectCleanup = () => {
      if (handleGroup.parentNode) {
        handleGroup.parentNode.removeChild(handleGroup);
      }
      el._selectHandles = null;
      el._selectHandlesMap = null;
      el._updateSelectPositions = null;
    };
    return el;
  };
  ElementClass.prototype.resize = function(enable) {
    if (enable === false) {
      if (this._resizeCleanup) {
        this._resizeCleanup();
        this._resizeCleanup = null;
      }
      return this;
    }
    const el = this;
    const handles = el._selectHandlesMap;
    if (!handles) return el;
    const cleanupFns = [];
    const makeHandleDraggable = (name) => {
      const handleInfo = handles[name];
      if (!handleInfo || !handleInfo.group || !handleInfo.group.node) return;
      const handleNode = handleInfo.group.node;
      const onPointerDown = (e) => {
        if (e.button && e.button !== 0) return;
        e.stopPropagation();
        const isTouch = e.type === "touchstart";
        const ev = isTouch ? e.touches[0] : e;
        const startClientX = ev.clientX;
        const svgRoot = el.node.ownerSVGElement;
        let ctm = null;
        if (svgRoot) {
          ctm = svgRoot.getScreenCTM();
        }
        const startX = parseFloat(el.attr("x")) || 0;
        const startW = parseFloat(el.attr("width")) || 0;
        const onMove = (me) => {
          const mev = me.type === "touchmove" ? me.touches[0] : me;
          let dx = mev.clientX - startClientX;
          if (ctm) dx = dx / /** @type {any} */
          ctm.a;
          let newX = startX;
          let newW = startW;
          if (name === "l") {
            newX = startX + dx;
            newW = startW - dx;
          } else if (name === "r") {
            newW = startW + dx;
          }
          if (newW < 0) {
            newW = 0;
          }
          el.attr({ x: newX, width: newW });
          if (el._updateSelectPositions) {
            el._updateSelectPositions();
          }
          const event = new CustomEvent("resize", {
            detail: { el }
          });
          el.node.dispatchEvent(event);
        };
        const onUp = () => {
          if (Environment.isBrowser()) {
            document.removeEventListener("mousemove", onMove);
            document.removeEventListener("touchmove", onMove);
            document.removeEventListener("mouseup", onUp);
            document.removeEventListener("touchend", onUp);
          }
          const event = new CustomEvent("resize", {
            detail: { el }
          });
          el.node.dispatchEvent(event);
        };
        if (Environment.isBrowser()) {
          document.addEventListener("mousemove", onMove);
          document.addEventListener("touchmove", onMove);
          document.addEventListener("mouseup", onUp);
          document.addEventListener("touchend", onUp);
        }
      };
      handleNode.addEventListener("mousedown", onPointerDown);
      handleNode.addEventListener("touchstart", onPointerDown);
      cleanupFns.push(() => {
        handleNode.removeEventListener("mousedown", onPointerDown);
        handleNode.removeEventListener("touchstart", onPointerDown);
      });
    };
    makeHandleDraggable("l");
    makeHandleDraggable("r");
    el._resizeCleanup = () => {
      cleanupFns.forEach((fn) => fn());
    };
    return el;
  };
}
installDraggable(SVGElement);
installSelectable(SVGElement);
const WHEEL_ZOOM_PIXELS_PER_2X = 240;
const INERTIA_MIN_RELEASE_VELOCITY = 0.05;
const INERTIA_DEFAULT_FRICTION = 0.92;
const INERTIA_STOP_VELOCITY = 0.02;
const FRAME_MS_60FPS = 16.6667;
const PAN_NUDGE_DIVISOR = 15;
const PLOT_ORIGIN_PX = 0;
class ZoomPanSelection extends Toolbar {
  /**
   * @param {import('../types/internal').ChartStateW} w
   * @param {import('../types/internal').ChartContext} ctx
   */
  constructor(w, ctx) {
    super(w, ctx);
    this.w = w;
    this.ctx = ctx;
    this.dragged = false;
    this.graphics = new Graphics(this.w);
    this.eventList = [
      "mousedown",
      "mouseleave",
      "mousemove",
      "touchstart",
      "touchmove",
      "mouseup",
      "touchend"
    ];
    this.clientX = 0;
    this.clientY = 0;
    this.startX = 0;
    this.endX = 0;
    this.dragX = 0;
    this.startY = 0;
    this.endY = 0;
    this.dragY = 0;
    this.moveDirection = "none";
  }
  /** @param {{xyRatios: any}} opts */
  init({ xyRatios }) {
    const w = this.w;
    const me = this;
    this.xyRatios = xyRatios;
    this.zoomRect = this.graphics.drawRect(0, 0, 0, 0);
    this.selectionRect = this.graphics.drawRect(0, 0, 0, 0);
    this.constraints = new Box(0, 0, w.layout.gridWidth, w.layout.gridHeight);
    this.zoomRect.node.classList.add("apexcharts-zoom-rect");
    this.selectionRect.node.classList.add("apexcharts-selection-rect");
    w.dom.Paper.add(this.zoomRect);
    w.dom.Paper.add(this.selectionRect);
    if (w.config.chart.selection.type === "x") {
      this.slDraggableRect = this.selectionRect.draggable({
        minX: 0,
        minY: 0,
        maxX: w.layout.gridWidth,
        maxY: w.layout.gridHeight
      }).on("dragmove.namespace", this.selectionDragging.bind(this, "dragging"));
    } else if (w.config.chart.selection.type === "y") {
      this.slDraggableRect = this.selectionRect.draggable({
        minX: 0,
        maxX: w.layout.gridWidth
      }).on("dragmove.namespace", this.selectionDragging.bind(this, "dragging"));
    } else {
      this.slDraggableRect = this.selectionRect.draggable().on("dragmove.namespace", this.selectionDragging.bind(this, "dragging"));
    }
    this.preselectedSelection();
    this.hoverArea = /** @type {Element} */
    w.dom.baseEl.querySelector(`${w.globals.chartClass} .apexcharts-svg`);
    if (!this.hoverArea) return;
    this.hoverArea.classList.add("apexcharts-zoomable");
    this.eventList.forEach((event) => {
      var _a;
      (_a = this.hoverArea) == null ? void 0 : _a.addEventListener(event, me.svgMouseEvents.bind(me), {
        capture: false,
        passive: true
      });
    });
    if (this._wheelZoomEnabled()) {
      this.hoverArea.addEventListener("wheel", me.mouseWheelEvent.bind(me), {
        capture: false,
        passive: false
      });
    }
    this.hoverArea.addEventListener("keydown", me.escapeResetEvent.bind(me), {
      capture: false,
      passive: true
    });
    if (this._momentumEnabled()) {
      ["touchstart", "touchmove", "touchend", "touchcancel"].forEach(
        (event) => {
          var _a;
          (_a = this.hoverArea) == null ? void 0 : _a.addEventListener(event, me.momentumTouch.bind(me), {
            capture: false,
            passive: false
          });
        }
      );
    }
  }
  // remove the event listeners which were previously added on hover area
  destroy() {
    if (this.w.globals.isDestroyed) {
      const it = this.w.interact;
      const st = this._wheel();
      BrowserAPIs.cancelAnimationFrame(st.rafId);
      clearTimeout(st.endTimer);
      this._hideWheelHint();
      this._cancelInertia();
      it.wheel = it.momentum = void 0;
    }
    if (this.slDraggableRect) {
      this.slDraggableRect.draggable(false);
      this.slDraggableRect.off();
      this.selectionRect.off();
    }
    this.selectionRect = null;
    this.zoomRect = null;
  }
  /**
   * @param {any} e
   */
  svgMouseEvents(e) {
    const w = this.w;
    const toolbar = this.ctx.toolbar;
    if (w.interact.momentum && w.interact.momentum.busy) return;
    if (this._momentumEnabled() && e.touches && e.touches.length > 1) {
      return;
    }
    const zoomtype = w.interact.zoomEnabled ? w.config.chart.zoom.type : w.config.chart.selection.type;
    const autoSelected = w.config.chart.toolbar.autoSelected;
    if (autoSelected !== "measure") {
      if (e.shiftKey) {
        w.interact.shiftWasPressed = true;
        toolbar.enableZoomPanFromToolbar(autoSelected === "pan" ? "zoom" : "pan");
      } else {
        if (w.interact.shiftWasPressed) {
          toolbar.enableZoomPanFromToolbar(autoSelected);
          w.interact.shiftWasPressed = false;
        }
      }
    }
    if (!e.target) return;
    const tc = e.target.classList;
    let pc;
    if (e.target.parentNode && e.target.parentNode !== null) {
      pc = e.target.parentNode.classList;
    }
    const falsePositives = tc.contains("apexcharts-legend-marker") || tc.contains("apexcharts-legend-text") || pc && pc.contains("apexcharts-toolbar");
    if (falsePositives) return;
    this.clientX = e.type === "touchmove" || e.type === "touchstart" ? e.touches[0].clientX : e.type === "touchend" ? e.changedTouches[0].clientX : e.clientX;
    this.clientY = e.type === "touchmove" || e.type === "touchstart" ? e.touches[0].clientY : e.type === "touchend" ? e.changedTouches[0].clientY : e.clientY;
    if (e.type === "mousedown" && e.which === 1 || e.type === "touchstart") {
      if (!this._hasPlot()) return;
      this.startX = this._screenXToPlotPx(this.clientX);
      this.startY = this._screenYToPlotPx(this.clientY);
      this.dragged = false;
      this.w.interact.wasDragged = false;
      this.w.interact.mousedown = true;
    }
    if (e.type === "mousemove" && e.which === 1 || e.type === "touchmove") {
      this.dragged = true;
      if (w.interact.panEnabled) {
        w.interact.selection = null;
        if (this.w.interact.mousedown) {
          this.panDragging({
            context: this,
            zoomtype,
            xyRatios: this.xyRatios
          });
        }
      } else {
        if (this.w.interact.mousedown && w.interact.zoomEnabled || this.w.interact.mousedown && w.interact.selectionEnabled) {
          this.selection = this.selectionDrawing({
            context: this,
            zoomtype
          });
        }
      }
    }
    if (e.type === "mouseup" || e.type === "touchend" || e.type === "mouseleave") {
      this.handleMouseUp({ zoomtype, eventType: e.type });
    }
    this.makeSelectionRectDraggable();
  }
  /** @param {{ zoomtype?: any, isResized?: any, eventType?: string }} opts */
  handleMouseUp({ zoomtype, isResized, eventType }) {
    const w = this.w;
    if (this._hasPlot() && (this.w.interact.mousedown || isResized)) {
      this.endX = this._screenXToPlotPx(this.clientX);
      this.endY = this._screenYToPlotPx(this.clientY);
      this.dragX = Math.abs(this.endX - this.startX);
      this.dragY = Math.abs(this.endY - this.startY);
      if ((eventType === "mouseup" || eventType === "touchend") && (w.interact.zoomEnabled || w.interact.selectionEnabled) && this.dragged && (this.dragX > 10 || this.dragY > 10)) {
        w.interact.wasDragged = true;
      }
      if (w.interact.zoomEnabled || w.interact.selectionEnabled) {
        this.selectionDrawn({
          context: this,
          zoomtype
        });
      }
    }
    if (w.interact.zoomEnabled) {
      this.hideSelectionRect(this.selectionRect);
    }
    this.dragged = false;
    this.w.interact.mousedown = false;
  }
  // ---------------------------------------------------------------------------
  // Wheel zoom: continuous, cursor-anchored zoom on mouse wheel / trackpad.
  //
  // Each wheel event multiplies a pending zoom factor scaled to its deltaY (so
  // a trackpad's stream of tiny deltas and a discrete wheel's ±100 notches both
  // feel proportional), and the accumulated factor is applied at most once per
  // animation frame through the same immediate, animation-free fast path the
  // touch pinch uses (_applyXRange). Deliberately instant, trading-chart style:
  // no per-step morph and no easing between steps (an animated variant was
  // tried and rejected). The original implementation instead ran a fixed
  // 0.5x/1.5x animated update at most once per 400ms and dropped every wheel
  // event in between, which read as lag on continuous scrolling.
  //
  // Like Momentum (see the comment above momentumTouch), applying a frame
  // triggers _updateOptions, which destroys and recreates this instance
  // mid-gesture, so all wheel-gesture state lives on w.interact.wheel rather
  // than on the instance.
  // ---------------------------------------------------------------------------
  /**
   * A wheel or pinch zoom is an incidental gesture: the viewer can land in a
   * zoomed window without meaning to (a page scroll over the chart, a two-finger
   * swipe), so it is only offered when there is a way back out of it. 'auto'
   * (the default for both allowMouseWheelZoom and pinch) resolves against a
   * reset button that is already on screen. A page that builds its own reset
   * control sets the option to true and gets the gesture with no toolbar.
   * Drag-to-zoom is deliberate, so it is not gated this way.
   *
   * `chart.zoom.resetControl` supplies a reset of its own once a chart IS
   * zoomed, and deliberately does NOT open this gate. It arrives after the
   * fact, and what an incidental wheel zoom takes from the viewer first is the
   * page scroll it swallowed, which no button hands back.
   *
   * @param {boolean|'auto'} setting
   */
  _incidentalZoomEnabled(setting) {
    var _a, _b, _c;
    const c = this.w.config.chart;
    if (!c.zoom || !c.zoom.enabled) return false;
    if (setting !== "auto") return !!setting;
    return !!(((_a = c.toolbar) == null ? void 0 : _a.show) && ((_c = (_b = c.toolbar) == null ? void 0 : _b.tools) == null ? void 0 : _c.reset));
  }
  _wheelZoomEnabled() {
    const { zoom } = this.w.config.chart;
    return this._incidentalZoomEnabled(zoom && zoom.allowMouseWheelZoom);
  }
  /** An explicit `true` zooms on every wheel; 'auto' needs Ctrl/Cmd. */
  _wheelZoomGreedy() {
    return this.w.config.chart.zoom.allowMouseWheelZoom === true;
  }
  /**
   * Tell a viewer whose bare wheel just scrolled past the chart how to zoom it.
   * Shown over the chart while the scroll goes on and faded out shortly after
   * it stops. Only for a mostly vertical wheel: a sideways trackpad swipe is
   * not someone reaching for zoom.
   *
   * The node lives in elWrap and the timer on w.interact, since a re-render can
   * replace both this instance and the wrapper's contents while it is up.
   *
   * @param {any} e
   */
  _showWheelHint(e) {
    const w = this.w;
    if (w.config.chart.zoom.wheelHint === false) return;
    if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
    const wrap = w.dom.elWrap;
    if (!wrap) return;
    let el = wrap.querySelector(".apexcharts-wheel-hint");
    if (!el) {
      const win = BrowserAPIs.getWindow();
      const nav = win && win.navigator;
      const mac = !!nav && /Mac|iPhone|iPad/.test(nav.platform || nav.userAgent);
      const text = (w.globals.locale.toolbar.wheelZoomHint || "").replace(
        "{key}",
        mac ? "⌘" : "Ctrl"
      );
      el = BrowserAPIs.createElement("div");
      el.className = "apexcharts-wheel-hint";
      el.setAttribute("aria-hidden", "true");
      const label = BrowserAPIs.createElement("span");
      label.textContent = text;
      label.style.fontFamily = w.config.chart.fontFamily;
      el.appendChild(label);
      wrap.appendChild(el);
      void /** @type {HTMLElement} */
      el.offsetWidth;
    }
    el.classList.add("apexcharts-wheel-hint-visible");
    const it = w.interact;
    if (it.wheelHintTimer) clearTimeout(it.wheelHintTimer);
    it.wheelHintTimer = setTimeout(() => this._hideWheelHint(), 1200);
  }
  _hideWheelHint() {
    var _a;
    const w = this.w;
    const it = w.interact;
    if (it.wheelHintTimer) {
      clearTimeout(it.wheelHintTimer);
      it.wheelHintTimer = null;
    }
    const el = (_a = w.dom.elWrap) == null ? void 0 : _a.querySelector(".apexcharts-wheel-hint");
    if (el) el.classList.remove("apexcharts-wheel-hint-visible");
  }
  /**
   * Put keyboard focus on the chart, where the chart is focusable at all.
   *
   * A drag is swallowed by the zoom handlers before the browser can move focus,
   * so a viewer who has just zoomed by hand leaves nothing focused, and every
   * key the chart offers is out of reach: Escape to reset (see
   * {@link ZoomPanSelection#escapeResetEvent}) and the +, - and 0 the keyboard
   * module already binds. Focusing what they just acted on puts those in reach.
   *
   * Pointer-driven focus, which keyboard navigation expects and does not read
   * as a request to start navigating, and which the stylesheet draws no ring
   * around (`svg:focus:not(:focus-visible)`).
   *
   * Only where the accessibility module has made the SVG focusable, which is
   * the default: a page that turned keyboard support off is not handed a tab
   * stop it never asked for, and still has the reset control as its way back.
   */
  _focusForKeyboard() {
    var _a, _b;
    const node = this.w.dom.Paper && this.w.dom.Paper.node;
    if (!node || typeof node.focus !== "function") return;
    if (node.getAttribute("tabindex") === null) return;
    (_b = (_a = this.ctx.keyboardNavigation) == null ? void 0 : _a.notePointerFocus) == null ? void 0 : _b.call(_a);
    try {
      node.focus({ preventScroll: true });
    } catch (e) {
      node.focus();
    }
  }
  /**
   * Escape, on a zoomed chart, puts the range back.
   *
   * The quiet half of the same answer the on-demand reset control gives, and
   * gated on it, so a page that says it supplies its own way back gets neither.
   *
   * It defers to keyboard navigation, whose Escape dismisses the tooltip and
   * which offers `0` for this, so the key means one thing at a time. It does
   * not stop the event either, so a page listening for Escape still hears it.
   *
   * Reachable because a completed drag-zoom puts focus on the chart; see
   * {@link ZoomPanSelection#_focusForKeyboard}.
   *
   * @param {any} e
   */
  escapeResetEvent(e) {
    if (e.key !== "Escape" && e.key !== "Esc") return;
    if (!this.w.interact.zoomed) return;
    const nav = this.ctx.keyboardNavigation;
    if (nav && nav.active) return;
    if (!this.resetControlAllowed()) return;
    this.handleZoomReset();
  }
  /** Lazily-created, re-render-surviving wheel-gesture state. */
  _wheel() {
    const it = this.w.interact;
    if (!it.wheel) {
      it.wheel = {
        factor: 1,
        clientX: 0,
        /** @type {number|null} */
        rafId: null,
        /** @type {any} */
        endTimer: null
      };
    }
    return it.wheel;
  }
  /**
   * @param {any} e
   */
  mouseWheelEvent(e) {
    const st = this._wheel();
    if (!this._wheelZoomGreedy() && !e.ctrlKey && !e.metaKey && st.endTimer == null) {
      this._showWheelHint(e);
      return;
    }
    e.preventDefault();
    this._hideWheelHint();
    let dy = e.deltaY;
    if (e.deltaMode === 1) dy *= 33;
    else if (e.deltaMode === 2) dy *= 330;
    st.factor *= Math.pow(2, dy / WHEEL_ZOOM_PIXELS_PER_2X);
    st.clientX = e.clientX;
    if (st.rafId == null) {
      st.rafId = requestAnimationFrame(() => this._applyWheelZoom());
    }
    if (st.endTimer) clearTimeout(st.endTimer);
    st.endTimer = setTimeout(() => this._endWheelZoom(), 150);
  }
  /**
   * Apply the zoom factor accumulated since the last animation frame, keeping
   * the data value under the cursor pinned (both zooming in and out).
   */
  _applyWheelZoom() {
    const w = this.w;
    const st = this._wheel();
    st.rafId = null;
    const scale = st.factor;
    st.factor = 1;
    if (scale === 1 || w.globals.isDestroyed) return;
    const gridWidth = w.layout.gridWidth;
    if (!this._hasPlot() || !gridWidth) return;
    const { min, max } = this._currentXWindow();
    const range = max - min;
    const mouseX = Math.min(
      Math.max(this._screenXToPlotPx(st.clientX) / gridWidth, 0),
      1
    );
    let newRange = range * scale;
    const bounds = this._clampBounds();
    if (bounds) {
      const minRange = this._zoomMinRange(bounds);
      if (newRange < minRange) newRange = minRange;
      if (newRange > bounds.max - bounds.min) newRange = bounds.max - bounds.min;
    }
    const anchor = min + mouseX * range;
    let newMinX = anchor - mouseX * newRange;
    let newMaxX = newMinX + newRange;
    const eps = range * 1e-9;
    if (Math.abs(newMinX - min) < eps && Math.abs(newMaxX - max) < eps) return;
    if (isNaN(newMinX) || isNaN(newMaxX)) return;
    const beforeZoomRange = this.getBeforeZoomRange(
      { min: newMinX, max: newMaxX },
      /** @type {any} */
      void 0
    );
    if (beforeZoomRange && beforeZoomRange.xaxis) {
      newMinX = beforeZoomRange.xaxis.min;
      newMaxX = beforeZoomRange.xaxis.max;
    }
    this._applyXRange(newMinX, newMaxX, true);
  }
  /** Fire the zoomed callback once the wheel gesture settles (mirrors _endPinch). */
  _endWheelZoom() {
    const w = this.w;
    const st = this._wheel();
    st.endTimer = null;
    if (w.globals.isDestroyed || !w.interact.zoomed) return;
    const { min, max } = this._currentXWindow();
    const yaxis = this.yaxisForXWindow();
    const toolbar = this.ctx.toolbar;
    if (toolbar) toolbar.zoomCallback({ min, max }, yaxis);
  }
  makeSelectionRectDraggable() {
    const w = this.w;
    if (!this.selectionRect) return;
    const rectDim = this.selectionRect.node.getBoundingClientRect();
    if (rectDim.width > 0 && rectDim.height > 0) {
      this.selectionRect.select(false).resize(false);
      this.selectionRect.select({
        createRot: () => {
        },
        updateRot: () => {
        },
        createHandle: (group, p, index, pointArr, handleName) => {
          if (handleName === "l" || handleName === "r")
            return group.circle(8).css({ "stroke-width": 1, stroke: "#333", fill: "#fff" });
          return group.circle(0);
        },
        updateHandle: (group, p) => {
          return group.center(p[0], p[1]);
        }
      }).resize().on("resize", () => {
        var _a;
        this._clampSelectionRectToPlot();
        if (w.interact.selectionEnabled) {
          w.interact.selection = {
            x: parseFloat(this.selectionRect.node.getAttribute("x")),
            y: parseFloat(this.selectionRect.node.getAttribute("y")),
            width: parseFloat(this.selectionRect.node.getAttribute("width")),
            height: parseFloat(this.selectionRect.node.getAttribute("height"))
          };
          clearTimeout((_a = this.w.globals.selectionResizeTimer) != null ? _a : void 0);
          this.w.globals.selectionResizeTimer = window.setTimeout(() => {
            this._emitSelectionFromRect();
          }, 30);
        } else {
          const zoomtype = w.interact.zoomEnabled ? w.config.chart.zoom.type : w.config.chart.selection.type;
          this.handleMouseUp({ zoomtype, isResized: true });
        }
      });
    }
  }
  preselectedSelection() {
    const w = this.w;
    const xyRatios = this.xyRatios;
    if (!w.interact.zoomEnabled) {
      if (typeof w.interact.selection !== "undefined" && w.interact.selection !== null) {
        this.drawSelectionRect(__spreadProps(__spreadValues({}, w.interact.selection), {
          translateX: w.layout.translateX,
          translateY: w.layout.translateY
        }));
      } else {
        if (w.config.chart.selection.xaxis.min !== void 0 && w.config.chart.selection.xaxis.max !== void 0) {
          let x2 = AxisMapping.dataXToPx(w, w.config.chart.selection.xaxis.min);
          let width = AxisMapping.dataXToPx(w, w.config.chart.selection.xaxis.max) - x2;
          if (w.axisFlags.isRangeBar) {
            x2 = (w.config.chart.selection.xaxis.min - w.globals.yAxisScale[0].niceMin) / xyRatios.invertedYRatio;
            width = (w.config.chart.selection.xaxis.max - w.config.chart.selection.xaxis.min) / xyRatios.invertedYRatio;
          }
          const selectionRect = {
            x: x2,
            y: 0,
            width,
            height: w.layout.gridHeight,
            translateX: w.layout.translateX,
            translateY: w.layout.translateY,
            selectionEnabled: true
          };
          this.drawSelectionRect(selectionRect);
          this.makeSelectionRectDraggable();
          if (typeof w.config.chart.events.selection === "function") {
            w.config.chart.events.selection(this.ctx, {
              xaxis: {
                min: w.config.chart.selection.xaxis.min,
                max: w.config.chart.selection.xaxis.max
              },
              yaxis: {}
            });
          }
        }
      }
    }
  }
  /** @param {{x: any, y: any, width: any, height: any, translateX: any, translateY: any}} opts */
  drawSelectionRect({ x: x2, y, width, height, translateX = 0, translateY = 0 }) {
    const w = this.w;
    const zoomRect = this.zoomRect;
    const selectionRect = this.selectionRect;
    if (this.dragged || w.interact.selection !== null) {
      const scalingAttrs = {
        transform: "translate(" + translateX + ", " + translateY + ")"
      };
      if (w.interact.zoomEnabled && this.dragged) {
        if (width < 0) width = 1;
        zoomRect.attr({
          x: x2,
          y,
          width,
          height,
          fill: w.config.chart.zoom.zoomedArea.fill.color,
          "fill-opacity": w.config.chart.zoom.zoomedArea.fill.opacity,
          stroke: w.config.chart.zoom.zoomedArea.stroke.color,
          "stroke-width": w.config.chart.zoom.zoomedArea.stroke.width,
          "stroke-opacity": w.config.chart.zoom.zoomedArea.stroke.opacity
        });
        Graphics.setAttrs(zoomRect.node, scalingAttrs);
      }
      if (w.interact.selectionEnabled) {
        selectionRect.attr({
          x: x2,
          y,
          width: width > 0 ? width : 0,
          height: height > 0 ? height : 0,
          fill: w.config.chart.selection.fill.color,
          "fill-opacity": w.config.chart.selection.fill.opacity,
          stroke: w.config.chart.selection.stroke.color,
          "stroke-width": w.config.chart.selection.stroke.width,
          "stroke-dasharray": w.config.chart.selection.stroke.dashArray,
          "stroke-opacity": w.config.chart.selection.stroke.opacity
        });
        Graphics.setAttrs(selectionRect.node, scalingAttrs);
      }
    }
  }
  /**
   * Clamp the persistent selection rect to the pixel span the x-domain occupies,
   * i.e. PLOT_ORIGIN_PX..gridWidth, which under AxisMapping is exactly
   * minX..maxX. A body drag has always obeyed this box through `this.constraints`;
   * this puts a handle resize on the same footing.
   *
   * The rect itself is rewritten rather than only the numbers reported to
   * listeners, so the range every consumer receives keeps matching the rect the
   * user sees (the one-mapping invariant selection-geometry.spec.js guards), and
   * the handles are repositioned onto the clamped edge so a handle held past the
   * boundary stays visually pinned there.
   */
  _clampSelectionRectToPlot() {
    const rect = this.selectionRect;
    if (!rect || !rect.node) return;
    const maxPx = this.w.layout.gridWidth;
    if (!(maxPx > PLOT_ORIGIN_PX)) return;
    const x2 = parseFloat(rect.node.getAttribute("x")) || 0;
    const width = parseFloat(rect.node.getAttribute("width")) || 0;
    const left = this._clampPlotPx(x2, maxPx);
    const right = this._clampPlotPx(x2 + width, maxPx);
    if (left === x2 && right === x2 + width) return;
    rect.attr({ x: left, width: right - left });
    if (rect._updateSelectPositions) rect._updateSelectPositions();
  }
  /**
   * Clamp one plot-origin pixel to the span the plot occupies, `[0, maxPx]`.
   * A plot with no pixel size (pre-layout) collapses to the origin.
   * @param {number} px
   * @param {number} maxPx
   * @returns {number}
   */
  _clampPlotPx(px, maxPx) {
    if (!(maxPx > PLOT_ORIGIN_PX)) return PLOT_ORIGIN_PX;
    return Math.min(Math.max(px, PLOT_ORIGIN_PX), maxPx);
  }
  /**
   * @param {any} rect
   */
  hideSelectionRect(rect) {
    if (rect) {
      rect.attr({
        x: 0,
        y: 0,
        width: 0,
        height: 0
      });
    }
  }
  selectionDrawing({ context, zoomtype }) {
    const w = this.w;
    const me = context;
    if (!this._hasPlot()) return;
    const plotW = w.layout.gridWidth;
    const plotH = w.layout.gridHeight;
    const startX = this._clampPlotPx(me.startX, plotW);
    const startY = this._clampPlotPx(me.startY, plotH);
    const endX = this._clampPlotPx(this._screenXToPlotPx(me.clientX), plotW);
    const endY = this._clampPlotPx(this._screenYToPlotPx(me.clientY), plotH);
    let x2 = Math.min(startX, endX);
    let y = Math.min(startY, endY);
    let width = Math.abs(endX - startX);
    let height = Math.abs(endY - startY);
    if (zoomtype === "x") {
      y = 0;
      height = plotH;
    } else if (zoomtype === "y") {
      x2 = 0;
      width = plotW;
    }
    const selectionRect = {
      x: x2,
      y,
      width,
      height,
      translateX: w.layout.translateX,
      translateY: w.layout.translateY
    };
    me.drawSelectionRect(selectionRect);
    me.selectionDragging("resizing");
    return selectionRect;
  }
  /**
   * @param {string} type
   * @param {CustomEvent} e
   */
  selectionDragging(type, e) {
    var _a;
    const w = this.w;
    if (!e) return;
    e.preventDefault();
    const { handler, box } = e.detail;
    const constraints = (
      /** @type {any} */
      this.constraints
    );
    let { x: x2, y } = box;
    if (x2 < constraints.x) {
      x2 = constraints.x;
    }
    if (y < constraints.y) {
      y = constraints.y;
    }
    if (box.x2 > constraints.x2) {
      x2 = constraints.x2 - box.w;
    }
    if (box.y2 > constraints.y2) {
      y = constraints.y2 - box.h;
    }
    handler.move(x2, y);
    const selRect = this.selectionRect;
    let timerInterval = 0;
    if (type === "resizing") {
      timerInterval = 30;
    }
    const getSelAttr = (attr) => {
      return parseFloat(selRect.node.getAttribute(attr));
    };
    const draggedProps = {
      x: getSelAttr("x"),
      y: getSelAttr("y"),
      width: getSelAttr("width"),
      height: getSelAttr("height")
    };
    w.interact.selection = draggedProps;
    const link = w.config.chart.link;
    const linkActive = !!(link && (link.enabled || typeof link.dimension === "function"));
    if ((typeof w.config.chart.events.selection === "function" || linkActive) && w.interact.selectionEnabled) {
      clearTimeout((_a = this.w.globals.selectionResizeTimer) != null ? _a : void 0);
      this.w.globals.selectionResizeTimer = window.setTimeout(() => {
        this._emitSelectionFromRect();
      }, timerInterval);
    }
  }
  /**
   * Recompute the reported x/y range from the CURRENT persistent selection rect
   * (via the shared AxisMapping) and notify listeners: chart.events.selection,
   * brushScrolled, and the crossfilter coordinator. Shared by the rect-body drag
   * (selectionDragging) and the handle resize (makeSelectionRectDraggable) so
   * every gesture re-reports through ONE mapping and the reported range always
   * matches the rect the user sees. No dragged/threshold gate: reaching here
   * already means the user moved or resized the persistent rect.
   */
  _emitSelectionFromRect() {
    var _a;
    const w = this.w;
    if (!w.interact.selectionEnabled) return;
    const link = w.config.chart.link;
    const linkActive = !!(link && (link.enabled || typeof link.dimension === "function"));
    if (typeof w.config.chart.events.selection !== "function" && !linkActive) {
      return;
    }
    if (!this._hasPlot()) return;
    const selectionRect = this.selectionRect.node.getBoundingClientRect();
    const xyRatios = this.xyRatios;
    let minX, maxX, minY, maxY;
    const relLeft = this._screenXToPlotPx(selectionRect.left);
    const relRight = this._screenXToPlotPx(selectionRect.right);
    if (!w.axisFlags.isRangeBar) {
      if (!w.globals.xAxisScale) return;
      minX = AxisMapping.pxToDataX(w, relLeft);
      maxX = AxisMapping.pxToDataX(w, relRight);
      minY = w.globals.yAxisScale[0].niceMin + (w.layout.gridHeight - this._screenYToPlotPx(selectionRect.bottom)) * xyRatios.yRatio[0];
      maxY = w.globals.yAxisScale[0].niceMax - this._screenYToPlotPx(selectionRect.top) * xyRatios.yRatio[0];
    } else {
      minX = w.globals.yAxisScale[0].niceMin + relLeft * xyRatios.invertedYRatio;
      maxX = w.globals.yAxisScale[0].niceMin + relRight * xyRatios.invertedYRatio;
      minY = 0;
      maxY = 1;
    }
    const xyAxis = {
      xaxis: { min: minX, max: maxX },
      yaxis: { min: minY, max: maxY }
    };
    if (typeof w.config.chart.events.selection === "function") {
      w.config.chart.events.selection(this.ctx, xyAxis);
    }
    if (w.config.chart.brush.enabled && w.config.chart.events.brushScrolled !== void 0) {
      w.config.chart.events.brushScrolled(this.ctx, xyAxis);
    }
    (_a = this.ctx.linkedViews) == null ? void 0 : _a.onSourceSelection(xyAxis.xaxis);
  }
  /** @param {{context: any, zoomtype: any}} opts */
  selectionDrawn({ context, zoomtype }) {
    var _a;
    const w = this.w;
    const me = context;
    const xyRatios = this.xyRatios;
    const toolbar = this.ctx.toolbar;
    const selRect = w.interact.zoomEnabled ? me.zoomRect.node.getBoundingClientRect() : me.selectionRect.node.getBoundingClientRect();
    if (!me._hasPlot()) return;
    const localStartX = this._screenXToPlotPx(selRect.left);
    const localEndX = this._screenXToPlotPx(selRect.right);
    const localStartY = this._screenYToPlotPx(selRect.top);
    const localEndY = this._screenYToPlotPx(selRect.bottom);
    let xLowestValue, xHighestValue;
    if (!w.axisFlags.isRangeBar) {
      xLowestValue = AxisMapping.pxToDataX(w, localStartX);
      xHighestValue = AxisMapping.pxToDataX(w, localEndX);
    } else {
      xLowestValue = w.globals.yAxisScale[0].niceMin + localStartX * xyRatios.invertedYRatio;
      xHighestValue = w.globals.yAxisScale[0].niceMin + localEndX * xyRatios.invertedYRatio;
    }
    const yHighestValue = [];
    const yLowestValue = [];
    w.config.yaxis.forEach((_, index) => {
      const seriesIndex = w.globals.seriesYAxisMap[index][0];
      const highestVal = w.globals.yAxisScale[index].niceMax - xyRatios.yRatio[seriesIndex] * localStartY;
      const lowestVal = w.globals.yAxisScale[index].niceMax - xyRatios.yRatio[seriesIndex] * localEndY;
      yHighestValue.push(highestVal);
      yLowestValue.push(lowestVal);
    });
    if (me.dragged && (me.dragX > 10 || me.dragY > 10) && xLowestValue !== xHighestValue) {
      if (w.interact.zoomEnabled) {
        if (!w.globals.initialConfig) return;
        let yaxis = Utils.clone(w.globals.initialConfig.yaxis);
        let xaxis = Utils.clone(w.globals.initialConfig.xaxis);
        w.interact.zoomed = true;
        if (w.config.xaxis.convertedCatToNumeric) {
          xLowestValue = Math.floor(xLowestValue);
          xHighestValue = Math.floor(xHighestValue);
          if (xLowestValue < 1) {
            xLowestValue = 1;
            xHighestValue = w.globals.dataPoints;
          }
          if (xHighestValue - xLowestValue < 2) {
            xHighestValue = xLowestValue + 1;
          }
        }
        if (zoomtype === "xy" || zoomtype === "x") {
          const floored = this._floorSelectionZoom(xLowestValue, xHighestValue);
          xaxis = {
            min: floored.min,
            max: floored.max
          };
        }
        if (zoomtype === "xy" || zoomtype === "y") {
          yaxis.forEach((yaxe, index) => {
            yaxe.min = yLowestValue[index];
            yaxe.max = yHighestValue[index];
          });
        }
        if (toolbar) {
          const beforeZoomRange = toolbar.getBeforeZoomRange(xaxis, yaxis);
          if (beforeZoomRange) {
            xaxis = beforeZoomRange.xaxis ? beforeZoomRange.xaxis : xaxis;
            yaxis = beforeZoomRange.yaxis ? beforeZoomRange.yaxis : yaxis;
          }
        }
        const options = {
          xaxis
        };
        if (!w.config.chart.group) {
          options.yaxis = yaxis;
        }
        const applied = me.ctx.updateHelpers._updateOptions(
          options,
          false,
          me.w.config.chart.animations.dynamicAnimation.enabled
        );
        if (applied && typeof applied.then === "function") {
          applied.then(() => me._focusForKeyboard());
        } else {
          me._focusForKeyboard();
        }
        if (typeof w.config.chart.events.zoomed === "function") {
          toolbar.zoomCallback(xaxis, yaxis);
        }
      } else if (w.interact.selectionEnabled) {
        let yaxis = null;
        let xaxis = null;
        xaxis = {
          min: xLowestValue,
          max: xHighestValue
        };
        if (zoomtype === "xy" || zoomtype === "y") {
          const yaxisCopy = (
            /** @type {ApexYAxis[]} */
            Utils.clone(w.config.yaxis)
          );
          yaxis = yaxisCopy;
          yaxisCopy.forEach((yaxe, index) => {
            yaxe.min = yLowestValue[index];
            yaxe.max = yHighestValue[index];
          });
        }
        w.interact.selection = me.selection;
        if (typeof w.config.chart.events.selection === "function") {
          w.config.chart.events.selection(me.ctx, {
            xaxis,
            yaxis
          });
        }
        (_a = me.ctx.linkedViews) == null ? void 0 : _a.onSourceSelection(xaxis);
      }
    }
  }
  /** @param {{ context?: any, zoomtype?: any, xyRatios?: any }} opts */
  panDragging({ context }) {
    var _a;
    const w = this.w;
    const me = context;
    if (typeof w.interact.lastClientPosition.x !== "undefined") {
      const deltaX = w.interact.lastClientPosition.x - me.clientX;
      const deltaY = ((_a = w.interact.lastClientPosition.y) != null ? _a : 0) - me.clientY;
      if (Math.abs(deltaX) > Math.abs(deltaY) && deltaX > 0) {
        this.moveDirection = "left";
      } else if (Math.abs(deltaX) > Math.abs(deltaY) && deltaX < 0) {
        this.moveDirection = "right";
      } else if (Math.abs(deltaY) > Math.abs(deltaX) && deltaY > 0) {
        this.moveDirection = "up";
      } else if (Math.abs(deltaY) > Math.abs(deltaX) && deltaY < 0) {
        this.moveDirection = "down";
      }
    }
    w.interact.lastClientPosition = {
      x: me.clientX,
      y: me.clientY
    };
    const xLowestValue = w.axisFlags.isRangeBar ? w.globals.minY : w.globals.minX;
    const xHighestValue = w.axisFlags.isRangeBar ? w.globals.maxY : w.globals.maxX;
    me.panScrolled(xLowestValue, xHighestValue);
  }
  /**
   * @param {number} xLowestValue
   * @param {number} xHighestValue
   */
  panScrolled(xLowestValue, xHighestValue) {
    var _a, _b;
    const w = this.w;
    const xyRatios = this.xyRatios;
    if (!w.globals.initialConfig) return;
    const yaxis = this.yaxisForXWindow();
    let xRatio = xyRatios.xRatio;
    let minX = w.globals.minX;
    let maxX = w.globals.maxX;
    if (w.axisFlags.isRangeBar) {
      xRatio = xyRatios.invertedYRatio;
      minX = w.globals.minY;
      maxX = w.globals.maxY;
    }
    if (this.moveDirection === "left") {
      xLowestValue = minX + w.layout.gridWidth / PAN_NUDGE_DIVISOR * xRatio;
      xHighestValue = maxX + w.layout.gridWidth / PAN_NUDGE_DIVISOR * xRatio;
    } else if (this.moveDirection === "right") {
      xLowestValue = minX - w.layout.gridWidth / PAN_NUDGE_DIVISOR * xRatio;
      xHighestValue = maxX - w.layout.gridWidth / PAN_NUDGE_DIVISOR * xRatio;
    }
    if (!w.axisFlags.isRangeBar) {
      const clampMin = (_a = w.globals.dataReducerRawMinX) != null ? _a : w.globals.initialMinX;
      const clampMax = (_b = w.globals.dataReducerRawMaxX) != null ? _b : w.globals.initialMaxX;
      if (xLowestValue < clampMin || xHighestValue > clampMax) {
        xLowestValue = minX;
        xHighestValue = maxX;
      }
    }
    if (xLowestValue === minX && xHighestValue === maxX) return;
    const xaxis = {
      min: xLowestValue,
      max: xHighestValue
    };
    const options = {
      xaxis
    };
    if (!w.config.chart.group) {
      options.yaxis = yaxis;
    }
    this.updateScrolledChart(options, xLowestValue, xHighestValue);
  }
  /**
   * @param {object} options
   * @param {number} xLowestValue
   * @param {number} xHighestValue
   */
  updateScrolledChart(options, xLowestValue, xHighestValue) {
    const w = this.w;
    this.ctx.updateHelpers._updateOptions(options, false, false);
    if (typeof w.config.chart.events.scrolled === "function") {
      const args = {
        xaxis: {
          min: xLowestValue,
          max: xHighestValue
        }
      };
      w.config.chart.events.scrolled(this.ctx, args);
      this.ctx.events.fireEvent("scrolled", args);
    }
  }
  // ---------------------------------------------------------------------------
  // Momentum: multi-touch pinch-zoom, two-finger pan and kinetic inertia.
  //
  // Every _updateOptions destroys and recreates this instance, and applying a
  // gesture frame IS an _updateOptions, so the gesture must not depend on the
  // instance surviving. All runtime state lives on w.interact.momentum (the
  // interaction slice that persists across re-renders, like the crude pan's
  // lastClientPosition). The instance that received touchstart keeps driving
  // the gesture off the persistent state; inertia is a self-contained rAF loop
  // that only a real destroy cancels (see destroy()).
  // ---------------------------------------------------------------------------
  _momentumEnabled() {
    return this._pinchEnabled() || this._panInertiaEnabled();
  }
  _pinchEnabled() {
    return this._incidentalZoomEnabled(this.w.config.chart.zoom.pinch);
  }
  _panInertiaEnabled() {
    const c = this.w.config.chart;
    return !!(c.pan && c.pan.inertia);
  }
  /** Lazily-created, re-render-surviving gesture state on the interaction slice. */
  _m() {
    const it = this.w.interact;
    if (!it.momentum) {
      it.momentum = {
        busy: false,
        /** @type {any} */
        pinch: null,
        /** @type {any} */
        panState: null,
        /** @type {{x:number,t:number}[]} */
        samples: [],
        /** @type {number|null} */
        inertiaRAF: null
      };
    }
    return it.momentum;
  }
  /** Current x data-window (rangeBars carry the datetime domain on y). */
  _currentXWindow() {
    const w = this.w;
    return w.axisFlags.isRangeBar ? { min: w.globals.minY, max: w.globals.maxY } : { min: w.globals.minX, max: w.globals.maxX };
  }
  /** Is there a chart on screen to measure the pointer against? */
  _hasPlot() {
    const baseEl = this.w.dom.baseEl;
    return !!(baseEl && baseEl.querySelector(".apexcharts-svg"));
  }
  /**
   * Convert an absolute (client) y pixel to the plot-origin coordinate space,
   * the y twin of {@link _screenXToPlotPx}. Measured per event from the svg
   * (TooltipUtils.plotRect), never from the `.apexcharts-grid` box: unless
   * gridlines reach the plot's top edge that box starts a pixel below it, so
   * a drag rect stood a pixel above the pointer and the zoomed y range came
   * back two pixels high. Dividing by the CSS zoom keeps a chart inside a
   * zoomed container from reading screen pixels as plot pixels.
   * @param {number} screenY
   * @returns {number}
   */
  _screenYToPlotPx(screenY) {
    const plot = TooltipUtils.plotRect(this.w);
    return (screenY - plot.top) / plot.zoom;
  }
  /**
   * Convert an absolute (client) x pixel to the plot-origin coordinate space
   * that bar placement and the selection rect transform both use:
   * `screenX - svgLeft - translateX`. This is the ONLY correct reference for the
   * numeric/datetime x mapping (see AxisMapping): do NOT measure from the
   * `.apexcharts-grid` box and subtract barPadForNumericAxis, because on a
   * numeric bar chart that box extends barPad to the LEFT of the plot origin, so
   * the two corrections are a fragile pair that only cancels while the grid box
   * happens to extend exactly barPad. Anchoring on translateX (the same origin
   * the bars use) is stable regardless of grid padding.
   * @param {number} screenX
   * @returns {number}
   */
  _screenXToPlotPx(screenX) {
    return AxisMapping.screenXToPlotPx(this.w, screenX);
  }
  /**
   * Smallest zoom-in window over `bounds`. Wheel, pinch and selection zoom
   * all stop here: two x point-spacings, or a millionth of the domain,
   * whichever is larger.
   *
   * Range bars zoom the value axis. `minXDiff` there is the category gap, not
   * the time gap, so they pass `false` and keep only the domain term.
   * @param {{min:number, max:number}} bounds
   * @param {boolean} [usePointSpacing]
   * @returns {number}
   */
  _zoomMinRange(bounds, usePointSpacing = true) {
    const span = bounds.max - bounds.min;
    if (!(span > 0) || !isFinite(span)) return 0;
    let gap = 0;
    if (usePointSpacing) {
      const minXDiff = this.w.globals.minXDiff;
      gap = minXDiff > 0 && isFinite(minXDiff) ? minXDiff : 0;
    }
    return Math.max(gap * 2, span * 1e-6);
  }
  /**
   * Widen a selection-zoom window that is narrower than {@link _zoomMinRange}.
   * The result stays inside the domain, the way a wheel zoom is clamped after
   * it hits the same floor. Category axes already have their own minimum.
   * @param {number} min
   * @param {number} max
   * @returns {{min:number, max:number}}
   */
  _floorSelectionZoom(min, max) {
    const w = this.w;
    if (w.config.xaxis.convertedCatToNumeric) return { min, max };
    if (!isFinite(min) || !isFinite(max) || !(max > min)) return { min, max };
    const rangeBar = !!w.axisFlags.isRangeBar;
    const bounds = rangeBar ? this._rangeBarZoomBounds() : this._clampBounds();
    if (!bounds) return { min, max };
    const span = bounds.max - bounds.min;
    let minRange = this._zoomMinRange(bounds, !rangeBar);
    if (!(minRange > 0)) return { min, max };
    if (minRange > span) minRange = span;
    if (max - min >= minRange) return { min, max };
    const mid = (min + max) / 2;
    let lo = mid - minRange / 2;
    let hi = lo + minRange;
    if (lo < bounds.min) {
      lo = bounds.min;
      hi = lo + minRange;
    }
    if (hi > bounds.max) {
      hi = bounds.max;
      lo = hi - minRange;
    }
    if (lo < bounds.min) lo = bounds.min;
    return { min: lo, max: hi };
  }
  /**
   * Datetime extent of a range bar. `_clampBounds` is null there: time lives
   * on the value axis, not in the raw-x stash.
   * @returns {{min:number, max:number}|null}
   */
  _rangeBarZoomBounds() {
    const r = this.w.rangeData;
    if (!r) return null;
    let lo = Infinity;
    let hi = -Infinity;
    const rows = (r.seriesRangeStart || []).concat(r.seriesRangeEnd || []);
    rows.flat().forEach((y) => {
      if (typeof y === "number" && isFinite(y)) {
        if (y < lo) lo = y;
        if (y > hi) hi = y;
      }
    });
    if (!(hi > lo)) return null;
    return { min: lo, max: hi };
  }
  /**
   * Raw data bounds to clamp against. When zoom-aware downsampling is active,
   * the raw stash tracks the full domain; fall back to the initial window.
   * Returns null for rangeBars (no raw-x clamp available).
   * @returns {{min:number, max:number}|null}
   */
  _clampBounds() {
    var _a, _b;
    const w = this.w;
    if (w.axisFlags.isRangeBar) return null;
    return {
      min: (_a = w.globals.dataReducerRawMinX) != null ? _a : w.globals.initialMinX,
      max: (_b = w.globals.dataReducerRawMaxX) != null ? _b : w.globals.initialMaxX
    };
  }
  /**
   * Apply an x-window immediately (no animation), mirroring panScrolled but
   * pixel-accurate: clamp to the raw bounds (preserving window width so a pan
   * stops flush at the edge rather than shrinking), floor for category axes,
   * then route through the fast _updateOptions path.
   * @param {number} newMinX @param {number} newMaxX @param {boolean} isZoom
   * @returns {{minX:number, maxX:number}|false} applied window, or false if rejected
   */
  _applyXRange(newMinX, newMaxX, isZoom) {
    const w = this.w;
    if (!w.globals.initialConfig) return false;
    const cur = this._currentXWindow();
    const zoomingOut = isZoom && newMaxX - newMinX > cur.max - cur.min;
    const bounds = this._clampBounds();
    if (bounds) {
      const range = newMaxX - newMinX;
      if (newMinX < bounds.min) {
        newMinX = bounds.min;
        newMaxX = newMinX + range;
      }
      if (newMaxX > bounds.max) {
        newMaxX = bounds.max;
        newMinX = newMaxX - range;
      }
      if (newMinX < bounds.min) newMinX = bounds.min;
    }
    if (w.config.xaxis.convertedCatToNumeric) {
      newMinX = Math.floor(newMinX);
      newMaxX = zoomingOut ? Math.ceil(newMaxX) : Math.floor(newMaxX);
      if (newMinX < 1) newMinX = 1;
      if (bounds && newMaxX > bounds.max) newMaxX = Math.floor(bounds.max);
      if (newMaxX - newMinX < 2) return false;
    }
    if (!(newMaxX > newMinX)) return false;
    const options = { xaxis: { min: newMinX, max: newMaxX } };
    if (!w.config.chart.group) {
      options.yaxis = this.yaxisForXWindow();
    }
    if (isZoom) w.interact.zoomed = true;
    this.ctx.updateHelpers._updateOptions(options, false, false);
    return { minX: newMinX, maxX: newMaxX };
  }
  _cancelInertia() {
    const m = this._m();
    if (m.inertiaRAF != null) {
      cancelAnimationFrame(m.inertiaRAF);
      m.inertiaRAF = null;
    }
  }
  _fireScrolled() {
    const w = this.w;
    if (typeof w.config.chart.events.scrolled !== "function") return;
    const { min, max } = this._currentXWindow();
    const args = { xaxis: { min, max } };
    w.config.chart.events.scrolled(this.ctx, args);
    this.ctx.events.fireEvent("scrolled", args);
  }
  /**
   * Pan a zoomed x-window by `fraction` of its width (keyboard Shift+Arrow),
   * clamped to the data as a drag pan is, and reported as one (`scrolled`).
   * @param {number} fraction
   */
  panBy(fraction) {
    const w = this.w;
    if (!w.interact.zoomed) return;
    const { min, max } = this._currentXWindow();
    let d = (max - min) * fraction;
    if (w.config.xaxis.convertedCatToNumeric) {
      d = d > 0 ? Math.ceil(d) : Math.floor(d);
    }
    if (w.axisFlags.isRangeBar) {
      const r = w.rangeData;
      let lo = Infinity;
      let hi = -Infinity;
      r.seriesRangeStart.concat(r.seriesRangeEnd).flat().forEach((y) => {
        if (y != null) {
          lo = Math.min(lo, y);
          hi = Math.max(hi, y);
        }
      });
      d = d > 0 ? Math.min(d, Math.max(0, hi - max)) : Math.max(d, Math.min(0, lo - min));
      if (!d) return;
    }
    if (this._applyXRange(min + d, max + d, false)) this._fireScrolled();
  }
  /** @param {number} x @param {number} t */
  _pushSample(x2, t) {
    const s = this._m().samples;
    s.push({ x: x2, t });
    while (s.length > 6) s.shift();
  }
  /**
   * Single passive:false handler for all touch phases. Two fingers => pinch /
   * two-finger pan (zoom). One finger, in pan mode => kinetic pan with inertia.
   * @param {any} e
   */
  momentumTouch(e) {
    const w = this.w;
    const m = this._m();
    const type = e.type;
    if (type === "touchstart") {
      this._cancelInertia();
      if (!this._hasPlot()) return;
      if (e.touches.length >= 2 && this._pinchEnabled()) {
        e.preventDefault();
        m.busy = true;
        m.panState = null;
        this._beginPinch(e);
      } else if (e.touches.length === 1 && this._panInertiaEnabled() && w.interact.panEnabled) {
        m.busy = true;
        m.pinch = null;
        const t = e.touches[0];
        const win = this._currentXWindow();
        const gw = w.layout.gridWidth || 1;
        const zoom = TooltipUtils.plotRect(w).zoom;
        m.panState = {
          startX: t.clientX,
          startY: t.clientY,
          axis: null,
          // decided on first move (rails)
          minX0: win.min,
          maxX0: win.max,
          zoom,
          // data per screen px
          ratio0: (win.max - win.min) / gw / zoom
        };
        m.samples = [{ x: t.clientX, t: e.timeStamp }];
      }
      return;
    }
    if (type === "touchmove") {
      if (m.pinch && e.touches.length >= 2) {
        e.preventDefault();
        this._movePinch(e);
      } else if (m.panState && e.touches.length === 1) {
        this._movePan(e);
      }
      return;
    }
    if (m.pinch) {
      if (e.touches.length < 2) this._endPinch();
    } else if (m.panState) {
      if (e.touches.length === 0) this._endPan();
    }
    if (e.touches.length === 0) {
      w.interact.mousedown = false;
      this.dragged = false;
      if (m.inertiaRAF == null && !m.pinch && !m.panState) {
        m.busy = false;
      }
    }
  }
  /**
   * The centroid is taken in plot px through the shared AxisMapping, the
   * space `gridWidth` and the x window are in. It used to be the grid box's
   * left edge less barPadForNumericAxis, which only lands on the plot's left
   * edge while the gridlines happen to reach exactly barPad past it (with
   * `grid.show: false` they do not, and the anchor slid a bar's width), and
   * stayed in screen px, so a chart in a CSS-zoomed container drifted under
   * the fingers.
   * @param {any} e
   */
  _beginPinch(e) {
    const w = this.w;
    const t0 = e.touches[0];
    const t1 = e.touches[1];
    const dist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY) || 1;
    const cx = this._screenXToPlotPx((t0.clientX + t1.clientX) / 2);
    const { min, max } = this._currentXWindow();
    this._m().pinch = {
      d0: dist,
      cx0: cx,
      minX0: min,
      maxX0: max,
      gridWidth: w.layout.gridWidth || 1
    };
  }
  /** @param {any} e */
  _movePinch(e) {
    const p = this._m().pinch;
    if (!p || !this._hasPlot()) return;
    const t0 = e.touches[0];
    const t1 = e.touches[1];
    const dist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY) || 1;
    const cx = this._screenXToPlotPx((t0.clientX + t1.clientX) / 2);
    const range0 = p.maxX0 - p.minX0;
    const newRange = range0 * (p.d0 / dist);
    const anchorData = p.minX0 + p.cx0 / p.gridWidth * range0;
    let newMinX = anchorData - cx / p.gridWidth * newRange;
    let newMaxX = newMinX + newRange;
    const bounds = this._clampBounds();
    if (bounds) {
      const minRange = this._zoomMinRange(bounds);
      if (newMaxX - newMinX < minRange) {
        const mid = (newMinX + newMaxX) / 2;
        newMinX = mid - minRange / 2;
        newMaxX = mid + minRange / 2;
      }
    }
    this._applyXRange(newMinX, newMaxX, true);
  }
  _endPinch() {
    const m = this._m();
    m.pinch = null;
    const { min, max } = this._currentXWindow();
    const xaxis = { min, max };
    const yaxis = this.yaxisForXWindow();
    const toolbar = this.ctx.toolbar;
    if (toolbar) toolbar.zoomCallback(xaxis, yaxis);
  }
  /** @param {any} e */
  _movePan(e) {
    const m = this._m();
    const s = m.panState;
    const t = e.touches[0];
    if (!s.axis) {
      const dx = Math.abs(t.clientX - s.startX);
      const dy = Math.abs(t.clientY - s.startY);
      if (dx < 6 && dy < 6) {
        this._pushSample(t.clientX, e.timeStamp);
        return;
      }
      if (dy > dx) {
        m.busy = false;
        m.panState = null;
        return;
      }
      s.axis = "x";
    }
    if (s.axis !== "x") return;
    e.preventDefault();
    const totalDeltaPx = t.clientX - s.startX;
    const deltaData = totalDeltaPx * s.ratio0;
    this._pushSample(t.clientX, e.timeStamp);
    this._applyXRange(s.minX0 - deltaData, s.maxX0 - deltaData, false);
  }
  _endPan() {
    const m = this._m();
    const s = m.panState;
    m.panState = null;
    let vel = 0;
    const samples = m.samples;
    if (samples.length >= 2) {
      const a = samples[0];
      const b = samples[samples.length - 1];
      const dt = b.t - a.t;
      if (dt > 0) vel = (b.x - a.x) / dt;
    }
    m.samples = [];
    if (s && s.axis === "x" && this._panInertiaEnabled() && Math.abs(vel) > INERTIA_MIN_RELEASE_VELOCITY) {
      this._startInertia(vel / s.zoom);
    } else {
      m.busy = false;
      this._fireScrolled();
    }
  }
  /**
   * Kinetic glide after a one-finger pan release: decay the velocity by
   * `friction` each frame and shift the window, stopping at the data edge
   * (clamp, not elastic overshoot). The loop is w-driven, so it keeps running
   * across the re-renders each frame triggers and stops only on a real destroy.
   * @param {number} vel0 plot px/ms, sign is the finger direction
   */
  _startInertia(vel0) {
    const w = this.w;
    const m = this._m();
    const cfgFriction = w.config.chart.pan && w.config.chart.pan.friction;
    const friction = typeof cfgFriction === "number" ? Math.min(Math.max(cfgFriction, 0.5), 0.999) : INERTIA_DEFAULT_FRICTION;
    let vel = vel0;
    let lastT = null;
    m.busy = true;
    const step = (ts) => {
      if (w.globals.isDestroyed) {
        m.inertiaRAF = null;
        m.busy = false;
        return;
      }
      if (lastT == null) {
        lastT = ts;
        m.inertiaRAF = requestAnimationFrame(step);
        return;
      }
      const dt = ts - lastT;
      lastT = ts;
      vel *= Math.pow(friction, dt / FRAME_MS_60FPS);
      if (Math.abs(vel) < INERTIA_STOP_VELOCITY) {
        m.inertiaRAF = null;
        m.busy = false;
        this._fireScrolled();
        return;
      }
      const win = this._currentXWindow();
      const gw = w.layout.gridWidth || 1;
      const ratio = (win.max - win.min) / gw;
      const deltaData = vel * dt * ratio;
      const applied = this._applyXRange(
        win.min - deltaData,
        win.max - deltaData,
        false
      );
      const bounds = this._clampBounds();
      const hitEdge = !applied || bounds && (deltaData > 0 && applied.minX <= bounds.min + (bounds.max - bounds.min) * 1e-6 || deltaData < 0 && applied.maxX >= bounds.max - (bounds.max - bounds.min) * 1e-6);
      if (hitEdge) {
        m.inertiaRAF = null;
        m.busy = false;
        this._fireScrolled();
        return;
      }
      m.inertiaRAF = requestAnimationFrame(step);
    };
    m.inertiaRAF = requestAnimationFrame(step);
  }
}
_core__default.registerFeatures({
  toolbar: Toolbar,
  zoomPanSelection: ZoomPanSelection
});
const prefersReducedMotion = _core.__apex_Animations_prefersReducedMotion;
const applyProgressiveReveal = _core.__apex_Animations_applyProgressiveReveal;
class Helpers2 {
  /**
   * @param {import('./Annotations').default} annoCtx
   */
  constructor(annoCtx) {
    this.w = annoCtx.w;
    this.annoCtx = annoCtx;
  }
  /**
   * @param {Record<string, any>} anno
   * @param {number | null} [annoIndex]
   */
  setOrientations(anno, annoIndex = null) {
    var _a, _b;
    const w = this.w;
    if (anno.label.orientation === "vertical") {
      const i = annoIndex !== null ? annoIndex : 0;
      const xAnno = w.dom.baseEl.querySelector(
        `.apexcharts-xaxis-annotations .apexcharts-xaxis-annotation-label[rel='${i}']`
      );
      if (xAnno !== null) {
        const xAnnoCoord = (
          /** @type {SVGGraphicsElement} */
          xAnno.getBBox()
        );
        const firstLine = xAnno.querySelector("tspan");
        const firstLineHeight = firstLine ? firstLine.getBBox().height : xAnnoCoord.height;
        const multilineOffset = (xAnnoCoord.height - firstLineHeight) / 2;
        const textX = String(
          parseFloat((_a = xAnno.getAttribute("x")) != null ? _a : "0") - (xAnnoCoord.height + firstLineHeight) / 2 + 4
        );
        xAnno.setAttribute("x", textX);
        xAnno.querySelectorAll("tspan[x]").forEach((line) => {
          line.setAttribute("x", textX);
        });
        const yOffset = anno.label.position === "top" ? xAnnoCoord.width : -xAnnoCoord.width;
        xAnno.setAttribute(
          "y",
          String(
            parseFloat((_b = xAnno.getAttribute("y")) != null ? _b : "0") + yOffset - multilineOffset
          )
        );
        const { x: x2, y } = this.annoCtx.graphics.rotateAroundCenter(xAnno);
        xAnno.setAttribute("transform", `rotate(-90 ${x2} ${y})`);
      }
    }
  }
  /**
   * Measure a label's background and draw it. With `deferDraw` it only
   * measures, and returns the step that draws the rect: annotationsBackground
   * measures every label before drawing any, since each rect drawn would force
   * a fresh layout for the next label's reads.
   * @param {any} annoEl
   * @param {Record<string, any>} anno
   * @param {boolean} [deferDraw]
   * @returns {any}
   */
  addBackgroundToAnno(annoEl, anno, deferDraw) {
    const w = this.w;
    if (!annoEl || !anno.label.text || !String(anno.label.text).trim()) {
      return null;
    }
    const gridEl = w.dom.baseEl.querySelector(".apexcharts-grid");
    if (!gridEl) return null;
    const elGridRect = gridEl.getBoundingClientRect();
    const gridBBox = (
      /** @type {SVGGraphicsElement} */
      gridEl.getBBox()
    );
    const zoom = elGridRect.width / gridBBox.width || 1;
    const coords = annoEl.getBoundingClientRect();
    let {
      left: pleft,
      right: pright,
      top: ptop,
      bottom: pbottom
    } = anno.label.style.padding;
    if (anno.label.orientation === "vertical") {
      [ptop, pbottom, pleft, pright] = [pleft, pright, ptop, pbottom];
    }
    const gridLeft = elGridRect.left - gridBBox.x * zoom;
    const gridTop = elGridRect.top - gridBBox.y * zoom;
    const x1 = (coords.left - gridLeft) / zoom - pleft;
    const y1 = (coords.top - gridTop) / zoom - ptop;
    const draw = () => {
      const elRect = this.annoCtx.graphics.drawRect(
        x1,
        y1,
        coords.width / zoom + pleft + pright,
        coords.height / zoom + ptop + pbottom,
        anno.label.borderRadius,
        anno.label.style.background,
        1,
        anno.label.borderWidth,
        anno.label.borderColor,
        0
      );
      if (anno.id) {
        elRect.node.classList.add(anno.id);
      }
      return elRect;
    };
    return deferDraw ? draw : draw();
  }
  annotationsBackground() {
    const w = this.w;
    const drawn = [];
    const add = (anno, i, type) => {
      const annoLabel = (
        /** @type {Element} */
        w.dom.baseEl.querySelector(
          `.apexcharts-${type}-annotations .apexcharts-${type}-annotation-label[rel='${i}']`
        )
      );
      const draw = this.addBackgroundToAnno(annoLabel, anno, true);
      if (!draw) return;
      drawn.push(() => {
        const elRect = draw();
        const parent = (
          /** @type {Node} */
          annoLabel.parentNode
        );
        parent == null ? void 0 : parent.insertBefore(elRect.node, annoLabel);
        const labelX = annoLabel.getAttribute("x");
        if (labelX !== null) {
          applyProgressiveReveal(elRect, parseFloat(labelX), w);
        }
        if (anno.label.mouseEnter) {
          elRect.node.addEventListener(
            "mouseenter",
            anno.label.mouseEnter.bind(this, anno)
          );
        }
        if (anno.label.mouseLeave) {
          elRect.node.addEventListener(
            "mouseleave",
            anno.label.mouseLeave.bind(this, anno)
          );
        }
        if (anno.label.click) {
          elRect.node.addEventListener(
            "click",
            anno.label.click.bind(this, anno)
          );
        }
      });
    };
    w.config.annotations.xaxis.forEach(
      (anno, i) => add(anno, i, "xaxis")
    );
    w.config.annotations.yaxis.forEach(
      (anno, i) => add(anno, i, "yaxis")
    );
    w.config.annotations.points.forEach(
      (anno, i) => add(anno, i, "point")
    );
    drawn.forEach((draw) => draw());
  }
  /**
   * Does the x position take the category branch of `getX1X2` (a label lookup)
   * rather than projecting through a numeric domain? `getX1X2` and
   * `hasXDomain` both ask this, so the two cannot drift apart.
   *
   * @returns {boolean}
   */
  usesCategoryX() {
    const w = this.w;
    return (w.config.xaxis.type === "category" || w.config.xaxis.convertedCatToNumeric) && !this.annoCtx.invertAxis && !w.axisFlags.dataFormatXNumeric && !w.config.chart.sparkline.enabled;
  }
  /**
   * Is there a real domain for an x position to project through?
   *
   * An empty series still gets a laid-out grid and a y scale (the default 0..6,
   * or the configured `yaxis.min`/`max`), which is why a y-axis annotation is
   * always placeable. Nothing bounds the x domain though: `maxX` is left
   * undefined and `xRange` is NaN, and a category axis has no labels to index
   * into. Projecting through that is silently wrong rather than merely absent:
   * NaN sails past the clip comparisons in `getX1X2` (both `NaN > gridWidth`
   * and `NaN < 0` are false), and the category branch hands back the raw value
   * as a pixel offset, so `x: 5` draws 5px from the grid's left edge.
   *
   * Gating each annotation on this replaces the chart-wide `dataPoints` check
   * that used to sit in `drawAxesAnnotations()` (#1832), which suppressed the
   * placeable y-axis annotations along with the unplaceable x ones (#5278).
   *
   * @returns {boolean}
   */
  hasXDomain() {
    const w = this.w;
    if (this.annoCtx.invertAxis) {
      return Utils.isNumber(w.globals.minY) && Utils.isNumber(w.globals.yRange[0]);
    }
    if (this.usesCategoryX()) {
      return w.labelData.labels.length > 0 || w.labelData.categoryLabels.length > 0;
    }
    return Utils.isNumber(w.globals.minX) && Utils.isNumber(w.globals.xRange);
  }
  /**
   * @param {string} type
   * @param {Record<string, any>} anno
   */
  getY1Y2(type, anno) {
    var _a, _b;
    const w = this.w;
    const y = type === "y1" ? anno.y : anno.y2;
    const isPx = typeof y === "string" && y.includes("px");
    let yP;
    let clipped = false;
    if (this.annoCtx.invertAxis) {
      const labels = w.config.xaxis.convertedCatToNumeric ? w.labelData.categoryLabels : w.labelData.labels;
      const catIndex = labels.indexOf(y);
      if (!isPx && catIndex === -1) {
        return { yP: 0, clipped: true };
      }
      const rowCount = w.rangeData.seriesRange.length && w.globals.isBarHorizontal ? w.labelData.labels.length : w.globals.dataPoints || labels.length;
      yP = rowCount > 0 ? (catIndex + 0.5) * (w.layout.gridHeight / rowCount) : 0;
      if (anno.seriesIndex !== void 0 && w.globals.barHeight) {
        yP += this.barSlotOffset(anno.seriesIndex, w.globals.barHeight);
      }
    } else {
      if (!w.config.yaxis[anno.yAxisIndex]) {
        return { yP: 0, clipped: true };
      }
      const yAxisMap = w.globals.seriesYAxisMap[anno.yAxisIndex];
      const seriesIndex = (_a = yAxisMap == null ? void 0 : yAxisMap[0]) != null ? _a : null;
      if (seriesIndex === null && w.seriesData.series.length) {
        return { yP: 0, clipped: true };
      }
      const yMin = seriesIndex === null ? w.globals.minY : w.globals.minYArr[seriesIndex];
      const yRange = seriesIndex === null ? w.globals.maxY - w.globals.minY : w.globals.yRange[seriesIndex];
      const yPos = w.config.yaxis[anno.yAxisIndex].logarithmic && seriesIndex !== null ? new CoreUtils(this.w).getLogVal(
        w.config.yaxis[anno.yAxisIndex].logBase,
        y,
        seriesIndex
      ) / /** @type {any} */
      w.globals.yLogRatio[seriesIndex] : (y - yMin) / (yRange / w.layout.gridHeight);
      yP = w.layout.gridHeight - Math.min(Math.max(yPos, 0), w.layout.gridHeight);
      clipped = yPos > w.layout.gridHeight || yPos < 0;
      if (anno.marker && (anno.y === void 0 || anno.y === null)) {
        yP = 0;
      }
      if ((_b = w.config.yaxis[anno.yAxisIndex]) == null ? void 0 : _b.reversed) {
        yP = yPos;
      }
    }
    if (isPx) {
      yP = parseFloat(
        /** @type {string} */
        y
      );
    }
    return { yP, clipped };
  }
  /**
   * @param {string} type
   * @param {Record<string, any>} anno
   */
  getX1X2(type, anno) {
    const w = this.w;
    const x2 = type === "x1" ? anno.x : anno.x2;
    const min = this.annoCtx.invertAxis ? w.globals.minY : w.globals.minX;
    const max = this.annoCtx.invertAxis ? w.globals.maxY : w.globals.maxX;
    const range = this.annoCtx.invertAxis ? w.globals.yRange[0] : w.globals.xRange;
    let clipped = false;
    const isPx = typeof x2 === "string" && x2.includes("px");
    const isEdgeMarker = (x2 === void 0 || x2 === null) && anno.marker;
    if (!isPx && !isEdgeMarker && !this.hasXDomain()) {
      return { x: 0, clipped: true };
    }
    let xP = this.annoCtx.inversedReversedAxis ? (max - x2) / (range / w.layout.gridWidth) : (x2 - min) / (range / w.layout.gridWidth);
    if (this.usesCategoryX()) {
      xP = this.getStringX(x2);
    }
    if (typeof x2 === "string" && x2.includes("px")) {
      xP = parseFloat(x2);
    }
    if ((x2 === void 0 || x2 === null) && anno.marker) {
      xP = w.layout.gridWidth;
    }
    if (anno.seriesIndex !== void 0 && w.globals.barWidth && !this.annoCtx.invertAxis) {
      xP += this.barSlotOffset(anno.seriesIndex, w.globals.barWidth);
    }
    if (typeof xP !== "number") {
      xP = 0;
      clipped = true;
    }
    if (parseFloat(xP.toFixed(10)) > parseFloat(w.layout.gridWidth.toFixed(10))) {
      xP = w.layout.gridWidth;
      clipped = true;
    } else if (xP < 0) {
      xP = 0;
      clipped = true;
    }
    return { x: xP, clipped };
  }
  /**
   * Offset from a category's centre to the bar of series `i` in it. Bars
   * share the slot only among the series actually laid out side by side:
   * a stacked chart draws them all in one column, and a hidden series (empty
   * data) or a non-bar combo series takes no slot.
   *
   * Grouped-row range bars (`plotOptions.bar.rangeBarGroupRows`) share a
   * slot too. bar/Helpers forces `seriesLen` to 1, so every series is drawn
   * on the row centre — the dumbbell / per-row-colour pattern. A point
   * annotation's `seriesIndex` is 0 when it names the first series, and
   * offsetting by that lifts the marker off the row by
   * `barHeight * (0 - (n - 1) / 2)` (#5078).
   * @param {number} i
   * @param {number} size bar width, or bar height when horizontal
   */
  barSlotOffset(i, size) {
    var _a, _b;
    const w = this.w;
    if (w.config.chart.stacked || ((_b = (_a = w.config.plotOptions) == null ? void 0 : _a.bar) == null ? void 0 : _b.rangeBarGroupRows)) {
      return 0;
    }
    let n = 0;
    let ordinal = 0;
    w.seriesData.series.forEach(
      (s, si) => {
        var _a2;
        const type = (
          /** @type {any} */
          (_a2 = w.config.series[si]) == null ? void 0 : _a2.type
        );
        if (s.length && (!w.globals.comboCharts || type === "bar" || type === "column")) {
          if (si < i) ordinal++;
          n++;
        }
      }
    );
    return size * (ordinal - (n - 1) / 2);
  }
  /**
   * @param {number} x
   */
  getStringX(x2) {
    var _a;
    const w = this.w;
    let rX = x2;
    let catSlot = 0;
    if (w.config.xaxis.convertedCatToNumeric && w.labelData.categoryLabels.length) {
      const strX = String(x2);
      catSlot = w.labelData.categoryLabels.findIndex(
        (l) => String(l) === strX
      ) + 1;
      x2 = catSlot;
    }
    const catIndex = w.labelData.labels.map(
      (item) => Array.isArray(item) ? item.join(" ") : item
    ).indexOf(x2);
    const xLabel = w.dom.baseEl.querySelector(
      `.apexcharts-xaxis-texts-g text:nth-child(${catIndex + 1})`
    );
    if (xLabel) {
      rX = parseFloat((_a = xLabel.getAttribute("x")) != null ? _a : "0");
    } else if (catIndex > -1) {
      rX = w.axisFlags.isXNumeric ? (x2 - w.globals.minX) / (w.globals.xRange / w.layout.gridWidth) : w.globals.padHorizontal + (catIndex + 0.5) * w.layout.gridWidth / w.globals.dataPoints;
    } else if (catSlot > 0 && Utils.isNumber(w.globals.xRange)) {
      rX = (catSlot - w.globals.minX) / (w.globals.xRange / w.layout.gridWidth);
    }
    return rX;
  }
}
class XAnnotations {
  /**
   * @param {import('./Annotations').default} annoCtx
   */
  constructor(annoCtx) {
    this.w = annoCtx.w;
    this.annoCtx = annoCtx;
    this.invertAxis = this.annoCtx.invertAxis;
    this.helpers = new Helpers2(this.annoCtx);
  }
  /**
   * @param {XAxisAnnotations} anno
   * @param {Element} parent
   * @param {number} index
   */
  addXaxisAnnotation(anno, parent, index) {
    const w = this.w;
    const result = this.helpers.getX1X2("x1", anno);
    let x1 = result.x;
    const clipX1 = result.clipped;
    let clipX2 = true;
    let x2;
    const text = anno.label.text;
    const strokeDashArray = anno.strokeDashArray;
    if (!Utils.isNumber(x1)) return;
    if (anno.x2 === null || typeof anno.x2 === "undefined") {
      if (!clipX1) {
        const line = this.annoCtx.graphics.drawLine(
          x1 + anno.offsetX,
          // x1
          0 + anno.offsetY,
          // y1
          x1 + anno.offsetX,
          // x2
          w.layout.gridHeight + anno.offsetY,
          // y2
          anno.borderColor,
          // lineColor
          strokeDashArray,
          //dashArray
          anno.borderWidth,
          anno.strokeLineCap || "butt"
          // strokeLineCap
        );
        parent.appendChild(line.node);
        if (anno.id) {
          line.node.classList.add(anno.id);
        }
        applyProgressiveReveal(line, x1 + anno.offsetX, w);
      }
    } else {
      const result2 = this.helpers.getX1X2("x2", anno);
      x2 = result2.x;
      clipX2 = result2.clipped;
      if (x2 < x1) {
        const temp = x1;
        x1 = x2;
        x2 = temp;
      }
      const rect = this.annoCtx.graphics.drawRect(
        x1 + anno.offsetX,
        // x1
        0 + anno.offsetY,
        // y1
        x2 - x1,
        // x2
        w.layout.gridHeight + anno.offsetY,
        // y2
        0,
        // radius
        anno.fillColor,
        // color
        anno.opacity,
        // opacity,
        1,
        // strokeWidth
        anno.borderColor,
        // strokeColor
        strokeDashArray
        // stokeDashArray
      );
      rect.node.classList.add("apexcharts-annotation-rect");
      if (anno.strokeLineCap && anno.strokeLineCap !== "butt") {
        rect.attr("stroke-linecap", anno.strokeLineCap);
      }
      rect.attr("clip-path", `url(#gridRectMask${w.globals.cuid})`);
      parent.appendChild(rect.node);
      if (anno.id) {
        rect.node.classList.add(anno.id);
      }
      applyProgressiveReveal(rect, x1 + anno.offsetX, w);
    }
    if (!(clipX1 && clipX2)) {
      const textRects = this.annoCtx.graphics.getTextRects(
        text,
        anno.label.style.fontSize
      );
      const textY = anno.label.position === "top" ? 4 : anno.label.position === "center" ? w.layout.gridHeight / 2 + (anno.label.orientation === "vertical" ? textRects.width / 2 : 0) : w.layout.gridHeight;
      const elText = this.annoCtx.graphics.drawText({
        x: x1 + anno.label.offsetX,
        y: textY + anno.label.offsetY - (anno.label.orientation === "vertical" ? anno.label.position === "top" ? textRects.width / 2 - 12 : -textRects.width / 2 : 0),
        text,
        textAnchor: anno.label.textAnchor,
        fontSize: anno.label.style.fontSize,
        fontFamily: anno.label.style.fontFamily,
        fontWeight: anno.label.style.fontWeight,
        foreColor: anno.label.style.color,
        cssClass: `apexcharts-xaxis-annotation-label ${anno.label.style.cssClass} ${anno.id ? anno.id : ""}`
      });
      elText.attr({
        rel: index
      });
      parent.appendChild(elText.node);
      applyProgressiveReveal(elText, x1 + anno.label.offsetX, w);
      this.annoCtx.helpers.setOrientations(anno, index);
    }
  }
  drawXAxisAnnotations() {
    const w = this.w;
    const elg = this.annoCtx.graphics.group({
      class: "apexcharts-xaxis-annotations"
    });
    w.config.annotations.xaxis.map(
      (anno, index) => {
        this.addXaxisAnnotation(anno, elg.node, index);
      }
    );
    return elg;
  }
}
class YAnnotations {
  /**
   * @param {import('./Annotations').default} annoCtx
   */
  constructor(annoCtx) {
    this.w = annoCtx.w;
    this.annoCtx = annoCtx;
    this.helpers = new Helpers2(this.annoCtx);
    this.axesUtils = new AxesUtils(this.annoCtx.w, {
      theme: this.annoCtx.theme,
      timeScale: this.annoCtx.timeScale
    });
  }
  /**
   * @param {YAxisAnnotations} anno
   * @param {Element} parent
   * @param {number} index
   */
  addYaxisAnnotation(anno, parent, index) {
    const w = this.w;
    const strokeDashArray = anno.strokeDashArray;
    let result = this.helpers.getY1Y2("y1", anno);
    let y1 = result.yP;
    const clipY1 = result.clipped;
    let y2;
    let clipY2 = true;
    let drawn = false;
    const text = anno.label.text;
    if (anno.y2 === null || typeof anno.y2 === "undefined") {
      if (!clipY1) {
        drawn = true;
        const line = this.annoCtx.graphics.drawLine(
          0 + anno.offsetX,
          // x1
          y1 + anno.offsetY,
          // y1
          this._getYAxisAnnotationWidth(anno),
          // x2
          y1 + anno.offsetY,
          // y2
          anno.borderColor,
          // lineColor
          strokeDashArray,
          // dashArray
          anno.borderWidth,
          anno.strokeLineCap || "butt"
          // strokeLineCap
        );
        parent.appendChild(line.node);
        if (anno.id) {
          line.node.classList.add(anno.id);
        }
      }
    } else {
      result = this.helpers.getY1Y2("y2", anno);
      y2 = result.yP;
      clipY2 = result.clipped;
      if (y2 > y1) {
        const temp = y1;
        y1 = y2;
        y2 = temp;
      }
      if (!(clipY1 && clipY2)) {
        drawn = true;
        const rect = this.annoCtx.graphics.drawRect(
          0 + anno.offsetX,
          // x1
          y2 + anno.offsetY,
          // y1
          this._getYAxisAnnotationWidth(anno),
          // x2
          y1 - y2,
          // y2
          0,
          // radius
          anno.fillColor,
          // color
          anno.opacity,
          // opacity,
          1,
          // strokeWidth
          anno.borderColor,
          // strokeColor
          strokeDashArray
          // stokeDashArray
        );
        rect.node.classList.add("apexcharts-annotation-rect");
        if (anno.strokeLineCap && anno.strokeLineCap !== "butt") {
          rect.attr("stroke-linecap", anno.strokeLineCap);
        }
        rect.attr("clip-path", `url(#gridRectMask${w.globals.cuid})`);
        parent.appendChild(rect.node);
        if (anno.id) {
          rect.node.classList.add(anno.id);
        }
      }
    }
    if (drawn) {
      const textX = anno.label.position === "right" ? w.layout.gridWidth : anno.label.position === "center" ? w.layout.gridWidth / 2 : 0;
      const elText = this.annoCtx.graphics.drawText({
        x: textX + anno.label.offsetX,
        y: (y2 != null ? y2 : y1) + anno.label.offsetY - 3,
        text,
        textAnchor: anno.label.textAnchor,
        fontSize: anno.label.style.fontSize,
        fontFamily: anno.label.style.fontFamily,
        fontWeight: anno.label.style.fontWeight,
        foreColor: anno.label.style.color,
        cssClass: `apexcharts-yaxis-annotation-label ${anno.label.style.cssClass} ${anno.id ? anno.id : ""}`
      });
      elText.attr({
        rel: index
      });
      parent.appendChild(elText.node);
    }
  }
  /**
   * @param {YAxisAnnotations} anno
   */
  _getYAxisAnnotationWidth(anno) {
    const w = this.w;
    let width = w.layout.gridWidth;
    if (anno.width.indexOf("%") > -1) {
      width = w.layout.gridWidth * parseInt(anno.width, 10) / 100;
    } else {
      width = parseInt(anno.width, 10);
    }
    return width + anno.offsetX;
  }
  drawYAxisAnnotations() {
    const w = this.w;
    const elg = this.annoCtx.graphics.group({
      class: "apexcharts-yaxis-annotations"
    });
    w.config.annotations.yaxis.forEach(
      (anno, index) => {
        anno.yAxisIndex = this.axesUtils.translateYAxisIndex(anno.yAxisIndex);
        if (!(this.axesUtils.isYAxisHidden(anno.yAxisIndex) && this.axesUtils.yAxisAllSeriesCollapsed(anno.yAxisIndex))) {
          this.addYaxisAnnotation(anno, elg.node, index);
        }
      }
    );
    return elg;
  }
}
class PointAnnotations {
  /**
   * @param {import('./Annotations').default} annoCtx
   */
  constructor(annoCtx) {
    this.w = annoCtx.w;
    this.annoCtx = annoCtx;
    this.helpers = new Helpers2(this.annoCtx);
  }
  /**
   * @param {Record<string, any>} anno
   * @param {Element} parent
   * @param {number} index
   */
  addPointAnnotation(anno, parent, index) {
    const w = this.w;
    if (w.globals.collapsedSeriesIndices.indexOf(anno.seriesIndex) > -1) {
      return;
    }
    const resultX = this.helpers.getX1X2("x1", anno);
    const x2 = resultX.x;
    const clipX = resultX.clipped;
    const resultY = this.helpers.getY1Y2("y1", anno);
    const y = resultY.yP;
    const clipY = resultY.clipped;
    if (!Utils.isNumber(x2)) return;
    if (!(clipY || clipX)) {
      const optsPoints = {
        pSize: anno.marker.size,
        pointStrokeWidth: anno.marker.strokeWidth,
        pointFillColor: anno.marker.fillColor,
        pointStrokeColor: anno.marker.strokeColor,
        shape: anno.marker.shape,
        pRadius: anno.marker.radius,
        class: `apexcharts-point-annotation-marker ${anno.marker.cssClass} ${anno.id ? anno.id : ""}`
      };
      let point = this.annoCtx.graphics.drawMarker(
        x2 + anno.marker.offsetX,
        y + anno.marker.offsetY,
        optsPoints
      );
      parent.appendChild(point.node);
      const tooltipTargets = [point.node];
      applyProgressiveReveal(point, x2, w);
      const text = anno.label.text ? anno.label.text : "";
      const labelX = this.getConstrainedLabelX(
        text,
        x2 + anno.label.offsetX,
        anno.label
      );
      const elText = this.annoCtx.graphics.drawText({
        x: labelX,
        y: y + anno.label.offsetY - anno.marker.size - parseFloat(anno.label.style.fontSize) / 1.6,
        text,
        textAnchor: anno.label.textAnchor,
        fontSize: anno.label.style.fontSize,
        fontFamily: anno.label.style.fontFamily,
        fontWeight: anno.label.style.fontWeight,
        foreColor: anno.label.style.color,
        cssClass: `apexcharts-point-annotation-label ${anno.label.style.cssClass} ${anno.id ? anno.id : ""}`
      });
      elText.attr({
        rel: index
      });
      parent.appendChild(elText.node);
      applyProgressiveReveal(elText, x2, w);
      if (anno.customSVG.SVG) {
        const g = this.annoCtx.graphics.group({
          class: "apexcharts-point-annotations-custom-svg " + anno.customSVG.cssClass
        });
        g.attr({
          transform: `translate(${x2 + anno.customSVG.offsetX}, ${y + anno.customSVG.offsetY})`
        });
        g.node.innerHTML = anno.customSVG.SVG;
        parent.appendChild(g.node);
        tooltipTargets.push(g.node);
      }
      if (anno.image.path) {
        const imgWidth = anno.image.width ? anno.image.width : 20;
        const imgHeight = anno.image.height ? anno.image.height : 20;
        point = this.annoCtx.addImage({
          x: x2 + anno.image.offsetX - imgWidth / 2,
          y: y + anno.image.offsetY - imgHeight / 2,
          width: imgWidth,
          height: imgHeight,
          path: anno.image.path,
          appendTo: ".apexcharts-point-annotations"
        });
        tooltipTargets.push(point.node);
      }
      if (anno.tooltip && anno.tooltip.enabled) {
        tooltipTargets.forEach((node) => {
          node.addEventListener("mouseenter", () => {
            this.showPointTooltip(anno, node);
          });
          node.addEventListener("mouseleave", () => {
            this.hidePointTooltip();
          });
        });
      }
      if (anno.mouseEnter) {
        point.node.addEventListener(
          "mouseenter",
          anno.mouseEnter.bind(this, anno)
        );
      }
      if (anno.mouseLeave) {
        point.node.addEventListener(
          "mouseleave",
          anno.mouseLeave.bind(this, anno)
        );
      }
      if (anno.click) {
        point.node.addEventListener("click", anno.click.bind(this, anno));
      }
    }
  }
  /**
   * A point annotation's label is centered (or start/end anchored) on the
   * point's x position, with no width limit. Near the left or right edge of
   * the plot a long label then renders partly outside the chart's SVG
   * viewport, which clips it (apexcharts/apexcharts.js#5106) instead of the
   * "moved into the chart" behaviour users expect. Nudge the label's x
   * inward just enough to keep its full rendered width inside the grid.
   *
   * What has to fit is the label's BOX, not its text node: `label.style.background`
   * is set by default, and `Helpers.annotationsBackground` draws that background
   * from the rendered text's bounds plus `label.style.padding`. Clamping the text
   * alone leaves the drawn box overhanging by the padding, which still clips on a
   * chart whose grid meets the SVG edge (a sparkline, or zero chart padding).
   *
   * @param {string} text
   * @param {number} x anchor x, already including `label.offsetX`
   * @param {Record<string, any>} label `anno.label`
   * @returns {number}
   */
  getConstrainedLabelX(text, x2, label) {
    const w = this.w;
    if (!text) return x2;
    const { width: labelWidth } = this.annoCtx.graphics.getTextRects(
      text,
      label.style.fontSize,
      label.style.fontFamily,
      void 0,
      true,
      label.style.fontWeight
    );
    let leftEdge;
    let rightEdge;
    switch (label.textAnchor) {
      case "start":
        leftEdge = x2;
        rightEdge = x2 + labelWidth;
        break;
      case "end":
        leftEdge = x2 - labelWidth;
        rightEdge = x2;
        break;
      default:
        leftEdge = x2 - labelWidth / 2;
        rightEdge = x2 + labelWidth / 2;
    }
    const padding = label.style.padding || {};
    leftEdge -= padding.left || 0;
    rightEdge += padding.right || 0;
    if (leftEdge < 0) {
      return x2 - leftEdge;
    }
    if (rightEdge > w.layout.gridWidth) {
      return x2 - (rightEdge - w.layout.gridWidth);
    }
    return x2;
  }
  /**
   * Lazily create (once per chart) and return the shared HTML element used to
   * render point-annotation tooltips. Reuses the `.apexcharts-tooltip` glass
   * styling; the `.apexcharts-annotation-tooltip` modifier adds padding and
   * text wrapping for free-form content.
   * @returns {HTMLElement}
   */
  getPointTooltipEl() {
    const w = this.w;
    let el = (
      /** @type {HTMLElement | null} */
      w.dom.elWrap.querySelector(".apexcharts-annotation-tooltip")
    );
    if (!el) {
      el = /** @type {HTMLElement} */
      BrowserAPIs.createElementNS("http://www.w3.org/1999/xhtml", "div");
      el.classList.add("apexcharts-tooltip", "apexcharts-annotation-tooltip");
      w.dom.elWrap.appendChild(el);
    }
    return el;
  }
  /**
   * Resolve the tooltip markup for a point annotation. Precedence:
   * `tooltip.formatter` (fn) -> `tooltip.text` -> `label.text`. Arrays are
   * joined with line breaks.
   * @param {Record<string, any>} anno
   * @returns {string}
   */
  getPointTooltipContent(anno) {
    const w = this.w;
    const tt = anno.tooltip || {};
    if (typeof tt.formatter === "function") {
      return tt.formatter({
        annotation: anno,
        seriesIndex: anno.seriesIndex,
        id: anno.id,
        w
      });
    }
    let content = tt.text != null ? tt.text : anno.label && anno.label.text;
    if (Array.isArray(content)) {
      content = content.join("<br/>");
    }
    return content == null ? "" : String(content);
  }
  /**
   * @param {Record<string, any>} anno
   * @param {Element} targetNode the hovered marker / image / custom-SVG node
   */
  showPointTooltip(anno, targetNode) {
    const w = this.w;
    const content = this.getPointTooltipContent(anno);
    if (!content) return;
    const el = this.getPointTooltipEl();
    el.innerHTML = content;
    const theme = anno.tooltip.theme || w.config.tooltip.theme || "light";
    el.classList.remove("apexcharts-theme-light", "apexcharts-theme-dark");
    el.classList.add(`apexcharts-theme-${theme}`);
    el.classList.add("apexcharts-active");
    const wrapRect = w.dom.elWrap.getBoundingClientRect();
    const markRect = targetNode.getBoundingClientRect();
    const ttRect = el.getBoundingClientRect();
    const offsetX = anno.tooltip.offsetX || 0;
    const offsetY = anno.tooltip.offsetY || 0;
    let left = markRect.left - wrapRect.left + markRect.width / 2 - ttRect.width / 2;
    let top = markRect.top - wrapRect.top - ttRect.height - 10;
    left = Math.max(0, Math.min(left, wrapRect.width - ttRect.width));
    if (top < 0) {
      top = markRect.top - wrapRect.top + markRect.height + 10;
    }
    el.style.left = left + offsetX + "px";
    el.style.top = top + offsetY + "px";
  }
  hidePointTooltip() {
    const el = (
      /** @type {HTMLElement | null} */
      this.w.dom.elWrap.querySelector(".apexcharts-annotation-tooltip")
    );
    if (el) {
      el.classList.remove("apexcharts-active");
    }
  }
  drawPointAnnotations() {
    const w = this.w;
    const elg = this.annoCtx.graphics.group({
      class: "apexcharts-point-annotations"
    });
    w.config.annotations.points.map(
      (anno, index) => {
        this.addPointAnnotation(anno, elg.node, index);
      }
    );
    return elg;
  }
}
const Options = _core.__apex_Options;
class Annotations {
  /**
   * @param {import('../../types/internal').ChartStateW} w
   */
  constructor(w, { theme = null, timeScale = null } = {}) {
    this.w = w;
    this.theme = theme;
    this.timeScale = timeScale;
    this.invertAxis = void 0;
    this.inversedReversedAxis = void 0;
    this.graphics = new Graphics(this.w);
    if (this.w.globals.isBarHorizontal) {
      this.invertAxis = true;
    }
    this.helpers = new Helpers2(this);
    this.xAxisAnnotations = new XAnnotations(this);
    this.yAxisAnnotations = new YAnnotations(this);
    this.pointsAnnotations = new PointAnnotations(this);
    if (this.w.globals.isBarHorizontal && this.w.config.yaxis[0].reversed) {
      this.inversedReversedAxis = true;
    }
  }
  drawAxesAnnotations() {
    const w = this.w;
    if (w.globals.axisCharts) {
      const yAnnotations = this.yAxisAnnotations.drawYAxisAnnotations();
      const xAnnotations = this.xAxisAnnotations.drawXAxisAnnotations();
      const pointAnnotations = this.pointsAnnotations.drawPointAnnotations();
      const initialAnim = w.config.chart.animations.enabled;
      const annoArray = [yAnnotations, xAnnotations, pointAnnotations];
      const annoElArray = [
        xAnnotations.node,
        yAnnotations.node,
        pointAnnotations.node
      ];
      const progressiveAnnos = w.config.chart.type === "line" || w.config.chart.type === "area" || w.config.chart.type === "rangeArea";
      const skipGroupHide = [progressiveAnnos, false, progressiveAnnos];
      for (let i = 0; i < 3; i++) {
        w.dom.elGraphical.add(annoArray[i]);
        if (initialAnim && !w.globals.resized && !w.globals.dataChanged && !w.globals.animationEnded) {
          if (w.config.chart.type !== "scatter" && w.config.chart.type !== "bubble" && w.globals.dataPoints > 1 && !skipGroupHide[i]) {
            annoElArray[i].classList.add("apexcharts-element-hidden");
          }
        }
        w.globals.delayedElements.push({ el: annoElArray[i], index: 0 });
      }
      this.helpers.annotationsBackground();
    }
  }
  drawImageAnnos() {
    const w = this.w;
    w.config.annotations.images.map((s) => {
      this.addImage(s);
    });
  }
  drawTextAnnos() {
    const w = this.w;
    w.config.annotations.texts.map((t) => {
      this.addText(t);
    });
  }
  /**
   * @param {Record<string, any>} anno
   * @param {Element} parent
   * @param {number} index
   */
  addXaxisAnnotation(anno, parent, index) {
    this.xAxisAnnotations.addXaxisAnnotation(anno, parent, index);
  }
  /**
   * @param {Record<string, any>} anno
   * @param {Element} parent
   * @param {number} index
   */
  addYaxisAnnotation(anno, parent, index) {
    this.yAxisAnnotations.addYaxisAnnotation(anno, parent, index);
  }
  /**
   * @param {Record<string, any>} anno
   * @param {Element} parent
   * @param {number} index
   */
  addPointAnnotation(anno, parent, index) {
    this.pointsAnnotations.addPointAnnotation(anno, parent, index);
  }
  /**
   * @param {Record<string, any>} params
   */
  addText(params) {
    const {
      x: x2,
      y,
      text,
      textAnchor,
      foreColor,
      fontSize,
      fontFamily,
      fontWeight,
      cssClass,
      backgroundColor,
      borderWidth,
      strokeDashArray,
      borderRadius,
      borderColor,
      appendTo = ".apexcharts-svg",
      paddingLeft = 4,
      paddingRight = 4,
      paddingBottom = 2,
      paddingTop = 2
    } = params;
    const w = this.w;
    const parent = w.dom.baseEl.querySelector(appendTo);
    if (!parent) return;
    const elText = this.graphics.drawText({
      x: x2,
      y,
      text,
      textAnchor: textAnchor || "start",
      fontSize: fontSize || "12px",
      fontWeight: fontWeight || "regular",
      fontFamily: fontFamily || w.config.chart.fontFamily,
      foreColor: foreColor || w.config.chart.foreColor,
      cssClass: cssClass || ""
    });
    parent.appendChild(elText.node);
    const textRect = elText.bbox();
    if (text) {
      const elRect = this.graphics.drawRect(
        textRect.x - paddingLeft,
        textRect.y - paddingTop,
        textRect.width + paddingLeft + paddingRight,
        textRect.height + paddingBottom + paddingTop,
        borderRadius,
        backgroundColor ? backgroundColor : "transparent",
        1,
        borderWidth,
        borderColor,
        strokeDashArray
      );
      parent.insertBefore(elRect.node, elText.node);
    }
  }
  /**
   * @param {Record<string, any>} params
   */
  addImage(params) {
    const w = this.w;
    const {
      path,
      x: x2 = 0,
      y = 0,
      width = 20,
      height = 20,
      appendTo = ".apexcharts-svg"
    } = params;
    const img = w.dom.Paper.image(path);
    img.size(width, height).move(x2, y);
    const parent = w.dom.baseEl.querySelector(appendTo);
    if (parent) {
      parent.appendChild(img.node);
    }
    return img;
  }
  // The addXaxisAnnotation method requires a parent class, and user calling this method externally on the chart instance may not specify parent, hence a different method
  /**
   * @param {Record<string, any>} params
   * @param {boolean} pushToMemory
   * @param {any} context
   */
  addXaxisAnnotationExternal(params, pushToMemory, context) {
    this.addAnnotationExternal({
      params,
      pushToMemory,
      context,
      type: "xaxis",
      contextMethod: context.addXaxisAnnotation
    });
    return context;
  }
  /**
   * @param {Record<string, any>} params
   * @param {boolean} pushToMemory
   * @param {any} context
   */
  addYaxisAnnotationExternal(params, pushToMemory, context) {
    this.addAnnotationExternal({
      params,
      pushToMemory,
      context,
      type: "yaxis",
      contextMethod: context.addYaxisAnnotation
    });
    return context;
  }
  /**
   * @param {Record<string, any>} params
   * @param {boolean} pushToMemory
   * @param {any} context
   */
  addPointAnnotationExternal(params, pushToMemory, context) {
    if (typeof this.invertAxis === "undefined") {
      this.invertAxis = context.w.globals.isBarHorizontal;
    }
    this.addAnnotationExternal({
      params,
      pushToMemory,
      context,
      type: "point",
      contextMethod: context.addPointAnnotation
    });
    return context;
  }
  /** @param {{params: any, pushToMemory: any, context: any, type: any, contextMethod: any}} opts */
  addAnnotationExternal({
    params,
    pushToMemory,
    context,
    type,
    contextMethod
  }) {
    var _a;
    const me = context;
    const w = me.w;
    const parent = w.dom.baseEl.querySelector(`.apexcharts-${type}-annotations`);
    const remember = (id) => {
      if (pushToMemory) {
        w.globals.memory.methodsToExec.push({
          context: me,
          id: id ? id : Utils.randomId(),
          method: contextMethod,
          label: "addAnnotation",
          params
        });
      }
    };
    if (!parent) {
      if (pushToMemory) {
        console.warn(
          `ApexCharts: add${type[0].toUpperCase() + type.slice(1)}Annotation() not drawn: ${w.config.chart.type} charts do not draw ${type} annotations. It is kept and drawn if the chart becomes an axis chart.`
        );
      }
      remember(params == null ? void 0 : params.id);
      return context;
    }
    const index = (((_a = w.config.annotations[type === "point" ? "points" : type]) == null ? void 0 : _a.length) || 0) + parent.childNodes.length;
    const options = new Options();
    const axesAnno = Object.assign(
      {},
      type === "xaxis" ? options.xAxisAnnotation : type === "yaxis" ? options.yAxisAnnotation : options.pointAnnotation
    );
    const anno = Utils.extend(axesAnno, params);
    switch (type) {
      case "xaxis":
        this.addXaxisAnnotation(anno, parent, index);
        break;
      case "yaxis":
        this.addYaxisAnnotation(anno, parent, index);
        break;
      case "point":
        this.addPointAnnotation(anno, parent, index);
        break;
    }
    const axesAnnoLabel = w.dom.baseEl.querySelector(
      `.apexcharts-${type}-annotations .apexcharts-${type}-annotation-label[rel='${index}']`
    );
    const elRect = this.helpers.addBackgroundToAnno(axesAnnoLabel, anno);
    if (elRect) {
      parent.insertBefore(elRect.node, axesAnnoLabel);
    }
    remember(anno.id);
    return context;
  }
  /**
   * Remove the shared point-annotation hover tooltip node.
   *
   * `hidePointTooltip` is wired only to the marker's `mouseleave`; if the marker
   * is torn down while hovered (clearAnnotations / removeAnnotation / a redraw),
   * that never fires and the tooltip is left `.apexcharts-active`. A stale active
   * annotation tooltip then permanently suppresses the series tooltip (see the
   * guard in Tooltip.drawTooltip added by b1369f5ab). Removing the node clears
   * both the ghost box and the stale state; it is recreated on the next hover.
   * @param {any} w
   */
  _removeAnnotationTooltip(w) {
    const el = w.dom.elWrap && w.dom.elWrap.querySelector(".apexcharts-annotation-tooltip");
    if (el && el.parentNode) {
      el.parentNode.removeChild(el);
    }
  }
  /**
   * @param {import('../../types/internal').ChartContext} ctx
   */
  clearAnnotations(ctx) {
    const w = ctx.w;
    this._removeAnnotationTooltip(w);
    const annos = w.dom.baseEl.querySelectorAll(
      ".apexcharts-yaxis-annotations, .apexcharts-xaxis-annotations, .apexcharts-point-annotations"
    );
    for (let i = w.globals.memory.methodsToExec.length - 1; i >= 0; i--) {
      if (w.globals.memory.methodsToExec[i].label === "addText" || w.globals.memory.methodsToExec[i].label === "addAnnotation") {
        w.globals.memory.methodsToExec.splice(i, 1);
      }
    }
    Array.prototype.forEach.call(annos, (a) => {
      while (a.firstChild) {
        a.removeChild(a.firstChild);
      }
    });
  }
  /**
   * @param {import('../../types/internal').ChartContext} ctx
   * @param {string} id
   */
  removeAnnotation(ctx, id) {
    const w = ctx.w;
    this._removeAnnotationTooltip(w);
    const annos = w.dom.baseEl.querySelectorAll(`.${id}`);
    if (annos) {
      w.globals.memory.methodsToExec = w.globals.memory.methodsToExec.filter(
        (m) => m.id !== id
      );
      Object.keys(w.config.annotations).forEach((key) => {
        const annotationArray = w.config.annotations[key];
        if (Array.isArray(annotationArray)) {
          w.config.annotations[key] = annotationArray.filter((m) => m.id !== id);
        }
      });
      Array.prototype.forEach.call(annos, (a) => {
        a.parentElement.removeChild(a);
      });
    }
  }
}
_core__default.registerFeatures({ annotations: Annotations });
class KeyboardNavigation {
  /**
   * @param {import('../../types/internal').ChartStateW} w
   * @param {import('../../types/internal').ChartContext} ctx
   */
  constructor(w, ctx) {
    this.w = w;
    this.ctx = ctx;
    this.seriesIndex = 0;
    this.dataPointIndex = 0;
    this.active = false;
    this._tooltipDismissed = false;
    this._announceTimer = void 0;
    this._focusedEl = null;
    this._hoveredBarEl = null;
    this._enlargedScatterMarker = null;
    this._onKeyDown = this._onKeyDown.bind(this);
    this._onFocus = this._onFocus.bind(this);
    this._onBlur = this._onBlur.bind(this);
    this._onLegendClick = this._onLegendClick.bind(this);
    this._onPointerDown = this._onPointerDown.bind(this);
    this._lastPointerDownAt = 0;
  }
  // ─── Public API ───────────────────────────────────────────────────────────
  /**
   * Called after the chart and tooltip have been fully rendered.
   * Attaches event listeners and makes the SVG keyboard-focusable.
   */
  init() {
    const w = this.w;
    const svgEl = w.dom.Paper.node;
    if (!svgEl) return;
    svgEl.setAttribute("tabindex", "0");
    svgEl.addEventListener("focus", this._onFocus);
    svgEl.addEventListener("blur", this._onBlur);
    svgEl.addEventListener("mousedown", this._onPointerDown, { capture: true });
    svgEl.addEventListener("pointerdown", this._onPointerDown, {
      capture: true
    });
    svgEl.addEventListener("touchstart", this._onPointerDown, {
      capture: true,
      passive: true
    });
    svgEl.addEventListener("keydown", this._onKeyDown, { passive: false });
    this.ctx.events.addEventListener("legendClick", this._onLegendClick);
    const kept = w.interact.keyNav;
    const doc = svgEl.ownerDocument;
    w.interact.keyNav = null;
    if (kept && (!doc.activeElement || doc.activeElement === doc.body)) {
      [this.seriesIndex, this.dataPointIndex, , this._tooltipDismissed] = kept;
      if (!kept[2]) this.notePointerFocus();
      svgEl.focus({ preventScroll: true });
    }
  }
  /**
   * Removes all event listeners. Called from chart.destroy(), and with
   * `updating` when an update is about to replace the SVG.
   * @param {boolean} [updating]
   */
  destroy(updating) {
    var _a;
    const w = this.w;
    const svgEl = w.dom.Paper && w.dom.Paper.node;
    this.ctx.events.removeEventListener("legendClick", this._onLegendClick);
    clearTimeout(this._announceTimer);
    if (!svgEl) return;
    if (updating && ((_a = svgEl.getRootNode) == null ? void 0 : _a.call(svgEl).activeElement) === svgEl) {
      w.interact.keyNav = [
        this.seriesIndex,
        this.dataPointIndex,
        this.active,
        this._tooltipDismissed
      ];
    }
    svgEl.removeEventListener("focus", this._onFocus);
    svgEl.removeEventListener("blur", this._onBlur);
    svgEl.removeEventListener("keydown", this._onKeyDown);
    svgEl.removeEventListener(
      "mousedown",
      this._onPointerDown,
      /** @type {any} */
      { capture: true }
    );
    svgEl.removeEventListener(
      "pointerdown",
      this._onPointerDown,
      /** @type {any} */
      { capture: true }
    );
    svgEl.removeEventListener(
      "touchstart",
      this._onPointerDown,
      /** @type {any} */
      { capture: true }
    );
  }
  // Records the timestamp of the most recent pointer-down inside the SVG.
  // `_onFocus` reads this to distinguish keyboard-driven focus (no recent
  // pointer activity) from mouse-driven focus (pointer event within the
  // last 100 ms). Stays a no-op for keyboard users.
  _onPointerDown() {
    this._lastPointerDownAt = Date.now();
  }
  /**
   * Note that a pointer gesture is about to move focus into the chart.
   *
   * The 100 ms window above catches the browser's own click-to-focus, which
   * lands immediately. A drag-zoom moves focus deliberately, and only once its
   * re-render is done (ZoomPanSelection#_focusForKeyboard), which is far
   * outside that window. Without this it reads as a viewer asking to navigate
   * by keyboard, which activates nav and flashes a tooltip at the first visible
   * point after every zoom.
   */
  notePointerFocus() {
    this._lastPointerDownAt = Date.now();
  }
  // ─── Focus / blur ─────────────────────────────────────────────────────────
  _onFocus() {
    if (!this._isNavEnabled()) return;
    if (Date.now() - this._lastPointerDownAt < 100) {
      return;
    }
    this.active = true;
    this._clampCursor();
    this._snapToVisibleRange();
    if (!this._tooltipDismissed) this._showCurrentPoint();
  }
  _onBlur() {
    this.active = false;
    this._tooltipDismissed = false;
    this._hideFocus();
  }
  // Called when the user clicks a legend item (collapse/expand a series).
  // Hide the keyboard-nav tooltip — the chart is about to re-render and the
  // current position may no longer be valid.
  _onLegendClick() {
    if (!this.active) return;
    this.active = false;
    this._hideFocus();
  }
  // ─── Key handler ──────────────────────────────────────────────────────────
  /**
   * @param {KeyboardEvent} e
   */
  _onKeyDown(e) {
    var _a, _b, _c;
    if (!this._isNavEnabled() || !this.active) return;
    if (e.shiftKey && (e.key === "ArrowRight" || e.key === "ArrowLeft") && this._canPan()) {
      e.preventDefault();
      this._panBy(e.key === "ArrowRight" ? 1 : -1);
      return;
    }
    switch (e.key) {
      case "ArrowRight":
        e.preventDefault();
        this._move(0, 1);
        break;
      case "ArrowLeft":
        e.preventDefault();
        this._move(0, -1);
        break;
      case "ArrowUp":
        e.preventDefault();
        this._move(-1, 0);
        break;
      case "ArrowDown":
        e.preventDefault();
        this._move(1, 0);
        break;
      case "Home":
        e.preventDefault();
        this._seek(0, 1);
        this._showCurrentPoint();
        break;
      case "End":
        e.preventDefault();
        this._seek(this._getDataPointCount(this.seriesIndex) - 1, -1);
        this._showCurrentPoint();
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        this._fireClick(e);
        break;
      case "+":
      case "=":
        if (this._canZoom()) {
          e.preventDefault();
          (_a = this.ctx.toolbar) == null ? void 0 : _a.handleZoomIn();
          this._announce(this._a11yText("zoomedIn", "Zoomed in"));
        }
        break;
      case "-":
      case "_":
        if (this._canZoom()) {
          e.preventDefault();
          (_b = this.ctx.toolbar) == null ? void 0 : _b.handleZoomOut();
          this._announce(this._a11yText("zoomedOut", "Zoomed out"));
        }
        break;
      case "0":
        if (this._canZoom() && this.w.interact.zoomed) {
          e.preventDefault();
          (_c = this.ctx.toolbar) == null ? void 0 : _c.handleZoomReset();
          this._announce(this._a11yText("zoomReset", "Zoom reset"));
        }
        break;
      case "Escape":
        e.preventDefault();
        if (!this._tooltipDismissed) {
          this._tooltipDismissed = true;
          this._hideFocus();
        } else {
          this.active = false;
          this._tooltipDismissed = false;
          this._hideFocus();
        }
        break;
    }
  }
  // ─── Zoom / pan (keyboard alternatives for drag gestures) ─────────────────
  _canZoom() {
    var _a, _b;
    const w = this.w;
    const r = (_a = this.ctx.toolbar) == null ? void 0 : _a._currentXRange();
    return Boolean(
      w.globals.axisCharts && ((_b = w.config.chart.zoom) == null ? void 0 : _b.enabled) && (w.axisFlags.isXNumeric || w.config.xaxis.convertedCatToNumeric || w.axisFlags.isRangeBar) && (r == null ? void 0 : r.minX) < (r == null ? void 0 : r.maxX)
    );
  }
  _canPan() {
    return this._canZoom() && this.w.interact.zoomed;
  }
  /**
   * Shift the visible x-range by ~10% in the given direction, as a drag pan.
   * @param {number} direction +1 = right, -1 = left
   */
  _panBy(direction) {
    var _a;
    (_a = this.ctx.zoomPanSelection) == null ? void 0 : _a.panBy(direction / 10);
    this._announce(
      direction > 0 ? this._a11yText("pannedRight", "Panned right") : this._a11yText("pannedLeft", "Panned left")
    );
  }
  // ─── Navigation ───────────────────────────────────────────────────────────
  /**
   * @param {number} dSeries
   * @param {number} dPoint
   */
  _move(dSeries, dPoint) {
    var _a;
    const w = this.w;
    const wrapAround = w.config.chart.accessibility.keyboard.navigation.wrapAround;
    if (dSeries !== 0) {
      const ttCtx = this.w.globals.tooltip;
      const type = w.config.chart.type;
      const perCell = type === "heatmap" || type === "treemap" || type === "radialBar";
      if (!perCell && (ttCtx == null ? void 0 : ttCtx.ttItems) && ttCtx.tConfig.shared) {
        const j = this.dataPointIndex;
        const isActuallyShared = ttCtx.tooltipUtil && ttCtx.tooltipUtil.isXoverlap(j) && ttCtx.tooltipUtil.isInitialSeriesSameLen();
        if (isActuallyShared) return;
      }
      if (type === "heatmap" && !((_a = w.config.yaxis[0]) == null ? void 0 : _a.reversed)) {
        dSeries = -dSeries;
      }
      const total = this._getSeriesCount();
      let si = this.seriesIndex;
      for (let k2 = 1; k2 < total; k2++) {
        let c = si + dSeries * k2;
        if (wrapAround) c = (c + total) % total;
        else if (c < 0 || c >= total) break;
        if (!w.globals.collapsedSeriesIndices.includes(c)) {
          si = c;
          break;
        }
      }
      this.seriesIndex = si;
      const dpCount = this._getDataPointCount(si);
      if (this.dataPointIndex >= dpCount) {
        this.dataPointIndex = dpCount - 1;
      }
    }
    if (dPoint !== 0) {
      this._seek(this.dataPointIndex + dPoint, dPoint);
      if (!this._isDataPointVisible(this.seriesIndex, this.dataPointIndex)) {
        this._snapToVisibleRangeInDirection(dPoint);
      }
    }
    this._showCurrentPoint();
  }
  /**
   * Land on the first non-null point from `di` going `dir`. Past an edge it
   * wraps only with wrapAround; when no point lies ahead the cursor stays.
   * @param {number} di
   * @param {number} dir
   */
  _seek(di, dir) {
    const w = this.w;
    const row = w.seriesData.series[this.seriesIndex];
    const n = this._getDataPointCount(this.seriesIndex);
    for (let k2 = 0; k2 < n; k2++, di += dir) {
      if (w.config.chart.accessibility.keyboard.navigation.wrapAround) {
        di = (di + n) % n;
      } else if (di < 0 || di >= n) return;
      if (!Array.isArray(row) || row[di] !== null) {
        this.dataPointIndex = di;
        return;
      }
    }
  }
  // ─── Display ──────────────────────────────────────────────────────────────
  _showCurrentPoint() {
    const { seriesIndex: i, dataPointIndex: j } = this;
    const w = this.w;
    const ttCtx = w.globals.tooltip;
    this._tooltipDismissed = false;
    w.interact.capturedSeriesIndex = i;
    w.interact.capturedDataPointIndex = j;
    this._applyFocusClass(i, j);
    if (!(ttCtx == null ? void 0 : ttCtx.ttItems)) return this._announce(this._buildPointLabel(i, j));
    this._showTooltip(
      i,
      j,
      /** @type {any} */
      ttCtx
    );
    if (w.config.tooltip.visible === false) {
      this._announce(this._buildPointLabel(i, j));
    }
  }
  _hideFocus() {
    var _a;
    const w = this.w;
    const ttCtx = (
      /** @type {any} */
      w.globals.tooltip
    );
    this._removeFocusClass();
    this._leaveHoveredBar();
    if (!ttCtx) return;
    (_a = ttCtx.tooltipPosition) == null ? void 0 : _a.resetPlacementCache();
    if (ttCtx.marker) {
      ttCtx.marker.resetPointsSize();
    }
    this._enlargedScatterMarker = null;
    const tooltipEl = ttCtx.getElTooltip();
    if (tooltipEl) {
      tooltipEl.classList.remove("apexcharts-active");
      if (w.config.chart.accessibility.enabled && w.config.chart.accessibility.announcements.enabled) {
        tooltipEl.setAttribute("aria-hidden", "true");
      }
    }
    w.dom.baseEl.classList.remove("apexcharts-tooltip-active");
    const xcrosshairs = ttCtx.getElXCrosshairs();
    if (xcrosshairs) xcrosshairs.classList.remove("apexcharts-active");
  }
  // ─── Tooltip display per chart type ───────────────────────────────────────
  /**
   * @param {number} i
   * @param {number} j
   * @param {import('../tooltip/Tooltip').default} ttCtx
   */
  _showTooltip(i, j, ttCtx) {
    const w = this.w;
    const type = w.config.chart.type;
    const tooltipEl = ttCtx.getElTooltip();
    if (!tooltipEl) return;
    const cachedDims = ttCtx.getCachedDimensions();
    ttCtx.tooltipRect = {
      x: 0,
      y: 0,
      ttWidth: cachedDims.ttWidth || 0,
      ttHeight: cachedDims.ttHeight || 0
    };
    this._setSyntheticEvent(i, j, ttCtx);
    w.dom.baseEl.classList.add("apexcharts-tooltip-active");
    tooltipEl.classList.add("apexcharts-active");
    if (w.config.chart.accessibility.enabled && w.config.chart.accessibility.announcements.enabled) {
      tooltipEl.removeAttribute("aria-hidden");
    }
    if (this._isSliceChart() || type === "radialBar") {
      this._showTooltipNonAxis(i, j, ttCtx, tooltipEl);
    } else if (type === "heatmap" || type === "treemap") {
      this._showTooltipHeatTree(i, j, ttCtx, tooltipEl, type);
    } else if (this._isBarLikeSeries(i)) {
      this._showTooltipBar(i, j, ttCtx);
    } else {
      this._showTooltipAxisLine(i, j, ttCtx);
    }
    if (ttCtx.fixedTooltip) ttCtx.drawFixedTooltipRect();
  }
  /**
   * Is series `i` drawn as a bar-like mark? Its own type decides in a combo,
   * as it decides what the pointer hovers there: the columns beside a line,
   * or the candles of a 'line' chart, are hovered as bars
   * (Intersect.handleBarTooltip), not as points on a line.
   * @param {number} i
   * @returns {boolean}
   */
  _isBarLikeSeries(i) {
    var _a;
    const w = this.w;
    const series = (
      /** @type {any} */
      w.config.series[i]
    );
    const type = w.globals.comboCharts ? (_a = series == null ? void 0 : series.type) != null ? _a : w.config.chart.type : w.config.chart.type;
    return TooltipUtils.isBarLikeType(type);
  }
  /**
   * Set ttCtx.e to a synthetic mouse-event-like object whose clientX/Y point
   * to the centre of the current data-point element.  This ensures that any
   * positioning helper that reads ttCtx.e (followCursor path in moveTooltip,
   * moveStickyTooltipOverBars, moveDynamicPointsOnHover, etc.) gets valid
   * coordinates rather than crashing on undefined.
   *
   * For chart types that don't have a concrete SVG element per data point
   * (pie, radialBar) we fall back to the SVG centre.
   * @param {number} i
   * @param {number} j
   * @param {import('../tooltip/Tooltip').default} ttCtx
   */
  _setSyntheticEvent(i, j, ttCtx) {
    const w = this.w;
    const type = w.config.chart.type;
    let clientX = 0;
    let clientY = 0;
    const el = this._getFocusableElement(i, j);
    const painted = el ? null : this._canvasCell(i, j) || this._canvasMark(i, j);
    if (el) {
      const rect = el.getBoundingClientRect();
      clientX = rect.left + rect.width / 2;
      clientY = rect.top + rect.height / 2;
    } else if (painted) {
      const plot = TooltipUtils.plotRect(w);
      clientX = plot.left + (painted.x + painted.width / 2) * plot.zoom;
      clientY = plot.top + (painted.y + painted.height / 2) * plot.zoom;
    } else if (w.globals.pointsArray && w.globals.pointsArray[i] && w.globals.pointsArray[i][j]) {
      const pt2 = w.globals.pointsArray[i][j];
      const elGrid = ttCtx.getElGrid && ttCtx.getElGrid();
      if (elGrid) {
        const plot = TooltipUtils.plotRect(w);
        clientX = plot.left + (pt2[0] || 0) * plot.zoom;
        clientY = plot.top + (pt2[1] || 0) * plot.zoom;
      }
    } else {
      const svgEl = w.dom.Paper && w.dom.Paper.node;
      if (svgEl) {
        const svgRect = svgEl.getBoundingClientRect();
        clientX = svgRect.left + svgRect.width / 2;
        clientY = svgRect.top + svgRect.height / 2;
      }
    }
    if (!this._isBarLikeSeries(i) && (type === "line" || type === "area" || type === "rangeArea" || type === "scatter" || type === "bubble" || type === "radar")) {
      if (w.globals.pointsArray && w.globals.pointsArray[i] && w.globals.pointsArray[i][j]) {
        const pt2 = w.globals.pointsArray[i][j];
        const elGrid = ttCtx.getElGrid && ttCtx.getElGrid();
        if (elGrid) {
          const plot = TooltipUtils.plotRect(w);
          clientX = plot.left + (pt2[0] || 0) * plot.zoom;
          clientY = plot.top + (pt2[1] || 0) * plot.zoom;
        }
      }
    }
    ttCtx.e = { type: "mousemove", clientX, clientY };
    ttCtx.pointerDriven = false;
    ttCtx.pendingReplay = null;
    ttCtx.clientX = clientX;
    ttCtx.clientY = clientY;
  }
  /**
   * bar / column / candlestick / boxPlot / rangeBar
   * @param {number} i
   * @param {number} j
   * @param {import('../tooltip/Tooltip').default} ttCtx
   */
  _showTooltipBar(i, j, ttCtx) {
    var _a, _b, _c, _d;
    const w = this.w;
    if (w.globals.comboCharts) {
      ttCtx.marker.resetPointsSize();
      this._enlargedScatterMarker = null;
    }
    const shared = ttCtx.tConfig.shared && (ttCtx.tooltipUtil.isXoverlap(j) || w.globals.isBarHorizontal) && ttCtx.tooltipUtil.isInitialSeriesSameLen();
    const rangeData = (
      /** @type {any} */
      (_d = (_c = (_b = (_a = w.rangeData.seriesRange) == null ? void 0 : _a[i]) == null ? void 0 : _b[j]) == null ? void 0 : _c.y) == null ? void 0 : _d[0]
    );
    ttCtx.tooltipLabels.drawSeriesTexts(__spreadProps(__spreadValues(__spreadValues({
      ttItems: ttCtx.ttItems,
      i,
      j
    }, (rangeData == null ? void 0 : rangeData.y1) !== void 0 && { y1: rangeData.y1 }), (rangeData == null ? void 0 : rangeData.y2) !== void 0 && { y2: rangeData.y2 }), {
      shared
    }));
    const parent = `.apexcharts-series[data\\:realIndex='${i}']`;
    const elPath = this._canvasMark(i, j) ? null : w.dom.Paper.findOne(
      `${parent} path[j='${j}'], ${parent} circle[j='${j}'], ${parent} rect[j='${j}']`
    );
    if (elPath) {
      this._leaveHoveredBar();
      const graphics = new Graphics(this.w, this.ctx);
      graphics.pathMouseEnter(elPath, null);
      this._hoveredBarEl = elPath;
    }
    if (w.globals.isBarHorizontal) {
      const fixed = ttCtx.fixedTooltip;
      if (!fixed && !ttCtx.showOnIntersect && !TooltipUtils.isFollowCursor(w) && ttCtx.tooltipPosition.placeHorizontalSharedTooltip(j)) {
        return;
      }
      const bar = this._focusedBarInWrap(i, j, elPath, ttCtx);
      const tooltipEl = ttCtx.getElTooltip();
      if (bar && tooltipEl && !fixed) {
        const ttWidth = ttCtx.tooltipRect.ttWidth || 0;
        const ttHeight = ttCtx.tooltipRect.ttHeight || 0;
        const origin = TooltipUtils.plotInWrap(w);
        const plot = {
          top: origin.top,
          bottom: origin.top + w.layout.gridHeight,
          left: origin.left,
          right: origin.left + w.layout.gridWidth
        };
        const stacked = ttCtx.tooltipPosition.placeOnShortPlot(
          (bar.left + bar.right) / 2,
          bar.top,
          bar.bottom
        );
        if (stacked) {
          ttCtx.tooltipPosition.applyTooltipPosition(tooltipEl, stacked);
        } else if (w.config.tooltip.arrow) {
          ttCtx.tooltipPosition.applyTooltipPosition(
            tooltipEl,
            ttCtx.tooltipPosition.placeAroundBar(bar, plot, j, i)
          );
        } else {
          const baseline = ttCtx.xyRatios && ttCtx.xyRatios.baseLineInvertedY != null ? plot.left + ttCtx.xyRatios.baseLineInvertedY : (plot.left + plot.right) / 2;
          let x2 = (bar.left + bar.right) / 2 < baseline ? bar.left - ttWidth : bar.right;
          if (TooltipUtils.isFollowCursor(w)) {
            const px = (bar.left + bar.right) / 2 - plot.left + 15;
            x2 = plot.left + (px + ttWidth > w.layout.gridWidth ? px - ttWidth : px);
          }
          const y = (bar.top + bar.bottom) / 2 - ttHeight / 2;
          tooltipEl.style.left = Math.max(Math.min(x2, plot.right - ttWidth), plot.left) + "px";
          tooltipEl.style.top = Math.max(Math.min(y, plot.bottom - ttHeight), plot.top) + "px";
          delete tooltipEl.dataset.placement;
        }
      }
    } else if (this._pointerHoversOneMark(ttCtx)) {
      this._hoverFocusedMark(i, j, elPath, ttCtx);
    } else {
      ttCtx.tooltipPosition.moveStickyTooltipOverBars(j, i);
    }
  }
  /**
   * Does the pointer caption a vertical bar-like one mark at a time, through
   * Intersect.handleBarTooltip, rather than through the sticky path? As
   * Tooltip.axisChartsTooltips decides: an intersect tooltip, unless the
   * chart is synced to a group, whose members all take the sticky path.
   * @param {import('../tooltip/Tooltip').default} ttCtx
   * @returns {boolean}
   */
  _pointerHoversOneMark(ttCtx) {
    if (!ttCtx.showOnIntersect) return false;
    const w = this.w;
    return !(w.config.chart.group && typeof this.ctx.getSyncedCharts === "function" && this.ctx.getSyncedCharts().length > 1);
  }
  /**
   * Place the box for the focused vertical bar-like the way a pointer on it
   * does, by handing the pointer's own placement (Intersect.handleBarTooltip)
   * the synthetic pointer on the mark (`_setSyntheticEvent`) with the mark
   * named, as a real hover names the node under it (TooltipUtils.hoverTarget)
   * or, painted to canvas, the mark the renderer's hit test found: nothing
   * else under that point (a neighbouring mark, a jitter dot) is taken for
   * it. With nothing of the mark drawn, the sticky box stands in.
   * @param {number} i
   * @param {number} j
   * @param {any} elPath  the SVG.js wrapper `_showTooltipBar` found
   * @param {import('../tooltip/Tooltip').default} ttCtx
   */
  _hoverFocusedMark(i, j, elPath, ttCtx) {
    const w = this.w;
    const painted = this._canvasMark(i, j);
    const node = !painted && (elPath == null ? void 0 : elPath.node) && [
      "apexcharts-bar-area",
      "apexcharts-candlestick-area",
      "apexcharts-boxPlot-area",
      "apexcharts-rangebar-area",
      "apexcharts-violin-area"
    ].some((c) => elPath.node.classList.contains(c)) ? elPath.node : null;
    if (!painted && !node) {
      ttCtx.tooltipPosition.moveStickyTooltipOverBars(j, i);
      return;
    }
    const svg = w.dom.Paper.node;
    ttCtx.intersect.handleBarTooltip({
      e: __spreadProps(__spreadValues({}, ttCtx.e), {
        type: "mousemove",
        target: node || svg,
        apexHoverTarget: node || svg,
        apexPaintedHit: painted
      }),
      opt: {
        paths: node || svg,
        hoverArea: svg,
        elGrid: ttCtx.getElGrid(),
        tooltipEl: ttCtx.getElTooltip(),
        ttItems: ttCtx.ttItems
      }
    });
  }
  /**
   * The focused horizontal bar's box in elWrap px, measured. A violin is read
   * as its whole glyph, as the pointer reads it (Intersect.getViolinMark):
   * body, box lane and jitter or rain, so the box clears a raincloud's lanes
   * as well as its cloud. Painted to canvas, a bar leaves no path, only the
   * box it was painted in. Null when nothing of the bar is drawn.
   * @param {number} i
   * @param {number} j
   * @param {any} elPath  the SVG.js wrapper `_showTooltipBar` found
   * @param {import('../tooltip/Tooltip').default} ttCtx
   * @returns {{ top: number, bottom: number, left: number, right: number } | null}
   */
  _focusedBarInWrap(i, j, elPath, ttCtx) {
    var _a, _b, _c;
    const w = this.w;
    const isViolin = w.config.chart.type === "violin" || /** @type {any} */
    ((_a = w.config.series[i]) == null ? void 0 : _a.type) === "violin";
    const r = isViolin && ((_b = ttCtx.intersect) == null ? void 0 : _b.violinGlyphRect(i, j)) || ((_c = elPath == null ? void 0 : elPath.node) == null ? void 0 : _c.getBoundingClientRect()) || this._canvasMarkRect(i, j);
    if (!r) return null;
    const wrapRect = w.dom.elWrap.getBoundingClientRect();
    return {
      top: r.top - wrapRect.top,
      bottom: r.bottom - wrapRect.top,
      left: r.left - wrapRect.left,
      right: r.right - wrapRect.left
    };
  }
  /**
   * line / area / scatter / bubble / radar / rangeArea
   * @param {number} i
   * @param {number} j
   * @param {import('../tooltip/Tooltip').default} ttCtx
   */
  _showTooltipAxisLine(i, j, ttCtx) {
    var _a;
    const w = this.w;
    const type = w.config.chart.type;
    const sharedConfigured = ttCtx.tConfig.shared;
    const shared = sharedConfigured && ttCtx.tooltipUtil.isXoverlap(j) && ttCtx.tooltipUtil.isInitialSeriesSameLen();
    ttCtx.tooltipLabels.drawSeriesTexts({
      ttItems: ttCtx.ttItems,
      i,
      j,
      shared
    });
    const isScatterLike = type === "scatter" || type === "bubble" || type === "radar";
    const hasVisibleMarkers = w.globals.markers.largestSize > 0 && !w.globals.markers.batched && ((_a = this.ctx.renderer) == null ? void 0 : _a.kind) !== "canvas";
    const painted = this._pointerHoversOneMark(ttCtx) ? this._canvasMarker(i, j) : null;
    if (painted) {
      this._hoverPaintedMarker(painted, ttCtx);
    } else if (isScatterLike || hasVisibleMarkers && !shared) {
      if (!this._showScatterBubblePoint(i, j, ttCtx)) {
        ttCtx.tooltipPosition.moveDynamicPointOnHover(j, i);
      }
    } else if (hasVisibleMarkers) {
      ttCtx.marker.enlargePoints(j);
    } else if (shared) {
      ttCtx.tooltipPosition.moveDynamicPointsOnHover(j);
    } else {
      ttCtx.tooltipPosition.moveDynamicPointOnHover(j, i);
    }
  }
  /**
   * The marker the canvas renderer painted for this point
   * (CanvasRenderer.findMarker), centre in plot px, when the markers are
   * painted and have no node. Null otherwise.
   * @param {number} i
   * @param {number} j
   * @returns {{ seriesIndex: number, dataPointIndex: number, x: number, y: number, size: number, d: string } | null}
   */
  _canvasMarker(i, j) {
    const renderer = this.ctx.renderer;
    if (!renderer || renderer.kind !== "canvas" || typeof renderer.findMarker !== "function") {
      return null;
    }
    return renderer.findMarker(i, j);
  }
  /**
   * Place the box for a focused marker painted to canvas the way a pointer
   * on it does: the pointer's handler gets the synthetic pointer on the
   * marker (`_setSyntheticEvent`) and the marker its hit test would have
   * found there.
   * @param {{ seriesIndex: number, dataPointIndex: number, x: number, y: number, size: number }} painted
   * @param {import('../tooltip/Tooltip').default} ttCtx
   */
  _hoverPaintedMarker(painted, ttCtx) {
    ttCtx.intersect.handlePaintedMarkerTooltip({
      e: __spreadProps(__spreadValues({}, ttCtx.e), { type: "mousemove" }),
      opt: { tooltipEl: ttCtx.getElTooltip(), ttItems: ttCtx.ttItems },
      marker: {
        i: painted.seriesIndex,
        j: painted.dataPointIndex,
        cx: painted.x,
        cy: painted.y,
        size: painted.size
      }
    });
  }
  /**
   * Scatter / bubble: find the specific marker element for (seriesIndex i,
   * dataPointIndex j), resize only that element, and position the tooltip at
   * its coordinates — mirroring what Position.moveMarkers does for mouse hover.
   *
   * Unlike enlargePoints(j) which queries ALL series for rel===j (causing
   * multiple bubbles to enlarge and tooltip to land on the wrong one), this
   * method queries by both series index AND data-point index for precision.
   * @param {number} i
   * @param {number} j
   * @param {import('../tooltip/Tooltip').default} ttCtx
   * @returns {boolean} whether a marker was found and the box placed by it
   */
  _showScatterBubblePoint(i, j, ttCtx) {
    const baseEl = this.w.dom.baseEl;
    if (this._enlargedScatterMarker) {
      ttCtx.marker.oldPointSize(this._enlargedScatterMarker);
      this._enlargedScatterMarker = null;
    }
    const seriesEl = baseEl.querySelector(
      `.apexcharts-series[data\\:realIndex='${i}']`
    );
    if (!seriesEl) return false;
    const markerEl = seriesEl.querySelector(`.apexcharts-marker[rel='${j}']`);
    if (!markerEl) return false;
    ttCtx.marker.enlargeCurrentPoint(j, markerEl);
    this._enlargedScatterMarker = markerEl;
    return true;
  }
  /**
   * pie / donut / polarArea (a slice per point, i is 0) and radialBar (a ring
   * per series, j is 0)
   * @param {number} i
   * @param {number} j
   * @param {import('../tooltip/Tooltip').default} ttCtx
   * @param {HTMLElement} tooltipEl
   */
  _showTooltipNonAxis(i, j, ttCtx, tooltipEl) {
    ttCtx.tooltipLabels.drawSeriesTexts({
      ttItems: ttCtx.ttItems,
      i: i + j,
      shared: false
    });
    const tooltipBound = tooltipEl.getBoundingClientRect();
    const ttWidth = tooltipBound.width || ttCtx.tooltipRect.ttWidth || 0;
    const ttHeight = tooltipBound.height || ttCtx.tooltipRect.ttHeight || 0;
    const anchor = ttCtx.getSliceAnchor(this._getFocusableElement(i, j));
    if (anchor) {
      const pos = ttCtx.tooltipPosition.placeOverAnchor(
        anchor.x,
        anchor.y,
        ttWidth,
        ttHeight,
        10
      );
      tooltipEl.style.left = pos.x + "px";
      tooltipEl.style.top = pos.y + "px";
    }
  }
  /**
   * heatmap / treemap — position tooltip using element bounding rect
   * @param {number} i
   * @param {number} j
   * @param {import('../tooltip/Tooltip').default} ttCtx
   * @param {HTMLElement} tooltipEl
   * @param {string} type
   */
  _showTooltipHeatTree(i, j, ttCtx, tooltipEl, type) {
    var _a, _b;
    const w = this.w;
    if (TooltipUtils.isFollowCursor(w) && this._hoverFocusedCell(i, j, ttCtx)) {
      return;
    }
    ttCtx.tooltipLabels.drawSeriesTexts({
      ttItems: ttCtx.ttItems,
      i,
      j,
      shared: false
    });
    const tooltipRect = tooltipEl.getBoundingClientRect();
    const ttWidth = tooltipRect.width || ttCtx.tooltipRect.ttWidth || 0;
    const ttHeight = tooltipRect.height || ttCtx.tooltipRect.ttHeight || 0;
    const rectClass = type === "heatmap" ? "apexcharts-heatmap-rect" : "apexcharts-treemap-rect";
    const cell = w.dom.baseEl.querySelector(`.${rectClass}[i='${i}'][j='${j}']`);
    const painted = cell ? null : this._canvasCell(i, j);
    if (cell || painted) {
      const wrapRect = w.dom.elWrap.getBoundingClientRect();
      let cellCx = 0;
      let cellCy = 0;
      let cellWidth = 0;
      let cellHeight = 0;
      if (cell) {
        const cellRect = cell.getBoundingClientRect();
        cellCx = cellRect.left - wrapRect.left;
        cellCy = cellRect.top - wrapRect.top;
        cellWidth = cellRect.width;
        cellHeight = cellRect.height;
        const cx = parseFloat((_a = cell.getAttribute("cx")) != null ? _a : "");
        const cellWidthAttr = parseFloat((_b = cell.getAttribute("width")) != null ? _b : "");
        ttCtx.tooltipPosition.moveXCrosshairs(cx + cellWidthAttr / 2);
      } else if (painted) {
        const plot = TooltipUtils.plotInWrap(w);
        cellCx = plot.left + painted.x;
        cellCy = plot.top + painted.y;
        cellWidth = painted.width;
        cellHeight = painted.height;
        ttCtx.tooltipPosition.moveXCrosshairs(painted.x + painted.width / 2);
      }
      let x2 = cellCx + cellWidth + ttWidth / 2;
      const y = cellCy + cellHeight / 2 - ttHeight / 2;
      if (cellCx + cellWidth > w.layout.gridWidth / 2) {
        x2 = cellCx - ttWidth / 2;
      }
      const wasStacked = ttCtx.tooltipPosition.shortPlotPlacement;
      const stacked = ttCtx.tooltipPosition.placeOnShortPlot(
        cellCx + cellWidth / 2,
        cellCy,
        cellCy + cellHeight
      );
      if (stacked) {
        ttCtx.tooltipPosition.applyTooltipPosition(tooltipEl, stacked);
        return;
      }
      if (type === "heatmap" && w.config.tooltip.arrow && !TooltipUtils.isFollowCursor(w)) {
        const { left: plotLeft, top: plotTop } = TooltipUtils.plotInWrap(w);
        ttCtx.tooltipPosition.applyTooltipPosition(
          tooltipEl,
          ttCtx.tooltipPosition.placeAroundCell(
            {
              top: cellCy,
              bottom: cellCy + cellHeight,
              left: cellCx,
              right: cellCx + cellWidth
            },
            {
              top: plotTop,
              bottom: plotTop + w.layout.gridHeight,
              left: plotLeft,
              right: plotLeft + w.layout.gridWidth
            },
            { el: cell, ttWidth, ttHeight }
          )
        );
        return;
      }
      tooltipEl.style.left = x2 + "px";
      tooltipEl.style.top = y + "px";
      if (wasStacked) delete tooltipEl.dataset.placement;
    }
  }
  /**
   * Place the box for the focused heatmap or treemap cell the way a pointer
   * resting on its centre does (Intersect.handleHeatTreeTooltip). False when
   * nothing of the cell is drawn, or the pointer's placement found no cell
   * there, so the caller places it itself.
   * @param {number} i
   * @param {number} j
   * @param {import('../tooltip/Tooltip').default} ttCtx
   * @returns {boolean}
   */
  _hoverFocusedCell(i, j, ttCtx) {
    const w = this.w;
    const type = w.config.chart.type;
    const tooltipEl = ttCtx.getElTooltip();
    const cell = w.dom.baseEl.querySelector(
      `.apexcharts-${type}-rect[i='${i}'][j='${j}']`
    );
    if (!tooltipEl || !cell && !this._canvasCell(i, j)) return false;
    const target = cell || w.dom.Paper.node;
    w.interact.capturedSeriesIndex = -1;
    w.interact.capturedDataPointIndex = -1;
    const placed = ttCtx.intersect.handleHeatTreeTooltip({
      e: __spreadProps(__spreadValues({}, ttCtx.e), { type: "mousemove", target, apexHoverTarget: target }),
      opt: { ttItems: ttCtx.ttItems },
      x: 0,
      y: 0,
      type
    });
    const found = !placed.noHit && w.interact.capturedSeriesIndex === i && w.interact.capturedDataPointIndex === j;
    w.interact.capturedSeriesIndex = i;
    w.interact.capturedDataPointIndex = j;
    if (!found) return false;
    ttCtx.placeCellTooltip(tooltipEl, placed);
    return true;
  }
  /**
   * The box a heatmap cell was painted in when the canvas renderer drew the
   * cells, plot-local. Null for every other chart, and for a heatmap whose
   * cells are SVG nodes (the SVG renderer, or a cell shape canvas leaves to
   * SVG), which are found by their attributes instead.
   * @param {number} i
   * @param {number} j
   * @returns {{ x: number, y: number, width: number, height: number, radius: number } | null}
   */
  _canvasCell(i, j) {
    if (this.w.config.chart.type !== "heatmap") return null;
    const renderer = this.ctx.renderer;
    if (!renderer || renderer.kind !== "canvas" || typeof renderer.findCell !== "function") {
      return null;
    }
    return renderer.findCell(i, j);
  }
  /**
   * The bar-like mark (a bar, a candle, a box plot, a violin body) the
   * canvas renderer painted for this point, plot-local, with the path it
   * painted (CanvasRenderer.findMark): the first one, as the first `path[j]`
   * is on SVG. Null for every other chart, and when the marks are SVG nodes.
   * @param {number} i
   * @param {number} j
   * @returns {{ x: number, y: number, width: number, height: number, d: string } | null}
   */
  _canvasMark(i, j) {
    if (!this._isBarLikeSeries(i)) return null;
    const renderer = this.ctx.renderer;
    if (!renderer || renderer.kind !== "canvas" || typeof renderer.findMark !== "function") {
      return null;
    }
    return renderer.findMark(i, j);
  }
  /**
   * Where `_canvasMark` puts the painted mark on screen, as a hovered SVG
   * path's getBoundingClientRect() would: from the plot's corner, through
   * any CSS zoom on the chart. Null when nothing was painted for the point.
   * @param {number} i
   * @param {number} j
   * @returns {{ left: number, top: number, right: number, bottom: number } | null}
   */
  _canvasMarkRect(i, j) {
    const mark = this._canvasMark(i, j);
    if (!mark) return null;
    const plot = TooltipUtils.plotRect(this.w);
    const left = plot.left + mark.x * plot.zoom;
    const top = plot.top + mark.y * plot.zoom;
    return {
      left,
      top,
      right: left + mark.width * plot.zoom,
      bottom: top + mark.height * plot.zoom
    };
  }
  // ─── Focus class management ───────────────────────────────────────────────
  /**
   * @param {number} i
   * @param {number} j
   */
  _applyFocusClass(i, j) {
    this._removeFocusClass();
    const el = this._getFocusableElement(i, j) || this._getBatchedFocusEl(i) || this._drawCanvasFocusRing(i, j);
    if (el) {
      el.classList.add("apexcharts-keyboard-focused");
      el.setAttribute("role", "img");
      const label = this._buildPointLabel(i, j);
      if (label) el.setAttribute("aria-label", label);
      this._focusedEl = el;
    }
  }
  /**
   * A batched series has no `.apexcharts-marker[rel]` node to carry the focus
   * ring and aria-label, so the focus lands on the tooltip's own marker for
   * that series instead: `_showTooltip` moves it onto the focused point in this
   * same task, so it is the element the reader sees highlighted. Only used when
   * batching is on, since with per-point nodes the exact node is better.
   * @param {number} i
   * @returns {Element | null}
   */
  _getBatchedFocusEl(i) {
    if (!this.w.globals.markers.batched) return null;
    return this.w.dom.baseEl.querySelector(
      `.apexcharts-series[data\\:realIndex='${i}'] .apexcharts-series-markers path`
    );
  }
  /**
   * A heatmap or a bar-like painted to canvas has no node per cell or mark to
   * carry the focus stroke and the accessible name, so an outline of the
   * focused one stands in for it. It goes in the series' own group, over the
   * canvas, where the SVG node would sit: plot-local, clipped to the plot as
   * the painted marks are, and swept away with the group by an update, as an
   * SVG node's focus stroke is. Otherwise it lives as long as the focus does
   * (`_removeFocusClass`). Being there, it is also what the tooltip keeps
   * clear of (Position.computeTooltipPosition), as it does a focused node.
   * @param {number} i
   * @param {number} j
   * @returns {Element | null}
   */
  _drawCanvasFocusRing(i, j) {
    const cell = this._canvasCell(i, j);
    if (!cell) return this._drawCanvasMarkFocusRing(i, j);
    const host = this.w.dom.baseEl.querySelector(
      `.apexcharts-heatmap .apexcharts-series[rel='${i + 1}']`
    );
    if (!host) return null;
    const ring = new Graphics(this.w, this.ctx).drawRect(
      cell.x,
      cell.y,
      cell.width,
      cell.height,
      cell.radius,
      "none"
    );
    ring.node.classList.add("apexcharts-keyboard-focus-ring");
    ring.attr({ i, j });
    host.insertBefore(ring.node, host.firstChild);
    return ring.node;
  }
  /**
   * The outline for a bar-like painted to canvas (`_drawCanvasFocusRing`):
   * the very path that was painted, so it traces the bar, the candle and its
   * wicks, or the box and its whisker the way the focus stroke traces an SVG
   * one, under the same clip. It carries no `j`, so nothing that looks for
   * the series' marks by index takes it for one.
   * @param {number} i
   * @param {number} j
   * @returns {Element | null}
   */
  _drawCanvasMarkFocusRing(i, j) {
    const mark = this._canvasMark(i, j);
    if (!mark) return this._drawCanvasMarkerFocusRing(i, j);
    const w = this.w;
    const host = this._seriesGroup(i);
    if (!host) return null;
    const ring = new Graphics(w, this.ctx).drawPath({
      d: mark.d,
      fill: "none",
      classes: "apexcharts-keyboard-focus-ring"
    });
    ring.attr("clip-path", `url(#gridRectBarMask${w.globals.cuid})`);
    host.insertBefore(ring.node, host.firstChild);
    return ring.node;
  }
  /**
   * The outline for a marker painted to canvas (`_drawCanvasFocusRing`): its
   * painted shape, in the series' own group under the markers' clip, as the
   * focused SVG marker node would be. Like that node it is what the box
   * keeps clear of, so the box sits where it does on SVG.
   * @param {number} i
   * @param {number} j
   * @returns {Element | null}
   */
  _drawCanvasMarkerFocusRing(i, j) {
    const marker = this._canvasMarker(i, j);
    if (!marker) return null;
    const w = this.w;
    const host = this._seriesGroup(i);
    if (!host) return null;
    const ring = new Graphics(w, this.ctx).drawPath({
      d: marker.d,
      fill: "none",
      classes: "apexcharts-keyboard-focus-ring"
    });
    ring.attr("clip-path", `url(#gridRectMarkerMask${w.globals.cuid})`);
    host.appendChild(ring.node);
    return ring.node;
  }
  _removeFocusClass() {
    if (this._focusedEl) {
      this._focusedEl.classList.remove("apexcharts-keyboard-focused");
      this._focusedEl.removeAttribute("role");
      this._focusedEl.removeAttribute("aria-label");
      if (this._focusedEl.classList.contains("apexcharts-keyboard-focus-ring")) {
        this._focusedEl.remove();
      }
      this._focusedEl = null;
    }
  }
  /**
   * Build an accessible label for the data point at (i, j) using the same
   * formatters the visible tooltip / axis labels use, so SR output matches
   * the visual presentation.
   * @param {number} i
   * @param {number} j
   * @returns {string}
   */
  _buildPointLabel(i, j) {
    var _a, _b, _c, _d, _e, _f, _g, _h;
    const w = this.w;
    const type = w.config.chart.type;
    const seriesNames = w.seriesData.seriesNames || [];
    const series = w.seriesData.series || [];
    if (this._isSliceChart()) {
      const sliceLabel = (_b = ((_a = w.labelData) == null ? void 0 : _a.labels) && w.labelData.labels[j]) != null ? _b : "";
      const value = Array.isArray(series) ? series[j] : "";
      return sliceLabel ? `${sliceLabel}: ${value}` : `${value}`;
    }
    if (type === "radialBar") {
      const seriesName2 = seriesNames[i] || `Series ${i + 1}`;
      const value = Array.isArray(series) ? series[i] : "";
      return `${seriesName2}: ${value}`;
    }
    const seriesName = seriesNames[i] || `Series ${i + 1}`;
    const row = Array.isArray(series[i]) ? series[i] : [];
    const rawValue = row[j];
    let formattedValue = rawValue == null ? "" : String(rawValue);
    const yFormatter = (_d = (_c = w.formatters) == null ? void 0 : _c.yLabelFormatters) == null ? void 0 : _d[i];
    if (typeof yFormatter === "function") {
      try {
        formattedValue = yFormatter(rawValue, {
          seriesIndex: i,
          dataPointIndex: j,
          w
        });
      } catch (e) {
      }
    }
    let category = "";
    const categoryLabels = (_e = w.labelData) == null ? void 0 : _e.categoryLabels;
    const seriesX = (_g = (_f = w.seriesData) == null ? void 0 : _f.seriesX) == null ? void 0 : _g[i];
    if (Array.isArray(categoryLabels) && categoryLabels[j] != null) {
      category = String(categoryLabels[j]);
    } else if (Array.isArray(seriesX) && seriesX[j] != null) {
      const xFormatter = (_h = w.formatters) == null ? void 0 : _h.xLabelFormatter;
      if (typeof xFormatter === "function") {
        try {
          category = String(
            xFormatter(seriesX[j], { seriesIndex: i, dataPointIndex: j, w })
          );
        } catch (e) {
          category = String(seriesX[j]);
        }
      } else {
        category = String(seriesX[j]);
      }
    }
    return category ? `${seriesName}: ${formattedValue}, ${category}` : `${seriesName}: ${formattedValue}`;
  }
  _leaveHoveredBar() {
    if (this._hoveredBarEl) {
      const graphics = new Graphics(this.w, this.ctx);
      graphics.pathMouseLeave(this._hoveredBarEl, null);
      this._hoveredBarEl = null;
    }
  }
  /**
   * @param {number} i
   * @param {number} j
   */
  _getFocusableElement(i, j) {
    var _a, _b;
    const w = this.w;
    const type = w.config.chart.type;
    const baseEl = w.dom.baseEl;
    if (this._isSliceChart()) {
      return baseEl.querySelector(`.apexcharts-pie-area[j='${j}']`);
    }
    if (type === "heatmap") {
      return baseEl.querySelector(
        `.apexcharts-heatmap-rect[i='${i}'][j='${j}']`
      );
    }
    if (type === "treemap") {
      return baseEl.querySelector(
        `.apexcharts-treemap-rect[i='${i}'][j='${j}']`
      );
    }
    if (type === "radialBar") {
      return baseEl.querySelector(`.apexcharts-radialbar-slice-${i}`);
    }
    if (this._isBarLikeSeries(i)) {
      if (this._canvasMark(i, j)) return null;
      return (_a = this._seriesGroup(i)) == null ? void 0 : _a.querySelector(`path[j='${j}']`);
    }
    return (_b = this._seriesGroup(i)) == null ? void 0 : _b.querySelector(`.apexcharts-marker[rel='${j}']`);
  }
  /**
   * The series' own group, by realIndex (`rel` counts within a type's groups,
   * which a combo has several of). Matched in script: not every selector
   * engine takes the escaped `data\:realIndex` attribute.
   * @param {number} i
   * @returns {Element | undefined}
   */
  _seriesGroup(i) {
    return Array.from(
      this.w.dom.baseEl.querySelectorAll(".apexcharts-series")
    ).find((g) => g.getAttribute("data:realIndex") === String(i));
  }
  // ─── Click / Enter ────────────────────────────────────────────────────────
  /**
   * What a click on the focused mark does: its mousedown selects it
   * (dataPointSelection), its mouseup slides a pie slice out and fires
   * markerClick.
   * @param {KeyboardEvent} e
   */
  _fireClick(e) {
    var _a, _b;
    const el = (
      /** @type {any} */
      (_a = this._focusedEl) == null ? void 0 : _a.instance
    );
    const pie = this.ctx.pie;
    if (el) new Graphics(this.w, this.ctx).pathMouseDown(el, e);
    if (pie && pie.getExpandOffset() > 0) pie.pieClicked(this.dataPointIndex);
    (_b = this.w.globals.tooltip) == null ? void 0 : _b.markerClick(
      e,
      this.seriesIndex,
      this.dataPointIndex
    );
  }
  // ─── Helpers ──────────────────────────────────────────────────────────────
  _isNavEnabled() {
    const a11y = this.w.config.chart.accessibility;
    return a11y.enabled && a11y.keyboard.enabled && a11y.keyboard.navigation.enabled;
  }
  /**
   * pie, donut and polarArea: one ring of slices, navigated as one series.
   * @returns {boolean}
   */
  _isSliceChart() {
    return ["pie", "donut", "polarArea"].includes(this.w.config.chart.type);
  }
  _getSeriesCount() {
    const w = this.w;
    if (this._isSliceChart()) {
      return 1;
    }
    return w.seriesData.series.length;
  }
  /**
   * @param {number} si
   */
  _getDataPointCount(si) {
    const w = this.w;
    if (this._isSliceChart()) {
      return w.seriesData.series.length;
    }
    const s = w.seriesData.series[si];
    return Array.isArray(s) ? s.length : 1;
  }
  _clampCursor() {
    const seriesCount = this._getSeriesCount();
    if (this.seriesIndex >= seriesCount) this.seriesIndex = seriesCount - 1;
    if (this.seriesIndex < 0) this.seriesIndex = 0;
    const dpCount = this._getDataPointCount(this.seriesIndex);
    if (this.dataPointIndex >= dpCount) this.dataPointIndex = dpCount - 1;
    if (this.dataPointIndex < 0) this.dataPointIndex = 0;
  }
  /**
   * When the chart is zoomed in, the current dataPointIndex may point to a
   * data point that is outside the visible viewport. Snap the cursor to the
   * first data point whose x-value falls within [minX, maxX].
   *
   * Only adjusts when w.seriesData.seriesX is populated (numeric/datetime axes).
   * Category-only charts (seriesX entries are strings or auto-indices) are
   * unaffected — all points are always visible.
   */
  _snapToVisibleRange() {
    const w = this.w;
    const gl = w.globals;
    const si = this.seriesIndex;
    if (!w.interact.zoomed) return;
    const seriesX = w.seriesData.seriesX && w.seriesData.seriesX[si];
    if (!seriesX || !seriesX.length) return;
    const minX = gl.minX;
    const maxX = gl.maxX;
    if (minX === void 0 || maxX === void 0) return;
    const currentX = seriesX[this.dataPointIndex];
    if (currentX >= minX && currentX <= maxX) return;
    const dpCount = seriesX.length;
    for (let di = 0; di < dpCount; di++) {
      if (seriesX[di] >= minX && seriesX[di] <= maxX) {
        this.dataPointIndex = di;
        return;
      }
    }
  }
  /**
   * Snap to the nearest visible data point in the given navigation direction.
   * direction > 0 → find the first visible point (left boundary of zoomed range)
   * direction < 0 → find the last visible point (right boundary of zoomed range)
   * @param {number} direction
   */
  _snapToVisibleRangeInDirection(direction) {
    const w = this.w;
    const gl = w.globals;
    const si = this.seriesIndex;
    const seriesX = w.seriesData.seriesX && w.seriesData.seriesX[si];
    if (!seriesX || !seriesX.length) return;
    const minX = gl.minX;
    const maxX = gl.maxX;
    if (minX === void 0 || maxX === void 0) return;
    const dpCount = seriesX.length;
    if (direction >= 0) {
      for (let di = 0; di < dpCount; di++) {
        if (seriesX[di] >= minX && seriesX[di] <= maxX) {
          this.dataPointIndex = di;
          return;
        }
      }
    } else {
      for (let di = dpCount - 1; di >= 0; di--) {
        if (seriesX[di] >= minX && seriesX[di] <= maxX) {
          this.dataPointIndex = di;
          return;
        }
      }
    }
  }
  /**
   * Check whether the data point at (si, di) is within the current visible
   * x-axis range. Used to skip out-of-viewport points during keyboard nav.
   * @param {number} si
   * @param {number} di
   */
  _isDataPointVisible(si, di) {
    const w = this.w;
    const gl = w.globals;
    if (!w.interact.zoomed) return true;
    const seriesX = w.seriesData.seriesX && w.seriesData.seriesX[si];
    if (!seriesX) return true;
    const x2 = seriesX[di];
    if (x2 === void 0) return true;
    return x2 >= gl.minX && x2 <= gl.maxX;
  }
  /**
   * A screen-reader string from the locale's `a11y` group, or the English
   * default when a user-supplied locale omits it.
   * @param {string} key
   * @param {string} fallback
   * @returns {string}
   */
  _a11yText(key, fallback) {
    var _a, _b;
    return ((_b = (_a = this.w.globals.locale) == null ? void 0 : _a.a11y) == null ? void 0 : _b[key]) || fallback;
  }
  /**
   * Push a short status message to the visually-hidden aria-live region so
   * screen readers announce zoom / pan / reset events that have no inherent
   * tooltip update. Silently no-op if the region is missing or announcements
   * are disabled.
   * @param {string} message
   */
  _announce(message) {
    const w = this.w;
    if (!w.config.chart.accessibility.announcements.enabled) return;
    const baseEl = w.dom.baseEl;
    if (!baseEl) return;
    const region = baseEl.querySelector(".apexcharts-sr-status");
    if (!region) return;
    region.textContent = "";
    clearTimeout(this._announceTimer);
    this._announceTimer = setTimeout(() => {
      region.textContent = message;
    }, 0);
  }
}
_core__default.registerFeatures({ keyboardNavigation: KeyboardNavigation });
const resolveEasing = _core.__apex_Easing_resolveEasing;
const parsePath = _core.__apex_PathMorphing_parsePath;
const CMD_RE = /([MmLlHhVvCcSsQqTtAaZz])([^MmLlHhVvCcSsQqTtAaZz]*)/g;
const NUM_RE = /[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi;
function mapPathAffine(d, ax, bx, ay, by, rk = 1) {
  const out = [];
  const x2 = (v) => ax * v + bx;
  const y = (v) => ay * v + by;
  CMD_RE.lastIndex = 0;
  let match;
  while ((match = CMD_RE.exec(d)) !== null) {
    const cmd = match[1].toUpperCase();
    const nums = (match[2].match(NUM_RE) || []).map(parseFloat);
    if (cmd === "Z") out.push("Z");
    else if (cmd === "H") for (const v of nums) out.push(`H ${x2(v)}`);
    else if (cmd === "V") for (const v of nums) out.push(`V ${y(v)}`);
    else if (cmd === "A") {
      for (let i = 0; i + 6 < nums.length; i += 7) {
        out.push(
          `A ${nums[i] * rk} ${nums[i + 1] * rk} ${nums[i + 2]} ${nums[i + 3]} ${nums[i + 4]} ${x2(nums[i + 5])} ${y(nums[i + 6])}`
        );
      }
    } else {
      const coords = [];
      for (let i = 0; i + 1 < nums.length; i += 2) {
        coords.push(`${x2(nums[i])} ${y(nums[i + 1])}`);
      }
      if (coords.length) out.push(`${cmd} ${coords.join(" ")}`);
    }
  }
  return out.join(" ");
}
function resolveRGBA(color, memo, el) {
  if (typeof color !== "string") return null;
  const c = color.trim();
  if (!memo.has(c)) {
    memo.set(
      c,
      Utils.parseColor(c) || Utils.parseColor(Utils.resolveColor(c, el)) || null
    );
  }
  return (
    /** @type {number[] | null} */
    memo.get(c)
  );
}
function lerpRGBA(a, b, t) {
  const c = [0, 1, 2].map((k2) => Math.round(a[k2] + (b[k2] - a[k2]) * t));
  const al = a[3] + (b[3] - a[3]) * t;
  return al >= 1 ? `rgb(${c})` : `rgba(${c},${al})`;
}
function gridDivideRect(bbox, count) {
  if (!(count > 0)) return [];
  if (count === 1) return [__spreadValues({}, bbox)];
  const horizontal = bbox.width >= bbox.height;
  const rowExtent = horizontal ? bbox.width : bbox.height;
  const colExtent = horizontal ? bbox.height : bbox.width;
  const ratio = colExtent > 0 ? rowExtent / colExtent : count;
  let rows = Math.max(1, Math.ceil(Math.sqrt(ratio * count)));
  if (rows > count) rows = count;
  const baseCols = Math.floor(count / rows);
  let remainder = count - baseCols * rows;
  const cells = [];
  const rowSize = rowExtent / rows;
  let rowStart = 0;
  for (let r = 0; r < rows; r++) {
    const cols = baseCols + (remainder > 0 ? 1 : 0);
    if (remainder > 0) remainder--;
    const colSize = cols > 0 ? colExtent / cols : 0;
    for (let c = 0; c < cols; c++) {
      cells.push(
        horizontal ? {
          x: bbox.x + rowStart,
          y: bbox.y + c * colSize,
          width: rowSize,
          height: colSize
        } : {
          x: bbox.x + c * colSize,
          y: bbox.y + rowStart,
          width: colSize,
          height: rowSize
        }
      );
    }
    rowStart += rowSize;
  }
  return cells;
}
function gridDivideShape(bbox, count, intervalsAt) {
  if (!(count > 0)) return [];
  const horizontal = bbox.width >= bbox.height;
  const rowExtent = horizontal ? bbox.width : bbox.height;
  const colExtent = horizontal ? bbox.height : bbox.width;
  const minorLo = horizontal ? bbox.y : bbox.x;
  const minorHi = minorLo + colExtent;
  const ratio = colExtent > 0 ? rowExtent / colExtent : count;
  let rows = Math.max(
    Math.ceil(Math.sqrt(ratio * count)),
    Math.ceil(rowExtent / 16)
  );
  if (!(rows >= 1)) rows = 1;
  if (rows > count) rows = count;
  const baseCols = Math.floor(count / rows);
  let remainder = count - baseCols * rows;
  const cells = [];
  const rowSize = rowExtent / rows;
  let rowStart = horizontal ? bbox.x : bbox.y;
  for (let r = 0; r < rows; r++) {
    const cols = baseCols + (remainder > 0 ? 1 : 0);
    if (remainder > 0) remainder--;
    const spans = [];
    const raw = intervalsAt(rowStart, rowStart + rowSize, horizontal);
    if (Array.isArray(raw)) {
      for (let s = 0; s < raw.length; s++) {
        const iv = raw[s];
        if (!iv) continue;
        const lo = Math.max(minorLo, Math.min(iv[0], iv[1]));
        const hi = Math.min(minorHi, Math.max(iv[0], iv[1]));
        if (hi > lo) spans.push([lo, hi]);
      }
    }
    if (!spans.length) spans.push([minorLo, minorHi]);
    const totalLen = spans.reduce((a, s) => a + (s[1] - s[0]), 0);
    const exact = spans.map(
      (s) => totalLen > 0 ? (s[1] - s[0]) / totalLen * cols : cols / spans.length
    );
    const share = exact.map((v) => Math.floor(v));
    let used = share.reduce((a, b) => a + b, 0);
    const byFrac = exact.map((v, i) => ({ i, frac: v - Math.floor(v) })).sort((a, b) => b.frac - a.frac);
    for (let k2 = 0; used < cols; k2++, used++) {
      share[byFrac[k2 % byFrac.length].i]++;
    }
    for (let s = 0; s < spans.length; s++) {
      const n = share[s];
      if (n <= 0) continue;
      const lo = spans[s][0];
      const colSize = (spans[s][1] - lo) / n;
      for (let c = 0; c < n; c++) {
        cells.push(
          horizontal ? { x: rowStart, y: lo + c * colSize, width: rowSize, height: colSize } : { x: lo + c * colSize, y: rowStart, width: colSize, height: rowSize }
        );
      }
    }
    rowStart += rowSize;
  }
  return cells;
}
function hilbertIndex(x2, y, minX, minY, maxX, maxY) {
  let ix = maxX === minX ? 0 : Math.round(32767 * ((x2 - minX) / (maxX - minX)));
  let iy = maxY === minY ? 0 : Math.round(32767 * ((y - minY) / (maxY - minY)));
  let d = 0;
  for (let s = 32768; s >= 1; s /= 2) {
    const rx = (ix & s) > 0 ? 1 : 0;
    const ry = (iy & s) > 0 ? 1 : 0;
    d += s * s * (3 * rx ^ ry);
    if (ry === 0) {
      if (rx === 1) {
        ix = s - 1 - ix;
        iy = s - 1 - iy;
      }
      const t = ix;
      ix = iy;
      iy = t;
    }
  }
  return d;
}
function sortByHilbert(items, getXY) {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  const pts = items.map((it) => {
    const [x2, y] = getXY(it);
    if (x2 < minX) minX = x2;
    if (x2 > maxX) maxX = x2;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
    return [x2, y];
  });
  return items.map((item, k2) => ({
    item,
    d: hilbertIndex(pts[k2][0], pts[k2][1], minX, minY, maxX, maxY)
  })).sort((a, b) => a.d - b.d).map((e) => e.item);
}
function makeColorLerp(from, to, memo, el) {
  const a = resolveRGBA(from, memo, el);
  const b = resolveRGBA(to, memo, el);
  return a && b ? (t) => lerpRGBA(a, b, t) : null;
}
function runPieceTween({
  pieces,
  duration,
  ease,
  onPieceDone,
  onAllDone,
  alive
}) {
  let cancelled = false;
  const start = performance.now();
  const dur = Math.max(1, duration);
  const write = (p, e) => {
    const f = p.from;
    const t = p.to;
    const el = p.el;
    el.setAttribute("x", String(f.x + (t.x - f.x) * e));
    el.setAttribute("y", String(f.y + (t.y - f.y) * e));
    el.setAttribute("width", String(Math.max(0, f.width + (t.width - f.width) * e)));
    el.setAttribute("height", String(Math.max(0, f.height + (t.height - f.height) * e)));
    el.setAttribute("rx", String(Math.max(0, f.rx + (t.rx - f.rx) * e)));
    if (p.fill) el.setAttribute("fill", p.fill(e));
    else if (e >= 1 && p.fillEnd) el.setAttribute("fill", p.fillEnd);
  };
  const frame = (now) => {
    if (cancelled || alive && !alive()) return;
    const elapsed = now - start;
    let live = false;
    for (let k2 = 0; k2 < pieces.length; k2++) {
      const p = pieces[k2];
      if (
        /** @type {any} */
        p._done
      ) continue;
      const raw = (elapsed - p.delay) / dur;
      if (raw < 1) live = true;
      if (raw <= 0) continue;
      const t = Math.min(1, raw);
      write(p, ease(t));
      if (t >= 1) {
        p._done = true;
        if (onPieceDone) onPieceDone(p);
      }
    }
    if (live) BrowserAPIs.requestAnimationFrame(frame);
    else if (onAllDone) onAllDone();
  };
  BrowserAPIs.requestAnimationFrame(frame);
  return () => {
    cancelled = true;
  };
}
const BAR_FAMILY = /* @__PURE__ */ new Set(["bar", "funnel", "pyramid", "histogram"]);
const RADIAL_FAMILY = /* @__PURE__ */ new Set(["pie", "donut", "polarArea", "radialBar", "gauge"]);
const UNIT_FAMILY = /* @__PURE__ */ new Set(["unit", "waffle"]);
const PARTITION_FAMILY = /* @__PURE__ */ new Set(["treemap", "sunburst"]);
const SUMMARY_FAMILY = /* @__PURE__ */ new Set(["boxPlot", "violin"]);
const GHOST_FADE_FRACTION = 0.55;
let ghostSeq = 0;
const PIECE_BUDGET = 1500;
const PIECE_STAGGER_MAX = 300;
const CHROME_SELECTORS = [
  ".apexcharts-xaxis",
  ".apexcharts-yaxis",
  ".apexcharts-grid",
  ".apexcharts-legend",
  ".apexcharts-title-text",
  ".apexcharts-subtitle-text"
];
const reveal = (el) => {
  el.removeAttribute("opacity");
  el.removeAttribute("data-piece-hidden");
};
function familyOf(type) {
  if (BAR_FAMILY.has(type)) return "bar";
  if (RADIAL_FAMILY.has(type)) return "radial";
  if (UNIT_FAMILY.has(type)) return "unit";
  if (PARTITION_FAMILY.has(type)) return "partition";
  if (SUMMARY_FAMILY.has(type)) return "summary";
  return null;
}
class MorphTypeChange {
  /**
   * @param {import('../types/internal').ChartStateW} w
   * @param {import('../types/internal').ChartContext} ctx
   */
  constructor(w, ctx) {
    this.w = w;
    this.ctx = ctx;
    this._snapshot = null;
    this._shown = false;
    this._ghost = null;
    this._pieceLayer = null;
    this._pieceCancel = null;
    this._ghostTimer = void 0;
  }
  /**
   * @param {string} fromType
   * @param {string} toType
   * @returns {boolean}
   */
  canMorphTypes(fromType, toType) {
    if (fromType === toType) return false;
    const ff = familyOf(fromType);
    const tf = familyOf(toType);
    if (!ff || !tf) return false;
    if (ff === "partition" !== (tf === "partition")) {
      return ff !== "unit" && tf !== "unit";
    }
    return true;
  }
  /**
   * @param {string} fromType
   * @param {string} toType
   * @param {any} newSeries
   * @returns {boolean}
   */
  isCompatibleSeriesShape(fromType, toType, newSeries) {
    if (!Array.isArray(newSeries) || newSeries.length === 0) return false;
    const ff = familyOf(fromType);
    const tf = familyOf(toType);
    if (tf === "unit") {
      if (newSeries.every((v) => typeof v === "number")) return true;
      return newSeries.every(
        (s) => s && typeof s === "object" && Array.isArray(s.data)
      );
    }
    if (tf === "partition") {
      return true;
    }
    if (tf === "radial") {
      if (newSeries.every((v) => typeof v === "number")) return true;
      return newSeries.length === 1 && newSeries[0] && typeof newSeries[0] === "object" && Array.isArray(newSeries[0].data);
    }
    if (tf === "bar" || tf === "summary") {
      return newSeries.every(
        (s) => s && typeof s === "object" && Array.isArray(s.data)
      );
    }
    return ff !== null && tf !== null;
  }
  /**
   * Capture the live DOM of the *current* (outgoing) chart and stash it on
   * this module. Called from `apexcharts._updateOptions` before the config
   * merge that flips `chart.type`.
   *
   * Returns true if a morph is queued — caller doesn't need the value, but
   * tests use it.
   *
   * @param {{ fromType: string, toType: string, newSeries: any }} args
   * @returns {boolean}
   */
  captureBeforeDestroy({ fromType, toType, newSeries }) {
    var _a;
    this._snapshot = null;
    this._shown = false;
    this._removeGhost();
    this._cancelPieces();
    if (!Environment.isBrowser()) return false;
    const animCfg = this.w.config.chart.animations;
    if (!animCfg || animCfg.enabled === false) return false;
    if (animCfg.chartTypeMorph && animCfg.chartTypeMorph.enabled === false)
      return false;
    if (animCfg.respectReducedMotion && prefersReducedMotion()) return false;
    if (!this.canMorphTypes(fromType, toType)) return false;
    if (!this.isCompatibleSeriesShape(fromType, toType, newSeries)) return false;
    const { marks, branches, unitDots } = this._captureFromDOM(fromType);
    if (!marks.length) return false;
    const mapping = this._buildMapping(
      marks,
      fromType,
      toType,
      newSeries,
      branches
    );
    if (mapping.size === 0) return false;
    const gl = this.w.globals;
    const graphical = (_a = this.w.dom.elGraphical) == null ? void 0 : _a.node;
    const plot = gl.layoutTween && !gl.layoutTween.done && gl.layoutTween.graphical === graphical ? gl.layoutTween.rect : null;
    const ct = gl.circleTween;
    const circle = ct && !ct.done && (graphical == null ? void 0 : graphical.contains(ct.node)) ? ct : null;
    const scale = circle ? circle.circle.r / circle.target.r : 1;
    this._snapshot = {
      fromType,
      toType,
      mapping,
      oldLayout: {
        translateX: plot ? plot.x : this.w.layout.translateX || 0,
        translateY: plot ? plot.y : this.w.layout.translateY || 0,
        scale,
        shiftX: circle ? circle.circle.cx - scale * circle.target.cx : 0,
        shiftY: circle ? circle.circle.cy - scale * circle.target.cy : 0
      }
    };
    const ff = familyOf(fromType);
    const tf = familyOf(toType);
    const canShape = this._canProbePaths();
    const pieceFamilies = ff === "bar" || ff === "summary" || ff === "radial" && canShape;
    if (tf === "unit" && pieceFamilies) {
      const total = this._countUnitSeries(newSeries);
      this._snapshot.pieceOut = total > 0 && total <= PIECE_BUDGET;
    } else if (ff === "unit" && (tf === "bar" || tf === "summary" || // Only slices can be tiled: a radialBar ring is a stroked arc the
    // target collector does not read, so it keeps the ghost fade.
    tf === "radial" && canShape && !/^(radialBar|gauge)$/.test(toType))) {
      let total = 0;
      unitDots.forEach((list) => {
        total += list.length;
      });
      if (total > 0 && total <= PIECE_BUDGET) {
        this._snapshot.pieceIn = true;
        this._snapshot.sourceDots = unitDots;
        this._snapshot.keyOrder = this._targetKeys(tf, newSeries);
      }
    }
    if (this._needsGhost(fromType, toType) && !this._snapshot.pieceOut && !this._snapshot.pieceIn) {
      this._captureGhost();
    }
    this.w.globals.previousPaths = [];
    return true;
  }
  /**
   * Whether the outgoing marks need an exit animation of their own.
   *
   * Most pairs do not. bar → pie hands every wedge the exact `d` of the bar it
   * replaces, and treemap → sunburst does the same for its tiles: the outgoing
   * mark IS the incoming mark's first frame, so it never needs to leave, and
   * drawing a copy of it would only double the image at t=0.
   *
   * The unit pairs are the exception, in both directions, because the
   * correspondence is not 1:1. Going in, one bar becomes N dots, so the bar has
   * no successor to become. Coming out, N dots become one bar: the bar does
   * grow from the cloud's footprint, but no individual dot has anywhere to go.
   * Either way something on screen simply stops existing, which is exactly the
   * hard cut that made these pairs read as "the old chart vanished and the new
   * one animated" rather than as a morph.
   *
   * @param {string} fromType
   * @param {string} toType
   * @returns {boolean}
   */
  _needsGhost(fromType, toType) {
    return familyOf(fromType) === "unit" || familyOf(toType) === "unit";
  }
  /**
   * Take a detached copy of the outgoing chart's marks, to be mounted over the
   * incoming chart once it exists (see `_mountGhost`).
   *
   * The whole `<svg>` is cloned and the chrome then removed from the copy,
   * rather than lifting the series groups out on their own: every mark's
   * position depends on the transforms of the groups above it, and cloning
   * from the root is what keeps those intact without re-deriving any geometry.
   *
   * The chrome is dropped because `applyChromeFade` already fades the incoming
   * axes, grid and legend in from zero. Keeping the outgoing set as well would
   * put two sets of axis labels on screen at half opacity each.
   */
  _captureGhost() {
    var _a, _b;
    const paper = (_a = this.w.dom) == null ? void 0 : _a.Paper;
    const node = paper && paper.node;
    if (!node || typeof node.cloneNode !== "function") return;
    const clone = node.cloneNode(true);
    if (typeof clone.querySelectorAll === "function") {
      clone.querySelectorAll(
        [
          ...CHROME_SELECTORS,
          ".apexcharts-annotations",
          ".apexcharts-zoom-rect",
          ".apexcharts-selection-rect",
          ".apexcharts-xcrosshairs",
          ".apexcharts-ycrosshairs"
        ].join()
      ).forEach((el) => {
        el.remove();
      });
    }
    if (typeof clone.querySelectorAll === "function") {
      const tag = `-ghost${++ghostSeq}`;
      const ids = /* @__PURE__ */ new Set();
      clone.querySelectorAll("[id]").forEach((el) => {
        ids.add(el.id);
        el.id += tag;
      });
      clone.querySelectorAll("*").forEach((el) => {
        for (const a of el.attributes) {
          const v = a.value.replace(
            /(url\(['"]?#|^#)([^'")\s]+)/g,
            (m, pre, id) => ids.has(id) ? pre + id + tag : m
          );
          if (v !== a.value) a.value = v;
        }
      });
    }
    (_b = clone.removeAttribute) == null ? void 0 : _b.call(clone, "id");
    this._ghost = clone;
  }
  /**
   * Mount the captured copy over the newly-rendered chart and fade it out.
   *
   * It goes ON TOP of the live svg, which is what makes both directions read
   * as one motion rather than as a swap. Going into a unit chart the bars
   * dissolve and the dots are uncovered already in flight, having left from
   * inside the bar that held them. Coming out of one, the dots are still there
   * to fade while the bar grows underneath them; behind the incoming mark they
   * would be hidden on the first frame, because that mark starts out exactly
   * the size of the cloud it is replacing.
   *
   * The fade runs over a fraction of the morph so the outgoing marks are gone
   * before the incoming ones settle. Holding them for the full duration leaves
   * two charts overlapping right at the moment the eye is reading the final
   * shape, which looks like a rendering fault rather than a transition.
   */
  _mountGhost() {
    var _a, _b, _c;
    const ghost = this._ghost;
    if (!ghost || !Environment.isBrowser()) return;
    const wrap = (_a = this.w.dom) == null ? void 0 : _a.elWrap;
    if (!wrap || typeof wrap.appendChild !== "function") {
      this._ghost = null;
      return;
    }
    const style = ghost.style;
    if (style) {
      style.position = "absolute";
      style.left = "0";
      style.top = "0";
      style.background = "transparent";
      style.pointerEvents = "none";
      style.opacity = "1";
    }
    (_b = ghost.setAttribute) == null ? void 0 : _b.call(ghost, "aria-hidden", "true");
    (_c = ghost.setAttribute) == null ? void 0 : _c.call(ghost, "class", "apexcharts-morph-ghost");
    wrap.appendChild(ghost);
    const speed = this.getSpeed();
    const fade = Math.max(120, Math.round(speed * GHOST_FADE_FRACTION));
    BrowserAPIs.requestAnimationFrame(() => {
      if (!style) return;
      style.transition = `opacity ${fade}ms ease-in`;
      style.opacity = "0";
    });
    this._ghostTimer = setTimeout(() => this._removeGhost(), fade + 60);
  }
  /** Detach the ghost if one is mounted. Safe to call at any time. */
  _removeGhost() {
    clearTimeout(this._ghostTimer);
    const ghost = this._ghost;
    this._ghost = null;
    ghost == null ? void 0 : ghost.remove();
  }
  /* ------------------------------------------------------------------ *
   * The piece layer (see MorphPieces for the geometry).
   * ------------------------------------------------------------------ */
  /**
   * Object count of an incoming unit series: one datum per dot in the object
   * form. The numeric form ([3, 5]) scales values by `plotOptions.unit
   * .unitValue`, which is not resolvable pre-merge, so it counts as zero and
   * keeps the burst-and-ghost behaviour.
   *
   * @param {any} newSeries
   * @returns {number}
   */
  _countUnitSeries(newSeries) {
    if (!Array.isArray(newSeries)) return 0;
    let total = 0;
    for (const s of newSeries) {
      if (!s || typeof s !== "object" || !Array.isArray(s.data)) return 0;
      total += s.data.length;
    }
    return total;
  }
  /**
   * Whether the incoming unit chart should hold its dots for the piece layer:
   * render them at their final slots, hidden, and let the pieces do the
   * flying. The reveal happens per dot as its piece lands.
   *
   * Consulted by the unit renderer during its draw, which runs after
   * `captureBeforeDestroy` and before `applyChromeFade`, so the decision was
   * already made from the same series the renderer is now drawing.
   *
   * @returns {boolean}
   */
  usesPieceTakeover() {
    return !!(this._snapshot && this._snapshot.pieceOut);
  }
  /**
   * Whether the piece layer claims the incoming mark at (realIndex, j): a
   * source cluster's dots will fly to it and tile it, so it must render
   * hidden and reveal only when its mosaic is complete. Consulted by the bar
   * renderer (boxPlot and violin render through it).
   *
   * @param {number|string} realIndex
   * @param {number|string} j
   * @returns {boolean}
   */
  claimsTargetMark(realIndex, j) {
    return !!(this._snapshot && this._snapshot.pieceIn && this._snapshot.mapping.has(`${realIndex}:${j}`));
  }
  /**
   * Create the overlay group the pieces are driven in. It lives INSIDE the
   * new chart's elGraphical so every coordinate matches the marks' own local
   * space, and it never takes a pointer event.
   * @returns {any} the <g> node, or null
   */
  _makePieceLayer() {
    var _a, _b;
    const graph = (_a = this.w.dom) == null ? void 0 : _a.elGraphical;
    const host = graph && graph.node;
    if (!host || typeof host.appendChild !== "function") return null;
    const g = BrowserAPIs.createElementNS("http://www.w3.org/2000/svg", "g");
    if (!g) return null;
    g.setAttribute("class", "apexcharts-morph-pieces");
    g.setAttribute("pointer-events", "none");
    const cuid = (_b = this.w.globals) == null ? void 0 : _b.cuid;
    if (cuid) g.setAttribute("clip-path", `url(#gridRectBarMask${cuid})`);
    host.appendChild(g);
    this._pieceLayer = g;
    return g;
  }
  /**
   * Reveal everything a piece takeover hid, whether or not the pieces ran.
   * The attribute is plain (no namespace colon) so it stays selectable
   * everywhere.
   */
  _revealPieceHidden() {
    var _a;
    const baseEl = (_a = this.w.globals.dom) == null ? void 0 : _a.baseEl;
    if (!baseEl || typeof baseEl.querySelectorAll !== "function") return;
    baseEl.querySelectorAll("[data-piece-hidden]").forEach(reveal);
  }
  /** Stop the piece run, drop the overlay, and reveal anything still hidden. */
  _cancelPieces() {
    if (this._pieceCancel) {
      this._pieceCancel();
      this._pieceCancel = null;
    }
    const layer = this._pieceLayer;
    this._pieceLayer = null;
    layer == null ? void 0 : layer.remove();
    this._revealPieceHidden();
  }
  /**
   * Whether this environment can hit-test path geometry at all. Decided
   * before the ghost clone is taken, because a family whose cells are only
   * honest when probed (radial) must keep the fade rather than fall back to a
   * rectangular grid it cannot justify. jsdom answers no.
   * @returns {boolean}
   */
  _canProbePaths() {
    if (!Environment.isBrowser()) return false;
    const probe = BrowserAPIs.createElementNS(
      "http://www.w3.org/2000/svg",
      "path"
    );
    return !!probe && typeof /** @type {any} */
    probe.isPointInFill === "function";
  }
  /**
   * A per-band ink prober over a mark's path, for gridDivideShape: given a
   * major-axis band it measures where the mark actually has ink across the
   * minor axis, so a violin's cells follow its density outline, a boxPlot's
   * whisker rows collapse to slivers, and a wedge's rows stop at the wedge
   * instead of spanning the bounding box (which stamped a rectangle over the
   * mark at frame one).
   *
   * The probe path is mounted (hidden) inside the piece layer so its user
   * space is exactly the space the cells are laid out in. The stroke test
   * catches zero-area subpaths (a boxPlot's whisker line has no fill to
   * hit), and its width is what a whisker's slivers will measure.
   *
   * Returns null when the environment cannot hit-test path geometry (jsdom);
   * the caller then keeps the plain grid.
   *
   * @param {string} d - path data, in piece-layer coordinates
   * @param {{x:number,y:number,width:number,height:number}} bbox
   * @param {any} layer - the mounted piece layer
   * @returns {{ intervalsAt: (bandLo: number, bandHi: number, horizontal: boolean) => Array<[number, number]> | null, dispose: () => void } | null}
   */
  _makeExtentProber(d, bbox, layer) {
    const doc = layer.ownerDocument;
    const probe = doc.createElementNS("http://www.w3.org/2000/svg", "path");
    probe.setAttribute("d", d);
    probe.setAttribute("fill", "#000");
    probe.setAttribute("stroke", "#000");
    probe.setAttribute("stroke-width", "3");
    probe.setAttribute("visibility", "hidden");
    layer.appendChild(probe);
    const svg = probe.ownerSVGElement;
    if (typeof /** @type {any} */
    probe.isPointInFill !== "function" || !svg || typeof svg.createSVGPoint !== "function") {
      probe.remove();
      return null;
    }
    const pt2 = svg.createSVGPoint();
    const hit = (x2, y) => {
      pt2.x = x2;
      pt2.y = y;
      const p = (
        /** @type {any} */
        probe
      );
      return p.isPointInFill(pt2) || p.isPointInStroke(pt2);
    };
    const SCAN = 48;
    const intervalsAt = (bandLo, bandHi, horizontal) => {
      const lo = horizontal ? bbox.y : bbox.x;
      const hi = lo + (horizontal ? bbox.height : bbox.width);
      if (!(hi > lo)) return null;
      const at = (v, major) => horizontal ? hit(major, v) : hit(v, major);
      const majors = [
        bandLo + (bandHi - bandLo) * 0.1,
        (bandLo + bandHi) / 2,
        bandHi - (bandHi - bandLo) * 0.1
      ];
      const edge = (inside, outside, major) => {
        let a = outside;
        let b = inside;
        for (let it = 0; it < 6; it++) {
          const m = (a + b) / 2;
          if (at(m, major)) b = m;
          else a = m;
        }
        return (a + b) / 2;
      };
      const step = (hi - lo) / SCAN;
      const proof = new Array(SCAN + 1).fill(null);
      let any = false;
      for (const major of majors) {
        for (let s = 0; s <= SCAN; s++) {
          if (proof[s] !== null) continue;
          if (at(lo + s * step, major)) {
            proof[s] = major;
            any = true;
          }
        }
      }
      if (!any) return null;
      const out = [];
      let runStart = -1;
      for (let s = 0; s <= SCAN + 1; s++) {
        const inside = s <= SCAN && proof[s] !== null;
        if (inside && runStart < 0) runStart = s;
        if (!inside && runStart >= 0) {
          const last = s - 1;
          const major = (
            /** @type {number} */
            proof[runStart]
          );
          const left = runStart === 0 ? lo : edge(lo + runStart * step, lo + (runStart - 1) * step, major);
          const right = last === SCAN ? hi : edge(
            lo + last * step,
            lo + (last + 1) * step,
            /** @type {number} */
            proof[last]
          );
          if (right > left) out.push([left, right]);
          runStart = -1;
        }
      }
      return out.length ? out : null;
    };
    return {
      intervalsAt,
      dispose: () => {
        probe.remove();
      }
    };
  }
  /**
   * mark -> objects. Cut each captured mark into one cell per dot and fly
   * every cell to its dot, corners rounding off and fill blending on the way.
   * The real dots (rendered hidden by the unit chart, see usesPieceTakeover)
   * are revealed one by one as their piece lands, so the handoff is
   * geometrically exact and nothing ever fades.
   */
  _separatePieces() {
    var _a, _b;
    const snap = this._snapshot;
    const baseEl = (_a = this.w.globals.dom) == null ? void 0 : _a.baseEl;
    if (!snap || !baseEl) return this._revealPieceHidden();
    const byCluster = this._readUnitDots(baseEl, /* @__PURE__ */ new Map());
    let total = 0;
    byCluster.forEach((list) => {
      total += list.length;
    });
    if (total === 0 || total > PIECE_BUDGET) return this._revealPieceHidden();
    const layer = this._makePieceLayer();
    if (!layer) return this._revealPieceHidden();
    const pieces = [];
    const doc = layer.ownerDocument;
    const staged = doc.createDocumentFragment();
    const sourceFam = familyOf(snap.fromType);
    const shapedSource = sourceFam === "summary" || sourceFam === "radial";
    const memo = /* @__PURE__ */ new Map();
    const wrap = (_b = this.w.dom) == null ? void 0 : _b.elWrap;
    Array.from(byCluster.keys()).sort((a, b) => a - b).forEach((i) => {
      const dots = (
        /** @type {any[]} */
        byCluster.get(i)
      );
      const box = this.getInitialBBoxFor(i);
      const entry = snap.mapping.get(`${i}:0`);
      if (!box || !entry) {
        dots.forEach((d) => reveal(d.el));
        return;
      }
      const markFill = this._solidFill(entry.fill, i, dots[0].fill);
      const cells = this._cutMark(
        box,
        dots.length,
        shapedSource && this.getInitialPathFor(i, 0),
        layer
      );
      const ordered = sortByHilbert(dots, (d) => [d.x, d.y]);
      for (let k2 = 0; k2 < ordered.length; k2++) {
        const cell = cells[k2];
        const dot = ordered[k2];
        const el = doc.createElementNS("http://www.w3.org/2000/svg", "rect");
        el.setAttribute("data-i", String(i));
        el.setAttribute("data-key", dot.el.getAttribute("data-key"));
        el.setAttribute("x", String(cell.x));
        el.setAttribute("y", String(cell.y));
        el.setAttribute("width", String(cell.width));
        el.setAttribute("height", String(cell.height));
        el.setAttribute("rx", "0");
        el.setAttribute("fill", String(markFill));
        staged.appendChild(el);
        pieces.push({
          el,
          from: { x: cell.x, y: cell.y, width: cell.width, height: cell.height, rx: 0 },
          to: {
            x: dot.x - dot.r,
            y: dot.y - dot.r,
            width: dot.r * 2,
            height: dot.r * 2,
            rx: dot.r
          },
          fill: makeColorLerp(markFill, dot.fill, memo, wrap),
          fillEnd: dot.fill,
          delay: 0,
          meta: { dotEl: dot.el }
        });
      }
    });
    layer.appendChild(staged);
    if (!pieces.length) return this._cancelPieces();
    this._runPieces(pieces, (piece) => {
      reveal(piece.meta.dotEl);
      piece.el.remove();
    });
  }
  /**
   * The unit chart's dots, grouped by cluster index into `into`. Circles
   * carry cx/cy; square and image dots carry their top-left x/y.
   *
   * @param {any} baseEl
   * @param {Map<number, any[]>} into - each dot as {el, x, y, r, fill}
   */
  _readUnitDots(baseEl, into) {
    baseEl.querySelectorAll(".apexcharts-unit-area").forEach((dot) => {
      var _a;
      const i = parseInt((_a = dot.getAttribute("i")) != null ? _a : "", 10);
      if (isNaN(i)) return;
      const num = (a) => parseFloat(dot.getAttribute(a));
      const cx = dot.getAttribute("cx");
      const w = num("width") || 0;
      const h = num("height") || 0;
      const x2 = cx != null ? parseFloat(cx) : num("x") + w / 2;
      const y = cx != null ? num("cy") : num("y") + h / 2;
      const r = (cx != null ? num("r") : Math.max(w, h) / 2) || 3;
      if (!isFinite(x2) || !isFinite(y)) return;
      let list = into.get(i);
      if (!list) into.set(i, list = []);
      list.push({ el: dot, x: x2, y, r, fill: dot.getAttribute("fill") });
    });
    return into;
  }
  /**
   * objects -> mark. Each captured outgoing dot flies to one cell of the
   * incoming mark, squaring off and blending towards the mark's fill; the
   * mark itself (rendered hidden, see claimsTargetMark) is revealed the
   * moment its last piece lands and the mosaic is complete, which is also the
   * moment the seams disappear.
   */
  _combinePieces() {
    var _a, _b;
    const snap = this._snapshot;
    const baseEl = (_a = this.w.globals.dom) == null ? void 0 : _a.baseEl;
    if (!snap || !snap.sourceDots || !snap.keyOrder || !baseEl) {
      return this._revealPieceHidden();
    }
    const targets = this._collectTargetMarks(snap.toType);
    if (!targets.size) return this._revealPieceHidden();
    const { dx, dy } = this._oldToNew();
    const clusterIdx = Array.from(snap.sourceDots.keys()).sort((a, b) => a - b);
    const layer = this._makePieceLayer();
    if (!layer) return this._revealPieceHidden();
    const doc = layer.ownerDocument;
    const staged = doc.createDocumentFragment();
    const pieces = [];
    const targetFam = familyOf(snap.toType);
    const shapedTarget = targetFam === "summary" || targetFam === "radial";
    const memo = /* @__PURE__ */ new Map();
    const wrap = (_b = this.w.dom) == null ? void 0 : _b.elWrap;
    for (let k2 = 0; k2 < clusterIdx.length; k2++) {
      const dots = (
        /** @type {any[]} */
        snap.sourceDots.get(clusterIdx[k2])
      );
      const key = snap.keyOrder[clusterIdx[k2]];
      const target = (
        /** @type {any} */
        key ? targets.get(key) : null
      );
      const d = target && this._markD(target);
      const b = d && this._pathBBox(d);
      if (!b || !dots || !dots.length) {
        if (target) target.els.forEach(reveal);
        continue;
      }
      const bbox = { x: b.minX, y: b.minY, width: b.maxX - b.minX, height: b.maxY - b.minY };
      const markFill = this._solidFill(target.fill, target.realIndex, dots[0].fill);
      const cells = this._cutMark(bbox, dots.length, shapedTarget && d, layer);
      const ordered = sortByHilbert(dots, (d2) => [d2.x, d2.y]);
      const markState = {
        remaining: ordered.length,
        els: target.els,
        g: staged.appendChild(doc.createElementNS("http://www.w3.org/2000/svg", "g"))
      };
      for (let m = 0; m < ordered.length; m++) {
        const dot = ordered[m];
        const cell = cells[m];
        const el = doc.createElementNS("http://www.w3.org/2000/svg", "rect");
        const fx = dot.x + dx - dot.r;
        const fy = dot.y + dy - dot.r;
        el.setAttribute("data-key", key);
        el.setAttribute("x", String(fx));
        el.setAttribute("y", String(fy));
        el.setAttribute("width", String(dot.r * 2));
        el.setAttribute("height", String(dot.r * 2));
        el.setAttribute("rx", String(dot.r));
        el.setAttribute("fill", String(dot.fill || markFill));
        markState.g.appendChild(el);
        pieces.push({
          el,
          from: { x: fx, y: fy, width: dot.r * 2, height: dot.r * 2, rx: dot.r },
          to: { x: cell.x, y: cell.y, width: cell.width, height: cell.height, rx: 0 },
          fill: makeColorLerp(dot.fill, markFill, memo, wrap),
          fillEnd: String(markFill),
          delay: 0,
          meta: { markState }
        });
      }
    }
    layer.appendChild(staged);
    if (!pieces.length) return this._cancelPieces();
    this._runPieces(pieces, (piece) => {
      const state = piece.meta.markState;
      state.remaining--;
      if (state.remaining === 0) {
        state.els.forEach(reveal);
        state.g.remove();
      }
    });
  }
  /**
   * A mark's fill as a solid colour. A gradient arrives as url(#...); the
   * series colour is the honest solid stand-in.
   * @param {string|null|undefined} fill
   * @param {number} i series index
   * @param {string|null} fallback
   */
  _solidFill(fill, i, fallback) {
    var _a;
    return fill && fill.indexOf("url(") !== 0 ? fill : ((_a = this.w.globals.colors) == null ? void 0 : _a[i]) || fallback;
  }
  /**
   * Cut a mark's box into `n` cells in Hilbert order, the order its pieces
   * pair with the dots in. A shaped mark (violin, boxPlot, arc: pass its `d`)
   * is cut along its measured ink, a bar along its box.
   * @param {{x: number, y: number, width: number, height: number}} box
   * @param {number} n
   * @param {string|false|null} d
   * @param {any} layer
   */
  _cutMark(box, n, d, layer) {
    const prober = d ? this._makeExtentProber(d, box, layer) : null;
    const cells = prober ? gridDivideShape(box, n, prober.intervalsAt) : gridDivideRect(box, n);
    if (prober) prober.dispose();
    return sortByHilbert(cells, (c) => [c.x + c.width / 2, c.y + c.height / 2]);
  }
  /**
   * A collected target mark's final geometry as one path: the radial `d` it
   * carries, else every path that makes it up, joined.
   * @param {{ d?: string, els: any[] }} target
   * @returns {string}
   */
  _markD(target) {
    return target.d || target.els.map(
      (p) => p.getAttribute("pathTo") || p.getAttribute("d")
    ).filter(Boolean).join(" ");
  }
  /**
   * Stagger and start a piece run. Delays sweep the (already spatially
   * sorted) list front to back, and the last piece still lands within the
   * configured morph speed.
   *
   * @param {import('./MorphPieces').Piece[]} pieces
   * @param {(piece: import('./MorphPieces').Piece) => void} onPieceDone
   */
  _runPieces(pieces, onPieceDone) {
    var _a, _b;
    const speed = this.getSpeed();
    const stagger = Math.min(PIECE_STAGGER_MAX, speed * 0.35);
    const flight = Math.max(180, speed - stagger);
    for (let k2 = 0; k2 < pieces.length; k2++) {
      pieces[k2].delay = pieces.length > 1 ? k2 / (pieces.length - 1) * stagger : 0;
    }
    const anim = this.w.config.chart.animations;
    this._pieceCancel = runPieceTween({
      pieces,
      duration: flight,
      // The update easing the rest of the morph rides (morphEasing).
      ease: resolveEasing((_b = (_a = anim.dynamicAnimation) == null ? void 0 : _a.easing) != null ? _b : anim.easing),
      onPieceDone,
      // destroy() mid-flight: stop writing to the detached pieces.
      alive: () => !this.w.globals.isDestroyed,
      onAllDone: () => {
        this._pieceCancel = null;
        this._cancelPieces();
      }
    });
  }
  /**
   * The incoming chart's marks, read live: every `path[pathTo]` grouped into
   * one mark per (realIndex, j); _markD reads its final geometry. Bar marks
   * are one path each; summary marks (boxPlot, violin) may be several,
   * walked exactly like the capture branch walks the outgoing ones.
   *
   * @param {string} toType
   * @returns {Map<string, { realIndex: number, fill: string|null, els: any[], d?: string }>}
   */
  _collectTargetMarks(toType) {
    var _a;
    const baseEl = (_a = this.w.globals.dom) == null ? void 0 : _a.baseEl;
    const out = /* @__PURE__ */ new Map();
    if (!baseEl) return out;
    const fam = familyOf(toType);
    if (fam === "radial") {
      baseEl.querySelectorAll(".apexcharts-pie-series .apexcharts-pie-area").forEach((p, i) => {
        const d = p.getAttribute("data:pathFinal") || p.getAttribute("d");
        if (d && d.trim()) {
          out.set(`${i}:0`, { realIndex: i, d, fill: p.getAttribute("fill"), els: [p] });
        }
      });
      return out;
    }
    const wrapClass = fam === "summary" ? `.apexcharts-${toType}-series` : ".apexcharts-bar-series";
    baseEl.querySelectorAll(`${wrapClass} .apexcharts-series`).forEach((group) => {
      var _a2;
      const realIndex = parseInt((_a2 = group.getAttribute("data:realIndex")) != null ? _a2 : "0", 10) || 0;
      let order = 0;
      group.querySelectorAll("path[pathTo]:not(.apexcharts-highlight-part)").forEach((p) => {
        var _a3;
        const d = p.getAttribute("pathTo") || p.getAttribute("d");
        if (!d || !d.trim()) return;
        const jAttr = parseInt((_a3 = p.getAttribute("j")) != null ? _a3 : "", 10);
        const j = isNaN(jAttr) ? order++ : jAttr;
        const key = `${realIndex}:${j}`;
        const prev = out.get(key);
        if (prev) prev.els.push(p);
        else out.set(key, { realIndex, fill: p.getAttribute("fill"), els: [p] });
      });
    });
    return out;
  }
  /**
   * Walk the outgoing chart's DOM and collect path `d` strings keyed by
   * (realIndex, j). The selectors are scoped to the chart family — bar
   * elements have `pathTo` set; pie/radial elements use their final `d`.
   *
   * @param {string} fromType
   * @returns {{ marks: Array<{ realIndex: number, j: number, d: string, fill: string|null, key?: string|null }>, branches: Array<{ key: string, d: string, fill: string|null }>, unitDots: Map<number, Array<{x:number,y:number,r:number,fill:string|null}>> }}
   */
  _captureFromDOM(fromType) {
    var _a;
    const baseEl = (_a = this.w.globals.dom) == null ? void 0 : _a.baseEl;
    if (!baseEl) return { marks: [], branches: [], unitDots: /* @__PURE__ */ new Map() };
    const captured = [];
    const branches = [];
    const unitDots = /* @__PURE__ */ new Map();
    const fam = familyOf(fromType);
    if (fam === "bar") {
      const seriesNodes = baseEl.querySelectorAll(
        ".apexcharts-bar-series .apexcharts-series"
      );
      seriesNodes.forEach((seriesNode) => {
        var _a2;
        const realIndex = parseInt(
          (_a2 = seriesNode.getAttribute("data:realIndex")) != null ? _a2 : "0",
          10
        );
        const paths = seriesNode.querySelectorAll(
          "path[pathTo]:not(.apexcharts-highlight-part)"
        );
        paths.forEach((p, j) => {
          const d = p.getAttribute("d") || p.getAttribute("pathTo");
          if (!d) return;
          captured.push({
            realIndex,
            j,
            d,
            fill: p.getAttribute("fill")
          });
        });
      });
    } else if (fam === "summary") {
      const byMark = /* @__PURE__ */ new Map();
      baseEl.querySelectorAll(`.apexcharts-${fromType}-area`).forEach((p) => {
        var _a2, _b;
        const j = parseInt((_a2 = p.getAttribute("j")) != null ? _a2 : "", 10);
        if (isNaN(j)) return;
        const d = p.getAttribute("d") || p.getAttribute("pathTo");
        if (!d || !d.trim()) return;
        const group = typeof p.closest === "function" ? p.closest(".apexcharts-series") : null;
        const realIndex = parseInt((_b = group == null ? void 0 : group.getAttribute("data:realIndex")) != null ? _b : "0", 10) || 0;
        const key = `${realIndex}:${j}`;
        const prev = byMark.get(key);
        if (prev) prev.d += ` ${d}`;
        else byMark.set(key, { realIndex, j, d, fill: p.getAttribute("fill") });
      });
      Array.from(byMark.values()).sort((a, b) => a.realIndex - b.realIndex || a.j - b.j).forEach((m) => captured.push(m));
    } else if (fam === "partition") {
      if (fromType === "treemap") {
        const rectPath = (el) => {
          var _a2, _b, _c, _d;
          const x2 = parseFloat((_a2 = el.getAttribute("x")) != null ? _a2 : "");
          const y = parseFloat((_b = el.getAttribute("y")) != null ? _b : "");
          const width = parseFloat((_c = el.getAttribute("width")) != null ? _c : "");
          const height = parseFloat((_d = el.getAttribute("height")) != null ? _d : "");
          if (![x2, y, width, height].every((v) => isFinite(v))) return null;
          return `M ${x2} ${y} L ${x2 + width} ${y} L ${x2 + width} ${y + height} L ${x2} ${y + height} Z`;
        };
        const tiles = baseEl.querySelectorAll(".apexcharts-treemap-rect");
        tiles.forEach((t) => {
          var _a2, _b;
          const d = rectPath(t);
          if (!d) return;
          captured.push({
            realIndex: parseInt((_a2 = t.getAttribute("i")) != null ? _a2 : "0", 10) || 0,
            j: parseInt((_b = t.getAttribute("j")) != null ? _b : "0", 10) || 0,
            d,
            fill: t.getAttribute("fill"),
            key: t.getAttribute("data:key") || null
          });
        });
        const containers = baseEl.querySelectorAll(
          ".apexcharts-treemap-parent-rect"
        );
        containers.forEach((c) => {
          const d = rectPath(c);
          const key = c.getAttribute("data:key");
          if (!d || !key) return;
          branches.push({ key, d, fill: c.getAttribute("fill") });
        });
      } else {
        const arcs = baseEl.querySelectorAll(".apexcharts-sunburst-arc");
        const leaves = [];
        arcs.forEach((a) => {
          if (a.getAttribute("data:leaf") === "true") leaves.push(a);
        });
        const source = leaves.length ? leaves : Array.from(arcs);
        source.forEach((a, i) => {
          const d = a.getAttribute("d");
          if (!d || !d.trim()) return;
          captured.push({
            realIndex: i,
            j: 0,
            d,
            fill: a.getAttribute("fill"),
            key: a.getAttribute("data:key") || null
          });
        });
        arcs.forEach((a) => {
          if (a.getAttribute("data:leaf") === "true") return;
          const d = a.getAttribute("d");
          const key = a.getAttribute("data:key");
          if (!d || !d.trim() || !key) return;
          branches.push({ key, d, fill: a.getAttribute("fill") });
        });
      }
    } else if (fam === "unit") {
      this._readUnitDots(baseEl, unitDots);
      Array.from(unitDots.keys()).sort((a, b) => a - b).forEach((i) => {
        const list = (
          /** @type {any[]} */
          unitDots.get(i)
        );
        const xs = list.map((d) => d.x);
        const ys = list.map((d) => d.y);
        const pad = 2;
        const x1 = Math.min(...xs) - pad;
        const y1 = Math.min(...ys) - pad;
        const x2 = Math.max(...xs) + pad;
        const y2 = Math.max(...ys) + pad;
        captured.push({
          realIndex: i,
          j: 0,
          d: `M ${x1} ${y1} L ${x2} ${y1} L ${x2} ${y2} L ${x1} ${y2} Z`,
          fill: list[0].fill
        });
      });
    } else if (fam === "radial") {
      if (fromType === "radialBar" || fromType === "gauge") {
        const cg = this.w.globals.circleGeometry;
        const centerX = cg ? cg.cx : this.w.layout.gridWidth / 2;
        const centerY = cg ? cg.cy : this.w.layout.gridHeight / 2;
        const rings = baseEl.querySelectorAll(
          ".apexcharts-radial-series .apexcharts-radialbar-area"
        );
        rings.forEach((p) => {
          var _a2;
          const parent = (
            /** @type {Element|null} */
            p.parentElement
          );
          const realIndex = parseInt(
            (_a2 = parent == null ? void 0 : parent.getAttribute("data:realIndex")) != null ? _a2 : "0",
            10
          );
          const rawD = p.getAttribute("d");
          if (!rawD) return;
          const strokeWidth = parseFloat(p.getAttribute("stroke-width") || "0");
          const d = strokeWidth > 1 ? this._radialArcToFilledSegment(
            rawD,
            strokeWidth,
            centerX,
            centerY
          ) || rawD : rawD;
          captured.push({
            realIndex,
            j: 0,
            d,
            fill: p.getAttribute("stroke")
          });
        });
      } else {
        const slices = baseEl.querySelectorAll(
          ".apexcharts-pie-series .apexcharts-pie-area"
        );
        slices.forEach(
          (p, i) => {
            const d = p.getAttribute("d");
            if (!d) return;
            captured.push({
              realIndex: i,
              j: 0,
              d,
              fill: p.getAttribute("fill")
            });
          }
        );
      }
    }
    return { marks: captured, branches, unitDots };
  }
  /**
   * Convert a radialBar's stroked open-arc `d` ("M x1 y1 A r r 0 large sweep
   * x2 y2") into a closed donut-segment polygon whose FILLED rendering
   * visually matches the original stroked arc, needed because the morph
   * target (pie/donut/polarArea) renders by fill, not stroke. Returns null
   * if the input doesn't match the expected M-then-A shape.
   *
   * @param {string} rawD
   * @param {number} strokeWidth
   * @param {number} centerX
   * @param {number} centerY
   * @returns {string | null}
   */
  _radialArcToFilledSegment(rawD, strokeWidth, centerX, centerY) {
    const m = rawD.match(
      /M\s*(-?[\d.]+)\s+(-?[\d.]+)\s+A\s*(-?[\d.]+)\s+(?:-?[\d.]+)\s+(?:-?[\d.]+)\s+(\d)\s+(\d)\s+(-?[\d.]+)\s+(-?[\d.]+)/
    );
    if (!m) return null;
    const r = parseFloat(m[3]);
    if (!isFinite(r) || r <= 0) return null;
    const angle = (x2, y) => Math.atan2(+x2 - centerX, centerY - +y) * 180 / Math.PI;
    const a1 = angle(m[1], m[2]);
    const span = ((angle(m[6], m[7]) - a1) % 360 + 360) % 360;
    return this.buildRingSegmentPath(
      centerX,
      centerY,
      r,
      strokeWidth,
      a1,
      a1 + (+m[5] ? span : span - 360)
    );
  }
  /**
   * Build a closed donut-segment path for the given polar arc geometry. Used
   * by Radial.drawArcs when morphing FROM a filled wedge (pie/donut/polarArea)
   * TO a radialBar arc: the final radialBar is rendered as a stroked open arc,
   * but during the morph we tween d toward this closed-segment form (which
   * looks identical to the stroked arc when filled with the same color) so
   * the in-between frames remain visually consistent filled shapes rather
   * than a thick-outlined wedge.
   *
   * @param {number} centerX
   * @param {number} centerY
   * @param {number} ringRadius - centerline radius of the radialBar ring
   * @param {number} strokeWidth - the ring's stroke thickness
   * @param {number} startAngleDeg - in degrees, 0° = top (12 o'clock)
   * @param {number} endAngleDeg
   * @returns {string}
   */
  buildRingSegmentPath(centerX, centerY, ringRadius, strokeWidth, startAngleDeg, endAngleDeg) {
    const halfStroke = strokeWidth / 2;
    const rOuter = ringRadius + halfStroke;
    const rInner = Math.max(0, ringRadius - halfStroke);
    const sRad = (startAngleDeg - 90) * Math.PI / 180;
    const eRad = (endAngleDeg - 90) * Math.PI / 180;
    const oStart = {
      x: centerX + rOuter * Math.cos(sRad),
      y: centerY + rOuter * Math.sin(sRad)
    };
    const oEnd = {
      x: centerX + rOuter * Math.cos(eRad),
      y: centerY + rOuter * Math.sin(eRad)
    };
    const iStart = {
      x: centerX + rInner * Math.cos(sRad),
      y: centerY + rInner * Math.sin(sRad)
    };
    const iEnd = {
      x: centerX + rInner * Math.cos(eRad),
      y: centerY + rInner * Math.sin(eRad)
    };
    const sweep = endAngleDeg > startAngleDeg ? 1 : 0;
    const large = Math.abs(endAngleDeg - startAngleDeg) > 180 ? 1 : 0;
    return `M ${oStart.x} ${oStart.y} A ${rOuter} ${rOuter} 0 ${large} ${sweep} ${oEnd.x} ${oEnd.y} L ${iEnd.x} ${iEnd.y} A ${rInner} ${rInner} 0 ${large} ${1 - sweep} ${iStart.x} ${iStart.y} Z`;
  }
  /**
   * @returns {string | null} the chart-type the active snapshot was captured
   *   from, or null when no morph is in flight.
   */
  getFromType() {
    return this._snapshot ? this._snapshot.fromType : null;
  }
  /**
   * Build a (targetKey → captured) map. The targetKey matches the lookup
   * pattern each chart-type renderer uses when it asks
   * `getInitialPathFor(realIndex, j)`.
   *
   * Strategy: flatten the captured items into a linear sequence (matching the
   * source chart's natural DOM iteration order: series-then-point for bar,
   * ring-by-ring for radial), then walk the target's iteration positions in
   * the same order and pair them up 1:1. This handles every supported shape
   * without per-pair branching:
   *
   *   - bar (1 series, N pts) ↔ radial-family (N items)  → linear[k] ↔ k
   *   - bar (M series, 1 pt)  ↔ radial-family (M items)  → linear[k] ↔ k
   *   - radial-family (N items) ↔ bar (any matching shape) → linear[k] ↔ flat target
   *   - radial-family ↔ radial-family                    → linear[k] ↔ k
   *
   * @param {Array<{ realIndex: number, j: number, d: string, fill: string|null, key?: string|null }>} captured
   * @param {string} _fromType
   * @param {string} toType
   * @param {any} newSeries - the series array being passed to the new chart;
   *   used only to derive the bar target's (realIndex, j) iteration positions.
   * @param {Array<{ key: string, d: string, fill: string|null }>} [branches]
   *   non-leaf marks, for the key-based partition pairing.
   */
  _buildMapping(captured, _fromType, toType, newSeries, branches) {
    const map = /* @__PURE__ */ new Map();
    const tf = familyOf(toType);
    const flat = captured.slice().sort((a, b) => a.realIndex - b.realIndex || a.j - b.j);
    if (tf === "partition" && branches && branches.length) {
      const keyedMarks = flat.filter((c) => c.key);
      if (keyedMarks.length === flat.length) {
        keyedMarks.forEach((c) => {
          map.set(`key:${c.key}`, { d: c.d, fill: c.fill });
        });
        branches.forEach((br) => {
          map.set(`key:${br.key}`, { d: br.d, fill: br.fill });
        });
      }
    }
    const fromUnit = familyOf(_fromType) === "unit";
    if (tf === "radial" || tf === "unit" || tf === "partition") {
      flat.forEach((c, i) => {
        map.set(`${fromUnit ? c.realIndex : i}:0`, { d: c.d, fill: c.fill });
      });
      return map;
    }
    if (tf === "bar" || tf === "summary") {
      const keys = this._targetKeys(tf, newSeries);
      flat.forEach((c, i) => {
        const key = keys[fromUnit ? c.realIndex : i];
        if (key) map.set(key, { d: c.d, fill: c.fill });
      });
    }
    return map;
  }
  /**
   * The incoming chart's mark keys `${realIndex}:${j}`, in draw order. A
   * radial chart draws one slice per value, and the single-series object
   * form `[{ data: [...] }]` expands to one slice per datum. A bar chart
   * (boxPlot and violin render through it) draws one mark per datum of each
   * series.
   *
   * @param {string|null} tf - the incoming family
   * @param {any} newSeries
   * @returns {string[]}
   */
  _targetKeys(tf, newSeries) {
    var _a;
    const keys = [];
    const series = Array.isArray(newSeries) ? newSeries : [];
    if (tf === "radial") {
      const n = series.length === 1 && Array.isArray((_a = series[0]) == null ? void 0 : _a.data) ? series[0].data.length : series.length;
      for (let i = 0; i < n; i++) keys.push(`${i}:0`);
    } else {
      series.forEach((s, si) => {
        const data = s && Array.isArray(s.data) ? s.data : [];
        for (let j = 0; j < data.length; j++) keys.push(`${si}:${j}`);
      });
    }
    return keys;
  }
  isActive() {
    return this._snapshot !== null;
  }
  /**
   * @param {number|string} realIndex
   * @param {number|string} j
   * @returns {string | null}
   */
  getInitialPathFor(realIndex, j) {
    if (!this._snapshot) return null;
    const entry = this._snapshot.mapping.get(`${realIndex}:${j}`);
    if (!entry) return null;
    const { k: k2, dx, dy } = this._oldToNew();
    return k2 === 1 && dx === 0 && dy === 0 ? entry.d : mapPathAffine(entry.d, k2, dx, k2, dy, k2);
  }
  /**
   * The map from the captured marks' space to the new chart's plot space:
   * scaled by `k`, then shifted by (dx, dy). The shift is the plot-origin
   * move; `k` and the rest of the shift are a circle still being re-centred
   * and scaled when the morph began (see captureBeforeDestroy).
   * @returns {{k: number, dx: number, dy: number}}
   */
  _oldToNew() {
    var _a, _b, _c;
    const o = (
      /** @type {NonNullable<typeof this._snapshot>} */
      this._snapshot.oldLayout
    );
    return {
      k: (_a = o.scale) != null ? _a : 1,
      dx: o.translateX + ((_b = o.shiftX) != null ? _b : 0) - (this.w.layout.translateX || 0),
      dy: o.translateY + ((_c = o.shiftY) != null ? _c : 0) - (this.w.layout.translateY || 0)
    };
  }
  /**
   * The centre point (in the NEW chart's screen space) of the captured shape
   * for cluster `i`. Kept for callers that only need a point; the unit renderer
   * uses getInitialBBoxFor so its dots fill the shape rather than stack on a
   * single point.
   * @param {number} i
   * @returns {{ x: number, y: number } | null}
   */
  getInitialCenterFor(i) {
    const box = this.getInitialBBoxFor(i);
    if (!box) return null;
    return { x: box.x + box.width / 2, y: box.y + box.height / 2 };
  }
  /**
   * The `k`-th captured path in draw order, already shifted into the NEW
   * chart's coordinate space.
   *
   * For marks that pair up by position rather than by a (series, point) grid:
   * a treemap's tiles and a sunburst's leaves are each one mark per row, laid
   * out in the same reading order, so the k-th of one becomes the k-th of the
   * other.
   *
   * @param {number} k
   * @returns {string | null}
   */
  getInitialPathAt(k2) {
    return this.getInitialPathFor(k2, 0);
  }
  /**
   * The captured shape for a branch identity (charts/common/Hierarchy.morphKey),
   * or null when the outgoing chart had no mark for that branch.
   *
   * This is what lets a partition morph pair at every level: a sector, an
   * industry and a company each find the arc or tile that stood for the same
   * branch, instead of leaves pairing by draw order while the containers pop.
   *
   * @param {string} key
   * @returns {string | null}
   */
  getInitialPathForKey(key) {
    if (!this._snapshot || !key) return null;
    return this.getInitialPathFor("key", key);
  }
  /** True when the active snapshot can pair by branch key. */
  hasKeyedMarks() {
    if (!this._snapshot) return false;
    for (const k2 of this._snapshot.mapping.keys()) {
      if (typeof k2 === "string" && k2.startsWith("key:")) return true;
    }
    return false;
  }
  /**
   * Where the `j`-th of `n` objects in cluster `i` starts, INSIDE the shape it
   * came out of.
   *
   * An aggregate mark stands for a quantity, and its extent is that quantity: a
   * bar of height h representing n units gives its k-th unit the height
   * fraction (k + 0.5)/n. So a bar does not spray its dots from a single point,
   * it comes apart along its own length, bottom-up, and each dot leaves from
   * the part of the bar that was standing for it. The reverse direction reads
   * the same geometry, so explode and collapse are inverses.
   *
   * The distribution follows the captured shape's LONGER axis, which is what
   * makes one function serve both marks: a bar's box is tall and thin, so the
   * dots leave in a column; a wedge's box is squat, so they leave in a row
   * across it.
   *
   * @param {number} i - cluster index
   * @param {number} j - the object's rank within its cluster
   * @param {number} n - objects in the cluster
   * @returns {{ x: number, y: number } | null}
   */
  getInitialSlotFor(i, j, n) {
    const box = this.getInitialBBoxFor(i);
    if (!box) return null;
    const cx = box.x + box.width / 2;
    const cy = box.y + box.height / 2;
    if (!(n > 1) || !(j >= 0)) return { x: cx, y: cy };
    const t = (Math.min(j, n - 1) + 0.5) / n;
    if (box.height >= box.width) {
      return { x: cx, y: box.y + box.height * (1 - t) };
    }
    return { x: box.x + box.width * t, y: cy };
  }
  /**
   * The bounding box (in the NEW chart's screen space) of the captured shape
   * for cluster `i`. `getInitialSlotFor` distributes a cluster's objects across
   * this box as their start positions, so a tall bar visibly breaks apart into
   * a tall column of dots that then swarm into the cluster.
   * @param {number} i
   * @returns {{ x: number, y: number, width: number, height: number } | null}
   */
  getInitialBBoxFor(i) {
    if (!this._snapshot) return null;
    const entry = this._snapshot.mapping.get(`${i}:0`);
    if (!entry) return null;
    const box = entry.box || (entry.box = this._pathBBox(entry.d));
    if (!box) return null;
    const { k: k2, dx, dy } = this._oldToNew();
    return {
      x: box.minX * k2 + dx,
      y: box.minY * k2 + dy,
      width: (box.maxX - box.minX) * k2,
      height: (box.maxY - box.minY) * k2
    };
  }
  /**
   * Bounding box of an absolute-command SVG path `d`. Good enough as the burst
   * footprint (we only need where the shape sat, not exact geometry).
   * @param {string} d
   * @returns {{ minX:number, minY:number, maxX:number, maxY:number } | null}
   */
  _pathBBox(d) {
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    let px = 0;
    let py = 0;
    let sx = 0;
    let sy = 0;
    const add = (x2, y) => {
      if (!isFinite(x2) || !isFinite(y)) return;
      if (x2 < minX) minX = x2;
      if (x2 > maxX) maxX = x2;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    };
    parsePath(d).forEach(
      /** @param {any[]} c */
      (c) => {
        const cmd = c[0];
        if (cmd === "Z") {
          px = sx;
          py = sy;
          return;
        }
        const n = c.length;
        const x2 = cmd === "H" ? c[1] : cmd === "V" ? px : c[n - 2];
        const y = cmd === "H" ? py : cmd === "V" ? c[1] : c[n - 1];
        if (cmd === "A") {
          if (c[1]) {
            const hx = (px - x2) / 2;
            const hy = (py - y) / 2;
            const f = (c[4] === c[5] ? -1 : 1) * Math.sqrt(Math.max(0, c[1] * c[1] / (hx * hx + hy * hy) - 1));
            const cx = px - hx + f * hy;
            const cy = py - hy - f * hx;
            const r = Math.hypot(px - cx, py - cy);
            const a0 = Math.atan2(py - cy, px - cx);
            const TAU = 2 * Math.PI;
            let sweep = Math.atan2(y - cy, x2 - cx) - a0;
            if (c[5] && sweep < 0) sweep += TAU;
            else if (!c[5] && sweep > 0) sweep -= TAU;
            for (let a = 0; a < TAU; a += Math.PI / 2) {
              const t = ((sweep > 0 ? a - a0 : a0 - a) % TAU + TAU) % TAU;
              if (t <= Math.abs(sweep)) add(cx + r * Math.cos(a), cy + r * Math.sin(a));
            }
          }
        } else if (cmd !== "H" && cmd !== "V") {
          for (let k2 = 1; k2 + 1 < n; k2 += 2) add(c[k2], c[k2 + 1]);
        }
        add(x2, y);
        px = x2;
        py = y;
        if (cmd === "M") {
          sx = x2;
          sy = y;
        }
      }
    );
    return minX > maxX ? null : { minX, minY, maxX, maxY };
  }
  /** @returns {number} */
  getSpeed() {
    const animCfg = this.w.config.chart.animations;
    return animCfg.chartTypeMorph && animCfg.chartTypeMorph.speed || animCfg.speed || 600;
  }
  /**
   * Fade newly-mounted axes / grid / legend / titles from opacity 0 → 1 in
   * parallel with the morph. Without this the chart's chrome would pop in
   * abruptly while the series elements are still mid-tween, which reads as a
   * jarring layout shift.
   */
  applyChromeFade() {
    var _a;
    if (!this._snapshot || !Environment.isBrowser()) return;
    this._shown = true;
    const baseEl = (_a = this.w.globals.dom) == null ? void 0 : _a.baseEl;
    if (!baseEl || this._snapshot.resume) return;
    if (this._snapshot.pieceOut) this._separatePieces();
    else if (this._snapshot.pieceIn) this._combinePieces();
    else this._mountGhost();
    const speed = this.getSpeed();
    const chrome = Array.from(
      baseEl.querySelectorAll(CHROME_SELECTORS.join())
    ).filter((el) => el.style);
    const set = (opacity, transition) => chrome.forEach((el) => {
      el.style.opacity = opacity;
      if (transition != null) el.style.transition = transition;
    });
    set("0", `opacity ${speed}ms ease-out`);
    const dead = () => this.w.globals.isDestroyed;
    BrowserAPIs.requestAnimationFrame(() => dead() || set("1"));
    setTimeout(() => dead() || set("", ""), speed + 80);
    const snap = this._snapshot;
    setTimeout(() => {
      if (!dead() && (!this._snapshot || this._snapshot === snap)) this.cleanup();
    }, speed + 100);
  }
  /**
   * A render after the one a morph was captured for (an update while the
   * morph is still finishing, or just after) must not start its marks from
   * the old chart's shapes again: it starts from the screen, as any update
   * does. The morph's pieces go with it, as the new render replaces what
   * they were leaving over, but where they are is handed on first: a piece
   * flying to a dot becomes that dot's previous slot, so the unit chart's
   * own keyed update carries it on, and the tiles of a mosaic still
   * assembling become its mark's start shape, their bounding box, through
   * the morph's snapshot, kept for that one render. A ghost already fading
   * is left to finish its own fade (its timer removes it) rather than vanish
   * mid-way. A no-op until that render has mounted, so a second update in
   * the same tick still morphs.
   */
  retire() {
    const snap = this._snapshot;
    if (!snap || !this._shown) return;
    const layer = this._pieceLayer;
    this.ctx._unitPieces = snap.pieceOut && layer;
    const mapping = /* @__PURE__ */ new Map();
    layer == null ? void 0 : layer.querySelectorAll("g").forEach((g) => {
      const r = g.firstChild && g.getBBox();
      if (r) {
        mapping.set(g.firstChild.getAttribute("data-key"), {
          d: `M${r.x} ${r.y}H${r.x + r.width}V${r.y + r.height}H${r.x}Z`
        });
      }
    });
    this.cleanup(true);
    if (!mapping.size) return;
    this._collectTargetMarks(snap.toType).forEach((t, k2) => {
      if (!mapping.has(k2)) mapping.set(k2, { d: this._markD(t) });
    });
    this.w.globals.previousPaths = [];
    this._snapshot = Object.assign(snap, {
      mapping,
      pieceIn: false,
      resume: true,
      oldLayout: __spreadValues({}, this.w.layout)
    });
    BrowserAPIs.requestAnimationFrame(() => {
      if (this._snapshot === snap) this._shown = true;
    });
  }
  /** @param {boolean} [keepGhost] leave a mounted ghost to its own timer */
  cleanup(keepGhost) {
    this._snapshot = null;
    this._shown = false;
    if (!keepGhost) this._removeGhost();
    this._cancelPieces();
  }
}
_core__default.registerFeatures({ morphTypeChange: MorphTypeChange });
const REGISTRY_KEY = "__apexcharts_plugins__";
function getRegistry() {
  const g = (
    /** @type {any} */
    globalThis
  );
  if (!g[REGISTRY_KEY]) g[REGISTRY_KEY] = {};
  return g[REGISTRY_KEY];
}
function getPlugin(name) {
  return getRegistry()[name] || null;
}
function isDashPattern(v) {
  if (typeof v === "number") return isFinite(v);
  if (typeof v === "string") {
    const s = v.trim();
    return s === "none" || /^\d*\.?\d+(px)?([\s,]+\d*\.?\d+(px)?)*$/i.test(s);
  }
  return Array.isArray(v) && v.every((n) => typeof n === "number" && isFinite(n));
}
const CLAIMABLE = Object.freeze({
  // One dash value per series: a number, an SVG dash list string
  // ('8 3 2 3') or an array of lengths.
  "stroke.dashArray": Object.freeze({
    type: "dash pattern",
    accepts: isDashPattern
  }),
  "dataLabels.enabledOnSeries": Object.freeze({ type: "boolean" })
});
function store$1(w) {
  if (!w.weaveClaims) w.weaveClaims = { byOption: /* @__PURE__ */ new Map() };
  return w.weaveClaims;
}
function claimsFor(w, option) {
  const s = store$1(w);
  if (!s.byOption.has(option)) s.byOption.set(option, []);
  return s.byOption.get(option);
}
function normaliseEntries(option, entries) {
  const spec = (
    /** @type {Record<string, {type: string, accepts?: (v: any) => boolean}>} */
    CLAIMABLE[option]
  );
  const out = [];
  for (const entry of Array.isArray(entries) ? entries : []) {
    if (!entry || typeof entry.series !== "string" && typeof entry.series !== "number") {
      console.warn(
        `[apexcharts] claim on "${option}": each entry needs a series name or index.`
      );
      continue;
    }
    if (spec.accepts ? !spec.accepts(entry.value) : typeof entry.value !== spec.type) {
      console.warn(
        `[apexcharts] claim on "${option}": expected a ${spec.type} for series ${String(
          entry.series
        )}, got ${typeof entry.value}.`
      );
      continue;
    }
    out.push({ series: entry.series, value: entry.value });
  }
  return out;
}
function addClaim(w, owner, option, entries) {
  if (!Object.prototype.hasOwnProperty.call(CLAIMABLE, option)) {
    console.warn(
      `[apexcharts] "${option}" is not a claimable option. Claimable: ${Object.keys(
        CLAIMABLE
      ).join(", ")}.`
    );
    return null;
  }
  const record = { owner, option, entries: normaliseEntries(option, entries) };
  claimsFor(w, option).push(record);
  return record;
}
function releaseClaim(w, record) {
  if (!w.weaveClaims || !record) return;
  const list = w.weaveClaims.byOption.get(record.option);
  if (!list) return;
  const at = list.indexOf(record);
  if (at > -1) list.splice(at, 1);
}
function releaseOwner(w, owner) {
  if (!w.weaveClaims) return false;
  let released = false;
  for (const [option, list] of w.weaveClaims.byOption) {
    const kept = list.filter((c) => c.owner !== owner);
    if (kept.length !== list.length) {
      w.weaveClaims.byOption.set(option, kept);
      released = true;
    }
  }
  return released;
}
const ANNOTATION_TYPES = ["xaxis", "yaxis", "points", "texts", "images"];
function seriesVisible(w, index) {
  const gl = w.globals;
  return (gl.collapsedSeriesIndices || []).indexOf(index) < 0 && (gl.ancillaryCollapsedSeriesIndices || []).indexOf(index) < 0;
}
function seriesItems(w, host) {
  const derived = host && host._derived;
  const ownerOf = (name) => {
    if (!derived) return "core";
    for (const [plugin, names] of derived) {
      if (names.indexOf(name) > -1) return plugin;
    }
    return "core";
  };
  return (w.config.series || []).map((s, i) => {
    const label = s && s.name ? String(s.name) : `Series ${i + 1}`;
    return {
      id: `series:${i}`,
      kind: (
        /** @type {const} */
        "series"
      ),
      label,
      owner: ownerOf(label),
      visible: seriesVisible(w, i)
    };
  });
}
function annotationItems(w) {
  const config = w.config.annotations || {};
  const out = [];
  for (const type of ANNOTATION_TYPES) {
    const list = Array.isArray(config[type]) ? config[type] : [];
    list.forEach((anno, i) => {
      if (!anno) return;
      out.push({
        // An annotation carries an id only when someone gave it one, so the
        // synthesised form is what most config-declared annotations get. It is
        // stable for as long as the list is, which is what a reader needs.
        id: anno.id ? String(anno.id) : `annotation:${type}:${i}`,
        kind: (
          /** @type {const} */
          "annotation"
        ),
        label: labelOfAnnotation(anno, type, i),
        owner: anno.owner ? String(anno.owner) : "core",
        // An annotation is drawn whenever it is in the config: there is no
        // hidden state for one, unlike a series.
        visible: true
      });
    });
  }
  return out;
}
function labelOfAnnotation(anno, type, i) {
  const text = anno.label && anno.label.text;
  if (text) return String(text);
  if (anno.text) return String(anno.text);
  if (anno.id) return String(anno.id);
  return `${type} annotation ${i + 1}`;
}
function collectDrawn(w, host) {
  const declared = [];
  if (host && host._declared) {
    for (const [plugin, items] of host._declared) {
      for (const item of items) {
        declared.push({
          id: `overlay:${plugin}:${item.id}`,
          kind: (
            /** @type {const} */
            "overlay"
          ),
          label: item.label,
          owner: plugin,
          visible: item.visible !== false
        });
      }
    }
  }
  return [...seriesItems(w, host), ...annotationItems(w), ...declared];
}
const WEAVE_API_VERSION = 7;
const WEAVE_CAPABILITIES = Object.freeze([
  "layer",
  "derived",
  "reserve",
  "pointer",
  "stroke-info",
  "claim",
  "drawn",
  "observations",
  "scale-orientation",
  "highlight",
  "radial-scales"
]);
const PLUGIN_CHART_METHODS = [
  "updateOptions",
  "updateSeries",
  "appendData",
  "appendSeries",
  "toggleSeries",
  "showSeries",
  "hideSeries",
  "highlightSeries",
  "isSeriesHidden",
  "zoomX",
  "addXaxisAnnotation",
  "addYaxisAnnotation",
  "addPointAnnotation",
  "clearAnnotations",
  "removeAnnotation",
  "dataURI",
  "exportToCSV"
];
function buildBoundPublicMethods(ctx) {
  const out = {};
  PLUGIN_CHART_METHODS.forEach((m) => {
    if (typeof ctx[m] === "function") out[m] = ctx[m].bind(ctx);
  });
  return Object.freeze(out);
}
function makeLayerHandle(g, graphics, onClear) {
  const add = (el) => {
    if (el) g.add(el);
    return el;
  };
  const handle = {
    get node() {
      return g.node;
    },
    /** @param {any} opts */
    path(opts = {}) {
      const {
        d = "",
        stroke = "#000",
        width = 1,
        fill = "none",
        opacity = 1,
        dash = 0,
        className = ""
      } = opts;
      return add(
        graphics.drawPath({
          d,
          stroke,
          strokeWidth: width,
          fill,
          fillOpacity: fill === "none" ? 0 : opacity,
          strokeOpacity: opacity,
          strokeDashArray: dash,
          classes: className
        })
      );
    },
    /** @param {any} opts */
    line(opts = {}) {
      const { x1, y1, x2, y2, stroke = "#000", width = 1, dash = 0 } = opts;
      return add(graphics.drawLine(x1, y1, x2, y2, stroke, dash, width));
    },
    /** @param {any} opts */
    rect(opts = {}) {
      const {
        x: x2 = 0,
        y = 0,
        w = 0,
        h = 0,
        r = 0,
        fill = "#000",
        stroke = null,
        opacity = 1
      } = opts;
      return add(
        graphics.drawRect(
          x2,
          y,
          w,
          h,
          r,
          fill,
          opacity,
          stroke != null ? 1 : null,
          stroke
        )
      );
    },
    /** @param {any} opts */
    circle(opts = {}) {
      const { cx = 0, cy = 0, r = 0, fill = "#000", stroke = null } = opts;
      return add(
        graphics.drawCircle(r, { cx, cy, fill, stroke: stroke || "none" })
      );
    },
    /** @param {any} opts */
    text(opts = {}) {
      const {
        x: x2 = 0,
        y = 0,
        text = "",
        color,
        size,
        anchor = "start",
        weight
      } = opts;
      return add(
        graphics.drawText({
          x: x2,
          y,
          text,
          textAnchor: anchor,
          fontSize: size,
          foreColor: color,
          fontWeight: weight
        })
      );
    },
    clear() {
      const node = g.node;
      while (node.firstChild) node.removeChild(node.firstChild);
      if (onClear) onClear();
      return handle;
    }
  };
  return handle;
}
function buildPluginAPI(host, record) {
  const ctx = host.ctx;
  const w = host.w;
  const api = {
    name: record.def.name,
    version: WEAVE_API_VERSION,
    // Live: reconcile refreshes record.options when the chart's plugins config
    // changes, so updateOptions({ plugins: [{ name, options }] }) reconfigures
    // an active plugin in place. The returned object is frozen.
    get options() {
      return record.options;
    },
    // ── lifecycle subscription ──
    /**
     * @param {string} hook
     * @param {Function} fn
     */
    on(hook, fn) {
      const m = record.handlers;
      if (!m.has(hook)) m.set(hook, []);
      m.get(hook).push(fn);
      return api;
    },
    /**
     * @param {string} hook
     * @param {Function} fn
     */
    off(hook, fn) {
      const a = record.handlers.get(hook);
      if (a) {
        const i = a.indexOf(fn);
        if (i > -1) a.splice(i, 1);
      }
      return api;
    },
    // ── per-plugin, per-chart scratch state (survives updates, dropped on
    //    destroy). The api object is frozen, but this object is mutable. ──
    store: {},
    // ── drawing (renderer-agnostic) ──
    // Call this INSIDE each draw handler: the host wipes plugin layers at the
    // start of every draw pass, so a handle cached across draws points at a
    // detached node and its writes vanish silently.
    /** @param {any} [opts] */
    layer(opts) {
      return host._layer(record.def.name, opts || {});
    },
    // ── reads ──
    get scales() {
      return host._currentScales;
    },
    // The dial of a radialBar or gauge (null on every other type, where
    // `scales` is the axis projection instead). See Radial.radialGeometry.
    get radialScales() {
      return w.globals.radialScales || null;
    },
    // Served from the per-dispatch snapshot when one exists (invalidated at
    // every dispatch), so reading api.data in a loop does not rebuild the
    // point arrays on each property access.
    get data() {
      return host._lastData || (host._lastData = host._dataSnapshot());
    },
    theme: Object.freeze({
      get mode() {
        return w.config.theme.mode;
      },
      get foreColor() {
        return w.config.chart.foreColor;
      },
      /** @param {number} i */
      seriesColor(i) {
        return w.globals.colors[i];
      },
      /** @param {string} name */
      token(name) {
        return host._token(name);
      }
    }),
    // ── curated actions (bound public methods only; NEVER raw w) ──
    chart: buildBoundPublicMethods(ctx),
    // ── chart shape (v2) ──
    // What kind of chart this is, for a plugin that has to decide whether it
    // applies at all. An analysis or derived-series plugin cannot work on every
    // type, and the alternative to asking is adding a series and letting the
    // core warn at the user.
    get info() {
      return Object.freeze({
        // The type the caller ASKED for: `requestedType` survives the aliasing
        // that rewrites e.g. raincloud to violin.
        type: String(
          w.config.chart && (w.config.chart.requestedType || w.config.chart.type) || "line"
        ),
        // false for pie / donut / radialBar, where `data` is one value per slice.
        axisChart: w.globals.axisCharts === true,
        datetimeX: !!(w.config.xaxis && w.config.xaxis.type === "datetime"),
        // The core refuses to draw a horizontal bar in a combo, so a plugin must
        // not add a derived series to one.
        horizontalBars: !!(w.config.plotOptions && w.config.plotOptions.bar && w.config.plotOptions.bar.horizontal),
        // Whether the chart prints a value on each point, and which series it
        // prints them for. A plugin that ADDS a series needs both: there is no
        // per-series dataLabels flag, so `dataLabels.enabledOnSeries` is the
        // only way to keep labels off a computed series, and narrowing it
        // without knowing the caller's own value would silently discard it.
        dataLabels: Object.freeze({
          enabled: !!(w.config.dataLabels && w.config.dataLabels.enabled),
          enabledOnSeries: Array.isArray(
            w.config.dataLabels && w.config.dataLabels.enabledOnSeries
          ) ? w.config.dataLabels.enabledOnSeries.slice() : null
        }),
        // The caller's own dashing, reported for the same reason and against
        // the same trap (v5). `stroke.dashArray` is indexed by series position
        // with no per-series escape hatch, so a plugin that wants ITS OWN
        // computed series dashed has to write the whole array, and writing one
        // without knowing what was there discards the caller's dashed lines
        // with nothing to restore them from.
        //
        // A scalar applies to every series and an array is per series. There is
        // no "unset" to report: the option defaults to 0, and 0 already means
        // no dashing, so restoring it restores exactly what was there.
        stroke: Object.freeze({
          dashArray: Array.isArray(w.config.stroke && w.config.stroke.dashArray) ? w.config.stroke.dashArray.slice() : w.config.stroke && w.config.stroke.dashArray || 0
        }),
        // What the chart calls itself, where the caller titled it (v6).
        //
        // For a plugin that has to NAME this chart to somebody: a page-level
        // readout listing several charts otherwise has only the container's id
        // to head each row with, which is a string written for a stylesheet.
        // The title is the name the page already chose and put on screen.
        //
        // Empty string rather than undefined for an untitled chart, so a
        // caller can use it directly in a template; falsy either way.
        title: String(w.config.title && w.config.title.text || "")
      });
    },
    // Display labels per x position (v2).
    //
    // Resolved config-first on purpose. `globals.categoryLabels` and
    // `globals.labels` are populated after a mount and EMPTY after an
    // updateSeries(), so a plugin reading either directly would render real
    // labels on first paint and ordinals after any update.
    get categories() {
      return host._categories();
    },
    /**
     * Declare which series on this chart belong to the plugin rather than to
     * the caller (v2).
     *
     * A plugin that adds computed series has to say so, because the core cannot
     * tell them apart and several behaviours depend on the distinction. Today
     * the host uses it to keep them out of the initial-series snapshot, so
     * `resetSeries()` and the toolbar's reset restore the caller's own data
     * instead of the plugin's output.
     *
     * Idempotent; pass an empty array when the plugin's series are gone.
     *
     * @param {string[]} names series names the plugin owns
     */
    markDerived(names) {
      host._markDerived(record.def.name, names);
      return api;
    },
    /**
     * Reserve space inside the chart's container for the plugin's own UI (v3).
     *
     * A plugin that renders HTML beside the chart (a docked panel, a toolbar of
     * its own) cannot make room for it. The chart sizes itself from the element
     * the caller handed it, so a sibling inserted into that element does not
     * narrow the chart: the chart is drawn at full width underneath. Every
     * route a plugin has to fix that on its own is worse. Writing `chart.width`
     * means owning config the caller owns and losing it on their next
     * `updateOptions`. Positioning the UI absolutely over the chart means
     * guessing a size it cannot know, and being clipped by any ancestor with
     * `overflow: hidden`. Narrowing the container means writing to the caller's
     * own element and changing the page's layout around it.
     *
     * So the host does the arithmetic, in the one place that already does it.
     * The container keeps its size; the chart draws inside what is left.
     *
     * Reservations are per plugin and summed, so two plugins each asking for a
     * right-hand gutter get one each instead of overlapping. Call it again to
     * change the amount, and pass `null` (or all zeros) to give the space back.
     * Nothing happens when the box is unchanged, so calling it on every render
     * with the same numbers is free.
     *
     * The total is clamped so the chart keeps at least half the container on
     * each axis: a plugin may not reduce the chart it is annotating to nothing.
     * A plugin whose UI needs more room than that should render below the chart
     * instead, which it can do without asking.
     *
     * Changing a reservation re-renders the chart, one task later so that
     * calling it from inside a draw handler cannot re-enter the render.
     *
     * @param {{left?: number, right?: number, top?: number, bottom?: number}|null} [box]
     */
    reserve(box) {
      host._reserve(record.def.name, box);
      return api;
    },
    /**
     * Set a positional option for your own series, without writing the
     * caller's config.
     *
     * Some options are indexed by series position with no per-series escape
     * hatch, so setting one for a single series has always meant writing the
     * array that covers all of them, then putting the caller's value back. A
     * claim says what this plugin wants instead, and the host answers with it
     * where the option is READ. Nothing is written, so releasing is a deletion
     * rather than a restore, and a caller's own `updateOptions` composes with
     * the claim instead of being reverted by it.
     *
     *     const claim = api.claim('stroke.dashArray', [
     *       { series: 'Revenue (forecast)', value: 6 },
     *     ])
     *     claim.release()
     *
     * Name the series rather than its position where you can: a name is
     * resolved each time the option is read, so the claim follows the series
     * through the caller adding, removing or reordering others.
     *
     * Claimable options are an allowlist (see `CLAIMABLE`). An option that is
     * not on it returns null rather than throwing, so a plugin written against
     * a newer host degrades. Every claim is released on teardown, on destroy,
     * when the plugin is removed from `plugins`, and if the host disables this
     * plugin after repeated failures.
     *
     * @param {string} option
     * @param {Array<{series: string|number, value: any}>} entries
     * @returns {{release: () => void, update: (entries: Array<{series: string|number, value: any}>) => void}|null}
     * @since Weave v6
     */
    claim(option, entries) {
      const claim = addClaim(w, record.def.name, option, entries);
      if (!claim) return null;
      return Object.freeze({
        release() {
          releaseClaim(w, claim);
        },
        update(next) {
          claim.entries = normaliseEntries(option, next);
        }
      });
    },
    /**
     * Draw a PART of each value, inside the slot that value already occupies.
     *
     * The alternative for a plugin with a second number per datum has been
     * `markDerived()`: add a series. A series is a large thing to put on
     * someone else's chart. It takes a legend entry, a tooltip row and an
     * export column, it rescales the value axis to fit, and where the chart is
     * bars it takes half the width of every bar the caller had. A part takes
     * none of those: the whole is drawn faded, the part solid in front of it,
     * same slot, same baseline.
     *
     *     const parts = api.highlight([
     *       { series: 'Revenue', values: [10, 30, 60] },
     *     ])
     *     parts?.update([{ series: 'Revenue', values: [10, 30, 90] }])
     *     parts?.release()
     *
     * `values` runs parallel to that series' data, with null where a datum has
     * no part. Name the series rather than its position where you can: the name
     * is resolved on every parse, so the parts follow the series through the
     * caller adding, removing or reordering others.
     *
     * NULL means the parts were not taken, and a plugin that gets null must
     * have something else to do (or nothing). The host says null when the
     * highlight-filter feature is not loaded on the page, when the chart is not
     * an axis chart, when the type draws no parts, and when the CALLER is
     * already showing parts of their own. A plugin cannot fix any of the four,
     * and three of them can change under it on the next update, so the answer
     * is checked per call rather than remembered.
     *
     * Registering, updating and releasing each re-render the chart, coalesced
     * to one render per turn. Every registration is released on teardown, on
     * destroy, when the plugin is removed from `plugins`, and if the host
     * disables this plugin after repeated failures.
     *
     * @param {Array<{series: string|number, values: Array<number|null>}>} entries
     * @returns {{release: () => void, update: (entries: Array<{series: string|number, values: Array<number|null>}>) => void}|null}
     * @since Weave v7
     */
    highlight(entries) {
      return host._highlight(record.def.name, entries);
    },
    /**
     * Everything drawn on this chart, including what other features drew.
     *
     * The chart's series, the caller's annotations (ink strokes among them,
     * since an ink stroke is an annotation), and whatever plugins have
     * declared. Each entry names its `owner`, because the list is only as
     * complete as the features that opted into it: a reader can say what it
     * covers instead of assuming it is everything.
     *
     * Read only. Removing or hiding another feature's output is a much larger
     * promise than this platform makes, and is deliberately not here.
     *
     * Rebuilt per call: it is a projection of live state, and a remembered
     * inventory is a list of what WAS drawn.
     *
     * @returns {ReadonlyArray<{id: string, kind: 'series'|'annotation'|'overlay', label: string, owner: string, visible: boolean}>}
     * @since Weave v6
     */
    drawn() {
      return Object.freeze(collectDrawn(w, host).map((i) => Object.freeze(i)));
    },
    /**
     * Say what this plugin has drawn, so it appears in `api.drawn()`.
     *
     * Declare from your draw handler, on the same terms as the drawing itself:
     * declarations are cleared with the layers at the start of every draw, so
     * an inventory cannot outlive what it describes. Declaring the same id
     * twice replaces it rather than adding a second row.
     *
     * @param {{id: string, label?: string, visible?: boolean}} item
     * @since Weave v6
     */
    declare(item) {
      host._declare(record.def.name, item);
      return api;
    },
    /**
     * Subscribe to the data point a viewer is pointing at.
     *
     * This forwards the chart's own `dataPointMouseEnter`,
     * `dataPointMouseLeave` and `dataPointSelection`, so a plugin gets the
     * host's answer rather than hit-testing the SVG itself.
     *
     * Those three fire when the pointer is over a drawn mark (a bar, slice,
     * cell, or a marker that takes pointer events), which is not the same as
     * the point the tooltip shows. A line or area swept with the default
     * nearest-point tooltip (`tooltip.intersect: false`) has inert markers,
     * so the tooltip follows the pointer while none of the three fire.
     *
     * The payload is normalised rather than the chart's own argument list,
     * which passes `w`. A plugin must not receive `w`, and the three things a
     * plugin actually wants (which series, which point, what the point is
     * called) are exactly what the chart has already resolved.
     *
     * `category` is the resolved display label, the same string `api.categories`
     * carries, because a plugin coordinating two charts keys on the label
     * rather than on an index that means something different on each chart.
     *
     * Nothing here gives a plugin the ability to intercept or cancel: the
     * chart's own tooltip, selection state and caller events are unaffected,
     * and a handler that throws is contained rather than allowed to break the
     * interaction it was watching. It counts toward the same three failures as
     * a hook, and a disabled or removed plugin stops being called.
     *
     * `modifiers` (v6) reports the keys held during the interaction, for the
     * gestures that need them: shift-click to add to a selection is the one
     * page-level coordination wants. All four are false when the interaction
     * came from somewhere with no DOM event, such as the keyboard.
     *
     * @param {(e: {type: 'enter'|'leave'|'select', seriesIndex: number, dataPointIndex: number, category: string|undefined, seriesName: string|undefined, selected: boolean|undefined, modifiers: {shift: boolean, ctrl: boolean, alt: boolean, meta: boolean}}) => void} fn
     * @returns {() => void} unsubscribe
     * @since Weave v4
     */
    pointer(fn) {
      return host._onPointer(record.def.name, fn);
    },
    // ── custom events out to the host app ──
    /**
     * Fires as `plugin:<pluginName>:<name>` on the chart's event bus. The
     * namespace is not optional: the bus also carries the internal lifecycle
     * events ('updated', 'mounted', ...), and an un-namespaced emit could
     * trigger every internal subscriber (history capture, re-render hooks).
     * Listen with chart.addEventListener('plugin:myplugin:myevent', fn).
     * @param {string} name
     * @param {any} [detail]
     */
    emit(name, detail) {
      ctx.events.fireEvent(`plugin:${record.def.name}:${name}`, [ctx, detail]);
    },
    // ── host element (read; lazy: baseEl is not set until render) ──
    get el() {
      return w.dom.baseEl;
    }
  };
  const probes = (
    /** @type {Record<string, (a: any) => boolean>} */
    WIRED
  );
  const granted = WEAVE_CAPABILITIES.filter((name) => probes[name](api));
  const grantedSet = new Set(granted);
  const extras = (
    /** @type {any} */
    api
  );
  extras.capabilities = Object.freeze(granted);
  extras.can = (name) => grantedSet.has(name);
  return Object.freeze(api);
}
const WIRED = {
  layer: (a) => typeof a.layer === "function",
  derived: (a) => typeof a.markDerived === "function",
  reserve: (a) => typeof a.reserve === "function",
  pointer: (a) => typeof a.pointer === "function",
  "stroke-info": (a) => !!(a.info && a.info.stroke),
  claim: (a) => typeof a.claim === "function",
  drawn: (a) => typeof a.drawn === "function" && typeof a.declare === "function",
  // A field on every `data[]` entry rather than a member, and the snapshot
  // builder writes it unconditionally (null included), so there is nothing on
  // the facade to probe before the first parse.
  observations: () => true,
  // Scales are null until the first draw and on every non-axis chart, so the
  // facade has nothing to probe; this host builds them oriented on every draw.
  "scale-orientation": () => true,
  // The SEAM, not the drawing. Whether parts can actually be drawn depends on
  // the chart type, on what the caller's data carries, and on whether the page
  // imported the highlight-filter feature at all, and all three can change
  // after this is answered. `api.highlight()` returns null for each of them,
  // which is the answer a plugin can act on; advertising the capability and
  // then returning null is the same shape as `claim()` on an option this host
  // does not know.
  highlight: (a) => typeof a.highlight === "function",
  // A member on every facade, null off a radialBar or gauge (the chart's
  // shape, as with `scales`); the capability says this host publishes it.
  "radial-scales": (a) => "radialScales" in a
};
function store(w) {
  if (!w.weaveHighlights) w.weaveHighlights = { records: [] };
  return w.weaveHighlights;
}
function normaliseHighlightEntries(entries) {
  const out = [];
  for (const entry of Array.isArray(entries) ? entries : []) {
    if (!entry || typeof entry.series !== "string" && typeof entry.series !== "number") {
      console.warn(
        "[apexcharts] highlight: each entry needs a series name or index."
      );
      continue;
    }
    if (!Array.isArray(entry.values)) {
      console.warn(
        `[apexcharts] highlight: expected an array of values for series ${String(
          entry.series
        )}, got ${typeof entry.values}.`
      );
      continue;
    }
    out.push({
      series: entry.series,
      values: entry.values.map(
        (v) => typeof v === "number" && Number.isFinite(v) ? v : null
      )
    });
  }
  return out;
}
function addHighlight(w, owner, entries) {
  const normalised = normaliseHighlightEntries(entries);
  if (!normalised.length) return null;
  const record = { owner, entries: normalised };
  store(w).records.push(record);
  return record;
}
function releaseHighlight(w, record) {
  if (!w || !w.weaveHighlights || !record) return;
  const list = w.weaveHighlights.records;
  const at = list.indexOf(record);
  if (at > -1) list.splice(at, 1);
}
function releaseHighlightOwner(w, owner) {
  if (!w || !w.weaveHighlights) return false;
  const list = w.weaveHighlights.records;
  const kept = list.filter((r) => r.owner !== owner);
  if (kept.length === list.length) return false;
  w.weaveHighlights.records = kept;
  return true;
}
const _WeaveHost = class _WeaveHost {
  /**
   * @param {import('../../types/internal').ChartStateW} w
   * @param {import('../../types/internal').ChartContext} ctx
   */
  constructor(w, ctx) {
    this.w = w;
    this.ctx = ctx;
    this.active = [];
    this._layers = /* @__PURE__ */ new Map();
    this._currentScales = null;
    this._lastPluginsRef = null;
    this._lastData = null;
    this._updatedWired = false;
    this._derived = null;
    this._reserved = null;
    this._reserveTimer = null;
    this._highlightTimer = null;
    this._pointerSubs = null;
    this._declared = null;
    this._pointerWired = null;
    this._onUpdated = this._onUpdated.bind(this);
    this._init();
  }
  _init() {
    const list = this.w.config.plugins || [];
    list.map((entry, i) => ({
      entry,
      order: entry.order != null ? entry.order : i
    })).sort((a, b) => a.order - b.order).forEach((o) => this._activate(o.entry));
    this._lastPluginsRef = this.w.config.plugins;
    this._wireUpdated();
  }
  _wireUpdated() {
    if (this._updatedWired) return;
    this.ctx.addEventListener("updated", this._onUpdated);
    this._updatedWired = true;
  }
  _onUpdated() {
    this._repairInitialSeries();
    this.dispatch("afterUpdate", { pass: "update" });
  }
  /**
   * @param {any} entry { name, options?, order? }
   */
  _activate(entry) {
    const def = getPlugin(entry.name);
    if (!def) {
      console.error(`[apexcharts] plugin "${entry.name}" is not registered.`);
      return;
    }
    const v = def.apiVersion != null ? Math.trunc(def.apiVersion) : 1;
    if (!(v >= 1) || v > WEAVE_API_VERSION) {
      console.error(
        `[apexcharts] plugin "${def.name}" targets Weave API v${def.apiVersion}, host is v${WEAVE_API_VERSION}; skipped.`
      );
      return;
    }
    const record = {
      def,
      options: Object.freeze(__spreadValues({}, entry.options || {})),
      handlers: /* @__PURE__ */ new Map(),
      disabled: false,
      failures: 0,
      api: null
    };
    record.api = buildPluginAPI(this, record);
    this.active.push(record);
    this._guard(record, "setup", () => def.setup(record.api));
  }
  /**
   * @param {string} hook
   * @param {{ pass?: string, xyRatios?: any }} [extra]
   */
  dispatch(hook, extra) {
    if (hook === "draw") {
      this._reconcile();
      this._resetLayers();
    }
    this._lastData = null;
    if (!this.active.length) return;
    if (hook === "afterParse") {
      this._currentScales = null;
    } else if (extra && "xyRatios" in extra) {
      this._setScales(extra.xyRatios);
    }
    const pass = extra && extra.pass || "full";
    const host = this;
    let data = null;
    for (const record of this.active) {
      if (record.disabled) continue;
      const fns = record.handlers.get(hook);
      if (!fns || !fns.length) continue;
      const payload = {
        api: record.api,
        scales: this._currentScales,
        radialScales: this.w.globals.radialScales || null,
        // Built on first read and shared with api.data for the rest of this
        // pass: a handler that never reads it costs no snapshot.
        get data() {
          return data || (data = host._lastData || (host._lastData = host._dataSnapshot()));
        },
        // A handler may still overwrite its own payload.data, as it could
        // when this was a plain field.
        set data(v) {
          Object.defineProperty(this, "data", { value: v, writable: true });
        },
        pass,
        hook
      };
      for (const fn of fns.slice()) {
        this._guard(record, hook, () => fn(payload));
      }
    }
  }
  /**
   * @param {any} record
   * @param {string} where
   * @param {Function} fn
   */
  _guard(record, where, fn) {
    if (record.disabled) return;
    try {
      fn();
    } catch (e) {
      console.error(
        `[apexcharts] plugin "${record.def.name}" threw in "${where}":`,
        e
      );
      record.failures = (record.failures || 0) + 1;
      if (record.failures >= 3) {
        record.disabled = true;
        this._forget(record.def.name);
        console.error(
          `[apexcharts] plugin "${record.def.name}" disabled after repeated errors.`
        );
      }
    }
  }
  // ─── Scales facade ──────────────────────────────────────────────────────
  /**
   * Build api.scales from the SAME xyRatios the series were drawn with, so
   * plugin pixels align with series pixels by construction.
   *
   * The pixels are LAYER-LOCAL: the plugin layer `<g>` lives inside
   * elGraphical, which already carries translate(translateX, translateY), so
   * the domain edges map to 0 and gridWidth/gridHeight here, exactly like the
   * positions the series hand to drawMarker. These scales used to add the
   * layout translate as well, which shifted everything a plugin drew by
   * exactly the grid offset; a consumer of the old behaviour can rebase by
   * subtracting x(domainX[0]) and y(domainY(axis)[1]), which is a no-op now.
   * @param {any} xyRatios
   */
  _setScales(xyRatios) {
    const w = this.w;
    const gl = w.globals;
    const L = w.layout;
    if (!xyRatios || !gl.axisCharts) {
      this._currentScales = null;
      return;
    }
    const xRatio = xyRatios.xRatio;
    const yRatio = xyRatios.yRatio || [];
    const yr = (axis) => yRatio[axis] != null ? yRatio[axis] : yRatio[0];
    const maxY = (axis) => gl.maxYArr[axis] != null ? gl.maxYArr[axis] : gl.maxY;
    const minY = (axis) => gl.minYArr[axis] != null ? gl.minYArr[axis] : gl.minY;
    const horizontal = !!gl.isBarHorizontal;
    const isRangeBar = !!w.axisFlags.isRangeBar;
    const banded = gl.dataPoints > 0 && (!w.axisFlags.isXNumeric || horizontal);
    const rowCount = horizontal && isRangeBar ? w.labelData.labels.length : gl.dataPoints;
    const span = horizontal ? L.gridHeight : L.gridWidth;
    const band = banded && rowCount > 0 ? span / rowCount : 0;
    const rows = /* @__PURE__ */ new Map();
    if (banded) {
      const keys = isRangeBar ? w.labelData.labels : w.axisFlags.isXNumeric ? w.seriesData.seriesX[gl.maxValsInArrayIndex] || [] : [];
      keys.forEach((k2, j) => {
        if (!rows.has(k2)) rows.set(k2, j);
      });
    }
    const x2 = banded ? (v) => band * ((rows.has(v) ? (
      /** @type {number} */
      rows.get(v)
    ) : v) + 0.5) : (v) => (v - gl.minX) / xRatio;
    const yaxisOf = (axis) => {
      const k2 = gl.seriesYAxisReverseMap && gl.seriesYAxisReverseMap[axis];
      return w.config.yaxis[k2 != null ? k2 : axis] || w.config.yaxis[0];
    };
    const reversed = (axis) => {
      const ya = yaxisOf(axis);
      return !!(ya && ya.reversed);
    };
    let coreUtils = null;
    const logFraction = (v, axis) => {
      const ya = yaxisOf(axis);
      if (!ya || !ya.logarithmic || gl.invalidLogScale) return null;
      if (!coreUtils) coreUtils = new CoreUtils(w);
      return coreUtils.getLogVal(ya.logBase, v, axis);
    };
    const y = horizontal ? (v, axis = 0) => {
      const range = Math.abs(maxY(axis) - minY(axis));
      const px = range ? (v - minY(axis)) / range * L.gridWidth : 0;
      return reversed(axis) ? L.gridWidth - px : px;
    } : (v, axis = 0) => {
      const f = logFraction(v, axis);
      if (f !== null) {
        return reversed(axis) ? f * L.gridHeight : (1 - f) * L.gridHeight;
      }
      return reversed(axis) ? (v - minY(axis)) / yr(axis) : (maxY(axis) - v) / yr(axis);
    };
    this._currentScales = {
      x: x2,
      y,
      domainX: banded ? [-0.5, rowCount - 0.5] : [gl.minX, gl.maxX],
      /** @param {number} [axis] */
      domainY: (axis = 0) => [minY(axis), maxY(axis)],
      transposed: horizontal,
      /**
       * A datum's position on screen, whichever way the chart is turned.
       * @param {any} vx
       * @param {number} vy
       * @param {number} [axis]
       */
      point: (vx, vy, axis = 0) => horizontal ? { x: y(vy, axis), y: x2(vx) } : { x: x2(vx), y: y(vy, axis) },
      gridWidth: L.gridWidth,
      gridHeight: L.gridHeight,
      ratios: xyRatios
    };
  }
  // ─── Read-only data snapshot ────────────────────────────────────────────
  /**
   * @returns {any[]} defensive per-series snapshot (never the live slice)
   */
  _dataSnapshot() {
    const w = this.w;
    const gl = w.globals;
    const series = w.seriesData.series || [];
    const seriesX = w.seriesData.seriesX || [];
    const cfgSeries = Array.isArray(w.config.series) ? w.config.series : [];
    return series.map((sData, i) => {
      const row = Array.isArray(sData) ? sData : [sData];
      const xs = seriesX[i] || [];
      const points = row.map((y, j) => ({
        x: xs[j] != null ? xs[j] : j,
        y
      }));
      const cfg = cfgSeries[i];
      const raw = cfg && typeof cfg === "object" && Array.isArray(cfg.data) ? cfg.data : [];
      const obs = w.seriesObservations ? w.seriesObservations[i] : null;
      const observations = obs ? {
        values: obs.values.slice(),
        byPoint: obs.byPoint.map(
          (b) => b ? b.slice() : null
        )
      } : null;
      return {
        name: gl.seriesNames ? gl.seriesNames[i] : void 0,
        hidden: (gl.collapsedSeriesIndices || []).includes(i),
        color: gl.colors ? gl.colors[i] : void 0,
        points,
        raw,
        observations
      };
    });
  }
  /**
   * Display labels per x position, resolved so they survive every render path.
   *
   * `config.xaxis.categories` leads because it is the caller's own input;
   * `globals.categoryLabels` covers labels that came from string-x data, and
   * `globals.labels` is the last resort. Both globals are populated after a
   * mount and empty after an updateSeries(), so a consumer reading either alone
   * gets real labels on first paint and ordinals afterwards.
   *
   * @returns {string[]}
   */
  _categories() {
    const w = this.w;
    const gl = w.globals;
    const cfgCats = w.config.xaxis && Array.isArray(w.config.xaxis.categories) ? w.config.xaxis.categories : [];
    const glCats = Array.isArray(gl.categoryLabels) ? gl.categoryLabels : [];
    const glLabels = Array.isArray(gl.labels) ? gl.labels : [];
    const src = cfgCats.length ? cfgCats : glCats.length ? glCats : glLabels;
    const series = w.seriesData.series || [];
    let length = 0;
    for (let i = 0; i < series.length; i++) {
      const row = series[i];
      if (Array.isArray(row) && row.length > length) length = row.length;
    }
    if (!length) length = src.length;
    const out = [];
    for (let i = 0; i < length; i++) {
      const v = src[i];
      out.push(v === void 0 || v === null ? String(i + 1) : String(v));
    }
    return out;
  }
  /**
   * Record the series a plugin owns, and repair the initial-series snapshot.
   *
   * A plugin that adds its series with `updateSeries(..., overwriteInitialSeries:
   * false)` keeps it out of `globals.initialSeries` (#5283), but one that lets
   * the baseline move, or a caller's later update that does, takes the plugin's
   * series in with everything else. So the plugin's names are filtered back out
   * of the baseline after every update rather than trusted to stay out.
   *
   * Without this, a plugin that adds a computed series poisons resetSeries():
   * pressing the toolbar's reset hands the user the plugin's output as if it
   * were their own data, and it survives switching the plugin off.
   *
   * @param {string} pluginName
   * @param {string[]} names
   */
  _markDerived(pluginName, names) {
    if (!this._derived) this._derived = /* @__PURE__ */ new Map();
    const list = Array.isArray(names) ? names.map((n) => String(n)) : [];
    if (list.length) {
      this._derived.set(pluginName, list);
    } else {
      this._derived.delete(pluginName);
    }
    this._repairInitialSeries();
  }
  /**
   * Subscribe a plugin to the data point the viewer is pointing at.
   *
   * Wired lazily: a chart whose plugins never ask pays nothing, and the chart
   * fires these three events whether or not anyone is listening, so there is no
   * cost to the chart either way.
   *
   * The chart's own handler signature is `(e, ctx, {seriesIndex,
   * dataPointIndex, w})`. `w` stops here: what reaches a plugin is the
   * normalised payload documented on `api.pointer`.
   *
   * @param {string} pluginName
   * @param {Function} fn
   * @returns {() => void} unsubscribe
   */
  _onPointer(pluginName, fn) {
    if (typeof fn !== "function") return () => {
    };
    if (!this._pointerSubs) this._pointerSubs = /* @__PURE__ */ new Map();
    const list = this._pointerSubs.get(pluginName) || [];
    list.push(fn);
    this._pointerSubs.set(pluginName, list);
    this._wirePointer();
    return () => {
      const current = this._pointerSubs && this._pointerSubs.get(pluginName);
      if (!current) return;
      const i = current.indexOf(fn);
      if (i > -1) current.splice(i, 1);
    };
  }
  /** Attach to the chart's own data point events, once. */
  _wirePointer() {
    if (this._pointerWired) return;
    if (!this.ctx || typeof this.ctx.addEventListener !== "function") return;
    const map = [
      ["enter", "dataPointMouseEnter"],
      ["leave", "dataPointMouseLeave"],
      ["select", "dataPointSelection"]
    ];
    this._pointerWired = [];
    for (const [type, name] of map) {
      const handler = (e, _ctx, opts) => {
        this._emitPointer(type, opts, e);
      };
      this.ctx.addEventListener(name, handler);
      this._pointerWired.push([name, handler]);
    }
  }
  /**
   * Hand one pointer event to every subscribed plugin.
   *
   * A handler that throws is contained per plugin, on the same terms as every
   * other plugin callback here: this runs inside the viewer's own hover, and a
   * plugin breaking the chart's interaction would be the worst failure mode
   * this facade has.
   *
   * @param {'enter'|'leave'|'select'} type
   * @param {any} opts
   * @param {any} [e] the DOM event, where the interaction came from one
   */
  _emitPointer(type, opts, e) {
    if (!this._pointerSubs || !this._pointerSubs.size) return;
    const seriesIndex = opts && typeof opts.seriesIndex === "number" ? opts.seriesIndex : -1;
    const dataPointIndex = opts && typeof opts.dataPointIndex === "number" ? opts.dataPointIndex : -1;
    const labels = this._categories() || [];
    const w = this.w;
    const config = w && w.config && w.config.series || [];
    const payload = {
      type,
      seriesIndex,
      dataPointIndex,
      category: dataPointIndex > -1 ? labels[dataPointIndex] : void 0,
      // A pie/donut carries bare numbers in `series`, so there is no name to
      // read: undefined rather than a guess, on the same terms as `category`.
      seriesName: _WeaveHost._seriesName(config, seriesIndex),
      // Only meaningful on a select: the chart hands back its whole selection
      // set, and what a plugin wants to know is whether THIS point is now in
      // it, so a second click reads as a deselect rather than another select.
      selected: type === "select" ? _WeaveHost._isSelected(opts, seriesIndex, dataPointIndex) : void 0,
      // The modifier keys held during the interaction (v6), for the gestures
      // that need them: shift-click to add to a selection is the one page mode
      // wants, and a plugin cannot invent it from anything else here.
      //
      // All false when the interaction came from somewhere with no DOM event
      // (the keyboard, a programmatic selection), which is the honest answer:
      // no key was held.
      modifiers: _WeaveHost._modifiers(e)
    };
    for (const [name, handlers] of this._pointerSubs) {
      const record = this.active.find((r) => r.def.name === name);
      if (!record) continue;
      for (const fn of handlers.slice()) {
        this._guard(record, "pointer", () => fn(payload));
      }
    }
  }
  /**
   * The configured name of series `i`, where there is one.
   *
   * @param {any[]} config
   * @param {number} i
   * @returns {string|undefined}
   */
  static _seriesName(config, i) {
    if (i < 0) return void 0;
    const entry = config[i];
    if (!entry || typeof entry !== "object") return void 0;
    return typeof entry.name === "string" ? entry.name : void 0;
  }
  /**
   * Whether the chart now counts this point as selected.
   *
   * `selectedDataPoints` is an array per series of the indexes selected in it.
   * Absent on a chart type that does not carry point selection, in which case
   * the answer is undefined rather than false: "not selected" and "selection
   * does not apply here" are different, and a plugin keying on it should be
   * able to tell.
   *
   * @param {any} opts
   * @param {number} seriesIndex
   * @param {number} dataPointIndex
   * @returns {boolean|undefined}
   */
  static _isSelected(opts, seriesIndex, dataPointIndex) {
    const all = opts && opts.selectedDataPoints;
    if (!Array.isArray(all) || seriesIndex < 0) return void 0;
    const mine = all[seriesIndex];
    if (!Array.isArray(mine)) return false;
    return mine.indexOf(dataPointIndex) > -1;
  }
  /**
   * Which modifier keys were held, read off the DOM event.
   *
   * Always the same four booleans, never undefined and never a partial object:
   * a plugin writes `if (e.modifiers.shift)` without a guard, and a shape that
   * sometimes lacks a key is how that becomes a crash inside a viewer's click.
   *
   * @param {any} e
   */
  static _modifiers(e) {
    return Object.freeze({
      shift: !!(e && e.shiftKey),
      ctrl: !!(e && e.ctrlKey),
      alt: !!(e && e.altKey),
      meta: !!(e && e.metaKey)
    });
  }
  /**
   * Record a plugin's container reservation and re-render if it changed.
   *
   * See `api.reserve` in PluginAPI for why this lives in the host rather than
   * in the plugin. Reservations are kept here rather than on `globals` on
   * purpose: the host instance survives updates, so a plugin reserves once
   * instead of re-reserving on every render, and the whole thing dies with the
   * chart.
   *
   * @param {string} pluginName
   * @param {{left?: number, right?: number, top?: number, bottom?: number}|null} [box]
   */
  _reserve(pluginName, box) {
    const next = _WeaveHost._normaliseBox(box);
    const prev = this._reserved ? this._reserved.get(pluginName) : void 0;
    if (!next) {
      if (!prev || !this._reserved) return;
      this._reserved.delete(pluginName);
    } else {
      if (prev && prev.left === next.left && prev.right === next.right && prev.top === next.top && prev.bottom === next.bottom) {
        return;
      }
      if (!this._reserved) this._reserved = /* @__PURE__ */ new Map();
      this._reserved.set(pluginName, next);
    }
    this._resizeForReservation();
  }
  /**
   * A box of four non-negative finite pixel counts, or null for "nothing".
   *
   * Anything unusable is dropped to 0 rather than throwing: this is called from
   * out-of-tree code, and a NaN reaching `svgWidth` makes the chart disappear
   * with no error to trace it back from.
   *
   * @param {any} box
   */
  static _normaliseBox(box) {
    if (!box || typeof box !== "object") return null;
    const px = (v) => Number.isFinite(v) && v > 0 ? Math.round(v) : 0;
    const out = {
      left: px(box.left),
      right: px(box.right),
      top: px(box.top),
      bottom: px(box.bottom)
    };
    return out.left || out.right || out.top || out.bottom ? out : null;
  }
  /**
   * The space every plugin has reserved, summed. Read by Core on each render.
   *
   * Returns the shared zero box when nothing is reserved, which is the case on
   * effectively every chart, so the common path allocates nothing.
   */
  reservedBox() {
    if (!this._reserved || this._reserved.size === 0) return _WeaveHost.NO_RESERVATION;
    const out = { left: 0, right: 0, top: 0, bottom: 0 };
    for (const b of this._reserved.values()) {
      out.left += b.left;
      out.right += b.right;
      out.top += b.top;
      out.bottom += b.bottom;
    }
    return out;
  }
  /**
   * Re-render at the new drawing box.
   *
   * Deferred by a task rather than run inline. `reserve()` is normally called
   * from a click handler in the plugin's own UI, where an inline re-render
   * would be fine, but nothing stops a `draw` handler from calling it, and
   * re-entering a render from inside one is how a plugin takes the chart down.
   * One task later, whatever dispatch was in flight has finished.
   *
   * Coalesced, so a plugin toggling several reservations in one turn costs one
   * render.
   */
  _resizeForReservation() {
    if (this._reserveTimer != null) return;
    this._reserveTimer = setTimeout(() => {
      this._reserveTimer = null;
      const gl = this.w.globals;
      if (gl.isDestroyed) return;
      gl.resized = true;
      gl.dataChanged = false;
      this._update("a plugin reservation");
    }, 0);
  }
  /**
   * Run one of the host's own deferred re-renders, failures contained.
   *
   * `update()` reports a failure by rejecting, which a try/catch around the
   * call never sees, so a rejection surfaced as an unhandled one from inside
   * the library with nothing saying what asked for the render.
   *
   * @param {string} why
   */
  _update(why) {
    try {
      Promise.resolve(this.ctx.update()).catch(
        (e) => console.error(`[apexcharts] re-render for ${why} failed:`, e)
      );
    } catch (e) {
    }
  }
  // ─── Highlight parts ────────────────────────────────────────────────────
  /**
   * Register a plugin's highlight parts, or say why not.
   *
   * Null is the answer to four different questions, and a plugin treats them
   * alike because its fallback is the same in all four:
   *
   *   1. the highlight filter feature is not loaded on this page. A plugin
   *      cannot import it for the caller: it is premium and dashboard-scoped,
   *      and pulling it in would add weight to every chart the plugin runs on.
   *   2. the chart is not an axis chart. A slice's part is one value per slice
   *      and is configured per chart rather than per series, so the entry shape
   *      here does not describe it.
   *   3. this chart type draws no parts (a combo, a range, a histogram).
   *   4. the caller is ALREADY showing parts of their own. Two sources of parts
   *      in one slot leave a viewer unable to tell whose pick they are looking
   *      at, and the plugin's would be the one they did not ask for.
   *
   * Distinguishing them would be a worse API, not a better one: a plugin that
   * branched on the reason would still do the same thing, and the reason can
   * change under it on the caller's next update.
   *
   * @param {string} owner  plugin name
   * @param {any} entries  [{ series: name | index, values: (number|null)[] }]
   * @returns {{release: () => void, update: (entries: any) => void}|null}
   */
  _highlight(owner, entries) {
    const w = this.w;
    const hf = (
      /** @type {any} */
      this.ctx.highlightFilter
    );
    if (!hf) return null;
    if (!w.globals.axisCharts) return null;
    if (!hf.canDrawParts()) return null;
    if (hf.callerCarriesParts()) return null;
    const record = addHighlight(w, owner, entries);
    if (!record) return null;
    this._redrawForHighlight();
    return Object.freeze({
      release: () => {
        releaseHighlight(w, record);
        this._redrawForHighlight();
      },
      update: (next) => {
        record.entries = normaliseHighlightEntries(next);
        this._redrawForHighlight();
      }
    });
  }
  /**
   * Re-render so the parts are parsed, one task later and coalesced.
   *
   * One task later for the reason reservations are: the call can come from
   * inside a dispatch, and re-entering a render from a draw handler is how a
   * plugin takes the chart down. Coalesced, so a plugin registering parts for
   * several series in one turn costs one render.
   *
   * `dataChanged`, unlike the reservation path: the numbers on screen are
   * about to change, so the parts should grow and shrink into place rather
   * than appear as if the chart had been resized.
   */
  _redrawForHighlight() {
    if (this._highlightTimer != null) return;
    this._highlightTimer = setTimeout(() => {
      this._highlightTimer = null;
      const gl = this.w.globals;
      if (gl.isDestroyed) return;
      gl.dataChanged = true;
      this._update("plugin highlight parts");
    }, 0);
  }
  /** All series names currently claimed by plugins. */
  _derivedNames() {
    const out = /* @__PURE__ */ new Set();
    if (!this._derived) return out;
    for (const list of this._derived.values()) {
      for (const n of list) out.add(n);
    }
    return out;
  }
  /**
   * Take the plugins' series out of the reset baseline.
   *
   * Filters the baseline the chart already holds rather than rebuilding it from
   * `w.config.series`. The live config is not the caller's data: a legend hide
   * empties the hidden row in place (#5118), and on the raw-stash types it holds
   * the derived rows the parse keeps out of the baseline on purpose. Rebuilt
   * from it, a reset brought a hidden series back empty.
   */
  _repairInitialSeries() {
    const drop = this._derivedNames();
    if (!drop.size) return;
    const gl = this.w.globals;
    const own = (s) => !drop.has(String(s && s.name));
    const keep = (list) => {
      if (!Array.isArray(list)) return null;
      const kept = list.filter(own);
      return kept.length && kept.length !== list.length ? kept : null;
    };
    try {
      const base = keep(gl._initialSeriesPeek);
      if (base) gl.initialSeries = base;
      const ic = gl.initialConfig;
      const config = ic && keep(ic.series);
      if (config) ic.series = config;
    } catch (e) {
    }
  }
  // ─── Theme tokens ───────────────────────────────────────────────────────
  /**
   * @param {string} name
   * @returns {any}
   */
  _token(name) {
    const w = this.w;
    const gl = w.globals;
    switch (name) {
      case "foreColor":
        return w.config.chart.foreColor;
      case "background":
        return w.config.chart.background;
      case "accent":
      case "primary":
        return gl.colors ? gl.colors[0] : void 0;
      default:
        if (/^series-\d+$/.test(name)) {
          return gl.colors ? gl.colors[Number(name.split("-")[1])] : void 0;
        }
        return void 0;
    }
  }
  // ─── Layers ─────────────────────────────────────────────────────────────
  /**
   * @param {string} name
   * @param {{ z?: 'front'|'behind', className?: string }} opts
   */
  _layer(name, { z = "front", className = "" } = {}) {
    let g = this._layers.get(name);
    if (!g) {
      g = this.ctx.graphics.group({
        class: `apexcharts-plugin-${name} ${className}`.trim()
      });
      const parent = this.w.dom.elGraphical.node;
      if (z === "behind") parent.insertBefore(g.node, parent.firstChild);
      else parent.appendChild(g.node);
      g.node.setAttribute("aria-hidden", "true");
      this._layers.set(name, g);
    }
    return makeLayerHandle(g, this.ctx.graphics, () => this._undeclare(name));
  }
  /**
   * Forget what one plugin declared it drew.
   *
   * Called when that plugin empties its layer, which is it saying it is drawing
   * nothing. Scoped to the one plugin: another's declarations are none of its
   * business, and its own next draw declares again.
   *
   * @param {string} name plugin
   */
  _undeclare(name) {
    if (this._declared) this._declared.delete(name);
  }
  /**
   * Remove all plugin layers. Run at the start of every `draw` because
   * fastUpdate only removes series/data-label groups (not arbitrary plugin
   * groups), so without this, fast-path redraws would duplicate plugin output.
   */
  _resetLayers() {
    this._layers.forEach((g) => g.node.remove());
    this._layers.clear();
    this._declared = null;
  }
  /**
   * Record one thing a plugin has drawn, for `api.drawn()`.
   *
   * Replaced by id rather than appended, so a plugin declaring the same overlay
   * on every draw (which is the pattern this expects) produces one entry.
   *
   * @param {string} name plugin
   * @param {{id: string, label?: string, visible?: boolean}} item
   */
  _declare(name, item) {
    if (!item || typeof item.id !== "string" || !item.id) {
      console.warn(
        `[apexcharts] plugin "${name}" declared something with no id; ignored.`
      );
      return;
    }
    if (!this._declared) this._declared = /* @__PURE__ */ new Map();
    const mine = this._declared.get(name) || [];
    const entry = {
      id: item.id,
      label: item.label ? String(item.label) : item.id,
      visible: item.visible !== false
    };
    const at = mine.findIndex((d) => d.id === entry.id);
    if (at > -1) mine[at] = entry;
    else mine.push(entry);
    this._declared.set(name, mine);
  }
  // ─── Config-change reconciliation ───────────────────────────────────────
  /**
   * Diff w.config.plugins by name: teardown removed, activate added; unchanged
   * plugins keep their instance + store, but their `options` are refreshed from
   * the new entry (api.options is a live getter), so
   * updateOptions({ plugins: [{ name, options }] }) reconfigures in place.
   * Skipped when the plugins array reference is unchanged (fast redraws), so it
   * costs nothing on hover.
   */
  _reconcile() {
    const plugins = this.w.config.plugins || [];
    if (plugins === this._lastPluginsRef) return;
    this._lastPluginsRef = plugins;
    const desired = new Map(
      plugins.map((e, i) => [
        e.name,
        { entry: e, order: e.order != null ? e.order : i }
      ])
    );
    for (let i = this.active.length - 1; i >= 0; i--) {
      const r = this.active[i];
      const want = desired.get(r.def.name);
      if (!want) {
        this._guard(r, "destroy", () => r.def.destroy && r.def.destroy(r.api));
        this.active.splice(i, 1);
        this._forget(r.def.name);
      } else {
        r.options = Object.freeze(__spreadValues({}, want.entry.options || {}));
      }
    }
    const activeNames = new Set(this.active.map((r) => r.def.name));
    const toAdd = [];
    desired.forEach((v, name) => {
      if (!activeNames.has(name)) toAdd.push(v);
    });
    toAdd.sort((a, b) => a.order - b.order).forEach((v) => this._activate(v.entry));
  }
  /**
   * Let go of everything one plugin holds on this chart.
   *
   * The one exit for all three ways a plugin leaves: removed from `plugins`,
   * disabled after repeated errors, and torn down with the chart. Each used to
   * release its own subset, so a removed plugin went on dashing a series and
   * receiving hovers after its destroy had run, and a disabled one kept its
   * gutter.
   *
   * @param {string} name plugin
   */
  _forget(name) {
    const w = this.w;
    const claims = releaseOwner(w, name);
    const parts = releaseHighlightOwner(w, name);
    if (this._pointerSubs) this._pointerSubs.delete(name);
    if (this._derived) this._derived.delete(name);
    if (this._declared) this._declared.delete(name);
    const gutter = !!(this._reserved && this._reserved.has(name));
    this._reserve(name, null);
    if ((claims || parts) && !gutter) this._redrawForHighlight();
  }
  /**
   * @param {boolean} [isUpdating]
   */
  teardown(isUpdating) {
    if (!isUpdating) {
      this.dispatch("destroy");
      for (const record of this.active) {
        this._guard(record, "destroy", () => record.def.destroy && record.def.destroy(record.api));
      }
      for (const record of this.active) this._forget(record.def.name);
      this.active = [];
      this._derived = null;
      this._reserved = null;
      this._pointerSubs = null;
      this._declared = null;
      if (this._pointerWired) {
        for (const [name, handler] of this._pointerWired) {
          this.ctx.removeEventListener && this.ctx.removeEventListener(name, handler);
        }
        this._pointerWired = null;
      }
      if (this._reserveTimer != null) {
        clearTimeout(this._reserveTimer);
        this._reserveTimer = null;
      }
      if (this._highlightTimer != null) {
        clearTimeout(this._highlightTimer);
        this._highlightTimer = null;
      }
      if (this._updatedWired) {
        this.ctx.removeEventListener && this.ctx.removeEventListener("updated", this._onUpdated);
        this._updatedWired = false;
      }
    }
    this._layers.clear();
  }
};
/**
 * The answer `reservedBox()` gives when no plugin has reserved anything,
 * which is every chart that does not run a UI plugin. Frozen and shared so
 * the common path allocates nothing on a per-render read.
 */
__publicField(_WeaveHost, "NO_RESERVATION", Object.freeze({ left: 0, right: 0, top: 0, bottom: 0 }));
let WeaveHost = _WeaveHost;
_core__default.registerFeatures({ weave: WeaveHost });
function seriesEmitter(ctx, graphics) {
  const r = ctx && ctx.renderer;
  return r && r.kind && r.kind !== "svg" ? r : graphics;
}
function makeCustomSeriesClass(name, def) {
  const cls = class CustomSeries {
    /**
     * @param {any} w @param {any} ctx @param {any} xyRatios
     */
    constructor(w, ctx, xyRatios) {
      this.w = w;
      this.ctx = ctx;
      this.xyRatios = xyRatios;
      this._warned = false;
    }
    /**
     * @param {any[]} series parsed y-arrays (one per drawn series)
     * @param {string} [_ctype]
     * @param {number[]} [seriesIndices] realIndex per entry (combo dispatch)
     * @returns {any} the wrap group
     */
    draw(series, _ctype, seriesIndices) {
      var _a, _b;
      const w = this.w;
      const graphics = new Graphics(w, this.ctx);
      const emit = seriesEmitter(this.ctx, graphics);
      const ret = graphics.group({ class: "apexcharts-marks-series" });
      series.forEach((_s, idx) => {
        var _a2;
        const realIndex = Array.isArray(seriesIndices) ? seriesIndices[idx] : idx;
        const elSeries = graphics.group({
          class: "apexcharts-series",
          rel: realIndex + 1,
          seriesName: Utils.escapeString(w.seriesData.seriesNames[realIndex]),
          "data:realIndex": realIndex
        });
        const scales = this._scales(
          realIndex,
          (w.seriesData.series[realIndex] || []).length
        );
        const color = w.globals.colors[realIndex];
        const rawData = (
          /** @type {any} */
          ((_a2 = w.config.series[realIndex]) == null ? void 0 : _a2.data) || []
        );
        const xvals = w.seriesData.seriesX[realIndex] || [];
        const yvals = w.seriesData.series[realIndex] || [];
        w.globals.seriesXvalues[realIndex] = [];
        w.globals.seriesYvalues[realIndex] = [];
        if (typeof w.globals.pointsArray[realIndex] === "undefined") {
          w.globals.pointsArray[realIndex] = [];
        }
        for (let j = 0; j < yvals.length; j++) {
          const yVal = yvals[j];
          if (yVal === null || typeof yVal === "undefined") continue;
          const xVal = xvals[j];
          const xPx = scales.xAt(j, xVal);
          const yPx = scales.y(yVal);
          const api = this._api(emit, elSeries, realIndex, j);
          try {
            def.renderItem({
              datum: rawData[j],
              x: xPx,
              y: yPx,
              scales,
              api,
              seriesIndex: realIndex,
              dataPointIndex: j,
              color
            });
          } catch (e) {
            if (!this._warned) {
              console.warn(
                `[apexcharts] renderItem for series type "${name}" threw; skipping datum:`,
                e
              );
              this._warned = true;
            }
          }
          w.globals.seriesXvalues[realIndex][j] = xPx;
          w.globals.seriesYvalues[realIndex][j] = yPx;
          w.globals.pointsArray[realIndex][j] = [xPx, yPx];
        }
        graphics.setupEventDelegation(elSeries, ".apexcharts-marks-mark");
        ret.add(elSeries);
      });
      (_b = (_a = this.ctx.animations) == null ? void 0 : _a.animationCompleted) == null ? void 0 : _b.call(_a, ret);
      return ret;
    }
    /**
     * Series-space (elGraphical-local, translate-free) scales, matching how the
     * built-ins compute pixels, so custom marks align with axes and gridlines
     * and paint correctly on the elGraphical-local canvas.
     * @param {number} realIndex
     * @param {number} [nPts] number of data points (for categorical band sizing)
     */
    _scales(realIndex, nPts) {
      var _a, _b, _c, _d;
      const gl = this.w.globals;
      const cnf = this.w.config;
      const xRatio = this.xyRatios.xRatio;
      const yRatioArr = this.xyRatios.yRatio;
      const axis = (_b = (_a = gl.seriesYAxisReverseMap) == null ? void 0 : _a[realIndex]) != null ? _b : 0;
      const yr = Array.isArray(yRatioArr) ? (_c = yRatioArr[axis]) != null ? _c : yRatioArr[0] : yRatioArr;
      const maxYArr = (
        /** @type {any} */
        gl.maxYArr
      );
      const maxY = Array.isArray(maxYArr) && maxYArr.length ? (_d = maxYArr[axis]) != null ? _d : gl.maxY : gl.maxY;
      const gridWidth = gl.gridWidth;
      const gridHeight = gl.gridHeight;
      const catMode = !gl.isXNumeric;
      const n = nPts || gl.dataPoints || 1;
      const bandW = n > 0 ? gridWidth / n : gridWidth;
      const tickOn = cnf.xaxis.tickPlacement === "on";
      const x2 = (v) => xRatio ? (v - gl.minX) / xRatio : gridWidth / 2;
      const y = (v) => (maxY - v) / yr;
      const xAt = (index, v) => {
        if (!catMode) return x2(v);
        if (tickOn && n > 1) return index / (n - 1) * gridWidth;
        return (index + 0.5) * bandW;
      };
      const step = gl.minXDiff || 1;
      const band = catMode ? bandW : xRatio ? step / xRatio : gridWidth;
      return {
        x: x2,
        xAt,
        y,
        gridWidth,
        gridHeight,
        band
      };
    }
    /**
     * Per-datum primitive API. Each call emits immediately (canvas-aware via
     * `emit`), tags the node with the datum's identity, and adds it to the
     * series group; on canvas the tag/add are inert (marks live on the canvas,
     * events are coordinate-based).
     * @param {any} emit @param {any} elSeries @param {number} realIndex @param {number} j
     */
    _api(emit, elSeries, realIndex, j) {
      const tag = (el) => {
        if (el) {
          try {
            el.node.setAttribute("index", String(realIndex));
            el.node.setAttribute("j", String(j));
            el.node.classList.add("apexcharts-marks-mark");
          } catch (e) {
          }
          elSeries.add(el);
        }
        return el;
      };
      return {
        /** @param {any} o */
        path: (o = {}) => {
          var _a, _b, _c, _d, _e, _f, _g, _h, _i;
          return tag(
            emit.drawPath({
              d: o.d || "",
              stroke: (_a = o.stroke) != null ? _a : "#000",
              strokeWidth: (_c = (_b = o.width) != null ? _b : o.strokeWidth) != null ? _c : 1,
              fill: (_d = o.fill) != null ? _d : "none",
              fillOpacity: (_f = o.fillOpacity) != null ? _f : o.fill && o.fill !== "none" ? (_e = o.opacity) != null ? _e : 1 : 0,
              strokeOpacity: (_h = (_g = o.strokeOpacity) != null ? _g : o.opacity) != null ? _h : 1,
              strokeDashArray: (_i = o.dash) != null ? _i : 0,
              strokeLinecap: o.lineCap
            })
          );
        },
        /** @param {any} o */
        line: (o = {}) => {
          var _a, _b, _c, _d;
          return tag(
            emit.drawLine(
              o.x1,
              o.y1,
              o.x2,
              o.y2,
              (_a = o.stroke) != null ? _a : "#000",
              (_b = o.dash) != null ? _b : 0,
              (_d = (_c = o.width) != null ? _c : o.strokeWidth) != null ? _d : 1
            )
          );
        },
        /** @param {any} o */
        rect: (o = {}) => {
          var _a, _b, _c, _d, _e, _f, _g, _h;
          return tag(
            emit.drawRect(
              (_a = o.x) != null ? _a : 0,
              (_b = o.y) != null ? _b : 0,
              (_c = o.w) != null ? _c : 0,
              (_d = o.h) != null ? _d : 0,
              (_e = o.r) != null ? _e : 0,
              (_f = o.fill) != null ? _f : "#000",
              (_g = o.opacity) != null ? _g : 1,
              o.stroke != null ? (_h = o.strokeWidth) != null ? _h : 1 : null,
              o.stroke
            )
          );
        },
        /** @param {any} o */
        circle: (o = {}) => {
          var _a, _b, _c, _d, _e;
          return tag(
            emit.drawCircle((_a = o.r) != null ? _a : 0, {
              cx: (_b = o.cx) != null ? _b : 0,
              cy: (_c = o.cy) != null ? _c : 0,
              fill: (_d = o.fill) != null ? _d : "#000",
              stroke: o.stroke || "none",
              "stroke-width": (_e = o.strokeWidth) != null ? _e : o.stroke ? 1 : 0
            })
          );
        },
        /** @param {any} o */
        text: (o = {}) => {
          var _a, _b, _c, _d;
          return tag(
            emit.drawText({
              x: (_a = o.x) != null ? _a : 0,
              y: (_b = o.y) != null ? _b : 0,
              text: (_c = o.text) != null ? _c : "",
              textAnchor: (_d = o.anchor) != null ? _d : "start",
              fontSize: o.size,
              foreColor: o.color,
              fontWeight: o.weight
            })
          );
        }
      };
    }
  };
  cls.dataType = def.dataType || "xy";
  cls.yExtent = typeof def.yExtent === "function" ? def.yExtent : null;
  return cls;
}
_core__default._customSeriesFactory = makeCustomSeriesClass;
class OSThemeWatcher {
  /**
   * @param {any} w @param {any} ctx
   */
  constructor(w, ctx) {
    this.w = w;
    this.ctx = ctx;
    if (w.config.theme.follow !== "os" || !Environment.isBrowser()) return;
    let watcher = ctx._osTheme;
    if (!watcher) {
      watcher = new ye({
        host: (
          /** @type {any} */
          BrowserAPIs
        ),
        // Closes over `ctx` (stable across re-renders), NOT over `this`: a
        // fresh adapter is built whenever the modules are rebuilt.
        onChange({ mode: mode2, highContrast: highContrast2 }) {
          ctx.updateOptions(
            {
              theme: {
                mode: mode2,
                accessibility: {
                  colorBlindMode: highContrast2 ? "highContrast" : ""
                }
              }
            },
            false,
            true,
            false
          );
        }
      });
      const { scheme, contrast } = watcher.supports;
      if (!scheme && !contrast) {
        watcher.dispose();
        return;
      }
      ctx._osTheme = watcher;
    }
    const theme = w.config.theme;
    const { mode, highContrast } = watcher.state;
    if (watcher.supports.scheme) theme.mode = mode;
    if (highContrast) {
      theme.accessibility = theme.accessibility || {};
      theme.accessibility.colorBlindMode = "highContrast";
    }
  }
  /** Detach the media listeners and drop the watcher. */
  teardown() {
    var _a;
    (_a = this.ctx._osTheme) == null ? void 0 : _a.dispose();
    this.ctx._osTheme = null;
  }
}
_core__default.registerFeatures({ osThemeWatcher: OSThemeWatcher });
const TRANSFORM_KEY = "__apexcharts_series_transforms__";
if (!/** @type {any} */
globalThis[TRANSFORM_KEY]) {
  globalThis[TRANSFORM_KEY] = {};
}
function getTransforms() {
  return (
    /** @type {any} */
    globalThis[TRANSFORM_KEY]
  );
}
function registerSeriesTransform(name, fn) {
  if (!name || typeof name !== "string") {
    console.warn(
      "ApexCharts: registerSeriesTransform requires a non-empty name."
    );
    return;
  }
  if (typeof fn !== "function") {
    console.warn(
      `ApexCharts: registerSeriesTransform("${name}") expects a function (series, w) => series.`
    );
    return;
  }
  getTransforms()[name] = fn;
}
const ROW_SOURCE_KEY = "__apexcharts_row_sources__";
if (!/** @type {any} */
globalThis[ROW_SOURCE_KEY]) {
  globalThis[ROW_SOURCE_KEY] = {};
}
function getSources() {
  return (
    /** @type {any} */
    globalThis[ROW_SOURCE_KEY]
  );
}
function registerRowSource(name, fn) {
  if (!name || typeof name !== "string") {
    console.warn("ApexCharts: registerRowSource requires a non-empty name.");
    return;
  }
  if (typeof fn !== "function") {
    console.warn(
      `ApexCharts: registerRowSource("${name}") expects a function (w, opts) => series.`
    );
    return;
  }
  getSources()[name] = fn;
}
function collapsedIndices(gl) {
  return (gl.collapsedSeriesIndices || []).concat(
    gl.ancillaryCollapsedSeriesIndices || []
  );
}
function stashSeries(ser, gl) {
  const records = (gl.collapsedSeries || []).concat(
    gl.ancillaryCollapsedSeries || []
  );
  return ser.map((s, i) => {
    const _a = s || {}, { hidden: _hidden } = _a, rest = __objRest(_a, ["hidden"]);
    let data = rest.data;
    if (Array.isArray(data) && !data.length) {
      const rec = records.find((r) => r.index === i);
      if (rec && Array.isArray(rec.data)) data = rec.data;
    }
    return __spreadProps(__spreadValues({}, rest), { data: Array.isArray(data) ? data.slice() : data });
  });
}
function stdDev(values) {
  const n = values.length;
  if (n < 2) return 0;
  let sum = 0;
  for (let i = 0; i < n; i++) sum += values[i];
  const mean = sum / n;
  let acc = 0;
  for (let i = 0; i < n; i++) {
    const d = values[i] - mean;
    acc += d * d;
  }
  return Math.sqrt(acc / n);
}
function rowsByBin(values, edges) {
  const n = Math.max(0, edges.length - 1);
  const buckets = new Array(n);
  for (let k2 = 0; k2 < n; k2++) buckets[k2] = [];
  for (let i = 0; i < values.length; i++) {
    const k2 = N(values[i], edges);
    if (k2 >= 0) buckets[k2].push(values[i]);
  }
  return buckets;
}
function fiveNumberSummary(values, opts = {}) {
  if (!Array.isArray(values) || values.length === 0) return null;
  const sorted = values.slice().sort((a, b) => a - b);
  const q1 = x(sorted, 0.25);
  const median = x(sorted, 0.5);
  const q3 = x(sorted, 0.75);
  const iqr = q3 - q1;
  let lo = sorted[0];
  let hi = sorted[sorted.length - 1];
  let outliers = [];
  if (opts.whiskers === "tukey" && iqr > 0) {
    const loFence = q1 - 1.5 * iqr;
    const hiFence = q3 + 1.5 * iqr;
    let i = 0;
    while (i < sorted.length && sorted[i] < loFence) i++;
    let j = sorted.length - 1;
    while (j >= 0 && sorted[j] > hiFence) j--;
    if (i <= j) {
      lo = sorted[i];
      hi = sorted[j];
      outliers = sorted.slice(0, i).concat(sorted.slice(j + 1));
    }
  }
  return { summary: [lo, q1, median, q3, hi], outliers, iqr };
}
function kernelDensity(values, opts = {}) {
  if (!Array.isArray(values) || values.length === 0) return null;
  const sorted = values.slice().sort((a, b) => a - b);
  const n = sorted.length;
  let h = opts.bandwidth;
  if (!(typeof h === "number" && h > 0)) {
    const sd = stdDev(sorted);
    const iqr = x(sorted, 0.75) - x(sorted, 0.25);
    const spread = iqr > 0 ? Math.min(sd, iqr / 1.349) : sd;
    h = 0.9 * spread * Math.pow(n, -1 / 5);
  }
  if (!isFinite(h) || h <= 0) {
    const v = sorted[0];
    const eps = Math.abs(v) > 0 ? Math.abs(v) * 1e-3 : 1e-3;
    return {
      density: [
        [v - eps, 0],
        [v, 1],
        [v + eps, 0]
      ],
      bandwidth: eps
    };
  }
  const steps = Math.max(8, Math.floor(opts.resolution || 64));
  const lo = sorted[0] - 2 * h;
  const hi = sorted[n - 1] + 2 * h;
  const step = (hi - lo) / (steps - 1);
  const norm = 1 / (n * h * Math.sqrt(2 * Math.PI));
  const density = [];
  for (let g = 0; g < steps; g++) {
    const x2 = lo + g * step;
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const z = (x2 - sorted[i]) / h;
      sum += Math.exp(-0.5 * z * z);
    }
    density.push([x2, sum * norm]);
  }
  return { density, bandwidth: h };
}
function normalizeCounts(counts, opts = {}) {
  let out = counts.slice();
  if (opts.cumulative) {
    let acc = 0;
    out = out.map((c) => acc += c);
  }
  const total = counts.reduce((a, b) => a + b, 0);
  if (total <= 0) return out;
  if (opts.normalize === "relative") {
    return out.map((c) => c / total * 100);
  }
  if (opts.normalize === "density") {
    const w = opts.binWidth;
    if (typeof w === "number" && w > 0) return out.map((c) => c / (total * w));
  }
  return out;
}
function observationsOf(d, allowFlatY) {
  var _a;
  if (!d || typeof d !== "object" || Array.isArray(d)) return null;
  let raw = null;
  if (Array.isArray(d.points)) raw = d.points;
  else if (Array.isArray((_a = d.y) == null ? void 0 : _a.points)) raw = d.y.points;
  else if (allowFlatY && Array.isArray(d.y) && typeof d.y[0] === "number") {
    raw = d.y;
  }
  if (!raw) return null;
  const out = [];
  for (let i = 0; i < raw.length; i++) {
    const v = Utils.parseNumber(raw[i]);
    if (v !== null && isFinite(v)) out.push(v);
  }
  return out.length ? out : null;
}
function derivedStats(w, kind) {
  const all = w.statsDerived || (w.statsDerived = {});
  return all[kind] || (all[kind] = /* @__PURE__ */ new Map());
}
function deriveStat(derived, key, values, opts, fn) {
  const s = JSON.stringify(opts) + values;
  let hit = derived.get(key);
  if (!hit || hit.s !== s) derived.set(key, hit = { s, e: fn(values, opts) });
  return hit.e;
}
function isDerived(derived, key, value) {
  const e = (derived.get(key) || {}).e;
  return !!e && JSON.stringify(e.density || e.summary) === JSON.stringify(value);
}
function histogramValues(data) {
  const out = [];
  if (!Array.isArray(data)) return out;
  for (let i = 0; i < data.length; i++) {
    const d = data[i];
    let raw = d;
    if (Array.isArray(d)) raw = d.length === 1 ? d[0] : d[1];
    else if (d && typeof d === "object") raw = d.y !== void 0 ? d.y : d.x;
    const v = Utils.parseNumber(raw);
    if (v !== null && isFinite(v)) out.push(v);
  }
  return out;
}
function histogramTransform(ser, w) {
  var _a;
  const cnf = w.config;
  const gl = w.globals;
  if (!Array.isArray(ser)) return ser;
  if (!gl.histogramRawSeries) {
    gl.histogramRawSeries = stashSeries(ser, gl);
  }
  const raw = gl.histogramRawSeries;
  const hcfg = ((_a = cnf.plotOptions) == null ? void 0 : _a.histogram) || {};
  const perSeries = raw.map((s) => histogramValues(s == null ? void 0 : s.data));
  let all = [];
  if (perSeries.length === 1) {
    all = perSeries[0];
  } else {
    for (const vals of perSeries) all = all.concat(vals);
  }
  const binning = k(all, {
    bins: hcfg.bins,
    binWidth: hcfg.binWidth,
    range: hcfg.range
  });
  if (!binning) {
    w.histogramData = {
      edges: [],
      binWidth: 0,
      counts: [],
      rule: "",
      capped: false
    };
    return raw;
  }
  const { edges, binWidth } = binning;
  const counts = perSeries.map(
    (vals) => C(vals, edges)
  );
  w.histogramData = {
    edges,
    binWidth,
    counts,
    rule: binning.rule,
    capped: binning.capped
  };
  const collapsed = collapsedIndices(gl);
  w.seriesObservations = perSeries.map(
    (values, i) => ({
      values,
      byPoint: collapsed.indexOf(i) !== -1 ? [] : rowsByBin(values, edges)
    })
  );
  return raw.map((s, i) => {
    if (collapsed.indexOf(i) !== -1) return __spreadProps(__spreadValues({}, s), { data: [] });
    const ys = normalizeCounts(counts[i], {
      normalize: hcfg.normalize,
      cumulative: hcfg.cumulative,
      binWidth
    });
    const data = [];
    for (let k2 = 0; k2 < ys.length; k2++) {
      data.push({ x: (edges[k2] + edges[k2 + 1]) / 2, y: ys[k2] });
    }
    return __spreadProps(__spreadValues({}, s), { data });
  });
}
function boxPlotTransform(ser, w) {
  var _a, _b;
  return sampleTransform(
    ser,
    w,
    "boxPlot",
    { whiskers: ((_b = (_a = w.config.plotOptions) == null ? void 0 : _a.boxPlot) == null ? void 0 : _b.whiskers) || "minmax" },
    fiveNumberSummary,
    (d) => Array.isArray(d == null ? void 0 : d.y) && d.y.length === 5 && d.y,
    (d, est, values) => __spreadProps(__spreadValues({}, d), {
      y: est.summary,
      points: values
    })
  );
}
function violinTransform(ser, w) {
  var _a, _b;
  const kde = ((_b = (_a = w.config.plotOptions) == null ? void 0 : _a.violin) == null ? void 0 : _b.kde) || {};
  return sampleTransform(
    ser,
    w,
    "violin",
    { bandwidth: kde.bandwidth, resolution: kde.resolution },
    kernelDensity,
    (d) => {
      var _a2;
      return Array.isArray((_a2 = d == null ? void 0 : d.y) == null ? void 0 : _a2.density) && d.y.density.length && d.y.density;
    },
    (d, est, values) => __spreadProps(__spreadValues({}, d), {
      // Keep the rest of an object `y`: a summary given with the points still
      // draws the box lane.
      y: __spreadProps(__spreadValues({}, d.y && typeof d.y === "object" && !Array.isArray(d.y) ? d.y : {}), {
        density: est.density,
        points: values
      })
    })
  );
}
function sampleTransform(ser, w, type, opts, fn, statOf, write) {
  if (!Array.isArray(ser)) return ser;
  const derived = derivedStats(w, type);
  const observed = [];
  const out = ser.map((s, i) => {
    if (!Array.isArray(s == null ? void 0 : s.data) || s.type && s.type !== type) return s;
    let touched = false;
    const byPoint = new Array(s.data.length).fill(null);
    const data = s.data.map((d, j) => {
      const key = i + ":" + j;
      const stat = statOf(d);
      if (stat && !isDerived(derived, key, stat)) return d;
      const values = observationsOf(d, type === "violin");
      if (!values) return d;
      const est = deriveStat(derived, key, values, opts, fn);
      if (!est) return d;
      touched = true;
      byPoint[j] = values;
      return write(d, est, values);
    });
    if (touched) observed[i] = byPoint;
    return touched ? __spreadProps(__spreadValues({}, s), { data }) : s;
  });
  recordObservations(w, observed, ser.length);
  return out;
}
function recordObservations(w, observed, count) {
  if (!observed.length) return;
  const out = [];
  for (let i = 0; i < count; i++) {
    const byPoint = observed[i];
    if (!byPoint) {
      out.push(null);
      continue;
    }
    const values = [];
    for (const sample of byPoint) {
      if (sample) for (let k2 = 0; k2 < sample.length; k2++) values.push(sample[k2]);
    }
    out.push({ values, byPoint });
  }
  w.seriesObservations = out;
}
const DEFAULT_MAX_ROWS = 3e3;
function thinClusters(clusters, maxRows) {
  let total = 0;
  let widest = 0;
  for (const c of clusters) {
    total += c.length;
    if (c.length > widest) widest = c.length;
  }
  if (total <= maxRows) return { clusters, stride: 1, total, kept: total };
  const keptAt = (s) => {
    let n = 0;
    for (const c of clusters) n += Math.ceil(c.length / s);
    return n;
  };
  let stride = Math.max(2, Math.ceil(total / maxRows));
  while (stride < widest && keptAt(stride) > maxRows) stride++;
  let kept = 0;
  const out = clusters.map((rows) => {
    const keepList = [];
    for (let i = 0; i < rows.length; i += stride) keepList.push(rows[i]);
    kept += keepList.length;
    return keepList;
  });
  return { clusters: out, stride, total, kept };
}
function toUnitSeries(w, clusters, opts) {
  const maxRows = opts && opts.maxRows != null ? opts.maxRows : DEFAULT_MAX_ROWS;
  const thinned = thinClusters(
    clusters.map((c) => c.rows),
    maxRows
  );
  if (thinned.stride > 1) {
    console.warn(
      `ApexCharts: rowSeries() thinned ${thinned.total} rows to ${thinned.kept} (every ${thinned.stride}${thinned.stride === 2 ? "nd" : thinned.stride === 3 ? "rd" : "th"} row) to stay under maxRows=${maxRows}. Raise maxRows to draw more.`
    );
  }
  const colors = w.globals && w.globals.colors || [];
  return clusters.map((c, i) => {
    const fillColor = colors[c.realIndex] || colors[0];
    return {
      name: c.name,
      data: thinned.clusters[i].map((v, q) => __spreadValues({
        id: `${c.realIndex}:${i}:${q}`,
        x: c.name,
        y: v
      }, fillColor ? { fillColor } : {}))
    };
  });
}
function histogramRows(w, opts) {
  const gl = w.globals;
  const hd = w.histogramData;
  const raw = gl && gl.histogramRawSeries;
  if (!hd || !Array.isArray(hd.edges) || hd.edges.length < 2) return null;
  if (!Array.isArray(raw) || !raw.length) return null;
  const collapsed = collapsedIndices(gl);
  const edges = hd.edges;
  const clusters = [];
  raw.forEach((s, i) => {
    var _a;
    if (collapsed.indexOf(i) !== -1) return;
    const buckets = rowsByBin(histogramValues(s && s.data), edges);
    const seriesName = w.seriesData && ((_a = w.seriesData.seriesNames) == null ? void 0 : _a[i]) || (s == null ? void 0 : s.name);
    buckets.forEach((rows, k2) => {
      const range = `${formatEdge(edges[k2])}-${formatEdge(edges[k2 + 1])}`;
      clusters.push({
        // Only qualify by series when there is more than one to tell apart.
        name: raw.length > 1 && seriesName ? `${seriesName} ${range}` : range,
        realIndex: i,
        rows
      });
    });
  });
  return clusters.length ? toUnitSeries(w, clusters, opts) : null;
}
function formatEdge(v) {
  if (!isFinite(v)) return String(v);
  const r = Math.round(v);
  return Math.abs(v - r) < 1e-6 ? String(r) : String(Number(v.toFixed(2)));
}
function pointsRowSource(pick) {
  return (w, opts) => {
    var _a;
    const perSeries = pick(w);
    if (!Array.isArray(perSeries) || !perSeries.length) return null;
    const collapsed = w.globals ? collapsedIndices(w.globals) : [];
    const labels = w.globals && (((_a = w.globals.categoryLabels) == null ? void 0 : _a.length) ? w.globals.categoryLabels : w.globals.labels) || [];
    const clusters = [];
    perSeries.forEach((byCat, i) => {
      var _a2;
      if (collapsed.indexOf(i) !== -1) return;
      if (!Array.isArray(byCat)) return;
      const seriesName = w.seriesData && ((_a2 = w.seriesData.seriesNames) == null ? void 0 : _a2[i]);
      byCat.forEach((pts, j) => {
        const label = labels[j] != null ? String(labels[j]) : `#${j + 1}`;
        clusters.push({
          name: perSeries.length > 1 && seriesName ? `${seriesName} ${label}` : label,
          realIndex: i,
          rows: Array.isArray(pts) ? pts.slice() : []
        });
      });
    });
    return clusters.length ? toUnitSeries(w, clusters, opts) : null;
  };
}
const boxPlotRows = pointsRowSource((w) => {
  var _a;
  return (_a = w.candleData) == null ? void 0 : _a.seriesBoxPoints;
});
const violinRows = pointsRowSource((w) => {
  var _a;
  return (_a = w.violinData) == null ? void 0 : _a.seriesViolinPoints;
});
registerSeriesTransform("histogram", histogramTransform);
registerSeriesTransform("boxPlot", boxPlotTransform);
registerSeriesTransform("violin", violinTransform);
registerRowSource("histogram", histogramRows);
registerRowSource("boxPlot", boxPlotRows);
registerRowSource("violin", violinRows);
