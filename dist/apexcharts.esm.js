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
 * ApexCharts v8.11.0
 * (c) 2018-2026 ApexCharts
 * License: https://apexcharts.com/license/ (MIT notices: NOTICE.md)
 */
import * as _core from "apexcharts/core";
import _core__default from "apexcharts/core";
import { default as default2 } from "apexcharts/core";
const Scatter = _core.__apex_charts_Scatter;
const Animations = _core.__apex_Animations;
const computeStagger = _core.__apex_Animations_computeStagger;
const applyAnimationPolicy = _core.__apex_Animations_applyAnimationPolicy;
const prefersReducedMotion = _core.__apex_Animations_prefersReducedMotion;
const applyProgressiveReveal = _core.__apex_Animations_applyProgressiveReveal;
const easeInOutSine = _core.__apex_Easing_easeInOutSine;
const DEFAULT_EASING_NAME = _core.__apex_Easing_DEFAULT_EASING_NAME;
const cubicBezier = _core.__apex_Easing_cubicBezier;
const registerEasing = _core.__apex_Easing_registerEasing;
const resolveEasing = _core.__apex_Easing_resolveEasing;
const Base = _core.__apex_Base;
const register = _core.__apex_ChartFactory_register;
const getChartClass = _core.__apex_ChartFactory_getChartClass;
const isCustom = _core.__apex_ChartFactory_isCustom;
const Core = _core.__apex_Core;
const CoreUtils = _core.__apex_CoreUtils;
const Crosshairs = _core.__apex_Crosshairs;
const Data = _core.__apex_Data;
const DataLabels = _core.__apex_DataLabels;
const Events = _core.__apex_Events;
const Fill = _core.__apex_Fill;
const Filters = _core.__apex_Filters;
const Formatters = _core.__apex_Formatters;
const Graphics = _core.__apex_Graphics;
const Markers = _core.__apex_Markers;
const Range = _core.__apex_Range;
const Responsive = _core.__apex_Responsive;
const Scales = _core.__apex_Scales;
const Series = _core.__apex_Series;
const Theme = _core.__apex_Theme;
const TimeScale = _core.__apex_TimeScale;
const TitleSubtitle = _core.__apex_TitleSubtitle;
const Axes = _core.__apex_axes_Axes;
const AxesUtils = _core.__apex_axes_AxesUtils;
const Grid = _core.__apex_axes_Grid;
const XAxis$1 = _core.__apex_axes_XAxis;
const YAxis$1 = _core.__apex_axes_YAxis;
const Dimensions = _core.__apex_dimensions_Dimensions;
const DimGrid = _core.__apex_dimensions_Grid;
const Helpers$4 = _core.__apex_dimensions_Helpers;
const XAxis = _core.__apex_dimensions_XAxis;
const YAxis = _core.__apex_dimensions_YAxis;
const Destroy = _core.__apex_helpers_Destroy;
const InitCtxVariables = _core.__apex_helpers_InitCtxVariables;
const Localization = _core.__apex_helpers_Localization;
const UpdateHelpers = _core.__apex_helpers_UpdateHelpers;
const Config = _core.__apex_Config;
const Defaults = _core.__apex_Defaults;
const Globals = _core.__apex_Globals;
const Options = _core.__apex_Options;
const AxesTooltip = _core.__apex_tooltip_AxesTooltip;
const Intersect = _core.__apex_tooltip_Intersect;
const Labels = _core.__apex_tooltip_Labels;
const Marker = _core.__apex_tooltip_Marker;
const Position = _core.__apex_tooltip_Position;
const Tooltip = _core.__apex_tooltip_Tooltip;
const TooltipUtils = _core.__apex_tooltip_Utils;
const BrowserAPIs = _core.__apex_BrowserAPIs_BrowserAPIs;
const SSRDOMShim = _core.__apex_DOMShim_SSRDOMShim;
const SSRElement = _core.__apex_DOMShim_SSRElement;
const SSRClassList = _core.__apex_DOMShim_SSRClassList;
const parsePath = _core.__apex_PathMorphing_parsePath;
const morphPaths = _core.__apex_PathMorphing_morphPaths;
const pathBbox = _core.__apex_PathMorphing_pathBbox;
const arrayToPath = _core.__apex_PathMorphing_arrayToPath;
const SVGAnimationRunner = _core.__apex_SVGAnimation_SVGAnimationRunner;
const installAnimationMethods = _core.__apex_SVGAnimation_installAnimationMethods;
const SVGContainer = _core.__apex_SVGContainer;
const SVGElement = _core.__apex_SVGElement;
const SVGFilter = _core.__apex_SVGFilter_SVGFilter;
const FilterBuilder = _core.__apex_SVGFilter_FilterBuilder;
const installFilterMethods = _core.__apex_SVGFilter_installFilterMethods;
const SVGGradient = _core.__apex_SVGGradient_SVGGradient;
const SVGPattern = _core.__apex_SVGPattern_SVGPattern;
const SVG = _core.__apex_index_SVG;
const Box$1 = _core.__apex_index_Box;
const SVGNS = _core.__apex_math_SVGNS;
const Point = _core.__apex_math_Point;
const Matrix = _core.__apex_math_Matrix;
const Box = _core.__apex_math_Box;
const LINE_HEIGHT_RATIO = _core.__apex_Constants_LINE_HEIGHT_RATIO;
const NICE_SCALE_ALLOWED_MAG_MSD = _core.__apex_Constants_NICE_SCALE_ALLOWED_MAG_MSD;
const NICE_SCALE_DEFAULT_TICKS = _core.__apex_Constants_NICE_SCALE_DEFAULT_TICKS;
const DateTime = _core.__apex_DateTime;
const Environment = _core.__apex_Environment_Environment;
const PerformanceCache = _core.__apex_PerformanceCache;
const addResizeListener = _core.__apex_Resize_addResizeListener;
const removeResizeListener = _core.__apex_Resize_removeResizeListener;
const getThemePalettes = _core.__apex_ThemePalettes_getThemePalettes;
const Utils = _core.__apex_Utils;
const coreInternals = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  __apex_Animations: Animations,
  __apex_Animations_applyAnimationPolicy: applyAnimationPolicy,
  __apex_Animations_applyProgressiveReveal: applyProgressiveReveal,
  __apex_Animations_computeStagger: computeStagger,
  __apex_Animations_prefersReducedMotion: prefersReducedMotion,
  __apex_Base: Base,
  __apex_BrowserAPIs_BrowserAPIs: BrowserAPIs,
  __apex_ChartFactory_getChartClass: getChartClass,
  __apex_ChartFactory_isCustom: isCustom,
  __apex_ChartFactory_register: register,
  __apex_Config: Config,
  __apex_Constants_LINE_HEIGHT_RATIO: LINE_HEIGHT_RATIO,
  __apex_Constants_NICE_SCALE_ALLOWED_MAG_MSD: NICE_SCALE_ALLOWED_MAG_MSD,
  __apex_Constants_NICE_SCALE_DEFAULT_TICKS: NICE_SCALE_DEFAULT_TICKS,
  __apex_Core: Core,
  __apex_CoreUtils: CoreUtils,
  __apex_Crosshairs: Crosshairs,
  __apex_DOMShim_SSRClassList: SSRClassList,
  __apex_DOMShim_SSRDOMShim: SSRDOMShim,
  __apex_DOMShim_SSRElement: SSRElement,
  __apex_Data: Data,
  __apex_DataLabels: DataLabels,
  __apex_DateTime: DateTime,
  __apex_Defaults: Defaults,
  __apex_Easing_DEFAULT_EASING_NAME: DEFAULT_EASING_NAME,
  __apex_Easing_cubicBezier: cubicBezier,
  __apex_Easing_easeInOutSine: easeInOutSine,
  __apex_Easing_registerEasing: registerEasing,
  __apex_Easing_resolveEasing: resolveEasing,
  __apex_Environment_Environment: Environment,
  __apex_Events: Events,
  __apex_Fill: Fill,
  __apex_Filters: Filters,
  __apex_Formatters: Formatters,
  __apex_Globals: Globals,
  __apex_Graphics: Graphics,
  __apex_Markers: Markers,
  __apex_Options: Options,
  __apex_PathMorphing_arrayToPath: arrayToPath,
  __apex_PathMorphing_morphPaths: morphPaths,
  __apex_PathMorphing_parsePath: parsePath,
  __apex_PathMorphing_pathBbox: pathBbox,
  __apex_PerformanceCache: PerformanceCache,
  __apex_Range: Range,
  __apex_Resize_addResizeListener: addResizeListener,
  __apex_Resize_removeResizeListener: removeResizeListener,
  __apex_Responsive: Responsive,
  __apex_SVGAnimation_SVGAnimationRunner: SVGAnimationRunner,
  __apex_SVGAnimation_installAnimationMethods: installAnimationMethods,
  __apex_SVGContainer: SVGContainer,
  __apex_SVGElement: SVGElement,
  __apex_SVGFilter_FilterBuilder: FilterBuilder,
  __apex_SVGFilter_SVGFilter: SVGFilter,
  __apex_SVGFilter_installFilterMethods: installFilterMethods,
  __apex_SVGGradient_SVGGradient: SVGGradient,
  __apex_SVGPattern_SVGPattern: SVGPattern,
  __apex_Scales: Scales,
  __apex_Series: Series,
  __apex_Theme: Theme,
  __apex_ThemePalettes_getThemePalettes: getThemePalettes,
  __apex_TimeScale: TimeScale,
  __apex_TitleSubtitle: TitleSubtitle,
  __apex_Utils: Utils,
  __apex_axes_Axes: Axes,
  __apex_axes_AxesUtils: AxesUtils,
  __apex_axes_Grid: Grid,
  __apex_axes_XAxis: XAxis$1,
  __apex_axes_YAxis: YAxis$1,
  __apex_charts_Scatter: Scatter,
  __apex_dimensions_Dimensions: Dimensions,
  __apex_dimensions_Grid: DimGrid,
  __apex_dimensions_Helpers: Helpers$4,
  __apex_dimensions_XAxis: XAxis,
  __apex_dimensions_YAxis: YAxis,
  __apex_helpers_Destroy: Destroy,
  __apex_helpers_InitCtxVariables: InitCtxVariables,
  __apex_helpers_Localization: Localization,
  __apex_helpers_UpdateHelpers: UpdateHelpers,
  __apex_index_Box: Box$1,
  __apex_index_SVG: SVG,
  __apex_math_Box: Box,
  __apex_math_Matrix: Matrix,
  __apex_math_Point: Point,
  __apex_math_SVGNS: SVGNS,
  __apex_tooltip_AxesTooltip: AxesTooltip,
  __apex_tooltip_Intersect: Intersect,
  __apex_tooltip_Labels: Labels,
  __apex_tooltip_Marker: Marker,
  __apex_tooltip_Position: Position,
  __apex_tooltip_Tooltip: Tooltip,
  __apex_tooltip_Utils: TooltipUtils,
  default: _core__default
}, Symbol.toStringTag, { value: "Module" }));
const L = 1e3;
function T(t, e) {
  const n = t.length;
  if (0 === n) return NaN;
  if (1 === n) return t[0];
  const r = (n - 1) * e, s = Math.floor(r), i = Math.ceil(r);
  return s === i ? t[s] : t[s] + (t[i] - t[s]) * (r - s);
}
function j(t, e, n) {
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
      const e2 = T(t, 0.75) - T(t, 0.25);
      return e2 > 0 ? { width: 2 * e2 * Math.pow(r, -1 / 3), rule: "fd" } : { width: i(), rule: "sturges" };
    }
    case "auto": {
      const e2 = i(), n2 = T(t, 0.75) - T(t, 0.25);
      if (n2 <= 0) return { width: e2, rule: "sturges" };
      const s2 = 2 * n2 * Math.pow(r, -1 / 3);
      return s2 < e2 ? { width: s2, rule: "fd" } : { width: e2, rule: "sturges" };
    }
    default:
      return { width: i(), rule: "sturges" };
  }
}
function D(t, e = {}) {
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
    const t2 = j(n, o, "string" == typeof e.bins ? e.bins : "auto");
    l = t2.width, a = t2.rule;
  }
  (!Number.isFinite(l) || l <= 0) && (l = o);
  let c = Math.ceil(o / l);
  (!Number.isFinite(c) || c < 1) && (c = 1);
  let u = false;
  c > L && (c = L, u = true), l = o / c;
  const d = new Array(c + 1);
  for (let t2 = 0; t2 <= c; t2++) d[t2] = r + t2 * l;
  return d[c] = Math.max(d[c], s), { edges: d, binWidth: l, rule: a, capped: u };
}
function R(t, e) {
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
function F(t, e) {
  const n = new Array(Math.max(0, e.length - 1)).fill(0);
  for (let r = 0; r < t.length; r++) {
    const s = R(t[r], e);
    s >= 0 && n[s]++;
  }
  return n;
}
function Rt(t) {
  const e = t.getRootNode ? t.getRootNode() : null;
  return e && (9 === e.nodeType || 11 === e.nodeType && "host" in e) ? e : t.ownerDocument || document;
}
function Ft(t) {
  const e = "function" == typeof t.composedPath ? t.composedPath() : null;
  return (null == e ? void 0 : e.length) ? e[0] : t.target;
}
function Wt(t) {
  const e = [];
  let n = t;
  for (; n; ) {
    const t2 = Rt(n);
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
function Fe({ background: t, dark: e, designSystemPaper: n, fromVariant: r, light: s, mode: i }) {
  return t && "transparent" !== t ? t : "dark" === i ? r && n || e : s || "#fff";
}
class Ie {
  constructor(t = {}) {
    var _a;
    this.dark = null, this.contrast = null, this.handler = null;
    const e = (_a = t.host) != null ? _a : "undefined" == typeof window ? {} : window;
    if (this.dark = Ke(e, "(prefers-color-scheme: dark)"), this.contrast = Ke(e, "(prefers-contrast: more)"), !this.dark && !this.contrast) return;
    const n = t.onChange;
    n && (this.handler = () => n(this.state), _e(this.dark, this.handler), _e(this.contrast, this.handler));
  }
  get state() {
    var _a;
    var t, e;
    return { highContrast: (_a = null == (t = this.contrast) ? void 0 : t.matches) != null ? _a : false, mode: (null == (e = this.dark) ? void 0 : e.matches) ? "dark" : "light" };
  }
  get supports() {
    return { contrast: Oe(this.contrast), scheme: Oe(this.dark) };
  }
  dispose() {
    this.handler && (Pe(this.dark, this.handler), Pe(this.contrast, this.handler), this.handler = null), this.dark = null, this.contrast = null;
  }
}
function Ke(t, e) {
  var _a;
  var n;
  try {
    return (_a = null == (n = t.matchMedia) ? void 0 : n.call(t, e)) != null ? _a : null;
  } catch (e2) {
    return null;
  }
}
function Oe(t) {
  return !!t && "not all" !== t.media;
}
function _e(t, e) {
  t && ("function" == typeof t.addEventListener ? t.addEventListener("change", e) : "function" == typeof t.addListener && t.addListener(e));
}
function Pe(t, e) {
  t && ("function" == typeof t.removeEventListener ? t.removeEventListener("change", e) : "function" == typeof t.removeListener && t.removeListener(e));
}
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
    cloneEls.forEach((el, k) => {
      let cs = null;
      const value = (prop) => {
        cs = cs || BrowserAPIs.getComputedStyle(
          /** @type {any} */
          liveEls[k]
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
    return Fe({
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
      const blocks2 = cssText.match(/@font-face\s*\{[^}]*\}/gi) || [];
      blocks2.forEach((css) => {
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
    (el ? Wt(el) : Array.from(document.styleSheets || [])).forEach(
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
    const rangeDatetime = (type, x, value) => {
      if (typeof csvCfg.valueFormatter === "function") return false;
      if (type !== "rangeBar" && type !== "rangeArea") return false;
      if (!isDatetime || value == null || value === "") return false;
      if (typeof value !== "number" && !(value instanceof Date)) return false;
      if (gl.isBarHorizontal) return true;
      if (isDateCat(x)) return false;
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
      const x = d == null ? void 0 : Array.isArray(d) ? d[0] : d.x;
      return x instanceof Date ? x.getTime() : x;
    };
    const scaleCat = (i) => {
      const x = rowX(i);
      if (x == null) return "";
      if (!formatScaleX) return String(x);
      const label = xFormatter(x, x, { i, dateFormatter, w });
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
        head: (fields && multi ? keys.map((k) => `${name} ${k}`) : keys).map(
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
          const x = datum && typeof datum === "object" ? Array.isArray(datum) ? datum[0] : datum.x : void 0;
          return Object.values(fields).map((src) => {
            var _a3;
            const v = off ? void 0 : (_a3 = src == null ? void 0 : src[sI]) == null ? void 0 : _a3[i];
            if (Array.isArray(v)) return getFormattedValue(v.length);
            if (rangeDatetime(type, x, v)) {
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
            const x = String(cat);
            const n = seen.get(x) || 0;
            seen.set(x, n + 1);
            const key = `${n}:${x}`;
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
const apexchartsLegendCSS = ".apexcharts-flip-y{transform:scaleY(-1) translateY(-100%);transform-origin:top;transform-box:fill-box}.apexcharts-flip-x{transform:scaleX(-1);transform-origin:center;transform-box:fill-box}.apexcharts-legend{display:flex;overflow:auto;padding:0 10px}.apexcharts-legend.apexcharts-legend-group-horizontal{flex-direction:column}.apexcharts-legend-group{display:flex}.apexcharts-legend-group-vertical{flex-direction:column-reverse}.apexcharts-legend.apx-legend-position-bottom,.apexcharts-legend.apx-legend-position-top{flex-wrap:wrap}.apexcharts-legend.apx-legend-position-right,.apexcharts-legend.apx-legend-position-left{flex-direction:column;bottom:0}.apexcharts-legend.apx-legend-position-bottom.apexcharts-align-left,.apexcharts-legend.apx-legend-position-top.apexcharts-align-left,.apexcharts-legend.apx-legend-position-right,.apexcharts-legend.apx-legend-position-left{justify-content:flex-start;align-items:flex-start}.apexcharts-legend.apx-legend-position-bottom.apexcharts-align-center,.apexcharts-legend.apx-legend-position-top.apexcharts-align-center{justify-content:center;align-items:center}.apexcharts-legend.apx-legend-position-bottom.apexcharts-align-right,.apexcharts-legend.apx-legend-position-top.apexcharts-align-right{justify-content:flex-end;align-items:flex-end}.apexcharts-legend-series{cursor:pointer;line-height:normal;display:flex;align-items:center}.apexcharts-legend-text{position:relative;font-size:14px}.apexcharts-legend-text *,.apexcharts-legend-marker *{pointer-events:none}.apexcharts-legend-marker{position:relative;display:flex;align-items:center;justify-content:center;cursor:pointer;margin-right:1px}.apexcharts-legend-series.apexcharts-no-click{cursor:auto}.apexcharts-legend .apexcharts-hidden-zero-series,.apexcharts-legend .apexcharts-hidden-null-series{display:none!important}.apexcharts-inactive-legend{opacity:.45}";
let Helpers$3 = class Helpers {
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
  return toHex(a.map((v, k) => lerp(v, b[k], t)));
}
function toHex(c) {
  return "#" + c.slice(0, 3).map(toHexPair).join("") + (c[3] < 1 ? toHexPair(c[3] * 255) : "");
}
function normalizeHex(c) {
  const rgba = typeof c === "string" ? Utils.parseColor(c.trim()) : null;
  return rgba ? toHex(rgba) : "#000000";
}
function colorValueOf(w, i, j2) {
  const series = (
    /** @type {any} */
    w.config.series[i]
  );
  const datum = series && Array.isArray(series.data) ? series.data[j2] : null;
  return colorValueOfDatum(w, datum, i, j2);
}
function colorValueOfDatum(w, datum, i, j2) {
  var _a, _b, _c;
  if (!datum || typeof datum !== "object") return null;
  const accessor = (_c = (_b = (_a = w.config.plotOptions) == null ? void 0 : _a.treemap) == null ? void 0 : _b.colorScale) == null ? void 0 : _c.colorValue;
  let raw;
  if (typeof accessor === "function") {
    raw = accessor(datum, { seriesIndex: i, dataPointIndex: j2, w });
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
    for (let k = 0; k <= mid; k++) {
      out.push({ value: lerp(min, midpoint, k / mid), color: colors[k] });
    }
    for (let k = mid + 1; k < n; k++) {
      out.push({
        value: lerp(midpoint, max, (k - mid) / (n - 1 - mid)),
        color: colors[k]
      });
    }
    return out;
  }
  return colors.map((c, k) => ({
    value: lerp(min, max, k / (n - 1)),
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
    for (let j2 = 0; j2 < data.length; j2++) {
      const v = colorValueOfDatum(w, data[j2], i, j2);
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
    for (let k = 1; k < stops.length; k++) {
      const hi = stops[k];
      if (v <= hi.value) {
        const lo = stops[k - 1];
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
  const k = shadeIntensity * 1.25;
  if (w.globals.hasNegs || negRange) {
    return opts.reverseNegativeShade ? (p < 0 ? p : 1 - p) * k : p <= 0 ? 1 - (1 + p) * shadeIntensity : (1 - p) * shadeIntensity;
  }
  return chartType === "treemap" ? (1 - p) * k : 1 - p;
}
function readableOn(bg) {
  const hex = normalizeHex(bg).slice(0, 7);
  return Utils.getContrastRatio(hex, "#ffffff") >= Utils.getContrastRatio(hex, "#000000") ? "#ffffff" : "#000000";
}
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
    var _a, _b, _c, _d, _e2;
    const type = (_b = (_a = w == null ? void 0 : w.config) == null ? void 0 : _a.chart) == null ? void 0 : _b.type;
    if (!type) return null;
    return ((_e2 = (_d = (_c = w == null ? void 0 : w.config) == null ? void 0 : _c.plotOptions) == null ? void 0 : _d[type]) == null ? void 0 : _e2.colorScale) || null;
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
    var _a, _b, _c, _d, _e2, _f, _g, _h;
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
      const labelFontFamily = ((_e2 = cfg.labelStyle) == null ? void 0 : _e2.fontFamily) || w.config.chart.fontFamily;
      const fmt = this._getFormatter();
      const makeLabel = (text, x, y, anchor) => {
        const t = BrowserAPIs.createElementNS(SVG_NS, "text");
        t.setAttribute("x", String(x));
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
      let x;
      if (align === "start") x = edgePad;
      else if (align === "end") x = edgePad + Math.max(0, availableWidth);
      else x = edgePad + Math.max(0, availableWidth) / 2;
      elLegendWrap.style.left = x + userOffsetX + "px";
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
    var _a, _b, _c, _d, _e2, _f, _g;
    for (let i = 0; i < this._bandHitEls.length; i++) {
      const el = this._bandHitEls[i];
      (_a = el.removeEventListener) == null ? void 0 : _a.call(el, "mousemove", this._onBandEnter);
      (_b = el.removeEventListener) == null ? void 0 : _b.call(el, "mouseout", this._onBandLeave);
    }
    this._bandHitEls = [];
    this._activeBandIndex = -1;
    if (!((_c = this.ctx) == null ? void 0 : _c.events)) return;
    try {
      (_e2 = (_d = this.ctx.events).removeEventListener) == null ? void 0 : _e2.call(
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
    const j2 = opts.dataPointIndex;
    if (typeof i !== "number" || typeof j2 !== "number") return;
    if (!HeatmapGradientLegend.supports(w)) return;
    let val;
    if (this._continuous) {
      val = colorValueOf(w, i, j2);
    } else {
      val = (_c = (_b = (_a = w.seriesData) == null ? void 0 : _a.series) == null ? void 0 : _b[i]) == null ? void 0 : _c[j2];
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
      for (let j2 = 0; j2 < row.length; j2++) {
        const v = row[j2];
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
function nameAsHtml(name, out = name) {
  const s = String(name != null ? name : "");
  let text = out === name ? s : null;
  let tail = "";
  if (text === null) {
    const spellings = Array.isArray(name) ? [s, name.join(" ")] : [s];
    for (const sp of spellings) {
      if (out === sp || out === sp + ": ") {
        text = sp;
        tail = out === sp ? "" : ": ";
        break;
      }
    }
  }
  return text === null ? out : text.replace(/&/g, "&amp;").replace(/</g, "&lt;") + tail;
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
    for (const k of Object.keys(v)) {
      if (k === "_parent") continue;
      if (!Array.isArray(v)) strings.push(k);
      walk(v[k]);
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
    for (const k of Object.keys(v)) {
      const val = k === "_parent" ? v[k] : copy(v[k]);
      if (arr) c[k] = val;
      else {
        Object.defineProperty(c, str(k), {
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
function nodeAsInput(node) {
  if (!node || typeof node !== "object") return node;
  const changed = {};
  const c = node.color;
  if (typeof c === "string" || Array.isArray(c)) {
    const clean = Array.isArray(c) ? c.map(
      (x) => typeof x === "string" ? cssColor(x) : x
    ) : cssColor(c);
    if (Array.isArray(clean) ? clean.some((x, i) => x !== c[i]) : clean !== c) {
      changed.color = clean;
    }
  }
  if (Array.isArray(node.children)) {
    const kids = node.children.map(nodeAsInput);
    if (kids.some(
      (k, i) => k !== node.children[i]
    )) {
      changed.children = kids;
    }
  }
  return Object.keys(changed).length ? Object.assign(Object.create(Object.getPrototypeOf(node)), node, changed) : node;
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
      const j2 = lt + 4;
      if (s[j2] === ">") i = j2 + 1;
      else if (s.startsWith("->", j2)) i = j2 + 2;
      else {
        const a = s.indexOf("-->", j2);
        const b = s.indexOf("--!>", j2);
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
    let k = lt + (close ? 2 : 1);
    const nameStart = k;
    while (k < n && !SPACE.test(s[k]) && s[k] !== "/" && s[k] !== ">") k++;
    parts.push((close ? "/" : "") + s.slice(nameStart, k).toLowerCase());
    while (k < n) {
      const ch = s[k];
      if (SPACE.test(ch) || ch === "/") {
        k++;
        continue;
      }
      if (ch === ">") {
        k++;
        break;
      }
      let a = ch === "=" ? k + 1 : k;
      while (a < n && !SPACE.test(s[a]) && !"/>=".includes(s[a])) a++;
      parts.push("@" + s.slice(k, a).toLowerCase());
      k = a;
      while (k < n && SPACE.test(s[k])) k++;
      if (s[k] !== "=") continue;
      k++;
      while (k < n && SPACE.test(s[k])) k++;
      const q = s[k];
      if (q === '"' || q === "'") {
        const end = s.indexOf(q, k + 1);
        k = end < 0 ? n : end + 1;
      } else {
        while (k < n && !SPACE.test(s[k]) && s[k] !== ">") k++;
      }
    }
    i = k;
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
function cssColor(color) {
  return String(color != null ? color : "").replace(/[^#\w\s(),.%+\-/*]/g, "");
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
    this.legendHelpers = new Helpers$3(this);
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
    let shape2 = mShape;
    if (Array.isArray(mShape)) {
      shape2 = mShape[i];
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
        cssClass: `apexcharts-legend-marker apexcharts-marker apexcharts-marker-${shape2}`,
        seriesIndex: i,
        strokeWidth: mBorderWidth,
        size: mSize
      });
      if (w.config.legend.customLegendItems.length) {
        markerConfig.pointFillOpacity = 1;
      }
      const SVG2 = (
        /** @type {any} */
        globalThis.SVG
      );
      const SVGMarker = SVG2().addTo(elMarker).size("100%", "100%");
      const marker = new Graphics(this.w).drawMarker(0, 0, __spreadProps(__spreadValues({}, markerConfig), {
        pointFillColor: Array.isArray(fillcolor) ? fillcolor[i] : markerConfig.pointFillColor,
        shape: shape2
      }));
      marker.node.style.transform = shape2 === "triangle" ? "translate(50%, 45%)" : "translate(50%, 50%)";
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
    let x = 0;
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
    x = x + offsetX + w.config.legend.offsetX;
    y = y + offsetY + w.config.legend.offsetY;
    elLegendWrap.style.left = x + "px";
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
    var _a, _b, _c, _d, _e2, _f, _g, _h, _i;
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
    (_e2 = this.elZoomOut) == null ? void 0 : _e2.addEventListener("click", this.handleZoomOut.bind(this));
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
        Ft(e)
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
              move: function(x, y) {
                svgEl.setAttribute("x", x);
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
      const x = parseFloat(el.attr("x")) || 0;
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
        t: [x + w / 2, y],
        b: [x + w / 2, y + h],
        l: [x, y + h / 2],
        r: [x + w, y + h / 2],
        lt: [x, y],
        rt: [x + w, y],
        lb: [x, y + h],
        rb: [x + w, y + h]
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
    this.constraints = new Box$1(0, 0, w.layout.gridWidth, w.layout.gridHeight);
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
          let x = AxisMapping.dataXToPx(w, w.config.chart.selection.xaxis.min);
          let width = AxisMapping.dataXToPx(w, w.config.chart.selection.xaxis.max) - x;
          if (w.axisFlags.isRangeBar) {
            x = (w.config.chart.selection.xaxis.min - w.globals.yAxisScale[0].niceMin) / xyRatios.invertedYRatio;
            width = (w.config.chart.selection.xaxis.max - w.config.chart.selection.xaxis.min) / xyRatios.invertedYRatio;
          }
          const selectionRect = {
            x,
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
  drawSelectionRect({ x, y, width, height, translateX = 0, translateY = 0 }) {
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
          x,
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
          x,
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
    const x = parseFloat(rect.node.getAttribute("x")) || 0;
    const width = parseFloat(rect.node.getAttribute("width")) || 0;
    const left = this._clampPlotPx(x, maxPx);
    const right = this._clampPlotPx(x + width, maxPx);
    if (left === x && right === x + width) return;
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
    let x = Math.min(startX, endX);
    let y = Math.min(startY, endY);
    let width = Math.abs(endX - startX);
    let height = Math.abs(endY - startY);
    if (zoomtype === "x") {
      y = 0;
      height = plotH;
    } else if (zoomtype === "y") {
      x = 0;
      width = plotW;
    }
    const selectionRect = {
      x,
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
    let { x, y } = box;
    if (x < constraints.x) {
      x = constraints.x;
    }
    if (y < constraints.y) {
      y = constraints.y;
    }
    if (box.x2 > constraints.x2) {
      x = constraints.x2 - box.w;
    }
    if (box.y2 > constraints.y2) {
      y = constraints.y2 - box.h;
    }
    handler.move(x, y);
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
  _pushSample(x, t) {
    const s = this._m().samples;
    s.push({ x, t });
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
let Helpers$2 = class Helpers2 {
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
        const { x, y } = this.annoCtx.graphics.rotateAroundCenter(xAnno);
        xAnno.setAttribute("transform", `rotate(-90 ${x} ${y})`);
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
    const x = type === "x1" ? anno.x : anno.x2;
    const min = this.annoCtx.invertAxis ? w.globals.minY : w.globals.minX;
    const max = this.annoCtx.invertAxis ? w.globals.maxY : w.globals.maxX;
    const range = this.annoCtx.invertAxis ? w.globals.yRange[0] : w.globals.xRange;
    let clipped = false;
    const isPx = typeof x === "string" && x.includes("px");
    const isEdgeMarker = (x === void 0 || x === null) && anno.marker;
    if (!isPx && !isEdgeMarker && !this.hasXDomain()) {
      return { x: 0, clipped: true };
    }
    let xP = this.annoCtx.inversedReversedAxis ? (max - x) / (range / w.layout.gridWidth) : (x - min) / (range / w.layout.gridWidth);
    if (this.usesCategoryX()) {
      xP = this.getStringX(x);
    }
    if (typeof x === "string" && x.includes("px")) {
      xP = parseFloat(x);
    }
    if ((x === void 0 || x === null) && anno.marker) {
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
  getStringX(x) {
    var _a;
    const w = this.w;
    let rX = x;
    let catSlot = 0;
    if (w.config.xaxis.convertedCatToNumeric && w.labelData.categoryLabels.length) {
      const strX = String(x);
      catSlot = w.labelData.categoryLabels.findIndex(
        (l) => String(l) === strX
      ) + 1;
      x = catSlot;
    }
    const catIndex = w.labelData.labels.map(
      (item) => Array.isArray(item) ? item.join(" ") : item
    ).indexOf(x);
    const xLabel = w.dom.baseEl.querySelector(
      `.apexcharts-xaxis-texts-g text:nth-child(${catIndex + 1})`
    );
    if (xLabel) {
      rX = parseFloat((_a = xLabel.getAttribute("x")) != null ? _a : "0");
    } else if (catIndex > -1) {
      rX = w.axisFlags.isXNumeric ? (x - w.globals.minX) / (w.globals.xRange / w.layout.gridWidth) : w.globals.padHorizontal + (catIndex + 0.5) * w.layout.gridWidth / w.globals.dataPoints;
    } else if (catSlot > 0 && Utils.isNumber(w.globals.xRange)) {
      rX = (catSlot - w.globals.minX) / (w.globals.xRange / w.layout.gridWidth);
    }
    return rX;
  }
};
class XAnnotations {
  /**
   * @param {import('./Annotations').default} annoCtx
   */
  constructor(annoCtx) {
    this.w = annoCtx.w;
    this.annoCtx = annoCtx;
    this.invertAxis = this.annoCtx.invertAxis;
    this.helpers = new Helpers$2(this.annoCtx);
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
    this.helpers = new Helpers$2(this.annoCtx);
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
    this.helpers = new Helpers$2(this.annoCtx);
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
    const x = resultX.x;
    const clipX = resultX.clipped;
    const resultY = this.helpers.getY1Y2("y1", anno);
    const y = resultY.yP;
    const clipY = resultY.clipped;
    if (!Utils.isNumber(x)) return;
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
        x + anno.marker.offsetX,
        y + anno.marker.offsetY,
        optsPoints
      );
      parent.appendChild(point.node);
      const tooltipTargets = [point.node];
      applyProgressiveReveal(point, x, w);
      const text = anno.label.text ? anno.label.text : "";
      const labelX = this.getConstrainedLabelX(
        text,
        x + anno.label.offsetX,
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
      applyProgressiveReveal(elText, x, w);
      if (anno.customSVG.SVG) {
        const g = this.annoCtx.graphics.group({
          class: "apexcharts-point-annotations-custom-svg " + anno.customSVG.cssClass
        });
        g.attr({
          transform: `translate(${x + anno.customSVG.offsetX}, ${y + anno.customSVG.offsetY})`
        });
        g.node.innerHTML = anno.customSVG.SVG;
        parent.appendChild(g.node);
        tooltipTargets.push(g.node);
      }
      if (anno.image.path) {
        const imgWidth = anno.image.width ? anno.image.width : 20;
        const imgHeight = anno.image.height ? anno.image.height : 20;
        point = this.annoCtx.addImage({
          x: x + anno.image.offsetX - imgWidth / 2,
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
  getConstrainedLabelX(text, x, label) {
    const w = this.w;
    if (!text) return x;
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
        leftEdge = x;
        rightEdge = x + labelWidth;
        break;
      case "end":
        leftEdge = x - labelWidth;
        rightEdge = x;
        break;
      default:
        leftEdge = x - labelWidth / 2;
        rightEdge = x + labelWidth / 2;
    }
    const padding = label.style.padding || {};
    leftEdge -= padding.left || 0;
    rightEdge += padding.right || 0;
    if (leftEdge < 0) {
      return x - leftEdge;
    }
    if (rightEdge > w.layout.gridWidth) {
      return x - (rightEdge - w.layout.gridWidth);
    }
    return x;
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
    this.helpers = new Helpers$2(this);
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
      x,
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
      x,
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
      x = 0,
      y = 0,
      width = 20,
      height = 20,
      appendTo = ".apexcharts-svg"
    } = params;
    const img = w.dom.Paper.image(path);
    img.size(width, height).move(x, y);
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
        const j2 = this.dataPointIndex;
        const isActuallyShared = ttCtx.tooltipUtil && ttCtx.tooltipUtil.isXoverlap(j2) && ttCtx.tooltipUtil.isInitialSeriesSameLen();
        if (isActuallyShared) return;
      }
      if (type === "heatmap" && !((_a = w.config.yaxis[0]) == null ? void 0 : _a.reversed)) {
        dSeries = -dSeries;
      }
      const total = this._getSeriesCount();
      let si = this.seriesIndex;
      for (let k = 1; k < total; k++) {
        let c = si + dSeries * k;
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
    for (let k = 0; k < n; k++, di += dir) {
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
    const { seriesIndex: i, dataPointIndex: j2 } = this;
    const w = this.w;
    const ttCtx = w.globals.tooltip;
    this._tooltipDismissed = false;
    w.interact.capturedSeriesIndex = i;
    w.interact.capturedDataPointIndex = j2;
    this._applyFocusClass(i, j2);
    if (!(ttCtx == null ? void 0 : ttCtx.ttItems)) return this._announce(this._buildPointLabel(i, j2));
    this._showTooltip(
      i,
      j2,
      /** @type {any} */
      ttCtx
    );
    if (w.config.tooltip.visible === false) {
      this._announce(this._buildPointLabel(i, j2));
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
  _showTooltip(i, j2, ttCtx) {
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
    this._setSyntheticEvent(i, j2, ttCtx);
    w.dom.baseEl.classList.add("apexcharts-tooltip-active");
    tooltipEl.classList.add("apexcharts-active");
    if (w.config.chart.accessibility.enabled && w.config.chart.accessibility.announcements.enabled) {
      tooltipEl.removeAttribute("aria-hidden");
    }
    if (this._isSliceChart() || type === "radialBar") {
      this._showTooltipNonAxis(i, j2, ttCtx, tooltipEl);
    } else if (type === "heatmap" || type === "treemap") {
      this._showTooltipHeatTree(i, j2, ttCtx, tooltipEl, type);
    } else if (this._isBarLikeSeries(i)) {
      this._showTooltipBar(i, j2, ttCtx);
    } else {
      this._showTooltipAxisLine(i, j2, ttCtx);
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
  _setSyntheticEvent(i, j2, ttCtx) {
    const w = this.w;
    const type = w.config.chart.type;
    let clientX = 0;
    let clientY = 0;
    const el = this._getFocusableElement(i, j2);
    const painted = el ? null : this._canvasCell(i, j2) || this._canvasMark(i, j2);
    if (el) {
      const rect = el.getBoundingClientRect();
      clientX = rect.left + rect.width / 2;
      clientY = rect.top + rect.height / 2;
    } else if (painted) {
      const plot = TooltipUtils.plotRect(w);
      clientX = plot.left + (painted.x + painted.width / 2) * plot.zoom;
      clientY = plot.top + (painted.y + painted.height / 2) * plot.zoom;
    } else if (w.globals.pointsArray && w.globals.pointsArray[i] && w.globals.pointsArray[i][j2]) {
      const pt = w.globals.pointsArray[i][j2];
      const elGrid = ttCtx.getElGrid && ttCtx.getElGrid();
      if (elGrid) {
        const plot = TooltipUtils.plotRect(w);
        clientX = plot.left + (pt[0] || 0) * plot.zoom;
        clientY = plot.top + (pt[1] || 0) * plot.zoom;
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
      if (w.globals.pointsArray && w.globals.pointsArray[i] && w.globals.pointsArray[i][j2]) {
        const pt = w.globals.pointsArray[i][j2];
        const elGrid = ttCtx.getElGrid && ttCtx.getElGrid();
        if (elGrid) {
          const plot = TooltipUtils.plotRect(w);
          clientX = plot.left + (pt[0] || 0) * plot.zoom;
          clientY = plot.top + (pt[1] || 0) * plot.zoom;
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
  _showTooltipBar(i, j2, ttCtx) {
    var _a, _b, _c, _d;
    const w = this.w;
    if (w.globals.comboCharts) {
      ttCtx.marker.resetPointsSize();
      this._enlargedScatterMarker = null;
    }
    const shared = ttCtx.tConfig.shared && (ttCtx.tooltipUtil.isXoverlap(j2) || w.globals.isBarHorizontal) && ttCtx.tooltipUtil.isInitialSeriesSameLen();
    const rangeData = (
      /** @type {any} */
      (_d = (_c = (_b = (_a = w.rangeData.seriesRange) == null ? void 0 : _a[i]) == null ? void 0 : _b[j2]) == null ? void 0 : _c.y) == null ? void 0 : _d[0]
    );
    ttCtx.tooltipLabels.drawSeriesTexts(__spreadProps(__spreadValues(__spreadValues({
      ttItems: ttCtx.ttItems,
      i,
      j: j2
    }, (rangeData == null ? void 0 : rangeData.y1) !== void 0 && { y1: rangeData.y1 }), (rangeData == null ? void 0 : rangeData.y2) !== void 0 && { y2: rangeData.y2 }), {
      shared
    }));
    const parent = `.apexcharts-series[data\\:realIndex='${i}']`;
    const elPath = this._canvasMark(i, j2) ? null : w.dom.Paper.findOne(
      `${parent} path[j='${j2}'], ${parent} circle[j='${j2}'], ${parent} rect[j='${j2}']`
    );
    if (elPath) {
      this._leaveHoveredBar();
      const graphics = new Graphics(this.w, this.ctx);
      graphics.pathMouseEnter(elPath, null);
      this._hoveredBarEl = elPath;
    }
    if (w.globals.isBarHorizontal) {
      const fixed = ttCtx.fixedTooltip;
      if (!fixed && !ttCtx.showOnIntersect && !TooltipUtils.isFollowCursor(w) && ttCtx.tooltipPosition.placeHorizontalSharedTooltip(j2)) {
        return;
      }
      const bar = this._focusedBarInWrap(i, j2, elPath, ttCtx);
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
            ttCtx.tooltipPosition.placeAroundBar(bar, plot, j2, i)
          );
        } else {
          const baseline = ttCtx.xyRatios && ttCtx.xyRatios.baseLineInvertedY != null ? plot.left + ttCtx.xyRatios.baseLineInvertedY : (plot.left + plot.right) / 2;
          let x = (bar.left + bar.right) / 2 < baseline ? bar.left - ttWidth : bar.right;
          if (TooltipUtils.isFollowCursor(w)) {
            const px = (bar.left + bar.right) / 2 - plot.left + 15;
            x = plot.left + (px + ttWidth > w.layout.gridWidth ? px - ttWidth : px);
          }
          const y = (bar.top + bar.bottom) / 2 - ttHeight / 2;
          tooltipEl.style.left = Math.max(Math.min(x, plot.right - ttWidth), plot.left) + "px";
          tooltipEl.style.top = Math.max(Math.min(y, plot.bottom - ttHeight), plot.top) + "px";
          delete tooltipEl.dataset.placement;
        }
      }
    } else if (this._pointerHoversOneMark(ttCtx)) {
      this._hoverFocusedMark(i, j2, elPath, ttCtx);
    } else {
      ttCtx.tooltipPosition.moveStickyTooltipOverBars(j2, i);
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
  _hoverFocusedMark(i, j2, elPath, ttCtx) {
    const w = this.w;
    const painted = this._canvasMark(i, j2);
    const node = !painted && (elPath == null ? void 0 : elPath.node) && [
      "apexcharts-bar-area",
      "apexcharts-candlestick-area",
      "apexcharts-boxPlot-area",
      "apexcharts-rangebar-area",
      "apexcharts-violin-area"
    ].some((c) => elPath.node.classList.contains(c)) ? elPath.node : null;
    if (!painted && !node) {
      ttCtx.tooltipPosition.moveStickyTooltipOverBars(j2, i);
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
  _focusedBarInWrap(i, j2, elPath, ttCtx) {
    var _a, _b, _c;
    const w = this.w;
    const isViolin = w.config.chart.type === "violin" || /** @type {any} */
    ((_a = w.config.series[i]) == null ? void 0 : _a.type) === "violin";
    const r = isViolin && ((_b = ttCtx.intersect) == null ? void 0 : _b.violinGlyphRect(i, j2)) || ((_c = elPath == null ? void 0 : elPath.node) == null ? void 0 : _c.getBoundingClientRect()) || this._canvasMarkRect(i, j2);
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
  _showTooltipAxisLine(i, j2, ttCtx) {
    var _a;
    const w = this.w;
    const type = w.config.chart.type;
    const sharedConfigured = ttCtx.tConfig.shared;
    const shared = sharedConfigured && ttCtx.tooltipUtil.isXoverlap(j2) && ttCtx.tooltipUtil.isInitialSeriesSameLen();
    ttCtx.tooltipLabels.drawSeriesTexts({
      ttItems: ttCtx.ttItems,
      i,
      j: j2,
      shared
    });
    const isScatterLike = type === "scatter" || type === "bubble" || type === "radar";
    const hasVisibleMarkers = w.globals.markers.largestSize > 0 && !w.globals.markers.batched && ((_a = this.ctx.renderer) == null ? void 0 : _a.kind) !== "canvas";
    const painted = this._pointerHoversOneMark(ttCtx) ? this._canvasMarker(i, j2) : null;
    if (painted) {
      this._hoverPaintedMarker(painted, ttCtx);
    } else if (isScatterLike || hasVisibleMarkers && !shared) {
      if (!this._showScatterBubblePoint(i, j2, ttCtx)) {
        ttCtx.tooltipPosition.moveDynamicPointOnHover(j2, i);
      }
    } else if (hasVisibleMarkers) {
      ttCtx.marker.enlargePoints(j2);
    } else if (shared) {
      ttCtx.tooltipPosition.moveDynamicPointsOnHover(j2);
    } else {
      ttCtx.tooltipPosition.moveDynamicPointOnHover(j2, i);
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
  _canvasMarker(i, j2) {
    const renderer = this.ctx.renderer;
    if (!renderer || renderer.kind !== "canvas" || typeof renderer.findMarker !== "function") {
      return null;
    }
    return renderer.findMarker(i, j2);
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
  _showScatterBubblePoint(i, j2, ttCtx) {
    const baseEl = this.w.dom.baseEl;
    if (this._enlargedScatterMarker) {
      ttCtx.marker.oldPointSize(this._enlargedScatterMarker);
      this._enlargedScatterMarker = null;
    }
    const seriesEl = baseEl.querySelector(
      `.apexcharts-series[data\\:realIndex='${i}']`
    );
    if (!seriesEl) return false;
    const markerEl = seriesEl.querySelector(`.apexcharts-marker[rel='${j2}']`);
    if (!markerEl) return false;
    ttCtx.marker.enlargeCurrentPoint(j2, markerEl);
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
  _showTooltipNonAxis(i, j2, ttCtx, tooltipEl) {
    ttCtx.tooltipLabels.drawSeriesTexts({
      ttItems: ttCtx.ttItems,
      i: i + j2,
      shared: false
    });
    const tooltipBound = tooltipEl.getBoundingClientRect();
    const ttWidth = tooltipBound.width || ttCtx.tooltipRect.ttWidth || 0;
    const ttHeight = tooltipBound.height || ttCtx.tooltipRect.ttHeight || 0;
    const anchor = ttCtx.getSliceAnchor(this._getFocusableElement(i, j2));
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
  _showTooltipHeatTree(i, j2, ttCtx, tooltipEl, type) {
    var _a, _b;
    const w = this.w;
    if (TooltipUtils.isFollowCursor(w) && this._hoverFocusedCell(i, j2, ttCtx)) {
      return;
    }
    ttCtx.tooltipLabels.drawSeriesTexts({
      ttItems: ttCtx.ttItems,
      i,
      j: j2,
      shared: false
    });
    const tooltipRect = tooltipEl.getBoundingClientRect();
    const ttWidth = tooltipRect.width || ttCtx.tooltipRect.ttWidth || 0;
    const ttHeight = tooltipRect.height || ttCtx.tooltipRect.ttHeight || 0;
    const rectClass = type === "heatmap" ? "apexcharts-heatmap-rect" : "apexcharts-treemap-rect";
    const cell = w.dom.baseEl.querySelector(`.${rectClass}[i='${i}'][j='${j2}']`);
    const painted = cell ? null : this._canvasCell(i, j2);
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
      let x = cellCx + cellWidth + ttWidth / 2;
      const y = cellCy + cellHeight / 2 - ttHeight / 2;
      if (cellCx + cellWidth > w.layout.gridWidth / 2) {
        x = cellCx - ttWidth / 2;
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
      tooltipEl.style.left = x + "px";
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
  _hoverFocusedCell(i, j2, ttCtx) {
    const w = this.w;
    const type = w.config.chart.type;
    const tooltipEl = ttCtx.getElTooltip();
    const cell = w.dom.baseEl.querySelector(
      `.apexcharts-${type}-rect[i='${i}'][j='${j2}']`
    );
    if (!tooltipEl || !cell && !this._canvasCell(i, j2)) return false;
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
    const found = !placed.noHit && w.interact.capturedSeriesIndex === i && w.interact.capturedDataPointIndex === j2;
    w.interact.capturedSeriesIndex = i;
    w.interact.capturedDataPointIndex = j2;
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
  _canvasCell(i, j2) {
    if (this.w.config.chart.type !== "heatmap") return null;
    const renderer = this.ctx.renderer;
    if (!renderer || renderer.kind !== "canvas" || typeof renderer.findCell !== "function") {
      return null;
    }
    return renderer.findCell(i, j2);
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
  _canvasMark(i, j2) {
    if (!this._isBarLikeSeries(i)) return null;
    const renderer = this.ctx.renderer;
    if (!renderer || renderer.kind !== "canvas" || typeof renderer.findMark !== "function") {
      return null;
    }
    return renderer.findMark(i, j2);
  }
  /**
   * Where `_canvasMark` puts the painted mark on screen, as a hovered SVG
   * path's getBoundingClientRect() would: from the plot's corner, through
   * any CSS zoom on the chart. Null when nothing was painted for the point.
   * @param {number} i
   * @param {number} j
   * @returns {{ left: number, top: number, right: number, bottom: number } | null}
   */
  _canvasMarkRect(i, j2) {
    const mark = this._canvasMark(i, j2);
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
  _applyFocusClass(i, j2) {
    this._removeFocusClass();
    const el = this._getFocusableElement(i, j2) || this._getBatchedFocusEl(i) || this._drawCanvasFocusRing(i, j2);
    if (el) {
      el.classList.add("apexcharts-keyboard-focused");
      el.setAttribute("role", "img");
      const label = this._buildPointLabel(i, j2);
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
  _drawCanvasFocusRing(i, j2) {
    const cell = this._canvasCell(i, j2);
    if (!cell) return this._drawCanvasMarkFocusRing(i, j2);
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
    ring.attr({ i, j: j2 });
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
  _drawCanvasMarkFocusRing(i, j2) {
    const mark = this._canvasMark(i, j2);
    if (!mark) return this._drawCanvasMarkerFocusRing(i, j2);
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
  _drawCanvasMarkerFocusRing(i, j2) {
    const marker = this._canvasMarker(i, j2);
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
  _buildPointLabel(i, j2) {
    var _a, _b, _c, _d, _e2, _f, _g, _h;
    const w = this.w;
    const type = w.config.chart.type;
    const seriesNames = w.seriesData.seriesNames || [];
    const series = w.seriesData.series || [];
    if (this._isSliceChart()) {
      const sliceLabel = (_b = ((_a = w.labelData) == null ? void 0 : _a.labels) && w.labelData.labels[j2]) != null ? _b : "";
      const value = Array.isArray(series) ? series[j2] : "";
      return sliceLabel ? `${sliceLabel}: ${value}` : `${value}`;
    }
    if (type === "radialBar") {
      const seriesName2 = seriesNames[i] || `Series ${i + 1}`;
      const value = Array.isArray(series) ? series[i] : "";
      return `${seriesName2}: ${value}`;
    }
    const seriesName = seriesNames[i] || `Series ${i + 1}`;
    const row = Array.isArray(series[i]) ? series[i] : [];
    const rawValue = row[j2];
    let formattedValue = rawValue == null ? "" : String(rawValue);
    const yFormatter = (_d = (_c = w.formatters) == null ? void 0 : _c.yLabelFormatters) == null ? void 0 : _d[i];
    if (typeof yFormatter === "function") {
      try {
        formattedValue = yFormatter(rawValue, {
          seriesIndex: i,
          dataPointIndex: j2,
          w
        });
      } catch (e) {
      }
    }
    let category = "";
    const categoryLabels = (_e2 = w.labelData) == null ? void 0 : _e2.categoryLabels;
    const seriesX = (_g = (_f = w.seriesData) == null ? void 0 : _f.seriesX) == null ? void 0 : _g[i];
    if (Array.isArray(categoryLabels) && categoryLabels[j2] != null) {
      category = String(categoryLabels[j2]);
    } else if (Array.isArray(seriesX) && seriesX[j2] != null) {
      const xFormatter = (_h = w.formatters) == null ? void 0 : _h.xLabelFormatter;
      if (typeof xFormatter === "function") {
        try {
          category = String(
            xFormatter(seriesX[j2], { seriesIndex: i, dataPointIndex: j2, w })
          );
        } catch (e) {
          category = String(seriesX[j2]);
        }
      } else {
        category = String(seriesX[j2]);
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
  _getFocusableElement(i, j2) {
    var _a, _b;
    const w = this.w;
    const type = w.config.chart.type;
    const baseEl = w.dom.baseEl;
    if (this._isSliceChart()) {
      return baseEl.querySelector(`.apexcharts-pie-area[j='${j2}']`);
    }
    if (type === "heatmap") {
      return baseEl.querySelector(
        `.apexcharts-heatmap-rect[i='${i}'][j='${j2}']`
      );
    }
    if (type === "treemap") {
      return baseEl.querySelector(
        `.apexcharts-treemap-rect[i='${i}'][j='${j2}']`
      );
    }
    if (type === "radialBar") {
      return baseEl.querySelector(`.apexcharts-radialbar-slice-${i}`);
    }
    if (this._isBarLikeSeries(i)) {
      if (this._canvasMark(i, j2)) return null;
      return (_a = this._seriesGroup(i)) == null ? void 0 : _a.querySelector(`path[j='${j2}']`);
    }
    return (_b = this._seriesGroup(i)) == null ? void 0 : _b.querySelector(`.apexcharts-marker[rel='${j2}']`);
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
    const x = seriesX[di];
    if (x === void 0) return true;
    return x >= gl.minX && x <= gl.maxX;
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
const CMD_RE = /([MmLlHhVvCcSsQqTtAaZz])([^MmLlHhVvCcSsQqTtAaZz]*)/g;
const NUM_RE = /[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/gi;
function mapPathAffine(d, ax, bx, ay, by, rk = 1) {
  const out = [];
  const x = (v) => ax * v + bx;
  const y = (v) => ay * v + by;
  CMD_RE.lastIndex = 0;
  let match;
  while ((match = CMD_RE.exec(d)) !== null) {
    const cmd = match[1].toUpperCase();
    const nums = (match[2].match(NUM_RE) || []).map(parseFloat);
    if (cmd === "Z") out.push("Z");
    else if (cmd === "H") for (const v of nums) out.push(`H ${x(v)}`);
    else if (cmd === "V") for (const v of nums) out.push(`V ${y(v)}`);
    else if (cmd === "A") {
      for (let i = 0; i + 6 < nums.length; i += 7) {
        out.push(
          `A ${nums[i] * rk} ${nums[i + 1] * rk} ${nums[i + 2]} ${nums[i + 3]} ${nums[i + 4]} ${x(nums[i + 5])} ${y(nums[i + 6])}`
        );
      }
    } else {
      const coords = [];
      for (let i = 0; i + 1 < nums.length; i += 2) {
        coords.push(`${x(nums[i])} ${y(nums[i + 1])}`);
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
  const c = [0, 1, 2].map((k) => Math.round(a[k] + (b[k] - a[k]) * t));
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
    const spans2 = [];
    const raw = intervalsAt(rowStart, rowStart + rowSize, horizontal);
    if (Array.isArray(raw)) {
      for (let s = 0; s < raw.length; s++) {
        const iv = raw[s];
        if (!iv) continue;
        const lo = Math.max(minorLo, Math.min(iv[0], iv[1]));
        const hi = Math.min(minorHi, Math.max(iv[0], iv[1]));
        if (hi > lo) spans2.push([lo, hi]);
      }
    }
    if (!spans2.length) spans2.push([minorLo, minorHi]);
    const totalLen = spans2.reduce((a, s) => a + (s[1] - s[0]), 0);
    const exact = spans2.map(
      (s) => totalLen > 0 ? (s[1] - s[0]) / totalLen * cols : cols / spans2.length
    );
    const share = exact.map((v) => Math.floor(v));
    let used = share.reduce((a, b) => a + b, 0);
    const byFrac = exact.map((v, i) => ({ i, frac: v - Math.floor(v) })).sort((a, b) => b.frac - a.frac);
    for (let k = 0; used < cols; k++, used++) {
      share[byFrac[k % byFrac.length].i]++;
    }
    for (let s = 0; s < spans2.length; s++) {
      const n = share[s];
      if (n <= 0) continue;
      const lo = spans2[s][0];
      const colSize = (spans2[s][1] - lo) / n;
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
function hilbertIndex(x, y, minX, minY, maxX, maxY) {
  let ix = maxX === minX ? 0 : Math.round(32767 * ((x - minX) / (maxX - minX)));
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
    const [x, y] = getXY(it);
    if (x < minX) minX = x;
    if (x > maxX) maxX = x;
    if (y < minY) minY = y;
    if (y > maxY) maxY = y;
    return [x, y];
  });
  return items.map((item, k) => ({
    item,
    d: hilbertIndex(pts[k][0], pts[k][1], minX, minY, maxX, maxY)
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
    for (let k = 0; k < pieces.length; k++) {
      const p = pieces[k];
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
  claimsTargetMark(realIndex, j2) {
    return !!(this._snapshot && this._snapshot.pieceIn && this._snapshot.mapping.has(`${realIndex}:${j2}`));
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
    const pt = svg.createSVGPoint();
    const hit = (x, y) => {
      pt.x = x;
      pt.y = y;
      const p = (
        /** @type {any} */
        probe
      );
      return p.isPointInFill(pt) || p.isPointInStroke(pt);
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
      for (let k = 0; k < ordered.length; k++) {
        const cell = cells[k];
        const dot = ordered[k];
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
      const x = cx != null ? parseFloat(cx) : num("x") + w / 2;
      const y = cx != null ? num("cy") : num("y") + h / 2;
      const r = (cx != null ? num("r") : Math.max(w, h) / 2) || 3;
      if (!isFinite(x) || !isFinite(y)) return;
      let list = into.get(i);
      if (!list) into.set(i, list = []);
      list.push({ el: dot, x, y, r, fill: dot.getAttribute("fill") });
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
    for (let k = 0; k < clusterIdx.length; k++) {
      const dots = (
        /** @type {any[]} */
        snap.sourceDots.get(clusterIdx[k])
      );
      const key = snap.keyOrder[clusterIdx[k]];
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
    for (let k = 0; k < pieces.length; k++) {
      pieces[k].delay = pieces.length > 1 ? k / (pieces.length - 1) * stagger : 0;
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
        const j2 = isNaN(jAttr) ? order++ : jAttr;
        const key = `${realIndex}:${j2}`;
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
        paths.forEach((p, j2) => {
          const d = p.getAttribute("d") || p.getAttribute("pathTo");
          if (!d) return;
          captured.push({
            realIndex,
            j: j2,
            d,
            fill: p.getAttribute("fill")
          });
        });
      });
    } else if (fam === "summary") {
      const byMark = /* @__PURE__ */ new Map();
      baseEl.querySelectorAll(`.apexcharts-${fromType}-area`).forEach((p) => {
        var _a2, _b;
        const j2 = parseInt((_a2 = p.getAttribute("j")) != null ? _a2 : "", 10);
        if (isNaN(j2)) return;
        const d = p.getAttribute("d") || p.getAttribute("pathTo");
        if (!d || !d.trim()) return;
        const group = typeof p.closest === "function" ? p.closest(".apexcharts-series") : null;
        const realIndex = parseInt((_b = group == null ? void 0 : group.getAttribute("data:realIndex")) != null ? _b : "0", 10) || 0;
        const key = `${realIndex}:${j2}`;
        const prev = byMark.get(key);
        if (prev) prev.d += ` ${d}`;
        else byMark.set(key, { realIndex, j: j2, d, fill: p.getAttribute("fill") });
      });
      Array.from(byMark.values()).sort((a, b) => a.realIndex - b.realIndex || a.j - b.j).forEach((m) => captured.push(m));
    } else if (fam === "partition") {
      if (fromType === "treemap") {
        const rectPath = (el) => {
          var _a2, _b, _c, _d;
          const x = parseFloat((_a2 = el.getAttribute("x")) != null ? _a2 : "");
          const y = parseFloat((_b = el.getAttribute("y")) != null ? _b : "");
          const width = parseFloat((_c = el.getAttribute("width")) != null ? _c : "");
          const height = parseFloat((_d = el.getAttribute("height")) != null ? _d : "");
          if (![x, y, width, height].every((v) => isFinite(v))) return null;
          return `M ${x} ${y} L ${x + width} ${y} L ${x + width} ${y + height} L ${x} ${y + height} Z`;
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
    const angle = (x, y) => Math.atan2(+x - centerX, centerY - +y) * 180 / Math.PI;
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
        for (let j2 = 0; j2 < data.length; j2++) keys.push(`${si}:${j2}`);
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
  getInitialPathFor(realIndex, j2) {
    if (!this._snapshot) return null;
    const entry = this._snapshot.mapping.get(`${realIndex}:${j2}`);
    if (!entry) return null;
    const { k, dx, dy } = this._oldToNew();
    return k === 1 && dx === 0 && dy === 0 ? entry.d : mapPathAffine(entry.d, k, dx, k, dy, k);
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
  getInitialPathAt(k) {
    return this.getInitialPathFor(k, 0);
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
    for (const k of this._snapshot.mapping.keys()) {
      if (typeof k === "string" && k.startsWith("key:")) return true;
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
  getInitialSlotFor(i, j2, n) {
    const box = this.getInitialBBoxFor(i);
    if (!box) return null;
    const cx = box.x + box.width / 2;
    const cy = box.y + box.height / 2;
    if (!(n > 1) || !(j2 >= 0)) return { x: cx, y: cy };
    const t = (Math.min(j2, n - 1) + 0.5) / n;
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
    const { k, dx, dy } = this._oldToNew();
    return {
      x: box.minX * k + dx,
      y: box.minY * k + dy,
      width: (box.maxX - box.minX) * k,
      height: (box.maxY - box.minY) * k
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
    const add = (x, y) => {
      if (!isFinite(x) || !isFinite(y)) return;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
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
        const x = cmd === "H" ? c[1] : cmd === "V" ? px : c[n - 2];
        const y = cmd === "H" ? py : cmd === "V" ? c[1] : c[n - 1];
        if (cmd === "A") {
          if (c[1]) {
            const hx = (px - x) / 2;
            const hy = (py - y) / 2;
            const f = (c[4] === c[5] ? -1 : 1) * Math.sqrt(Math.max(0, c[1] * c[1] / (hx * hx + hy * hy) - 1));
            const cx = px - hx + f * hy;
            const cy = py - hy - f * hx;
            const r = Math.hypot(px - cx, py - cy);
            const a0 = Math.atan2(py - cy, px - cx);
            const TAU = 2 * Math.PI;
            let sweep = Math.atan2(y - cy, x - cx) - a0;
            if (c[5] && sweep < 0) sweep += TAU;
            else if (!c[5] && sweep > 0) sweep -= TAU;
            for (let a = 0; a < TAU; a += Math.PI / 2) {
              const t = ((sweep > 0 ? a - a0 : a0 - a) % TAU + TAU) % TAU;
              if (t <= Math.abs(sweep)) add(cx + r * Math.cos(a), cy + r * Math.sin(a));
            }
          }
        } else if (cmd !== "H" && cmd !== "V") {
          for (let k = 1; k + 1 < n; k += 2) add(c[k], c[k + 1]);
        }
        add(x, y);
        px = x;
        py = y;
        if (cmd === "M") {
          sx = x;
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
    this._collectTargetMarks(snap.toType).forEach((t, k) => {
      if (!mapping.has(k)) mapping.set(k, { d: this._markD(t) });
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
function indexOfSeries(w, series) {
  if (typeof series === "number") return series;
  const list = w.config && w.config.series || [];
  for (let i = 0; i < list.length; i++) {
    if (list[i] && list[i].name === series) return i;
  }
  return -1;
}
function resolveClaimed(w, option, seriesIndex, fallback) {
  if (!w || !w.weaveClaims) return fallback;
  const list = w.weaveClaims.byOption.get(option);
  if (!list || !list.length) return fallback;
  let resolved = fallback;
  for (const claim of list) {
    for (const entry of claim.entries) {
      if (indexOfSeries(w, entry.series) === seriesIndex) resolved = entry.value;
    }
  }
  return resolved;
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
        x = 0,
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
          x,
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
        x = 0,
        y = 0,
        text = "",
        color,
        size,
        anchor = "start",
        weight
      } = opts;
      return add(
        graphics.drawText({
          x,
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
    const L2 = w.layout;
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
    const span = horizontal ? L2.gridHeight : L2.gridWidth;
    const band = banded && rowCount > 0 ? span / rowCount : 0;
    const rows = /* @__PURE__ */ new Map();
    if (banded) {
      const keys = isRangeBar ? w.labelData.labels : w.axisFlags.isXNumeric ? w.seriesData.seriesX[gl.maxValsInArrayIndex] || [] : [];
      keys.forEach((k, j2) => {
        if (!rows.has(k)) rows.set(k, j2);
      });
    }
    const x = banded ? (v) => band * ((rows.has(v) ? (
      /** @type {number} */
      rows.get(v)
    ) : v) + 0.5) : (v) => (v - gl.minX) / xRatio;
    const yaxisOf = (axis) => {
      const k = gl.seriesYAxisReverseMap && gl.seriesYAxisReverseMap[axis];
      return w.config.yaxis[k != null ? k : axis] || w.config.yaxis[0];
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
      const px = range ? (v - minY(axis)) / range * L2.gridWidth : 0;
      return reversed(axis) ? L2.gridWidth - px : px;
    } : (v, axis = 0) => {
      const f = logFraction(v, axis);
      if (f !== null) {
        return reversed(axis) ? f * L2.gridHeight : (1 - f) * L2.gridHeight;
      }
      return reversed(axis) ? (v - minY(axis)) / yr(axis) : (maxY(axis) - v) / yr(axis);
    };
    this._currentScales = {
      x,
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
      point: (vx, vy, axis = 0) => horizontal ? { x: y(vy, axis), y: x(vx) } : { x: x(vx), y: y(vy, axis) },
      gridWidth: L2.gridWidth,
      gridHeight: L2.gridHeight,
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
      const points = row.map((y, j2) => ({
        x: xs[j2] != null ? xs[j2] : j2,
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
        for (let j2 = 0; j2 < yvals.length; j2++) {
          const yVal = yvals[j2];
          if (yVal === null || typeof yVal === "undefined") continue;
          const xVal = xvals[j2];
          const xPx = scales.xAt(j2, xVal);
          const yPx = scales.y(yVal);
          const api = this._api(emit, elSeries, realIndex, j2);
          try {
            def.renderItem({
              datum: rawData[j2],
              x: xPx,
              y: yPx,
              scales,
              api,
              seriesIndex: realIndex,
              dataPointIndex: j2,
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
          w.globals.seriesXvalues[realIndex][j2] = xPx;
          w.globals.seriesYvalues[realIndex][j2] = yPx;
          w.globals.pointsArray[realIndex][j2] = [xPx, yPx];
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
      const x = (v) => xRatio ? (v - gl.minX) / xRatio : gridWidth / 2;
      const y = (v) => (maxY - v) / yr;
      const xAt = (index, v) => {
        if (!catMode) return x(v);
        if (tickOn && n > 1) return index / (n - 1) * gridWidth;
        return (index + 0.5) * bandW;
      };
      const step = gl.minXDiff || 1;
      const band = catMode ? bandW : xRatio ? step / xRatio : gridWidth;
      return {
        x,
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
    _api(emit, elSeries, realIndex, j2) {
      const tag = (el) => {
        if (el) {
          try {
            el.node.setAttribute("index", String(realIndex));
            el.node.setAttribute("j", String(j2));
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
          var _a, _b, _c, _d, _e2, _f, _g, _h, _i;
          return tag(
            emit.drawPath({
              d: o.d || "",
              stroke: (_a = o.stroke) != null ? _a : "#000",
              strokeWidth: (_c = (_b = o.width) != null ? _b : o.strokeWidth) != null ? _c : 1,
              fill: (_d = o.fill) != null ? _d : "none",
              fillOpacity: (_f = o.fillOpacity) != null ? _f : o.fill && o.fill !== "none" ? (_e2 = o.opacity) != null ? _e2 : 1 : 0,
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
          var _a, _b, _c, _d, _e2, _f, _g, _h;
          return tag(
            emit.drawRect(
              (_a = o.x) != null ? _a : 0,
              (_b = o.y) != null ? _b : 0,
              (_c = o.w) != null ? _c : 0,
              (_d = o.h) != null ? _d : 0,
              (_e2 = o.r) != null ? _e2 : 0,
              (_f = o.fill) != null ? _f : "#000",
              (_g = o.opacity) != null ? _g : 1,
              o.stroke != null ? (_h = o.strokeWidth) != null ? _h : 1 : null,
              o.stroke
            )
          );
        },
        /** @param {any} o */
        circle: (o = {}) => {
          var _a, _b, _c, _d, _e2;
          return tag(
            emit.drawCircle((_a = o.r) != null ? _a : 0, {
              cx: (_b = o.cx) != null ? _b : 0,
              cy: (_c = o.cy) != null ? _c : 0,
              fill: (_d = o.fill) != null ? _d : "#000",
              stroke: o.stroke || "none",
              "stroke-width": (_e2 = o.strokeWidth) != null ? _e2 : o.stroke ? 1 : 0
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
      watcher = new Ie({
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
  for (let k = 0; k < n; k++) buckets[k] = [];
  for (let i = 0; i < values.length; i++) {
    const k = R(values[i], edges);
    if (k >= 0) buckets[k].push(values[i]);
  }
  return buckets;
}
function fiveNumberSummary(values, opts = {}) {
  if (!Array.isArray(values) || values.length === 0) return null;
  const sorted = values.slice().sort((a, b) => a - b);
  const q1 = T(sorted, 0.25);
  const median = T(sorted, 0.5);
  const q3 = T(sorted, 0.75);
  const iqr = q3 - q1;
  let lo = sorted[0];
  let hi = sorted[sorted.length - 1];
  let outliers = [];
  if (opts.whiskers === "tukey" && iqr > 0) {
    const loFence = q1 - 1.5 * iqr;
    const hiFence = q3 + 1.5 * iqr;
    let i = 0;
    while (i < sorted.length && sorted[i] < loFence) i++;
    let j2 = sorted.length - 1;
    while (j2 >= 0 && sorted[j2] > hiFence) j2--;
    if (i <= j2) {
      lo = sorted[i];
      hi = sorted[j2];
      outliers = sorted.slice(0, i).concat(sorted.slice(j2 + 1));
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
    const iqr = T(sorted, 0.75) - T(sorted, 0.25);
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
    const x = lo + g * step;
    let sum = 0;
    for (let i = 0; i < n; i++) {
      const z = (x - sorted[i]) / h;
      sum += Math.exp(-0.5 * z * z);
    }
    density.push([x, sum * norm]);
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
  const binning = D(all, {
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
    (vals) => F(vals, edges)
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
    for (let k = 0; k < ys.length; k++) {
      data.push({ x: (edges[k] + edges[k + 1]) / 2, y: ys[k] });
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
    const data = s.data.map((d, j2) => {
      const key = i + ":" + j2;
      const stat = statOf(d);
      if (stat && !isDerived(derived, key, stat)) return d;
      const values = observationsOf(d, type === "violin");
      if (!values) return d;
      const est = deriveStat(derived, key, values, opts, fn);
      if (!est) return d;
      touched = true;
      byPoint[j2] = values;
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
      if (sample) for (let k = 0; k < sample.length; k++) values.push(sample[k]);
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
    buckets.forEach((rows, k) => {
      const range = `${formatEdge(edges[k])}-${formatEdge(edges[k + 1])}`;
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
      byCat.forEach((pts, j2) => {
        const label = labels[j2] != null ? String(labels[j2]) : `#${j2 + 1}`;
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
const resolveDataLabelOffset = (value, w, seriesIndex, dataPointIndex) => {
  if (typeof value !== "function") return value;
  const resolved = value({
    series: w.seriesData.series,
    seriesIndex,
    dataPointIndex,
    w
  });
  return Number.isFinite(resolved) ? resolved : 0;
};
class BarDataLabels {
  /**
   * @param {import('../../../charts/Bar').default} barCtx
   */
  constructor(barCtx) {
    this.w = barCtx.w;
    this.barCtx = barCtx;
    this.totalFormatter = this.w.config.plotOptions.bar.dataLabels.total.formatter;
    if (!this.totalFormatter) {
      this.totalFormatter = this.w.config.dataLabels.formatter;
    }
  }
  /** handleBarDataLabels is used to calculate the positions for the data-labels
   * It also sets the element's data attr for bars and calls drawCalculatedBarDataLabels()
   * After calculating, it also calls the function to draw data labels
   * @memberof Bar
   * @param {Record<string, any>} opts - bar properties used throughout the bar drawing function
   * @return {object} dataLabels node-element which you can append later
   **/
  handleBarDataLabels(opts) {
    var _a, _b, _c, _d, _e2, _f;
    const {
      x,
      y,
      y1,
      y2,
      i,
      j: j2,
      realIndex,
      columnGroupIndex,
      barHeight,
      barWidth,
      barXPosition,
      barYPosition,
      visibleSeries,
      hl,
      noLabel
    } = opts;
    const w = this.w;
    const graphics = new Graphics(this.barCtx.w);
    this.hlt = hl == null ? void 0 : hl.total;
    const steps = w.waterfallData && w.waterfallData.values;
    const waterfallStep = hl && hl.val != null ? hl.val : steps && steps[realIndex] && steps[realIndex][j2] != null ? steps[realIndex][j2] : null;
    const strokeWidth = Array.isArray(this.barCtx.strokeWidth) ? this.barCtx.strokeWidth[realIndex] : this.barCtx.strokeWidth;
    let bcx;
    let bcy;
    if (w.axisFlags.isXNumeric && !w.globals.isBarHorizontal) {
      bcx = x + barWidth * (visibleSeries + 1);
      bcy = y + barHeight * (visibleSeries + 1) - strokeWidth;
    } else {
      bcx = x + barWidth * visibleSeries;
      bcy = y + barHeight * visibleSeries;
    }
    let dataLabels = null;
    let totalDataLabels = null;
    let dataLabelsX = x;
    let dataLabelsY = y;
    let dataLabelsPos = (
      /** @type {any} */
      {}
    );
    const dataLabelsConfig = w.config.dataLabels;
    const barDataLabelsConfig = this.barCtx.barOptions.dataLabels;
    const barTotalDataLabelsConfig = this.barCtx.barOptions.dataLabels.total;
    if (typeof barYPosition !== "undefined" && (this.barCtx.isRangeBar || this.barCtx.isPyramid)) {
      bcy = barYPosition;
      dataLabelsY = barYPosition;
    }
    if (typeof barXPosition !== "undefined" && this.barCtx.isVerticalGroupedRangeBar) {
      bcx = barXPosition;
      dataLabelsX = barXPosition;
    }
    const offX = resolveDataLabelOffset(
      dataLabelsConfig.offsetX,
      w,
      realIndex,
      j2
    );
    const offY = resolveDataLabelOffset(
      dataLabelsConfig.offsetY,
      w,
      realIndex,
      j2
    );
    const val = (hl == null ? void 0 : hl.hide) ? void 0 : waterfallStep !== null ? waterfallStep : (
      // only RangeBar passes a range, vertical or horizontal
      y2 !== void 0 ? [y1, y2] : w.config.chart.stackType === "100%" ? (
        // Read the percentages globally rather than out of `series`.
        // Under `stackType: '100%'` BarStacked replaces `series` with
        // the percentage rows, and in a combo chart it narrows them to
        // just the series it draws as bars, so `series` is indexed by
        // bar position while `realIndex` counts every series. A line
        // ahead of a column pushed `realIndex` past the end and the
        // label read a value off `undefined` (#2429).
        w.globals.seriesPercent[realIndex][j2]
      ) : w.seriesData.series[realIndex][j2]
    );
    let text;
    let textRects = {
      width: 0,
      height: 0
    };
    if (dataLabelsConfig.enabled) {
      text = val === void 0 ? "" : dataLabelsConfig.formatter(val, __spreadProps(__spreadValues({}, w), {
        seriesIndex: realIndex,
        dataPointIndex: j2,
        w
      }));
      textRects = graphics.getTextRects(
        text,
        parseFloat(dataLabelsConfig.style.fontSize).toString(),
        dataLabelsConfig.style.fontFamily,
        void 0,
        true,
        dataLabelsConfig.style.fontWeight
      );
    }
    const drawTotal = w.config.chart.stacked && barTotalDataLabelsConfig.enabled && this.hlt !== false && this.drawsStackedTotal(realIndex);
    const totalText = drawTotal ? this.getStackedTotalDataLabel({ realIndex, j: j2 }) : void 0;
    const params = {
      drawTotal,
      totalText,
      x: (_a = hl == null ? void 0 : hl.x) != null ? _a : x,
      y: (_b = hl == null ? void 0 : hl.y) != null ? _b : y,
      neg: hl && hl.val != null ? hl.val < 0 : void 0,
      i,
      j: j2,
      realIndex,
      columnGroupIndex,
      bcx,
      bcy,
      barHeight: (_c = hl == null ? void 0 : hl.barHeight) != null ? _c : barHeight,
      barWidth: (_d = hl == null ? void 0 : hl.barWidth) != null ? _d : barWidth,
      textRects,
      strokeWidth,
      dataLabelsX,
      dataLabelsY,
      dataLabelsConfig,
      barDataLabelsConfig,
      barTotalDataLabelsConfig,
      offX,
      offY
    };
    if (this.barCtx.isHorizontal) {
      dataLabelsPos = this.calculateBarsDataLabelsPosition(params);
    } else {
      dataLabelsPos = this.calculateColumnsDataLabelsPosition(params);
    }
    if (waterfallStep !== null && this.barCtx.isHorizontal && barDataLabelsConfig.position === "center") {
      const box = (_f = (_e2 = w.waterfallData.geometry) == null ? void 0 : _e2[realIndex]) == null ? void 0 : _f[j2];
      if (box && box.horizontal) {
        dataLabelsPos.dataLabelsX = (box.levelStart + box.levelEnd) / 2 + offX;
      }
    }
    dataLabels = noLabel ? null : this.drawCalculatedDataLabels({
      x: dataLabelsPos.dataLabelsX,
      y: dataLabelsPos.dataLabelsY,
      neg: params.neg,
      val,
      text,
      i: realIndex,
      j: j2,
      barWidth: params.barWidth,
      barHeight: params.barHeight,
      textRects,
      dataLabelsConfig,
      keep: hl == null ? void 0 : hl.keep
    });
    if (drawTotal) {
      totalDataLabels = this.drawTotalDataLabels({
        x: dataLabelsPos.totalDataLabelsX,
        y: dataLabelsPos.totalDataLabelsY,
        barWidth,
        barHeight,
        realIndex,
        j: j2,
        textAnchor: dataLabelsPos.totalDataLabelsAnchor,
        val: totalText,
        rawVal: this.getStackedTotalValue({ realIndex, j: j2 }),
        dataLabelsConfig,
        barTotalDataLabelsConfig
      });
    }
    return {
      dataLabelsPos,
      dataLabels,
      totalDataLabels
    };
  }
  /**
   * True when this chart stacks in more than one group, so totals have to be
   * resolved per group rather than across the whole data point. A single-group
   * chart keeps every old code path exactly as it was. See #4173.
   */
  hasMultipleSeriesGroups() {
    return this.w.labelData.seriesGroups.length > 1;
  }
  /**
   * The series group `realIndex` belongs to, or null when totals are
   * chart-wide (the single-group case).
   * @param {number} realIndex
   * @returns {{groupIndex: number} | null}
   */
  getTotalGroupContext(realIndex) {
    if (!this.hasMultipleSeriesGroups()) return null;
    const groupIndex = this.barCtx.barHelpers.getSeriesGroupIndex(realIndex);
    if (groupIndex < 0) return null;
    return { groupIndex };
  }
  /**
   * Whether `realIndex` is the series that should draw the stacked total.
   *
   * That is the series capping the stack. With grouped stacks each group has
   * its own cap, so gating on the chart-wide `lastActiveBarSerieIndex` drew a
   * single total for the last group only. See #4173.
   * @param {number} realIndex
   */
  drawsStackedTotal(realIndex) {
    const byGroup = this.barCtx.lastActiveBarSerieIndexByGroup;
    const ctx = this.getTotalGroupContext(realIndex);
    if (ctx && byGroup && byGroup.length > ctx.groupIndex) {
      return byGroup[ctx.groupIndex] === realIndex;
    }
    return this.barCtx.lastActiveBarSerieIndex === realIndex;
  }
  /**
   * The raw (unformatted) stacked total at this data point. Split out of
   * getStackedTotalDataLabel so the label transition can count the total up
   * from its previous number and re-run the formatter itself each frame.
   * @param {{realIndex: any, j: any}} opts
   */
  getStackedTotalValue({ realIndex, j: j2 }) {
    if (this.hlt) return this.hlt.val;
    const w = this.w;
    const top = this.xStackTop(realIndex, j2);
    if (top) return top[3];
    const ctx = this.getTotalGroupContext(realIndex);
    const byGroups = w.seriesData.stackedSeriesTotalsByGroups;
    return ctx && byGroups && byGroups[ctx.groupIndex] ? byGroups[ctx.groupIndex][j2] : this.barCtx.stackedSeriesTotals[j2];
  }
  /**
   * The running stack at this bar's x (BarStacked `tops`) on a numeric axis,
   * where bars stack by x rather than by index.
   * @param {number} realIndex @param {number} j
   */
  xStackTop(realIndex, j2) {
    var _a, _b;
    const w = this.w;
    return w.axisFlags.isXNumeric && /** @type {any} */
    ((_b = (_a = this.barCtx.stacks) == null ? void 0 : _a[w.labelData.seriesGroupIndex[realIndex]]) == null ? void 0 : _b.tops.get(CoreUtils.stackKey(w, realIndex, j2)));
  }
  /**
   * The stacked total's text box, measured in the total's own font.
   * @param {any} text the formatted total
   */
  totalRects(text) {
    const s = this.barCtx.barOptions.dataLabels.total.style;
    return new Graphics(this.w).getTextRects(
      text,
      s.fontSize,
      s.fontFamily,
      void 0,
      true,
      s.fontWeight
    );
  }
  /** @param {{realIndex: any, j: any}} opts */
  getStackedTotalDataLabel({ realIndex, j: j2 }) {
    const w = this.w;
    let val = this.getStackedTotalValue({ realIndex, j: j2 });
    if (this.totalFormatter) {
      val = this.totalFormatter(val, __spreadProps(__spreadValues({}, w), {
        seriesIndex: realIndex,
        dataPointIndex: j2,
        w
      }));
    }
    return val;
  }
  /**
   * How many zero bars ahead of this one were dropped from its group, which
   * only `hideZeroBarsWhenGrouped` does (and never on a stack): 0 otherwise,
   * without asking for every bar.
   * @param {number} realIndex @param {number} j
   */
  zeroEncounters(realIndex, j2) {
    const w = this.w;
    return !w.config.chart.stacked && w.config.plotOptions.bar.hideZeroBarsWhenGrouped ? this.barCtx.barHelpers.getZeroValueEncounters({ i: realIndex, j: j2 }).zeroEncounters : 0;
  }
  /**
   * @param {Record<string, any>} opts
   */
  calculateColumnsDataLabelsPosition(opts) {
    var _a;
    const w = this.w;
    let {
      j: j2,
      realIndex,
      y,
      bcx,
      barWidth,
      barHeight,
      textRects,
      dataLabelsX,
      dataLabelsY,
      dataLabelsConfig,
      barDataLabelsConfig,
      barTotalDataLabelsConfig,
      strokeWidth,
      offX,
      offY
    } = opts;
    let totalDataLabelsY;
    let totalDataLabelsX;
    const totalDataLabelsAnchor = "middle";
    const totalDataLabelsBcx = bcx;
    barHeight = Math.abs(barHeight);
    const vertical = w.config.plotOptions.bar.dataLabels.orientation === "vertical";
    const zeroEncounters = this.zeroEncounters(realIndex, j2);
    bcx = bcx - strokeWidth / 2;
    const dataPointsDividedWidth = w.layout.gridWidth / w.globals.dataPoints;
    if (this.barCtx.isVerticalGroupedRangeBar) {
      dataLabelsX += barWidth / 2;
    } else {
      if (w.axisFlags.isXNumeric) {
        dataLabelsX = bcx - barWidth / 2 + offX;
      } else {
        dataLabelsX = bcx - dataPointsDividedWidth + barWidth / 2 + offX;
      }
      if (zeroEncounters > 0) dataLabelsX -= barWidth * zeroEncounters;
    }
    if (vertical) {
      const offsetDLX = 2;
      dataLabelsX = dataLabelsX + textRects.height / 2 - strokeWidth / 2 - offsetDLX;
    }
    const valIsNegative = (_a = opts.neg) != null ? _a : w.seriesData.series[realIndex][j2] < 0;
    let newY = y;
    if (this.barCtx.isReversed) {
      newY = y + (valIsNegative ? barHeight : -barHeight);
    }
    switch (barDataLabelsConfig.position) {
      case "center":
        if (vertical) {
          if (valIsNegative) {
            dataLabelsY = newY - barHeight / 2 + offY;
          } else {
            dataLabelsY = newY + barHeight / 2 - offY;
          }
        } else {
          if (valIsNegative) {
            dataLabelsY = newY - barHeight / 2 + textRects.height / 2 + offY;
          } else {
            dataLabelsY = newY + barHeight / 2 + textRects.height / 2 - offY;
          }
        }
        break;
      case "bottom":
        if (vertical) {
          if (valIsNegative) {
            dataLabelsY = newY - barHeight + offY;
          } else {
            dataLabelsY = newY + barHeight - offY;
          }
        } else {
          if (valIsNegative) {
            dataLabelsY = newY - barHeight + textRects.height + strokeWidth + offY;
          } else {
            dataLabelsY = newY + barHeight - textRects.height / 2 + strokeWidth - offY;
          }
        }
        break;
      case "top":
        if (vertical) {
          if (valIsNegative) {
            dataLabelsY = newY + offY;
          } else {
            dataLabelsY = newY - offY;
          }
        } else {
          if (valIsNegative) {
            dataLabelsY = newY - textRects.height / 2 - offY;
          } else {
            dataLabelsY = newY + textRects.height + offY;
          }
        }
        break;
    }
    if (opts.drawTotal) {
      let lowestPrevY = newY;
      const totalGroupCtx = this.getTotalGroupContext(realIndex);
      const top = this.xStackTop(realIndex, j2);
      const stacks = top ? [] : (
        /** @type {any} */
        this.barCtx.stacks || []
      );
      if (top) {
        lowestPrevY = valIsNegative ? Math.max(newY, top[5]) : Math.min(newY, top[4]);
      }
      stacks.forEach((g, gi) => {
        if (totalGroupCtx && gi !== totalGroupCtx.groupIndex) return;
        g.prevY.forEach((arr) => {
          if (valIsNegative) {
            lowestPrevY = Math.max(arr[j2], lowestPrevY);
          } else {
            lowestPrevY = Math.min(arr[j2], lowestPrevY);
          }
        });
      });
      if (this.hlt) lowestPrevY = this.hlt.edge;
      const h = this.totalRects(opts.totalText).height;
      if (valIsNegative) {
        totalDataLabelsY = lowestPrevY + h * 0.77 - offY - barTotalDataLabelsConfig.offsetY;
      } else {
        totalDataLabelsY = lowestPrevY - h * 0.3 + offY + barTotalDataLabelsConfig.offsetY;
      }
      const xDivision = dataPointsDividedWidth;
      totalDataLabelsX = totalDataLabelsBcx + (w.axisFlags.isXNumeric ? -barWidth / 2 : barWidth / 2 - xDivision) + barTotalDataLabelsConfig.offsetX;
    }
    if (!w.config.chart.stacked) {
      if (dataLabelsY < 0) {
        dataLabelsY = 0 + strokeWidth;
      } else if (dataLabelsY + textRects.height / 3 > w.layout.gridHeight) {
        dataLabelsY = w.layout.gridHeight - strokeWidth;
      }
      const width = textRects.width;
      if (!vertical && !w.axisFlags.isXNumeric && width + strokeWidth * 2 < w.layout.gridWidth) {
        const anchorOffset = dataLabelsConfig.textAnchor === "start" ? 0 : dataLabelsConfig.textAnchor === "end" ? width : width / 2;
        const minX = anchorOffset + strokeWidth;
        const maxX = w.layout.gridWidth - (width - anchorOffset) - strokeWidth;
        if (dataLabelsX - offX < minX) {
          dataLabelsX = minX + offX;
        } else if (dataLabelsX - offX > maxX) {
          dataLabelsX = maxX + offX;
        }
      }
    }
    return {
      bcx,
      bcy: y,
      dataLabelsX,
      dataLabelsY,
      totalDataLabelsX,
      totalDataLabelsY,
      totalDataLabelsAnchor
    };
  }
  /**
   * @param {Record<string, any>} opts
   */
  calculateBarsDataLabelsPosition(opts) {
    var _a, _b;
    const w = this.w;
    let {
      x,
      j: j2,
      realIndex,
      bcy,
      barHeight,
      barWidth,
      textRects,
      dataLabelsX,
      strokeWidth,
      dataLabelsConfig,
      barDataLabelsConfig,
      barTotalDataLabelsConfig,
      offX,
      offY
    } = opts;
    const dataPointsDividedHeight = w.layout.gridHeight / w.globals.dataPoints;
    const zeroEncounters = this.zeroEncounters(realIndex, j2);
    barWidth = Math.abs(barWidth);
    let dataLabelsY;
    if (this.barCtx.isPyramid) {
      const centerOffset = (_a = textRects.centerOffset) != null ? _a : 0;
      dataLabelsY = bcy + barHeight / 2 + offY - centerOffset;
    } else {
      dataLabelsY = bcy - (this.barCtx.isRangeBar ? 0 : dataPointsDividedHeight) + barHeight / 2 + textRects.height / 2 + offY - 3;
    }
    if (zeroEncounters > 0) dataLabelsY -= barHeight * zeroEncounters;
    let totalDataLabelsX;
    let totalDataLabelsY;
    let totalDataLabelsAnchor = "start";
    const valIsNegative = (_b = opts.neg) != null ? _b : w.seriesData.series[realIndex][j2] < 0;
    let newX = x;
    if (this.barCtx.isReversed) {
      newX = x + (valIsNegative ? -barWidth : barWidth);
      totalDataLabelsAnchor = valIsNegative ? "start" : "end";
    }
    if (this.barCtx.isPyramid) {
      dataLabelsX = w.layout.gridWidth / 2 + offX;
    } else {
      switch (barDataLabelsConfig.position) {
        case "center":
          if (valIsNegative) {
            dataLabelsX = newX + barWidth / 2 - offX;
          } else {
            dataLabelsX = Math.max(textRects.width / 2, newX - barWidth / 2) + offX;
          }
          break;
        case "bottom":
          if (valIsNegative) {
            dataLabelsX = newX + barWidth - strokeWidth - offX;
          } else {
            dataLabelsX = newX - barWidth + strokeWidth + offX;
          }
          break;
        case "top":
          if (valIsNegative) {
            dataLabelsX = newX - strokeWidth - offX;
          } else {
            dataLabelsX = newX - strokeWidth + offX;
          }
          break;
      }
    }
    if (opts.drawTotal) {
      let lowestPrevX = newX;
      const totalGroupCtx = this.getTotalGroupContext(realIndex);
      const top = this.xStackTop(realIndex, j2);
      const stacks = top ? [] : (
        /** @type {any} */
        this.barCtx.stacks || []
      );
      if (top) {
        lowestPrevX = valIsNegative ? Math.min(newX, top[4]) : Math.max(newX, top[5]);
      }
      stacks.forEach((g, gi) => {
        if (totalGroupCtx && gi !== totalGroupCtx.groupIndex) return;
        g.prevX.forEach((arr) => {
          if (valIsNegative) {
            lowestPrevX = Math.min(arr[j2], lowestPrevX);
          } else {
            lowestPrevX = Math.max(arr[j2], lowestPrevX);
          }
        });
      });
      if (this.hlt) lowestPrevX = this.hlt.edge;
      const totalLabeltextRects = this.totalRects(opts.totalText);
      if (valIsNegative) {
        totalDataLabelsX = lowestPrevX - strokeWidth - offX - barTotalDataLabelsConfig.offsetX;
        totalDataLabelsAnchor = "end";
      } else {
        totalDataLabelsX = lowestPrevX + offX + barTotalDataLabelsConfig.offsetX + (this.barCtx.isReversed ? -(barWidth + strokeWidth) : strokeWidth);
      }
      totalDataLabelsY = dataLabelsY - textRects.height / 2 + totalLabeltextRects.height / 2 + barTotalDataLabelsConfig.offsetY + strokeWidth;
      if (w.globals.barGroups.length > 1 && !totalGroupCtx) {
        totalDataLabelsY = totalDataLabelsY - w.globals.barGroups.length / 2 * (barHeight / 2);
      }
    }
    if (!w.config.chart.stacked) {
      const flipped = valIsNegative && dataLabelsConfig.textAnchor !== "middle" ? dataLabelsConfig.textAnchor === "start" ? "end" : "start" : dataLabelsConfig.textAnchor;
      let spanLeft;
      if (barDataLabelsConfig.orientation === "vertical") {
        spanLeft = textRects.height / 2;
      } else if (flipped === "end") {
        spanLeft = textRects.width;
      } else if (flipped === "middle") {
        spanLeft = textRects.width / 2;
      } else {
        spanLeft = 0;
      }
      const span = barDataLabelsConfig.orientation === "vertical" ? textRects.height : textRects.width;
      const spanRight = span - spanLeft;
      if (dataLabelsX + spanRight > w.layout.gridWidth - strokeWidth) {
        dataLabelsX = w.layout.gridWidth - spanRight - strokeWidth;
      }
      if (dataLabelsX - spanLeft < strokeWidth) {
        dataLabelsX = spanLeft + strokeWidth;
      }
    }
    return {
      bcx: x,
      bcy,
      dataLabelsX,
      dataLabelsY,
      totalDataLabelsX,
      totalDataLabelsY,
      totalDataLabelsAnchor
    };
  }
  /** @param {{x: any, y: any, val: any, text?: any, neg?: boolean, i: any, j: any, textRects: any, barHeight: any, barWidth: any, dataLabelsConfig: any, keep?: boolean}} opts */
  drawCalculatedDataLabels({
    x,
    y,
    val,
    text,
    neg,
    i,
    // = realIndex
    j: j2,
    textRects,
    barHeight,
    barWidth,
    dataLabelsConfig,
    keep
  }) {
    var _a, _b, _c;
    const w = this.w;
    let rotate = "rotate(0)";
    if (w.config.plotOptions.bar.dataLabels.orientation === "vertical")
      rotate = `rotate(-90, ${x}, ${y})`;
    const dataLabels = new DataLabels(this.barCtx.w, this.barCtx.ctx);
    const graphics = new Graphics(this.barCtx.w);
    const formatter = dataLabelsConfig.formatter;
    let elDataLabelsWrap = null;
    const isSeriesCollapsed = w.globals.collapsedSeriesIndices.indexOf(i) > -1;
    const isSeriesCollapsing = (w.globals.collapsingSeriesIndices || []).indexOf(i) > -1;
    const dlKey = `${i}::${this.barCtx._keys(i)[j2]}`;
    if (isSeriesCollapsing) {
      const prev = (_a = w.globals.prevDataLabels) == null ? void 0 : _a.get(dlKey);
      if (prev && isFinite(prev.val)) {
        val = prev.val;
        text = void 0;
      }
    }
    if (dataLabelsConfig.enabled && (!isSeriesCollapsed || isSeriesCollapsing)) {
      elDataLabelsWrap = graphics.group({
        class: "apexcharts-data-labels",
        transform: rotate
      });
      const dlCfg = w.config.dataLabels;
      if (((_b = dlCfg.animate) == null ? void 0 : _b.enabled) || ((_c = dlCfg.countUp) == null ? void 0 : _c.enabled)) {
        elDataLabelsWrap.node.setAttribute("data:dlKey", dlKey);
        elDataLabelsWrap.node.setAttribute("data:dlJ", String(j2));
        if (typeof val === "number" && isFinite(val)) {
          elDataLabelsWrap.node.setAttribute("data:dlVal", String(val));
        }
      }
      if (val === void 0) {
        text = "";
      } else if (text === void 0) {
        text = formatter(val, __spreadProps(__spreadValues({}, w), {
          seriesIndex: i,
          dataPointIndex: j2,
          w
        }));
      }
      if (!val && w.config.plotOptions.bar.hideZeroBarsWhenGrouped) {
        text = "";
      }
      let anchor = dataLabelsConfig.textAnchor;
      if (w.config.plotOptions.bar.dataLabels.orientation === "vertical") {
        anchor = w.config.plotOptions.bar.dataLabels.position === "center" ? "middle" : (neg != null ? neg : w.seriesData.series[i][j2] < 0) ? "end" : "start";
      }
      if (this.barCtx.isRangeBar && this.barCtx.barOptions.dataLabels.hideOverflowingLabels && barWidth < textRects.width) {
        text = "";
      }
      if (w.config.chart.stacked && this.barCtx.barOptions.dataLabels.hideOverflowingLabels && // A collapsing series is measured against its NEW extent, which is
      // already zero, so this would blank a label whose bar is still at full
      // height on screen. It starts out fitting and fades away with the mark.
      !isSeriesCollapsing && !keep) {
        const vertical = w.config.plotOptions.bar.dataLabels.orientation === "vertical";
        const labelW = vertical ? textRects.height : textRects.width;
        const labelH = vertical ? textRects.width : textRects.height;
        if (this.barCtx.isHorizontal) {
          if (labelW / 1.6 > Math.abs(barWidth) || labelH > Math.abs(barHeight)) {
            text = "";
          }
        } else {
          if (labelH / 1.6 > Math.abs(barHeight) || labelW > Math.abs(barWidth)) {
            text = "";
          }
        }
      }
      const modifiedDataLabelsConfig = __spreadProps(__spreadValues({}, dataLabelsConfig), {
        textAnchor: anchor
      });
      if (this.barCtx.isHorizontal && val < 0) {
        if (anchor === "start") {
          modifiedDataLabelsConfig.textAnchor = "end";
        } else if (anchor === "end") {
          modifiedDataLabelsConfig.textAnchor = "start";
        }
      }
      dataLabels.plotDataLabelsText({
        x,
        y,
        text,
        i,
        j: j2,
        parent: elDataLabelsWrap,
        dataLabelsConfig: modifiedDataLabelsConfig,
        alwaysDrawDataLabel: true,
        offsetCorrection: true
      });
    }
    return elDataLabelsWrap;
  }
  /** @param {{ x?: any, y?: any, val?: any, rawVal?: any, realIndex?: any, j?: any, textAnchor?: any, barWidth?: any, barHeight?: any, dataLabelsConfig?: any, barTotalDataLabelsConfig?: any }} opts */
  drawTotalDataLabels({
    x,
    y,
    val,
    rawVal,
    realIndex,
    j: j2,
    textAnchor,
    barTotalDataLabelsConfig
  }) {
    var _a, _b;
    const graphics = new Graphics(this.barCtx.w);
    let totalDataLabelText;
    if (barTotalDataLabelsConfig.enabled && typeof x !== "undefined" && typeof y !== "undefined" && this.drawsStackedTotal(realIndex)) {
      totalDataLabelText = graphics.drawText({
        x,
        y,
        foreColor: barTotalDataLabelsConfig.style.color,
        text: val,
        textAnchor,
        fontFamily: barTotalDataLabelsConfig.style.fontFamily,
        fontSize: barTotalDataLabelsConfig.style.fontSize,
        fontWeight: barTotalDataLabelsConfig.style.fontWeight
      });
      totalDataLabelText.attr({
        class: "apexcharts-datalabel-total",
        cx: x,
        cy: y
      });
      const dlCfg = this.w.config.dataLabels;
      if (((_a = dlCfg.animate) == null ? void 0 : _a.enabled) || ((_b = dlCfg.countUp) == null ? void 0 : _b.enabled)) {
        const { groupIndex } = this.barCtx.barHelpers.getGroupIndex(realIndex);
        totalDataLabelText.node.setAttribute(
          "data:dlTotalKey",
          `${groupIndex}::${this.barCtx._keys(realIndex)[j2]}`
        );
        totalDataLabelText.node.setAttribute(
          "data:dlTotalSeries",
          String(realIndex)
        );
        if (typeof rawVal === "number" && isFinite(rawVal)) {
          totalDataLabelText.node.setAttribute("data:dlTotalVal", String(rawVal));
        }
      }
    }
    return totalDataLabelText;
  }
}
function isHistogramOverlay(w) {
  var _a, _b, _c, _d, _e2, _f, _g;
  if (((_b = (_a = w == null ? void 0 : w.config) == null ? void 0 : _a.chart) == null ? void 0 : _b.requestedType) !== "histogram") return false;
  if (((_d = (_c = w.config.plotOptions) == null ? void 0 : _c.histogram) == null ? void 0 : _d.overlap) === false) return false;
  return ((_g = (_f = (_e2 = w.seriesData) == null ? void 0 : _e2.series) == null ? void 0 : _f.length) != null ? _g : 0) > 1;
}
let Helpers$1 = class Helpers3 {
  /**
   * @param {Record<string, any>} barCtx
   */
  constructor(barCtx) {
    this.w = barCtx.w;
    this.barCtx = barCtx;
  }
  /**
   * @param {any[]} series
   * @param {any} [seriesIndex] a combo's real indices of `series`
   */
  initVariables(series, seriesIndex) {
    const w = this.w;
    this.seriesIndex = seriesIndex;
    this._slotXSpan = void 0;
    this.barCtx.series = series;
    this.barCtx.totalItems = 0;
    this.barCtx.seriesLen = 0;
    this.barCtx.visibleI = -1;
    this._bgOwner = void 0;
    for (let sl = 0; sl < series.length; sl++) {
      if (series[sl].length > 0) {
        this.barCtx.seriesLen = this.barCtx.seriesLen + 1;
        this.barCtx.totalItems += series[sl].length;
      }
    }
    const labels = w.labelData.labels;
    this.rows = w.globals.isBarHorizontal && w.axisFlags.isXNumeric && !this.barCtx.isRangeBar && w.seriesData.seriesX.some((s) => s == null ? void 0 : s.some((x, j2) => x !== labels[j2])) ? new Map(labels.map((x, r) => [x, r])) : null;
    this.arrBorderRadius = this.createBorderRadiusArr(w.seriesData.series);
    if (Utils.isSafari() && w.config.chart.stacked) {
      this.arrBorderRadius = this.arrBorderRadius.map(
        (brArr) => (
          /**
           * @param {any} _
           */
          brArr.map((_) => "none")
        )
      );
    }
    if (this.barCtx.seriesLen === 0) {
      this.barCtx.seriesLen = 1;
    }
  }
  /**
   * The x-span that one bar slot covers, in DATA units, on a numeric or
   * datetime axis. Returns 0 when it cannot be resolved, which leaves the
   * caller on its category-style fallback.
   *
   * `w.globals.minXDiff` cannot serve here on its own, for two reasons:
   *
   *  - It is the smallest gap WITHIN a series, minimised over series, so it
   *    never sees the gaps BETWEEN two series' x values. Series A on the 1st
   *    and the 4th plus series B on the 2nd gives minXDiff = 3 days while the
   *    axis really has a 1 day gap, and every bar is drawn 3 days wide, so
   *    neighbours overlap (#4885).
   *  - With one data point there are no gaps to measure at all and it is set
   *    to a 0.5 sentinel, so the slot fell back to the whole grid width and a
   *    single bar covered most of the chart. Range._handleSingleDataPoint pads
   *    the axis by ±2 units around a lone point (2 days for datetime, 2 for
   *    numeric), so one unit is a quarter of the resulting span. A user-set
   *    datetime xaxis.min / max is not padded and can be a month or a year
   *    wide: the slot is then DimGrid.loneDatetimeSlot on the initial window,
   *    the one the edge pad is sized on, so zoom and pan keep the two in step.
   *
   * Cached: the merge (DimGrid.unionMinXGap) is O(points × series) and every
   * series in a draw pass asks the same question.
   *
   * @returns {number}
   */
  barSlotXSpan() {
    const w = this.w;
    if (this._slotXSpan !== void 0) return this._slotXSpan;
    let slot = 0;
    if (w.globals.dataPoints <= 1) {
      const win = w.config.xaxis.type === "datetime" ? DimGrid.initialXSpan(w) : 0;
      const span = w.globals.maxX - w.globals.minX;
      slot = win > 0 ? DimGrid.loneDatetimeSlot(win) : span > 0 ? span / 4 : 0;
    } else {
      slot = DimGrid.barSlot(w, DimGrid.slotSeries(w, this.seriesIndex));
    }
    this._slotXSpan = slot;
    return slot;
  }
  /**
   * How many bars a column slot is divided by: the data points on a category
   * axis, and on a numeric one 1 plus every x strictly inside the axis range.
   * Only read when a numeric axis has no slot span, so counted then.
   * @returns {number}
   */
  visibleItems() {
    const g = this.w.globals;
    if (!this.w.axisFlags.isXNumeric) return g.dataPoints;
    let n = 1;
    const xs = this.w.seriesData.seriesX;
    this.barCtx.series.forEach(
      (s, sl) => {
        for (let j2 = 0; j2 < s.length; j2++) {
          if (xs[sl][j2] > g.minX && xs[sl][j2] < g.maxX) n++;
        }
      }
    );
    return n;
  }
  /**
   * The band a horizontal bar is drawn in: its x's band when the series do
   * not line up by index (see initVariables), else its index.
   * @param {number} realIndex @param {number} j
   */
  barRow(realIndex, j2) {
    var _a, _b, _c;
    return (_c = (_b = this.rows) == null ? void 0 : _b.get((_a = this.w.seriesData.seriesX[realIndex]) == null ? void 0 : _a[j2])) != null ? _c : j2;
  }
  /**
   * @param {number} realIndex
   */
  initialPositions(realIndex) {
    const w = this.w;
    let x, y, yDivision, xDivision, barHeight, barWidth, zeroH, zeroW;
    let dataPoints = w.globals.dataPoints;
    if (this.barCtx.isRangeBar) {
      dataPoints = w.labelData.labels.length;
    }
    let seriesLen = this.barCtx.seriesLen;
    if (w.config.plotOptions.bar.rangeBarGroupRows || isHistogramOverlay(w)) {
      seriesLen = 1;
    }
    if (this.barCtx.isHorizontal) {
      yDivision = w.layout.gridHeight / dataPoints;
      barHeight = yDivision / seriesLen;
      barHeight = barHeight * parseInt(this.barCtx.barOptions.barHeight, 10) / 100;
      if (String(this.barCtx.barOptions.barHeight).indexOf("%") === -1) {
        barHeight = parseInt(this.barCtx.barOptions.barHeight, 10);
      }
      zeroW = this.barCtx.baseLineInvertedY + w.globals.padHorizontal + (this.barCtx.isReversed ? w.layout.gridWidth : 0) - (this.barCtx.isReversed ? this.barCtx.baseLineInvertedY * 2 : 0);
      if (this.barCtx.isFunnel) {
        zeroW = w.layout.gridWidth / 2;
      }
      y = (yDivision - barHeight * this.barCtx.seriesLen) / 2;
    } else {
      const xRatio = this.barCtx.xRatio;
      const slotXSpan = w.axisFlags.isXNumeric ? this.barSlotXSpan() : 0;
      const bySlot = slotXSpan > 0 && slotXSpan / xRatio > 0;
      xDivision = w.config.xaxis.convertedCatToNumeric ? w.layout.gridWidth / w.globals.dataPoints : bySlot ? 0 : w.layout.gridWidth / this.visibleItems();
      barWidth = xDivision / seriesLen * parseInt(this.barCtx.barOptions.columnWidth, 10) / 100;
      if (w.axisFlags.isXNumeric) {
        if (bySlot) {
          xDivision = slotXSpan / xRatio;
        }
        barWidth = xDivision / seriesLen * parseInt(this.barCtx.barOptions.columnWidth, 10) / 100;
        if (barWidth < 1) {
          barWidth = 1;
        }
      }
      if (String(this.barCtx.barOptions.columnWidth).indexOf("%") === -1) {
        barWidth = parseInt(this.barCtx.barOptions.columnWidth, 10);
      }
      zeroH = w.layout.gridHeight - this.barCtx.baseLineY[this.barCtx.translationsIndex] - (this.barCtx.isReversed ? w.layout.gridHeight : 0) + (this.barCtx.isReversed ? this.barCtx.baseLineY[this.barCtx.translationsIndex] * 2 : 0);
      if (w.axisFlags.isXNumeric) {
        const xForNumericX = this.barCtx.getBarXForNumericXAxis({
          x,
          j: 0,
          realIndex,
          barWidth
        });
        x = xForNumericX.x;
      } else {
        x = w.globals.padHorizontal + Utils.noExponents(xDivision - barWidth * this.barCtx.seriesLen) / 2;
      }
    }
    w.globals.barHeight = barHeight;
    w.globals.barWidth = barWidth;
    return {
      x,
      y,
      yDivision,
      xDivision,
      barHeight,
      barWidth,
      zeroH,
      zeroW
    };
  }
  /**
   * @param {Record<string, any>} ctx
   */
  initializeStackedPrevVars(ctx) {
    ctx.stacks = ctx.w.labelData.seriesGroups.map(() => ({
      prevY: [],
      prevX: [],
      prevYF: [],
      prevXF: [],
      prevYVal: [],
      prevXVal: [],
      tops: /* @__PURE__ */ new Map()
    }));
  }
  /**
   * @param {Record<string, any>} ctx
   */
  initializeStackedXYVars(ctx) {
    ctx.stacks.forEach((g) => {
      g.xArrj = [];
      g.xArrjF = [];
      g.xArrjVal = [];
      g.yArrj = [];
      g.yArrjF = [];
      g.yArrjVal = [];
    });
  }
  /**
   * @param {any[]} series
   * @param {number} i
   * @param {number} j
   * @param {number} realIndex
   */
  getPathFillColor(series, i, j2, realIndex) {
    var _a;
    const w = this.w;
    const fill = new Fill(this.barCtx.w);
    let fillColor = null;
    const seriesNumber = this.barCtx.barOptions.distributed ? j2 : i;
    let useRangeColor = false;
    if (this.barCtx.barOptions.colors.ranges.length > 0) {
      const colorRange = this.barCtx.barOptions.colors.ranges;
      colorRange.map((range) => {
        if (series[i][j2] >= range.from && series[i][j2] <= range.to) {
          fillColor = range.color;
          useRangeColor = true;
        }
      });
    }
    const connectorFill = this.getDumbbellConnectorFill(i, j2);
    const datumFill = connectorFill || ((_a = w.config.series[realIndex].data[j2]) == null ? void 0 : _a.fill);
    const connector = this.barCtx.barOptions.isDumbbell ? w.config.plotOptions.bar.dumbbell.connector : null;
    let connectorOpacity;
    if (connector && connector.color) {
      fillColor = connector.color;
      connectorOpacity = connector.opacity;
    }
    const pathFill = fill.fillPath({
      seriesNumber: this.barCtx.barOptions.distributed ? seriesNumber : realIndex,
      dataPointIndex: j2,
      color: fillColor,
      opacity: connectorOpacity,
      value: series[i][j2],
      fillConfig: datumFill,
      fillType: (datumFill == null ? void 0 : datumFill.type) ? datumFill.type : Array.isArray(w.config.fill.type) ? w.config.fill.type[realIndex] : w.config.fill.type
    });
    return {
      color: pathFill,
      useRangeColor
    };
  }
  /**
   * The connector's fill for one dumbbell row, or null to leave the fill alone.
   *
   * Returns a gradient running from the colour of the measure at the low end to
   * the colour of the measure at the high end, which is the pair of dots the
   * connector is between. `w.dumbbellData.order` is what makes it per-row: the
   * merged interval is emitted low-to-high and no longer knows which measure
   * was which, so a chart-wide gradient would point the wrong way on any row
   * where the two cross.
   *
   * A user-set `connector.color` means a plain connector, and the `[lo, hi]`
   * form names no measures to take colours from; both leave the fill alone.
   *
   * @param {number} i @param {number} j
   * @returns {Record<string, any>|null}
   */
  getDumbbellConnectorFill(i, j2) {
    const w = this.w;
    if (!this.barCtx.barOptions.isDumbbell) return null;
    const dumbbell = w.dumbbellData;
    if (!dumbbell || dumbbell.form !== "series") return null;
    const connector = w.config.plotOptions.bar.dumbbell.connector;
    if (connector.color) return null;
    const order = dumbbell.order[j2];
    if (!order) return null;
    const from = w.globals.colors[order[0]];
    const to = w.globals.colors[order[1]];
    if (!from || !to) return null;
    return {
      type: "gradient",
      gradient: {
        // Along the connector: the value axis is x when the rows are
        // horizontal, y when they are columns.
        type: this.barCtx.isHorizontal ? "horizontal" : "vertical",
        gradientFrom: from,
        gradientTo: to,
        opacityFrom: connector.opacity,
        opacityTo: connector.opacity,
        stops: [0, 100],
        // A column's y runs down the screen, so its low end is at the BOTTOM
        // and the gradient has to be read the other way round to still start
        // at the low end's colour.
        inverseColors: !this.barCtx.isHorizontal
      }
    };
  }
  /**
   * @param {number} i
   * @param {number} j
   * @param {number} realIndex
   */
  getStrokeWidth(i, j2, realIndex) {
    let strokeWidth = 0;
    const w = this.w;
    if (typeof this.barCtx.series[i][j2] === "undefined" || this.barCtx.series[i][j2] === null || w.config.chart.type === "bar" && !this.barCtx.series[i][j2]) {
      this.barCtx.isNullValue = true;
    } else {
      this.barCtx.isNullValue = false;
    }
    if (w.config.stroke.show) {
      if (!this.barCtx.isNullValue) {
        strokeWidth = Array.isArray(this.barCtx.strokeWidth) ? this.barCtx.strokeWidth[realIndex] : this.barCtx.strokeWidth;
      }
    }
    return strokeWidth;
  }
  /**
   * Series indices bucketed into the stacks they actually draw in: one bucket
   * per series group, or a single bucket holding every series when the chart is
   * not grouped. Order within a bucket follows series order, which is stacking
   * order.
   *
   * `w.globals.columnSeries` (when set) is the combo chart's own list of which
   * series it draws as bars; a line or area series never occupies a stack
   * segment, so it is filtered out here rather than left to compete for the
   * outermost slot (#5296).
   *
   * @param {number} numSeries
   * @returns {number[][]}
   */
  getStackedSeriesIndices(numSeries) {
    const w = this.w;
    const groups = w.labelData.seriesGroups;
    const barIndices = w.globals.columnSeries ? new Set(
      /** @type {any} */
      w.globals.columnSeries.i
    ) : null;
    const isBar = (i) => !barIndices || barIndices.has(i);
    if (!groups || groups.length < 2) {
      const bucket = Array.from({ length: numSeries }, (_, i) => i).filter(isBar);
      return bucket.length ? [bucket] : [];
    }
    const buckets = Array.from({ length: groups.length }, () => []);
    const ungrouped = [];
    for (let i = 0; i < numSeries; i++) {
      if (!isBar(i)) continue;
      const g = this.getSeriesGroupIndex(i);
      if (g > -1) buckets[g].push(i);
      else ungrouped.push(i);
    }
    if (ungrouped.length) buckets.push(ungrouped);
    return buckets.filter((b) => b.length > 0);
  }
  /**
   * Which corners each bar rounds, as a [seriesIndex][dataPointIndex] grid of
   * 'top' | 'bottom' | 'both' | 'none'.
   *
   * A rounded corner belongs to the OUTSIDE of a stack, so this resolves, per
   * data point, the outermost segment on each side of the baseline; everything
   * sandwiched between them stays square.
   *
   * Crucially a "stack" is a series GROUP, not the whole chart. A grouped
   * stacked chart draws one independent stack per group, side by side, and each
   * one needs its own outermost segments. Resolving chart-wide instead put the
   * radius on the bottom of the first group's lowest series and the top of the
   * last group's highest, leaving every stack in between completely square, 
   * which is exactly how it looked: the first column rounded at the bottom, the
   * second at the top, and nothing else touched. Stacked totals already resolve
   * per group (see drawsStackedTotal, #4173); corners never got the same fix.
   *
   * plotOptions.bar.borderRadiusWhenStacked picks which ends round: 'all'
   * caps both the baseline and the far end, 'last' only the far end (#4845).
   *
   * A single-data-point chart used to hand its baseline segment 'top' (and a
   * solo segment 'top' instead of 'both'), which on a horizontal stack rounded
   * the first segment on its INNER edge and left a pill in the middle of the
   * bar (#4845). One data point is resolved like any other now.
   *
   * @param {any[]} series
   * @returns {string[][]}
   */
  createBorderRadiusArr(series) {
    const w = this.w;
    const alwaysApplyRadius = !this.w.config.chart.stacked || w.config.plotOptions.bar.borderRadius <= 0;
    const numSeries = series.length;
    const numColumns = Math.max(0, ...series.map((s) => (s == null ? void 0 : s.length) | 0));
    const output = Array.from(
      { length: numSeries },
      () => Array(numColumns).fill(alwaysApplyRadius ? "top" : "none")
    );
    if (alwaysApplyRadius) return output;
    const lastOnly = w.config.plotOptions.bar.borderRadiusWhenStacked === "last";
    const soloPositive = lastOnly ? "top" : "both";
    const soloNegative = lastOnly ? "bottom" : "both";
    const positiveBase = lastOnly ? "none" : "bottom";
    const negativeBase = lastOnly ? "none" : "top";
    for (const stack of this.getStackedSeriesIndices(numSeries)) {
      for (let j2 = 0; j2 < numColumns; j2++) {
        const positiveIndices = [];
        const negativeIndices = [];
        for (const i of stack) {
          const value = series[i][j2];
          if (value > 0) positiveIndices.push(i);
          else if (value < 0) negativeIndices.push(i);
        }
        if (positiveIndices.length > 0 && negativeIndices.length === 0) {
          if (positiveIndices.length === 1) {
            output[positiveIndices[0]][j2] = soloPositive;
          } else {
            const first = positiveIndices[0];
            const last = positiveIndices[positiveIndices.length - 1];
            for (const i of positiveIndices) {
              output[i][j2] = i === first ? positiveBase : i === last ? "top" : "none";
            }
          }
        } else if (negativeIndices.length > 0 && positiveIndices.length === 0) {
          if (negativeIndices.length === 1) {
            output[negativeIndices[0]][j2] = soloNegative;
          } else {
            const nearest = Math.min(...negativeIndices);
            const farthest = Math.max(...negativeIndices);
            for (const i of negativeIndices) {
              output[i][j2] = i === nearest ? negativeBase : i === farthest ? "bottom" : "none";
            }
          }
        } else if (positiveIndices.length > 0 && negativeIndices.length > 0) {
          const lastPositive = positiveIndices[positiveIndices.length - 1];
          for (const i of positiveIndices) {
            output[i][j2] = i === lastPositive ? "top" : "none";
          }
          const highestNegative = Math.max(...negativeIndices);
          for (const i of negativeIndices) {
            output[i][j2] = i === highestNegative ? "bottom" : "none";
          }
        }
      }
    }
    return output;
  }
  /** @param {{ j?: any, i?: any, x1?: any, x2?: any, y1?: any, y2?: any, bc?: any, elSeries?: any }} opts */
  barBackground({ j: j2, i, x1, x2, y1, y2, elSeries }) {
    const w = this.w;
    const colors = this.barCtx.barOptions.colors;
    if (!colors.backgroundBarColors.length) return;
    if (this._bgOwner === void 0) {
      this._bgOwner = new Series(w).getActiveConfigSeriesIndex();
    }
    if (this._bgOwner === i) {
      const graphics = new Graphics(w);
      if (j2 >= colors.backgroundBarColors.length) {
        j2 %= colors.backgroundBarColors.length;
      }
      const bcolor = colors.backgroundBarColors[j2];
      const rect = graphics.drawRect(
        typeof x1 !== "undefined" ? x1 : 0,
        typeof y1 !== "undefined" ? y1 : 0,
        typeof x2 !== "undefined" ? x2 : w.layout.gridWidth,
        typeof y2 !== "undefined" ? y2 : w.layout.gridHeight,
        colors.backgroundBarRadius,
        bcolor,
        colors.backgroundBarOpacity
      );
      elSeries.add(rect);
      rect.node.classList.add("apexcharts-backgroundBar");
    }
  }
  /**
   * The rect a column or bar is drawn as: its slot across the category axis
   * (`a`, `len`) and its two ends on the value axis (`v1` the baseline, `v2`
   * the value), with the stroke centred on the edges and the configured
   * corners rounded. getColumnPaths and getBarpaths build their bars here, and
   * so does the highlight filter's part, which is how a part lines up with its
   * whole to the sub-pixel.
   *
   * `base` is the rect collapsed onto its baseline, padded to the command
   * count of `pathTo` so the rise morphs cleanly.
   *
   * `insetWidth`, when given, is the stroke width used only for the sideways
   * inset along the slot (`a`/`len`); the value axis keeps `strokeWidth`. It
   * defaults to `strokeWidth`, so one width sets both directions. When
   * `strokeWidth` is the smaller (an empty segment of a stroked series), the
   * rect collapses onto its base edge inset by `insetWidth`, where its drawn
   * self starts.
   *
   * @param {{a: number, len: number, v1: number, v2: number, strokeWidth: any, insetWidth?: any, realIndex: number, j: number, dir: number, horizontal?: boolean}} o
   */
  barRect({
    a,
    len,
    v1,
    v2,
    strokeWidth,
    insetWidth,
    realIndex,
    j: j2,
    dir,
    horizontal
  }) {
    const w = this.w;
    const graphics = new Graphics(w);
    strokeWidth = Array.isArray(strokeWidth) ? strokeWidth[realIndex] : strokeWidth;
    if (!strokeWidth) strokeWidth = 0;
    if (insetWidth === void 0) {
      insetWidth = strokeWidth;
    } else {
      insetWidth = Array.isArray(insetWidth) ? insetWidth[realIndex] : insetWidth;
      if (!insetWidth) insetWidth = 0;
    }
    const datum = (
      /** @type {any} */
      w.config.series[realIndex].data[j2]
    );
    const offset = horizontal ? datum == null ? void 0 : datum.barHeightOffset : datum == null ? void 0 : datum.columnWidthOffset;
    if (offset) {
      a -= offset / 2;
      len += offset;
    }
    const strokeCenter = strokeWidth / 2;
    const insetCenter = insetWidth / 2;
    const direction = dir * (this.barCtx.isReversed ? -1 : 1);
    const empty = strokeWidth < insetWidth;
    const baseCenter = empty ? insetCenter : strokeCenter;
    let tip;
    const closing = w.config.plotOptions.bar.borderRadiusApplication === "around" || this.arrBorderRadius[realIndex][j2] === "both" ? " Z" : " z";
    let x1, x2, y1, y2, sl, squarePathTo;
    if (horizontal) {
      y1 = a + insetCenter;
      y2 = a + len - insetCenter;
      x1 = v1 + 1e-3 + baseCenter * direction;
      tip = v2 + 1e-3 - strokeCenter * direction;
      x2 = empty || (tip - x1) * (v2 - v1) < 0 ? x1 : tip;
      sl = graphics.line(x1, y2);
      squarePathTo = graphics.move(x1, y1) + graphics.line(x2, y1) + graphics.line(x2, y2) + sl + closing;
    } else {
      x1 = a + insetCenter;
      x2 = a + len - insetCenter;
      y1 = v1 + 1e-3 - baseCenter * direction;
      tip = v2 + 1e-3 + strokeCenter * direction;
      y2 = empty || (tip - y1) * (v2 - v1) < 0 ? y1 : tip;
      sl = graphics.line(x2, y1);
      squarePathTo = graphics.move(x1, y1) + graphics.line(x1, y2) + graphics.line(x2, y2) + sl + closing;
    }
    const radius = w.config.plotOptions.bar.borderRadius;
    let pathTo = squarePathTo;
    if (this.arrBorderRadius[realIndex][j2] !== "none") {
      pathTo = radius === 0 && isFinite(x1 + x2 + y1 + y2) ? squarePathTo.replace(" Z", ` L ${x1} ${y1} Z`).replace(/ L (\S+ \S+)(?= [LZ])/g, " L $1 C $1 $1 $1") + " " : graphics.roundPathCorners(squarePathTo, radius);
    }
    return {
      x1,
      x2,
      y1,
      y2,
      sl,
      closing,
      squarePathTo,
      pathTo,
      base: graphics.move(x1, y1) + graphics.line(x1, y1) + sl + sl + sl + sl + sl + graphics.line(x1, y1) + closing,
      // the value end before an empty segment folds it onto its base edge
      tip,
      strokeWidth,
      strokeCenter,
      direction
    };
  }
  /**
   * The sign a legend-hidden column had, read from the data its collapse
   * stored (its values are all 0 while hidden): 1, -1, or 0 when the series
   * is not hidden or the datum has no sign. A hidden layer then folds onto
   * the base edge of the side it left, where its neighbours' strokes run.
   * @param {number} realIndex @param {number} j
   * @returns {number}
   */
  collapsedSign(realIndex, j2) {
    var _a;
    const gl = this.w.globals;
    const lists = [
      [gl.collapsedSeriesIndices, gl.collapsedSeries],
      [gl.ancillaryCollapsedSeriesIndices, gl.ancillaryCollapsedSeries]
    ];
    for (const [indices, entries] of lists) {
      if (!indices || indices.indexOf(realIndex) < 0) continue;
      const c = (entries || []).find(
        (s) => s.index === realIndex
      );
      const d = (_a = c == null ? void 0 : c.data) == null ? void 0 : _a[j2];
      const v = Array.isArray(d) ? d[1] : d && typeof d === "object" ? d.y : d;
      return typeof v === "number" && v ? Math.sign(v) : 0;
    }
    return 0;
  }
  /** @param {{ barWidth?: any, barXPosition?: any, y1?: any, y2?: any, yRatio?: any, strokeWidth?: any, insetWidth?: any, isReversed?: any, series?: any, realIndex?: any, i?: any, j?: any, w?: any }} opts */
  getColumnPaths({
    barWidth,
    barXPosition,
    y1,
    y2,
    strokeWidth,
    insetWidth,
    series,
    realIndex,
    i,
    j: j2,
    w
  }) {
    var _a, _b, _c;
    const r = this.barRect({
      a: barXPosition,
      len: barWidth,
      v1: y1,
      v2: y2,
      strokeWidth,
      insetWidth,
      realIndex,
      j: j2,
      dir: this.collapsedSign(realIndex, j2) || (series[i][j2] >= 0 ? 1 : -1)
    });
    const { pathTo, squarePathTo, strokeCenter, direction } = r;
    y1 = r.y1;
    y2 = r.y2;
    let pathFrom = null;
    const morphFrom = (_b = (_a = this.barCtx.ctx) == null ? void 0 : _a.morphTypeChange) == null ? void 0 : _b.getInitialPathFor(
      realIndex,
      j2
    );
    if (morphFrom) {
      pathFrom = morphFrom;
    } else if (w.globals.previousPaths.length > 0) {
      pathFrom = this.barCtx.getPreviousPath(realIndex, j2, pathTo, squarePathTo);
    }
    if (pathFrom == null) {
      pathFrom = r.base;
    }
    if (w.config.chart.stacked) {
      const _ctx = this.barCtx.groupCtx;
      _ctx.yArrj.push(r.tip - strokeCenter * direction);
      const tip = strokeWidth < insetWidth ? y2 : r.tip;
      _ctx.yArrjF.push(Math.abs(y1 - tip + r.strokeWidth * direction));
      _ctx.yArrjVal.push((_c = this.barCtx.series[i][j2]) != null ? _c : null);
    }
    return {
      pathTo,
      pathFrom,
      // The box the path was built from, AFTER the stroke centering and the
      // anti-exponential nudge above. Anything that has to line up with a drawn
      // bar (the waterfall connectors) reads this rather than recomputing the
      // edges, which is how it stays exact when a stroke width is set.
      // `y1` is the lower value's edge and `y2` the upper one's.
      drawnBox: { x1: r.x1, x2: r.x2, y1, y2 }
    };
  }
  /**
   * Build a trapezoidal funnel-stage path. Used when
   * `plotOptions.funnel.shape === 'trapezoid'` is active alongside `isFunnel`.
   *
   * Each stage is a 4-corner polygon whose top width matches the current
   * stage's value and bottom width matches the next stage's value, producing
   * continuous sloped sides between consecutive stages.
   *
   * For the last stage, the bottom width is configurable:
   * - `lastShape: 'flat'`  → bottom width = top width (parallel sides)
   * - `lastShape: 'taper'` → bottom width = 0 (taper to a point)
   *
   * @param {{ barYPosition: number, barHeight: number, series: any[][], i: number, j: number, realIndex: number, strokeWidth: number, w: any }} opts
   */
  getFunnelTrapezoidPaths({
    barYPosition,
    barHeight,
    series,
    i,
    j: j2,
    realIndex,
    strokeWidth,
    w
  }) {
    var _a, _b;
    const graphics = new Graphics(this.barCtx.w);
    const center = w.layout.gridWidth / 2;
    const halfWidthFor = (v) => Math.abs(v / this.barCtx.invertedYRatio) / 2;
    const topHalf = halfWidthFor(series[i][j2]);
    const lastIdx = series[i].length - 1;
    const isLast = j2 === lastIdx;
    const lastShape = w.config.plotOptions.funnel.lastShape === "taper" ? "taper" : "flat";
    let bottomHalf;
    if (isLast) {
      bottomHalf = lastShape === "taper" ? 0 : topHalf;
    } else {
      bottomHalf = halfWidthFor(series[i][j2 + 1]);
    }
    const strokeCenter = strokeWidth / 2;
    const y1 = barYPosition + strokeCenter;
    const y2 = barYPosition + barHeight - strokeCenter;
    const topLeftX = center - topHalf;
    const topRightX = center + topHalf;
    const bottomLeftX = center - bottomHalf;
    const bottomRightX = center + bottomHalf;
    const pathTo = graphics.move(topLeftX, y1) + graphics.line(topRightX, y1) + graphics.line(bottomRightX, y2) + graphics.line(bottomLeftX, y2) + " Z";
    let pathFrom = null;
    const morphFrom = (_b = (_a = this.barCtx.ctx) == null ? void 0 : _a.morphTypeChange) == null ? void 0 : _b.getInitialPathFor(
      realIndex,
      j2
    );
    if (morphFrom) {
      pathFrom = morphFrom;
    } else if (w.globals.previousPaths.length > 0) {
      pathFrom = this.barCtx.getPreviousPath(realIndex, j2, pathTo);
    }
    if (pathFrom == null) {
      pathFrom = graphics.move(center, y1) + graphics.line(center, y1) + graphics.line(center, y2) + graphics.line(center, y2) + " Z";
    }
    return {
      pathTo,
      pathFrom,
      // x is the right edge of the wider (top) side — used by dataLabel
      // positioning helpers that expect a "right" reference.
      x: topRightX,
      x1: topLeftX,
      barXPosition: center
    };
  }
  /**
   * Pre-compute the per-segment layout for a value-proportional pyramid.
   *
   * Each segment is a horizontal slice of a triangle whose apex sits at the
   * top of the plot area (width = 0) and whose base spans `gridWidth` at the
   * bottom. The vertical extent of each slice is its share of the total
   * series value, so areas track value contribution and segments share
   * edges (no gaps). The first data point is the apex, the last is the base.
   *
   * @param {any[]} seriesData - 1D array of values for a single series row
   * @returns {{ y: number, height: number, topHalf: number, bottomHalf: number }[]}
   */
  computePyramidLayout(seriesData) {
    const w = this.w;
    const gridHeight = w.layout.gridHeight;
    const gridWidth = w.layout.gridWidth;
    const values = seriesData.map(
      /** @param {any} v */
      (v) => Math.abs(Number(v) || 0)
    );
    const total = values.reduce(
      /** @param {number} a @param {number} b */
      (a, b) => a + b,
      0
    );
    if (total === 0 || gridHeight <= 0) {
      return values.map(() => ({ y: 0, height: 0, topHalf: 0, bottomHalf: 0 }));
    }
    const halfWidth = gridWidth / 2;
    let cumulative = 0;
    const layout = [];
    for (let j2 = 0; j2 < values.length; j2++) {
      const topRatio = cumulative / total;
      cumulative += values[j2];
      const bottomRatio = cumulative / total;
      const topY = topRatio * gridHeight;
      const bottomY = bottomRatio * gridHeight;
      layout.push({
        y: topY,
        height: bottomY - topY,
        topHalf: topRatio * halfWidth,
        bottomHalf: bottomRatio * halfWidth
      });
    }
    return layout;
  }
  /**
   * Build a single pyramid stage path. Geometry is precomputed by
   * `computePyramidLayout`; this method only renders that geometry into an
   * SVG path string plus a `pathFrom` for entry/morph animations.
   *
   * @param {{ barYPosition: number, barHeight: number, topHalf: number, bottomHalf: number, realIndex: number, j: number, strokeWidth: number, w: any }} opts
   */
  getPyramidPaths({
    barYPosition,
    barHeight,
    topHalf,
    bottomHalf,
    realIndex,
    j: j2,
    strokeWidth,
    w
  }) {
    var _a, _b;
    const graphics = new Graphics(this.barCtx.w);
    const center = w.layout.gridWidth / 2;
    const strokeCenter = strokeWidth / 2;
    const y1 = barYPosition + strokeCenter;
    const y2 = barYPosition + barHeight - strokeCenter;
    const topLeftX = center - topHalf;
    const topRightX = center + topHalf;
    const bottomLeftX = center - bottomHalf;
    const bottomRightX = center + bottomHalf;
    const pathTo = graphics.move(topLeftX, y1) + graphics.line(topRightX, y1) + graphics.line(bottomRightX, y2) + graphics.line(bottomLeftX, y2) + " Z";
    let pathFrom = null;
    const morphFrom = (_b = (_a = this.barCtx.ctx) == null ? void 0 : _a.morphTypeChange) == null ? void 0 : _b.getInitialPathFor(
      realIndex,
      j2
    );
    if (morphFrom) {
      pathFrom = morphFrom;
    } else if (w.globals.previousPaths.length > 0) {
      pathFrom = this.barCtx.getPreviousPath(realIndex, j2, pathTo);
    }
    if (pathFrom == null) {
      pathFrom = graphics.move(center, y1) + graphics.line(center, y1) + graphics.line(center, y2) + graphics.line(center, y2) + " Z";
    }
    return {
      pathTo,
      pathFrom,
      x: topRightX,
      x1: topLeftX,
      barXPosition: center
    };
  }
  /** @param {{ barYPosition?: any, barHeight?: any, x1?: any, x2?: any, strokeWidth?: any, isReversed?: any, series?: any, realIndex?: any, i?: any, j?: any, w?: any }} opts */
  getBarpaths({
    barYPosition,
    barHeight,
    x1,
    x2,
    strokeWidth,
    series,
    realIndex,
    i,
    j: j2,
    w
  }) {
    var _a, _b, _c;
    const graphics = new Graphics(this.barCtx.w);
    const r = this.barRect({
      a: barYPosition,
      len: barHeight,
      v1: x1,
      v2: x2,
      strokeWidth,
      realIndex,
      j: j2,
      dir: series[i][j2] >= 0 ? 1 : -1,
      horizontal: true
    });
    const { y1, y2, sl, closing, squarePathTo, pathTo, strokeCenter, direction } = r;
    x1 = r.x1;
    x2 = r.x2;
    const isFunnel = this.barCtx.isFunnel;
    const fromX = isFunnel ? (x1 + x2) / 2 : x1;
    let pathFrom = null;
    const morphFrom = (_b = (_a = this.barCtx.ctx) == null ? void 0 : _a.morphTypeChange) == null ? void 0 : _b.getInitialPathFor(
      realIndex,
      j2
    );
    if (morphFrom) {
      pathFrom = morphFrom;
    } else if (w.globals.previousPaths.length > 0) {
      pathFrom = this.barCtx.getPreviousPath(realIndex, j2, pathTo, squarePathTo);
    }
    if (pathFrom == null) {
      const slFrom = isFunnel ? graphics.line(fromX, y2) : sl;
      pathFrom = graphics.move(fromX, y1) + graphics.line(fromX, y1) + slFrom + slFrom + slFrom + slFrom + slFrom + graphics.line(fromX, y1) + closing;
    }
    if (w.config.chart.stacked) {
      const _ctx = this.barCtx.groupCtx;
      _ctx.xArrj.push(r.tip + strokeCenter * direction);
      _ctx.xArrjF.push(Math.abs(x1 - r.tip - r.strokeWidth * direction));
      _ctx.xArrjVal.push((_c = this.barCtx.series[i][j2]) != null ? _c : null);
    }
    return {
      pathTo,
      pathFrom,
      // See getColumnPaths. Here `x1` is the start value's edge and `x2` the
      // end value's, because a horizontal bar's two ends arrive unsorted.
      drawnBox: { x1, x2, y1, y2 }
    };
  }
  /**
   * @param {number} value
   * @param {number} zeroW
   */
  getXForValue(value, zeroW, zeroPositionForNull = true) {
    let xForVal = zeroPositionForNull ? zeroW : null;
    if (typeof value !== "undefined" && value !== null) {
      xForVal = zeroW + value / this.barCtx.invertedYRatio - (this.barCtx.isReversed ? value / this.barCtx.invertedYRatio : 0) * 2;
    }
    return xForVal;
  }
  /**
   * @param {number} value
   * @param {number} zeroH
   * @param {number} translationsIndex
   */
  getYForValue(value, zeroH, translationsIndex, zeroPositionForNull = true) {
    let yForVal = zeroPositionForNull ? zeroH : null;
    if (typeof value !== "undefined" && value !== null) {
      yForVal = zeroH - value / this.barCtx.yRatio[translationsIndex] + (this.barCtx.isReversed ? value / this.barCtx.yRatio[translationsIndex] : 0) * 2;
    }
    return yForVal;
  }
  /**
   * @param {string} type
   * @param {number} zeroW
   * @param {number} zeroH
   * @param {number} i
   * @param {number} j
   * @param {number} translationsIndex
   */
  getGoalValues(type, zeroW, zeroH, i, j2, translationsIndex) {
    const w = this.w;
    const goals = [];
    const pushGoal = (value, attrs) => {
      if (!w.globals.invalidLogScale) {
        value = new CoreUtils(w).getLogValAtSeriesIndex(value, i);
      }
      goals.push({
        [type]: type === "x" ? this.getXForValue(value, zeroW, false) : this.getYForValue(value, zeroH, translationsIndex, false),
        attrs
      });
    };
    if (w.seriesData.seriesGoals[i] && w.seriesData.seriesGoals[i][j2] && Array.isArray(w.seriesData.seriesGoals[i][j2])) {
      w.seriesData.seriesGoals[i][j2].forEach((goal) => {
        pushGoal(goal.value, goal);
      });
    }
    if (this.barCtx.barOptions.isDumbbell) {
      const ends = this.getDumbbellEnds(i, j2);
      if (ends.length) {
        const commonAttrs = {
          strokeHeight: type === "x" ? 0 : w.globals.markers.size[i],
          strokeWidth: type === "x" ? w.globals.markers.size[i] : 0,
          strokeDashArray: 0,
          strokeLineCap: "round"
        };
        let lo = 0;
        let hi = 0;
        for (let e = 1; e < ends.length; e++) {
          if (ends[e].value < ends[lo].value) lo = e;
          if (ends[e].value > ends[hi].value) hi = e;
        }
        const labelsCnf = w.config.plotOptions.bar.dumbbell.dataLabels;
        ends.forEach((end, e) => {
          const attrs = __spreadProps(__spreadValues({}, commonAttrs), { strokeColor: end.color });
          if (labelsCnf.enabled && (e === lo || e === hi)) {
            attrs.label = {
              text: this.getDumbbellLabelText(end.value, i, j2, end.index),
              color: labelsCnf.colorFromMarker ? end.color : Array.isArray(labelsCnf.style.colors) ? labelsCnf.style.colors[end.index] || labelsCnf.style.colors[0] : labelsCnf.style.colors,
              // Away from the connector: the low end reads to its left (below,
              // on a column), the high end to its right. A lone endpoint has no
              // connector to be clear of, so it takes the outward side.
              outward: e === lo && lo !== hi ? -1 : 1
            };
          }
          pushGoal(end.value, attrs);
        });
      }
    }
    return goals;
  }
  /**
   * The marked ends of one dumbbell row: a value and the colour that says which
   * measure it belongs to.
   *
   * `chart.type: 'dumbbell'` merged N measures into one interval and left the
   * endpoint identities on `w.dumbbellData`, so an end is coloured after the
   * SERIES it came from. A row where the two measures cross therefore keeps its
   * colours, which the interval alone could not say: it is emitted low-to-high
   * and has forgotten which end was which.
   *
   * The `y: [lo, hi]` form names no measures, so it keeps the positional
   * `dumbbellColors` pathway: colour 0 for the start, colour 1 for the end.
   *
   * @param {number} i @param {number} j
   * @returns {Array<{ value: number, color: string, index: number }>}
   */
  getDumbbellEnds(i, j2) {
    const w = this.w;
    const ends = [];
    const dumbbell = w.dumbbellData;
    if (dumbbell && dumbbell.form === "series") {
      const values = dumbbell.values[j2] || [];
      for (let k = 0; k < values.length; k++) {
        const v = values[k];
        if (v === null || dumbbell.hidden.indexOf(k) !== -1) continue;
        ends.push({ value: v, color: w.globals.colors[k], index: k });
      }
      return ends;
    }
    if (!w.rangeData.seriesRange.length) return ends;
    const colors = this.barCtx.barOptions.dumbbellColors ? this.barCtx.barOptions.dumbbellColors : w.globals.colors;
    const pick = (n) => Array.isArray(colors[i]) ? colors[i][n] : colors[i];
    return [
      { value: w.rangeData.seriesRangeStart[i][j2], color: pick(0), index: 0 },
      { value: w.rangeData.seriesRangeEnd[i][j2], color: pick(1), index: 1 }
    ].filter((end) => end.value != null);
  }
  /**
   * The text for one end label.
   *
   * Deliberately NOT `dataLabels.formatter`: on a range bar that one reads out
   * `end - start`, so an endpoint run through it would print the gap twice and
   * the values never. The value-axis formatter is the one that already knows
   * these numbers are percentages, or dollars, or dates.
   *
   * @param {number} value @param {number} i @param {number} j @param {number} k
   * @returns {string}
   */
  getDumbbellLabelText(value, i, j2, k) {
    const w = this.w;
    const cnf = w.config.plotOptions.bar.dumbbell.dataLabels;
    if (typeof cnf.formatter === "function") {
      return cnf.formatter(value, {
        seriesIndex: i,
        dataPointIndex: j2,
        endpointIndex: k,
        w
      });
    }
    const axisFormatter = this.barCtx.isHorizontal ? w.formatters.xLabelFormatter : w.formatters.yLabelFormatters[0];
    if (typeof axisFormatter === "function") {
      return axisFormatter(value, j2, w);
    }
    return String(value);
  }
  /** @param {{barXPosition: any, barYPosition: any, goalX: any, goalY: any, barWidth: any, barHeight: any}} opts */
  drawGoalLine({
    barXPosition,
    barYPosition,
    goalX,
    goalY,
    barWidth,
    barHeight
  }) {
    const hasGoals = Array.isArray(goalX) && goalX.length > 0 || Array.isArray(goalY) && goalY.length > 0;
    if (!hasGoals) {
      return null;
    }
    const graphics = new Graphics(this.barCtx.w);
    const lineGroup = graphics.group({
      class: "apexcharts-bar-goals-groups"
    });
    lineGroup.node.classList.add("apexcharts-element-hidden");
    this.barCtx.w.globals.delayedElements.push({
      el: lineGroup.node
    });
    lineGroup.attr(
      "clip-path",
      `url(#gridRectMarkerMask${this.barCtx.w.globals.cuid})`
    );
    let line = null;
    if (this.barCtx.isHorizontal) {
      if (Array.isArray(goalX)) {
        goalX.forEach((goal) => {
          if (goal.x >= -1 && goal.x <= graphics.w.layout.gridWidth + 1) {
            const sHeight = typeof goal.attrs.strokeHeight !== "undefined" ? goal.attrs.strokeHeight : barHeight / 2;
            const y = barYPosition + sHeight + barHeight / 2;
            line = graphics.drawLine(
              goal.x,
              y - sHeight * 2,
              goal.x,
              y,
              goal.attrs.strokeColor ? goal.attrs.strokeColor : void 0,
              goal.attrs.strokeDashArray,
              goal.attrs.strokeWidth ? goal.attrs.strokeWidth : 2,
              goal.attrs.strokeLineCap
            );
            lineGroup.add(line);
            if (goal.attrs.label) {
              lineGroup.add(
                this.drawDumbbellLabel(goal.attrs, {
                  x: goal.x,
                  y: y - sHeight,
                  horizontal: true,
                  markerSize: goal.attrs.strokeWidth || 0
                })
              );
            }
          }
        });
      }
    } else {
      if (Array.isArray(goalY)) {
        goalY.forEach((goal) => {
          if (goal.y >= -1 && goal.y <= graphics.w.layout.gridHeight + 1) {
            const sWidth = typeof goal.attrs.strokeWidth !== "undefined" ? goal.attrs.strokeWidth : barWidth / 2;
            const x = barXPosition + sWidth + barWidth / 2;
            line = graphics.drawLine(
              x - sWidth * 2,
              goal.y,
              x,
              goal.y,
              goal.attrs.strokeColor ? goal.attrs.strokeColor : void 0,
              goal.attrs.strokeDashArray,
              goal.attrs.strokeHeight ? goal.attrs.strokeHeight : 2,
              goal.attrs.strokeLineCap
            );
            lineGroup.add(line);
            if (goal.attrs.label) {
              lineGroup.add(
                this.drawDumbbellLabel(goal.attrs, {
                  x: x - sWidth,
                  y: goal.y,
                  horizontal: false,
                  markerSize: goal.attrs.strokeHeight || 0
                })
              );
            }
          }
        });
      }
    }
    return lineGroup;
  }
  /**
   * One dumbbell end label, placed clear of the marker it belongs to.
   *
   * Offset from the marker's EDGE rather than its centre, so growing
   * `markers.size` never walks a label under its own dot. Vertically it is
   * centred on the marker with `dominant-baseline`, which is exact whatever the
   * font metrics are, where a dy fudge factor drifts with font size.
   *
   * @param {Record<string, any>} attrs the goal's attrs, carrying `label`
   * @param {{x: number, y: number, horizontal: boolean, markerSize: number}} pos
   */
  drawDumbbellLabel(attrs, pos) {
    const w = this.w;
    const graphics = new Graphics(w);
    const cnf = w.config.plotOptions.bar.dumbbell.dataLabels;
    const gap = pos.markerSize / 2 + cnf.offset;
    const away = attrs.label.outward;
    return graphics.drawText({
      x: pos.x + (pos.horizontal ? gap * away : 0),
      y: pos.y - (pos.horizontal ? 0 : gap * away),
      text: attrs.label.text,
      textAnchor: pos.horizontal ? away < 0 ? "end" : "start" : "middle",
      dominantBaseline: pos.horizontal ? "central" : away < 0 ? "hanging" : "auto",
      foreColor: attrs.label.color,
      fontSize: cnf.style.fontSize,
      fontFamily: cnf.style.fontFamily,
      fontWeight: cnf.style.fontWeight,
      cssClass: "apexcharts-dumbbell-label"
    });
  }
  /** @param {{prevPaths: any, currPaths: any, color: any, realIndex: any, j: any}} opts */
  drawBarShadow({ prevPaths, currPaths, color, realIndex, j: j2 }) {
    const w = this.w;
    const { x: prevX2, x1: prevX1, barYPosition: prevY1 } = prevPaths;
    const { x: currX2, x1: currX1, barYPosition: currY1 } = currPaths;
    const prevY2 = prevY1 + currPaths.barHeight;
    const graphics = new Graphics(this.barCtx.w);
    const utils = new Utils();
    const shadowPath = graphics.move(prevX1, prevY2) + graphics.line(prevX2, prevY2) + graphics.line(currX2, currY1) + graphics.line(currX1, currY1) + graphics.line(prevX1, prevY2) + (w.config.plotOptions.bar.borderRadiusApplication === "around" || this.arrBorderRadius[realIndex][j2] === "both" ? " Z" : " z");
    const mixed = /^color-mix\(in srgb, (.+) [\d.]+%, transparent\)$/.exec(
      color
    );
    const shade = utils.shadeColor(
      0.5,
      mixed ? mixed[1] : Utils.rgb2hex(color) || color,
      w.dom.elWrap
    );
    return graphics.drawPath({
      d: shadowPath,
      fill: shade,
      stroke: "none",
      strokeWidth: 0,
      fillOpacity: 1,
      classes: "apexcharts-bar-shadow apexcharts-decoration-element"
    });
  }
  /** @param {{i: any, j: any}} opts */
  getZeroValueEncounters({ i, j: j2 }) {
    var _a;
    const w = this.w;
    let nonZeroColumns = 0;
    let zeroEncounters = 0;
    const seriesIndices = w.config.plotOptions.bar.horizontal ? w.seriesData.series.map((_, _i) => _i) : ((_a = w.globals.columnSeries) == null ? void 0 : _a.i.map((_i) => _i)) || [];
    seriesIndices.forEach((_si) => {
      const val = w.seriesData.series[_si][j2];
      if (val) {
        nonZeroColumns++;
      }
      if (_si < i && !val) {
        zeroEncounters++;
      }
    });
    return {
      nonZeroColumns,
      zeroEncounters
    };
  }
  /**
   * Index of the series group `seriesIndex` belongs to within
   * `w.labelData.seriesGroups`, or -1 when the chart has no groups.
   *
   * Unlike `getGroupIndex` this is a pure lookup: it never appends to
   * `columnGroupIndices`, so it is safe to call from positioning/label code
   * that must not perturb the draw order bookkeeping.
   * @param {number} seriesIndex
   * @returns {number}
   */
  getSeriesGroupIndex(seriesIndex) {
    var _a;
    return (_a = this.w.labelData.seriesGroupIndex[seriesIndex]) != null ? _a : -1;
  }
  /**
   * @param {number} seriesIndex
   */
  getGroupIndex(seriesIndex) {
    const groupIndex = this.getSeriesGroupIndex(seriesIndex);
    const cGI = this.barCtx.columnGroupIndices;
    let columnGroupIndex = cGI.indexOf(groupIndex);
    if (columnGroupIndex < 0) {
      cGI.push(groupIndex);
      columnGroupIndex = cGI.length - 1;
    }
    return { groupIndex, columnGroupIndex };
  }
};
function buildUnionEntries(join, oldN) {
  const exitSet = new Set(join.exits);
  const entries = [];
  let oi = 0;
  for (let nj = 0; nj < join.toOld.length; nj++) {
    const oj = join.toOld[nj];
    if (oj !== -1) {
      while (oi < oj) {
        if (exitSet.has(oi)) entries.push({ oldJ: oi, newJ: -1 });
        oi++;
      }
      entries.push({ oldJ: oj, newJ: nj });
      oi = oj + 1;
    } else {
      entries.push({ oldJ: -1, newJ: nj });
    }
  }
  while (oi < oldN) {
    if (exitSet.has(oi)) entries.push({ oldJ: oi, newJ: -1 });
    oi++;
  }
  return entries;
}
function analyzeSeriesPath(d, expectedAnchors, isArea) {
  if (!d || typeof d !== "string") return null;
  const cmds = parsePath(d);
  if (!cmds.length || cmds[0][0] !== "M") return null;
  for (let i = 1; i < cmds.length; i++) {
    if (cmds[i][0] === "M") return null;
  }
  let body = cmds;
  let closing = null;
  if (isArea) {
    if (cmds.length < 5) return null;
    closing = cmds.slice(-3);
    body = cmds.slice(0, -3);
    if (closing[2][0] !== "Z") return null;
    if (closing[1][0] !== "L") return null;
    if (closing[0][0] !== "L" && closing[0][0] !== "C") return null;
  } else if (cmds[cmds.length - 1][0] === "Z") {
    return null;
  }
  if (body.length !== expectedAnchors || body.length < 2) return null;
  const segType = body[1][0];
  if (segType !== "L" && segType !== "C") return null;
  for (let i = 2; i < body.length; i++) {
    if (body[i][0] !== segType) return null;
  }
  const anchors = body.map(
    (c) => c[0] === "C" ? [Number(c[5]), Number(c[6])] : [Number(c[1]), Number(c[2])]
  );
  for (const a of anchors) {
    if (!isFinite(a[0]) || !isFinite(a[1])) return null;
  }
  return { body, closing, segType, anchors };
}
function lerpPt(a, b, t) {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
}
function splitCubic(s, cmd, t) {
  const p0 = s;
  const p1 = [cmd[1], cmd[2]];
  const p2 = [cmd[3], cmd[4]];
  const p3 = [cmd[5], cmd[6]];
  const p01 = lerpPt(p0, p1, t);
  const p12 = lerpPt(p1, p2, t);
  const p23 = lerpPt(p2, p3, t);
  const p012 = lerpPt(p01, p12, t);
  const p123 = lerpPt(p12, p23, t);
  const mid = lerpPt(p012, p123, t);
  return {
    first: ["C", p01[0], p01[1], p012[0], p012[1], mid[0], mid[1]],
    second: ["C", p123[0], p123[1], p23[0], p23[1], p3[0], p3[1]],
    mid
  };
}
function splitLine(s, cmd, t) {
  const e = [cmd[1], cmd[2]];
  const mid = lerpPt(s, e, t);
  return {
    first: ["L", mid[0], mid[1]],
    second: ["L", e[0], e[1]],
    mid
  };
}
function expandPath(analysis, ownIdx) {
  const { body, closing, segType, anchors } = analysis;
  const n = anchors.length;
  const m = ownIdx.length;
  const degen = (p) => segType === "C" ? ["C", p[0], p[1], p[0], p[1], p[0], p[1]] : ["L", p[0], p[1]];
  const out = [["M", anchors[0][0], anchors[0][1]]];
  let firstOwn = 0;
  while (firstOwn < m && ownIdx[firstOwn] !== 0) firstOwn++;
  for (let q = 1; q <= firstOwn; q++) out.push(degen(anchors[0]));
  let entry = firstOwn + 1;
  for (let s = 0; s < n - 1; s++) {
    let interior = 0;
    while (entry + interior < m && ownIdx[entry + interior] === -1) interior++;
    const cmd = body[s + 1];
    if (!interior) {
      out.push(cmd.slice());
    } else {
      const totalParts = interior + 1;
      let start = anchors[s];
      let rest = cmd;
      for (let q = 0; q < interior; q++) {
        const t = 1 / (totalParts - q);
        const sp = segType === "C" ? splitCubic(start, rest, t) : splitLine(start, rest, t);
        out.push(sp.first);
        start = sp.mid;
        rest = sp.second;
      }
      out.push(rest);
    }
    entry += interior + 1;
  }
  while (entry < m) {
    out.push(degen(anchors[n - 1]));
    entry++;
  }
  if (closing) closing.forEach((c) => out.push(c.slice()));
  return out;
}
function reconcilePathPair(fromD, toD, entries, oldN, newN, isArea) {
  const fromAnalysis = analyzeSeriesPath(fromD, oldN, isArea);
  if (!fromAnalysis) return null;
  const toAnalysis = analyzeSeriesPath(toD, newN, isArea);
  if (!toAnalysis) return null;
  if (fromAnalysis.segType !== toAnalysis.segType) return null;
  if ((fromAnalysis.closing || toAnalysis.closing) && (!fromAnalysis.closing || !toAnalysis.closing || fromAnalysis.closing[0][0] !== toAnalysis.closing[0][0])) {
    return null;
  }
  const fromOwn = entries.map((e) => e.oldJ);
  const toOwn = entries.map((e) => e.newJ);
  return {
    from: arrayToPath(expandPath(fromAnalysis, fromOwn)),
    toInterp: arrayToPath(expandPath(toAnalysis, toOwn))
  };
}
function lengthTransitionEnabled(w) {
  var _a;
  const anim = w.config.chart.animations;
  if (!anim || anim.enabled === false) return false;
  if (!anim.dynamicAnimation || anim.dynamicAnimation.enabled === false) {
    return false;
  }
  const largeThreshold = (_a = anim.largeDatasetThreshold) != null ? _a : 0;
  if (largeThreshold > 0 && w.globals.dataPoints > largeThreshold) return false;
  return !!(Environment.isBrowser() && w.globals.dataChanged && w.globals.shouldAnimate);
}
function datumKey(w, realIndex, j2) {
  var _a, _b;
  return keyOf(
    (_a = w.axisFlags) == null ? void 0 : _a.isXNumeric,
    (_b = w.seriesData) == null ? void 0 : _b.seriesX,
    w.globals.labels,
    realIndex,
    j2
  );
}
function frameDatumKey(frame, realIndex, j2) {
  return keyOf(frame.isXNumeric, frame.seriesX, frame.labels, realIndex, j2);
}
function keyOf(isXNumeric, seriesX, labels, realIndex, j2) {
  if (isXNumeric) {
    const sx = seriesX == null ? void 0 : seriesX[realIndex];
    if (sx && sx.length && sx[j2] != null) return "x:" + sx[j2];
  }
  const lbl = labels == null ? void 0 : labels[j2];
  if (lbl != null && String(lbl) !== "") {
    return "c:" + (Array.isArray(lbl) ? lbl.join(" ") : String(lbl));
  }
  return "j:" + j2;
}
function joinKeys(oldKeys, newKeys) {
  const oldIndex = /* @__PURE__ */ new Map();
  oldKeys.forEach((k, i) => {
    if (!oldIndex.has(k)) oldIndex.set(k, i);
  });
  const toOld = new Array(newKeys.length);
  const usedOld = /* @__PURE__ */ new Set();
  let prev = -1;
  let ordered = true;
  let identity = oldKeys.length === newKeys.length;
  newKeys.forEach((k, i) => {
    const oi = oldIndex.has(k) && !usedOld.has(oldIndex.get(k)) ? oldIndex.get(k) : -1;
    toOld[i] = oi;
    if (oi !== -1) {
      usedOld.add(oi);
      if (oi < prev) ordered = false;
      prev = oi;
    }
    if (oi !== i) identity = false;
  });
  const exits = [];
  for (let i = 0; i < oldKeys.length; i++) {
    if (!usedOld.has(i)) exits.push(i);
  }
  return { toOld, exits, ordered, changed: !identity };
}
function uniquifyKeys(keys) {
  const seen = /* @__PURE__ */ new Map();
  return keys.map((k) => {
    const count = seen.get(k) || 0;
    seen.set(k, count + 1);
    return count === 0 ? k : `${k}#${count}`;
  });
}
function seriesKeys(w, realIndex, n = ((_a) => (_a = w.seriesData.series[realIndex]) == null ? void 0 : _a.length)() | 0) {
  return uniquifyKeys(
    Array.from({ length: n }, (_, j2) => datumKey(w, realIndex, j2))
  );
}
function seriesJoin(w, realIndex, includeIdentity = false, allowReorder = false, sj = buildJoin(w, realIndex)) {
  if (!sj) return null;
  if (!sj.join.ordered && !allowReorder) return null;
  if (!sj.join.changed && !includeIdentity) return null;
  return sj;
}
function buildJoin(w, realIndex) {
  var _a, _b;
  if (!lengthTransitionEnabled(w)) return null;
  const frame = w.globals.prevStreamFrame;
  if (!frame) return null;
  const oldY = (_a = frame.seriesY) == null ? void 0 : _a[realIndex];
  const newY = (_b = w.seriesData.series) == null ? void 0 : _b[realIndex];
  if (!Array.isArray(oldY) || !Array.isArray(newY)) return null;
  if (!oldY.length || !newY.length) return null;
  const oldKeys = uniquifyKeys(
    oldY.map((_, j2) => frameDatumKey(frame, realIndex, j2))
  );
  const newKeys = seriesKeys(w, realIndex);
  return { join: joinKeys(oldKeys, newKeys), oldKeys, newKeys };
}
function morphEasing(w) {
  var _a, _b;
  const anim = w.config.chart.animations;
  return resolveEasing((_b = (_a = anim.dynamicAnimation) == null ? void 0 : _a.easing) != null ? _b : anim.easing);
}
function rafTween(w, duration, ease, onFrame, onDone, alive, startAt = performance.now()) {
  var _a;
  const live = (_a = w.globals).liveTweens || (_a.liveTweens = /* @__PURE__ */ new Set());
  const self = {};
  live.add(self);
  const step = (now) => {
    if (w.globals.isDestroyed || alive && !alive()) {
      live.delete(self);
      return;
    }
    const raw = Math.max(0, Math.min(1, (now - startAt) / duration));
    onFrame(ease(raw), raw);
    if (raw < 1) {
      BrowserAPIs.requestAnimationFrame(step);
    } else {
      live.delete(self);
      if (onDone) onDone();
    }
  };
  BrowserAPIs.requestAnimationFrame(step);
  return () => {
    alive = () => false;
  };
}
const onPage = (w, elPointsMain) => () => w.dom.baseEl.contains(elPointsMain.node);
function tweenSeriesMarkers(w, { elPointsMain, realIndex, speed, join }) {
  var _a, _b, _c, _d;
  if (!(elPointsMain == null ? void 0 : elPointsMain.node) || !w.globals.prevStreamFrame || !lengthTransitionEnabled(w))
    return false;
  const markers = elPointsMain.node.querySelectorAll(".apexcharts-marker");
  if (!markers.length) return false;
  const sj = seriesJoin(w, realIndex, true, false, join == null ? void 0 : join());
  if (!sj) return false;
  const frame = (
    /** @type {any} */
    w.globals.prevStreamFrame
  );
  const oldXP = (_a = frame.xPixels) == null ? void 0 : _a[realIndex];
  const oldYP = (_b = frame.yPixels) == null ? void 0 : _b[realIndex];
  if (!oldXP || !oldYP) return false;
  const newXP = ((_c = w.globals.seriesXvalues) == null ? void 0 : _c[realIndex]) || [];
  const newYP = ((_d = w.globals.seriesYvalues) == null ? void 0 : _d[realIndex]) || [];
  const ease = morphEasing(w);
  const duration = Math.max(1, speed || 1);
  elPointsMain.node.classList.remove("apexcharts-element-hidden");
  const alive = onPage(w, elPointsMain);
  markers.forEach((node) => {
    var _a2, _b2, _c2, _d2, _e2, _f, _g, _h, _i;
    const j2 = parseInt(
      (_b2 = (_a2 = node.getAttribute("j")) != null ? _a2 : node.getAttribute("rel")) != null ? _b2 : "",
      10
    );
    if (!isFinite(j2) || j2 < 0 || j2 >= sj.join.toOld.length) return;
    const oldJ = sj.join.toOld[j2];
    const to = newXP[j2] != null && newYP[j2] != null ? [newXP[j2], newYP[j2]] : null;
    if (oldJ === -1 || !to) {
      const style = (
        /** @type {any} */
        node.style
      );
      style.opacity = "0";
      rafTween(
        w,
        duration,
        ease,
        (eased) => {
          style.opacity = String(eased);
        },
        () => {
          style.opacity = "";
        },
        alive
      );
      return;
    }
    const dx = ((_c2 = oldXP[oldJ]) != null ? _c2 : NaN) - to[0];
    const dy = ((_d2 = oldYP[oldJ]) != null ? _d2 : NaN) - to[1];
    if (!isFinite(dx) || !isFinite(dy)) return;
    const rFrom = (_g = (_f = (_e2 = frame.rPixels) == null ? void 0 : _e2[realIndex]) == null ? void 0 : _f[oldJ]) != null ? _g : NaN;
    const rTo = parseFloat(
      (_i = (_h = node.getAttribute("r")) != null ? _h : node.getAttribute("default-marker-size")) != null ? _i : ""
    );
    const scales = isFinite(rFrom) && isFinite(rTo) && rTo > 0 && Math.abs(rFrom - rTo) > 0.25;
    const moves = Math.abs(dx) >= 0.5 || Math.abs(dy) >= 0.5;
    if (!moves && !scales) return;
    const apply = (eased) => {
      const offX = dx * (1 - eased);
      const offY = dy * (1 - eased);
      if (scales) {
        const s = (rFrom + (rTo - rFrom) * eased) / rTo;
        node.setAttribute(
          "transform",
          `translate(${offX + to[0] * (1 - s)}, ${offY + to[1] * (1 - s)}) scale(${s})`
        );
      } else {
        node.setAttribute("transform", `translate(${offX}, ${offY})`);
      }
    };
    apply(0);
    rafTween(
      w,
      duration,
      ease,
      apply,
      () => node.removeAttribute("transform"),
      alive
    );
  });
  return true;
}
function scaleAbout(node, cx, cy, s) {
  node.setAttribute("transform", `translate(${cx * (1 - s)}, ${cy * (1 - s)}) scale(${s})`);
}
function growRisingMarkers(w, { elPointsMain, realIndex, speed }) {
  if (!(elPointsMain == null ? void 0 : elPointsMain.node) || !lengthTransitionEnabled(w)) return false;
  if ((w.globals.risingSeries || []).indexOf(realIndex) === -1) return false;
  const markers = elPointsMain.node.querySelectorAll(".apexcharts-marker");
  if (!markers.length) return false;
  const ease = morphEasing(w);
  const alive = onPage(w, elPointsMain);
  elPointsMain.node.classList.remove("apexcharts-element-hidden");
  markers.forEach((node) => {
    let cx = parseFloat(node.getAttribute("cx"));
    let cy = parseFloat(node.getAttribute("cy"));
    if (node.getAttribute("shape") === "star" || !isFinite(cx + cy)) {
      const b = node.getBBox();
      cx = b.x + b.width / 2;
      cy = b.y + b.height / 2;
    }
    scaleAbout(node, cx, cy, 0);
    rafTween(
      w,
      Math.max(1, speed || 1),
      ease,
      (eased) => scaleAbout(node, cx, cy, eased),
      () => node.removeAttribute("transform"),
      alive
    );
  });
  return true;
}
function shrinkCollapsingMarkers(w, { elPointsMain, realIndex, speed, drawPoint }) {
  var _a, _b, _c;
  if (!(elPointsMain == null ? void 0 : elPointsMain.node) || !lengthTransitionEnabled(w)) return false;
  if ((w.globals.collapsingSeriesIndices || []).indexOf(realIndex) === -1) return false;
  const frame = w.globals.prevStreamFrame;
  const xs = (_a = frame == null ? void 0 : frame.xPixels) == null ? void 0 : _a[realIndex];
  const ys = (_b = frame == null ? void 0 : frame.yPixels) == null ? void 0 : _b[realIndex];
  if (!Array.isArray(xs) || !Array.isArray(ys)) return false;
  const rs = ((_c = frame == null ? void 0 : frame.rPixels) == null ? void 0 : _c[realIndex]) || [];
  const fallbackR = w.globals.markers.size[realIndex] || 0;
  const ease = morphEasing(w);
  let drawn = false;
  for (let j2 = 0; j2 < xs.length; j2++) {
    const x = xs[j2];
    const y = ys[j2];
    if (x == null || y == null || !isFinite(x) || !isFinite(y)) continue;
    const r = isFinite(rs[j2]) ? rs[j2] : fallbackR;
    if (!(r > 0)) continue;
    const el = drawPoint(x, y, r, j2);
    if (!(el == null ? void 0 : el.node)) continue;
    elPointsMain.add(el);
    const node = el.node;
    node.classList.add("apexcharts-marker-exit");
    const landed = Animations.trackSeriesTween(w, realIndex);
    rafTween(
      w,
      Math.max(1, speed || 1),
      ease,
      (eased) => scaleAbout(node, x, y, 1 - eased),
      () => {
        scaleAbout(node, x, y, 0);
        landed();
      }
    );
    drawn = true;
  }
  if (drawn) elPointsMain.node.classList.remove("apexcharts-element-hidden");
  return drawn;
}
function reconcileSeriesPaths(w, { type, realIndex, pathFromLine, pathFromArea, linePaths, areaPaths, join: sjOf }) {
  var _a, _b;
  const sj = seriesJoin(w, realIndex, false, false, sjOf == null ? void 0 : sjOf());
  if (!sj) return null;
  const { join, oldKeys, newKeys } = sj;
  const frame = (
    /** @type {any} */
    w.globals.prevStreamFrame
  );
  const oldY = (_a = frame.seriesY) == null ? void 0 : _a[realIndex];
  const newY = (_b = w.seriesData.series) == null ? void 0 : _b[realIndex];
  if (oldY.length < 2 || newY.length < 2) return null;
  if (oldY.some((v) => v === null) || newY.some((v) => v === null)) return null;
  const entries = buildUnionEntries(join, oldKeys.length);
  const out = {};
  if (Array.isArray(linePaths) && linePaths.length === 1 && pathFromLine) {
    out.line = reconcilePathPair(
      pathFromLine,
      linePaths[0],
      entries,
      oldKeys.length,
      newKeys.length,
      false
    );
  }
  if (type === "area" && Array.isArray(areaPaths) && areaPaths.length === 1 && pathFromArea) {
    out.area = reconcilePathPair(
      pathFromArea,
      areaPaths[0],
      entries,
      oldKeys.length,
      newKeys.length,
      true
    );
  }
  if (!out.line && !out.area) return null;
  return out;
}
function firstMove(d) {
  const m = /^M\s*([+-]?[\d.eE]+)[\s,]+([+-]?[\d.eE]+)/.exec(d || "");
  if (!m) return null;
  const x = parseFloat(m[1]);
  const y = parseFloat(m[2]);
  return isFinite(x) && isFinite(y) ? { x, y } : null;
}
const GHOST_EASE = (t) => 1 - Math.pow(1 - t, 3);
function renderBarExitGhosts({
  w,
  elSeries,
  record,
  newKeys,
  isHorizontal,
  speed
}) {
  var _a;
  if (!lengthTransitionEnabled(w)) return;
  if (!record || !Array.isArray(record.paths) || !(elSeries == null ? void 0 : elSeries.node)) return;
  const newKeySet = new Set(newKeys);
  const exits = record.paths.filter(
    (p) => p && p.d && p.key != null && !newKeySet.has(p.key)
  );
  if (!exits.length) return;
  const graphics = new Graphics(w);
  const fallbackFill = (_a = w.globals.colors) == null ? void 0 : _a[parseInt(String(record.realIndex), 10)];
  const host = elSeries.node;
  const staged = host.ownerDocument.createDocumentFragment();
  const nodes = exits.map((p) => {
    let fill = p.fill || fallbackFill || "#c8c8c8";
    if (String(fill).indexOf("url(") === 0) fill = fallbackFill || "#c8c8c8";
    const ghost = graphics.drawPath({
      d: p.d,
      stroke: "none",
      strokeWidth: 0,
      fill,
      fillOpacity: 1,
      classes: "apexcharts-bar-ghost"
    });
    const node = ghost.node;
    node.setAttribute("pointer-events", "none");
    ghost.attr(
      "clip-path",
      `url(#gridRectBarMask${w.globals.cuid})`
    );
    staged.insertBefore(node, staged.firstChild);
    return node;
  });
  host.insertBefore(staged, host.firstChild);
  const boxes = nodes.map((node) => {
    try {
      return node.getBBox();
    } catch (_) {
      return null;
    }
  });
  const t0 = performance.now();
  exits.forEach((p, i) => {
    const node = nodes[i];
    const bb = boxes[i];
    const start = firstMove(p.d);
    const near = !start || !bb || (isHorizontal ? Math.abs(start.x - bb.x) <= Math.abs(start.x - (bb.x + bb.width)) : Math.abs(start.y - (bb.y + bb.height)) <= Math.abs(start.y - bb.y));
    const style = node.style;
    style.transformBox = "fill-box";
    style.transformOrigin = isHorizontal ? near ? "left center" : "right center" : near ? "center bottom" : "center top";
    node.setAttribute("data:ghostKey", `${record.realIndex}::${p.key}`);
    node.setAttribute("data:ghostStart", String(t0));
    if (bb) {
      const edge = isHorizontal ? near ? bb.x : bb.x + bb.width : near ? bb.y + bb.height : bb.y;
      if (isFinite(edge)) node.setAttribute("data:ghostEdge", String(edge));
    }
    rafTween(
      w,
      Math.max(1, speed || 1),
      GHOST_EASE,
      (eased) => {
        const scale = 1 - eased;
        style.transform = isHorizontal ? `scaleX(${scale})` : `scaleY(${scale})`;
        style.opacity = String(scale);
      },
      () => node.remove(),
      () => node.parentNode,
      t0
    );
  });
}
const indexes = /* @__PURE__ */ new WeakMap();
function prevRecords(w, realIndex) {
  const all = w.globals.previousPaths;
  let idx = indexes.get(all);
  if (!idx || idx.n !== all.length) {
    idx = { n: all.length, m: /* @__PURE__ */ new Map() };
    for (const gpp of all) {
      const k = parseInt((gpp || {}).realIndex, 10);
      if (k === k) {
        const list = idx.m.get(k);
        if (list) list.push(gpp);
        else idx.m.set(k, [gpp]);
      }
    }
    indexes.set(all, idx);
  }
  return idx.m.get(parseInt(String(realIndex), 10)) || [];
}
class Bar {
  /**
   * @param {import('../types/internal').ChartStateW} w
   * @param {import('../types/internal').ChartContext} ctx
   * @param {import('../types/internal').XYRatios} xyRatios
   */
  constructor(w, ctx, xyRatios) {
    this.ctx = ctx;
    this.w = w;
    this.barOptions = w.config.plotOptions.bar;
    this.isHorizontal = this.barOptions.horizontal;
    this.strokeWidth = w.config.stroke.width;
    this.isNullValue = false;
    this.isRangeBar = w.rangeData.seriesRange.length && this.isHorizontal;
    this.isVerticalGroupedRangeBar = !w.globals.isBarHorizontal && w.rangeData.seriesRange.length && w.config.plotOptions.bar.rangeBarGroupRows;
    this.isFunnel = this.barOptions.isFunnel;
    this.isPyramid = this.barOptions.isPyramid;
    this.pyramidLayout = null;
    this.xyRatios = xyRatios;
    this.xRatio = 0;
    this.yRatio = [];
    this.invertedXRatio = 0;
    this.invertedYRatio = 0;
    this.baseLineY = [];
    this.baseLineInvertedY = 0;
    if (this.xyRatios !== null) {
      this.xRatio = xyRatios.xRatio;
      this.yRatio = xyRatios.yRatio;
      this.invertedXRatio = xyRatios.invertedXRatio;
      this.invertedYRatio = xyRatios.invertedYRatio;
      this.baseLineY = xyRatios.baseLineY;
      this.baseLineInvertedY = xyRatios.baseLineInvertedY;
    }
    this.yaxisIndex = 0;
    this.translationsIndex = 0;
    this.seriesLen = 0;
    this.pathArr = [];
    this._prevKeyed = null;
    this._ltCache = null;
    this._layoutShiftCache = null;
    this._pathToInterp = null;
    this.series = [];
    this.elSeries = null;
    this.visibleI = 0;
    this.isReversed = false;
    const ser = new Series(this.w);
    this.lastActiveBarSerieIndex = ser.getActiveConfigSeriesIndex("desc", [
      "bar",
      "column"
    ]);
    this.lastActiveBarSerieIndexByGroup = ser.getActiveConfigSeriesIndexByGroup(["bar", "column"]);
    this.columnGroupIndices = [];
    const barSeriesIndices = ser.getBarSeriesIndices();
    const coreUtils = new CoreUtils(this.w);
    this.stackedSeriesTotals = coreUtils.getStackedSeriesTotals(
      this.w.config.series.map((s, i) => {
        return barSeriesIndices.indexOf(i) === -1 ? i : -1;
      }).filter((s) => {
        return s !== -1;
      })
    );
    this.barHelpers = new Helpers$1(this);
  }
  /**
   * Point the per-series axis state at this series' y axis. Every bar-family
   * renderer calls it before initialPositions, which reads the baseline by
   * this.translationsIndex and flips it for a reversed axis.
   * @param {number} realIndex
   * @return {number} translationsIndex
   */
  setSeriesAxis(realIndex) {
    var _a;
    if (this.yRatio.length > 1) {
      this.yaxisIndex = this.w.globals.seriesYAxisReverseMap[realIndex];
      this.translationsIndex = realIndex;
    }
    this.isReversed = (_a = this.w.config.yaxis[this.yaxisIndex]) == null ? void 0 : _a.reversed;
    return this.translationsIndex;
  }
  /** primary draw method which is called on bar object
   * @memberof Bar
   * @param {any[]} series - user supplied series values
   * @param {number} seriesIndex - the index by which series will be drawn on the svg
   * @return {Element} element which is supplied to parent chart draw method for appending
   **/
  draw(series, seriesIndex) {
    var _a, _b, _c, _d, _e2, _f;
    const w = this.w;
    const graphics = new Graphics(this.w);
    const coreUtils = new CoreUtils(this.w);
    series = coreUtils.getLogSeries(series);
    this.series = series;
    this.yRatio = coreUtils.getLogYRatios(this.yRatio);
    this.barHelpers.initVariables(series, seriesIndex);
    const ret = graphics.group({
      class: "apexcharts-bar-series apexcharts-plot-series"
    });
    const hf = this.ctx.highlightFilter;
    if (w.config.dataLabels.enabled) {
      if (this.totalItems > this.barOptions.dataLabels.maxItems) {
        console.warn(
          "WARNING: DataLabels are enabled but there are too many to display. This may cause performance issue when rendering - ApexCharts"
        );
      }
    }
    for (let i = 0, bc = 0; i < series.length; i++, bc++) {
      let x, y;
      const yArrj = [];
      const xArrj = [];
      const realIndex = w.globals.comboCharts ? (
        /** @type {any} */
        seriesIndex[i]
      ) : i;
      const { columnGroupIndex } = this.barHelpers.getGroupIndex(realIndex);
      const elSeries = graphics.group({
        class: `apexcharts-series`,
        rel: i + 1,
        seriesName: Utils.escapeString(w.seriesData.seriesNames[realIndex]),
        "data:realIndex": realIndex
      });
      Series.addCollapsedClassToSeries(this.w, elSeries, realIndex);
      if (series[i].length > 0) {
        this.visibleI = this.visibleI + 1;
      }
      const translationsIndex = this.setSeriesAxis(realIndex);
      if (this.isPyramid) {
        this.pyramidLayout = this.barHelpers.computePyramidLayout(series[i]);
      }
      const initPositions = this.barHelpers.initialPositions(realIndex);
      const {
        y: initY,
        yDivision,
        // yDivision is the GRIDHEIGHT divided by number of datapoints (bars)
        zeroW,
        // zeroW is the baseline where 0 meets x axis
        x: initX,
        xDivision,
        // xDivision is the GRIDWIDTH divided by number of datapoints (columns)
        zeroH
        // zeroH is the baseline where 0 meets y axis
      } = initPositions;
      let barHeight = initPositions.barHeight;
      let barWidth = initPositions.barWidth;
      y = initY;
      x = initX;
      if (!this.isHorizontal) {
        xArrj.push(x + (barWidth != null ? barWidth : 0) / 2);
      }
      const elDataLabelsWrap = graphics.group({
        class: "apexcharts-datalabels",
        "data:realIndex": realIndex
      });
      const dlCfg = w.config.dataLabels;
      const holdUntilComplete = !((_a = dlCfg.animate) == null ? void 0 : _a.enabled) && this.isLengthTransition(realIndex);
      const labelsRide = w.globals.dataChanged && !holdUntilComplete && !!(((_b = dlCfg.animate) == null ? void 0 : _b.enabled) || ((_c = dlCfg.countUp) == null ? void 0 : _c.enabled));
      if (!labelsRide) {
        w.globals.delayedElements.push({
          el: elDataLabelsWrap.node,
          holdUntilComplete
        });
        elDataLabelsWrap.node.classList.add("apexcharts-element-hidden");
      }
      const elGoalsMarkers = graphics.group({
        class: "apexcharts-bar-goals-markers"
      });
      const elBarShadows = graphics.group({
        class: "apexcharts-bar-shadows"
      });
      const ctx = (
        /** @type {any} */
        this.ctx
      );
      const shadowsWas = ctx._barShadows;
      const shadows = ctx._barShadows = /** @type {any[]} */
      [];
      const morphShadows = w.globals.dataChanged && w.globals.shouldAnimate && w.config.chart.animations.dynamicAnimation.enabled && (shadowsWas == null ? void 0 : shadowsWas.length) === series[i].length - 1;
      if (!morphShadows) {
        w.globals.delayedElements.push({
          el: elBarShadows.node
        });
        elBarShadows.node.classList.add("apexcharts-element-hidden");
      }
      for (let j2 = 0; j2 < series[i].length; j2++) {
        const strokeWidth = this.barHelpers.getStrokeWidth(i, j2, realIndex);
        let paths = (
          /** @type {any} */
          null
        );
        const pathsParams = {
          indexes: {
            i,
            j: j2,
            realIndex,
            translationsIndex,
            bc
          },
          x,
          y,
          strokeWidth,
          elSeries
        };
        if (this.isHorizontal) {
          paths = this.drawBarPaths(__spreadProps(__spreadValues(__spreadValues({}, pathsParams), this.barHelpers.rows && {
            y: initY + this.barHelpers.barRow(realIndex, j2) * yDivision
          }), {
            barHeight,
            zeroW,
            yDivision
          }));
          barWidth = this.series[i][j2] / this.invertedYRatio;
        } else {
          paths = this.drawColumnPaths(__spreadProps(__spreadValues({}, pathsParams), {
            xDivision,
            barWidth,
            zeroH
          }));
          barHeight = this.series[i][j2] / this.yRatio[translationsIndex];
        }
        const pathFill = this.barHelpers.getPathFillColor(
          series,
          i,
          j2,
          realIndex
        );
        if (this.isFunnel && !this.isPyramid && this.barOptions.isFunnel3d && ((_d = w.config.plotOptions.funnel) == null ? void 0 : _d.shape) !== "trapezoid" && this.pathArr.length && j2 > 0) {
          const barShadow = this.barHelpers.drawBarShadow({
            color: typeof pathFill.color === "string" && ((_e2 = pathFill.color) == null ? void 0 : _e2.indexOf("url")) === -1 ? pathFill.color : Utils.hexToRgba(w.globals.colors[i]),
            prevPaths: this.pathArr[this.pathArr.length - 1],
            currPaths: paths,
            realIndex,
            j: j2
          });
          elBarShadows.add(barShadow);
          shadows.push(barShadow);
          this._shadow = morphShadows && [
            barShadow,
            shadowsWas[j2 - 1].attr("d")
          ];
          if (w.config.chart.dropShadow.enabled) {
            const filters = new Filters(this.w);
            filters.dropShadow(barShadow, w.config.chart.dropShadow, realIndex);
          }
        }
        this.pathArr.push(paths);
        const barGoalLine = this.barHelpers.drawGoalLine({
          barXPosition: paths.barXPosition,
          barYPosition: paths.barYPosition,
          goalX: paths.goalX,
          goalY: paths.goalY,
          barHeight,
          barWidth
        });
        if (barGoalLine) {
          elGoalsMarkers.add(barGoalLine);
        }
        y = paths.y;
        x = paths.x;
        if (j2 > 0) {
          xArrj.push(x + (barWidth != null ? barWidth : 0) / 2);
        }
        yArrj.push(((_f = w.seriesData.series[realIndex]) == null ? void 0 : _f[j2]) === null ? null : y);
        this.renderSeries(__spreadProps(__spreadValues({
          hl: hf == null ? void 0 : hf.bar(this, {
            i,
            j: j2,
            realIndex,
            translationsIndex,
            paths,
            zeroH,
            zeroW
          }),
          realIndex,
          pathFill: pathFill.color
        }, pathFill.useRangeColor ? { lineFill: pathFill.color } : {}), {
          j: j2,
          i,
          columnGroupIndex,
          pathFrom: paths.pathFrom,
          pathTo: paths.pathTo,
          strokeWidth,
          elSeries,
          x,
          y,
          series,
          barHeight: Math.abs(paths.barHeight ? paths.barHeight : barHeight),
          barWidth: Math.abs(paths.barWidth ? paths.barWidth : barWidth),
          barXPosition: paths.barXPosition,
          elDataLabelsWrap,
          elGoalsMarkers,
          elBarShadows,
          visibleSeries: this.visibleI,
          type: "bar"
        }));
      }
      w.globals.seriesXvalues[realIndex] = xArrj;
      w.globals.seriesYvalues[realIndex] = yArrj;
      if (w.globals.previousPaths.length > 0) {
        renderBarExitGhosts({
          w,
          elSeries,
          record: this._prevRecord(realIndex),
          newKeys: this._keys(realIndex),
          isHorizontal: this.isHorizontal,
          speed: w.config.chart.animations.dynamicAnimation.speed
        });
      }
      ret.add(elSeries);
    }
    return ret;
  }
  /** @param {{ hl?: any, realIndex?: any, pathFill?: any, lineFill?: any, j?: any, i?: any, columnGroupIndex?: any, pathFrom?: any, pathTo?: any, strokeWidth?: any, elSeries?: any, x?: any, y?: any, y1?: any, y2?: any, series?: any, barHeight?: any, barWidth?: any, barXPosition?: any, barYPosition?: any, elDataLabelsWrap?: any, elGoalsMarkers?: any, elBarShadows?: any, visibleSeries?: any, type?: any, classes?: any, fadeReveal?: boolean, noLabel?: boolean }} opts */
  renderSeries({
    hl,
    realIndex,
    pathFill,
    lineFill,
    j: j2,
    i,
    columnGroupIndex,
    pathFrom,
    pathTo,
    strokeWidth,
    elSeries,
    x,
    // x pos
    y,
    // y pos
    y1,
    // absolute value
    y2,
    // absolute value
    series,
    barHeight,
    barWidth,
    barXPosition,
    barYPosition,
    elDataLabelsWrap,
    elGoalsMarkers,
    elBarShadows,
    visibleSeries,
    type,
    classes,
    fadeReveal = false,
    noLabel
    // a datum's extra paths (box halves, box lane) label nothing
  }) {
    var _a, _b, _c, _d, _e2, _f, _g;
    const w = this.w;
    const graphics = new Graphics(this.w, this.ctx);
    const emit = seriesEmitter(this.ctx, graphics);
    let skipDrawing = false;
    const pathToInterp = this._pathToInterp;
    this._pathToInterp = null;
    if (!elSeries._bindingsDelegated) {
      elSeries._bindingsDelegated = true;
      graphics.setupEventDelegation(elSeries, `.apexcharts-${type}-area`);
    }
    if (!lineFill) {
      let fetchColor = function(i2) {
        const exp = w.config.stroke.colors;
        let c;
        if (Array.isArray(exp) && exp.length > 0) {
          c = exp[i2];
          if (!c) c = "";
          if (typeof c === "function") {
            return c({
              value: w.seriesData.series[i2][j2],
              dataPointIndex: j2,
              w
            });
          }
        }
        return c;
      };
      const checkAvailableColor = typeof w.globals.stroke.colors[realIndex] === "function" ? fetchColor(realIndex) : w.globals.stroke.colors[realIndex];
      lineFill = this.barOptions.distributed ? w.globals.stroke.colors[j2] : checkAvailableColor;
    }
    const animCfg = w.config.chart.animations;
    const gradCfg = animCfg.animateGradually;
    const staggerEnabled = gradCfg && gradCfg.enabled !== false && !(w.globals.dataChanged && this.isLayoutShift(realIndex));
    let delay = 0;
    let delayMs = 0;
    if (staggerEnabled) {
      const totalBars = w.globals.dataPoints || 1;
      const configStep = gradCfg.delay || 0;
      const baseDelayMs = Math.min(
        configStep,
        animCfg.speed * 0.5 / Math.max(1, totalBars)
      );
      delayMs = computeStagger({
        style: "sequential",
        index: j2,
        baseDelay: baseDelayMs
      });
      if (w.config.chart.stacked && !w.globals.dataChanged) {
        delayMs += i * baseDelayMs * 0.5;
      }
      const delayFactor = configStep || 1;
      delay = delayMs / delayFactor;
    }
    const barDataLabels = new BarDataLabels(this);
    const dataLabelsObj = (
      /** @type {any} */
      barDataLabels.handleBarDataLabels({
        x,
        y,
        y1,
        y2,
        i,
        j: j2,
        series,
        realIndex,
        columnGroupIndex,
        barHeight,
        barWidth,
        barXPosition,
        barYPosition,
        visibleSeries,
        hl: hl == null ? void 0 : hl.label,
        noLabel
      })
    );
    if (delayMs > 0) {
      const dlAnimCfg = w.config.dataLabels;
      if (((_a = dlAnimCfg.animate) == null ? void 0 : _a.enabled) || ((_b = dlAnimCfg.countUp) == null ? void 0 : _b.enabled)) {
        const stampDelay = String(Math.round(delayMs));
        (_d = (_c = dataLabelsObj.dataLabels) == null ? void 0 : _c.node) == null ? void 0 : _d.setAttribute("data:dlDelay", stampDelay);
        (_f = (_e2 = dataLabelsObj.totalDataLabels) == null ? void 0 : _e2.node) == null ? void 0 : _f.setAttribute(
          "data:dlDelay",
          stampDelay
        );
      }
    }
    let leaving = false;
    if (!w.globals.isBarHorizontal) {
      const cx = barXPosition === void 0 ? dataLabelsObj.dataLabelsPos.dataLabelsX : barXPosition + barWidth / 2;
      const pad = Math.max(barWidth, w.globals.barPadForNumericAxis);
      if (cx + pad < 0 || cx - pad > w.layout.gridWidth) {
        if (this._wasOnScreen(realIndex, j2)) leaving = true;
        else skipDrawing = true;
      }
    }
    const datum = (
      /** @type {any} */
      w.config.series[realIndex].data[j2]
    );
    if (datum && datum.strokeColor) lineFill = datum.strokeColor;
    const fill = pathFill;
    if (this.isNullValue && w.globals.collapsingSeriesIndices.indexOf(realIndex) === -1) {
      pathFill = "none";
    }
    if (!skipDrawing) {
      const morphActive = ((_g = this.ctx.morphTypeChange) == null ? void 0 : _g.isActive()) === true;
      const dataChangeSpeed = morphActive ? this.ctx.morphTypeChange.getSpeed() : w.config.chart.animations.dynamicAnimation.speed;
      const pieceClaimed = morphActive && this.ctx.morphTypeChange.claimsTargetMark(realIndex, j2);
      if (pieceClaimed) {
        pathFrom = pathTo;
        delay = 0;
      }
      const renderedPath = (
        /** @type {any} */
        emit.renderPaths({
          i,
          j: j2,
          realIndex,
          pathFrom,
          pathTo,
          stroke: lineFill,
          strokeWidth,
          strokeLinecap: w.config.stroke.lineCap,
          fill: pathFill,
          pathToInterp,
          animationDelay: delay,
          initialSpeed: w.config.chart.animations.speed,
          dataChangeSpeed,
          // `classes` is optional: boxPlot, violin and candlestick call
          // renderSeries without it, and interpolating it unguarded stamped a
          // literal "undefined" into every one of their marks' class lists.
          className: `apexcharts-${type}-area${classes ? ` ${classes}` : ""}`,
          chartType: type,
          bindEventsOnPaths: false,
          fadeReveal
        })
      );
      renderedPath.attr("clip-path", `url(#gridRectBarMask${w.globals.cuid})`);
      if (leaving) renderedPath.node.classList.add("apexcharts-leaving");
      const sh = this._shadow;
      if (sh) {
        this._shadow = null;
        new Animations(w, this.ctx).animatePathsGradually({
          el: sh[0],
          fill: "none",
          pathFrom: sh[1],
          pathTo: sh[0].attr("d"),
          speed: dataChangeSpeed,
          delay
        });
      }
      if (pieceClaimed) {
        renderedPath.node.setAttribute("opacity", "0");
        renderedPath.node.setAttribute("data-piece-hidden", "1");
      }
      const forecast = w.config.forecastDataPoints;
      if (forecast.count > 0) {
        if (j2 >= w.globals.dataPoints - forecast.count) {
          renderedPath.node.setAttribute("stroke-dasharray", forecast.dashArray);
          renderedPath.node.setAttribute("stroke-width", forecast.strokeWidth);
          renderedPath.node.setAttribute("fill-opacity", forecast.fillOpacity);
        }
      }
      if (typeof y1 !== "undefined" && typeof y2 !== "undefined") {
        renderedPath.attr("data-range-y1", y1);
        renderedPath.attr("data-range-y2", y2);
      }
      const filters = new Filters(this.w);
      filters.setSelectionFilter(renderedPath, realIndex, j2);
      elSeries.add(renderedPath);
      renderedPath.attr({
        cy: dataLabelsObj.dataLabelsPos.bcy,
        cx: dataLabelsObj.dataLabelsPos.bcx,
        j: j2,
        val: w.seriesData.series[realIndex][j2],
        barHeight,
        barWidth,
        // Datum identity for the next update's keyed join (see
        // LengthTransition): survivors match by key, not array position.
        "data:pathKey": this._keys(realIndex)[j2]
      });
      hl == null ? void 0 : hl.paint(renderedPath, {
        delay,
        delayMs,
        speed: dataChangeSpeed,
        fill,
        elSeries,
        elBarShadows,
        labels: dataLabelsObj.dataLabels,
        pathFrom,
        pathTo
      });
      if (emit.kind === "canvas") {
        if (!w.globals.barCanvasCoords) w.globals.barCanvasCoords = {};
        if (!w.globals.barCanvasCoords[realIndex]) {
          w.globals.barCanvasCoords[realIndex] = {};
        }
        const prev = w.globals.barCanvasCoords[realIndex][j2];
        let bounds = (prev == null ? void 0 : prev.bounds) || null;
        const box = renderedPath.bbox();
        if (box.width > 0 || box.height > 0) {
          bounds = {
            left: Math.min(bounds ? bounds.left : Infinity, box.x),
            top: Math.min(bounds ? bounds.top : Infinity, box.y),
            right: Math.max(
              bounds ? bounds.right : -Infinity,
              box.x + box.width
            ),
            bottom: Math.max(
              bounds ? bounds.bottom : -Infinity,
              box.y + box.height
            )
          };
        }
        w.globals.barCanvasCoords[realIndex][j2] = __spreadProps(__spreadValues({
          cx: dataLabelsObj.dataLabelsPos.bcx,
          cy: dataLabelsObj.dataLabelsPos.bcy,
          barWidth,
          type
        }, typeof y1 !== "undefined" && typeof y2 !== "undefined" && { rangeY1: y1, rangeY2: y2 }), {
          bounds
        });
      }
      if (dataLabelsObj.dataLabels !== null) {
        elDataLabelsWrap.add(dataLabelsObj.dataLabels);
      }
      if (dataLabelsObj.totalDataLabels) {
        elDataLabelsWrap.add(dataLabelsObj.totalDataLabels);
      }
      elSeries.add(elDataLabelsWrap);
      if (elGoalsMarkers) {
        elSeries.add(elGoalsMarkers);
      }
      if (elBarShadows) {
        elSeries.add(elBarShadows);
      }
    }
    return elSeries;
  }
  /** @param {{indexes: any, barHeight: any, strokeWidth: any, zeroW: any, x: any, y: any, yDivision: any, elSeries: any}} opts */
  drawBarPaths({
    indexes: indexes2,
    barHeight,
    strokeWidth,
    zeroW,
    x,
    y,
    yDivision,
    elSeries
  }) {
    const w = this.w;
    const i = indexes2.i;
    const j2 = indexes2.j;
    let barYPosition;
    if (w.config.plotOptions.bar.hideZeroBarsWhenGrouped) {
      const { nonZeroColumns, zeroEncounters } = this.barHelpers.getZeroValueEncounters({
        i: indexes2.realIndex,
        j: j2
      });
      if (nonZeroColumns > 0) {
        barHeight = this.seriesLen * barHeight / nonZeroColumns;
      }
      barYPosition = y + barHeight * this.visibleI;
      barYPosition -= barHeight * zeroEncounters;
    } else {
      barYPosition = y + barHeight * this.visibleI;
    }
    const useTrapezoid = this.isFunnel && w.config.plotOptions.funnel.shape === "trapezoid";
    const pyramidSeg = this.isPyramid && this.pyramidLayout ? this.pyramidLayout[j2] : null;
    const usePyramid = !!pyramidSeg;
    if (pyramidSeg) {
      barYPosition = pyramidSeg.y;
      barHeight = pyramidSeg.height;
    } else if (this.isFunnel && !useTrapezoid) {
      const _zeroW = zeroW != null ? zeroW : 0;
      zeroW = _zeroW - /** @type {number} */
      /** @type {any} */
      (this.barHelpers.getXForValue(
        /** @type {any} */
        this.series[i][j2],
        _zeroW
      ) - _zeroW) / 2;
    }
    x = this.barHelpers.getXForValue(
      /** @type {any} */
      this.series[i][j2],
      zeroW != null ? zeroW : 0
    );
    let paths;
    if (pyramidSeg) {
      paths = /** @type {any} */
      this.barHelpers.getPyramidPaths({
        barYPosition,
        barHeight,
        topHalf: pyramidSeg.topHalf,
        bottomHalf: pyramidSeg.bottomHalf,
        realIndex: indexes2.realIndex,
        j: j2,
        strokeWidth,
        w
      });
    } else if (useTrapezoid) {
      paths = /** @type {any} */
      this.barHelpers.getFunnelTrapezoidPaths({
        barYPosition,
        barHeight,
        series: (
          /** @type {any} */
          this.series
        ),
        i,
        j: j2,
        realIndex: indexes2.realIndex,
        strokeWidth,
        w
      });
    } else {
      paths = /** @type {any} */
      this.barHelpers.getBarpaths({
        barYPosition,
        barHeight,
        x1: zeroW,
        x2: x,
        strokeWidth,
        isReversed: this.isReversed,
        series: this.series,
        realIndex: indexes2.realIndex,
        i,
        j: j2,
        w
      });
    }
    if (useTrapezoid || usePyramid) {
      zeroW = paths.x1;
      x = paths.x;
    }
    if (!usePyramid) {
      y = y + yDivision;
    }
    if (usePyramid) {
      y = barYPosition;
    }
    this.barHelpers.barBackground({
      j: j2,
      i,
      y1: barYPosition - barHeight * this.visibleI,
      y2: barHeight * this.seriesLen,
      elSeries
    });
    return {
      pathTo: paths.pathTo,
      pathFrom: paths.pathFrom,
      x1: zeroW,
      x,
      y,
      goalX: this.barHelpers.getGoalValues(
        "x",
        zeroW,
        /** @type {any} */
        null,
        indexes2.realIndex,
        j2,
        0
      ),
      barYPosition,
      barHeight
    };
  }
  /** @param {{indexes: any, x: any, y: any, xDivision: any, barWidth: any, zeroH: any, strokeWidth: any, elSeries: any}} opts */
  drawColumnPaths({
    indexes: indexes2,
    x,
    y,
    xDivision,
    barWidth,
    zeroH,
    strokeWidth,
    elSeries
  }) {
    const w = this.w;
    const realIndex = indexes2.realIndex;
    const translationsIndex = indexes2.translationsIndex;
    const i = indexes2.i;
    const j2 = indexes2.j;
    const bc = indexes2.bc;
    let barXPosition;
    if (w.axisFlags.isXNumeric) {
      const xForNumericX = this.getBarXForNumericXAxis({
        x,
        j: j2,
        realIndex,
        barWidth
      });
      x = xForNumericX.x;
      barXPosition = xForNumericX.barXPosition;
    } else {
      if (w.config.plotOptions.bar.hideZeroBarsWhenGrouped) {
        const { nonZeroColumns, zeroEncounters } = this.barHelpers.getZeroValueEncounters({ i: realIndex, j: j2 });
        if (nonZeroColumns > 0) {
          barWidth = this.seriesLen * barWidth / nonZeroColumns;
        }
        barXPosition = x + barWidth * this.visibleI;
        barXPosition -= barWidth * zeroEncounters;
      } else {
        barXPosition = x + barWidth * this.visibleI;
      }
    }
    y = this.barHelpers.getYForValue(
      /** @type {any} */
      this.series[i][j2],
      zeroH,
      translationsIndex
    );
    const paths = (
      /** @type {any} */
      this.barHelpers.getColumnPaths({
        barXPosition,
        barWidth,
        y1: zeroH,
        y2: y,
        strokeWidth,
        isReversed: this.isReversed,
        series: this.series,
        realIndex,
        i,
        j: j2,
        w
      })
    );
    if (!w.axisFlags.isXNumeric) {
      x = x + xDivision;
    }
    this.barHelpers.barBackground({
      bc,
      j: j2,
      i,
      x1: barXPosition - strokeWidth / 2 - barWidth * this.visibleI,
      x2: barWidth * this.seriesLen + strokeWidth / 2,
      elSeries
    });
    return {
      pathTo: paths.pathTo,
      pathFrom: paths.pathFrom,
      x,
      y,
      goalY: this.barHelpers.getGoalValues(
        "y",
        /** @type {any} */
        null,
        zeroH,
        realIndex,
        j2,
        translationsIndex
      ),
      barXPosition,
      barWidth
    };
  }
  /** @param {{x: any, barWidth: any, realIndex: any, j: any}} opts */
  getBarXForNumericXAxis({ x, barWidth, realIndex, j: j2 }) {
    const w = this.w;
    const overlay = isHistogramOverlay(w);
    let sxI = realIndex;
    if (!w.seriesData.seriesX[realIndex].length) {
      sxI = w.globals.maxValsInArrayIndex;
    }
    if (Utils.isNumber(w.seriesData.seriesX[sxI][j2])) {
      x = AxisMapping.dataXToPx(w, w.seriesData.seriesX[sxI][j2]) - barWidth * (overlay ? 1 : this.seriesLen) / 2;
    }
    return {
      barXPosition: x + (overlay ? 0 : barWidth * this.visibleI),
      x
    };
  }
  /**
   * Whether datum j of this series was drawn in the previous render and this
   * render morphs from it (an animated, keyed data change).
   *
   * Off-screen marks are not drawn, for speed. But a mark that WAS on screen
   * before an animated update has to be drawn this once, so it can morph to
   * its new off-screen place and slide out under the clip: on a zoom-in the
   * bars or candles leaving the view used to vanish on frame 0 while the rest
   * were still moving. The extra marks are bounded by what was visible
   * before, and large datasets skip the morph for the bulk fade anyway.
   * @param {number} realIndex
   * @param {number} j
   * @returns {boolean}
   */
  _wasOnScreen(realIndex, j2) {
    if (!lengthTransitionEnabled(this.w)) return false;
    const keyed = this._prevKeyedPaths(realIndex);
    return !!keyed && keyed.has(this._keys(realIndex)[j2]);
  }
  /**
   * This render's datum keys for a series (see seriesKeys), as stamped on
   * each bar and looked up in the previous render's.
   * @param {number} realIndex
   * @returns {string[]}
   */
  _keys(realIndex) {
    const c = (
      /** @type {any} */
      this._keyCache || (this._keyCache = {})
    );
    return c[realIndex] || (c[realIndex] = seriesKeys(this.w, realIndex));
  }
  /**
   * The captured previous-render record for a series (last match wins, same
   * as the historical scan order).
   *
   * @param {number} realIndex
   * @returns {any | null}
   */
  _prevRecord(realIndex) {
    const list = prevRecords(this.w, realIndex);
    for (let k = list.length - 1; k >= 0; k--) {
      if (list[k].paths && list[k].paths.length > 0) return list[k];
    }
    return null;
  }
  /**
   * Whether this render uses a bar's `pathFrom` at all (Graphics.revealPlan,
   * the predicate renderPaths itself runs); when it does not, the
   * previous-path lookups and corner padding built for it are skipped. A
   * chart drawing highlight parts (now or a frame ago) keeps them: its parts
   * start from the whole's pathFrom on their own rule. Canvas paints the
   * final frame. `_fadeReveal` is the candles' per-series fade.
   * @returns {boolean}
   */
  _pathFromUsed() {
    var _a;
    const w = this.w;
    const hd = w.highlightData;
    const parts = (
      /** @type {any} */
      w.globals.prevHighlightParts
    );
    if (hd && (hd.active || (parts == null ? void 0 : parts.size))) return true;
    const r = (_a = this.ctx) == null ? void 0 : _a.renderer;
    if (r && r.kind && r.kind !== "svg") return false;
    const p = new Graphics(w, this.ctx).revealPlan(
      "",
      /** @type {any} */
      this._fadeReveal
    );
    return p.animate && !p.fade;
  }
  /**
   * Previous paths of a series re-keyed by datum key (stamped as
   * `data:pathKey` on each bar path and captured by Series.getPreviousPaths).
   * Returns null when the previous render carries no keys (so the caller
   * falls back to positional matching).
   *
   * @param {number} realIndex
   * @returns {Map<string, {d: string}> | null}
   */
  _prevKeyedPaths(realIndex) {
    if (!this._prevKeyed) this._prevKeyed = {};
    if (this._prevKeyed[realIndex] !== void 0) {
      return this._prevKeyed[realIndex];
    }
    const record = this._prevRecord(realIndex);
    let map = null;
    if (record && record.paths.every((p) => p.key != null)) {
      const keyed = /* @__PURE__ */ new Map();
      record.paths.forEach((p) => {
        keyed.set(p.key, p);
      });
      map = keyed;
    }
    this._prevKeyed[realIndex] = map;
    return map;
  }
  /**
   * Whether this series' update changes its datum layout (points entered,
   * exited, or changed identity). Layout-changing updates run all survivors
   * on one shared clock (no per-bar stagger) so the reflow reads as a single
   * coordinated motion; pure value updates keep the stagger.
   *
   * @param {number} realIndex
   * @returns {boolean}
   */
  isLengthTransition(realIndex) {
    var _a, _b, _c, _d, _e2, _f;
    if (!this._ltCache) this._ltCache = {};
    if (this._ltCache[realIndex] !== void 0) return this._ltCache[realIndex];
    const w = this.w;
    let result = false;
    if (lengthTransitionEnabled(w) && w.globals.previousPaths.length > 0) {
      const record = this._prevRecord(realIndex);
      const dataLen = (_b = (_a = w.seriesData.series[realIndex]) == null ? void 0 : _a.length) != null ? _b : 0;
      const keyed = record && this._prevKeyedPaths(realIndex);
      if (!record) {
        result = dataLen > 0;
      } else if (keyed) {
        const now = new Set(this._keys(realIndex));
        result = ((_f = (_e2 = (_d = (_c = w.globals.prevStreamFrame) == null ? void 0 : _c.seriesY) == null ? void 0 : _d[realIndex]) == null ? void 0 : _e2.length) != null ? _f : dataLen) !== dataLen || [...keyed.keys()].some((k) => !now.has(k));
      } else {
        result = record.paths.length !== dataLen;
      }
    }
    this._ltCache[realIndex] = result;
    return result;
  }
  /**
   * Whether this update moves survivors to new slots: a length change
   * (enter/exit, via isLengthTransition) OR a pure reorder (a "bar chart race"
   * swap, same datum set in a new order). Used to drop the per-bar stagger so
   * all bars slide on one shared clock, staying locked to the axis/data labels.
   * Broader than isLengthTransition, which is deliberately enter/exit-only
   * (exit ghosts / baseline enters must not fire on a plain reorder).
   * @param {number} realIndex
   */
  isLayoutShift(realIndex) {
    if (this.isLengthTransition(realIndex)) return true;
    if (!this._layoutShiftCache) this._layoutShiftCache = {};
    if (this._layoutShiftCache[realIndex] !== void 0) {
      return this._layoutShiftCache[realIndex];
    }
    const sj = seriesJoin(this.w, realIndex, true, true);
    const result = !!(sj && sj.join.changed);
    this._layoutShiftCache[realIndex] = result;
    return result;
  }
  /**
   * Resolve `pathFrom` for a bar on data update, joining old and new datums
   * by KEY (category label / x value) so survivors keep their identity across
   * inserts, prepends, and removals. Three outcomes:
   *
   *  - survivor with stable shape → the previous `d` (smooth reflow morph);
   *  - survivor whose command count changed (corner state flipped, e.g. bar
   *    became new top-of-stack) → `pathTo` (pathFrom === pathTo, a snap);
   *  - genuinely new datum (key absent from the previous render, or the whole
   *    series is new) → null, telling the path builder to use its
   *    grow-from-baseline enter path.
   *
   * Falls back to positional (index j) matching when the previous render
   * carries no datum keys.
   *
   * @param {number} realIndex - stable series index from `data:realIndex`
   * @param {number} j - data-point index within the series
   * @param {string} pathTo - the freshly-built path for this bar (post-roundPathCorners)
   * @param {string} [squarePathTo] - the same bar before roundPathCorners, i.e.
   *   its new slot with square corners. Supplied by the stacked builders so a
   *   bar gaining a corner can travel square and round only on arrival.
   * @returns {string | null}
   **/
  getPreviousPath(realIndex, j2, pathTo, squarePathTo) {
    const w = this.w;
    this._pathToInterp = null;
    if (!this._pathFromUsed()) return pathTo;
    const record = this._prevRecord(realIndex);
    if (!record) {
      return lengthTransitionEnabled(w) ? null : pathTo;
    }
    let oldD = null;
    let isNewDatum = false;
    const keyed = this._prevKeyedPaths(realIndex);
    if (keyed) {
      const prev = keyed.get(this._keys(realIndex)[j2]);
      if (prev) {
        oldD = prev.d;
      } else {
        isNewDatum = true;
      }
    } else if (typeof record.paths[j2] !== "undefined") {
      oldD = record.paths[j2].d;
    } else {
      isNewDatum = true;
    }
    if (oldD) return this.cornerMorph(oldD, pathTo, squarePathTo);
    if (isNewDatum && lengthTransitionEnabled(w)) {
      return null;
    }
    return pathTo;
  }
  /**
   * Where a bar morphing from `oldD` to `pathTo` starts, when the two may
   * differ in corner state (see the note inside). When the tween has to aim
   * at a padded twin of the target, the twin is left in _pathToInterp, which
   * the caller has cleared; a pair that cannot be reconciled snaps to
   * `pathTo`. The highlight filter's stacked parts hand their corners over by
   * the same rule.
   *
   * @param {string} oldD
   * @param {string} pathTo
   * @param {string} [squarePathTo]
   * @returns {string}
   */
  cornerMorph(oldD, pathTo, squarePathTo) {
    const fromCount = Bar.pathCommandCount(oldD);
    const toCount = Bar.pathCommandCount(pathTo);
    if (fromCount === toCount) {
      return oldD;
    }
    const graphics = new Graphics(this.w);
    const extentOf = (d) => {
      const box = Bar.pathBox(d);
      return box ? Math.min(box.maxX - box.minX, box.maxY - box.minY) : 0;
    };
    const handingOver = fromCount < toCount ? extentOf(oldD) > 1 : extentOf(pathTo) > 1;
    if (fromCount < toCount) {
      const padded = graphics.roundPathCorners(oldD, 0);
      if (Bar.pathCommandCount(padded) === toCount) {
        if (handingOver && squarePathTo) {
          const squareTarget = graphics.roundPathCorners(squarePathTo, 0);
          if (Bar.pathCommandCount(squareTarget) === toCount) {
            this._pathToInterp = squareTarget;
          }
        }
        return padded;
      }
    } else {
      const padded = graphics.roundPathCorners(pathTo, 0);
      if (Bar.pathCommandCount(padded) === fromCount) {
        this._pathToInterp = padded;
        if (handingOver) {
          const square = Bar.squareLike(oldD);
          const squareStart = square ? graphics.roundPathCorners(square, 0) : null;
          if (squareStart && Bar.pathCommandCount(squareStart) === fromCount) {
            return squareStart;
          }
        }
        return oldD;
      }
    }
    return pathTo;
  }
  /**
   * The axis-aligned box a bar path occupies, and the point it starts from.
   *
   * @param {string} d
   * @returns {{minX: number, maxX: number, minY: number, maxY: number, start: [number, number], vertical: boolean} | null}
   */
  static pathBox(d) {
    if (!d) return null;
    const pts = [];
    const re = /([MLC])([^MLCZz]*)/g;
    let m;
    while ((m = re.exec(d)) !== null) {
      const nums = m[2].trim().split(/[\s,]+/).map(Number);
      if (nums.length < 2 || nums.some(isNaN)) continue;
      pts.push([nums[nums.length - 2], nums[nums.length - 1]]);
    }
    if (pts.length < 3) return null;
    const xs = pts.map((p) => p[0]);
    const ys = pts.map((p) => p[1]);
    return {
      minX: Math.min(...xs),
      maxX: Math.max(...xs),
      minY: Math.min(...ys),
      maxY: Math.max(...ys),
      start: pts[0],
      // Column bars run their first leg down a vertical edge, horizontal bars
      // run it along a horizontal one. Rounding moves the start point ALONG
      // that leg, so the axis it does not move on is the one it shares.
      vertical: Math.abs(pts[1][0] - pts[0][0]) < Math.abs(pts[1][1] - pts[0][1])
    };
  }
  /**
   * Rebuild a bar path as the plain rectangle it was rounded from, same box,
   * same corner order, no radius.
   *
   * The corner the path starts at is the one nearest its start point, because
   * rounding only ever slides that point a radius along the first leg. Knowing
   * that corner and the winding is enough to re-emit the rect exactly as the
   * builders in common/bar/Helpers do, so the result pairs command-for-command
   * with anything built from them.
   *
   * @param {string} d
   * @returns {string | null}
   */
  static squareLike(d) {
    const box = Bar.pathBox(d);
    if (!box) return null;
    const { minX, maxX, minY, maxY, start, vertical } = box;
    const near = (v, a, b) => Math.abs(v - a) <= Math.abs(v - b) ? [a, b] : [b, a];
    let x1, x2, y1, y2;
    if (vertical) {
      x1 = Math.abs(start[0] - minX) <= Math.abs(start[0] - maxX) ? minX : maxX;
      x2 = x1 === minX ? maxX : minX;
      [y1, y2] = near(start[1], minY, maxY);
    } else {
      y1 = Math.abs(start[1] - minY) <= Math.abs(start[1] - maxY) ? minY : maxY;
      y2 = y1 === minY ? maxY : minY;
      [x1, x2] = near(start[0], minX, maxX);
    }
    const closing = d.trim().endsWith("Z") ? " Z" : " z";
    return vertical ? `M ${x1} ${y1} L ${x1} ${y2} L ${x2} ${y2} L ${x2} ${y1}${closing}` : `M ${x1} ${y1} L ${x2} ${y1} L ${x2} ${y2} L ${x1} ${y2}${closing}`;
  }
  /**
   * Was this bar MIRRORED in the previous render? Stacked bars carry only
   * top-rounded geometry; a bottom radius is produced by the apexcharts-flip-y
   * (or -x, horizontal) class, so the mirror is the only record of where the
   * radius visually sat. Matched by datum key like getPreviousPath, falling
   * back to position when the previous render carries no keys.
   *
   * @param {number} realIndex
   * @param {number} j
   * @returns {boolean | null} null when there is no previous record to consult
   */
  getPreviousFlip(realIndex, j2) {
    const record = this._prevRecord(realIndex);
    if (!record) return null;
    const keyed = this._prevKeyedPaths(realIndex);
    const prev = keyed ? keyed.get(this._keys(realIndex)[j2]) : record.paths[j2];
    return prev ? !!prev.flip : null;
  }
  /**
   * Count SVG path commands (M, L, C, Q, Z, etc.). Used to detect whether
   * two paths can be morphed safely: the morph needs matching command counts.
   *
   * @param {string} d
   * @returns {number}
   */
  static pathCommandCount(d) {
    if (!d) return 0;
    const matches = d.match(/[MmLlHhVvCcSsQqTtAaZz]/g);
    return matches ? matches.length : 0;
  }
}
class BarStacked extends Bar {
  /**
   * @param {any[]} series
   * @param {number} seriesIndex
   */
  draw(series, seriesIndex) {
    var _a;
    const w = this.w;
    this.graphics = new Graphics(this.w);
    const coreUtils = new CoreUtils(this.w);
    series = coreUtils.getLogSeries(series);
    this.yRatio = coreUtils.getLogYRatios(this.yRatio);
    this.barHelpers.initVariables(series, seriesIndex);
    if (w.config.chart.stackType === "100%") {
      series = w.globals.comboCharts ? (
        /** @type {any} */
        seriesIndex.map(
          (_) => w.globals.seriesPercent[_]
        )
      ) : w.globals.seriesPercent.slice();
    }
    this.series = series;
    this.barHelpers.initializeStackedPrevVars(this);
    const ret = this.graphics.group({
      class: "apexcharts-bar-series apexcharts-plot-series"
    });
    const hf = this.ctx.highlightFilter;
    let x = 0;
    let y = 0;
    const anim = w.config.chart.animations;
    const holdMirror = anim.enabled && anim.dynamicAnimation.enabled && w.globals.previousPaths.length > 0;
    let heldMirrors = false;
    for (let i = 0, bc = 0; i < series.length; i++, bc++) {
      const realIndex = w.globals.comboCharts ? (
        /** @type {any} */
        seriesIndex[i]
      ) : i;
      const { groupIndex, columnGroupIndex } = this.barHelpers.getGroupIndex(realIndex);
      this.groupCtx = /** @type {any} */
      this.stacks[groupIndex];
      const xArrValues = [];
      const yArrValues = [];
      const translationsIndex = this.setSeriesAxis(realIndex);
      let elSeries = this.graphics.group({
        class: `apexcharts-series`,
        seriesName: Utils.escapeString(w.seriesData.seriesNames[realIndex]),
        rel: i + 1,
        "data:realIndex": realIndex
      });
      Series.addCollapsedClassToSeries(this.w, elSeries, realIndex);
      const elDataLabelsWrap = this.graphics.group({
        class: "apexcharts-datalabels",
        "data:realIndex": realIndex
      });
      Series.addCollapsedClassToSeries(this.w, elDataLabelsWrap, realIndex);
      if ((w.globals.collapsingSeriesIndices || []).indexOf(realIndex) > -1) {
        elDataLabelsWrap.node.style.setProperty(
          "--apexcharts-dl-exit",
          `${w.config.chart.animations.dynamicAnimation.speed}ms`
        );
      }
      const elGoalsMarkers = this.graphics.group({
        class: "apexcharts-bar-goals-markers"
      });
      const initPositions = this.initialPositions(
        x,
        y,
        void 0,
        void 0,
        void 0,
        void 0,
        translationsIndex
      );
      const {
        xDivision,
        // xDivision is the GRIDWIDTH divided by number of datapoints (columns)
        yDivision,
        // yDivision is the GRIDHEIGHT divided by number of datapoints (bars)
        zeroH,
        // zeroH is the baseline where 0 meets y axis
        zeroW
        // zeroW is the baseline where 0 meets x axis
      } = initPositions;
      let barHeight = initPositions.barHeight;
      let barWidth = initPositions.barWidth;
      y = initPositions.y;
      x = initPositions.x;
      w.globals.barHeight = barHeight;
      w.globals.barWidth = barWidth;
      this.barHelpers.initializeStackedXYVars(this);
      if (this.groupCtx.prevY.length === 1 && /**
       * @param {number} val
       */
      this.groupCtx.prevY[0].every((val) => isNaN(val))) {
        this.groupCtx.prevY[0] = this.groupCtx.prevY[0].map(() => zeroH);
        this.groupCtx.prevYF[0] = this.groupCtx.prevYF[0].map(() => 0);
      }
      for (let j2 = 0; j2 < w.globals.dataPoints; j2++) {
        const strokeWidth = this.barHelpers.getStrokeWidth(i, j2, realIndex);
        const commonPathOpts = {
          indexes: { i, j: j2, realIndex, translationsIndex, bc },
          strokeWidth,
          x,
          y,
          elSeries,
          columnGroupIndex
        };
        let paths = (
          /** @type {any} */
          null
        );
        if (this.isHorizontal) {
          paths = this.drawStackedBarPaths(__spreadProps(__spreadValues(__spreadValues({}, commonPathOpts), this.barHelpers.rows && {
            y: initPositions.y + this.barHelpers.barRow(realIndex, j2) * yDivision
          }), {
            zeroW,
            barHeight,
            yDivision
          }));
          barWidth = this.series[i][j2] / this.invertedYRatio;
        } else {
          paths = this.drawStackedColumnPaths(__spreadProps(__spreadValues({}, commonPathOpts), {
            xDivision,
            barWidth,
            zeroH
          }));
          barHeight = this.series[i][j2] / this.yRatio[translationsIndex];
        }
        const barGoalLine = this.barHelpers.drawGoalLine({
          barXPosition: paths.barXPosition,
          barYPosition: paths.barYPosition,
          goalX: paths.goalX,
          goalY: paths.goalY,
          barHeight,
          barWidth
        });
        if (barGoalLine) {
          elGoalsMarkers.add(barGoalLine);
        }
        y = paths.y;
        x = paths.x;
        xArrValues.push(x);
        yArrValues.push(
          ((_a = w.seriesData.series[realIndex]) == null ? void 0 : _a[j2]) === null ? null : y
        );
        const pathFill = this.barHelpers.getPathFillColor(
          series,
          i,
          j2,
          realIndex
        );
        let classes = "";
        const flipClass = w.globals.isBarHorizontal ? "apexcharts-flip-x" : "apexcharts-flip-y";
        const wantsFlip = this.cornerFlip(
          this.barHelpers.arrBorderRadius[realIndex][j2],
          w.seriesData.series[realIndex][j2]
        );
        const heldFlip = holdMirror && !wantsFlip && this.getPreviousFlip(realIndex, j2);
        if (wantsFlip || heldFlip) {
          classes = flipClass;
        }
        if (heldFlip) {
          classes += " apexcharts-flip-held";
          heldMirrors = true;
        }
        elSeries = this.renderSeries(__spreadProps(__spreadValues({
          hl: hf == null ? void 0 : hf.bar(this, {
            i,
            j: j2,
            realIndex,
            translationsIndex,
            paths,
            zeroH,
            zeroW
          }),
          realIndex,
          pathFill: pathFill.color
        }, pathFill.useRangeColor ? { lineFill: pathFill.color } : {}), {
          j: j2,
          i,
          columnGroupIndex,
          pathFrom: paths.pathFrom,
          pathTo: paths.pathTo,
          strokeWidth,
          elSeries,
          x,
          y,
          series,
          barHeight,
          barWidth,
          barXPosition: paths.barXPosition,
          elDataLabelsWrap,
          elGoalsMarkers,
          type: "bar",
          visibleSeries: columnGroupIndex,
          classes
        }));
      }
      w.globals.seriesXvalues[realIndex] = xArrValues;
      w.globals.seriesYvalues[realIndex] = yArrValues;
      this.groupCtx.prevY.push(this.groupCtx.yArrj);
      this.groupCtx.prevYF.push(this.groupCtx.yArrjF);
      this.groupCtx.prevYVal.push(this.groupCtx.yArrjVal);
      this.groupCtx.prevX.push(this.groupCtx.xArrj);
      this.groupCtx.prevXF.push(this.groupCtx.xArrjF);
      this.groupCtx.prevXVal.push(this.groupCtx.xArrjVal);
      ret.add(elSeries);
    }
    if (heldMirrors) this.settleHeldMirrors(ret);
    return ret;
  }
  /**
   * Whether a stacked segment with this corner state and value is drawn
   * mirrored. Stacked segments are built top-rounded only, so a radius that
   * belongs at the other end (a positive segment rounded at the bottom, a
   * negative one at the top) comes from the apexcharts-flip-y/-x class. The
   * highlight filter applies the same rule to its parts.
   * @param {string} state the segment's corner state (createBorderRadiusArr)
   * @param {number} v the segment's value
   */
  cornerFlip(state, v) {
    return state === "bottom" && v > 0 || state === "top" && v < 0;
  }
  /**
   * Drop the mirrors held across an animated update once the geometry they
   * were covering for has arrived. A no-op for every state except
   * 'bottom' → 'top', where the endpoint really is rounded at the other end;
   * everywhere else the mirror is an exact identity on the settled shape, so
   * removing it changes nothing on screen.
   *
   * The marks are collected now, not when the timer fires: a query then also
   * stripped the mirrors a LATER update was still holding mid-tween.
   * @param {any} [ret] this draw's series group (default: the whole chart)
   */
  settleHeldMirrors(ret) {
    const w = this.w;
    if (!Environment.isBrowser()) return;
    const anim = w.config.chart.animations;
    const hold = (anim.dynamicAnimation.speed || 0) + (anim.speed || 0) + 100;
    const held = (ret ? ret.node : w.dom.baseEl).querySelectorAll(
      ".apexcharts-flip-held"
    );
    setTimeout(() => {
      held.forEach((el) => {
        el.classList.remove(
          "apexcharts-flip-held",
          "apexcharts-flip-y",
          "apexcharts-flip-x"
        );
      });
    }, hold);
  }
  /**
   * @param {number} x
   * @param {number} y
   * @param {number | undefined} xDivision
   * @param {number | undefined} yDivision
   * @param {number | undefined} zeroH
   * @param {number | undefined} zeroW
   * @param {number} translationsIndex
   */
  initialPositions(x, y, xDivision, yDivision, zeroH, zeroW, translationsIndex) {
    const w = this.w;
    let barHeight, barWidth;
    if (this.isHorizontal) {
      yDivision = w.layout.gridHeight / w.globals.dataPoints;
      const userBarHeight = w.config.plotOptions.bar.barHeight;
      if (String(userBarHeight).indexOf("%") === -1) {
        barHeight = parseInt(userBarHeight, 10);
      } else {
        barHeight = yDivision * parseInt(userBarHeight, 10) / 100;
      }
      zeroW = w.globals.padHorizontal + (this.isReversed ? w.layout.gridWidth - this.baseLineInvertedY : this.baseLineInvertedY);
      y = (yDivision - barHeight) / 2;
    } else {
      xDivision = w.layout.gridWidth / w.globals.dataPoints;
      barWidth = xDivision;
      const userColumnWidth = w.config.plotOptions.bar.columnWidth;
      const slotXSpan = w.axisFlags.isXNumeric ? this.barHelpers.barSlotXSpan() : 0;
      if (slotXSpan > 0) {
        xDivision = slotXSpan / this.xRatio;
        barWidth = xDivision * parseInt(this.barOptions.columnWidth, 10) / 100;
      } else {
        barWidth *= parseInt(userColumnWidth, 10) / 100;
      }
      if (String(userColumnWidth).indexOf("%") === -1) {
        barWidth = parseInt(userColumnWidth, 10);
      }
      if (this.isReversed) {
        zeroH = this.baseLineY[translationsIndex];
      } else {
        zeroH = w.layout.gridHeight - this.baseLineY[translationsIndex];
      }
      x = w.globals.padHorizontal + (xDivision - barWidth) / 2;
    }
    const subDivisions = w.globals.barGroups.length || 1;
    return {
      x,
      y,
      yDivision,
      xDivision,
      barHeight: (barHeight != null ? barHeight : 0) / subDivisions,
      barWidth: (barWidth != null ? barWidth : 0) / subDivisions,
      zeroH,
      zeroW
    };
  }
  /** @param {{indexes: any, barHeight: any, strokeWidth: any, zeroW: any, x: any, y: any, columnGroupIndex: any, yDivision: any, elSeries: any}} opts */
  drawStackedBarPaths({
    indexes: indexes2,
    barHeight,
    strokeWidth,
    zeroW,
    x,
    y,
    columnGroupIndex,
    yDivision,
    elSeries
  }) {
    var _a, _b;
    const w = this.w;
    const barYPosition = y + columnGroupIndex * barHeight;
    let barXPosition;
    const i = indexes2.i;
    const j2 = indexes2.j;
    const realIndex = indexes2.realIndex;
    const translationsIndex = indexes2.translationsIndex;
    const v = (
      /** @type {any} */
      (_b = (_a = this.series[i]) == null ? void 0 : _a[j2]) != null ? _b : null
    );
    const g = this.groupCtx;
    const key = CoreUtils.stackKey(w, realIndex, j2);
    const top = g.tops.get(key);
    if (top) {
      const [prevX, prevVal, prevBarW] = top;
      const flip = (this.isReversed ? prevBarW : 0) * 2;
      barXPosition = prevVal < 0 ? v >= 0 ? prevX + prevBarW - flip : prevX : v >= 0 ? prevX : prevX - prevBarW + flip;
    } else {
      barXPosition = zeroW;
    }
    x = barXPosition + v / this.invertedYRatio * (this.isReversed ? -1 : 1);
    const paths = this.barHelpers.getBarpaths({
      barYPosition,
      barHeight,
      x1: barXPosition,
      x2: x,
      strokeWidth,
      isReversed: this.isReversed,
      series: this.series,
      realIndex: indexes2.realIndex,
      i,
      j: j2,
      w
    });
    this._setTop(key, top, g.xArrj[j2], g.xArrjVal[j2], g.xArrjF[j2], realIndex, j2);
    this.barHelpers.barBackground({
      j: j2,
      i,
      y1: barYPosition,
      y2: barHeight,
      elSeries
    });
    y = y + yDivision;
    return {
      pathTo: paths.pathTo,
      pathFrom: paths.pathFrom,
      goalX: this.barHelpers.getGoalValues(
        "x",
        zeroW,
        /** @type {any} */
        null,
        realIndex,
        j2,
        translationsIndex
      ),
      barXPosition,
      barYPosition,
      x,
      y
    };
  }
  /** @param {{indexes: any, x: any, y: any, xDivision: any, barWidth: any, zeroH: any, columnGroupIndex: any, strokeWidth: any, elSeries: any}} opts */
  drawStackedColumnPaths({
    indexes: indexes2,
    x,
    y,
    xDivision,
    barWidth,
    zeroH,
    columnGroupIndex,
    strokeWidth,
    elSeries
  }) {
    var _a, _b, _c;
    const w = this.w;
    const i = indexes2.i;
    const j2 = indexes2.j;
    const bc = indexes2.bc;
    const realIndex = indexes2.realIndex;
    const translationsIndex = indexes2.translationsIndex;
    const v = (
      /** @type {any} */
      (_b = (_a = this.series[i]) == null ? void 0 : _a[j2]) != null ? _b : null
    );
    if (w.axisFlags.isXNumeric) {
      let seriesVal = w.seriesData.seriesX[realIndex][j2];
      if (!seriesVal) seriesVal = 0;
      x = (seriesVal - w.globals.minX) / this.xRatio - barWidth / 2 * w.globals.barGroups.length;
    }
    const barXPosition = x + columnGroupIndex * barWidth;
    let barYPosition;
    const g = this.groupCtx;
    const key = CoreUtils.stackKey(w, realIndex, j2);
    const top = g.tops.get(key);
    if (top) {
      const [prevYValue, prevVal, prevBarH] = top;
      let bYP;
      if (prevVal < 0) {
        bYP = v >= 0 ? prevYValue - prevBarH + (this.isReversed ? prevBarH : 0) * 2 : prevYValue;
      } else if (prevVal >= 0) {
        bYP = v >= 0 ? prevYValue : prevYValue + prevBarH - (this.isReversed ? prevBarH : 0) * 2;
      }
      if (typeof bYP === "undefined") bYP = w.layout.gridHeight;
      if (((_c = g.prevYF[0]) == null ? void 0 : _c.every((val) => val === 0)) && g.prevYF.slice(1).every(
        (arr) => arr.every((val) => isNaN(val))
      )) {
        barYPosition = zeroH;
      } else {
        barYPosition = bYP;
      }
    } else {
      barYPosition = zeroH;
    }
    y = barYPosition - v / this.yRatio[translationsIndex] * (this.isReversed ? -1 : 1);
    const paths = this.barHelpers.getColumnPaths({
      barXPosition,
      barWidth,
      y1: barYPosition,
      y2: y,
      yRatio: this.yRatio[translationsIndex],
      // Along the value axis, the per-datum width from getStrokeWidth (0 for
      // a null/zero value): the series' width grew an empty segment by the
      // stroke centering into a visible strip (#5046).
      strokeWidth,
      // Sideways, the series' width even for an empty segment, so a hidden
      // layer keeps its slot inset and re-enters from the geometry it left,
      // but no inset at all when no stroke is drawn.
      insetWidth: w.config.stroke.show ? this.strokeWidth : 0,
      isReversed: this.isReversed,
      series: this.series,
      realIndex: indexes2.realIndex,
      i,
      j: j2,
      w
    });
    this._setTop(key, top, g.yArrj[j2], g.yArrjVal[j2], g.yArrjF[j2], realIndex, j2);
    this.barHelpers.barBackground({
      bc,
      j: j2,
      i,
      x1: barXPosition,
      x2: barWidth,
      elSeries
    });
    return {
      pathTo: paths.pathTo,
      pathFrom: paths.pathFrom,
      goalY: this.barHelpers.getGoalValues(
        "y",
        /** @type {any} */
        null,
        zeroH,
        realIndex,
        j2,
        translationsIndex
      ),
      barXPosition,
      x: w.axisFlags.isXNumeric ? x : x + xDivision,
      y
    };
  }
  /**
   * Record the segment just drawn as the top of its stack. Per key it holds
   * the top and value of the last segment drawn there, the summed lengths and
   * raw values of every segment so far (the total label's value), and the
   * extreme tops below that segment (the total label's position).
   * @param {any} key @param {any} top @param {number} t @param {any} val
   * @param {number} len @param {number} realIndex @param {number} j
   */
  _setTop(key, top, t, val, len, realIndex, j2) {
    if (isNaN(t)) return;
    this.groupCtx.tops.set(key, [
      t,
      val,
      (top ? top[2] : 0) + len,
      (top ? top[3] : 0) + (this.w.seriesData.series[realIndex][j2] || 0),
      top ? Math.min(top[0], top[4]) : 1 / 0,
      top ? Math.max(top[0], top[5]) : -1 / 0
    ]);
  }
}
function jitterExtent(pool, w) {
  let lo = Infinity;
  let hi = -Infinity;
  pool.slice(0, w.seriesData.series.length).flat(2).forEach((v) => {
    if (v === +v) {
      if (v < lo) lo = v;
      if (v > hi) hi = v;
    }
  });
  return [lo, hi];
}
function buildJitterGroups({
  points,
  extent,
  seedA,
  seedB,
  center,
  halfExtent,
  alongFn,
  isHorizontal,
  options,
  clampAt,
  sideSign
}) {
  var _a, _b;
  const opts = options;
  if (!opts || opts.show === false) return [];
  if (!points || !points.length) return [];
  const maxPoints = opts.maxPoints || 3e3;
  const stride = points.length > maxPoints ? Math.ceil(points.length / maxPoints) : 1;
  const r = opts.size != null ? opts.size : 2.5;
  const jitterFrac = opts.jitter != null ? opts.jitter : 0.5;
  const jitterPx = halfExtent * jitterFrac;
  const constrain = opts.constrainToViolin !== false && typeof clampAt === "function";
  const isSquare = opts.shape === "square";
  const scale = opts.colorScale;
  const useScale = scale && Array.isArray(scale.colors) && scale.colors.length > 0;
  const steps = useScale ? Math.max(2, scale.steps || 24) : 1;
  const sMin = (_a = scale == null ? void 0 : scale.min) != null ? _a : extent[0];
  const sMax = (_b = scale == null ? void 0 : scale.max) != null ? _b : extent[1];
  const span = sMax - sMin || 1;
  const buckets = useScale ? new Array(steps).fill("") : [""];
  for (let k = 0; k < points.length; k += stride) {
    const v = points[k];
    const a = alongFn(v);
    let off = (hash01(seedA * 7919 + seedB * 100003 + k) - 0.5) * 2 * jitterPx;
    if (constrain) {
      const cap = (
        /** @type {(v:number)=>number} */
        clampAt(v)
      );
      if (off > cap) off = cap;
      if (off < -cap) off = -cap;
    }
    if (sideSign) off = Math.abs(off) * sideSign;
    const px = isHorizontal ? a : center + off;
    const py = isHorizontal ? center + off : a;
    const sub = isSquare ? squareSubPath(px, py, r) : circleSubPath(px, py, r);
    if (useScale) {
      let t = (v - sMin) / span;
      if (t < 0) t = 0;
      if (t > 1) t = 1;
      buckets[Math.round(t * (steps - 1))] += sub;
    } else {
      buckets[0] += sub;
    }
  }
  if (!useScale) {
    return buckets[0] ? [{ fill: null, d: buckets[0] }] : [];
  }
  const groups = [];
  for (let b = 0; b < steps; b++) {
    if (!buckets[b]) continue;
    groups.push({
      fill: rampColorAt(scale.colors, b / (steps - 1)),
      d: buckets[b]
    });
  }
  return groups;
}
function renderJitter({
  graphics,
  w,
  elSeries,
  pointsByCat,
  options,
  distributed,
  realIndex,
  wrapClass,
  pointClass
}) {
  if (!options || options.show === false || !pointsByCat.length) return;
  const pOpacity = options.opacity != null ? options.opacity : 0.9;
  const strokeColor = options.strokeColor != null ? options.strokeColor : "#fff";
  const strokeW = options.strokeWidth != null ? options.strokeWidth : 1;
  const willAnimateIn = w.config.chart.animations.enabled && !w.globals.resized && !w.globals.dataChanged;
  const elPointsWrap = graphics.group({
    class: willAnimateIn ? `${wrapClass} apexcharts-element-hidden` : wrapClass
  });
  if (willAnimateIn) {
    w.globals.delayedElements.push({ el: elPointsWrap.node });
  }
  pointsByCat.forEach(({ groups, j: j2 }) => {
    const catColor = distributed ? w.globals.colors[j2] : w.globals.colors[realIndex];
    const fc = options.fillColor;
    const defaultFill = fc === "series" ? catColor : fc === "series-dark" ? darkenColor(catColor, 0.45, w.dom.elWrap) : fc || darkenColor(catColor, 0.45, w.dom.elWrap);
    groups.forEach((g) => {
      const elPoints = graphics.drawPath({
        d: g.d,
        fill: g.fill != null ? g.fill : defaultFill,
        stroke: strokeW > 0 ? strokeColor : "none",
        strokeWidth: strokeW,
        fillOpacity: pOpacity,
        classes: pointClass
      });
      elPoints.attr("data:realIndex", realIndex);
      elPoints.attr("j", j2);
      elPoints.attr("clip-path", `url(#gridRectBarMask${w.globals.cuid})`);
      elPoints.node.style.pointerEvents = "none";
      elPointsWrap.add(elPoints);
    });
  });
  elSeries.add(elPointsWrap);
}
function darkenColor(color, amount, el) {
  const { c: rgb, resolved } = Utils.readColor(color, el);
  if (!rgb) {
    return Utils.isColor(color) ? Utils.mixColor(resolved, -amount) : color;
  }
  const f = Math.max(0, 1 - amount);
  return `rgb(${Math.round(rgb[0] * f)},${Math.round(rgb[1] * f)},${Math.round(rgb[2] * f)})`;
}
function rampColorAt(colors, t) {
  if (!colors.length) return "#000";
  if (colors.length === 1) return colors[0];
  const x = Math.max(0, Math.min(1, t)) * (colors.length - 1);
  const i = Math.floor(x);
  const frac = x - i;
  const c0 = Utils.parseHex(colors[i]) || [0, 0, 0];
  const c1 = Utils.parseHex(colors[Math.min(i + 1, colors.length - 1)]) || c0;
  const mix = (a, b) => Math.round(a + (b - a) * frac);
  return `rgb(${mix(c0[0], c1[0])},${mix(c0[1], c1[1])},${mix(c0[2], c1[2])})`;
}
function hash01(n) {
  let h = (n ^ 2654435769) >>> 0;
  h = Math.imul(h ^ h >>> 16, 73244475);
  h = Math.imul(h ^ h >>> 16, 73244475);
  return ((h ^ h >>> 16) >>> 0) / 4294967296;
}
function circleSubPath(px, py, r) {
  return `M ${px - r} ${py} a ${r} ${r} 0 1 0 ${2 * r} 0 a ${r} ${r} 0 1 0 ${-2 * r} 0 `;
}
function squareSubPath(px, py, r) {
  return `M ${px - r} ${py - r} h ${2 * r} v ${2 * r} h ${-2 * r} z `;
}
class BoxCandleStick extends Bar {
  /**
   * Whether this update keeps too little of the series' identity to morph.
   *
   * Candles morph from their own previous shape, matched by datum key. That
   * is right when most of what was on screen is still there afterwards: a
   * value update, a legend toggle, a zoom over plain data (zooming out keeps
   * every candle that was shown). It is wrong when the candles themselves are
   * replaced: a data reducer re-aggregates on every zoom, and on the
   * large-dataset sample a zoom-in kept 30 of 250 candles, so the morph was
   * ~220 exit ghosts shrinking while ~220 new candles grew, the heavy "goes
   * here and there" motion the fade was introduced to avoid. Below half of
   * the previously drawn candles surviving, the series fades instead.
   * @param {number} realIndex
   * @param {any[]} row this series' parsed values
   * @returns {boolean}
   */
  _identityLost(realIndex, row) {
    if (!lengthTransitionEnabled(this.w)) return false;
    const keyed = this._prevKeyedPaths(realIndex);
    if (!keyed || keyed.size === 0 || !row || row.length === 0) return false;
    let survivors = 0;
    for (let j2 = 0; j2 < row.length; j2++) {
      if (keyed.has(this._keys(realIndex)[j2])) survivors++;
    }
    return survivors / keyed.size < 0.5;
  }
  /**
   * The previous shape of one half of a box, or null.
   *
   * A box plot draws each datum as TWO paths, the box either side of the
   * median, and both carry the datum's key. The keyed lookup the bar renderer
   * uses (one path per key) would hand both halves the same previous path,
   * so the upper box would morph out of the lower one. Halves are captured in
   * draw order, so the n-th path under a key is half n. Candlesticks draw one
   * path per datum and take the plain keyed lookup.
   * @param {number} realIndex
   * @param {number} j
   * @param {number} pi which half, in draw order
   * @returns {string | null}
   */
  _prevBoxHalf(realIndex, j2, pi) {
    if (!this.isBoxPlot || !this._pathFromUsed()) return null;
    if (!this._prevHalves) {
      this._prevHalves = {};
    }
    let map = this._prevHalves[realIndex];
    if (map === void 0) {
      map = null;
      const record = this._prevRecord(realIndex);
      if (record && record.paths.every((p) => p.key != null)) {
        map = /* @__PURE__ */ new Map();
        for (const p of record.paths) {
          const list = map.get(p.key) || [];
          list.push(p.d);
          map.set(p.key, list);
        }
      }
      this._prevHalves[realIndex] = map;
    }
    const halves = map && map.get(this._keys(realIndex)[j2]);
    return halves && halves.length === 2 ? halves[pi] : null;
  }
  /**
   * @param {any[]} series
   * @param {string} ctype
   * @param {number} seriesIndex
   */
  // @ts-ignore -- BoxCandleStick.draw has an extra ctype param compared to Bar.draw
  draw(series, ctype, seriesIndex) {
    var _a, _b, _c;
    const w = this.w;
    const graphics = new Graphics(this.w);
    const type = w.globals.comboCharts ? ctype : w.config.chart.type;
    const fill = new Fill(this.w);
    this.candlestickOptions = this.w.config.plotOptions.candlestick;
    this.boxOptions = this.w.config.plotOptions.boxPlot;
    this.isHorizontal = w.config.plotOptions.bar.horizontal;
    this.coreUtils = new CoreUtils(this.w);
    series = this.coreUtils.getLogSeries(series);
    this.series = series;
    this.yRatio = this.coreUtils.getLogYRatios(this.yRatio);
    this.barHelpers.initVariables(series, seriesIndex);
    const ret = graphics.group({
      class: `apexcharts-${type}-series apexcharts-plot-series`
    });
    this.isBoxPlot = type === "boxPlot";
    this.isOHLC = !this.isBoxPlot && ((_a = this.candlestickOptions) == null ? void 0 : _a.type) === "ohlc";
    const jx = jitterExtent(w.candleData.seriesBoxPoints, w);
    for (let i = 0; i < series.length; i++) {
      let x;
      let y;
      const yArrj = [];
      const xArrj = [];
      const realIndex = w.globals.comboCharts ? (
        /** @type {any} */
        seriesIndex[i]
      ) : i;
      const { columnGroupIndex } = this.barHelpers.getGroupIndex(realIndex);
      const elSeries = graphics.group({
        class: `apexcharts-series`,
        seriesName: Utils.escapeString(w.seriesData.seriesNames[realIndex]),
        rel: i + 1,
        "data:realIndex": realIndex
      });
      Series.addCollapsedClassToSeries(this.w, elSeries, realIndex);
      if (series[i].length > 0) {
        this.visibleI = this.visibleI + 1;
      }
      const translationsIndex = this.setSeriesAxis(realIndex);
      const initPositions = this.barHelpers.initialPositions(realIndex);
      const {
        y: initY,
        barHeight,
        yDivision,
        // yDivision is the GRIDHEIGHT divided by number of datapoints (bars)
        zeroW,
        // zeroW is the baseline where 0 meets x axis
        x: initX,
        barWidth,
        xDivision,
        // xDivision is the GRIDWIDTH divided by number of datapoints (columns)
        zeroH
        // zeroH is the baseline where 0 meets y axis
      } = initPositions;
      y = initY;
      x = initX;
      xArrj.push(x + (barWidth != null ? barWidth : 0) / 2);
      const elDataLabelsWrap = graphics.group({
        class: "apexcharts-datalabels",
        "data:realIndex": realIndex
      });
      const elGoalsMarkers = graphics.group({
        class: "apexcharts-bar-goals-markers"
      });
      const boxPointsOpts = this.isBoxPlot ? this.boxOptions.points : null;
      const pointsByCat = [];
      const gridW = w.layout.gridWidth;
      const cullBuffer = Math.max(
        barWidth != null ? barWidth : 0,
        w.globals.barPadForNumericAxis || 0
      );
      const dataPoints = series[i].length === 0 ? 0 : w.globals.dataPoints;
      const fadeReveal = this._identityLost(realIndex, series[i]);
      this._fadeReveal = fadeReveal;
      for (let j2 = 0; j2 < dataPoints; j2++) {
        const strokeWidth = this.barHelpers.getStrokeWidth(i, j2, realIndex);
        const paths = (
          /** @type {any} */
          this.drawBoxPaths({
            indexes: {
              i,
              j: j2,
              realIndex,
              translationsIndex
            },
            x,
            y,
            strokeWidth,
            division: this.isHorizontal ? yDivision : xDivision,
            band: this.isHorizontal ? barHeight : barWidth,
            zero: this.isHorizontal ? zeroW : zeroH,
            cullBounds: this.isHorizontal ? null : { lo: -cullBuffer, hi: gridW + cullBuffer }
          })
        );
        y = paths.y;
        x = paths.x;
        if (j2 > 0) {
          xArrj.push(x + (barWidth != null ? barWidth : 0) / 2);
        }
        yArrj.push(y);
        if (paths.culled) {
          continue;
        }
        const barGoalLine = this.barHelpers.drawGoalLine({
          barXPosition: paths.slot,
          barYPosition: paths.slot,
          goalX: paths.goals,
          goalY: paths.goals,
          barHeight,
          barWidth
        });
        if (barGoalLine) {
          elGoalsMarkers.add(barGoalLine);
        }
        paths.pathTo.forEach(
          (pathTo, pi) => {
            var _a2;
            const lineFill = !this.isBoxPlot && this.candlestickOptions.wick.useFillColor ? paths.color[pi] : w.globals.stroke.colors[realIndex];
            const pathFill = fill.fillPath({
              seriesNumber: realIndex,
              dataPointIndex: j2,
              color: paths.color[pi],
              value: series[i][j2]
            });
            this.renderSeries({
              realIndex,
              pathFill,
              lineFill,
              j: j2,
              i,
              pathFrom: (_a2 = this._prevBoxHalf(realIndex, j2, pi)) != null ? _a2 : paths.pathFrom,
              fadeReveal,
              noLabel: pi > 0,
              pathTo,
              strokeWidth,
              elSeries,
              x,
              y,
              series,
              columnGroupIndex,
              barHeight,
              barWidth,
              elDataLabelsWrap,
              elGoalsMarkers,
              visibleSeries: this.visibleI,
              // The marks' class (`apexcharts-${type}-area`), which the
              // tooltip, the keyboard and the focus style know them by. The
              // chart's type classed the candles of a candle + line combo as
              // a line's area, which no intersect tooltip looked for.
              type
            });
          }
        );
        if (boxPointsOpts && boxPointsOpts.show !== false) {
          const pts = (_b = w.candleData.seriesBoxPoints[realIndex]) == null ? void 0 : _b[j2];
          if (pts && pts.length) {
            const band = (_c = this.isHorizontal ? barHeight : barWidth) != null ? _c : 0;
            const groups = buildJitterGroups({
              points: pts,
              extent: jx,
              seedA: realIndex,
              seedB: j2,
              center: paths.slot + band / 2,
              halfExtent: band / 2,
              // the box's own value mapping, from an observation's log value
              alongFn: (v) => paths.along(
                /** @type {any} */
                this.coreUtils.getLogValAtSeriesIndex(
                  v,
                  realIndex
                )
              ),
              isHorizontal: this.isHorizontal,
              options: boxPointsOpts
            });
            if (groups.length) pointsByCat.push({ groups, j: j2 });
          }
        }
      }
      if (boxPointsOpts) {
        renderJitter({
          graphics,
          w,
          elSeries,
          pointsByCat,
          options: boxPointsOpts,
          distributed: w.config.plotOptions.bar.distributed,
          realIndex,
          wrapClass: "apexcharts-boxPlot-points-wrap",
          pointClass: "apexcharts-boxPlot-points"
        });
      }
      w.globals.seriesXvalues[realIndex] = xArrj;
      w.globals.seriesYvalues[realIndex] = yArrj;
      if (w.globals.previousPaths.length > 0 && !fadeReveal && lengthTransitionEnabled(w)) {
        renderBarExitGhosts({
          w,
          elSeries,
          record: this._prevRecord(realIndex),
          newKeys: this._keys(realIndex).filter(
            (_, j2) => series[i][j2] != null
          ),
          isHorizontal: this.isHorizontal,
          speed: w.config.chart.animations.dynamicAnimation.speed
        });
      }
      ret.add(elSeries);
    }
    return ret;
  }
  /**
   * One candle, OHLC tick or box in either orientation. Every shape is built
   * in (along, across) coordinates: `along` is the value axis, `across` the
   * category slot from `slot` to `slot + band`. A column maps them to (y, x)
   * and a row to (x, y), so both orientations draw the same shape. Only the
   * box plot has a horizontal form (Defaults turns a horizontal candlestick
   * off).
   * @param {{indexes: any, x: any, y: any, division: any, band: any, zero: any, strokeWidth: any, cullBounds?: {lo: number, hi: number}|null}} opts
   */
  drawBoxPaths({
    indexes: indexes2,
    x,
    y,
    division,
    band,
    zero,
    strokeWidth,
    cullBounds = null
  }) {
    var _a, _b, _c;
    const w = this.w;
    const graphics = new Graphics(this.w);
    const vertical = !this.isHorizontal;
    const { i, j: j2, realIndex, translationsIndex } = indexes2;
    const { colors: candleColors } = w.config.plotOptions.candlestick;
    const { colors: boxColors } = this.boxOptions;
    const getColor = (color2) => Array.isArray(color2) ? color2[realIndex] : color2;
    const ohlc = this.getOHLCValue(realIndex, j2);
    const color = this.isBoxPlot ? [getColor(boxColors.lower), getColor(boxColors.upper)] : [
      getColor(
        ohlc.o < ohlc.c ? candleColors.upward : candleColors.downward
      )
    ];
    const ratio = (vertical ? -this.yRatio[translationsIndex] : this.invertedYRatio) * (this.isReversed ? -1 : 1);
    const along = (v) => zero + v / ratio;
    let slot = (vertical ? x : y) + band * this.visibleI;
    if (vertical && w.axisFlags.isXNumeric) {
      ({ x, barXPosition: slot } = this.getBarXForNumericXAxis({
        x,
        barWidth: band,
        realIndex,
        j: j2
      }));
    }
    const next = !vertical ? y + division : w.axisFlags.isXNumeric ? x : x + division;
    const hole = (
      /** @type {any} */
      ((_a = this.series[i]) == null ? void 0 : _a[j2]) == null
    );
    const a1 = hole ? zero : along(Math.min(ohlc.o, ohlc.c));
    const a2 = hole ? zero : along(Math.max(ohlc.o, ohlc.c));
    const pos = vertical ? { x: next, y: a2 } : { x: a2, y: next };
    if (hole || cullBounds && (slot + band < cullBounds.lo || slot > cullBounds.hi) && !this._wasOnScreen(realIndex, j2)) {
      return __spreadProps(__spreadValues({}, pos), { culled: true });
    }
    const l1 = along(ohlc.h);
    const l2 = along(ohlc.l);
    const m = along(ohlc.m);
    const mid = slot + band / 2;
    const far = slot + band;
    const q1 = slot + band / 4;
    const q3 = slot + band - band / 4;
    const half = (vertical ? strokeWidth : -strokeWidth) / 2;
    const M = (a, c) => vertical ? graphics.move(c, a) : graphics.move(a, c);
    const L2 = (a, c) => vertical ? graphics.line(c, a) : graphics.line(a, c);
    let pathTo;
    if (this.isOHLC) {
      const openA = along(ohlc.o);
      const closeA = along(ohlc.c);
      pathTo = [
        M(l1, mid) + L2(l2, mid) + M(openA, mid) + L2(openA, slot) + M(closeA, mid) + L2(closeA, far)
      ];
    } else if (this.isBoxPlot) {
      pathTo = [
        M(a1, slot) + L2(a1, mid) + L2(l1, mid) + L2(l1, q1) + L2(l1, q3) + L2(l1, mid) + L2(a1, mid) + L2(a1, far) + L2(m, far) + L2(m, slot) + L2(a1 + half, slot),
        M(m, slot) + L2(m, far) + L2(a2, far) + L2(a2, mid) + L2(l2, mid) + L2(l2, q3) + L2(l2, q1) + L2(l2, mid) + L2(a2, mid) + L2(a2, slot) + L2(m, slot) + "z"
      ];
    } else {
      pathTo = [
        M(a2, slot) + L2(a2, mid) + L2(l1, mid) + L2(a2, mid) + L2(a2, far) + L2(a1, far) + L2(a1, mid) + L2(l2, mid) + L2(a1, mid) + L2(a1, slot) + L2(a2 - half, slot)
      ];
    }
    let pathFrom = null;
    const morphFrom = (_c = (_b = this.ctx) == null ? void 0 : _b.morphTypeChange) == null ? void 0 : _c.getInitialPathFor(realIndex, j2);
    if (morphFrom) {
      pathFrom = morphFrom;
    } else if (w.globals.previousPaths.length > 0) {
      pathFrom = this.getPreviousPath(realIndex, j2, pathTo[0]);
    }
    if (pathFrom == null) {
      pathFrom = M(a1, mid) + M(a1, slot);
    }
    return __spreadProps(__spreadValues({}, pos), {
      pathTo,
      pathFrom,
      // the goal drawer reads goalY on a column, goalX on a row
      goals: this.barHelpers.getGoalValues(
        vertical ? "y" : "x",
        zero,
        zero,
        realIndex,
        j2,
        translationsIndex
      ),
      slot,
      along,
      color
    });
  }
  /**
   * @param {number} i
   * @param {number} j
   */
  getOHLCValue(i, j2) {
    const w = this.w;
    const coreUtils = this.coreUtils;
    const getCandleVal = (arr) => arr[i] && arr[i][j2] != null ? (
      /** @type {any} */
      coreUtils.getLogValAtSeriesIndex(arr[i][j2], i)
    ) : 0;
    const h = getCandleVal(w.candleData.seriesCandleH);
    const o = getCandleVal(w.candleData.seriesCandleO);
    const m = getCandleVal(w.candleData.seriesCandleM);
    const c = getCandleVal(w.candleData.seriesCandleC);
    const l = getCandleVal(w.candleData.seriesCandleL);
    return {
      o: this.isBoxPlot ? h : o,
      h: this.isBoxPlot ? o : h,
      m,
      l: this.isBoxPlot ? c : l,
      c: this.isBoxPlot ? l : c
    };
  }
}
class TreemapHelpers {
  /**
   * @param {import('../../../types/internal').ChartStateW} w
   * @param {import('../../../types/internal').ChartContext} ctx
   */
  constructor(w, ctx) {
    this.ctx = ctx;
    this.w = w;
  }
  /** Whether a colour range reaches zero or below. Runs once per draw. */
  checkColorRange() {
    const w = this.w;
    this.rowExt = /** @type {number[][]} */
    [];
    return w.config.plotOptions[w.config.chart.type].colorScale.ranges.some(
      (range) => range.from <= 0
    );
  }
  /**
   * @param {string} chartType
   * @param {number} i
   * @param {number} j
   * @param {any} negRange
   */
  getShadeColor(chartType, i, j2, negRange) {
    const w = this.w;
    const opts = w.config.plotOptions[chartType];
    const colorProps = this.determineColor(chartType, i, j2);
    const colorShadePercent = shadePercent(
      w,
      chartType,
      colorProps.percent / 100,
      negRange
    );
    let color = Utils.getThemeColor(colorProps.color, w.dom.elWrap);
    if (opts.enableShades) {
      const shadeColor = new Utils().shadeColor(
        w.config.theme.mode === "dark" ? -colorShadePercent : colorShadePercent,
        color,
        w.dom.elWrap
      );
      const hex = Utils.isColorHex(shadeColor) ? shadeColor : Utils.rgb2hex(shadeColor);
      color = hex || !Utils.isColor(color) ? Utils.hexToRgba(hex, w.config.fill.opacity) : Utils.applyOpacityToColor(shadeColor, w.config.fill.opacity);
    }
    return { color, colorProps };
  }
  /**
   * @param {string} chartType
   * @param {number} i
   * @param {number} j
   */
  determineColor(chartType, i, j2) {
    const w = this.w;
    const val = w.seriesData.series[i][j2];
    const chartOpts = w.config.plotOptions[chartType];
    let seriesNumber = chartOpts.colorScale.inverse ? j2 : i;
    if (chartOpts.distributed && w.config.chart.type === "treemap") {
      seriesNumber = j2;
    }
    let color = w.globals.colors[seriesNumber];
    let foreColor = null;
    let min;
    let max;
    if (!chartOpts.distributed && chartType === "heatmap") {
      min = w.globals.minY;
      max = w.globals.maxY;
    } else {
      let ext = (
        /** @type {number[][]} */
        this.rowExt[i]
      );
      if (!ext) {
        const row = w.seriesData.series[i];
        min = row.length ? row[0] : 0;
        max = min;
        for (let k = 1; k < row.length; k++) {
          if (row[k] < min) min = row[k];
          if (row[k] > max) max = row[k];
        }
        ext = /** @type {number[][]} */
        this.rowExt[i] = [min, max];
      }
      [min, max] = ext;
    }
    const csMin = chartOpts.colorScale.min;
    const csMax = chartOpts.colorScale.max;
    if (typeof csMin !== "undefined" && typeof csMax !== "undefined" && csMax > csMin) {
      min = csMin;
      max = csMax;
    } else if (typeof csMin !== "undefined") {
      min = csMin < w.globals.minY ? csMin : w.globals.minY;
      max = csMax > w.globals.maxY ? csMax : w.globals.maxY;
    }
    const total = Math.abs(max) + Math.abs(min);
    const clamped = Math.min(Math.max(val, min), max);
    let percent = total === 0 ? 0 : 100 * clamped / total;
    if (chartOpts.colorScale.ranges.length > 0) {
      const colorRange = chartOpts.colorScale.ranges;
      colorRange.map((range) => {
        if (val >= range.from && val <= range.to) {
          color = range.color;
          foreColor = range.foreColor ? range.foreColor : null;
          min = range.from;
          max = range.to;
          const rTotal = Math.abs(max) + Math.abs(min);
          percent = rTotal === 0 ? 0 : 100 * val / rTotal;
        }
      });
    }
    return {
      color,
      foreColor,
      percent
    };
  }
  /** @param {{ text?: any, x?: any, y?: any, i?: any, j?: any, colorProps?: any, fontSize?: any }} opts */
  calculateDataLabels({ text, x, y, i, j: j2, colorProps, fontSize }) {
    const w = this.w;
    const dataLabelsConfig = w.config.dataLabels;
    const graphics = new Graphics(this.w);
    const dataLabels = new DataLabels(this.w, this.ctx);
    let elDataLabelsWrap = null;
    if (dataLabelsConfig.enabled) {
      elDataLabelsWrap = graphics.group({
        class: "apexcharts-data-labels"
      });
      dataLabels.plotDataLabelsText({
        x,
        y: y + parseFloat(dataLabelsConfig.style.fontSize) / 3,
        text,
        i,
        j: j2,
        color: colorProps.foreColor,
        parent: elDataLabelsWrap,
        fontSize,
        dataLabelsConfig
      });
    }
    return elDataLabelsWrap;
  }
}
function cellSpan(w) {
  const gl = w.globals;
  let diff = gl.minXDiff;
  if (!w.seriesData.series.some((s) => s.length > 1)) {
    const xs = w.seriesData.seriesX.map((s) => s && s[0]).filter(Number.isFinite).sort((a, b) => a - b);
    diff = Infinity;
    for (let k = 1; k < xs.length; k++) {
      if (xs[k] > xs[k - 1]) diff = Math.min(diff, xs[k] - xs[k - 1]);
    }
    if (diff === Infinity) diff = (gl.maxX - gl.minX) / 4;
  }
  return Number.isFinite(diff) && diff > 0 ? diff : 0;
}
class HeatMap {
  /**
   * @param {import('../types/internal').ChartStateW} w
   * @param {import('../types/internal').ChartContext} ctx
   * @param {import('../types/internal').XYRatios} xyRatios
   */
  constructor(w, ctx, xyRatios) {
    this.ctx = ctx;
    this.w = w;
    this.xRatio = xyRatios.xRatio;
    this.yRatio = xyRatios.yRatio;
    this.dynamicAnim = this.w.config.chart.animations.dynamicAnimation;
    this.helpers = new TreemapHelpers(w, ctx);
    this.rectRadius = this.w.config.plotOptions.heatmap.radius;
    this.shape = this.w.config.plotOptions.heatmap.shape || "rect";
    this.strokeWidth = this.w.config.stroke.show ? this.w.config.stroke.width : 0;
  }
  /**
   * Called by Range.setXRange, off the prototype, before it builds the x
   * scale. A numeric or datetime heatmap centres each cell on its x, so an
   * axis ending at the first and last x left the outer half of both edge
   * columns outside the plot, where gridRectMask clipped it. Reach half a
   * cell past the data unless the user pinned the axis. The zoom
   * clamps (initialMinX/MaxX) always take the padded extent, so zooming all
   * the way out lands on the same view.
   *
   * @param {any} range the Range instance
   */
  padXRange(range) {
    const { w } = range;
    const gl = w.globals;
    const x = w.config.xaxis;
    if ((x.type === "numeric" || x.type === "datetime") && gl.initialMinX < gl.initialMaxX) {
      range._getMinXDiff();
      const half = cellSpan(w) / 2;
      gl.initialMinX -= half;
      gl.initialMaxX += half;
      if (x.min == null && x.max == null && x.range == null) {
        gl.minX -= half;
        gl.maxX += half;
        if (!x.tickAmount && gl.xTickAmount === gl.dataPoints - 1) {
          gl.xTickAmount = gl.dataPoints;
        }
      }
    }
  }
  /**
   * @param {any[]} series
   */
  draw(series) {
    var _a, _b;
    const w = this.w;
    const graphics = new Graphics(this.w, this.ctx);
    const ret = graphics.group({
      class: "apexcharts-heatmap"
    });
    const xDivision = w.layout.gridWidth / w.globals.dataPoints;
    const yDivision = w.layout.gridHeight / w.seriesData.series.length;
    const isContinuousX = (w.config.xaxis.type === "numeric" || w.config.xaxis.type === "datetime") && w.axisFlags.isXNumeric && this.xRatio > 0;
    let binPx = xDivision;
    if (isContinuousX) {
      const span = cellSpan(w);
      if (span) binPx = span / this.xRatio;
    }
    let shape2 = this.shape;
    if (isContinuousX && shape2 === "hexagon") {
      shape2 = "rect";
    }
    const emit = seriesEmitter(this.ctx, graphics);
    const useCanvas = shape2 === "rect" && emit !== graphics && typeof emit.drawRectCell === "function";
    if (shape2 === "hexagon") {
      this.applyHexagonClipPath(ret, graphics, xDivision, yDivision);
    } else {
      ret.attr("clip-path", `url(#gridRectMask${w.globals.cuid})`);
    }
    const cellFillOpacity = Array.isArray(w.config.fill.opacity) ? (_a = w.config.fill.opacity[0]) != null ? _a : 1 : (_b = w.config.fill.opacity) != null ? _b : 1;
    let y1 = 0;
    let rev = false;
    this.negRange = this.helpers.checkColorRange();
    const heatSeries = series.slice();
    if (w.config.yaxis[0].reversed) {
      rev = true;
      heatSeries.reverse();
    }
    for (let i = rev ? 0 : heatSeries.length - 1; rev ? i < heatSeries.length : i >= 0; rev ? i++ : i--) {
      const elSeries = graphics.group({
        class: `apexcharts-series apexcharts-heatmap-series`,
        seriesName: Utils.escapeString(w.seriesData.seriesNames[i]),
        rel: i + 1,
        "data:realIndex": i
      });
      Series.addCollapsedClassToSeries(this.w, elSeries, i);
      if (!useCanvas) {
        graphics.setupEventDelegation(elSeries, ".apexcharts-heatmap-rect");
      }
      if (w.config.chart.dropShadow.enabled) {
        const shadow = w.config.chart.dropShadow;
        const filters = new Filters(this.w);
        filters.dropShadow(elSeries, shadow, i);
      }
      let x1 = 0;
      const shadeIntensity = w.config.plotOptions.heatmap.shadeIntensity;
      const visualRow = Math.round(y1 / yDivision);
      const rowOffset = shape2 === "hexagon" ? (visualRow % 2 === 0 ? -1 : 1) * xDivision / 4 : 0;
      let j2 = 0;
      for (let dIndex = 0; dIndex < w.globals.dataPoints; dIndex++) {
        if (!isContinuousX && w.seriesData.seriesX.length && !w.globals.allSeriesHasEqualX) {
          if (w.globals.minX + w.globals.minXDiff * dIndex < w.seriesData.seriesX[i][j2]) {
            x1 = x1 + xDivision;
            continue;
          }
        }
        if (j2 >= series[i].length) break;
        const cellW = isContinuousX ? binPx : xDivision;
        if (isContinuousX) {
          const xVal = w.seriesData.seriesX[i] ? w.seriesData.seriesX[i][j2] : null;
          if (xVal == null || xVal !== xVal) {
            j2++;
            continue;
          }
          x1 = (xVal - w.globals.minX) / this.xRatio - binPx / 2;
        }
        const heatColor = this.helpers.getShadeColor(
          w.config.chart.type,
          i,
          j2,
          this.negRange
        );
        let color = heatColor.color;
        const heatColorProps = heatColor.colorProps;
        if (w.config.fill.type === "image") {
          const fill = new Fill(this.w);
          color = fill.fillPath({
            seriesNumber: i,
            dataPointIndex: j2,
            opacity: (
              /** @type {any} */
              w.globals.hasNegs ? heatColorProps.percent < 0 ? 1 - (1 + heatColorProps.percent / 100) : shadeIntensity + heatColorProps.percent / 100 : heatColorProps.percent / 100
            ),
            patternID: Utils.randomId(),
            width: w.config.fill.image.width ? w.config.fill.image.width : cellW,
            height: w.config.fill.image.height ? w.config.fill.image.height : yDivision
          });
        }
        const radius = this.rectRadius;
        const stroke = w.config.plotOptions.heatmap.useFillColorAsStroke ? color : w.globals.stroke.colors[0];
        if (useCanvas) {
          emit.drawRectCell(x1, y1, cellW, yDivision, {
            fill: color,
            fillOpacity: cellFillOpacity,
            stroke,
            strokeWidth: this.strokeWidth,
            radius,
            seriesIndex: i,
            dataPointIndex: j2
          });
        } else {
          const isRectCell = shape2 === "rect";
          const cell = isRectCell ? graphics.drawRect(x1, y1, cellW, yDivision, radius) : graphics.drawPath({
            d: this.cellShapePath(
              shape2,
              x1 + rowOffset,
              y1,
              cellW,
              yDivision
            ),
            stroke,
            strokeWidth: this.strokeWidth,
            fill: color,
            fillOpacity: 1
          });
          cell.attr({
            cx: x1 + rowOffset,
            cy: y1
          });
          cell.node.classList.add("apexcharts-heatmap-rect");
          elSeries.add(cell);
          cell.attr({
            fill: color,
            i,
            index: i,
            j: j2,
            val: series[i][j2],
            "stroke-width": this.strokeWidth,
            stroke,
            color
          });
          if (!isRectCell) {
            cell.attr({
              width: cellW,
              height: yDivision
            });
          }
          if (w.config.chart.animations.enabled && !w.globals.dataChanged) {
            const speed = w.config.chart.animations.speed;
            if (w.globals.resized) {
              w.globals.animationEnded = true;
            } else if (isRectCell) {
              this.animateHeatMap(cell, x1, y1, cellW, yDivision, speed, i, j2);
            } else {
              const animations = new Animations(this.w);
              animations.animatePop(cell, {
                speed,
                delay: this.enterStaggerDelay(speed, i, j2),
                onComplete: () => {
                  animations.animationCompleted(cell);
                }
              });
            }
          } else if (!w.globals.dataChanged) {
            w.globals.animationEnded = true;
          }
          if (w.globals.dataChanged) {
            let speed = 1;
            if (this.dynamicAnim.enabled && w.globals.shouldAnimate) {
              speed = this.dynamicAnim.speed;
              const prev = w.globals.previousPaths[i] && w.globals.previousPaths[i][j2];
              const colorTo = Utils.isColorHex(color) ? color : Utils.rgb2hex(color) || color;
              if (!(prev == null ? void 0 : prev.color)) {
                if (isRectCell) {
                  const cx = x1 + cellW / 2;
                  const cy = y1 + yDivision / 2;
                  this.animateHeatColor(cell, colorTo, colorTo, speed, {
                    from: { x: cx, y: cy, width: 0, height: 0 },
                    to: { x: x1, y: y1, width: cellW, height: yDivision }
                  });
                } else {
                  const animations = new Animations(this.w);
                  animations.animatePop(cell, {
                    speed,
                    onComplete: () => animations.animationCompleted(cell)
                  });
                }
              } else {
                const box = prev.rect;
                const boxFrom = isRectCell && box && lengthTransitionEnabled(w) && [box.x, box.y, box.width, box.height].every(
                  Number.isFinite
                ) && (Math.abs(box.x - x1) > 0.5 || Math.abs(box.y - y1) > 0.5 || Math.abs(box.width - cellW) > 0.5 || Math.abs(box.height - yDivision) > 0.5) ? box : null;
                this.animateHeatColor(
                  cell,
                  Utils.isColorHex(prev.color) ? prev.color : Utils.rgb2hex(prev.color) || prev.color,
                  colorTo,
                  speed,
                  boxFrom && {
                    from: boxFrom,
                    to: { x: x1, y: y1, width: cellW, height: yDivision }
                  }
                );
              }
            } else {
              w.globals.animationEnded = true;
            }
          }
        }
        if (w.config.dataLabels.enabled) {
          const formatter = w.config.dataLabels.formatter;
          const formattedText = formatter(w.seriesData.series[i][j2], {
            value: w.seriesData.series[i][j2],
            seriesIndex: i,
            dataPointIndex: j2,
            w
          });
          const dataLabels = this.helpers.calculateDataLabels({
            text: formattedText,
            x: x1 + rowOffset + cellW / 2,
            y: y1 + yDivision / 2,
            i,
            j: j2,
            colorProps: heatColorProps
          });
          if (dataLabels !== null) {
            elSeries.add(dataLabels);
          }
        }
        if (!isContinuousX) x1 = x1 + xDivision;
        j2++;
      }
      y1 = y1 + yDivision;
      ret.add(elSeries);
    }
    return ret;
  }
  /**
   * @param {any} el
   * @param {number} x
   * @param {number} y
   * @param {number} width
   * @param {number} height
   * @param {number} speed
   * @param {number} [row] - series index (heatmap row)
   * @param {number} [col] - data point index (heatmap column)
   */
  animateHeatMap(el, x, y, width, height, speed, row = 0, col = 0) {
    const animations = new Animations(this.w);
    const delay = this.enterStaggerDelay(speed, row, col);
    animations.animateRect(
      el,
      {
        x: x + width / 2,
        y: y + height / 2,
        width: 0,
        height: 0
      },
      {
        x,
        y,
        width,
        height
      },
      speed,
      () => {
        animations.animationCompleted(el);
      },
      delay
    );
  }
  /**
   * Diagonal-wave stagger for a cell's enter animation: cells animate in
   * order of (row + col), so the reveal travels from top-left to
   * bottom-right. Total stagger is capped at ~half the animation speed
   * regardless of grid size. Shared by the rect geometry tween and the
   * shaped-cell scale-in so every shape reveals with the same wave.
   *
   * @param {number} speed
   * @param {number} row - series index (heatmap row)
   * @param {number} col - data point index (heatmap column)
   */
  enterStaggerDelay(speed, row, col) {
    const w = this.w;
    const gradCfg = w.config.chart.animations.animateGradually;
    if (!gradCfg || gradCfg.enabled === false) {
      return 0;
    }
    const seriesCount = (w.seriesData.series || []).length || 1;
    const pointsCount = w.globals.dataPoints || 1;
    const maxDiag = seriesCount + pointsCount - 2;
    const baseDelay = Math.min(
      gradCfg.delay || 0,
      speed * 0.5 / Math.max(1, maxDiag)
    );
    return computeStagger({
      style: "diagonal",
      index: col,
      row,
      col,
      baseDelay
    });
  }
  /**
   * SVG path for a non-rect cell. x/y/width/height describe the cell's own
   * box (for hexagons, x already includes the row's honeycomb offset).
   *
   * - 'circle': inscribed in the cell box, radius = half the shorter side.
   * - 'diamond': the rhombus joining the box edges' midpoints, so neighbours
   *   touch at those midpoints.
   * - 'hexagon': a pointy-top hexagon stretched to the cell width and 4/3 of
   *   the row pitch tall. With alternate rows offset by half a cell this is
   *   the exact tessellating size: the row pitch stays gridHeight / nRows
   *   (nothing else in the layout pipeline changes) and each hexagon overlaps
   *   the neighbouring rows by a sixth of the pitch. In-row neighbours share
   *   the full vertical edge; diagonal neighbours share a full slanted edge.
   *
   * @param {string} shape
   * @param {number} x
   * @param {number} y
   * @param {number} width
   * @param {number} height
   * @returns {string}
   */
  cellShapePath(shape2, x, y, width, height) {
    const cx = x + width / 2;
    const cy = y + height / 2;
    if (shape2 === "circle") {
      const r = Math.min(width, height) / 2;
      return `M ${cx - r} ${cy} a ${r} ${r} 0 1 0 ${r * 2} 0 a ${r} ${r} 0 1 0 ${-r * 2} 0 Z`;
    }
    if (shape2 === "diamond") {
      return `M ${cx} ${y} L ${x + width} ${cy} L ${cx} ${y + height} L ${x} ${cy} Z`;
    }
    const x2 = x + width;
    return `M ${cx} ${y - height / 6} L ${x2} ${y + height / 6} L ${x2} ${y + height * 5 / 6} L ${cx} ${y + height * 7 / 6} L ${x} ${y + height * 5 / 6} L ${x} ${y + height / 6} Z`;
  }
  /**
   * Hexagon rows overhang the grid box: a quarter cell horizontally (the
   * alternating quarter-cell row offsets) and a sixth of the row pitch
   * vertically (a tessellating hexagon is 4/3 of the pitch tall). The shared
   * gridRectMask would slice that overhang, so the heatmap group gets its own
   * clip rect sized to the lattice's true extent. Scoped to this group only:
   * the grid border, annotations and every other gridRectMask consumer keep
   * the exact grid box.
   *
   * @param {any} elGroup
   * @param {Graphics} graphics
   * @param {number} xDivision
   * @param {number} yDivision
   */
  applyHexagonClipPath(elGroup, graphics, xDivision, yDivision) {
    const w = this.w;
    const pad = this.strokeWidth / 2 + 2;
    const clipId = `heatmapHexMask${w.globals.cuid}`;
    const defs = w.dom.elDefs.node;
    const prev = defs.querySelector(`clipPath[id="${clipId}"]`);
    if (prev && prev.parentNode) {
      prev.parentNode.removeChild(prev);
    }
    const clipPath = BrowserAPIs.createElementNS(SVGNS, "clipPath");
    clipPath.setAttribute("id", clipId);
    clipPath.appendChild(
      graphics.drawRect(
        -xDivision / 4 - pad,
        -yDivision / 6 - pad,
        w.layout.gridWidth + xDivision / 2 + pad * 2,
        w.layout.gridHeight + yDivision / 3 + pad * 2,
        0,
        "#fff"
      ).node
    );
    defs.appendChild(clipPath);
    elGroup.attr("clip-path", `url(#${clipId})`);
  }
  /**
   * @param {any} el
   * @param {string} colorFrom
   * @param {string} colorTo
   * @param {number} speed
   * @param {{from: Record<string, number>, to: Record<string, number>} | null} [box]
   *   the cell's previous box and its new one, when it eases between them
   */
  animateHeatColor(el, colorFrom, colorTo, speed, box = null) {
    const runner = el.attr(__spreadValues({
      fill: colorFrom
    }, box == null ? void 0 : box.from)).animate(speed).attr(__spreadValues({
      fill: colorTo
    }, box == null ? void 0 : box.to));
    if (box) runner.ease(morphEasing(this.w));
    runner.after(() => new Animations(this.w).animationCompleted(el));
  }
}
class Helpers4 {
  /**
   * @param {import('../../../charts/Line').default} lineCtx
   */
  constructor(lineCtx) {
    this.w = lineCtx.w;
    this.lineCtx = lineCtx;
  }
  /**
   * @param {number} i index into `series`, the rows this draw call renders
   * @param {any[]} series
   * @param {number} realIndex index into the config / fill options
   */
  sameValueSeriesFix(i, series, realIndex) {
    const w = this.w;
    const s = series[i];
    if ((w.config.fill.type === "gradient" || w.config.fill.type[realIndex] === "gradient") && s.every((v) => v === s[0])) {
      series[i] = s.slice();
      series[i][s.length - 1] += 1e-6;
    }
    return series;
  }
  /** @param {{series: any, realIndex: any, x: any, y: any, i: any, j: any, prevY: any}} opts */
  calculatePoints({ series, realIndex, x, y, i, j: j2, prevY }) {
    const w = this.w;
    const ptX = [];
    const ptY = [];
    let xPT1st = this.lineCtx.categoryAxisCorrection + w.config.markers.offsetX;
    if (w.axisFlags.isXNumeric) {
      xPT1st = (w.seriesData.seriesX[realIndex][0] - w.globals.minX) / this.lineCtx.xRatio + w.config.markers.offsetX;
    }
    if (j2 === 0) {
      ptX.push(xPT1st);
      ptY.push(
        Utils.isNumber(series[i][0]) ? prevY + w.config.markers.offsetY : null
      );
    }
    ptX.push(x + w.config.markers.offsetX);
    ptY.push(
      Utils.isNumber(series[i][j2 + 1]) ? y + w.config.markers.offsetY : null
    );
    return {
      x: ptX,
      y: ptY
    };
  }
  /** @param {{pathFromLine: any, pathFromArea: any, realIndex: any}} opts */
  checkPreviousPaths({ pathFromLine, pathFromArea, realIndex }) {
    const w = this.w;
    for (const gpp of prevRecords(w, realIndex)) {
      if ((gpp.type === "line" || gpp.type === "area") && gpp.paths.length > 0) {
        if (gpp.type === "line") {
          this.lineCtx.appendPathFrom = false;
          pathFromLine = gpp.paths[0].d;
        } else if (gpp.type === "area") {
          this.lineCtx.appendPathFrom = false;
          pathFromArea = gpp.paths[0].d;
          if (w.config.stroke.show && gpp.paths[1]) {
            pathFromLine = gpp.paths[1].d;
          }
        }
      }
    }
    return {
      pathFromLine,
      pathFromArea
    };
  }
  /**
   * The range-area band this series drew last render, or null.
   *
   * checkPreviousPaths only knows line and area, so a range area never found
   * its previous shape: every update, a legend toggle included, started all of
   * its bands from the baseline and re-grew them. A range area draws its band
   * as one closed path from two halves (Line.draw joins the lower and upper
   * pathFrom), so this returns the whole captured band to morph from, in place
   * of that join. Only a single-path band qualifies: a null splits it into one
   * path per segment, and those keep the baseline entry.
   * @param {number} realIndex
   * @returns {string | null}
   */
  previousRangeAreaPath(realIndex) {
    for (const gpp of prevRecords(this.w, realIndex)) {
      if (gpp.type === "rangeArea" && gpp.paths.length === 1 && gpp.paths[0].d) {
        return gpp.paths[0].d;
      }
    }
    return null;
  }
  /** @param {{i: any, realIndex: any, series: any, prevY: any, lineYPosition: any, translationsIndex: any}} opts */
  determineFirstPrevY({
    i,
    realIndex,
    series,
    prevY,
    lineYPosition,
    translationsIndex
  }) {
    var _a;
    const stackSeries = this.lineCtx.isStackedSeries(realIndex);
    if (typeof ((_a = series[i]) == null ? void 0 : _a[0]) !== "undefined") {
      if (stackSeries) {
        if (i > 0) {
          const top = this.lineCtx.stackTopAt(realIndex, 0);
          lineYPosition = top === void 0 ? this.lineCtx.zeroY : top;
        } else {
          lineYPosition = this.lineCtx.zeroY;
        }
      } else {
        lineYPosition = this.lineCtx.zeroY;
      }
      prevY = lineYPosition - series[i][0] / this.lineCtx.yRatio[translationsIndex] + (this.lineCtx.isReversed ? series[i][0] / this.lineCtx.yRatio[translationsIndex] : 0) * 2;
    } else {
      if (stackSeries && i > 0 && typeof series[i][0] === "undefined") {
        const lc = this.lineCtx;
        const sameStack = (s) => lc.w.globals.comboCharts || lc._stackGroup(s) === lc._stackGroup(realIndex);
        for (let s = i - 1; s >= 0; s--) {
          if (series[s][0] !== null && typeof series[s][0] !== "undefined" && sameStack(s)) {
            lineYPosition = this.lineCtx.prevSeriesY[s][0];
            prevY = lineYPosition;
            break;
          }
        }
      }
    }
    return {
      prevY,
      lineYPosition
    };
  }
}
const BAND = "data:band";
const blocks = (d) => d.split("M").length - 1;
const shape = (d) => d.replace(/[^A-Y]/g, "");
function areaMorph(from, to, interp, num, ri) {
  if (from && from.startsWith("M 0 0 ")) {
    from = /^M \S+ \S+/.exec(to) + from.slice(5);
  }
  return { from, to, interp, num, ri };
}
function spans(d) {
  const out = [];
  for (const b of d.split("M").slice(1)) {
    if (!/[A-Z]/i.test(b)) continue;
    const xs = parsePath("M" + b).flatMap(
      ([c, ...v]) => c === "V" ? [] : v.filter((_, k) => !(k % 2))
    );
    out.push([Math.min(...xs), Math.max(...xs)]);
  }
  return out;
}
function fits(a, b) {
  const o = spans(a);
  return spans(b).every(
    ([b0, b1]) => o.some(([o0, o1]) => b0 > o0 - 0.5 && b1 < o1 + 0.5)
  );
}
function within(a, b) {
  const o = spans(a).flat();
  if (!o.length || fits(a, b)) return b;
  const lo = Math.min(...o);
  const hi = Math.max(...o);
  return parsePath(b).map(
    ([c, ...v]) => [
      c,
      ...v.map(
        (n, k) => c === "V" || k % 2 ? n : Math.min(Math.max(n, lo), hi)
      )
    ].join(" ")
  ).join(" ");
}
const flatArea = (d, y) => parsePath(d).map(
  ([c, ...v]) => [c, ...v.map((n, k) => c === "V" || k % 2 ? y : n)].join(" ")
).join(" ");
function areaBand(own, below, lands = true, check = true) {
  if (check && !fits(own.to, below.to)) return null;
  const parts = [own, below];
  const tgt = (p) => p.interp || p.to;
  const ends = parts.map((p) => [blocks(p.from), blocks(tgt(p))]);
  let from = own.from + " " + below.from;
  let interp = own.interp || below.interp || !lands ? tgt(own) + " " + tgt(below) : void 0;
  if (ends.some(([f, t]) => f !== t)) {
    const s = parts.map((p) => morphPaths(p.from, tgt(p)));
    from = s.map((f) => f(0)).join(" ");
    interp = s.map((f) => f(1)).join(" ");
  }
  const rest = blocks(own.to);
  return {
    from,
    to: lands ? own.to + " " + below.to : own.to,
    interp,
    num: own.num && below.num && __spreadProps(__spreadValues({}, own.num), { below: below.num }),
    // Own subpaths while it morphs, at rest, all subpaths at rest, and the
    // series whose area it cuts out.
    mark: `${Math.max(...ends[0])} ${rest} ${lands ? rest + blocks(below.to) : rest} ${below.ri}`
  };
}
function markBand(el, band) {
  el.attr({ [BAND]: band.mark, "fill-rule": "evenodd" });
}
function prevCut(w, ri) {
  for (const gpp of prevRecords(w, ri)) {
    const p = gpp.type === "area" && gpp.paths[0];
    if (p && p.cut) return p;
  }
}
const hadArea = (w, ri) => prevRecords(w, ri).some((gpp) => gpp.type === "area" && gpp.paths.length);
const tangents = (points) => {
  const m = finiteDifferences(points);
  const n = points.length - 1;
  const ε = 1e-6;
  const tgts = [];
  let a, b, d, s;
  for (let i = 0; i < n; i++) {
    d = slope(points[i], points[i + 1]);
    if (Math.abs(d) < ε) {
      m[i] = m[i + 1] = 0;
    } else {
      a = m[i] / d;
      b = m[i + 1] / d;
      s = a * a + b * b;
      if (s > 9) {
        s = d * 3 / Math.sqrt(s);
        m[i] = s * a;
        m[i + 1] = s * b;
      }
    }
  }
  for (let i = 0; i <= n; i++) {
    s = (points[Math.min(n, i + 1)][0] - points[Math.max(0, i - 1)][0]) / (6 * (1 + m[i] * m[i]));
    tgts.push([s || 0, m[i] * s || 0]);
  }
  return tgts;
};
const svgPath = (points) => {
  let p = "";
  for (let i = 0; i < points.length; i++) {
    const point = points[i];
    const n = point.length;
    if (n > 4) {
      p += `C${point[0]}, ${point[1]}`;
      p += `, ${point[2]}, ${point[3]}`;
      p += `, ${point[4]}, ${point[5]}`;
    } else if (n > 2) {
      p += `S${point[0]}, ${point[1]}`;
      p += `, ${point[2]}, ${point[3]}`;
    }
  }
  return p;
};
const spline = {
  /**
   * Convert 'points' to bezier
   * @param {any[]} points
   * @returns {any[]}
   */
  points(points) {
    const tgts = tangents(points);
    const n = tgts.length;
    const pts = new Array(n);
    pts[0] = points[0];
    const fit = (i, j2, len) => {
      const cap = Math.abs(points[j2][0] - points[i][0]) / 3;
      return len > cap * (1 + 1e-9) ? cap / len : 1;
    };
    let ox = 0;
    let oy = 0;
    let same = true;
    for (let i = 0; i < n; i++) {
      const p = points[i];
      const t = tgts[i];
      const len = Math.abs(t[0]);
      const kIn = i > 0 ? fit(i, i - 1, len) : 1;
      const kOut = i < n - 1 ? fit(i, i + 1, len) : 1;
      if (i > 0) {
        const a = points[i - 1];
        const cx = p[0] - t[0] * kIn;
        const cy = p[1] - t[1] * kIn;
        pts[i] = i > 1 && same ? [cx, cy, p[0], p[1]] : [a[0] + ox, a[1] + oy, cx, cy, p[0], p[1]];
      }
      same = kIn === kOut;
      ox = t[0] * kOut;
      oy = t[1] * kOut;
    }
    return pts;
  },
  /**
   * Slice out a segment of 'points'
   * @param {any[]} points
   * @param {Number} start
   * @param {Number} end
   * @returns {any[]}
   */
  slice(points, start, end) {
    const pts = points.slice(start, end);
    if (start) {
      if (end - start > 1 && pts[1].length < 6) {
        const n = pts[0].length;
        pts[1] = [
          pts[0][n - 2] * 2 - pts[0][n - 4],
          pts[0][n - 1] * 2 - pts[0][n - 3]
        ].concat(pts[1]);
      }
      pts[0] = pts[0].slice(-2);
    }
    return pts;
  }
};
function slope(p0, p1) {
  return (p1[1] - p0[1]) / (p1[0] - p0[0]);
}
function finiteDifferences(points) {
  const m = [];
  let p0 = points[0];
  let p1 = points[1];
  let d = m[0] = slope(p0, p1);
  let i = 1;
  for (let n = points.length - 1; i < n; i++) {
    p0 = p1;
    p1 = points[i + 1];
    m[i] = (d + (d = slope(p0, p1))) * 0.5;
  }
  m[i] = d;
  return m;
}
function detectStreamScroll(w, realIndex, newXPixels, newYPixels) {
  var _a;
  const gl = w.globals;
  const frame = gl.prevStreamFrame;
  if (!frame || !gl.dataChanged || !((_a = w.axisFlags) == null ? void 0 : _a.isXNumeric)) return null;
  const oldX = frame.seriesX[realIndex];
  const oldY = frame.seriesY[realIndex];
  const newX = w.seriesData.seriesX[realIndex];
  const newY = w.seriesData.series[realIndex];
  if (!oldX || !oldY || !newX || !newY) return null;
  if (oldX.length < 3 || newX.length < 3) return null;
  let k = -1;
  for (let i = 0; i < oldX.length; i++) {
    if (oldX[i] === newX[0]) {
      k = i;
      break;
    }
  }
  if (k === -1) return null;
  const overlap = Math.min(oldX.length - k, newX.length);
  if (overlap < 2) return null;
  const appended = newX.length - overlap;
  if (k === 0 && appended === 0) return null;
  for (let i = 0; i < overlap; i++) {
    if (oldX[k + i] !== newX[i]) return null;
    const oy = oldY[k + i];
    const ny = newY[i];
    if (oy !== ny && !(oy == null && ny == null)) return null;
  }
  const oldXP = frame.xPixels[realIndex];
  const oldYP = frame.yPixels[realIndex];
  if (!oldXP || !oldYP) return null;
  let a = -1;
  let b = -1;
  for (let i = 0; i < overlap; i++) {
    if (oldXP[k + i] == null || oldYP[k + i] == null || newXPixels[i] == null || newYPixels[i] == null) {
      continue;
    }
    if (a === -1) a = i;
    b = i;
  }
  if (a === -1 || b <= a) return null;
  const nxA = (
    /** @type {number} */
    newXPixels[a]
  );
  const nxB = (
    /** @type {number} */
    newXPixels[b]
  );
  const oxA = (
    /** @type {number} */
    oldXP[k + a]
  );
  const oxB = (
    /** @type {number} */
    oldXP[k + b]
  );
  if (Math.abs(nxB - nxA) < 1e-6) return null;
  const ax = (oxB - oxA) / (nxB - nxA);
  const bx = oxA - ax * nxA;
  if (!isFinite(ax) || !isFinite(bx)) return null;
  if (Math.abs(ax - 1) > 0.02) return null;
  if (Math.abs(bx) < 0.5) return null;
  let yLo = a;
  let yHi = a;
  for (let i = a; i <= b; i++) {
    const ny = newYPixels[i];
    if (ny == null || oldYP[k + i] == null) continue;
    if (ny < /** @type {number} */
    newYPixels[yLo]) yLo = i;
    if (ny > /** @type {number} */
    newYPixels[yHi]) yHi = i;
  }
  let ay = 1;
  let by = 0;
  const nyLo = (
    /** @type {number} */
    newYPixels[yLo]
  );
  const nyHi = (
    /** @type {number} */
    newYPixels[yHi]
  );
  if (Math.abs(nyHi - nyLo) > 1e-6) {
    ay = /** @type {number} */
    (oldYP[k + yHi] - /** @type {number} */
    oldYP[k + yLo]) / (nyHi - nyLo);
    by = /** @type {number} */
    oldYP[k + yLo] - ay * nyLo;
  } else {
    by = /** @type {number} */
    oldYP[k + yLo] - nyLo;
  }
  if (!isFinite(ay) || !isFinite(by) || ay < 0.2 || ay > 5) return null;
  const m = Math.floor((a + b) / 2);
  if (m !== a && m !== b && newXPixels[m] != null && oldXP[k + m] != null) {
    const predX = ax * /** @type {number} */
    newXPixels[m] + bx;
    if (Math.abs(predX - /** @type {number} */
    oldXP[k + m]) > 1.5) {
      return null;
    }
    if (newYPixels[m] != null && oldYP[k + m] != null) {
      const predY = ay * /** @type {number} */
      newYPixels[m] + by;
      if (Math.abs(predY - /** @type {number} */
      oldYP[k + m]) > 1.5) {
        return null;
      }
    }
  }
  gl.streamScrolled = true;
  return { ax, bx, ay, by };
}
function projectPathToPrevFrame(d, t) {
  return mapPathAffine(d, t.ax, t.bx, t.ay, t.by);
}
class Line {
  /**
   * @param {import('../types/internal').ChartStateW} w
   * @param {import('../types/internal').ChartContext} ctx
   * @param {import('../types/internal').XYRatios} xyRatios
   * @param {boolean} isPointsChart
   */
  constructor(w, ctx, xyRatios, isPointsChart) {
    this.ctx = ctx;
    this.w = w;
    this.xyRatios = xyRatios;
    this.xRatio = 0;
    this.yRatio = [];
    this.zRatio = 0;
    this.baseLineY = [];
    this.pointsChart = !(this.w.config.chart.type !== "bubble" && this.w.config.chart.type !== "scatter") || isPointsChart;
    this.scatter = new Scatter(this.w, this.ctx);
    this.noNegatives = this.w.globals.minX === Number.MAX_VALUE;
    this.lineHelpers = new Helpers4(this);
    this.markers = new Markers(this.w, this.ctx);
    this.prevSeriesY = [];
    this.prevSeriesYByX = /* @__PURE__ */ new Map();
    this._areaBelow = /* @__PURE__ */ new Map();
    this.categoryAxisCorrection = 0;
    this.yaxisIndex = 0;
    this.xDivision = 0;
    this.zeroY = 0;
    this.areaBottomY = 0;
    this.strokeWidth = 0;
    this.isReversed = false;
    this.appendPathFrom = false;
    this.elSeries = null;
    this.elPointsMain = null;
    this.elDataLabelsWrap = null;
    this._elLastPointsWrap = null;
    this._shapeOnly = false;
  }
  /**
   * @param {any[]} series
   * @param {string} ctype
   * @param {number} seriesIndex
   * @param {any} seriesRangeEnd
   */
  draw(series, ctype, seriesIndex, seriesRangeEnd) {
    var _a;
    const w = this.w;
    const hf = this.ctx.highlightFilter;
    const graphics = new Graphics(this.w);
    const type = w.globals.comboCharts ? ctype : w.config.chart.type;
    const ret = graphics.group({
      class: `apexcharts-${type}-series apexcharts-plot-series`
    });
    const coreUtils = new CoreUtils(this.w);
    this.yRatio = this.xyRatios.yRatio;
    this.zRatio = this.xyRatios.zRatio;
    this.xRatio = this.xyRatios.xRatio;
    this.baseLineY = this.xyRatios.baseLineY;
    series = coreUtils.getLogSeries(
      series,
      /** @type {any} */
      seriesIndex
    );
    this.yRatio = coreUtils.getLogYRatios(this.yRatio);
    series = this._percentRows(series, type, seriesIndex);
    this.prevSeriesY = [];
    this.prevSeriesYByX = /* @__PURE__ */ new Map();
    this._areaBelow = /* @__PURE__ */ new Map();
    this._stackXs = null;
    if (w.config.chart.stacked && w.axisFlags.isXNumeric) {
      const byGroup = /* @__PURE__ */ new Map();
      series.forEach((_, i) => {
        var _a2;
        const ri = w.globals.comboCharts ? (
          /** @type {any} */
          seriesIndex[i]
        ) : i;
        if (this._hidden(ri)) return;
        const g = this._stackGroup(ri);
        if (!byGroup.has(g)) byGroup.set(g, []);
        (_a2 = byGroup.get(g)) == null ? void 0 : _a2.push(w.seriesData.seriesX[ri] || []);
      });
      byGroup.forEach((xs, g) => {
        if (xs.some(
          (a) => a.length !== xs[0].length || a.some((v, k) => v !== xs[0][k])
        )) {
          if (!this._stackXs) this._stackXs = /* @__PURE__ */ new Map();
          this._stackXs.set(
            g,
            [...new Set(xs.flat())].sort((a, b) => a - b)
          );
        }
      });
    }
    const allSeries = [];
    for (let i = 0; i < series.length; i++) {
      const realIndex = w.globals.comboCharts ? (
        /** @type {any} */
        seriesIndex[i]
      ) : i;
      series = this.lineHelpers.sameValueSeriesFix(i, series, realIndex);
      const translationsIndex = this.yRatio.length > 1 ? realIndex : 0;
      const flat = this._collapsedBaselineRow(series, i, realIndex);
      this._shapeOnly = !!flat;
      if (flat) {
        series = series.slice();
        series[i] = flat;
        if (type === "rangeArea" && seriesRangeEnd) {
          seriesRangeEnd = seriesRangeEnd.slice();
          seriesRangeEnd[i] = flat;
        }
      }
      this._initSerieVariables(series, i, realIndex);
      Series.addCollapsedClassToSeries(this.w, this.elSeries, realIndex);
      const paths = this._buildSeriesPaths(
        type,
        series,
        i,
        realIndex,
        translationsIndex,
        seriesIndex,
        seriesRangeEnd
      );
      this._handlePaths({ type, realIndex, i, paths });
      hf == null ? void 0 : hf.line(this, type, series, i, realIndex, translationsIndex, paths);
      this.markers.flushBatch(this.elPointsMain, realIndex);
      this.elSeries.add(this.elPointsMain);
      this.elSeries.add(this.elDataLabelsWrap);
      allSeries.push(this.elSeries);
    }
    if (typeof /** @type {Record<string,any>} */
    ((_a = w.config.series[0]) == null ? void 0 : _a.zIndex) !== "undefined") {
      allSeries.sort(
        (a, b) => Number(a.node.getAttribute("zIndex")) - Number(b.node.getAttribute("zIndex"))
      );
    }
    if (w.config.chart.stacked) {
      for (let s = allSeries.length - 1; s >= 0; s--) {
        ret.add(allSeries[s]);
      }
    } else {
      for (let s = 0; s < allSeries.length; s++) {
        ret.add(allSeries[s]);
      }
    }
    return ret;
  }
  /**
   * One series' line and area paths from its row of values: the start point,
   * the stacking base, the pathFrom and the per-point walk. The draw loop
   * calls it for each series; the highlight filter calls it again with the
   * part row while markers and labels are off (_shapeOnly).
   * @param {string} type
   * @param {any[]} series
   * @param {number} i
   * @param {number} realIndex
   * @param {number} translationsIndex
   * @param {any} seriesIndex
   * @param {any} seriesRangeEnd
   */
  _buildSeriesPaths(type, series, i, realIndex, translationsIndex, seriesIndex, seriesRangeEnd) {
    const w = this.w;
    const yArrj = [];
    const y2Arrj = [];
    const xArrj = [];
    let x = w.globals.padHorizontal + this.categoryAxisCorrection;
    const y = 1;
    const linePaths = [];
    const areaPaths = [];
    if (w.axisFlags.isXNumeric && w.seriesData.seriesX.length > 0) {
      x = (w.seriesData.seriesX[realIndex][0] - w.globals.minX) / this.xRatio;
    }
    xArrj.push(x);
    const pX = x;
    let pY2;
    let prevY = this.zeroY;
    let prevY2 = this.zeroY;
    const lineYPosition = 0;
    const firstPrevY = this.lineHelpers.determineFirstPrevY({
      i,
      realIndex,
      series,
      prevY,
      lineYPosition,
      translationsIndex
    });
    prevY = firstPrevY.prevY;
    if (this._seriesCurve(realIndex) === "monotoneCubic" && series[i][0] === null) {
      yArrj.push(null);
    } else {
      yArrj.push(prevY);
    }
    const pY = prevY;
    let firstPrevY2;
    if (type === "rangeArea") {
      firstPrevY2 = this.lineHelpers.determineFirstPrevY({
        i,
        realIndex,
        series: seriesRangeEnd,
        prevY: prevY2,
        lineYPosition,
        translationsIndex
      });
      prevY2 = firstPrevY2.prevY;
      pY2 = prevY2;
      y2Arrj.push(yArrj[0] !== null ? prevY2 : null);
    }
    const pathsFrom = this._calculatePathsFrom(
      realIndex,
      prevY,
      pX,
      type === "rangeArea"
    );
    const rYArrj = [yArrj[0]];
    const rY2Arrj = [y2Arrj[0]];
    const iteratingOpts = {
      type,
      series,
      realIndex,
      translationsIndex,
      i,
      x,
      y,
      pX,
      pY,
      pathsFrom,
      linePaths,
      areaPaths,
      seriesIndex,
      lineYPosition,
      xArrj,
      yArrj,
      y2Arrj,
      seriesRangeEnd
    };
    const paths = this._iterateOverDataPoints(__spreadProps(__spreadValues({}, iteratingOpts), {
      iterations: type === "rangeArea" ? series[i].length - 1 : void 0,
      isRangeStart: true
    }));
    if (type === "rangeArea") {
      const pathsFrom2 = this._calculatePathsFrom(realIndex, prevY2, pX);
      const rangePaths = this._iterateOverDataPoints(__spreadProps(__spreadValues({}, iteratingOpts), {
        series: seriesRangeEnd,
        xArrj: [x],
        yArrj: rYArrj,
        y2Arrj: rY2Arrj,
        pY: pY2,
        areaPaths: paths.areaPaths,
        pathsFrom: pathsFrom2,
        iterations: seriesRangeEnd[i].length - 1,
        isRangeStart: false
      }));
      const segments = paths.linePaths.length / 2;
      for (let s = 0; s < segments; s++) {
        paths.linePaths[s] = rangePaths.linePaths[s + segments] + paths.linePaths[s];
      }
      paths.linePaths.splice(segments);
      const prevBand = paths.linePaths.length === 1 ? this.lineHelpers.previousRangeAreaPath(realIndex) : null;
      paths.pathFromLine = prevBand != null ? prevBand : rangePaths.pathFromLine + paths.pathFromLine;
    } else if (!/z\s*$/i.test(paths.pathFromArea)) {
      if (this.appendPathFrom && !w.globals.hasNullValues && paths.xArrj.length >= 2) {
        const x0 = paths.xArrj[0];
        const xLast = paths.xArrj[paths.xArrj.length - 1];
        if (typeof x0 === "number" && typeof xLast === "number") {
          const graphics = new Graphics(this.w);
          paths.pathFromArea += graphics.line(xLast, this.areaBottomY) + graphics.line(x0, this.areaBottomY);
        }
      }
      paths.pathFromArea += "z";
    }
    return paths;
  }
  /**
   * The row to draw for a legend-hidden series on an unstacked chart: every
   * point on the baseline, or null to draw the series as it is.
   *
   * A hidden series arrives with no data. Drawn as nothing, its paths had no
   * target to tween to, so it vanished on the click and reappeared fully
   * formed on the next one. Drawn flat on the baseline, the exit is the
   * series flattening down (the same "value goes to zero" a stacked layer or a
   * bar already shows), and the re-entry rises from where it went. The
   * series-collapsed class keeps it unpainted at rest.
   *
   * The baseline is 0 when 0 is on the axis, else the axis edge nearest to it,
   * so a 900..1000 line flattens onto the bottom of the plot rather than
   * dropping out of view. Only the drawing changes: the data, the y range and
   * the tooltip all still see an empty series.
   * @param {any[]} series
   * @param {number} i
   * @param {number} realIndex
   * @returns {number[] | null}
   */
  _collapsedBaselineRow(series, i, realIndex) {
    const w = this.w;
    const gl = w.globals;
    if (w.config.chart.stacked || this.pointsChart) return null;
    if (!Array.isArray(series[i]) || series[i].length !== 0) return null;
    if (!this._hidden(realIndex)) return null;
    const n = w.axisFlags.isXNumeric ? (w.seriesData.seriesX[realIndex] || []).length : gl.dataPoints;
    if (!n) return null;
    const lo = Utils.isNumber(gl.minYArr[realIndex]) ? gl.minYArr[realIndex] : gl.minY;
    const hi = Utils.isNumber(gl.maxYArr[realIndex]) ? gl.maxYArr[realIndex] : gl.maxY;
    const base = Math.min(Math.max(0, lo), hi);
    return new Array(n).fill(Utils.isNumber(base) ? base : 0);
  }
  /**
   * @param {any[]} series
   * @param {number} i
   * @param {number} realIndex
   */
  _initSerieVariables(series, i, realIndex) {
    const w = this.w;
    const graphics = new Graphics(this.w);
    this.xDivision = w.layout.gridWidth / (w.globals.dataPoints - (w.config.xaxis.tickPlacement === "on" ? 1 : 0));
    this.strokeWidth = Array.isArray(w.config.stroke.width) ? w.config.stroke.width[realIndex] : w.config.stroke.width;
    let translationsIndex = 0;
    if (this.yRatio.length > 1) {
      this.yaxisIndex = w.globals.seriesYAxisReverseMap[realIndex];
      translationsIndex = realIndex;
    }
    this.isReversed = w.config.yaxis[this.yaxisIndex] && w.config.yaxis[this.yaxisIndex].reversed;
    this.zeroY = w.layout.gridHeight - this.baseLineY[translationsIndex] - (this.isReversed ? w.layout.gridHeight : 0) + (this.isReversed ? this.baseLineY[translationsIndex] * 2 : 0);
    this.areaBottomY = this.zeroY;
    if (this.zeroY > w.layout.gridHeight || w.config.plotOptions.area.fillTo === "end") {
      this.areaBottomY = w.layout.gridHeight;
    }
    this.categoryAxisCorrection = this.xDivision / 2;
    const seriesItem = (
      /** @type {Record<string,any>} */
      w.config.series[realIndex]
    );
    this.elSeries = graphics.group({
      class: `apexcharts-series`,
      zIndex: typeof seriesItem.zIndex !== "undefined" ? seriesItem.zIndex : realIndex,
      seriesName: Utils.escapeString(w.seriesData.seriesNames[realIndex])
    });
    this.elPointsMain = graphics.group({
      class: "apexcharts-series-markers-wrap",
      "data:realIndex": realIndex
    });
    this.markers.resetSeriesWrapCache();
    this._elLastPointsWrap = null;
    if (w.globals.hasNullValues) {
      const firstPoint = this.markers.plotChartMarkers({
        pointsPos: {
          x: [0],
          y: [w.layout.gridHeight + w.globals.markers.largestSize]
        },
        seriesIndex: i,
        j: 0,
        pSize: 0.1,
        alwaysDrawMarker: true,
        isVirtualPoint: true
      });
      if (firstPoint !== null) {
        this.elPointsMain.add(firstPoint);
      }
    }
    this.elDataLabelsWrap = graphics.group({
      class: "apexcharts-datalabels",
      "data:realIndex": realIndex
    });
    const longestSeries = series[i].length === w.globals.dataPoints;
    this.elSeries.attr({
      "data:longestSeries": longestSeries,
      rel: i + 1,
      "data:realIndex": realIndex
    });
    this.appendPathFrom = true;
  }
  /**
   * The baseline pathFrom a series grows from on mount, or the previous
   * render's paths when there are any. `prevY` rides along for the first
   * point's marker.
   *
   * The opening anchor sits at the first point's x, on the baseline. The
   * per-point walk then adds one `L x baseline` per later point (two for a
   * step curve, which emits two commands per point), so each from-anchor
   * shares its destination's x and the morph rises vertically. An opening
   * segment at x = 0 (and a second copy of it) shifted every later anchor
   * onto the previous point, and the line slid diagonally (#4994).
   *
   * RangeArea's lower edge is the exception: it opens `M x0 yHigh L x0 yLow`,
   * so it still needs that second anchor, now at x0 rather than at x = 0.
   * @param {number} realIndex
   * @param {number} prevY
   * @param {number} originX first point's x — the same x `pathTo` starts at
   * @param {boolean} [duplicateOpening] second anchor at x0, for the range
   *   area lower edge only
   */
  _calculatePathsFrom(realIndex, prevY, originX, duplicateOpening = false) {
    const graphics = new Graphics(this.w);
    const x0 = typeof originX === "number" ? originX : 0;
    let pathFromLine = graphics.move(x0, this.areaBottomY);
    if (duplicateOpening) {
      pathFromLine += graphics.line(x0, this.areaBottomY);
    }
    let pathFromArea = pathFromLine;
    if (this.w.globals.previousPaths.length > 0) {
      const pathFrom = this.lineHelpers.checkPreviousPaths({
        pathFromLine,
        pathFromArea,
        realIndex
      });
      pathFromLine = pathFrom.pathFromLine;
      pathFromArea = pathFrom.pathFromArea;
    }
    return { prevY, pathFromLine, pathFromArea };
  }
  /**
   * The identity a stacked baseline is looked up by: the series group, then
   * the x.
   *
   * On a numeric or datetime axis each series carries its own x array, and two
   * series' Nth points are not the same x when one of them is missing an entry.
   * So the key is the x VALUE there. On a category axis every series is indexed
   * against the shared category list, so the ordinal already IS the identity
   * (and the pixel x is a running sum, unsafe to compare as a float).
   *
   * Returns undefined when this ordinal has no x, which happens on every series
   * shorter than the longest one: the loop runs `dataPoints - 1` times for all
   * of them. Those iterations must not write to or read from the map.
   * @param {number} realIndex
   * @param {number} ordinal
   * @returns {any}
   */
  _stackKey(realIndex, ordinal) {
    const x = CoreUtils.stackKey(this.w, realIndex, ordinal);
    if (x === void 0 || x === null) return x;
    return this._stackGroup(realIndex) + "/" + x;
  }
  /**
   * The series group a series stacks in. Each group is its own stack, as
   * for columns and as Range sizes the y axis (#5482): a series with no
   * `group` is grouped by its y axis (Data.js).
   * @param {number} realIndex
   * @returns {number}
   */
  _stackGroup(realIndex) {
    var _a;
    return (_a = this.w.labelData.seriesGroupIndex[realIndex]) != null ? _a : 0;
  }
  /**
   * Pixel y of the top of the stack at one point of the series being drawn, or
   * undefined when nothing has been stacked there yet (so the caller starts
   * from the axis baseline).
   * @param {number} realIndex
   * @param {number} ordinal
   * @returns {number | undefined}
   */
  stackTopAt(realIndex, ordinal) {
    const key = this._stackKey(realIndex, ordinal);
    if (key === void 0 || key === null) return void 0;
    return this.prevSeriesYByX.get(key);
  }
  /**
   * Whether this series stacks. A stacked combo chart with the default
   * `stackOnlyBar` stacks only its bar and column series, so none of the
   * line and area series drawn here.
   * @param {number} realIndex
   */
  isStackedSeries(realIndex) {
    var _a;
    const cfg = this.w.config;
    if (!cfg.chart.stacked) return false;
    if (!this.w.globals.comboCharts || !cfg.chart.stackOnlyBar) return true;
    const t = (
      /** @type {any} */
      (_a = cfg.series[realIndex]) == null ? void 0 : _a.type
    );
    return t === "bar" || t === "column";
  }
  /**
   * Under `stackType: '100%'` a stacked line or area draws each point's
   * share of its stack (w.globals.seriesPercent), as BarStacked does, not
   * its raw value on the 0..100 axis (#5384). A series that does not stack
   * (a line over a stacked bar combo with `stackOnlyBar`) keeps its row. A
   * null stays null, a gap rather than a 0% point. `this.percentRows`
   * holds the rows by realIndex for the data labels, else null.
   * @param {any[]} series
   * @param {string} type
   * @param {any} seriesIndex
   * @returns {any[]}
   */
  _percentRows(series, type, seriesIndex) {
    const w = this.w;
    this.percentRows = null;
    if (!w.config.chart.stacked || w.config.chart.stackType !== "100%" || type !== "line" && type !== "area") {
      return series;
    }
    const pct = w.globals.seriesPercent;
    const rows = [];
    const out = series.map((row, i) => {
      const ri = w.globals.comboCharts ? seriesIndex[i] : i;
      const p = pct == null ? void 0 : pct[ri];
      if (!this.isStackedSeries(ri) || !Array.isArray(row) || !p) return row;
      const raw = w.seriesData.series[ri] || row;
      rows[ri] = row.map((v, j2) => raw[j2] == null ? raw[j2] : p[j2]);
      return rows[ri];
    });
    this.percentRows = rows;
    return out;
  }
  /** @param {number} ri */
  _hidden(ri) {
    const g = this.w.globals;
    return g.collapsedSeriesIndices.indexOf(ri) > -1 || g.ancillaryCollapsedSeriesIndices.indexOf(ri) > -1;
  }
  /**
   * Fold a drawn series into the running stack top, so the next series can find
   * its baseline by x (#4886).
   *
   * A point the series does not have simply leaves the previous top in place,
   * which is the same thing as contributing 0 there. That is exactly what the
   * workaround posted on the issue does by hand (pad every series onto the union
   * of all x with zeros), and it is the behaviour the reporter expected.
   *
   * Collapsed series are skipped rather than folded in. Today a collapsed series
   * renders a full-length yArrj sitting on the running baseline, so folding it
   * would be a no-op anyway, but skipping states the intent and keeps this
   * correct if that representation ever changes.
   * @param {number} realIndex
   * @param {any[]} yArrj
   * @param {any[]} [row] the drawn row, if not the series' own (a part)
   */
  _recordStackTops(realIndex, yArrj, row = this.w.seriesData.series[realIndex]) {
    if (!this.isStackedSeries(realIndex)) return;
    if (!Array.isArray(yArrj)) return;
    if (this._hidden(realIndex)) return;
    for (let j2 = 0; j2 < yArrj.length; j2++) {
      const key = this._stackKey(realIndex, j2);
      if (key === void 0 || key === null) continue;
      const y = yArrj[j2];
      if (!Utils.isNumber(y) || (row == null ? void 0 : row[j2]) == null) continue;
      this.prevSeriesYByX.set(key, y);
    }
  }
  /**
   * A stacked fill over another fills only the band between them (see
   * AreaBand). Its lower half morphs as the area below does, held inside
   * this fill's own x span at both ends (AreaBand.within), or evenodd would
   * paint the area below past this fill's ends while one is longer. Where
   * the fill starts or stops being a band:
   * - One caught mid-change goes on from the lower half it drew last frame,
   *   when that pairs point for point with the area below (a streaming
   *   scroll re-projects the area below, so it does not).
   * - A plain fill turning band raises the area below from the baseline
   *   along that area's own morph, inside it, so the overlap of see-through
   *   fills eases out. An area below that is new (a line turned area)
   *   already grows from nothing, and one that shrinks by padding sinks its
   *   old points to new baseline corners, so either is cut out as it is.
   * - A band turning plain lowers its lower half onto the baseline along the
   *   area below's own morph, inside that area, so the overlap eases in with
   *   no gap. Where either series is hidden, the series below is no longer an
   *   area, or its area grows by padding, it lands plain at once, as an
   *   unstacked fill does.
   * - Over no shown area (every series below hidden) it follows their
   *   collapse and lands plain.
   * A fill closed on the plot bottom over a negative stack (fillTo 'end')
   * already covers the band below it, so it stays plain.
   * @param {import('./common/line/AreaBand').AreaMorph} own
   * @param {boolean} stacked
   * @param {number} realIndex
   */
  _band(own, stacked, realIndex) {
    const lower = this._areaBelow.get(this._stackGroup(realIndex));
    if (!lower || this.zeroY < this.areaBottomY) return null;
    const w = this.w;
    const plan = new Graphics(w).revealPlan("apexcharts-area");
    const morphs = w.globals.previousPaths.length > 0 && plan.animate && !plan.draw && !plan.fade;
    const was = morphs && prevCut(w, realIndex);
    if (stacked ? !lower.v && !morphs : !was) return null;
    const ri = (
      /** @type {number} */
      lower.ri
    );
    const y = this.areaBottomY;
    const tgt = lower.interp || lower.to;
    const n = (d) => shape(d).length;
    const lf = within(own.from, lower.from);
    const from = !was ? morphs && hadArea(w, ri) && n(lower.from) <= n(tgt) ? flatArea(lf, y) : lf : was.below === ri && !lower.s && shape(was.cut) === shape(lower.from) ? was.cut : lf;
    const band = stacked && areaBand(own, __spreadProps(__spreadValues({}, lower), { from }), lower.v);
    if (band || !was || was.below !== ri || this._hidden(ri) || this._hidden(realIndex)) {
      return band;
    }
    if (n(lower.from) < n(tgt)) return null;
    return areaBand(
      own,
      { from, to: flatArea(within(own.interp || own.to, tgt), y), ri },
      false,
      false
    );
  }
  /** @param {{type: any, realIndex: any, i: any, paths: any}} opts */
  _handlePaths({ type, realIndex, i, paths }) {
    var _a, _b, _c, _d, _e2, _f, _g;
    const w = this.w;
    const graphics = new Graphics(this.w);
    const emit = seriesEmitter(this.ctx, graphics);
    const fill = new Fill(this.w);
    this.marks = [];
    this.prevSeriesY.push(paths.yArrj);
    this._recordStackTops(realIndex, paths.yArrj);
    let streamScroll = null;
    if ((type === "line" || type === "area") && w.globals.dataChanged) {
      streamScroll = detectStreamScroll(w, realIndex, paths.xArrj, paths.yArrj);
    }
    let sj;
    const join = () => sj || (sj = seriesJoin(w, realIndex, true, true));
    let reconcile = null;
    if (!streamScroll && (type === "line" || type === "area")) {
      reconcile = reconcileSeriesPaths(w, {
        type,
        realIndex,
        pathFromLine: paths.pathFromLine,
        pathFromArea: paths.pathFromArea,
        linePaths: paths.linePaths,
        areaPaths: paths.areaPaths,
        join
      });
    }
    w.globals.seriesXvalues[realIndex] = paths.xArrj;
    w.globals.seriesYvalues[realIndex] = paths.yArrj;
    const forecast = w.config.forecastDataPoints;
    if (forecast.count > 0 && type !== "rangeArea") {
      const ci = paths.xArrj.length - forecast.count - 1;
      const forecastCutoff = w.axisFlags.isXNumeric ? (w.seriesData.seriesX[realIndex][ci] - w.globals.minX) / this.xRatio : w.globals.padHorizontal + this.categoryAxisCorrection + ci * this.xDivision;
      const elForecastMask = graphics.drawRect(
        forecastCutoff,
        0,
        w.layout.gridWidth,
        w.layout.gridHeight,
        0
      );
      w.dom.elForecastMask.appendChild(elForecastMask.node);
      const elNonForecastMask = graphics.drawRect(
        0,
        0,
        forecastCutoff,
        w.layout.gridHeight,
        0
      );
      w.dom.elNonForecastMask.appendChild(elNonForecastMask.node);
    }
    if (!this.pointsChart) {
      w.globals.delayedElements.push({
        el: this.elPointsMain.node,
        index: realIndex
      });
      const riding = tweenSeriesMarkers(w, {
        elPointsMain: this.elPointsMain,
        realIndex,
        speed: w.config.chart.animations.dynamicAnimation.speed,
        join
      });
      if (!riding && type === "line" && !w.config.stroke.show && (w.globals.dataChanged || w.globals.resized)) {
        this.elPointsMain.node.classList.remove("apexcharts-element-hidden");
      }
      if (((_a = this.elDataLabelsWrap) == null ? void 0 : _a.node) && seriesJoin(w, realIndex, false, false, join())) {
        this.elDataLabelsWrap.node.classList.add("apexcharts-element-hidden");
        w.globals.delayedElements.push({
          el: this.elDataLabelsWrap.node,
          holdUntilComplete: true
        });
      }
    } else {
      tweenSeriesMarkers(w, {
        elPointsMain: this.elPointsMain,
        realIndex,
        speed: w.config.chart.animations.dynamicAnimation.speed
      });
      growRisingMarkers(w, {
        elPointsMain: this.elPointsMain,
        realIndex,
        speed: w.config.chart.animations.dynamicAnimation.speed
      });
      if (!(w.seriesData.series[realIndex] || []).length) {
        shrinkCollapsingMarkers(w, {
          elPointsMain: this.elPointsMain,
          realIndex,
          speed: w.config.chart.animations.dynamicAnimation.speed,
          drawPoint: (x, y, r, j2) => this.scatter.drawPoint(x, y, r, realIndex, j2, j2)
        });
      }
    }
    const defaultRenderedPathOptions = {
      i,
      realIndex,
      animationDelay: i,
      initialSpeed: w.config.chart.animations.speed,
      dataChangeSpeed: w.config.chart.animations.dynamicAnimation.speed,
      className: `apexcharts-${type}`
    };
    const numericXY = paths.numericXY;
    const mergeSegments = type === "line" || type === "area";
    const linePathsToDraw = mergeSegments && paths.linePaths.length > 1 ? [paths.linePaths.join(" ")] : paths.linePaths;
    const areaPathsToDraw = mergeSegments && paths.areaPaths.length > 1 ? [paths.areaPaths.join(" ")] : paths.areaPaths;
    if (type === "area") {
      const pathFill = fill.fillPath({
        seriesNumber: realIndex
      });
      const stacked = this.isStackedSeries(realIndex);
      for (let p = 0; p < areaPathsToDraw.length; p++) {
        const own = areaMorph(
          streamScroll ? projectPathToPrevFrame(areaPathsToDraw[p], streamScroll) : (_c = (_b = reconcile == null ? void 0 : reconcile.area) == null ? void 0 : _b.from) != null ? _c : paths.pathFromArea,
          areaPathsToDraw[p],
          (_d = reconcile == null ? void 0 : reconcile.area) == null ? void 0 : _d.toInterp,
          numericXY ? {
            xs: numericXY.xs,
            ys: numericXY.ys,
            closeY: numericXY.areaCloseY
          } : void 0,
          realIndex
        );
        const band = this._band(own, stacked, realIndex);
        const shape2 = band || own;
        const renderedPath = emit.renderPaths(__spreadProps(__spreadValues({}, defaultRenderedPathOptions), {
          pathFrom: shape2.from,
          pathTo: shape2.to,
          pathToNumeric: shape2.num,
          pathToInterp: shape2.interp,
          scrollMorph: !!streamScroll,
          stroke: "none",
          strokeWidth: 0,
          strokeLinecap: null,
          fill: pathFill
        }));
        if (band) markBand(renderedPath, band);
        this.elSeries.add(renderedPath);
        this.marks.push(renderedPath);
        paths.areaMorph = own;
        const g = this._stackGroup(realIndex);
        const lower = this._areaBelow.get(g);
        own.v = !this._hidden(realIndex) || !!(lower && lower.v);
        own.s = !!streamScroll;
        const c = (k) => {
          var _a2;
          return (_a2 = [].concat(w.config.stroke.curve)[k]) != null ? _a2 : w.config.stroke.curve[0];
        };
        this._areaBelow.set(
          g,
          this._hidden(realIndex) && (lower == null ? void 0 : lower.v) && c(realIndex) !== c(lower.ri) ? lower : own
        );
      }
    }
    if (w.config.stroke.show && !this.pointsChart) {
      let lineFill = null;
      if (type === "line") {
        lineFill = fill.fillPath({
          seriesNumber: realIndex,
          i
        });
      } else {
        if (w.config.stroke.fill.type === "solid") {
          lineFill = w.globals.stroke.colors[realIndex];
        } else {
          const prevFill = w.config.fill;
          w.config.fill = w.config.stroke.fill;
          lineFill = fill.fillPath({
            seriesNumber: realIndex,
            i
          });
          w.config.fill = prevFill;
        }
      }
      for (let p = 0; p < linePathsToDraw.length; p++) {
        let pathFill = lineFill;
        if (type === "rangeArea") {
          pathFill = fill.fillPath({
            seriesNumber: realIndex
          });
        }
        const linePathCommonOpts = __spreadProps(__spreadValues({}, defaultRenderedPathOptions), {
          pathFrom: streamScroll ? projectPathToPrevFrame(linePathsToDraw[p], streamScroll) : (_f = (_e2 = reconcile == null ? void 0 : reconcile.line) == null ? void 0 : _e2.from) != null ? _f : paths.pathFromLine,
          pathTo: linePathsToDraw[p],
          pathToNumeric: numericXY ? { xs: numericXY.xs, ys: numericXY.ys } : void 0,
          pathToInterp: (_g = reconcile == null ? void 0 : reconcile.line) == null ? void 0 : _g.toInterp,
          scrollMorph: !!streamScroll,
          stroke: lineFill,
          strokeWidth: this.strokeWidth,
          strokeLinecap: w.config.stroke.lineCap,
          fill: type === "rangeArea" ? pathFill : "none"
        });
        const renderedPath = emit.renderPaths(linePathCommonOpts);
        this.elSeries.add(renderedPath);
        this.marks.push(renderedPath);
        renderedPath.attr("fill-rule", `evenodd`);
        if (forecast.count > 0 && type !== "rangeArea") {
          const renderedForecastPath = emit.renderPaths(linePathCommonOpts);
          renderedForecastPath.node.setAttribute(
            "stroke-dasharray",
            forecast.dashArray
          );
          if (forecast.strokeWidth) {
            renderedForecastPath.node.setAttribute(
              "stroke-width",
              forecast.strokeWidth
            );
          }
          this.elSeries.add(renderedForecastPath);
          renderedForecastPath.attr(
            "clip-path",
            `url(#forecastMask${w.globals.cuid})`
          );
          renderedPath.attr(
            "clip-path",
            `url(#nonForecastMask${w.globals.cuid})`
          );
        }
      }
    }
  }
  /**
   * The stroke.curve of one series. Compare this, never the option itself:
   * with an array, `w.config.stroke.curve === 'monotoneCubic'` is never
   * true, and a gap keeps the y of its empty point while its x is null,
   * which writes `null` into the path and stops it there (#5480).
   *
   * Keyed by realIndex, like stroke.width: the index within a combo chart's
   * type group picks another series' curve, and the highlight filter's
   * part build passes no seriesIndex to map it back.
   * @param {number} realIndex
   * @returns {any}
   */
  _seriesCurve(realIndex) {
    const curve = this.w.config.stroke.curve;
    return Array.isArray(curve) ? curve[realIndex] : curve;
  }
  _iterateOverDataPoints({
    type,
    series,
    iterations,
    realIndex,
    translationsIndex,
    i,
    x,
    y,
    pX,
    pY,
    pathsFrom,
    linePaths,
    areaPaths,
    seriesIndex,
    lineYPosition,
    xArrj,
    yArrj,
    y2Arrj,
    isRangeStart,
    seriesRangeEnd
  }) {
    var _a, _b, _c;
    const w = this.w;
    const graphics = new Graphics(this.w);
    const yRatio = this.yRatio;
    const prevY = pathsFrom.prevY;
    let { pathFromLine, pathFromArea } = pathsFrom;
    let linePath;
    let areaPath;
    const minY = Utils.isNumber(w.globals.minYArr[realIndex]) ? w.globals.minYArr[realIndex] : w.globals.minY;
    if (!iterations) {
      iterations = w.globals.dataPoints > 1 ? w.globals.dataPoints - 1 : w.globals.dataPoints;
    }
    const getY = (_y, lineYPos) => {
      return lineYPos - _y / yRatio[translationsIndex] + (this.isReversed ? _y / yRatio[translationsIndex] : 0) * 2;
    };
    let y2 = y;
    const stackSeries = this.isStackedSeries(realIndex);
    const curve = this._seriesCurve(realIndex);
    let pathState = 0;
    let segmentStartX;
    const jitterPx = this.pointsChart ? this._scatterJitterPx(realIndex) : null;
    if (curve === "straight" && !this.pointsChart) {
      const fast = this._fastStraightPath({
        type,
        series,
        i,
        realIndex,
        translationsIndex,
        iterations,
        x,
        y,
        pX,
        pY,
        pathsFrom,
        linePaths,
        areaPaths,
        xArrj,
        yArrj,
        y2Arrj,
        stackSeries
      });
      if (fast) return fast;
    }
    const ks = stackSeries ? (_b = (_a = this._stackXs) == null ? void 0 : _a.get(this._stackGroup(realIndex))) != null ? _b : null : null;
    const ksGroup = this._stackGroup(realIndex) + "/";
    let kp = 0;
    const midsAt = [];
    if (!this._shapeOnly && !this.pointsChart && iterations > 0 && series[i].length && w.seriesData.series[i].length > 1 && (w.globals.dataChanged || w.globals.resized || w.globals.markers.batched)) {
      this.elPointsMain.node.classList.add("apexcharts-element-hidden");
    }
    for (let j2 = 0; j2 < iterations; j2++) {
      if (series[i].length === 0) break;
      const isNull = typeof series[i][j2 + 1] === "undefined" || series[i][j2 + 1] === null;
      if (w.axisFlags.isXNumeric) {
        const sxs = w.seriesData.seriesX[realIndex];
        let sX = sxs[j2 + 1];
        if (typeof sX === "undefined") {
          sX = sxs[iterations - 1];
        }
        x = (sX - w.globals.minX) / this.xRatio;
        if (ks) {
          const m = [];
          while (ks[kp] <= sxs[j2]) kp++;
          while (ks[kp] < sX) {
            m.push([
              (ks[kp] - w.globals.minX) / this.xRatio,
              (_c = this.prevSeriesYByX.get(ksGroup + ks[kp++])) != null ? _c : this.zeroY
            ]);
          }
          if (m.length) midsAt[j2 + 1] = m;
        }
      } else {
        x = x + this.xDivision;
      }
      if (stackSeries) {
        if (i > 0 && w.globals.collapsedSeries.length < w.config.series.length - 1) {
          const prevIndex = (pi) => {
            var _a2;
            for (let pii = pi; pii >= 0; pii--) {
              const ri = (_a2 = seriesIndex == null ? void 0 : seriesIndex[pii]) != null ? _a2 : pii;
              if (!this._hidden(ri)) return pii;
            }
            return -1;
          };
          const pIdx = prevIndex(i - 1);
          if (pIdx < 0) {
            lineYPosition = this.zeroY;
          } else {
            const top = this.stackTopAt(realIndex, j2 + 1);
            lineYPosition = top === void 0 ? this.zeroY : top;
          }
        } else {
          lineYPosition = this.zeroY;
        }
      } else {
        lineYPosition = this.zeroY;
      }
      if (isNull) {
        y = getY(minY, lineYPosition);
      } else {
        y = getY(series[i][j2 + 1], lineYPosition);
        if (type === "rangeArea") {
          y2 = getY(seriesRangeEnd[i][j2 + 1], lineYPosition);
        }
      }
      let xj = x;
      let yj = y;
      if (jitterPx) {
        const seed = realIndex * 100003 + (j2 + 1);
        if (jitterPx.x) xj = x + (hash01(seed * 7919 + 13) - 0.5) * 2 * jitterPx.x;
        if (jitterPx.y) yj = y + (hash01(seed * 6271 + 97) - 0.5) * 2 * jitterPx.y;
      }
      xArrj.push(series[i][j2 + 1] === null ? null : xj);
      if (isNull && (curve === "smooth" || curve === "monotoneCubic")) {
        yArrj.push(null);
        y2Arrj.push(null);
      } else {
        yArrj.push(yj);
        y2Arrj.push(y2);
      }
      const pointsPos = this.lineHelpers.calculatePoints({
        series,
        x: xj,
        y: yj,
        realIndex,
        i,
        j: j2,
        prevY
      });
      const calculatedPaths = this._createPaths({
        type,
        series,
        i,
        j: j2,
        x,
        y,
        midsAt,
        y2,
        xArrj,
        yArrj,
        y2Arrj,
        pX,
        pY,
        pathState,
        segmentStartX,
        linePath,
        areaPath,
        linePaths,
        areaPaths,
        curve,
        isRangeStart
      });
      areaPaths = calculatedPaths.areaPaths;
      linePaths = calculatedPaths.linePaths;
      pX = calculatedPaths.pX;
      pY = calculatedPaths.pY;
      pathState = calculatedPaths.pathState;
      segmentStartX = calculatedPaths.segmentStartX;
      areaPath = calculatedPaths.areaPath;
      linePath = calculatedPaths.linePath;
      if (this.appendPathFrom && !w.globals.hasNullValues && !(curve === "monotoneCubic" && type === "rangeArea")) {
        const bottom = this.areaBottomY;
        let fromXs;
        if (curve === "stepline") {
          fromXs = [x, x];
        } else if (curve === "linestep") {
          const prevX = xArrj[xArrj.length - 2];
          fromXs = [typeof prevX === "number" ? prevX : x, x];
        } else {
          fromXs = [x];
        }
        for (let k = 0; k < fromXs.length; k++) {
          const seg = graphics.line(fromXs[k], bottom);
          pathFromLine += seg;
          pathFromArea += seg;
        }
      }
      if (!this._shapeOnly) {
        this.handleNullDataPoints(series, pointsPos, i, j2, realIndex);
        this._handleMarkersAndLabels({
          type,
          pointsPos,
          j: j2,
          realIndex,
          isRangeStart
        });
      }
    }
    return {
      yArrj,
      xArrj,
      pathFromArea,
      areaPaths,
      pathFromLine,
      linePaths
    };
  }
  /** @param {{type: any, pointsPos: any, isRangeStart: any, j: any, realIndex: any}} opts */
  _handleMarkersAndLabels({ type, pointsPos, isRangeStart, j: j2, realIndex }) {
    var _a;
    const dataLabels = new DataLabels(this.w, this.ctx);
    if (!this.pointsChart) {
      const elPointsWrap = this.markers.plotChartMarkers({
        pointsPos,
        seriesIndex: realIndex,
        j: j2 + 1
      });
      if (elPointsWrap !== null && elPointsWrap !== this._elLastPointsWrap) {
        this.elPointsMain.add(elPointsWrap);
        this._elLastPointsWrap = elPointsWrap;
      }
    } else {
      this.scatter.draw(this.elSeries, j2, {
        realIndex,
        pointsPos,
        zRatio: this.zRatio,
        elParent: this.elPointsMain
      });
    }
    const drawnLabels = dataLabels.drawDataLabel({
      type,
      isRangeStart,
      pos: pointsPos,
      i: realIndex,
      j: j2 + 1,
      // A 100% stack labels each point with the share it is drawn at.
      row: (_a = this.percentRows) == null ? void 0 : _a[realIndex]
    });
    if (drawnLabels !== null) {
      this.elDataLabelsWrap.add(drawnLabels);
    }
  }
  /**
   * Max scatter-jitter offsets in pixels for this series, or null when jitter is
   * off. The config offsets are in axis units (x: 1 = one category step / x-data
   * unit, y: 1 = one y-data unit); convert each to pixels using the chart's
   * ratios. The actual per-point offset is a deterministic fraction of these
   * (see Scatter.drawPoint).
   * @param {number} realIndex
   * @returns {{ x: number, y: number } | null}
   */
  _scatterJitterPx(realIndex) {
    var _a;
    const w = this.w;
    const jt = (_a = w.config.plotOptions.scatter) == null ? void 0 : _a.jitter;
    if (!jt || !jt.enabled || !jt.x && !jt.y) return null;
    const xUnitPx = w.axisFlags.isXNumeric && this.xRatio ? 1 / this.xRatio : this.xDivision;
    const ti = this.yRatio.length > 1 ? realIndex : 0;
    const yUnitPx = this.yRatio[ti] ? 1 / this.yRatio[ti] : 0;
    return {
      x: (jt.x || 0) * xUnitPx,
      y: (jt.y || 0) * yUnitPx
    };
  }
  /**
   * Numeric geometry fast path for plain straight line/area series (the
   * render-2026 perf work). Eligibility is strict: everything the per-point
   * slow loop can do beyond plain geometry (null gaps, markers, data labels,
   * discrete markers, stacking, combos, range areas) bails to the state
   * machine. When eligible it produces the SAME outputs as the slow loop
   * (byte-identical d strings via join, the same xArrj/yArrj/y2Arrj
   * pushes, and the same pointsArray tooltip cache) in one tight loop.
   * In canvas mode it additionally emits typed-array coordinates so the
   * renderer can paint via moveTo/lineTo without a Path2D d-string parse.
   *
   * @param {{type: any, series: any, i: number, realIndex: number,
   *   translationsIndex: number, iterations: number, x: number, y: number,
   *   pX: number, pY: number, pathsFrom: any, linePaths: any[],
   *   areaPaths: any[], xArrj: any[], yArrj: any[], y2Arrj: any[],
   *   stackSeries: boolean}} opts
   * @returns {any} the _iterateOverDataPoints result, or null when ineligible
   */
  _fastStraightPath({
    type,
    series,
    i,
    realIndex,
    translationsIndex,
    iterations,
    x,
    y,
    pX,
    pY,
    pathsFrom,
    linePaths,
    areaPaths,
    xArrj,
    yArrj,
    y2Arrj,
    stackSeries
  }) {
    const w = this.w;
    if (type !== "line" && type !== "area") return null;
    if (w.globals.comboCharts || stackSeries) return null;
    if (w.config.dataLabels.enabled) return null;
    if (w.config.markers.discrete.length) return null;
    if (w.globals.markers.size[realIndex] > 0) return null;
    const s = series[i];
    const n = s.length;
    if (!iterations || n < 2 || n - 1 !== iterations) return null;
    for (let k = 0; k <= iterations; k++) {
      const v = s[k];
      if (v === null || typeof v === "undefined") return null;
    }
    const isXNumeric = w.axisFlags.isXNumeric;
    const sx = isXNumeric ? w.seriesData.seriesX[realIndex] : null;
    if (isXNumeric && (!sx || sx.length < n)) return null;
    const yR = this.yRatio[translationsIndex];
    const isReversed = this.isReversed;
    const zeroY = this.zeroY;
    const bottomY = this.areaBottomY;
    const xRatio = this.xRatio;
    const minX = w.globals.minX;
    const xDivision = this.xDivision;
    const offX = w.config.markers.offsetX;
    const offY = w.config.markers.offsetY;
    const appendFrom = this.appendPathFrom && !w.globals.hasNullValues;
    let { pathFromLine, pathFromArea } = pathsFrom;
    const r = this.ctx && this.ctx.renderer;
    const canvasMode = !!(r && r.kind && r.kind !== "svg");
    const buildStrings = !canvasMode || w.globals.dataChanged && !!w.globals.prevStreamFrame;
    const nxs = canvasMode ? new Float64Array(n) : null;
    const nys = canvasMode ? new Float64Array(n) : null;
    if (nxs && nys) {
      nxs[0] = pX;
      nys[0] = pY;
    }
    if (typeof w.globals.pointsArray[realIndex] === "undefined") {
      w.globals.pointsArray[realIndex] = [];
    }
    const pts = w.globals.pointsArray[realIndex];
    const xPT1st = sx ? (sx[0] - minX) / xRatio + offX : this.categoryAxisCorrection + offX;
    pts.push([xPT1st, pathsFrom.prevY + offY]);
    const parts = buildStrings ? new Array(iterations + 1) : [];
    if (buildStrings) parts[0] = "M " + pX + " " + pY;
    const fromParts = buildStrings && appendFrom ? new Array(iterations) : null;
    let xv = x;
    let xj = pX;
    let yj = pY;
    for (let j2 = 0; j2 < iterations; j2++) {
      if (sx) {
        xj = (sx[j2 + 1] - minX) / xRatio;
      } else {
        xv = xv + xDivision;
        xj = xv;
      }
      const v = s[j2 + 1];
      yj = zeroY - v / yR + (isReversed ? v / yR : 0) * 2;
      xArrj.push(xj);
      yArrj.push(yj);
      y2Arrj.push(y);
      pts.push([xj + offX, yj + offY]);
      if (buildStrings) {
        parts[j2 + 1] = " L " + xj + " " + yj;
        if (fromParts) fromParts[j2] = " L " + xj + " " + bottomY;
      }
      if (nxs && nys) {
        nxs[j2 + 1] = xj;
        nys[j2 + 1] = yj;
      }
    }
    let linePath = "";
    let areaPath = "";
    if (buildStrings) {
      linePath = parts.join("");
      areaPath = linePath + " L " + xj + " " + bottomY + " L " + pX + " " + bottomY + "z";
    }
    if (fromParts) {
      const fromAppend = fromParts.join("");
      pathFromLine += fromAppend;
      pathFromArea += fromAppend;
    } else if (!buildStrings && appendFrom) {
      pathFromLine += " L " + xj + " " + bottomY;
      pathFromArea += " L " + xj + " " + bottomY;
    }
    linePaths.push(linePath);
    areaPaths.push(areaPath);
    return {
      yArrj,
      xArrj,
      pathFromArea,
      areaPaths,
      pathFromLine,
      linePaths,
      numericXY: nxs ? { xs: nxs, ys: nys, areaCloseY: bottomY } : void 0
    };
  }
  /** @param {{type: any, series: any, i: any, j: any, x: any, y: any, midsAt: any[][], xArrj: any, yArrj: any, y2: any, y2Arrj: any, pX: any, pY: any, pathState: any, segmentStartX: any, linePath: any, areaPath: any, linePaths: any, areaPaths: any, curve: any, isRangeStart: any}} opts */
  _createPaths({
    type,
    series,
    i,
    j: j2,
    x,
    y,
    midsAt,
    xArrj,
    yArrj,
    y2,
    y2Arrj,
    pX,
    pY,
    pathState,
    segmentStartX,
    linePath,
    areaPath,
    linePaths,
    areaPaths,
    curve,
    isRangeStart
  }) {
    const graphics = new Graphics(this.w);
    const areaBottomY = this.areaBottomY;
    const rangeArea = type === "rangeArea";
    const isLowerRangeAreaPath = type === "rangeArea" && isRangeStart;
    const mids = midsAt[j2 + 1];
    const via = (f) => mids ? [...mids, [x, y]].map(([bx, by], k, a) => f(...k ? a[k - 1] : [pX, pY], bx, by)).join("") : f(pX, pY, x, y);
    switch (curve) {
      case "monotoneCubic": {
        const yAj = isRangeStart ? yArrj : y2Arrj;
        const getSmoothInputs = (xArr, yArr) => {
          return xArr.map((_, i2) => {
            return [_, yArr[i2]];
          }).filter((_) => _[1] !== null);
        };
        const getSegmentLengths = (yArr) => {
          const segLens = [];
          let count = 0;
          yArr.forEach((_) => {
            if (_ !== null) {
              count++;
            } else if (count > 0) {
              segLens.push(count);
              count = 0;
            }
          });
          if (count > 0) {
            segLens.push(count);
          }
          return segLens;
        };
        const getSegments = (yArr, points) => {
          const segLens = getSegmentLengths(yArr);
          const segments = [];
          for (let i2 = 0, len = 0; i2 < segLens.length; len += segLens[i2++]) {
            segments[i2] = spline.slice(points, len, len + segLens[i2]);
          }
          return segments;
        };
        switch (pathState) {
          case 0:
            if (yAj[j2 + 1] === null) {
              break;
            }
            pathState = 1;
          // falls through
          case 1:
            if (!(rangeArea ? xArrj.length === series[i].length : j2 === series[i].length - 2)) {
              break;
            }
          // falls through
          case 2: {
            let _xAj = isRangeStart ? xArrj : xArrj.slice().reverse();
            let _yAj = isRangeStart ? yAj : yAj.slice().reverse();
            if (midsAt.length && !rangeArea) {
              const P = [];
              _xAj.forEach((v, k) => {
                if (_yAj[k] !== null && _yAj[k - 1] != null && midsAt[k]) {
                  P.push(...midsAt[k]);
                }
                P.push([v, _yAj[k]]);
              });
              _xAj = P.map((p) => p[0]);
              _yAj = P.map((p) => p[1]);
            }
            const smoothInputs = getSmoothInputs(_xAj, _yAj);
            const points = smoothInputs.length > 1 ? spline.points(smoothInputs) : smoothInputs;
            let smoothInputsLower = [];
            if (rangeArea) {
              if (isLowerRangeAreaPath) {
                areaPaths = smoothInputs;
              } else {
                smoothInputsLower = areaPaths.reverse();
              }
            }
            let segmentCount = 0;
            let smoothInputsIndex = 0;
            getSegments(_yAj, points).forEach((_) => {
              segmentCount++;
              const svgPoints = svgPath(_);
              const _start = smoothInputsIndex;
              smoothInputsIndex += _.length;
              const _end = smoothInputsIndex - 1;
              if (isLowerRangeAreaPath) {
                linePath = graphics.move(
                  smoothInputs[_start][0],
                  smoothInputs[_start][1]
                ) + svgPoints;
              } else if (rangeArea) {
                linePath = graphics.move(
                  smoothInputsLower[_start][0],
                  smoothInputsLower[_start][1]
                ) + graphics.line(
                  smoothInputs[_start][0],
                  smoothInputs[_start][1]
                ) + svgPoints + graphics.line(
                  smoothInputsLower[_end][0],
                  smoothInputsLower[_end][1]
                );
              } else {
                linePath = graphics.move(
                  smoothInputs[_start][0],
                  smoothInputs[_start][1]
                ) + svgPoints;
                areaPath = linePath + graphics.line(smoothInputs[_end][0], areaBottomY) + graphics.line(smoothInputs[_start][0], areaBottomY) + "z";
                areaPaths.push(areaPath);
              }
              linePaths.push(linePath);
            });
            if (rangeArea && segmentCount > 1 && !isLowerRangeAreaPath) {
              const upperLinePaths = linePaths.slice(segmentCount).reverse();
              linePaths.splice(segmentCount);
              upperLinePaths.forEach(
                (u) => linePaths.push(u)
              );
            }
            pathState = 0;
            break;
          }
        }
        break;
      }
      case "smooth": {
        const toPoint = (ax, ay, bx, by) => {
          const l = (bx - ax) * 0.35;
          return graphics.curve(ax + l, ay, bx - l, by, bx, by);
        };
        if (series[i][j2] === null || series[i][j2] === void 0) {
          pathState = 0;
        } else {
          switch (pathState) {
            case 0:
              segmentStartX = pX;
              if (isLowerRangeAreaPath) {
                linePath = graphics.move(pX, y2Arrj[j2]) + graphics.line(pX, pY);
              } else {
                linePath = graphics.move(pX, pY);
              }
              areaPath = graphics.move(pX, pY);
              if (series[i][j2 + 1] === null || typeof series[i][j2 + 1] === "undefined") {
                linePaths.push(linePath);
                areaPaths.push(areaPath);
                break;
              }
              pathState = 1;
              if (j2 < series[i].length - 2) {
                const p = via(toPoint);
                linePath += p;
                areaPath += p;
                break;
              }
            // falls through
            case 1:
              if (series[i][j2 + 1] === null) {
                if (isLowerRangeAreaPath) {
                  linePath += graphics.line(pX, y2);
                } else {
                  linePath += graphics.move(pX, pY);
                }
                areaPath += graphics.line(pX, areaBottomY) + graphics.line(segmentStartX, areaBottomY) + "z";
                linePaths.push(linePath);
                areaPaths.push(areaPath);
                pathState = -1;
              } else {
                const p = via(toPoint);
                linePath += p;
                areaPath += p;
                if (j2 >= series[i].length - 2) {
                  if (isLowerRangeAreaPath) {
                    linePath += graphics.curve(x, y, x, y, x, y2) + graphics.move(x, y2);
                  }
                  areaPath += graphics.curve(x, y, x, y, x, areaBottomY) + graphics.line(segmentStartX, areaBottomY) + "z";
                  linePaths.push(linePath);
                  areaPaths.push(areaPath);
                  pathState = -1;
                }
              }
              break;
          }
        }
        pX = x;
        pY = y;
        break;
      }
      default: {
        const pathToPoint = (_ax, _ay, x2, y3) => {
          let path = "";
          switch (curve) {
            case "stepline":
              path = graphics.line(x2, null, "H") + graphics.line(null, y3, "V");
              break;
            case "linestep":
              path = graphics.line(null, y3, "V") + graphics.line(x2, null, "H");
              break;
            case "straight":
              path = graphics.line(x2, y3);
              break;
          }
          return path;
        };
        if (series[i][j2] === null || series[i][j2] === void 0) {
          pathState = 0;
        } else {
          switch (pathState) {
            case 0:
              segmentStartX = pX;
              if (isLowerRangeAreaPath) {
                linePath = graphics.move(pX, y2Arrj[j2]) + graphics.line(pX, pY);
              } else {
                linePath = graphics.move(pX, pY);
              }
              areaPath = graphics.move(pX, pY);
              if (series[i][j2 + 1] === null || typeof series[i][j2 + 1] === "undefined") {
                if (curve === "stepline" && series[i][j2 + 1] === null && !rangeArea) {
                  const run = graphics.line(x, null, "H");
                  linePath += run;
                  areaPath += run + graphics.line(x, areaBottomY) + graphics.line(segmentStartX, areaBottomY) + "z";
                }
                linePaths.push(linePath);
                areaPaths.push(areaPath);
                break;
              }
              pathState = 1;
              if (j2 < series[i].length - 2) {
                const p = via(pathToPoint);
                linePath += p;
                areaPath += p;
                break;
              }
            // falls through
            case 1:
              if (series[i][j2 + 1] === null) {
                let endX = pX;
                if (isLowerRangeAreaPath) {
                  linePath += graphics.line(pX, y2);
                } else if (curve === "stepline" && !rangeArea) {
                  const run = graphics.line(x, null, "H");
                  linePath += run;
                  areaPath += run;
                  endX = x;
                } else {
                  linePath += graphics.move(pX, pY);
                }
                areaPath += graphics.line(endX, areaBottomY) + graphics.line(segmentStartX, areaBottomY) + "z";
                linePaths.push(linePath);
                areaPaths.push(areaPath);
                pathState = -1;
              } else {
                const p = via(pathToPoint);
                linePath += p;
                areaPath += p;
                if (j2 >= series[i].length - 2) {
                  if (isLowerRangeAreaPath) {
                    linePath += graphics.line(x, y2);
                  }
                  areaPath += graphics.line(x, areaBottomY) + graphics.line(segmentStartX, areaBottomY) + "z";
                  linePaths.push(linePath);
                  areaPaths.push(areaPath);
                  pathState = -1;
                }
              }
              break;
          }
        }
        pX = x;
        pY = y;
        break;
      }
    }
    return {
      linePaths,
      areaPaths,
      pX,
      pY,
      pathState,
      segmentStartX,
      linePath,
      areaPath
    };
  }
  /**
   * @param {any[]} series
   * @param {any} pointsPos
   * @param {number} i
   * @param {number} j
   * @param {number} realIndex
   */
  handleNullDataPoints(series, pointsPos, i, j2, realIndex) {
    const w = this.w;
    if (series[i][j2] === null && w.config.markers.showNullDataPoints || series[i].length === 1) {
      let pSize = this.strokeWidth - w.config.markers.strokeWidth / 2;
      if (!(pSize > 0)) {
        pSize = 0;
      }
      const elPointsWrap = this.markers.plotChartMarkers({
        pointsPos,
        seriesIndex: realIndex,
        j: j2 + 1,
        pSize,
        alwaysDrawMarker: true
      });
      if (elPointsWrap !== null) {
        this.elPointsMain.add(elPointsWrap);
      }
    }
  }
}
function drawOuterLabel(w, spec) {
  const {
    lines,
    lineHeight,
    anchor,
    elbow,
    labelX,
    labelY,
    side,
    connector,
    style,
    foreColor
  } = spec;
  const graphics = new Graphics(w);
  const group = graphics.group({
    class: spec.groupClass || "apexcharts-outer-label-group"
  });
  if (connector.show) {
    const d = `M ${anchor.x} ${anchor.y} L ${elbow.x} ${elbow.y} L ${labelX} ${labelY}`;
    const line = graphics.drawPath({
      d,
      stroke: connector.color,
      strokeWidth: connector.width,
      fill: "none",
      strokeLinecap: "round"
    });
    line.node.classList.add(spec.connectorClass || "apexcharts-outer-label-connector");
    group.add(line);
  }
  const textX = side === "right" ? labelX + 4 : labelX - 4;
  const n = lines.length;
  const startY = labelY - (n - 1) * lineHeight / 2;
  const elText = graphics.drawText({
    x: textX,
    y: startY,
    text: n === 1 ? lines[0] : lines,
    textAnchor: side === "right" ? "start" : "end",
    fontSize: style.fontSize,
    fontFamily: style.fontFamily,
    fontWeight: style.fontWeight,
    foreColor,
    dominantBaseline: "central",
    cssClass: spec.textClass || "apexcharts-outer-label"
  });
  if (n > 1) {
    const tspans = elText.node.getElementsByTagName("tspan");
    for (let li = 0; li < tspans.length; li++) {
      tspans[li].setAttribute("x", `${textX}`);
      tspans[li].setAttribute("dy", li === 0 ? "0" : `${lineHeight}`);
    }
  }
  group.add(elText);
  return group;
}
function spaceOutLabels(items, minGap, maxY, minY) {
  const col = items.slice().sort((a, b) => a.idealY - b.idealY);
  col.forEach((l) => {
    l.labelY = l.idealY;
  });
  for (let k = 1; k < col.length; k++) {
    if (col[k].labelY - col[k - 1].labelY < minGap) {
      col[k].labelY = col[k - 1].labelY + minGap;
    }
  }
  const last = col[col.length - 1];
  const overflow = last ? last.labelY - maxY : 0;
  if (overflow > 0) {
    for (let k = col.length - 1; k >= 0; k--) {
      col[k].labelY -= overflow;
      if (k < col.length - 1 && col[k + 1].labelY - col[k].labelY < minGap) {
        col[k].labelY = col[k + 1].labelY - minGap;
      }
    }
  }
  if (minY != null && col.length && col[0].labelY < minY) {
    const shift = minY - col[0].labelY;
    for (let k = 0; k < col.length; k++) {
      col[k].labelY += shift;
    }
  }
}
class CircularChartsHelpers {
  /**
   * @param {import('../../../types/internal').ChartStateW} w
   */
  constructor(w) {
    this.w = w;
  }
  /**
   * @param {number} x
   * @param {number} y
   * @param {number} i
   * @param {string | number} text
   */
  drawYAxisTexts(x, y, i, text) {
    const w = this.w;
    const yaxisConfig = w.config.yaxis[0];
    const formatter = w.formatters.yLabelFormatters[0];
    const graphics = new Graphics(this.w);
    const yaxisLabel = graphics.drawText({
      x: x + yaxisConfig.labels.offsetX,
      y: y + yaxisConfig.labels.offsetY,
      text: formatter(text, i),
      textAnchor: "middle",
      fontSize: yaxisConfig.labels.style.fontSize,
      fontFamily: yaxisConfig.labels.style.fontFamily,
      foreColor: Array.isArray(yaxisConfig.labels.style.colors) ? yaxisConfig.labels.style.colors[i] : yaxisConfig.labels.style.colors
    });
    return yaxisLabel;
  }
  /**
   * Widest rendered width among the given label strings. Used to reserve
   * horizontal room for outer (name) labels so the pie can shrink to fit them.
   * @param {string[]} labels
   * @param {{ fontSize?: string, fontFamily?: string, fontWeight?: string | number }} style
   *   the weight the labels draw at: bold text is wider
   * @returns {number}
   */
  getMaxLabelWidth(labels, { fontSize, fontFamily, fontWeight } = {}) {
    const graphics = new Graphics(this.w);
    let maxWidth = 0;
    labels.forEach((text) => {
      if (text === null || typeof text === "undefined" || text === "") return;
      const rect = graphics.getTextRects(
        `${text}`,
        fontSize || "12px",
        fontFamily,
        "",
        true,
        fontWeight
      );
      maxWidth = Math.max(maxWidth, rect.width);
    });
    return maxWidth;
  }
  /**
   * Draw a single outer (name) label: an optional leader line from the slice
   * edge (anchor -> radial elbow -> label) plus the name text (one or more
   * lines, e.g. name + percent). Geometry is computed by the caller (Pie.js)
   * so it can run a de-overlap pass first. The text block is vertically
   * centered on `labelY`, which is where the connector terminates.
   * @param {{
   *   lines: string[],
   *   lineHeight: number,
   *   anchor: { x: number, y: number },
   *   elbow: { x: number, y: number },
   *   labelX: number,
   *   labelY: number,
   *   side: 'left' | 'right',
   *   connector: { show: boolean, width: number, color: string },
   *   style: { fontSize?: string, fontFamily?: string, fontWeight?: string | number },
   *   foreColor: string,
   * }} opts
   */
  drawExternalLabel(opts) {
    return drawOuterLabel(this.w, __spreadProps(__spreadValues({}, opts), {
      groupClass: "apexcharts-pie-name-label-group",
      textClass: "apexcharts-pie-name-label",
      connectorClass: "apexcharts-pie-label-connector"
    }));
  }
}
const D2R = Math.PI / 180;
const R2D = 180 / Math.PI;
function arcPoint(cx, cy, radius, deg) {
  return {
    x: cx + radius * Math.cos((deg - 90) * D2R),
    y: cy + radius * Math.sin((deg - 90) * D2R)
  };
}
const xy = (p) => `${p.x} ${p.y}`;
function roundedDonutSegmentPath({ cx, cy, rIn, rOut, a0, a1, r, spanDeg }) {
  const ptAt = (radius, deg) => arcPoint(cx, cy, radius, deg);
  const degOut = r / rOut * R2D;
  const degIn = r / rIn * R2D;
  const oStart = ptAt(rOut, a0 + degOut);
  const oEnd = ptAt(rOut, a1 - degOut);
  const largeOut = spanDeg - 2 * degOut > 180 ? 1 : 0;
  const ocEnd = ptAt(rOut, a1);
  const rEndOut = ptAt(rOut - r, a1);
  const ocStart = ptAt(rOut, a0);
  const rStartOut = ptAt(rOut - r, a0);
  const iEnd = ptAt(rIn, a1 - degIn);
  const iStart = ptAt(rIn, a0 + degIn);
  const largeIn = spanDeg - 2 * degIn > 180 ? 1 : 0;
  const icEnd = ptAt(rIn, a1);
  const rEndIn = ptAt(rIn + r, a1);
  const icStart = ptAt(rIn, a0);
  const rStartIn = ptAt(rIn + r, a0);
  return [
    "M",
    xy(oStart),
    "A",
    rOut,
    rOut,
    0,
    largeOut,
    1,
    xy(oEnd),
    "Q",
    xy(ocEnd),
    xy(rEndOut),
    "L",
    xy(rEndIn),
    "Q",
    xy(icEnd),
    xy(iEnd),
    "A",
    rIn,
    rIn,
    0,
    largeIn,
    0,
    xy(iStart),
    "Q",
    xy(icStart),
    xy(rStartIn),
    "L",
    xy(rStartOut),
    "Q",
    xy(ocStart),
    xy(oStart),
    "Z"
  ].join(" ");
}
function roundedPieSegmentPath({ cx, cy, rOut, a0, a1, r, spanDeg }) {
  const ptAt = (radius, deg) => arcPoint(cx, cy, radius, deg);
  const degOut = r / rOut * R2D;
  const oStart = ptAt(rOut, a0 + degOut);
  const oEnd = ptAt(rOut, a1 - degOut);
  const largeOut = spanDeg - 2 * degOut > 180 ? 1 : 0;
  const ocEnd = ptAt(rOut, a1);
  const rEndOut = ptAt(rOut - r, a1);
  const ocStart = ptAt(rOut, a0);
  const rStartOut = ptAt(rOut - r, a0);
  return [
    "M",
    xy(oStart),
    "A",
    rOut,
    rOut,
    0,
    largeOut,
    1,
    xy(oEnd),
    "Q",
    xy(ocEnd),
    xy(rEndOut),
    "L",
    `${cx} ${cy}`,
    "L",
    xy(rStartOut),
    "Q",
    xy(ocStart),
    xy(oStart),
    "Z"
  ].join(" ");
}
function sharpDonutSegmentPath({ cx, cy, rIn, rOut, a0, a1, spanDeg }) {
  const ptAt = (radius, deg) => arcPoint(cx, cy, radius, deg);
  const largeArc = spanDeg > 180 ? 1 : 0;
  const A = ptAt(rOut, a0);
  const B = ptAt(rOut, a1);
  const C = ptAt(rIn, a1);
  const Din = ptAt(rIn, a0);
  return [
    "M",
    xy(A),
    "A",
    rOut,
    rOut,
    0,
    largeArc,
    1,
    xy(B),
    "L",
    xy(C),
    "A",
    rIn,
    rIn,
    0,
    largeArc,
    0,
    xy(Din),
    "Z"
  ].join(" ");
}
const SLICE_OFFSET_TRANSITION = "transform 320ms cubic-bezier(0.25, 0.8, 0.3, 1)";
const HOVER_OUTLINE_TRANSITION = "opacity 180ms ease-out";
class Pie {
  /**
   * @param {import('../types/internal').ChartStateW} w
   * @param {import('../types/internal').ChartContext} ctx
   */
  constructor(w, ctx) {
    this.ctx = ctx;
    this.w = w;
    this.chartType = this.w.config.chart.type;
    this.initialAnim = this.w.config.chart.animations.enabled;
    this.dynamicAnim = this.initialAnim && this.w.config.chart.animations.dynamicAnimation.enabled;
    this.animBeginArr = [0];
    this.animDur = 0;
    this.donutDataLabels = this.w.config.plotOptions.pie.donut.labels;
    this.lineColorArr = w.globals.stroke.colors !== void 0 ? w.globals.stroke.colors : w.globals.colors;
    this.defaultSize = Math.min(w.layout.gridWidth, w.layout.gridHeight);
    this.centerY = w.layout.gridHeight / 2;
    this.centerX = w.layout.gridWidth / 2;
    if (w.config.chart.type === "radialBar") {
      this.fullAngle = 360;
    } else {
      this.fullAngle = Math.abs(
        w.config.plotOptions.pie.endAngle - w.config.plotOptions.pie.startAngle
      );
    }
    this.initialAngle = w.config.plotOptions.pie.startAngle % this.fullAngle;
    w.globals.radialSize = this.defaultSize / 2.05 - w.config.stroke.width - (!w.config.chart.sparkline.enabled ? w.config.chart.dropShadow.blur : 0);
    this.externalCfg = w.config.plotOptions.pie.dataLabels.external;
    const dlStyle = w.config.dataLabels.style;
    this.externalLabelStyle = {
      fontSize: this.externalCfg.fontSize || dlStyle.fontSize,
      fontFamily: this.externalCfg.fontFamily || dlStyle.fontFamily,
      fontWeight: this.externalCfg.fontWeight || dlStyle.fontWeight
    };
    this.externalLabels = [];
    this.externalLabelMaxLines = 1;
    this.externalLabelLineH = parseFloat(this.externalLabelStyle.fontSize) || 12;
    w.globals.pieExternalLabelMarginY = 0;
    this.showExternalLabels = this.externalCfg.show && this.chartType !== "polarArea";
    if (this.showExternalLabels && !w.globals.noData) {
      this.reserveExternalLabelSpace();
    }
    this.donutSize = w.globals.radialSize * parseInt(w.config.plotOptions.pie.donut.size, 10) / 100;
    const scaleSize = w.config.plotOptions.pie.customScale;
    const halfW = w.layout.gridWidth / 2;
    const halfH = w.layout.gridHeight / 2;
    this.translateX = halfW - halfW * scaleSize;
    this.translateY = halfH - halfH * scaleSize;
    this.dataLabelsGroup = new Graphics(this.w).group({
      class: "apexcharts-datalabels-group",
      transform: `translate(${this.translateX}, ${this.translateY}) scale(${scaleSize})`
    });
    this.maxY = 0;
    this.sliceLabels = [];
    this.sliceSizes = [];
    this.prevSliceSizes = [];
    this.sliceLabelGroups = {};
    this.externalLabelGroups = {};
    this.elHoverOutline = null;
    this.elHoverOutlinePath = null;
    this.hoverOutlineIndex = -1;
    this.prevSectorAngleArr = [];
  }
  /**
   * The text shown in an outer (name) label for slice `i`. Applies the
   * user `name.formatter` if provided, otherwise the raw series name. The
   * formatter may return a string or an array of strings (one per line, e.g.
   * `[name, percent]`); normalize via `getExternalLabelLines`.
   * @param {number} i
   * @returns {string | string[]}
   */
  getExternalLabelText(i) {
    var _a, _b, _c;
    const w = this.w;
    const name = w.seriesData.seriesNames[i];
    const fn = this.externalCfg.formatter;
    if (typeof fn === "function") {
      return fn(name, {
        seriesIndex: i,
        percent: (_b = (_a = w.globals.seriesPercent) == null ? void 0 : _a[i]) == null ? void 0 : _b[0],
        value: (_c = w.globals.seriesTotals) == null ? void 0 : _c[i],
        w
      });
    }
    return name == null ? "" : `${name}`;
  }
  /**
   * Outer label content for slice `i` normalized to an array of line strings.
   * Supports a formatter returning an array, or a string with `\n` separators.
   * @param {number} i
   * @returns {string[]}
   */
  getExternalLabelLines(i) {
    const raw = this.getExternalLabelText(i);
    const arr = Array.isArray(raw) ? raw : `${raw == null ? "" : raw}`.split("\n");
    return arr.map((l) => l == null ? "" : `${l}`);
  }
  /**
   * Shrink the pie radius (and reposition its center) so outer name labels and
   * their connector lines fit inside the chart area without clipping. Stores
   * the reserved vertical band on `w.globals.pieExternalLabelMarginY` so
   * Core.resizeNonAxisCharts can grow the SVG height to match.
   */
  reserveExternalLabelSpace() {
    const w = this.w;
    const helpers = new CircularChartsHelpers(w);
    const lineSets = (w.seriesData.seriesNames || []).map(
      (_, i) => this.getExternalLabelLines(i)
    );
    const maxLabelWidth = helpers.getMaxLabelWidth(
      lineSets.flat(),
      this.externalLabelStyle
    );
    this.externalLabelMaxLines = lineSets.reduce((m, s) => Math.max(m, s.length), 1);
    this.externalLabelLineH = Math.round(
      (parseFloat(this.externalLabelStyle.fontSize) || 12) * 1.35
    );
    const cn = this.externalCfg.connector;
    const blockHeight = this.externalLabelMaxLines * this.externalLabelLineH;
    const mh = maxLabelWidth + (cn.length || 0) + (cn.gap || 0) + 12;
    const mv = blockHeight / 2 + (cn.gap || 0) + 6;
    const fitted = Math.min(
      w.globals.radialSize,
      w.layout.gridWidth / 2 - mh,
      w.layout.gridHeight / 2 - mv
    );
    w.globals.radialSize = Math.max(fitted, this.defaultSize * 0.15);
    w.globals.pieExternalLabelMarginY = mv;
    const heightStr = w.config.chart.height ? String(w.config.chart.height) : "";
    const userSetFixedHeight = heightStr !== "" && heightStr !== "auto";
    this.centerY = userSetFixedHeight ? w.layout.gridHeight / 2 : w.globals.radialSize + mv;
  }
  /**
   * @param {any[]} series
   */
  draw(series) {
    var _a, _b;
    const self = this;
    const w = this.w;
    const graphics = new Graphics(this.w);
    const elPie = graphics.group({
      class: "apexcharts-pie"
    });
    if (w.globals.noData) return elPie;
    (_a = this.ctx.highlightFilter) == null ? void 0 : _a.pie(this);
    const scaleSize = w.config.plotOptions.pie.customScale;
    const ri = this.chartType === "donut" ? this.donutSize : 0;
    const ys = [];
    const s = this.initialAngle;
    const at = (r, a) => this.translateY + scaleSize * Utils.polarToCartesian(this.centerX, this.centerY, r, a).y;
    for (let a = s; a <= s + this.fullAngle; a++) {
      ys.push(at(w.globals.radialSize, a), at(ri, a));
    }
    if (this.donutDataLabels.show) ys.push(at(ri, 180));
    w.globals.circleGeometry = {
      node: elPie.node,
      cx: this.translateX + scaleSize * this.centerX,
      cy: this.translateY + scaleSize * this.centerY,
      r: scaleSize * w.globals.radialSize,
      y: this.chartType !== "polarArea" && [Math.min(...ys), Math.max(...ys)]
    };
    let total = 0;
    for (let k = 0; k < series.length; k++) {
      total += Utils.negToZero(series[k]);
    }
    const sectorAngleArr = [];
    const elSeries = graphics.group();
    if (total === 0) {
      total = 1e-5;
    }
    series.forEach((m) => {
      this.maxY = Math.max(this.maxY, m);
    });
    if (w.config.yaxis[0].max) {
      this.maxY = w.config.yaxis[0].max;
    }
    if (w.config.grid.position === "back" && this.chartType === "polarArea") {
      this.drawPolarElements(elPie);
    }
    const collapsedIdx = w.globals.collapsedSeriesIndices || [];
    let polarVisible = 1;
    if (this.chartType === "polarArea") {
      let visible = 0;
      for (let k = 0; k < series.length; k++) {
        if (collapsedIdx.indexOf(k) === -1) visible++;
      }
      polarVisible = Math.max(1, visible);
    }
    for (let i = 0; i < series.length; i++) {
      const angle = this.fullAngle * Utils.negToZero(series[i]) / total;
      sectorAngleArr.push(angle);
      if (this.chartType === "polarArea") {
        sectorAngleArr[i] = collapsedIdx.indexOf(i) > -1 ? 0 : this.fullAngle / polarVisible;
        this.sliceSizes.push(
          w.globals.radialSize * Utils.negToZero(series[i]) / (this.maxY || 1)
        );
      } else {
        this.sliceSizes.push(w.globals.radialSize);
      }
    }
    const morphActive = ((_b = this.ctx.morphTypeChange) == null ? void 0 : _b.isActive()) === true;
    if (w.globals.dataChanged && !morphActive) {
      if (this.chartType === "polarArea") {
        const prevValues = w.globals.previousPaths;
        const stash = w.globals.prevPolarAngles;
        if (Array.isArray(stash) && stash.length === prevValues.length) {
          this.prevSectorAngleArr = stash.slice();
        } else {
          for (let i = 0; i < prevValues.length; i++) {
            this.prevSectorAngleArr.push(
              this.fullAngle / Math.max(1, prevValues.length)
            );
          }
        }
        const sizeStash = w.globals.prevPolarSizes;
        if (Array.isArray(sizeStash) && sizeStash.length === prevValues.length) {
          this.prevSliceSizes = sizeStash.map((f) => f * w.globals.radialSize);
        } else {
          let prevMaxY = 0;
          for (let k = 0; k < prevValues.length; k++) {
            prevMaxY = Math.max(prevMaxY, Utils.negToZero(prevValues[k]));
          }
          if (w.config.yaxis[0].max) {
            prevMaxY = w.config.yaxis[0].max;
          }
          this.prevSliceSizes = prevValues.map(
            (v) => w.globals.radialSize * Utils.negToZero(v) / (prevMaxY || 1)
          );
        }
      } else {
        let prevTotal = 0;
        for (let k = 0; k < w.globals.previousPaths.length; k++) {
          prevTotal += Utils.negToZero(w.globals.previousPaths[k]);
        }
        for (let i = 0; i < w.globals.previousPaths.length; i++) {
          this.prevSectorAngleArr.push(
            prevTotal ? this.fullAngle * Utils.negToZero(w.globals.previousPaths[i]) / prevTotal : 0
          );
        }
      }
      while (w.globals.shouldAnimate !== false && this.prevSectorAngleArr.length < series.length) {
        this.prevSectorAngleArr.push(0);
      }
    }
    if (this.chartType === "polarArea") {
      w.globals.prevPolarAngles = sectorAngleArr.slice();
      const radius = w.globals.radialSize || 1;
      w.globals.prevPolarSizes = this.sliceSizes.map(
        (s2) => s2 / radius
      );
    }
    if (this.donutSize < 0) {
      this.donutSize = 0;
    }
    if (this.chartType === "donut") {
      const circle = graphics.drawCircle(this.donutSize);
      circle.attr({
        cx: this.centerX,
        cy: this.centerY,
        fill: w.config.plotOptions.pie.donut.background ? w.config.plotOptions.pie.donut.background : "transparent"
      });
      elSeries.add(circle);
    }
    const elG = self.drawArcs(sectorAngleArr, series);
    this.sliceLabels.forEach((s2) => {
      elG.add(s2);
    });
    elSeries.attr({
      transform: `translate(${this.translateX}, ${this.translateY}) scale(${w.config.plotOptions.pie.customScale})`
    });
    elSeries.add(elG);
    elPie.add(elSeries);
    if (this.donutDataLabels.show) {
      const shouldFadeInLabels = this.initialAnim && !w.globals.resized && !w.globals.dataChanged && this.animDur > 0;
      const dataLabels = this.renderInnerDataLabels(
        this.dataLabelsGroup,
        this.donutDataLabels,
        {
          hollowSize: this.donutSize,
          centerX: this.centerX,
          centerY: this.centerY,
          opacity: shouldFadeInLabels ? 0 : this.donutDataLabels.show
        }
      );
      if (shouldFadeInLabels) {
        const labelsNode = this.dataLabelsGroup.node;
        labelsNode.style.transition = "opacity 280ms ease-out";
        setTimeout(() => {
          labelsNode.style.opacity = "1";
        }, this.animDur);
      }
      elPie.add(dataLabels);
    }
    if (w.config.grid.position === "front" && this.chartType === "polarArea") {
      this.drawPolarElements(elPie);
    }
    return elPie;
  }
  // core function for drawing pie arcs
  /**
   * @param {any[]} sectorAngleArr
   * @param {any[]} series
   */
  drawArcs(sectorAngleArr, series) {
    var _a, _b, _c, _d, _e2;
    const w = this.w;
    const filters = new Filters(this.w);
    const graphics = new Graphics(this.w);
    const fill = new Fill(this.w);
    const g = graphics.group({
      class: "apexcharts-slices"
    });
    this.elHoverOutline = graphics.group({
      class: "apexcharts-pie-hover-outline"
    });
    this.elHoverOutline.node.style.pointerEvents = "none";
    this.elHoverOutline.node.style.opacity = "0";
    if (w.config.chart.animations.enabled) {
      this.elHoverOutline.node.style.transition = HOVER_OUTLINE_TRANSITION;
    }
    g.add(this.elHoverOutline);
    let startAngle = this.initialAngle;
    let prevStartAngle = this.initialAngle;
    let endAngle = this.initialAngle;
    let prevEndAngle = this.initialAngle;
    this.strokeWidth = w.config.stroke.show ? w.config.stroke.width : 0;
    const morphActive = ((_a = this.ctx.morphTypeChange) == null ? void 0 : _a.isActive()) === true;
    for (let i = 0; i < sectorAngleArr.length; i++) {
      const elPieArc = graphics.group({
        class: `apexcharts-series apexcharts-pie-series`,
        seriesName: Utils.escapeString(w.seriesData.seriesNames[i]),
        rel: i + 1,
        "data:realIndex": i
      });
      g.add(elPieArc);
      startAngle = endAngle;
      prevStartAngle = prevEndAngle;
      endAngle = startAngle + sectorAngleArr[i];
      prevEndAngle = prevStartAngle + this.prevSectorAngleArr[i];
      const angle = endAngle < startAngle ? this.fullAngle + endAngle - startAngle : endAngle - startAngle;
      const pathFill = fill.fillPath({
        seriesNumber: i,
        size: this.sliceSizes[i],
        value: series[i]
      });
      const morphFrom = morphActive ? this.ctx.morphTypeChange.getInitialPathFor(i, 0) : null;
      const prevSize = this.chartType === "polarArea" && w.globals.dataChanged && !morphActive ? this.prevSliceSizes[i] || 0 : void 0;
      const path = morphFrom || this.getChangedPath(prevStartAngle, prevEndAngle, prevSize);
      const elPath = graphics.drawPath({
        d: path,
        // Pie/donut/polarArea data is a single series, so a user-supplied
        // `stroke.colors` shorter than the slice count is NOT padded by the
        // theme engine (unlike fill colors, which cycle). Without this, only
        // slice 0 gets the requested color and the rest fall back to a grey
        // default. Cycle the array — matching fill-color behaviour — so a
        // single `stroke.colors: ['#fff']` borders every slice as expected.
        stroke: Array.isArray(this.lineColorArr) ? (_b = this.lineColorArr[i]) != null ? _b : this.lineColorArr[i % this.lineColorArr.length] : this.lineColorArr,
        strokeWidth: 0,
        fill: pathFill,
        fillOpacity: w.config.fill.opacity,
        classes: `apexcharts-pie-area apexcharts-${this.chartType.toLowerCase()}-slice-${i}`
      });
      elPath.attr({
        index: 0,
        j: i
      });
      filters.setSelectionFilter(elPath, 0, i);
      if (w.config.chart.dropShadow.enabled) {
        const shadow = w.config.chart.dropShadow;
        filters.dropShadow(elPath, shadow, i);
      }
      this.addListeners(elPath, this.donutDataLabels, i);
      let labelPosition = {
        x: 0,
        y: 0
      };
      const midAngle = (startAngle + angle / 2) % this.fullAngle;
      let arcCenter = { x: this.centerX, y: this.centerY };
      if (this.chartType === "pie" || this.chartType === "polarArea") {
        labelPosition = Utils.polarToCartesian(
          this.centerX,
          this.centerY,
          w.globals.radialSize / 1.25 + w.config.plotOptions.pie.dataLabels.offset,
          midAngle
        );
        arcCenter = Utils.polarToCartesian(
          this.centerX,
          this.centerY,
          w.globals.radialSize / 2,
          midAngle
        );
      } else if (this.chartType === "donut") {
        labelPosition = Utils.polarToCartesian(
          this.centerX,
          this.centerY,
          (w.globals.radialSize + this.donutSize) / 2 + w.config.plotOptions.pie.dataLabels.offset,
          midAngle
        );
        arcCenter = Utils.polarToCartesian(
          this.centerX,
          this.centerY,
          (w.globals.radialSize + this.donutSize) / 2,
          midAngle
        );
      }
      Graphics.setAttrs(elPath.node, {
        "data:angle": angle,
        "data:startAngle": startAngle,
        "data:strokeWidth": this.strokeWidth,
        "data:value": series[i],
        "data:cx": arcCenter.x,
        "data:cy": arcCenter.y
      });
      elPieArc.add(elPath);
      let pieceClaimed = false;
      if (morphActive) {
        const finalD = this.getPiePath({
          me: this,
          startAngle,
          angle,
          size: this.sliceSizes[i]
        });
        elPath.node.setAttribute("data:pathFinal", finalD);
        pieceClaimed = ((_d = (_c = this.ctx.morphTypeChange).claimsTargetMark) == null ? void 0 : _d.call(_c, i, 0)) === true;
        if (pieceClaimed) {
          elPath.attr({ d: finalD });
          elPath.node.setAttribute("data:pathOrig", finalD);
          elPath.node.setAttribute("opacity", "0");
          elPath.node.setAttribute("data-piece-hidden", "1");
        }
      }
      const collapsed = (w.globals.collapsedSeriesIndices || []).includes(i);
      let dur = 0;
      if (this.initialAnim && !w.globals.resized && !w.globals.dataChanged) {
        dur = angle / this.fullAngle * w.config.chart.animations.speed;
        if (dur === 0) dur = 1;
        this.animDur = dur + this.animDur;
        this.animBeginArr.push(this.animDur);
      } else {
        this.animBeginArr.push(0);
      }
      if (pieceClaimed) ;
      else if (morphActive && morphFrom) {
        const targetD = this.getPiePath({
          me: this,
          startAngle,
          angle,
          size: this.sliceSizes[i]
        });
        const morphSpeed = this.ctx.morphTypeChange.getSpeed();
        const animations = this.ctx.animations;
        elPath.node.setAttribute("data:pathOrig", targetD);
        const morphRunner = elPath.animate(morphSpeed).plot(targetD, "polygons").attr({ "stroke-width": this.strokeWidth });
        if (morphRunner && typeof morphRunner.after === "function") {
          morphRunner.after(() => animations.animationCompleted(elPath));
        } else {
          animations.animationCompleted(elPath);
        }
      } else if (this.dynamicAnim && w.globals.dataChanged) {
        this.animatePaths(elPath, {
          size: this.sliceSizes[i],
          prevSize,
          endAngle,
          startAngle,
          prevStartAngle,
          prevEndAngle,
          animateStartingPos: true,
          i,
          animBeginArr: this.animBeginArr,
          shouldSetPrevPaths: true,
          dur: w.config.chart.animations.dynamicAnimation.speed,
          collapsed
        });
      } else {
        this.animatePaths(elPath, {
          size: this.sliceSizes[i],
          endAngle,
          startAngle,
          i,
          animBeginArr: this.animBeginArr,
          dur,
          collapsed
        });
      }
      if (this.getExpandOffset() > 0) {
        elPath.node.addEventListener("mouseup", this.pieClicked.bind(this, i));
      } else if (i === 0 && Filters.drilldownBlocksSliceOffset(w)) {
        (_e2 = this.ctx.drilldown) == null ? void 0 : _e2.warnSliceOffsetDisabled();
      }
      if (typeof w.interact.selectedDataPoints[0] !== "undefined" && w.interact.selectedDataPoints[0].indexOf(i) > -1) {
        if (this.initialAnim && !w.globals.resized && !w.globals.dataChanged && this.animDur > 0) {
          const paper = w.dom.Paper;
          setTimeout(() => {
            if (w.dom.Paper === paper) this.setSliceOut(i);
          }, this.animDur);
        } else {
          this.setSliceOut(i);
        }
      }
      if (w.config.dataLabels.enabled) {
        const xPos = labelPosition.x;
        const yPos = labelPosition.y;
        let text = 100 * angle / this.fullAngle + "%";
        if (angle !== 0 && w.config.plotOptions.pie.dataLabels.minAngleToShowLabel < sectorAngleArr[i]) {
          const formatter = w.config.dataLabels.formatter;
          if (formatter !== void 0) {
            text = formatter(w.globals.seriesPercent[i][0], {
              seriesIndex: i,
              // A pie slice IS the data point, so its index is the series
              // index. Every other type passes dataPointIndex and the
              // documented opts says it is always there, so leaving it out
              // here made the documented formatter throw on a pie alone
              // (#5324).
              dataPointIndex: i,
              series: w.seriesData.series,
              w
            });
          }
          const foreColor = w.globals.dataLabels.style.colors[i];
          const elPieLabelWrap = graphics.group({
            class: `apexcharts-datalabels`,
            // Which slice it labels, so a later render pairs it with its own
            // slice's label (CircleTransition), whatever slices draw none.
            "data:slice": i
          });
          const elPieLabel = graphics.drawText({
            x: xPos,
            y: yPos,
            text,
            textAnchor: "middle",
            fontSize: w.config.dataLabels.style.fontSize,
            fontFamily: w.config.dataLabels.style.fontFamily,
            fontWeight: w.config.dataLabels.style.fontWeight,
            foreColor
          });
          elPieLabelWrap.add(elPieLabel);
          if (w.config.dataLabels.dropShadow.enabled) {
            const textShadow = w.config.dataLabels.dropShadow;
            filters.dropShadow(elPieLabel, textShadow);
          }
          elPieLabel.node.classList.add("apexcharts-pie-label");
          if (this.initialAnim && !w.globals.resized && !w.globals.dataChanged) {
            elPieLabel.attr({ opacity: 0 });
            elPieLabel.animate(300, w.config.chart.animations.speed).attr({ opacity: 1 });
          }
          this.sliceLabels.push(elPieLabelWrap);
          this.sliceLabelGroups[i] = elPieLabelWrap.node;
        }
      }
      if (this.showExternalLabels && angle !== 0) {
        const lines = this.getExternalLabelLines(i);
        if (lines.some((l) => l !== "")) {
          const anchor = Utils.polarToCartesian(
            this.centerX,
            this.centerY,
            w.globals.radialSize,
            midAngle
          );
          const elbow = Utils.polarToCartesian(
            this.centerX,
            this.centerY,
            w.globals.radialSize + (this.externalCfg.connector.gap || 0),
            midAngle
          );
          const isRight = elbow.x >= this.centerX;
          const baseLabelX = isRight ? elbow.x + (this.externalCfg.connector.length || 0) : elbow.x - (this.externalCfg.connector.length || 0);
          this.externalLabels.push({
            i,
            lines,
            anchor,
            elbow,
            side: isRight ? "right" : "left",
            labelX: baseLabelX + parseFloat(this.externalCfg.offsetX || 0),
            idealY: elbow.y + parseFloat(this.externalCfg.offsetY || 0),
            connectorColor: this.externalCfg.connector.color || w.globals.colors[i],
            foreColor: this.externalCfg.color || w.config.chart.foreColor
          });
        }
      }
    }
    if (this.showExternalLabels && this.externalLabels.length) {
      this.placeExternalLabels();
      const revealOnAnimEnd = Environment.isBrowser() && (morphActive || this.dynamicAnim && w.globals.dataChanged || this.initialAnim && !w.globals.resized && !w.globals.dataChanged);
      this.externalLabels.forEach((lbl) => {
        const group = new CircularChartsHelpers(w).drawExternalLabel({
          lines: lbl.lines,
          lineHeight: this.externalLabelLineH,
          anchor: lbl.anchor,
          elbow: lbl.elbow,
          labelX: lbl.labelX,
          labelY: lbl.labelY,
          side: lbl.side,
          connector: {
            show: this.externalCfg.connector.show,
            width: this.externalCfg.connector.width,
            color: lbl.connectorColor
          },
          style: this.externalLabelStyle,
          foreColor: lbl.foreColor
        });
        if (revealOnAnimEnd) {
          group.node.classList.add("apexcharts-element-hidden");
          w.globals.delayedElements.push({ el: group.node });
        }
        this.externalLabelGroups[lbl.i] = group.node;
        group.node.setAttribute("data:slice", String(lbl.i));
        g.add(group);
      });
    }
    return g;
  }
  /**
   * Vertical de-overlap for outer (name) labels: per side, sort by ideal y and
   * push neighbours apart so they keep at least one line-height of spacing.
   * Mutates each entry's `labelY`. Connector lines re-route to the moved y.
   */
  placeExternalLabels() {
    const w = this.w;
    const blockH = this.externalLabelMaxLines * this.externalLabelLineH;
    const band = w.globals.radialSize + w.globals.pieExternalLabelMarginY;
    const maxY = this.centerY + band;
    const minY = this.centerY - band + blockH / 2;
    ["left", "right"].forEach((side) => {
      const col = this.externalLabels.filter((l) => l.side === side);
      spaceOutLabels(
        col,
        Math.min(blockH + 2, (maxY - minY) / Math.max(1, col.length - 1)),
        maxY,
        minY
      );
    });
  }
  /**
   * @param {any} elPath
   * @param {Record<string, any>} dataLabels
   * @param {number} [i] slice index, for the hover outline band
   */
  addListeners(elPath, dataLabels, i) {
    const graphics = new Graphics(this.w, this.ctx);
    elPath.node.addEventListener(
      "mouseenter",
      graphics.pathMouseEnter.bind(graphics, elPath)
    );
    elPath.node.addEventListener(
      "mouseleave",
      graphics.pathMouseLeave.bind(graphics, elPath)
    );
    elPath.node.addEventListener(
      "mouseleave",
      this.onDataLabelMouseLeave.bind(this)
    );
    if (typeof i === "number") {
      elPath.node.addEventListener(
        "mouseenter",
        this.showHoverOutline.bind(this, i)
      );
      elPath.node.addEventListener(
        "mouseleave",
        this.hideHoverOutline.bind(this)
      );
    }
    elPath.node.addEventListener(
      "mousedown",
      graphics.pathMouseDown.bind(graphics, elPath)
    );
    if (!this.donutDataLabels.total.showAlways) {
      elPath.node.addEventListener(
        "mouseenter",
        this.printDataLabelsInner.bind(this, elPath.node, dataLabels)
      );
      elPath.node.addEventListener(
        "mousedown",
        this.printDataLabelsInner.bind(this, elPath.node, dataLabels)
      );
    }
  }
  // This function can be used for other circle charts too
  /**
   * @param {any} el
   * @param {Record<string, any>} opts
   */
  animatePaths(el, opts) {
    const me = this;
    let angle = opts.endAngle < opts.startAngle ? this.fullAngle + opts.endAngle - opts.startAngle : opts.endAngle - opts.startAngle;
    let prevAngle = angle;
    let fromStartAngle = opts.startAngle;
    const toStartAngle = opts.startAngle;
    if (opts.prevStartAngle !== void 0 && opts.prevEndAngle !== void 0) {
      fromStartAngle = opts.prevEndAngle;
      prevAngle = opts.prevEndAngle < opts.prevStartAngle ? this.fullAngle + opts.prevEndAngle - opts.prevStartAngle : opts.prevEndAngle - opts.prevStartAngle;
    }
    if (angle === this.fullAngle && !this.isFullTurnSlice(angle)) {
      angle = this.fullAngle - 0.01;
    }
    me.animateArc(el, fromStartAngle, toStartAngle, angle, prevAngle, opts);
  }
  /**
   * @param {any} el
   * @param {number} fromStartAngle
   * @param {number} toStartAngle
   * @param {number} angle
   * @param {number} prevAngle
   * @param {Record<string, any>} opts
   */
  animateArc(el, fromStartAngle, toStartAngle, angle, prevAngle, opts) {
    const me = this;
    const w = this.w;
    const animations = new Animations(this.w);
    const size = opts.size;
    let path;
    if (isNaN(fromStartAngle) || isNaN(prevAngle)) {
      fromStartAngle = toStartAngle;
      prevAngle = 0;
      if (w.globals.shouldAnimate === false) {
        prevAngle = angle;
        opts.dur = 0;
      }
    }
    let currAngle = angle;
    let startAngle = toStartAngle;
    const fromAngle = fromStartAngle < toStartAngle ? this.fullAngle + fromStartAngle - toStartAngle : fromStartAngle - toStartAngle;
    const hasPrevSize = typeof opts.prevSize === "number";
    if (w.globals.dataChanged && opts.shouldSetPrevPaths) {
      if (Number.isFinite(opts.prevEndAngle)) {
        path = me.getPiePath({
          me,
          startAngle: opts.prevStartAngle,
          angle: opts.prevEndAngle < opts.prevStartAngle ? this.fullAngle + opts.prevEndAngle - opts.prevStartAngle : opts.prevEndAngle - opts.prevStartAngle,
          size: hasPrevSize ? opts.prevSize : size
        });
        el.attr({ d: path });
      }
    }
    if (opts.dur !== 0) {
      el.animate(opts.dur, opts.animBeginArr[opts.i]).after(
        /** @this {any} */
        function() {
          if (me.chartType === "pie" || me.chartType === "donut" || me.chartType === "polarArea") {
            this.animate(
              w.config.chart.animations.dynamicAnimation.speed
            ).attr({
              "stroke-width": me.strokeWidth
            });
          }
          if (opts.collapsed) el.attr({ d: "" });
          if (opts.i === w.config.series.length - 1) {
            animations.animationCompleted(el);
          }
        }
      ).during((pos) => {
        currAngle = fromAngle + (angle - fromAngle) * pos;
        if (opts.animateStartingPos) {
          currAngle = prevAngle + (angle - prevAngle) * pos;
          startAngle = fromStartAngle - prevAngle + (toStartAngle - (fromStartAngle - prevAngle)) * pos;
        }
        path = me.getPiePath({
          me,
          startAngle,
          angle: currAngle,
          size: hasPrevSize ? opts.prevSize + (size - opts.prevSize) * pos : size
        });
        el.node.setAttribute("data:pathOrig", path);
        el.attr({
          d: path
        });
      });
    } else {
      path = me.getPiePath({
        me,
        startAngle,
        angle,
        size
      });
      if (!opts.isTrack) {
        w.globals.animationEnded = true;
      }
      el.node.setAttribute("data:pathOrig", path);
      el.attr({
        d: opts.collapsed ? "" : path,
        "stroke-width": me.strokeWidth
      });
    }
  }
  /**
   * Toggle slice `i` in or out of the pie. Only one slice sits outside at a
   * time. Bound to `mouseup` on each slice, and also reached from the
   * `toggleDataPointSelection` API and from the pre-selected-slice pass in
   * drawArcs (which passes `animate: false` so the slice is already parked by
   * the time the first frame is painted).
   * @param {number} i
   * @param {{animate?: boolean}} [opts] a MouseEvent when called as a listener,
   *   which carries no `animate`, so real clicks animate
   */
  pieClicked(i, opts) {
    const w = this.w;
    const me = this;
    const animate = !(opts && opts.animate === false);
    const elPath = w.dom.Paper.findOne(
      `.apexcharts-${me.chartType.toLowerCase()}-slice-${i}`
    );
    if (!elPath) return;
    if (elPath.attr("data:pieClicked") === "true") {
      elPath.attr({
        "data:pieClicked": "false"
      });
      this.revertDataLabelsInner();
      this.offsetSlice(i, 0, animate);
      return;
    }
    if (!w.config.states.active.allowMultipleDataPointsSelection) {
      const allEls = w.dom.baseEl.getElementsByClassName("apexcharts-pie-area");
      Array.prototype.forEach.call(allEls, (pieSlice) => {
        const wasOut = pieSlice.getAttribute("data:pieClicked") === "true";
        pieSlice.setAttribute("data:pieClicked", "false");
        if (wasOut) {
          this.offsetSlice(parseInt(pieSlice.getAttribute("j"), 10), 0, animate);
        }
      });
    }
    w.interact.capturedDataPointIndex = i;
    elPath.attr("data:pieClicked", "true");
    this.offsetSlice(i, this.getExpandOffset(), animate);
  }
  /**
   * How far a clicked slice slides out, in px (see Filters.sliceExpandOffset).
   * @returns {number}
   */
  getExpandOffset() {
    return Filters.sliceExpandOffset(this.w);
  }
  /**
   * Every node that has to travel with slice `i`: the slice path itself plus
   * its labels, which live in sibling groups so they paint above all slices.
   * @param {number} i
   * @returns {SVGElement[]}
   */
  getSliceMovers(i) {
    const elPath = this.w.dom.Paper.findOne(
      `.apexcharts-${this.chartType.toLowerCase()}-slice-${i}`
    );
    return [
      elPath ? elPath.node : null,
      this.sliceLabelGroups[i],
      this.externalLabelGroups[i],
      // The hover band, when it is this slice's: clicking a slice you are
      // hovering has to take its outline along, or the band is left behind
      // sitting in the gap the slice just opened.
      this.hoverOutlineIndex === i && this.elHoverOutlinePath ? this.elHoverOutlinePath.node : null
    ].filter(Boolean);
  }
  /**
   * Slide slice `i` `dist` px out of the pie along its own mid-angle, or back
   * to its resting place when `dist` is 0.
   *
   * The slice is *translated*, never re-drawn: the arc keeps the exact radius
   * and span it had, so the pulled-out slice still encodes the same quantity
   * (growing the radius, as this used to, quietly inflates it) and a clean gap
   * opens between it and the rest of the pie.
   * @param {number} i
   * @param {number} dist
   * @param {boolean} [animate] false to park it instantly, with no transition
   */
  offsetSlice(i, dist, animate = true) {
    const w = this.w;
    const elPath = w.dom.Paper.findOne(
      `.apexcharts-${this.chartType.toLowerCase()}-slice-${i}`
    );
    if (!elPath) return;
    const { dx, dy } = this.getSliceOffsetVector(i, dist);
    const transform = `translate(${dx} ${dy})`;
    const transition = animate && w.config.chart.animations.enabled ? SLICE_OFFSET_TRANSITION : "";
    this.getSliceMovers(i).forEach((node) => {
      node.classList.add("apexcharts-slice-mover");
      node.style.transition = transition;
      node.setAttribute("transform", transform);
    });
  }
  /**
   * The px vector `dist` along slice `i`'s mid-angle. Zero for a slice that
   * fills the pie: there is no "outside" for it to move to, and sliding it
   * would just shift the whole chart sideways.
   * @param {number} i
   * @param {number} dist
   * @returns {{dx: number, dy: number}}
   */
  getSliceOffsetVector(i, dist) {
    const elPath = this.w.dom.Paper.findOne(
      `.apexcharts-${this.chartType.toLowerCase()}-slice-${i}`
    );
    const angle = elPath ? parseFloat(elPath.attr("data:angle")) : NaN;
    if (!dist || !Number.isFinite(angle) || angle >= this.fullAngle) {
      return { dx: 0, dy: 0 };
    }
    const startAngle = parseFloat(elPath.attr("data:startAngle"));
    const midRad = Math.PI * (startAngle + angle / 2 - 90) / 180;
    return { dx: dist * Math.cos(midRad), dy: dist * Math.sin(midRad) };
  }
  /**
   * Fade in the hover outline: a translucent band traced just outside the rim
   * of slice `i`, in the slice's own colour. It replaces lightening the slice
   * (see Filters.hoverOutlineOwnsHoverState) so a hovered slice keeps the
   * colour the legend and the data labels claim it has.
   * @param {number} i
   */
  showHoverOutline(i) {
    const w = this.w;
    if (!Filters.hoverOutlineOwnsHoverState(w)) return;
    if (!this.elHoverOutline) return;
    const path = this.getHoverOutlinePath(i);
    if (!path) return;
    const cfg = w.config.plotOptions.pie.hoverOutline;
    const fill = cfg.color || w.globals.colors[i];
    if (!this.elHoverOutlinePath) {
      const graphics = new Graphics(w);
      this.elHoverOutlinePath = graphics.drawPath({
        d: path,
        fill,
        strokeWidth: 0,
        classes: "apexcharts-pie-hover-outline-band"
      });
      this.elHoverOutline.add(this.elHoverOutlinePath);
    }
    this.elHoverOutlinePath.attr({
      d: path,
      fill,
      "fill-opacity": cfg.opacity
    });
    const { dx, dy } = this.getSliceOffsetVector(
      i,
      this.isSliceOut(i) ? this.getExpandOffset() : 0
    );
    this.elHoverOutlinePath.node.classList.remove("apexcharts-slice-mover");
    this.elHoverOutlinePath.node.style.transition = "";
    this.elHoverOutlinePath.node.setAttribute("transform", `translate(${dx} ${dy})`);
    this.hoverOutlineIndex = i;
    this.elHoverOutline.node.style.opacity = "1";
  }
  /** Fade the hover outline back out, leaving the band node in place. */
  hideHoverOutline() {
    if (this.elHoverOutline) {
      this.elHoverOutline.node.style.opacity = "0";
    }
  }
  /**
   * Park a pre-selected slice outside the pie without sliding it. Unlike the
   * pieClicked toggle this is idempotent, so a second pass leaves it out.
   * @param {number} i
   */
  setSliceOut(i) {
    if (!this.isSliceOut(i)) this.pieClicked(i, { animate: false });
  }
  /** @param {number} i @returns {boolean} */
  isSliceOut(i) {
    const elPath = this.w.dom.Paper.findOne(
      `.apexcharts-${this.chartType.toLowerCase()}-slice-${i}`
    );
    return !!elPath && elPath.attr("data:pieClicked") === "true";
  }
  /**
   * Band geometry for the hover outline of slice `i`: an annulus from the
   * slice rim (plus the stroke and the configured clearance) outward, over the
   * same angular extent the slice is actually drawn over, so it lines up with
   * both slice edges even with `spacing` insetting them. Rounded into a pill
   * when the band is thick enough for the fillets to fit.
   * @param {number} i
   * @returns {string | null}
   */
  getHoverOutlinePath(i) {
    const w = this.w;
    const cfg = w.config.plotOptions.pie.hoverOutline;
    const elPath = w.dom.Paper.findOne(
      `.apexcharts-${this.chartType.toLowerCase()}-slice-${i}`
    );
    if (!elPath) return null;
    const angle = parseFloat(elPath.attr("data:angle"));
    if (!Number.isFinite(angle) || angle <= 0) return null;
    const size = this.sliceSizes[i];
    const thickness = Number(cfg.size);
    if (!Number.isFinite(size) || !Number.isFinite(thickness) || thickness <= 0) {
      return null;
    }
    const { startDeg, spanDeg } = this.getSliceExtent({
      me: this,
      startAngle: parseFloat(elPath.attr("data:startAngle")),
      angle,
      size
    });
    if (!(spanDeg > 0)) return null;
    const rIn = size + (this.strokeWidth || 0) / 2 + (Number(cfg.gap) || 0);
    const rOut = rIn + thickness;
    const geo = {
      cx: this.centerX,
      cy: this.centerY,
      rIn,
      rOut,
      a0: startDeg,
      a1: startDeg + spanDeg,
      spanDeg
    };
    const r = Math.min(thickness / 2, spanDeg * Math.PI / 180 / 2 * rIn);
    return r > 0.5 ? roundedDonutSegmentPath(__spreadProps(__spreadValues({}, geo), { r })) : sharpDonutSegmentPath(geo);
  }
  /**
   * @param {number} prevStartAngle
   * @param {number} prevEndAngle
   * @param {number} [prevSize] - polarArea passes its previous slice radius,
   *   so the pre-animation frame sits at the previous VALUE too, not just the
   *   previous angles. Without one (pie, donut) there is no previous shape
   *   to draw: the path starts empty and animateArc sets the first frame.
   */
  getChangedPath(prevStartAngle, prevEndAngle, prevSize) {
    return this.dynamicAnim && this.w.globals.dataChanged && typeof prevSize === "number" ? this.getPiePath({
      me: this,
      startAngle: prevStartAngle,
      angle: prevEndAngle - prevStartAngle,
      size: prevSize
    }) : "";
  }
  /**
   * The angular extent a slice is actually drawn over: the raw start / span
   * clamped so a full circle never overlaps itself, then inset by
   * `plotOptions.pie.spacing`. Shared by getPiePath and the hover outline, so
   * the band lines up with the slice edges instead of with the un-inset angles
   * cached on the path node.
   * @param {{me: any, startAngle: number, angle: number, size: number}} opts
   * @returns {{startDeg: number, spanDeg: number, endDeg: number}}
   */
  getSliceExtent({ me, startAngle, angle, size }) {
    const w = this.w;
    let startDeg = startAngle;
    let endDeg = angle + startAngle;
    if (Math.ceil(endDeg) >= this.fullAngle + this.w.config.plotOptions.pie.startAngle % this.fullAngle) {
      endDeg = this.fullAngle + this.w.config.plotOptions.pie.startAngle % this.fullAngle - 0.01;
    }
    let spanDeg = endDeg - startDeg;
    const isSliceType = me.chartType === "pie" || me.chartType === "donut" || me.chartType === "polarArea";
    const spacing = w.config.plotOptions.pie.spacing;
    if (isSliceType && spacing > 0 && spanDeg > 0) {
      const rRef = me.chartType === "donut" ? (size + me.donutSize) / 2 : size;
      const gapDeg = rRef > 0 ? spacing / rRef * (180 / Math.PI) : 0;
      const inset = Math.min(gapDeg / 2, Math.max(0, spanDeg / 2 - 0.5));
      startDeg += inset;
      spanDeg -= 2 * inset;
    }
    endDeg = startDeg + spanDeg;
    if (Math.ceil(endDeg) > this.fullAngle) endDeg -= this.fullAngle;
    return { startDeg, spanDeg, endDeg };
  }
  /**
   * A slice of `angle` degrees that has no edge of its own: it covers the
   * whole turn, and spacing is not asking for a gap. A semicircle
   * (fullAngle < 360) is not one of these — its flat side is a real border.
   * @param {number} angle
   * @returns {boolean}
   */
  isFullTurnSlice(angle) {
    const t = this.chartType;
    return (t === "pie" || t === "donut" || t === "polarArea") && this.fullAngle >= 360 && angle >= this.fullAngle - 1e-4 && !(this.w.config.plotOptions.pie.spacing > 0);
  }
  /**
   * Closed path for a slice that occupies the whole turn.
   *
   * Pie and polarArea: two 180° arcs and a close, with no line to the centre.
   * The wedge builder's two radii are the same line, and the stroke paints
   * that line from the centre to the rim (#5084).
   *
   * Donut: the outer circle, then the inner circle swept the other way, as
   * two subpaths of one path. The stroke outlines both rims and the nonzero
   * fill rule leaves the hole empty. A connector between the circles would
   * be the same seam, drawn across the ring.
   *
   * @param {{me: any, startAngle: number, size: number}} opts
   * @returns {string}
   */
  getFullTurnPath({ me, startAngle, size }) {
    const graphics = new Graphics(this.w);
    const cx = me.centerX;
    const cy = me.centerY;
    const outerStart = Utils.polarToCartesian(cx, cy, size, startAngle);
    const outerMid = Utils.polarToCartesian(cx, cy, size, startAngle + 180);
    const path = [
      "M",
      outerStart.x,
      outerStart.y,
      "A",
      size,
      size,
      0,
      1,
      1,
      outerMid.x,
      outerMid.y,
      "A",
      size,
      size,
      0,
      1,
      1,
      outerStart.x,
      outerStart.y,
      "z"
    ];
    if (me.chartType === "donut") {
      const innerStart = Utils.polarToCartesian(
        cx,
        cy,
        me.donutSize,
        startAngle
      );
      const innerMid = Utils.polarToCartesian(
        cx,
        cy,
        me.donutSize,
        startAngle + 180
      );
      path.push(
        "M",
        innerStart.x,
        innerStart.y,
        "A",
        me.donutSize,
        me.donutSize,
        0,
        1,
        0,
        innerMid.x,
        innerMid.y,
        "A",
        me.donutSize,
        me.donutSize,
        0,
        1,
        0,
        innerStart.x,
        innerStart.y,
        "z"
      );
    }
    return graphics.roundPathCorners(path.join(" "), this.strokeWidth * 2);
  }
  /** @param {{me: any, startAngle: any, angle: any, size: any}} opts */
  getPiePath({ me, startAngle, angle, size }) {
    let path;
    const w = this.w;
    const graphics = new Graphics(this.w);
    const isSliceType = me.chartType === "pie" || me.chartType === "donut" || me.chartType === "polarArea";
    if (isSliceType && this.isFullTurnSlice(angle)) {
      return this.getFullTurnPath({ me, startAngle, size });
    }
    if (isSliceType && Number.isFinite(angle) && !(angle > 0)) {
      const p = Utils.polarToCartesian(me.centerX, me.centerY, size, startAngle);
      return `M ${p.x} ${p.y}`;
    }
    const { startDeg, spanDeg, endDeg } = this.getSliceExtent({
      me,
      startAngle,
      angle,
      size
    });
    const startRadians = Math.PI * (startDeg - 90) / 180;
    const borderRadius = w.config.plotOptions.pie.borderRadius;
    if (borderRadius > 0 && isSliceType) {
      const roundedPath = this.getRoundedSlicePath({
        me,
        startDeg,
        spanDeg,
        size,
        borderRadius
      });
      if (roundedPath) return roundedPath;
    }
    const endRadians = Math.PI * (endDeg - 90) / 180;
    const x1 = me.centerX + size * Math.cos(startRadians);
    const y1 = me.centerY + size * Math.sin(startRadians);
    const x2 = me.centerX + size * Math.cos(endRadians);
    const y2 = me.centerY + size * Math.sin(endRadians);
    const startInner = Utils.polarToCartesian(
      me.centerX,
      me.centerY,
      me.donutSize,
      endDeg
    );
    const endInner = Utils.polarToCartesian(
      me.centerX,
      me.centerY,
      me.donutSize,
      startDeg
    );
    const largeArc = spanDeg > 180 ? 1 : 0;
    const pathBeginning = ["M", x1, y1, "A", size, size, 0, largeArc, 1, x2, y2];
    if (me.chartType === "donut") {
      path = [
        ...pathBeginning,
        "L",
        startInner.x,
        startInner.y,
        "A",
        me.donutSize,
        me.donutSize,
        0,
        largeArc,
        0,
        endInner.x,
        endInner.y,
        "L",
        x1,
        y1,
        "z"
      ].join(" ");
    } else if (me.chartType === "pie" || me.chartType === "polarArea") {
      path = [...pathBeginning, "L", me.centerX, me.centerY, "L", x1, y1].join(
        " "
      );
    } else {
      path = [...pathBeginning].join(" ");
    }
    return graphics.roundPathCorners(path, this.strokeWidth * 2);
  }
  /**
   * Build a slice path with rounded corners (plotOptions.pie.borderRadius).
   *
   * The generic roundPathCorners() only rounds line->line joins, but a slice
   * corner is an arc<->line join, so we construct the fillets explicitly here:
   * every corner is inset by the (clamped) radius along both the arc and the
   * radial edge, and a quadratic Bezier with its control point at the original
   * sharp corner bridges the two inset points. Donut slices round all four
   * corners; pie / polarArea slices round the two outer corners and keep the
   * center apex sharp.
   *
   * Returns null when the slice is too small to round meaningfully, so the
   * caller can fall back to a sharp-corner path.
   *
   * @param {{me: any, startDeg: number, spanDeg: number, size: number, borderRadius: number}} opts
   * @returns {string | null}
   */
  getRoundedSlicePath({ me, startDeg, spanDeg, size, borderRadius }) {
    if (!(spanDeg > 0)) return null;
    const D2R2 = Math.PI / 180;
    const cx = me.centerX;
    const cy = me.centerY;
    const isDonut = me.chartType === "donut";
    const rOut = size;
    const rIn = isDonut ? me.donutSize : 0;
    const spanRad = spanDeg * D2R2;
    let r = borderRadius;
    r = Math.min(r, spanRad * rOut / 2);
    if (isDonut) {
      r = Math.min(r, spanRad * rIn / 2);
      r = Math.min(r, (rOut - rIn) / 2);
    } else {
      r = Math.min(r, rOut / 2);
    }
    if (!(r > 0.5)) return null;
    const a0 = startDeg;
    const a1 = startDeg + spanDeg;
    if (isDonut) {
      return roundedDonutSegmentPath({ cx, cy, rIn, rOut, a0, a1, r, spanDeg });
    }
    return roundedPieSegmentPath({ cx, cy, rOut, a0, a1, r, spanDeg });
  }
  /**
   * @param {any} parent
   */
  drawPolarElements(parent) {
    const w = this.w;
    const scale = new Scales(this.w);
    const graphics = new Graphics(this.w);
    const helpers = new CircularChartsHelpers(this.w);
    const gCircles = graphics.group();
    const gYAxis = graphics.group();
    const yScale = scale.niceScale(0, Math.ceil(this.maxY), 0);
    const yTexts = yScale.result.reverse();
    const len = yScale.result.length;
    this.maxY = yScale.niceMax;
    let circleSize = w.globals.radialSize;
    const diff = circleSize / (len - 1);
    for (let i = 0; i < len - 1; i++) {
      const circle = graphics.drawCircle(circleSize);
      circle.attr({
        cx: this.centerX,
        cy: this.centerY,
        fill: "none",
        "stroke-width": w.config.plotOptions.polarArea.rings.strokeWidth,
        stroke: w.config.plotOptions.polarArea.rings.strokeColor
      });
      if (w.config.yaxis[0].show) {
        const yLabel = helpers.drawYAxisTexts(
          this.centerX,
          this.centerY - circleSize + parseInt(w.config.yaxis[0].labels.style.fontSize, 10) / 2,
          i,
          yTexts[i]
        );
        gYAxis.add(yLabel);
      }
      gCircles.add(circle);
      circleSize = circleSize - diff;
    }
    this.drawSpokes(parent);
    parent.add(gCircles);
    parent.add(gYAxis);
  }
  /**
   * @param {any} dataLabelsGroup
   * @param {Record<string, any>} dataLabelsConfig
   * @param {Record<string, any>} opts
   */
  renderInnerDataLabels(dataLabelsGroup, dataLabelsConfig, opts) {
    const w = this.w;
    const graphics = new Graphics(this.w);
    const showTotal = dataLabelsConfig.total.show;
    dataLabelsGroup.node.innerHTML = "";
    dataLabelsGroup.node.style.opacity = opts.opacity;
    const x = opts.centerX;
    const y = opts.centerY;
    const nameRow = dataLabelsConfig.name.show && !!this.donutDataLabels.total.label;
    let labelColor, valueColor;
    if (dataLabelsConfig.name.color === void 0) {
      labelColor = w.globals.colors[0];
    } else {
      labelColor = dataLabelsConfig.name.color;
    }
    let labelFontSize = dataLabelsConfig.name.fontSize;
    let labelFontFamily = dataLabelsConfig.name.fontFamily;
    let labelFontWeight = dataLabelsConfig.name.fontWeight;
    if (dataLabelsConfig.value.color === void 0) {
      valueColor = w.config.chart.foreColor;
    } else {
      valueColor = dataLabelsConfig.value.color;
    }
    const lbFormatter = dataLabelsConfig.value.formatter;
    let val = "";
    let name = "";
    if (showTotal) {
      labelColor = dataLabelsConfig.total.color;
      labelFontSize = dataLabelsConfig.total.fontSize;
      labelFontFamily = dataLabelsConfig.total.fontFamily;
      labelFontWeight = dataLabelsConfig.total.fontWeight;
      name = !this.donutDataLabels.total.label ? "" : dataLabelsConfig.total.label;
      val = dataLabelsConfig.total.formatter(w);
    } else {
      if (w.seriesData.series.length === 1) {
        val = lbFormatter(w.seriesData.series[0], w);
        name = w.seriesData.seriesNames[0];
      }
    }
    if (name) {
      name = dataLabelsConfig.name.formatter(
        name,
        dataLabelsConfig.total.show,
        w
      );
    }
    if (dataLabelsConfig.name.show) {
      const elLabel = graphics.drawText({
        x,
        y: y + parseFloat(dataLabelsConfig.name.offsetY),
        text: name,
        textAnchor: "middle",
        foreColor: labelColor,
        fontSize: labelFontSize,
        fontWeight: labelFontWeight,
        fontFamily: labelFontFamily
      });
      elLabel.node.classList.add("apexcharts-datalabel-label");
      dataLabelsGroup.add(elLabel);
    }
    if (dataLabelsConfig.value.show) {
      const valOffset = nameRow ? parseFloat(dataLabelsConfig.value.offsetY) + 16 : dataLabelsConfig.value.offsetY;
      const elValue = graphics.drawText({
        x,
        y: y + valOffset,
        text: val,
        textAnchor: "middle",
        foreColor: valueColor,
        fontWeight: dataLabelsConfig.value.fontWeight,
        fontSize: dataLabelsConfig.value.fontSize,
        fontFamily: dataLabelsConfig.value.fontFamily
      });
      elValue.node.classList.add("apexcharts-datalabel-value");
      dataLabelsGroup.add(elValue);
    }
    return dataLabelsGroup;
  }
  /**
   *
   * @param {string} name - The name of the series
   * @param {string} val - The value of that series
   * @param {any} el - Optional el (indicates which series was hovered/clicked). If this param is not present, means we need to show total
   * @param {Record<string, any>} labelsConfig
   */
  printInnerLabels(labelsConfig, name, val, el) {
    const w = this.w;
    let labelColor;
    if (el) {
      if (labelsConfig.name.color === void 0) {
        labelColor = w.globals.colors[parseInt(el.parentNode.getAttribute("rel"), 10) - 1];
      } else {
        labelColor = labelsConfig.name.color;
      }
    } else {
      if (w.seriesData.series.length > 1 && labelsConfig.total.show) {
        labelColor = labelsConfig.total.color;
      }
    }
    const elLabel = w.dom.baseEl.querySelector(".apexcharts-datalabel-label");
    const elValue = w.dom.baseEl.querySelector(".apexcharts-datalabel-value");
    const lbFormatter = labelsConfig.value.formatter;
    val = lbFormatter(val, w);
    if (!el && typeof labelsConfig.total.formatter === "function") {
      val = labelsConfig.total.formatter(w);
    }
    const isTotal = name === labelsConfig.total.label;
    name = !this.donutDataLabels.total.label ? "" : labelsConfig.name.formatter(name, isTotal, w);
    if (elLabel !== null) {
      this.writeLabelLines(elLabel, name);
    }
    if (elValue !== null) {
      elValue.textContent = val;
    }
    if (elLabel !== null) {
      const elLabelEl = (
        /** @type {HTMLElement} */
        elLabel
      );
      elLabelEl.style.fill = labelColor;
    }
  }
  /**
   * Write a centre label in place. An array label (a multi-line label, as
   * in `labels: [['Line', 'Two']]`) gets one tspan per line, the same markup
   * Graphics.drawText gives it on first render, instead of the array's
   * comma-joined string.
   * @param {Element} elLabel
   * @param {string | string[]} name
   */
  writeLabelLines(elLabel, name) {
    if (!Array.isArray(name)) {
      elLabel.textContent = name;
      return;
    }
    elLabel.textContent = "";
    const x = elLabel.getAttribute("x");
    name.forEach((line, i) => {
      const tspan = BrowserAPIs.createElementNS(SVGNS, "tspan");
      tspan.textContent = line;
      if (i > 0) {
        tspan.setAttribute("dy", "1.1em");
        tspan.setAttribute("data-newline", "1");
        if (x !== null) tspan.setAttribute("x", x);
      }
      elLabel.appendChild(tspan);
    });
  }
  /**
   * @param {any} el
   * @param {Record<string, any>} dataLabelsConfig
   */
  printDataLabelsInner(el, dataLabelsConfig) {
    const w = this.w;
    const val = el.getAttribute("data:value");
    const name = w.seriesData.seriesNames[parseInt(el.parentNode.getAttribute("rel"), 10) - 1];
    if (w.seriesData.series.length > 1) {
      this.printInnerLabels(dataLabelsConfig, name, val, el);
    }
    const dataLabelsGroup = w.dom.baseEl.querySelector(
      ".apexcharts-datalabels-group"
    );
    if (dataLabelsGroup !== null) {
      const dataLabelsGroupEl = (
        /** @type {HTMLElement} */
        dataLabelsGroup
      );
      dataLabelsGroupEl.style.opacity = "1";
    }
  }
  /**
   * @param {any} parent
   */
  drawSpokes(parent) {
    const w = this.w;
    const graphics = new Graphics(this.w);
    const spokeConfig = w.config.plotOptions.polarArea.spokes;
    if (spokeConfig.strokeWidth === 0) return;
    const collapsedIdx = w.globals.collapsedSeriesIndices || [];
    const n = w.seriesData.series.length;
    const angleDivision = 360 / Math.max(1, n - collapsedIdx.filter((k) => k < n).length);
    let slot = 0;
    for (let i = 0; i < n; i++) {
      if (collapsedIdx.indexOf(i) > -1) continue;
      const p = Utils.polarToCartesian(
        this.centerX,
        this.centerY,
        w.globals.radialSize,
        w.config.plotOptions.pie.startAngle + angleDivision * slot++
      );
      const line = graphics.drawLine(
        p.x,
        p.y,
        this.centerX,
        this.centerY,
        Array.isArray(spokeConfig.connectorColors) ? spokeConfig.connectorColors[i] : spokeConfig.connectorColors
      );
      parent.add(line);
    }
  }
  /**
   * Pointer left a slice. Hover prints that slice in the hole; with nothing
   * selected, the total returns. A slice that is selected
   * (`data:pieClicked === 'true'`, or listed in `selectedDataPoints`) keeps
   * its own labels instead — leaving it used to wipe the selection back to
   * "Total". `total.showAlways` never yields the hole, so it still reverts.
   */
  onDataLabelMouseLeave() {
    const labels = this.donutDataLabels;
    if (labels.show && !labels.total.showAlways) {
      const el = this.selectedSliceNode();
      if (el) {
        this.printDataLabelsInner(el, labels);
        return;
      }
    }
    this.revertDataLabelsInner();
  }
  /**
   * The slice a click selected, if any. `selectedDataPoints` is written on
   * mousedown and `data:pieClicked` on mouseup, so either mark counts: a
   * mouseleave can land with only one of them set. The last selected index
   * wins when several slices are selected.
   * @returns {Element | null}
   */
  selectedSliceNode() {
    const w = this.w;
    const base = w.dom.baseEl;
    if (!base) return null;
    const picked = w.interact.selectedDataPoints && w.interact.selectedDataPoints[0];
    if (Array.isArray(picked) && picked.length) {
      const idx = picked[picked.length - 1];
      const el = base.querySelector(
        `.apexcharts-${this.chartType.toLowerCase()}-slice-${idx}`
      );
      if (el) return el;
    }
    const areas = base.getElementsByClassName("apexcharts-pie-area");
    for (let n = areas.length - 1; n >= 0; n--) {
      if (areas[n].getAttribute("data:pieClicked") === "true") return areas[n];
    }
    return null;
  }
  revertDataLabelsInner() {
    const w = this.w;
    if (this.donutDataLabels.show) {
      const dataLabelsGroup = w.dom.Paper.findOne(
        `.apexcharts-datalabels-group`
      );
      const dataLabels = this.renderInnerDataLabels(
        dataLabelsGroup,
        this.donutDataLabels,
        {
          hollowSize: this.donutSize,
          centerX: this.centerX,
          centerY: this.centerY,
          opacity: this.donutDataLabels.show
        }
      );
      const elPie = w.dom.Paper.findOne(
        ".apexcharts-radialbar, .apexcharts-pie"
      );
      elPie.add(dataLabels);
    }
  }
}
const RADAR_HIT_AREA_SIZE = 5;
function scalePath(d, k) {
  if (!d || k === 1 || !Number.isFinite(k) || /[aA]/.test(d)) return d;
  return d.replace(
    /-?(?:\d+\.?\d*|\.\d+)(?:e[-+]?\d+)?/gi,
    (n) => String(parseFloat(n) * k)
  );
}
class Radar {
  /**
   * @param {import('../types/internal').ChartStateW} w
   * @param {import('../types/internal').ChartContext} ctx
   */
  constructor(w, ctx) {
    this.ctx = ctx;
    this.w = w;
    this.chartType = this.w.config.chart.type;
    this.initialAnim = this.w.config.chart.animations.enabled;
    this.dynamicAnim = this.initialAnim && this.w.config.chart.animations.dynamicAnimation.enabled;
    this.animDur = 0;
    this.graphics = new Graphics(this.w);
    this.lineColorArr = w.globals.stroke.colors !== void 0 ? w.globals.stroke.colors : w.globals.colors;
    this.defaultSize = w.globals.svgHeight < w.globals.svgWidth ? w.layout.gridHeight : w.layout.gridWidth;
    this.isLog = w.config.yaxis[0].logarithmic;
    this.logBase = w.config.yaxis[0].logBase;
    this.coreUtils = new CoreUtils(this.w);
    this.maxValue = this.isLog ? this.coreUtils.getLogVal(this.logBase, w.globals.maxY, 0) : w.globals.maxY;
    this.minValue = this.isLog ? this.coreUtils.getLogVal(this.logBase, this.w.globals.minY, 0) : w.globals.minY;
    this.polygons = w.config.plotOptions.radar.polygons;
    this.strokeWidth = w.config.stroke.show ? w.config.stroke.width : 0;
    this.size = this.defaultSize / 2.1 - this.strokeWidth - w.config.chart.dropShadow.blur;
    if (w.config.xaxis.labels.show) {
      this.size = this.size - w.layout.xAxisLabelsWidth / 1.75;
    }
    if (w.config.plotOptions.radar.size !== void 0) {
      this.size = w.config.plotOptions.radar.size;
    }
    this.dataRadiusOfPercent = /** @type {any} */
    [];
    this.dataRadius = /** @type {any} */
    [];
    this.angleArr = /** @type {any} */
    [];
    this.dataPointsLen = 0;
    this.disAngle = 0;
    this.yaxisLabelsTextsPos = [];
  }
  /**
   * @param {any[]} series
   */
  draw(series) {
    const w = this.w;
    const fill = new Fill(this.w);
    const allSeries = [];
    const dataLabels = new DataLabels(this.w, this.ctx);
    if (series.length) {
      this.dataPointsLen = series[w.globals.maxValsInArrayIndex].length;
    }
    this.disAngle = Math.PI * 2 / this.dataPointsLen;
    const halfW = w.layout.gridWidth / 2;
    const halfH = w.layout.gridHeight / 2;
    const translateX = halfW + w.config.plotOptions.radar.offsetX;
    const translateY = halfH + w.config.plotOptions.radar.offsetY;
    const ret = this.graphics.group({
      class: "apexcharts-radar-series apexcharts-plot-series",
      transform: `translate(${translateX || 0}, ${translateY || 0})`
    });
    w.globals.circleGeometry = {
      node: ret.node,
      cx: translateX || 0,
      cy: translateY || 0,
      r: this.size
    };
    const prevFrame = w.globals.prevCircleFrame;
    const fromScale = prevFrame && prevFrame.type === "radar" && prevFrame.rendered.r > 0 ? this.size / prevFrame.rendered.r : 1;
    let dataPointsPos = [];
    let elPointsMain = null;
    let elDataPointsMain = null;
    this.yaxisLabels = this.graphics.group({
      class: "apexcharts-yaxis"
    });
    series.forEach((s, i) => {
      const longestSeries = s.length === w.globals.dataPoints;
      const elSeries = this.graphics.group().attr({
        class: `apexcharts-series`,
        "data:longestSeries": longestSeries,
        seriesName: Utils.escapeString(w.seriesData.seriesNames[i]),
        rel: i + 1,
        "data:realIndex": i
      });
      Series.addCollapsedClassToSeries(this.w, elSeries, i);
      this.dataRadiusOfPercent[i] = [];
      this.dataRadius[i] = [];
      this.angleArr[i] = [];
      const collapsed = s.length === 0 && (w.globals.collapsedSeriesIndices.indexOf(i) > -1 || w.globals.ancillaryCollapsedSeriesIndices.indexOf(i) > -1);
      if (collapsed) {
        for (let j2 = 0; j2 < w.globals.dataPoints; j2++) {
          this.dataRadiusOfPercent[i][j2] = 0;
          this.dataRadius[i][j2] = 0;
          this.angleArr[i][j2] = j2 * this.disAngle;
        }
      }
      s.forEach((dv, j2) => {
        const range = Math.abs(this.maxValue - this.minValue);
        dv = Math.max(0, dv - this.minValue);
        if (this.isLog) {
          dv = this.coreUtils.getLogVal(this.logBase, dv, 0);
        }
        this.dataRadiusOfPercent[i][j2] = dv / range;
        this.dataRadius[i][j2] = this.dataRadiusOfPercent[i][j2] * this.size;
        this.angleArr[i][j2] = j2 * this.disAngle;
      });
      dataPointsPos = this.getDataPointsPos(
        this.dataRadius[i],
        this.angleArr[i]
      );
      const paths = this.createPaths(dataPointsPos, {
        x: 0,
        y: 0
      });
      elPointsMain = this.graphics.group({
        class: "apexcharts-series-markers-wrap apexcharts-element-hidden"
      });
      elDataPointsMain = this.graphics.group({
        class: `apexcharts-datalabels`,
        "data:realIndex": i
      });
      w.globals.delayedElements.push({
        el: elPointsMain.node,
        index: i
      });
      const defaultRenderedPathOptions = {
        i,
        realIndex: i,
        animationDelay: i,
        initialSpeed: w.config.chart.animations.speed,
        dataChangeSpeed: w.config.chart.animations.dynamicAnimation.speed,
        className: `apexcharts-radar`,
        shouldClipToGrid: false,
        bindEventsOnPaths: false,
        stroke: w.globals.stroke.colors[i],
        strokeLinecap: w.config.stroke.lineCap
      };
      let pathFrom = null;
      if (w.globals.previousPaths.length > 0) {
        pathFrom = scalePath(this.getPreviousPath(i), fromScale);
      }
      for (let p = 0; p < paths.linePathsTo.length; p++) {
        const renderedLinePath = this.graphics.renderPaths(__spreadProps(__spreadValues({}, defaultRenderedPathOptions), {
          pathFrom: pathFrom === null ? paths.linePathsFrom[p] : pathFrom,
          pathTo: paths.linePathsTo[p],
          strokeWidth: Array.isArray(this.strokeWidth) ? this.strokeWidth[i] : this.strokeWidth,
          fill: "none",
          drawShadow: false
        }));
        elSeries.add(renderedLinePath);
        const pathFill = fill.fillPath({
          seriesNumber: i
        });
        const renderedAreaPath = this.graphics.renderPaths(__spreadProps(__spreadValues({}, defaultRenderedPathOptions), {
          pathFrom: pathFrom === null ? paths.areaPathsFrom[p] : pathFrom,
          pathTo: paths.areaPathsTo[p],
          strokeWidth: 0,
          fill: pathFill,
          drawShadow: false,
          // Radial mask: the area fill blooms outward from the radar's center
          // (in this group's local coords) instead of the default L→R rect wipe.
          drawMask: { type: "radial", cx: 0, cy: 0, r: this.size }
        }));
        if (w.config.chart.dropShadow.enabled) {
          const filters2 = new Filters(this.w);
          const shadow = w.config.chart.dropShadow;
          filters2.dropShadow(
            renderedAreaPath,
            Object.assign({}, shadow, { noUserSpaceOnUse: true }),
            i
          );
        }
        elSeries.add(renderedAreaPath);
      }
      const markers = new Markers(this.w, this.ctx);
      const filters = new Filters(this.w);
      let elPointsWrap = null;
      let elHitWrap = null;
      s.forEach((sj, j2) => {
        const opts = markers.getMarkerConfig({
          cssClass: "apexcharts-marker",
          seriesIndex: i,
          dataPointIndex: j2
        });
        const isHitArea = !opts.pSize;
        if (isHitArea) {
          opts.pSize = RADAR_HIT_AREA_SIZE;
          opts.pointFillColor = "transparent";
          opts.pointStrokeColor = "transparent";
          opts.pointStrokeWidth = 0;
        }
        const point = this.graphics.drawMarker(
          dataPointsPos[j2].x,
          dataPointsPos[j2].y,
          opts
        );
        point.attr("rel", j2);
        point.attr("j", j2);
        point.attr("index", i);
        point.node.setAttribute("default-marker-size", opts.pSize);
        if (isHitArea) {
          if (!elHitWrap) {
            elHitWrap = this.graphics.group({
              class: "apexcharts-series-markers"
            });
            elPointsMain.add(elHitWrap);
          }
          elHitWrap.add(point);
        } else {
          if (!elPointsWrap) {
            elPointsWrap = this.graphics.group({
              class: "apexcharts-series-markers"
            });
            markers.setupMarkerDelegation(elPointsWrap);
            elPointsMain.add(elPointsWrap);
          }
          filters.setSelectionFilter(point, i, j2);
          elPointsWrap.add(point);
        }
        elSeries.add(elPointsMain);
        const dataLabelsConfig = w.config.dataLabels;
        if (dataLabelsConfig.enabled) {
          const text = dataLabelsConfig.formatter(w.seriesData.series[i][j2], {
            ctx: this.ctx,
            seriesIndex: i,
            dataPointIndex: j2,
            w
          });
          dataLabels.plotDataLabelsText({
            x: dataPointsPos[j2].x,
            y: dataPointsPos[j2].y,
            text,
            textAnchor: "middle",
            i,
            j: i,
            // `j` above is the series index (kept for the color lookup), so
            // pass the real data point index for per-point offsets
            seriesIndex: i,
            dataPointIndex: j2,
            parent: elDataPointsMain,
            offsetCorrection: false,
            dataLabelsConfig: __spreadValues({}, dataLabelsConfig)
          });
        }
        elSeries.add(elDataPointsMain);
      });
      allSeries.push(elSeries);
    });
    this.drawPolygons({
      parent: ret
    });
    if (w.config.xaxis.labels.show) {
      const xaxisTexts = this.drawXAxisTexts();
      ret.add(xaxisTexts);
    }
    allSeries.forEach((elS) => {
      ret.add(elS);
    });
    ret.add(this.yaxisLabels);
    return ret;
  }
  /**
   * @param {Record<string, any>} opts
   */
  drawPolygons(opts) {
    const w = this.w;
    const { parent } = opts;
    const helpers = new CircularChartsHelpers(this.w);
    const yaxisTexts = w.globals.yAxisScale[0].result.slice().reverse();
    const layers = yaxisTexts.length;
    const radiusSizes = [];
    const layerDis = this.size / (layers - 1);
    for (let i = 0; i < layers; i++) {
      radiusSizes[i] = layerDis * i;
    }
    radiusSizes.reverse();
    const polygonStrings = [];
    const lines = [];
    radiusSizes.forEach((radiusSize, r) => {
      const polygon = Utils.getPolygonPos(radiusSize, this.dataPointsLen);
      let string = "";
      polygon.forEach((p, i) => {
        if (r === 0) {
          const line = this.graphics.drawLine(
            p.x,
            p.y,
            0,
            0,
            Array.isArray(this.polygons.connectorColors) ? this.polygons.connectorColors[i] : this.polygons.connectorColors
          );
          lines.push(line);
        }
        if (i === 0) {
          this.yaxisLabelsTextsPos.push({
            x: p.x,
            y: p.y
          });
        }
        string += p.x + "," + p.y + " ";
      });
      polygonStrings.push(string);
    });
    polygonStrings.forEach((p, i) => {
      const strokeColors = this.polygons.strokeColors;
      const strokeWidth = this.polygons.strokeWidth;
      const polygon = this.graphics.drawPolygon(
        p,
        Array.isArray(strokeColors) ? strokeColors[i] : strokeColors,
        Array.isArray(strokeWidth) ? strokeWidth[i] : strokeWidth,
        w.globals.radarPolygons.fill.colors[i]
      );
      parent.add(polygon);
    });
    lines.forEach((l) => {
      parent.add(l);
    });
    if (w.config.yaxis[0].show) {
      this.yaxisLabelsTextsPos.forEach(
        (p, i) => {
          const yText = helpers.drawYAxisTexts(p.x, p.y, i, yaxisTexts[i]);
          this.yaxisLabels.add(yText);
        }
      );
    }
  }
  drawXAxisTexts() {
    const w = this.w;
    const xaxisLabelsConfig = w.config.xaxis.labels;
    const lc = xaxisLabelsConfig.style.colors;
    const elXAxisWrap = this.graphics.group({
      class: "apexcharts-xaxis"
    });
    const polygonPos = Utils.getPolygonPos(this.size, this.dataPointsLen);
    w.labelData.labels.forEach((label, i) => {
      const formatter = typeof w.config.xaxis.labels.formatter === "function" ? w.config.xaxis.labels.formatter : (v) => v;
      const dataLabels = new DataLabels(this.w, this.ctx);
      if (polygonPos[i]) {
        const textPos = this.getTextPos(polygonPos[i], this.size);
        const text = formatter(label, {
          seriesIndex: -1,
          dataPointIndex: i,
          w
        });
        const dataLabelText = dataLabels.plotDataLabelsText({
          x: textPos.newX,
          y: textPos.newY,
          text,
          textAnchor: textPos.textAnchor,
          i,
          j: i,
          parent: elXAxisWrap,
          className: "apexcharts-xaxis-label",
          color: (Array.isArray(lc) ? lc[i] : lc) || "#a8a8a8",
          dataLabelsConfig: __spreadValues({
            textAnchor: textPos.textAnchor,
            dropShadow: { enabled: false }
          }, xaxisLabelsConfig),
          offsetCorrection: false,
          ignoreEnabledOnSeries: true
        });
        dataLabelText.on("click", (e) => {
          if (typeof w.config.chart.events.xAxisLabelClick === "function") {
            const opts = Object.assign({}, w, {
              labelIndex: i
            });
            w.config.chart.events.xAxisLabelClick(e, this.ctx, opts);
          }
        });
      }
    });
    return elXAxisWrap;
  }
  /**
   * @param {Array<Record<string, any>>} pos
   * @param {Record<string, any>} origin
   */
  createPaths(pos, origin) {
    const linePathsTo = [];
    let linePathsFrom = [];
    const areaPathsTo = [];
    let areaPathsFrom = [];
    if (pos.length) {
      linePathsFrom = [this.graphics.move(origin.x, origin.y)];
      areaPathsFrom = [this.graphics.move(origin.x, origin.y)];
      let linePathTo = this.graphics.move(pos[0].x, pos[0].y);
      let areaPathTo = this.graphics.move(pos[0].x, pos[0].y);
      pos.forEach((p, i) => {
        linePathTo += this.graphics.line(p.x, p.y);
        areaPathTo += this.graphics.line(p.x, p.y);
        if (i === pos.length - 1) {
          linePathTo += "Z";
          areaPathTo += "Z";
        }
      });
      linePathsTo.push(linePathTo);
      areaPathsTo.push(areaPathTo);
    }
    return {
      linePathsFrom,
      linePathsTo,
      areaPathsFrom,
      areaPathsTo
    };
  }
  /**
   * @param {Record<string, any>} pos
   * @param {number} polygonSize
   */
  getTextPos(pos, polygonSize) {
    const limit = 10;
    let textAnchor = "middle";
    let newX = pos.x;
    let newY = pos.y;
    if (Math.abs(pos.x) >= limit) {
      if (pos.x > 0) {
        textAnchor = "start";
        newX += 10;
      } else if (pos.x < 0) {
        textAnchor = "end";
        newX -= 10;
      }
    } else {
      textAnchor = "middle";
    }
    if (Math.abs(pos.y) >= polygonSize - limit) {
      if (pos.y < 0) {
        newY -= 10;
      } else if (pos.y > 0) {
        newY += 10;
      }
    }
    return {
      textAnchor,
      newX,
      newY
    };
  }
  /**
   * @param {number} realIndex
   */
  getPreviousPath(realIndex) {
    let pathFrom = null;
    for (const gpp of prevRecords(this.w, realIndex)) {
      if (Array.isArray(gpp == null ? void 0 : gpp.paths) && gpp.paths.length > 0 && typeof gpp.paths[0] !== "undefined") {
        pathFrom = gpp.paths[0].d;
      }
    }
    return pathFrom;
  }
  /**
   * @param {any[]} dataRadiusArr
   * @param {any[]} angleArr
   */
  getDataPointsPos(dataRadiusArr, angleArr, dataPointsLen = this.dataPointsLen) {
    dataRadiusArr = dataRadiusArr || [];
    angleArr = angleArr || [];
    const dataPointsPosArray = [];
    for (let j2 = 0; j2 < dataPointsLen; j2++) {
      const curPointPos = {};
      curPointPos.x = dataRadiusArr[j2] * Math.sin(angleArr[j2]);
      curPointPos.y = -dataRadiusArr[j2] * Math.cos(angleArr[j2]);
      dataPointsPosArray.push(curPointPos);
    }
    return dataPointsPosArray;
  }
}
function warnMissingFeature(subject, feature, opts = {}) {
  const {
    module = `features/${feature}`,
    entry,
    scripts = [`features/${feature}.js`],
    tail
  } = opts;
  const tags = scripts.map((f) => `<script src='.../dist/${f}'>`).join(" and ");
  globalThis.console.warn(
    `ApexCharts: ${subject} requires the ${feature} feature, which is not in this bundle. Bundler: import 'apexcharts/${module}'` + (entry ? ` (or from 'apexcharts/${entry}')` : "") + `. Script tag: add ${tags} after the ApexCharts script, or load apexcharts.full.min.js instead.` + (tail ? ` ${tail}` : "")
  );
}
function dialAngle(value, min, max, start, span) {
  const n = Number(value);
  const f = Number.isFinite(n) ? (Math.min(Math.max(n, min), max) - min) / (max - min) : 0;
  return start + f * span;
}
function bandGapDegrees(gap, radius, span) {
  let px = gap;
  if (typeof gap === "string") {
    const m = /^\s*([-+]?(?:\d+\.?\d*|\.\d+))\s*(px|%|deg)?\s*$/i.exec(gap);
    const v = m ? Math.abs(parseFloat(m[1])) : 0;
    const unit = m && m[2] ? m[2].toLowerCase() : "px";
    if (unit === "%") return v / 100 * span;
    if (unit === "deg") return v;
    px = v;
  }
  return radius > 0 ? Math.abs(px || 0) / radius * (180 / Math.PI) : 0;
}
const bandGapWarned = /* @__PURE__ */ new Set();
const targetsWarned = /* @__PURE__ */ new WeakSet();
class Radial extends Pie {
  /**
   * @param {import('../types/internal').ChartStateW} w
   * @param {import('../types/internal').ChartContext} ctx
   */
  constructor(w, ctx) {
    super(w, ctx);
    this.ctx = ctx;
    this.w = w;
    this.animBeginArr = [0];
    this.startAngle = w.config.plotOptions.radialBar.startAngle;
    this.endAngle = w.config.plotOptions.radialBar.endAngle;
    this.totalAngle = Math.abs(
      w.config.plotOptions.radialBar.endAngle - w.config.plotOptions.radialBar.startAngle
    );
    this.trackStartAngle = w.config.plotOptions.radialBar.track.startAngle;
    this.trackEndAngle = w.config.plotOptions.radialBar.track.endAngle;
    this.barLabels = this.w.config.plotOptions.radialBar.barLabels;
    this.donutDataLabels = this.w.config.plotOptions.radialBar.dataLabels;
    this.radialDataLabels = this.donutDataLabels;
    if (!this.trackStartAngle) this.trackStartAngle = this.startAngle;
    if (!this.trackEndAngle) this.trackEndAngle = this.endAngle;
    if (this.endAngle === 360) this.endAngle = 359.99;
    this.margin = parseInt(w.config.plotOptions.radialBar.track.margin, 10);
    this.onBarLabelClick = this.onBarLabelClick.bind(this);
  }
  /**
   * @param {any[]} series
   */
  draw(series) {
    var _a, _b;
    const w = this.w;
    const graphics = new Graphics(this.w);
    const ret = graphics.group({
      class: "apexcharts-radialbar"
    });
    if (w.globals.noData) return ret;
    const elSeries = graphics.group();
    const centerY = w.layout.gridHeight / 2;
    const centerX = w.layout.gridWidth / 2;
    let size = this.defaultSize / 2.05;
    if (!w.config.chart.sparkline.enabled) {
      size = size - w.config.stroke.width - w.config.chart.dropShadow.blur;
    }
    w.globals.circleGeometry = {
      node: ret.node,
      cx: centerX,
      cy: centerY,
      r: size
    };
    const geometry = this.radialGeometry({ size, centerX, centerY, series });
    w.globals.radialScales = geometry;
    const colorArr = w.globals.fill.colors;
    const rb = w.config.plotOptions.radialBar;
    const hasBands = Array.isArray(rb.bands) && rb.bands.length > 0;
    const hideTrack = hasBands && rb.bandsStyle && rb.bandsStyle.hideTrackWhenPresent;
    const isNeedleShape = rb.shape === "needle";
    const dl = this.radialDataLabels;
    if (dl.value.offsetY == null) {
      const n = this.needlePath(
        { size, centerX, centerY, series, geometry },
        rb.needle || {}
      );
      this.donutDataLabels = this.radialDataLabels = __spreadProps(__spreadValues({}, dl), {
        value: __spreadProps(__spreadValues({}, dl.value), {
          offsetY: isNeedleShape ? n.cy - centerY + Math.max(
            n.baseW / 2,
            Utils.polarToCartesian(0, 0, n.length, this.startAngle).y,
            Utils.polarToCartesian(0, 0, n.length, this.endAngle).y
          ) + parseFloat(dl.value.fontSize) + 4 : 8
        })
      });
    }
    if (rb.track.show && !hideTrack) {
      const elTracks = this.drawTracks({
        size,
        centerX,
        centerY,
        colorArr,
        series
      });
      elSeries.add(elTracks);
    }
    if (hasBands) {
      const elBands = this.drawBands({
        size,
        centerX,
        centerY,
        series,
        geometry
      });
      elSeries.add(elBands);
    }
    const elG = this.drawArcs({
      size,
      centerX,
      centerY,
      colorArr,
      series,
      // When `needle.showValueArc` is true, render both the filled value-arc
      // and the needle on top — required for gauges that want a progress
      // ring with a pointer indicator (default still hides the arc when in
      // needle shape, preserving prior behavior).
      skipValueArc: isNeedleShape && !((_a = rb.needle) == null ? void 0 : _a.showValueArc)
    });
    if (rb.ticks && rb.ticks.show) {
      const elTicks = this.drawTicks({
        size,
        centerX,
        centerY,
        series,
        geometry
      });
      const isInitialMount = this.initialAnim && !w.globals.dataChanged && !w.globals.resized;
      if (isInitialMount && Environment.isBrowser() && w.globals.shouldAnimate) {
        const ticksNode = elTicks.node;
        ticksNode.style.opacity = "0";
        ticksNode.style.transition = "opacity 280ms ease-out";
        const motion = isNeedleShape && this.needleMotion();
        const sweepDur = Math.max(
          (this.animBeginArr[series.length - 1] || 0) + w.config.chart.animations.speed,
          motion ? motion.speed : 0
        );
        w.globals.radialTickTimer = setTimeout(() => {
          if (!w.globals.isDestroyed) ticksNode.style.opacity = "1";
        }, sweepDur);
      }
      elSeries.add(elTicks);
    }
    if (isNeedleShape) {
      const elNeedle = this.drawNeedle({
        size,
        centerX,
        centerY,
        series,
        geometry
      });
      elSeries.add(elNeedle);
    }
    let totalAngle = 360;
    if (w.config.plotOptions.radialBar.startAngle < 0) {
      totalAngle = this.totalAngle;
    }
    const angleRatio = (360 - totalAngle) / 360;
    w.globals.radialSize = size - size * angleRatio;
    if (this.radialDataLabels.value.show) {
      const offset = Math.max(
        this.radialDataLabels.value.offsetY,
        this.radialDataLabels.name.offsetY
      );
      w.globals.radialSize += offset * angleRatio;
    }
    elSeries.add(elG.g);
    const targets = (
      /** @type {any} */
      (_b = this.ctx) == null ? void 0 : _b.radialTargets
    );
    if (targets) {
      const elTargets = targets.draw(this, { series, geometry });
      if (elTargets) elSeries.add(elTargets);
    } else if (Array.isArray(rb.targets) && rb.targets.length && this.ctx && !targetsWarned.has(this.ctx)) {
      targetsWarned.add(this.ctx);
      warnMissingFeature("`plotOptions.radialBar.targets`", "radial-targets", {
        tail: "The dial draws without them."
      });
    }
    if (w.config.plotOptions.radialBar.hollow.position === "front") {
      elG.g.add(elG.elHollow);
      if (elG.dataLabels) {
        elG.g.add(elG.dataLabels);
      }
    }
    ret.add(elSeries);
    return ret;
  }
  /**
   * The dial as this render draws it: its centre, the radius and thickness of
   * every ring, the bands, the hollow and the needle, the angles, and the
   * value-to-angle mapping. The one place these are worked out; the bands,
   * ticks, needle and targets read them from here, and the same object is what
   * `chart.getRadialScales()` and Weave's `api.radialScales` hand out.
   *
   * Plot-local px (elGraphical's space, the one a Weave layer draws in);
   * angles in degrees, 0 at 12 o'clock, clockwise. Frozen, and built from
   * plain numbers, so a reader holding it cannot see a later render change.
   *
   * @param {{size: number, centerX: number, centerY: number, series: any[]}} opts
   * @param {boolean} [withNeedle=true] false for needlePath's own fallback
   * @returns {import('../types/internal').RadialGeometry}
   */
  radialGeometry(opts, withNeedle = true) {
    const w = this.w;
    const rb = w.config.plotOptions.radialBar;
    const { size, centerX: cx, centerY: cy, series } = opts;
    const n = series.length;
    const strokeWidth = this.getStrokeWidth({ size, series });
    const first = size - strokeWidth / 2;
    const dialRadius = first - strokeWidth - this.margin;
    const steps = [];
    let r = first;
    for (let k = 0; k < n; k++) {
      r = r - strokeWidth - this.margin;
      steps.push(r);
    }
    const trackThickness = strokeWidth * parseInt(rb.track.strokeWidth, 10) / 100;
    const rings = series.map(
      (_, i) => Object.freeze({
        seriesIndex: i,
        radius: steps[rb.inverseOrder ? n - 1 - i : i],
        thickness: strokeWidth,
        trackThickness
      })
    );
    const hollowSize = first - strokeWidth * n - this.margin * n - strokeWidth * parseInt(rb.track.strokeWidth, 10) / 100 / 2;
    const [min, max] = this._domain();
    const startAngle = this.startAngle;
    const span = Math.abs(this.endAngle - this.startAngle);
    const angle = (v) => dialAngle(v, min, max, startAngle, span);
    const hasBands = Array.isArray(rb.bands) && rb.bands.length > 0;
    const geo = {
      cx,
      cy,
      startAngle,
      endAngle: startAngle + span,
      min,
      max,
      outerRadius: size,
      radius: dialRadius,
      thickness: strokeWidth,
      rings: Object.freeze(rings),
      bands: hasBands ? Object.freeze({
        radius: dialRadius,
        thickness: strokeWidth * parseInt(rb.bandsStyle.strokeWidth, 10) / 100
      }) : null,
      hollow: Object.freeze({
        radius: hollowSize - rb.hollow.margin
      }),
      needle: null,
      angle,
      /**
       * @param {any} v
       * @param {number} [radius]
       */
      point: (v, radius) => Utils.polarToCartesian(
        cx,
        cy,
        radius === void 0 ? dialRadius : radius,
        angle(v)
      )
    };
    if (withNeedle && rb.shape === "needle") {
      const nd = this.needlePath(
        { centerX: cx, centerY: cy, geometry: geo },
        rb.needle || {}
      );
      geo.needle = Object.freeze({ cx: nd.cx, cy: nd.cy, length: nd.length });
    }
    return Object.freeze(geo);
  }
  /**
   * @param {Record<string, any>} opts
   */
  drawTracks(opts) {
    const w = this.w;
    const graphics = new Graphics(this.w);
    const g = graphics.group({
      class: "apexcharts-tracks"
    });
    const filters = new Filters(this.w);
    const fill = new Fill(this.w);
    const strokeWidth = this.getStrokeWidth(opts);
    opts.size = opts.size - strokeWidth / 2;
    for (let i = 0; i < opts.series.length; i++) {
      const elRadialBarTrack = graphics.group({
        class: "apexcharts-radialbar-track apexcharts-track"
      });
      g.add(elRadialBarTrack);
      elRadialBarTrack.attr({
        rel: i + 1
      });
      opts.size = opts.size - strokeWidth - this.margin;
      const trackConfig = w.config.plotOptions.radialBar.track;
      const pathFill = fill.fillPath({
        seriesNumber: 0,
        size: opts.size,
        fillColors: Array.isArray(trackConfig.background) ? trackConfig.background[i] : trackConfig.background,
        solid: true
      });
      const startAngle = this.trackStartAngle;
      let endAngle = this.trackEndAngle;
      if (Math.abs(endAngle) + Math.abs(startAngle) >= 360)
        endAngle = 360 - Math.abs(this.startAngle) - 0.1;
      const elPath = graphics.drawPath({
        d: "",
        stroke: pathFill,
        strokeWidth: strokeWidth * parseInt(trackConfig.strokeWidth, 10) / 100,
        fill: "none",
        strokeOpacity: trackConfig.opacity,
        classes: "apexcharts-radialbar-area"
      });
      if (trackConfig.dropShadow.enabled) {
        const shadow = trackConfig.dropShadow;
        filters.dropShadow(elPath, shadow);
      }
      elRadialBarTrack.add(elPath);
      elPath.attr("id", "apexcharts-radialbarTrack-" + i);
      this.animatePaths(elPath, {
        centerX: opts.centerX,
        centerY: opts.centerY,
        endAngle,
        startAngle,
        size: opts.size,
        i,
        animBeginArr: 0,
        dur: 0,
        isTrack: true
      });
    }
    return g;
  }
  /**
   * @param {Record<string, any>} opts
   */
  drawArcs(opts) {
    var _a, _b;
    const w = this.w;
    (_a = this.ctx.highlightFilter) == null ? void 0 : _a.pie(this);
    const graphics = new Graphics(this.w);
    const fill = new Fill(this.w);
    const filters = new Filters(this.w);
    const g = graphics.group();
    const strokeWidth = this.getStrokeWidth(opts);
    opts.size = opts.size - strokeWidth / 2;
    let hollowFillID = w.config.plotOptions.radialBar.hollow.background;
    const hollowSize = opts.size - strokeWidth * opts.series.length - this.margin * opts.series.length - strokeWidth * parseInt(w.config.plotOptions.radialBar.track.strokeWidth, 10) / 100 / 2;
    const hollowRadius = hollowSize - w.config.plotOptions.radialBar.hollow.margin;
    if (w.config.plotOptions.radialBar.hollow.image !== void 0) {
      hollowFillID = this.drawHollowImage(opts, g, hollowSize, hollowFillID);
    }
    const elHollow = this.drawHollow({
      size: hollowRadius,
      centerX: opts.centerX,
      centerY: opts.centerY,
      fill: hollowFillID ? hollowFillID : "transparent"
    });
    if (w.config.plotOptions.radialBar.hollow.dropShadow.enabled) {
      const shadow = w.config.plotOptions.radialBar.hollow.dropShadow;
      filters.dropShadow(elHollow, shadow);
    }
    let shown = 1;
    if (!this.radialDataLabels.total.show && w.seriesData.series.length > 1) {
      shown = 0;
    }
    let dataLabels = null;
    if (this.radialDataLabels.show) {
      dataLabels = this.renderInnerDataLabels(
        this.dataLabelsGroup,
        this.radialDataLabels,
        {
          hollowSize,
          centerX: opts.centerX,
          centerY: opts.centerY,
          opacity: shown
        }
      );
    }
    if (w.config.plotOptions.radialBar.hollow.position === "back") {
      g.add(elHollow);
      if (dataLabels) {
        g.add(dataLabels);
      }
    }
    let reverseLoop = false;
    if (w.config.plotOptions.radialBar.inverseOrder) {
      reverseLoop = true;
    }
    const morphActive = ((_b = this.ctx.morphTypeChange) == null ? void 0 : _b.isActive()) === true;
    for (let i = reverseLoop ? opts.series.length - 1 : 0; reverseLoop ? i >= 0 : i < opts.series.length; reverseLoop ? i-- : i++) {
      const elRadialBarArc = graphics.group({
        class: `apexcharts-series apexcharts-radial-series`,
        seriesName: Utils.escapeString(w.seriesData.seriesNames[i])
      });
      g.add(elRadialBarArc);
      elRadialBarArc.attr({
        rel: i + 1,
        "data:realIndex": i
      });
      Series.addCollapsedClassToSeries(this.w, elRadialBarArc, i);
      opts.size = opts.size - strokeWidth - this.margin;
      const pathFill = fill.fillPath({
        seriesNumber: i,
        size: opts.size,
        value: opts.series[i]
      });
      const startAngle = this.startAngle;
      let prevStartAngle;
      const endAngle = this._arcEnd(opts.series[i]);
      let prevEndAngle;
      if (w.globals.dataChanged) {
        prevStartAngle = this.startAngle;
        const prev = w.globals.previousPaths[i];
        prevEndAngle = prev === void 0 ? NaN : this._arcEnd(prev);
      }
      const angle = endAngle - startAngle;
      const dashArray = resolveClaimed(
        w,
        "stroke.dashArray",
        i,
        Array.isArray(w.config.stroke.dashArray) ? w.config.stroke.dashArray[i] : w.config.stroke.dashArray
      );
      const morphFrom = morphActive ? this.ctx.morphTypeChange.getInitialPathFor(i, 0) : null;
      const morphFromType = morphActive ? this.ctx.morphTypeChange.getFromType() : null;
      const morphFromFilled = !!morphFrom && (morphFromType === "bar" || morphFromType === "funnel" || morphFromType === "pyramid" || morphFromType === "pie" || morphFromType === "donut" || morphFromType === "polarArea");
      const elPath = graphics.drawPath({
        d: morphFrom || "",
        stroke: morphFromFilled ? "transparent" : opts.skipValueArc ? "transparent" : pathFill,
        strokeWidth: morphFromFilled ? 0 : opts.skipValueArc ? 0 : strokeWidth,
        fill: morphFromFilled ? pathFill : "none",
        fillOpacity: w.config.fill.opacity,
        classes: "apexcharts-radialbar-area apexcharts-radialbar-slice-" + i,
        strokeDashArray: dashArray
      });
      const radialMidAngle = startAngle + angle / 2;
      const radialArcCenter = Utils.polarToCartesian(
        opts.centerX,
        opts.centerY,
        opts.size,
        radialMidAngle
      );
      Graphics.setAttrs(elPath.node, {
        "data:angle": angle,
        "data:value": opts.series[i],
        "data:cx": radialArcCenter.x,
        "data:cy": radialArcCenter.y
      });
      if (w.config.chart.dropShadow.enabled) {
        const shadow = w.config.chart.dropShadow;
        filters.dropShadow(elPath, shadow, i);
      }
      filters.setSelectionFilter(elPath, 0, i);
      this.addListeners(elPath, this.radialDataLabels);
      elRadialBarArc.add(elPath);
      elPath.attr({
        index: 0,
        j: i
      });
      if (this.barLabels.enabled) {
        const barStartCords = Utils.polarToCartesian(
          opts.centerX,
          opts.centerY,
          opts.size,
          startAngle
        );
        const text = this.barLabels.formatter(w.seriesData.seriesNames[i], {
          seriesIndex: i,
          w
        });
        const classes = ["apexcharts-radialbar-label"];
        if (!this.barLabels.onClick) {
          classes.push("apexcharts-no-click");
        }
        let textColor = this.barLabels.useSeriesColors ? w.globals.colors[i] : w.config.chart.foreColor;
        if (!textColor) {
          textColor = w.config.chart.foreColor;
        }
        const x = barStartCords.x + this.barLabels.offsetX;
        const y = barStartCords.y + this.barLabels.offsetY;
        const elText = graphics.drawText({
          x,
          y,
          text,
          textAnchor: "end",
          dominantBaseline: "middle",
          fontFamily: this.barLabels.fontFamily,
          fontWeight: this.barLabels.fontWeight,
          fontSize: this.barLabels.fontSize,
          foreColor: textColor,
          cssClass: classes.join(" ")
        });
        elText.on("click", this.onBarLabelClick);
        elText.attr({
          rel: i + 1
        });
        if (startAngle !== 0) {
          elText.attr({
            "transform-origin": `${x} ${y}`,
            transform: `rotate(${startAngle} 0 0)`
          });
        }
        elRadialBarArc.add(elText);
      }
      let dur = 0;
      if (this.initialAnim && !w.globals.resized && !w.globals.dataChanged) {
        dur = w.config.chart.animations.speed;
      }
      if (this.dynamicAnim && w.globals.dataChanged && w.globals.shouldAnimate) {
        dur = w.config.chart.animations.dynamicAnimation.speed;
      }
      this.animBeginArr[i] = i * dur / (opts.series.length * 1.2);
      if (morphActive && morphFrom) {
        const morphSpeed = this.ctx.morphTypeChange.getSpeed();
        const animations = this.ctx.animations;
        const actualArcD = this.getPiePath({
          me: this,
          startAngle,
          angle,
          size: opts.size
        });
        if (morphFromFilled) {
          const targetD = this.ctx.morphTypeChange.buildRingSegmentPath(
            opts.centerX,
            opts.centerY,
            opts.size,
            strokeWidth,
            startAngle,
            startAngle + angle
          );
          elPath.animate(morphSpeed).plot(targetD, "polygons").after(
            /** @this {any} */
            function() {
              this.attr({
                d: actualArcD,
                fill: "none",
                stroke: opts.skipValueArc ? "transparent" : pathFill,
                "stroke-width": opts.skipValueArc ? 0 : strokeWidth
              });
              animations.animationCompleted(elPath);
            }
          );
        } else {
          elPath.animate(morphSpeed).plot(actualArcD, "polygons").attr({ "stroke-width": strokeWidth }).after(() => animations.animationCompleted(elPath));
        }
      } else {
        this.animatePaths(elPath, {
          centerX: opts.centerX,
          centerY: opts.centerY,
          endAngle,
          startAngle,
          prevEndAngle,
          prevStartAngle,
          size: opts.size,
          i,
          animBeginArr: this.animBeginArr,
          dur,
          shouldSetPrevPaths: true
        });
      }
    }
    return {
      g,
      elHollow,
      dataLabels
    };
  }
  /**
   * The gauge's value domain, `[min, max]`, shared by the arc, needle, ticks
   * and bands. Defaults (0..100) keep the historical percentage scale; a
   * degenerate domain widens to one unit.
   *
   * @returns {number[]}
   */
  _domain() {
    const rb = this.w.config.plotOptions.radialBar;
    const min = typeof rb.min === "number" ? rb.min : 0;
    const max = typeof rb.max === "number" ? rb.max : 100;
    return [min, max === min ? min + 1 : max];
  }
  /**
   * Where `v` sits in the domain, 0..1: clamped to `[min, max]`, and a
   * missing or non-numeric value reads as min.
   *
   * @param {any} v
   * @returns {number}
   */
  _fraction(v) {
    const [min, max] = this._domain();
    const n = Number(v);
    return Number.isFinite(n) ? (Math.min(Math.max(n, min), max) - min) / (max - min) : 0;
  }
  /**
   * Where a ring's value arc ends for value `v`, in whole degrees. An arc
   * that would close on itself stops just short.
   *
   * @param {any} v
   * @returns {number}
   */
  _arcEnd(v) {
    const end = Math.round(this.totalAngle * this._fraction(v)) + this.startAngle;
    return Math.abs(end) + Math.abs(this.startAngle) > 360 ? end - 0.01 : end;
  }
  /**
   * The angle of value `value` on the dial. Like the value arc and the track,
   * the dial always runs clockwise from `startAngle`, whichever of
   * startAngle and endAngle is larger.
   *
   * @param {any} value
   * @returns {number}
   */
  _angleAtValue(value) {
    const [min, max] = this._domain();
    return dialAngle(
      value,
      min,
      max,
      this.startAngle,
      Math.abs(this.endAngle - this.startAngle)
    );
  }
  /**
   * Build an SVG arc path from `startAngle` to `endAngle` at radius `r`
   * around `(cx, cy)`. Angles are in degrees, with 0° at the top.
   * Used by drawBands; mirrors the `M ... A ... ` form used elsewhere.
   *
   * @param {number} cx
   * @param {number} cy
   * @param {number} r
   * @param {number} startAngle
   * @param {number} endAngle
   * @returns {string}
   */
  _describeArc(cx, cy, r, startAngle, endAngle) {
    const start = Utils.polarToCartesian(cx, cy, r, endAngle);
    const end = Utils.polarToCartesian(cx, cy, r, startAngle);
    const sweep = endAngle - startAngle;
    const largeArc = Math.abs(sweep) > 180 ? 1 : 0;
    return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y}`;
  }
  /**
   * Draw threshold bands as colored arc segments along the gauge arc.
   * Bands sit behind the value-arc and tick marks. Used for gauges that
   * indicate ranges like 0-30 critical / 30-70 warning / 70-100 healthy.
   *
   * @param {Record<string, any>} opts
   */
  drawBands(opts) {
    const w = this.w;
    const graphics = new Graphics(this.w);
    const rb = w.config.plotOptions.radialBar;
    const bands = rb.bands || [];
    const g = graphics.group({
      class: "apexcharts-gauge-bands"
    });
    const geo = opts.geometry;
    const radius = geo.bands.radius;
    const bandStroke = geo.bands.thickness;
    const gapDeg = bandGapDegrees(
      rb.bandsStyle.gap,
      radius,
      geo.endAngle - geo.startAngle
    );
    const dropped = [];
    for (let b = 0; b < bands.length; b++) {
      const band = bands[b];
      if (band.from === void 0 || band.to === void 0) continue;
      const a1 = geo.angle(band.from);
      const a2 = geo.angle(band.to);
      const startA = Math.min(a1, a2) + gapDeg / 2;
      const endA = Math.max(a1, a2) - gapDeg / 2;
      if (endA - startA <= 0) {
        if (a1 !== a2) dropped.push(b);
        continue;
      }
      const elBand = graphics.drawPath({
        d: this._describeArc(opts.centerX, opts.centerY, radius, startA, endA),
        stroke: band.color || "#ccc",
        strokeWidth: bandStroke,
        fill: "none",
        strokeLinecap: rb.bandsStyle.linecap || "butt",
        classes: "apexcharts-gauge-band"
      });
      elBand.node.setAttribute("data-band-index", String(b));
      g.add(elBand);
    }
    if (dropped.length) {
      const gap = rb.bandsStyle.gap;
      const inPx = typeof gap === "number" || !/(%|deg)\s*$/i.test(gap);
      const msg = `ApexCharts ${w.config.chart.type}: band${dropped.length > 1 ? "s" : ""} ${dropped.join(", ")} ${dropped.length > 1 ? "are" : "is"} narrower than plotOptions.radialBar.bandsStyle.gap (${JSON.stringify(gap)}) and not drawn.` + (inPx ? ` A number is px along the band; '1%' (a share of the scale) or '1.5deg' keeps the gap the same at every size.` : "");
      if (!bandGapWarned.has(msg)) {
        if (bandGapWarned.size > 99) bandGapWarned.clear();
        bandGapWarned.add(msg);
        console.warn(msg);
      }
    }
    return g;
  }
  /**
   * Draw tick marks (major + minor) along the gauge arc, with optional
   * value labels at each major tick.
   *
   * @param {Record<string, any>} opts
   */
  drawTicks(opts) {
    var _a, _b, _c, _d;
    const w = this.w;
    const graphics = new Graphics(this.w);
    const rb = w.config.plotOptions.radialBar;
    const ticks = rb.ticks;
    const g = graphics.group({ class: "apexcharts-gauge-ticks" });
    const geo = opts.geometry;
    const radius = geo.radius;
    const { min, max } = geo;
    const majorCount = Math.max(2, (_b = (_a = ticks.major) == null ? void 0 : _a.count) != null ? _b : 11);
    const minorCount = Math.max(0, (_d = (_c = ticks.minor) == null ? void 0 : _c.count) != null ? _d : 0);
    const drawTickAt = (value, cfg, isMajor) => {
      var _a2, _b2, _c2;
      const angle = geo.angle(value);
      const length = (_a2 = cfg.length) != null ? _a2 : 8;
      const inner = cfg.placement === "inside" ? radius - length : radius;
      const outer = cfg.placement === "inside" ? radius : radius + length;
      const p1 = Utils.polarToCartesian(
        opts.centerX,
        opts.centerY,
        inner,
        angle
      );
      const p2 = Utils.polarToCartesian(
        opts.centerX,
        opts.centerY,
        outer,
        angle
      );
      const line = graphics.drawLine(
        p1.x,
        p1.y,
        p2.x,
        p2.y,
        cfg.color || (isMajor ? "#666" : "#999"),
        0,
        cfg.width || (isMajor ? 2 : 1)
      );
      g.add(line);
      if (isMajor && ((_b2 = ticks.labels) == null ? void 0 : _b2.show)) {
        const labelRadius = (cfg.placement === "inside" ? inner : outer) + (cfg.placement === "inside" ? -1 : 1) * ((_c2 = ticks.labels.offset) != null ? _c2 : 6);
        const labelPos = Utils.polarToCartesian(
          opts.centerX,
          opts.centerY,
          labelRadius,
          angle
        );
        const labelText = typeof ticks.labels.formatter === "function" ? ticks.labels.formatter(value) : String(value);
        const elText = graphics.drawText({
          x: labelPos.x,
          y: labelPos.y,
          text: labelText,
          textAnchor: "middle",
          dominantBaseline: "middle",
          fontFamily: ticks.labels.fontFamily,
          fontSize: ticks.labels.fontSize,
          fontWeight: ticks.labels.fontWeight,
          foreColor: ticks.labels.color,
          cssClass: "apexcharts-gauge-tick-label"
        });
        g.add(elText);
      }
    };
    for (let m = 0; m < majorCount; m++) {
      const t = m / (majorCount - 1);
      const value = min + t * (max - min);
      drawTickAt(value, ticks.major || {}, true);
      if (m < majorCount - 1 && minorCount > 0) {
        for (let n = 1; n <= minorCount; n++) {
          const tMinor = (m + n / (minorCount + 1)) / (majorCount - 1);
          const minorValue = min + tMinor * (max - min);
          drawTickAt(minorValue, ticks.minor || {}, false);
        }
      }
    }
    return g;
  }
  /**
   * Draw a rotating needle pointing at the current series value. Only
   * called when `plotOptions.radialBar.shape === 'needle'`. The needle is
   * a tapered polygon inside a `<g>` whose rotation transform is animated
   * from `startAngle` to the value's angle.
   *
   * Renders a single needle for the first series value (gauge use case).
   * Additional series are ignored — drilled-down multi-series gauges are
   * out of scope for this iteration.
   *
   * @param {Record<string, any>} opts
   */
  drawNeedle(opts) {
    const w = this.w;
    const graphics = new Graphics(this.w);
    const rb = w.config.plotOptions.radialBar;
    const cfg = rb.needle || {};
    const g = graphics.group({ class: "apexcharts-gauge-needle" });
    if (!opts.series || opts.series.length === 0) return g;
    const color = cfg.color || "#333";
    const { path, cx, cy } = this.needlePath(opts, cfg);
    const elNeedle = graphics.drawPath({
      d: path,
      stroke: color,
      strokeWidth: 0,
      fill: color,
      classes: "apexcharts-gauge-needle-shape"
    });
    g.add(elNeedle);
    const value = Number(opts.series[0]);
    const targetAngle = opts.geometry.angle(value);
    const gl = w.globals;
    const motion = this.needleMotion();
    const fromAngle = Number.isFinite(gl.radialNeedleAngle) && !(motion == null ? void 0 : motion.mount) ? (
      /** @type {number} */
      gl.radialNeedleAngle
    ) : this.startAngle;
    gl.radialNeedleAngle = targetAngle;
    if (w.globals.radialNeedleRAF != null) {
      BrowserAPIs.cancelAnimationFrame(w.globals.radialNeedleRAF);
      w.globals.radialNeedleRAF = null;
    }
    if (motion && fromAngle !== targetAngle) {
      const { speed, ease } = motion;
      const node = g.node;
      node.setAttribute("transform-origin", `${cx} ${cy}`);
      node.setAttribute("transform", `rotate(${fromAngle})`);
      const startAt = performance.now();
      const step = (now) => {
        if (this.w.globals.isDestroyed) {
          w.globals.radialNeedleRAF = null;
          return;
        }
        const t = Math.max(0, Math.min(1, (now - startAt) / speed));
        const angle = fromAngle + (targetAngle - fromAngle) * ease(t);
        node.setAttribute("transform", `rotate(${angle})`);
        if (t < 1) {
          w.globals.radialNeedleRAF = BrowserAPIs.requestAnimationFrame(step);
        } else {
          w.globals.radialNeedleRAF = null;
        }
      };
      w.globals.radialNeedleRAF = BrowserAPIs.requestAnimationFrame(step);
    } else {
      g.attr({
        "transform-origin": `${cx} ${cy}`,
        transform: `rotate(${targetAngle})`
      });
    }
    return g;
  }
  /**
   * The needle as a tapered shape with a rounded (semi-circular) base,
   * pointing straight up (angle 0 in our polar system) from its base centre
   * (`cx`, `cy`): (centerX, centerY + cfg.offsetY). Rotate it around that
   * point to aim it.
   *
   * @param {Record<string, any>} opts the gauge's size, centre and series
   * @param {Record<string, any>} cfg length, baseWidth, tipWidth, offsetY
   * @returns {{path: string, cx: number, cy: number, length: number, baseW: number}}
   */
  needlePath(opts, cfg) {
    var _a, _b, _c;
    const arcRadius = (opts.geometry || this.radialGeometry(
      /** @type {any} */
      opts,
      false
    )).radius;
    const length = typeof cfg.length === "string" && cfg.length.endsWith("%") ? arcRadius * parseInt(cfg.length, 10) / 100 : Number(cfg.length || arcRadius * 0.85);
    const baseW = (_a = cfg.baseWidth) != null ? _a : 4;
    const tipW = (_b = cfg.tipWidth) != null ? _b : 1;
    const cx = opts.centerX;
    const cy = opts.centerY + Number((_c = cfg.offsetY) != null ? _c : 0);
    const path = `M ${cx + baseW / 2} ${cy} A ${baseW / 2} ${baseW / 2} 0 0 1 ${cx - baseW / 2} ${cy} L ${cx - tipW / 2} ${cy - length} L ${cx + tipW / 2} ${cy - length} Z`;
    return { path, cx, cy, length, baseW };
  }
  /**
   * How the needle moves this render: its speed and curve, or null when it
   * lands at once. Ease-out-back on initial mount (spring-loaded settle);
   * plain ease-out on data updates (no overshoot, feels mechanical,
   * instrument-like). With no `needle.animation.duration` it keeps the value
   * arc's clock for the phase.
   *
   * @returns {{speed: number, mount: boolean, ease: (t: number) => number} | null}
   */
  needleMotion() {
    var _a, _b, _c;
    const w = this.w;
    const cfg = w.config.plotOptions.radialBar.needle || {};
    const anim = w.config.chart.animations;
    const isInitialMount = this.initialAnim && !w.globals.dataChanged && !w.globals.resized;
    if (!(Environment.isBrowser() && w.globals.shouldAnimate && ((_a = cfg.animation) == null ? void 0 : _a.enabled) !== false && (isInitialMount || this.dynamicAnim && w.globals.dataChanged))) {
      return null;
    }
    const speed = Number((_b = cfg.animation) == null ? void 0 : _b.duration) || Number(cfg.animationSpeed) || (isInitialMount ? anim.speed : (_c = anim.dynamicAnimation) == null ? void 0 : _c.speed) || 800;
    return {
      speed,
      mount: isInitialMount,
      ease: resolveEasing(isInitialMount ? "easeOutBack" : "easeOutCubic")
    };
  }
  /**
   * @param {Record<string, any>} opts
   */
  drawHollow(opts) {
    var _a;
    const graphics = new Graphics(this.w);
    const hollow = this.w.config.plotOptions.radialBar.hollow;
    const circle = graphics.drawCircle(opts.size * 2);
    const attrs = {
      class: "apexcharts-radialbar-hollow",
      cx: opts.centerX,
      cy: opts.centerY,
      r: opts.size,
      fill: opts.fill
    };
    if (hollow.stroke || hollow.strokeDasharray) {
      attrs.stroke = hollow.stroke || "transparent";
      attrs["stroke-width"] = (_a = hollow.strokeWidth) != null ? _a : 1;
      if (hollow.strokeDasharray) {
        attrs["stroke-dasharray"] = hollow.strokeDasharray;
      }
    }
    circle.attr(attrs);
    return circle;
  }
  /**
   * @param {Record<string, any>} opts
   * @param {any} g
   * @param {number} hollowSize
   * @param {string} hollowFillID
   */
  drawHollowImage(opts, g, hollowSize, hollowFillID) {
    const w = this.w;
    const fill = new Fill(this.w);
    const randID = Utils.randomId();
    const hollowFillImg = w.config.plotOptions.radialBar.hollow.image;
    if (w.config.plotOptions.radialBar.hollow.imageClipped) {
      fill.clippedImgArea({
        width: hollowSize,
        height: hollowSize,
        image: hollowFillImg,
        patternID: `pattern${w.globals.cuid}${randID}`
      });
      hollowFillID = `url(#pattern${w.globals.cuid}${randID})`;
    } else {
      const imgWidth = w.config.plotOptions.radialBar.hollow.imageWidth;
      const imgHeight = w.config.plotOptions.radialBar.hollow.imageHeight;
      if (imgWidth === void 0 && imgHeight === void 0) {
        const image = w.dom.Paper.image(
          hollowFillImg,
          /** @this {any} */
          function(loader) {
            this.move(
              opts.centerX - loader.width / 2 + w.config.plotOptions.radialBar.hollow.imageOffsetX,
              opts.centerY - loader.height / 2 + w.config.plotOptions.radialBar.hollow.imageOffsetY
            );
          }
        );
        g.add(image);
      } else {
        const image = w.dom.Paper.image(
          hollowFillImg,
          /** @this {any} */
          function() {
            this.move(
              opts.centerX - imgWidth / 2 + w.config.plotOptions.radialBar.hollow.imageOffsetX,
              opts.centerY - imgHeight / 2 + w.config.plotOptions.radialBar.hollow.imageOffsetY
            );
            this.size(imgWidth, imgHeight);
          }
        );
        g.add(image);
      }
    }
    return hollowFillID;
  }
  /**
   * @param {Record<string, any>} opts
   */
  getStrokeWidth(opts) {
    const w = this.w;
    return opts.size * (100 - parseInt(w.config.plotOptions.radialBar.hollow.size, 10)) / 100 / (opts.series.length + 1) - this.margin;
  }
  /**
   * @param {Event} e
   */
  onBarLabelClick(e) {
    var _a;
    const target = (
      /** @type {Element} */
      e.target
    );
    const seriesIndex = parseInt((_a = target.getAttribute("rel")) != null ? _a : "", 10) - 1;
    const legendClick = this.barLabels.onClick;
    const w = this.w;
    if (legendClick) {
      legendClick(w.seriesData.seriesNames[seriesIndex], { w, seriesIndex });
    }
  }
}
class RangeBar extends Bar {
  /**
   * @param {any[]} series
   * @param {number} seriesIndex
   */
  draw(series, seriesIndex) {
    var _a, _b, _c, _d, _e2, _f;
    const w = this.w;
    const graphics = new Graphics(this.w);
    this.rangeBarOptions = this.w.config.plotOptions.rangeBar;
    this.series = series;
    this.seriesRangeStart = w.rangeData.seriesRangeStart;
    this.seriesRangeEnd = w.rangeData.seriesRangeEnd;
    this.barHelpers.initVariables(series, seriesIndex);
    const ret = graphics.group({
      class: "apexcharts-rangebar-series apexcharts-plot-series"
    });
    for (let i = 0; i < series.length; i++) {
      let x, y;
      const realIndex = w.globals.comboCharts ? (
        /** @type {any} */
        seriesIndex[i]
      ) : i;
      const { columnGroupIndex } = this.barHelpers.getGroupIndex(realIndex);
      const elSeries = graphics.group({
        class: `apexcharts-series`,
        seriesName: Utils.escapeString(w.seriesData.seriesNames[realIndex]),
        rel: i + 1,
        "data:realIndex": realIndex
      });
      Series.addCollapsedClassToSeries(this.w, elSeries, realIndex);
      if (series[i].length > 0) {
        this.visibleI = this.visibleI + 1;
      }
      const translationsIndex = this.setSeriesAxis(realIndex);
      if (this.isHorizontal && w.labelData.timescaleLabels.length) {
        this.isReversed = false;
      }
      const initPositions = this.barHelpers.initialPositions(realIndex);
      const {
        y: initY,
        zeroW,
        // zeroW is the baseline where 0 meets x axis
        x: initX,
        zeroH
        // zeroH is the baseline where 0 meets y axis
      } = initPositions;
      const yDivision = (_a = initPositions.yDivision) != null ? _a : 0;
      const xDivision = (_b = initPositions.xDivision) != null ? _b : 0;
      y = initY;
      x = initX;
      const elDataLabelsWrap = graphics.group({
        class: "apexcharts-datalabels",
        "data:realIndex": realIndex
      });
      const elGoalsMarkers = graphics.group({
        class: "apexcharts-rangebar-goals-markers"
      });
      const data = (
        /** @type {any} */
        w.config.series[realIndex].data
      );
      for (let j2 = 0; j2 < w.globals.dataPoints; j2++) {
        const strokeWidth = this.barHelpers.getStrokeWidth(i, j2, realIndex);
        let barWidth = (_c = initPositions.barWidth) != null ? _c : 0;
        let barHeight = (_d = initPositions.barHeight) != null ? _d : 0;
        const y1 = this.seriesRangeStart[realIndex][j2];
        const y2 = this.seriesRangeEnd[realIndex][j2];
        let paths = (
          /** @type {any} */
          null
        );
        let barXPosition = null;
        let barYPosition = null;
        const params = { x, y, strokeWidth, elSeries };
        let seriesLen = this.seriesLen;
        if (w.config.plotOptions.bar.rangeBarGroupRows) {
          seriesLen = 1;
        }
        if (typeof (data == null ? void 0 : data[j2]) === "undefined") {
          break;
        }
        if (this.isHorizontal) {
          barYPosition = y + barHeight * /** @type {any} */
          this.visibleI;
          const srty = (yDivision - barHeight * seriesLen) / 2;
          if (((_e2 = data[j2]) == null ? void 0 : _e2.x) != null) {
            const positions = this.detectOverlappingBars({
              i: realIndex,
              j: j2,
              barYPosition,
              srty,
              barHeight,
              yDivision,
              initPositions
            });
            barHeight = positions.barHeight;
            barYPosition = positions.barYPosition;
          }
          paths = this.drawRangeBarPaths(__spreadValues({
            indexes: { i, j: j2, realIndex },
            barHeight,
            barYPosition,
            zeroW,
            yDivision,
            y1,
            y2
          }, params));
          barWidth = paths.barWidth;
        } else {
          if (w.axisFlags.isXNumeric) {
            x = (w.seriesData.seriesX[realIndex][j2] - w.globals.minX) / this.xRatio - barWidth / 2;
          }
          barXPosition = x + barWidth * /** @type {any} */
          this.visibleI;
          const srtx = (xDivision - barWidth * seriesLen) / 2;
          if (((_f = data[j2]) == null ? void 0 : _f.x) != null) {
            const positions = this.detectOverlappingBars({
              i: realIndex,
              j: j2,
              barXPosition,
              srtx,
              barWidth,
              xDivision,
              initPositions
            });
            barWidth = positions.barWidth;
            barXPosition = positions.barXPosition;
          }
          paths = this.drawRangeColumnPaths(__spreadValues({
            indexes: { i, j: j2, realIndex, translationsIndex },
            barWidth,
            barXPosition,
            zeroH,
            xDivision
          }, params));
          barHeight = paths.barHeight;
          barXPosition = paths.barXPosition;
        }
        const barGoalLine = this.barHelpers.drawGoalLine({
          barXPosition,
          barYPosition,
          goalX: paths.goalX,
          goalY: paths.goalY,
          barHeight,
          barWidth
        });
        if (barGoalLine) {
          elGoalsMarkers.add(barGoalLine);
        }
        y = paths.y;
        x = paths.x;
        const pathFill = this.barHelpers.getPathFillColor(
          series,
          i,
          j2,
          realIndex
        );
        this.renderSeries({
          realIndex,
          pathFill: pathFill.color,
          lineFill: pathFill.useRangeColor ? pathFill.color : w.globals.stroke.colors[realIndex],
          j: j2,
          i,
          x,
          y,
          y1,
          y2,
          pathFrom: paths.pathFrom,
          pathTo: paths.pathTo,
          strokeWidth,
          elSeries,
          series,
          barHeight,
          barWidth,
          barXPosition,
          barYPosition,
          columnGroupIndex,
          elDataLabelsWrap,
          elGoalsMarkers,
          visibleSeries: this.visibleI,
          type: "rangebar"
        });
      }
      if (w.globals.previousPaths.length > 0) {
        renderBarExitGhosts({
          w,
          elSeries,
          record: this._prevRecord(realIndex),
          newKeys: this._keys(realIndex),
          isHorizontal: this.isHorizontal,
          speed: w.config.chart.animations.dynamicAnimation.speed
        });
      }
      ret.add(elSeries);
    }
    return ret;
  }
  /** @param {{ i?: any, j?: any, barYPosition?: any, barXPosition?: any, srty?: any, srtx?: any, barHeight?: any, barWidth?: any, yDivision?: any, xDivision?: any, initPositions?: any }} opts */
  detectOverlappingBars({
    i,
    j: j2,
    barYPosition,
    barXPosition,
    srty,
    srtx,
    barHeight,
    barWidth,
    yDivision,
    xDivision,
    initPositions
  }) {
    var _a, _b, _c, _d;
    const w = this.w;
    let overlaps = [];
    const rangeName = (_b = (_a = w.globals.seriesRangeName) == null ? void 0 : _a[i]) == null ? void 0 : _b[j2];
    const x = (
      /** @type {Record<string,any>} */
      (_d = (_c = w.config.series[i].data) == null ? void 0 : _c[j2]) == null ? void 0 : _d.x
    );
    const labelX = Array.isArray(x) ? x.join(" ") : x;
    const self = (
      /** @type {any} */
      this
    );
    self._rowKeys || (self._rowKeys = w.labelData.labels.map(
      (l) => Array.isArray(l) ? l.join(" ") : l
    ));
    const rowIndex = self._rowKeys.indexOf(labelX);
    const overlappedIndex = w.config.plotOptions.bar.rangeBarOverlap ? -1 : w.rangeData.seriesRange[i].findIndex(
      (tx) => {
        var _a2;
        return tx.x === labelX && ((_a2 = tx.overlaps) == null ? void 0 : _a2.size) > 0;
      }
    );
    if (this.isHorizontal) {
      if (w.config.plotOptions.bar.rangeBarGroupRows) {
        barYPosition = srty + yDivision * rowIndex;
      } else {
        barYPosition = srty + barHeight * this.visibleI + yDivision * rowIndex;
      }
      if (overlappedIndex > -1) {
        overlaps = Array.from(
          /** @type {any} */
          w.rangeData.seriesRange[i][overlappedIndex].overlaps
        );
        if (overlaps.indexOf(rangeName) > -1) {
          barHeight = initPositions.barHeight / overlaps.length;
          barYPosition += barHeight * overlaps.indexOf(rangeName);
        }
      }
    } else {
      if (rowIndex > -1 && !w.axisFlags.isXNumeric) {
        if (w.config.plotOptions.bar.rangeBarGroupRows) {
          barXPosition = srtx + xDivision * rowIndex;
        } else {
          barXPosition = srtx + barWidth * this.visibleI + xDivision * rowIndex;
        }
      }
      if (overlappedIndex > -1) {
        overlaps = Array.from(
          /** @type {any} */
          w.rangeData.seriesRange[i][overlappedIndex].overlaps
        );
        if (overlaps.indexOf(rangeName) > -1) {
          barWidth = initPositions.barWidth / overlaps.length;
          barXPosition += barWidth * overlaps.indexOf(rangeName);
        }
      }
    }
    return {
      barYPosition,
      barXPosition,
      barHeight,
      barWidth
    };
  }
  /** @param {{indexes: any, x: any, xDivision: any, barWidth: any, barXPosition: any, zeroH: any}} opts */
  drawRangeColumnPaths({
    indexes: indexes2,
    x,
    xDivision,
    barWidth,
    barXPosition,
    zeroH
  }) {
    var _a, _b;
    const w = this.w;
    const { i, j: j2, realIndex, translationsIndex } = indexes2;
    const yRatio = this.yRatio[translationsIndex] * (this.isReversed ? -1 : 1);
    const range = this.getRangeValue(realIndex, j2);
    let y1 = Math.min(range.start, range.end);
    let y2 = Math.max(range.start, range.end);
    const hasValue = !(typeof /** @type {any} */
    ((_a = this.series[i]) == null ? void 0 : _a[j2]) === "undefined" || /** @type {any} */
    ((_b = this.series[i]) == null ? void 0 : _b[j2]) === null);
    if (!hasValue) {
      y1 = y2 = zeroH;
    } else {
      y1 = zeroH - y1 / yRatio;
      y2 = zeroH - y2 / yRatio;
    }
    const barHeight = Math.abs(y2 - y1);
    const paths = this.barHelpers.getColumnPaths({
      barXPosition,
      barWidth,
      y1,
      y2,
      strokeWidth: this.strokeWidth,
      series: this.seriesRangeEnd,
      realIndex,
      i: realIndex,
      j: j2,
      w
    });
    if (hasValue) {
      const box = paths.drawnBox;
      const endIsUpper = range.end >= range.start;
      this.recordColumnGeometry(realIndex, j2, {
        slotStart: box.x1,
        slotEnd: box.x2,
        // `drawnBox.y1` is the lower VALUE's edge, so which of the two is the
        // level this bar left behind depends on which way it stepped.
        levelStart: endIsUpper ? box.y1 : box.y2,
        levelEnd: endIsUpper ? box.y2 : box.y1,
        horizontal: false
      });
    }
    if (!w.axisFlags.isXNumeric) {
      x = x + xDivision;
    } else {
      const xForNumericXAxis = this.getBarXForNumericXAxis({
        x,
        j: j2,
        realIndex,
        barWidth
      });
      x = xForNumericXAxis.x;
      barXPosition = xForNumericXAxis.barXPosition;
    }
    return {
      pathTo: paths.pathTo,
      pathFrom: paths.pathFrom,
      barHeight,
      x,
      y: range.start < 0 && range.end < 0 ? y1 : y2,
      goalY: this.barHelpers.getGoalValues(
        "y",
        /** @type {any} */
        null,
        zeroH,
        realIndex,
        j2,
        translationsIndex
      ),
      barXPosition
    };
  }
  /**
   * Timeline datums key by their own row, not by the j-th label: a row can
   * hold several bars, so labels[j] names some other datum's row.
   * @param {number} realIndex
   * @returns {string[]}
   */
  _keys(realIndex) {
    const c = (
      /** @type {any} */
      this._keyCache || (this._keyCache = {})
    );
    const data = (
      /** @type {any} */
      this.w.config.series[realIndex].data
    );
    return c[realIndex] || (c[realIndex] = uniquifyKeys(
      (data || []).map(
        (d, j2) => {
          var _a;
          return "c:" + ((_a = d == null ? void 0 : d.x) != null ? _a : j2);
        }
      )
    ));
  }
  /**
   * @param {number} val
   */
  preventBarOverflow(val) {
    const w = this.w;
    if (val < 0) {
      val = 0;
    }
    if (val > w.layout.gridWidth) {
      val = w.layout.gridWidth;
    }
    return val;
  }
  /** @param {{indexes: any, y: any, y1: any, y2: any, yDivision: any, barHeight: any, barYPosition: any, zeroW: any}} opts */
  drawRangeBarPaths({
    indexes: indexes2,
    y,
    y1,
    y2,
    yDivision,
    barHeight,
    barYPosition,
    zeroW
  }) {
    const w = this.w;
    const { realIndex, j: j2 } = indexes2;
    const ratio = this.invertedYRatio * (this.isReversed ? -1 : 1);
    const x1 = this.preventBarOverflow(zeroW + y1 / ratio);
    const x2 = this.preventBarOverflow(zeroW + y2 / ratio);
    const range = this.getRangeValue(realIndex, j2);
    const barWidth = Math.abs(x2 - x1);
    const paths = this.barHelpers.getBarpaths({
      barYPosition,
      barHeight,
      x1,
      x2,
      strokeWidth: this.strokeWidth,
      series: this.seriesRangeEnd,
      i: realIndex,
      realIndex,
      j: j2,
      w
    });
    if (range.start != null && range.end != null) {
      const box = paths.drawnBox;
      this.recordColumnGeometry(realIndex, j2, {
        slotStart: box.y1,
        slotEnd: box.y2,
        levelStart: box.x1,
        levelEnd: box.x2,
        horizontal: true
      });
    }
    if (!w.axisFlags.isXNumeric) {
      y = y + yDivision;
    }
    return {
      pathTo: paths.pathTo,
      pathFrom: paths.pathFrom,
      barWidth,
      x: range.start < 0 && range.end < 0 ? x1 : x2,
      goalX: this.barHelpers.getGoalValues(
        "x",
        zeroW,
        /** @type {any} */
        null,
        realIndex,
        j2,
        0
      ),
      y
    };
  }
  /**
   * Record the px box this bar was actually drawn in, for a consumer that has
   * to line something up with it.
   *
   * Only the waterfall connector layer asks (the sink is put on the state by
   * the waterfall transform, and is null for every other chart), and it asks
   * because re-deriving slot geometry from the axis is precisely how the
   * brush<->bar mapping kept drifting half a bar sideways: see the three facts
   * in `AxisMapping`. Reading back what the renderer committed to cannot drift.
   *
   * `slotStart`/`slotEnd` bound the bar along the CATEGORY axis and
   * `levelStart`/`levelEnd` are the px of its two value bounds, so one shape
   * describes both orientations.
   *
   * @param {number} realIndex
   * @param {number} j
   * @param {{slotStart: number, slotEnd: number, levelStart: number, levelEnd: number, horizontal: boolean}} rec
   */
  recordColumnGeometry(realIndex, j2, rec) {
    const sink = this.w.waterfallData && this.w.waterfallData.geometry;
    if (!sink) return;
    if (!isFinite(rec.slotStart) || !isFinite(rec.levelEnd)) return;
    if (!sink[realIndex]) sink[realIndex] = [];
    sink[realIndex][j2] = rec;
  }
  /**
   * @param {number} i
   * @param {number} j
   */
  getRangeValue(i, j2) {
    const w = this.w;
    return {
      start: w.rangeData.seriesRangeStart[i][j2],
      end: w.rangeData.seriesRangeEnd[i][j2]
    };
  }
}
function normalize(data, area) {
  let sum = 0;
  for (let i = 0; i < data.length; i++) {
    sum += data[i];
  }
  const multiplier = area / sum;
  const result = new Array(data.length);
  for (let i = 0; i < data.length; i++) {
    result[i] = data[i] * multiplier;
  }
  return result;
}
function calculateRatio(rowMin, rowMax, rowSum, length) {
  const lengthSq = length * length;
  const sumSq = rowSum * rowSum;
  return Math.max(
    lengthSq * rowMax / sumSq,
    sumSq / (lengthSq * rowMin)
  );
}
function improvesRatio(rowLen, rowMin, rowMax, rowSum, nextNode, length) {
  if (rowLen === 0) return true;
  const currentRatio = calculateRatio(rowMin, rowMax, rowSum, length);
  const newRatio = calculateRatio(
    Math.min(rowMin, nextNode),
    Math.max(rowMax, nextNode),
    rowSum + nextNode,
    length
  );
  return currentRatio >= newRatio;
}
function emitCoordinates(coords, row, rowLen, rowSum, xoffset, yoffset, width, height) {
  if (width >= height) {
    const areaWidth = rowSum / height;
    let subY = yoffset;
    for (let i = 0; i < rowLen; i++) {
      const h = row[i] / areaWidth;
      coords.push([xoffset, subY, xoffset + areaWidth, subY + h]);
      subY += h;
    }
  } else {
    const areaHeight = rowSum / width;
    let subX = xoffset;
    for (let i = 0; i < rowLen; i++) {
      const w = row[i] / areaHeight;
      coords.push([subX, yoffset, subX + w, yoffset + areaHeight]);
      subX += w;
    }
  }
}
function squarify(data, xoffset, yoffset, width, height) {
  const coords = [];
  const n = data.length;
  if (n === 0) return coords;
  const row = new Array(n);
  let rowLen = 0;
  let rowSum = 0;
  let rowMin = Infinity;
  let rowMax = -Infinity;
  let i = 0;
  while (i < n) {
    const length = Math.min(width, height);
    const val = data[i];
    if (improvesRatio(rowLen, rowMin, rowMax, rowSum, val, length)) {
      row[rowLen] = val;
      rowLen++;
      rowSum += val;
      if (val < rowMin) rowMin = val;
      if (val > rowMax) rowMax = val;
      i++;
    } else {
      emitCoordinates(coords, row, rowLen, rowSum, xoffset, yoffset, width, height);
      if (width >= height) {
        const areaWidth = rowSum / height;
        xoffset += areaWidth;
        width -= areaWidth;
      } else {
        const areaHeight = rowSum / width;
        yoffset += areaHeight;
        height -= areaHeight;
      }
      rowLen = 0;
      rowSum = 0;
      rowMin = Infinity;
      rowMax = -Infinity;
    }
  }
  if (rowLen > 0) {
    emitCoordinates(coords, row, rowLen, rowSum, xoffset, yoffset, width, height);
  }
  return coords;
}
function computeArea(node) {
  const kids = node.children;
  if (kids && kids.length) {
    let s = 0;
    for (let i = 0; i < kids.length; i++) {
      s += computeArea(kids[i]);
    }
    node._area = s;
    return s;
  }
  const v = Number(node.value);
  const a = isNaN(v) ? 0 : Math.abs(v);
  node._area = a;
  return a;
}
function layoutLevel(nodes, xoffset, yoffset, width, height, depth, padding, header) {
  const n = nodes.length;
  if (n === 0 || width <= 0 || height <= 0) return;
  const areas = new Array(n);
  let total = 0;
  for (let i = 0; i < n; i++) {
    areas[i] = nodes[i]._area;
    total += areas[i];
  }
  if (total <= 0) return;
  const rects = squarify(
    normalize(areas, width * height),
    xoffset,
    yoffset,
    width,
    height
  );
  for (let i = 0; i < n; i++) {
    const node = nodes[i];
    const r = rects[i];
    if (!r) continue;
    node.rect = r;
    node.depth = depth;
    const kids = node.children;
    if (!kids || !kids.length) continue;
    const rw = r[2] - r[0];
    const rh = r[3] - r[1];
    let pad = Math.max(0, padding(node, depth, rw, rh) || 0);
    if (pad * 2 >= rw || pad * 2 >= rh) pad = 0;
    let head = Math.max(0, header(node, depth, rw, rh) || 0);
    if (head > 0 && rh - pad * 2 - head < head) head = 0;
    node.headerHeight = head;
    layoutLevel(
      kids,
      r[0] + pad,
      r[1] + head + pad,
      rw - pad * 2,
      rh - head - pad * 2,
      depth + 1,
      padding,
      header
    );
  }
}
function generateNested(nodes, width, height, opts = {}) {
  if (!Array.isArray(nodes) || nodes.length === 0) return nodes || [];
  const padding = opts.padding || (() => 0);
  const header = opts.header || (() => 0);
  for (let i = 0; i < nodes.length; i++) computeArea(nodes[i]);
  layoutLevel(nodes, 0, 0, width, height, 0, padding, header);
  return nodes;
}
const TreemapSquared = { generateNested };
function drilldownById(w, id) {
  const dd = w.config.drilldown;
  const list = dd && Array.isArray(dd.series) ? dd.series : [];
  return list.find((s) => s && s.id === id);
}
function segment(name, seen) {
  var _a;
  const n = String(name).replace(/\//g, "%2F");
  const o = ((_a = seen.get(n)) != null ? _a : -1) + 1;
  seen.set(n, o);
  return `${o}:${n}`;
}
function toNode(w, d, i, paletteFromParent, parentKey, seenIds = null, opts = {}, seen = /* @__PURE__ */ new Map()) {
  var _a, _b, _c;
  const isObj = d && typeof d === "object";
  const name = isObj ? (_b = (_a = d.x) != null ? _a : d.name) != null ? _b : "" : "";
  const raw = isObj ? (_c = d.y) != null ? _c : d.value : d;
  const value = raw == null || raw === "" ? NaN : Number(raw);
  const node = {
    name: String(name),
    value: isNaN(value) ? null : value,
    color: isObj && d.color ? d.color : void 0,
    _key: `${parentKey}/${segment(name, seen)}`
  };
  if (paletteFromParent && !node.color) {
    node.color = paletteFromParent[i % paletteFromParent.length];
  }
  if (opts.keepDatum) node._datum = d;
  const kids = /* @__PURE__ */ new Map();
  if (isObj && Array.isArray(d.children) && d.children.length) {
    node.children = d.children.map(
      (c, j2) => toNode(w, c, j2, null, node._key, seenIds, opts, kids)
    );
  } else if (isObj && d.drilldown != null && opts.expandDrilldown !== false) {
    const visited = seenIds || /* @__PURE__ */ new Set();
    if (!visited.has(d.drilldown)) {
      const dd = drilldownById(w, d.drilldown);
      if (dd && Array.isArray(dd.data) && dd.data.length) {
        const nextSeen = new Set(visited);
        nextSeen.add(d.drilldown);
        const palette = Array.isArray(dd.colors) ? dd.colors : null;
        node.children = dd.data.map(
          (c, j2) => toNode(w, c, j2, palette, node._key, nextSeen, opts, kids)
        );
      }
    }
  }
  return node;
}
function buildSeriesRoots(w, series, opts = {}) {
  const cfgSeries = (
    /** @type {any} */
    series || w.config.series
  );
  if (!Array.isArray(cfgSeries)) return [];
  const seen = /* @__PURE__ */ new Map();
  return cfgSeries.map((s, i) => {
    var _a, _b;
    const data = s && Array.isArray(s.data) ? s.data : [];
    const key = segment((_a = s == null ? void 0 : s.name) != null ? _a : "", seen);
    const kids = /* @__PURE__ */ new Map();
    const root = {
      name: String((_b = s == null ? void 0 : s.name) != null ? _b : ""),
      value: null,
      color: (s == null ? void 0 : s.color) || void 0,
      _key: key,
      _seriesIndex: i,
      children: data.map(
        (d, j2) => toNode(w, d, j2, null, key, null, opts, kids)
      )
    };
    return root;
  });
}
function fillValues(node) {
  if (node.children && node.children.length) {
    node.children.forEach((c) => fillValues(c));
    if (node.value == null || isNaN(node.value)) {
      node.value = node.children.reduce(
        (s, c) => s + Math.max(0, c.value || 0),
        0
      );
    }
  }
  if (node.value == null || isNaN(node.value)) node.value = 0;
}
function hasNesting(series, opts = {}) {
  if (!Array.isArray(series)) return false;
  const countDrilldown = opts.drilldown !== false;
  for (let i = 0; i < series.length; i++) {
    const data = series[i] && series[i].data;
    if (!Array.isArray(data)) continue;
    for (let j2 = 0; j2 < data.length; j2++) {
      const d = data[j2];
      if (!d || typeof d !== "object") continue;
      if (Array.isArray(d.children) && d.children.length) return true;
      if (countDrilldown && d.drilldown != null) return true;
    }
  }
  return false;
}
function morphKey(key) {
  if (typeof key !== "string") return "";
  const i = key.indexOf("/");
  return i === -1 ? "" : key.slice(i);
}
function drilldownAsLevels(w) {
  var _a, _b, _c, _d;
  return !!((_d = (_c = (_b = (_a = w == null ? void 0 : w.config) == null ? void 0 : _a.plotOptions) == null ? void 0 : _b.treemap) == null ? void 0 : _c.nested) == null ? void 0 : _d.drilldownAsLevels);
}
function isNestedTreemap(w, series) {
  var _a, _b, _c;
  const nestedCfg = (_c = (_b = (_a = w == null ? void 0 : w.config) == null ? void 0 : _a.plotOptions) == null ? void 0 : _b.treemap) == null ? void 0 : _c.nested;
  if (nestedCfg && nestedCfg.enabled === false) return false;
  return hasNesting(series, { drilldown: drilldownAsLevels(w) });
}
function annotate(roots) {
  const leaves = [];
  let maxDepth = 0;
  roots.forEach((root, si) => {
    const seriesLeaves = [];
    const walk = (node, depth, parent) => {
      node._parent = parent;
      node._depth = depth;
      node._si = si;
      node._leaf = !(node.children && node.children.length);
      if (depth > maxDepth) maxDepth = depth;
      if (node._leaf) {
        node._di = seriesLeaves.length;
        seriesLeaves.push(node);
      } else {
        node._di = -1;
        node.children.forEach(
          (c) => walk(c, depth + 1, node)
        );
      }
    };
    walk(root, 0, null);
    leaves.push(seriesLeaves);
  });
  return { leaves, maxDepth };
}
function leafRow(node) {
  const d = node._datum;
  if (d && typeof d === "object") {
    const row = __spreadProps(__spreadValues({}, d), { x: node.name, y: node.value });
    delete row.children;
    return row;
  }
  return { x: node.name, y: node.value };
}
function resolveTreemapTree(w, series) {
  const roots = buildSeriesRoots(w, series, {
    keepDatum: true,
    expandDrilldown: drilldownAsLevels(w)
  });
  roots.forEach(fillValues);
  const { leaves, maxDepth } = annotate(roots);
  const leafSeries = series.map((s, i) => __spreadProps(__spreadValues({}, s), {
    data: (leaves[i] || []).map(leafRow)
  }));
  return { roots, leafSeries, maxDepth };
}
function getTreemapRoots(w) {
  const stashed = w.globals.treemapRoots;
  if (stashed && stashed.length) {
    return {
      roots: stashed,
      maxDepth: w.globals.treemapMaxDepth || 1
    };
  }
  const roots = buildSeriesRoots(w, w.config.series, {
    keepDatum: true,
    expandDrilldown: false
  });
  roots.forEach(fillValues);
  const { maxDepth } = annotate(roots);
  return { roots, maxDepth };
}
const BREADCRUMB_HEIGHT = 18;
function breadcrumbConfig(w, localCfg) {
  const shared = w.config.drilldown && w.config.drilldown.breadcrumb || {};
  return Object.assign(
    {
      show: true,
      position: "top-left",
      separator: " / ",
      rootLabel: "All",
      offsetX: 0,
      offsetY: 0,
      formatter: void 0
    },
    shared,
    localCfg
  );
}
const XHTML = "http://www.w3.org/1999/xhtml";
function avoidChromeOverlap(w, nav) {
  const chrome = (
    /** @type {Element[]} */
    [".apexcharts-title-text", ".apexcharts-subtitle-text"].map((s) => w.dom.baseEl.querySelector(s)).filter((el) => el !== null)
  );
  if (!chrome.length) return;
  const wrapTop = w.dom.elWrap.getBoundingClientRect().top;
  for (let pass = 0; pass < chrome.length + 1; pass++) {
    const nr = nav.getBoundingClientRect();
    const hit = chrome.find((el) => {
      const r = el.getBoundingClientRect();
      return nr.left < r.right && nr.right > r.left && nr.top < r.bottom && nr.bottom > r.top;
    });
    if (!hit) break;
    nav.style.top = `${hit.getBoundingClientRect().bottom - wrapTop + 4}px`;
  }
}
function clearBreadcrumb(w) {
  const elWrap = w.dom.elWrap;
  if (!elWrap) return;
  const existing = elWrap.querySelector(".apexcharts-breadcrumb");
  if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
}
function renderBreadcrumb(w, opts) {
  if (!Environment.isBrowser()) return null;
  const elWrap = w.dom.elWrap;
  if (!elWrap) return null;
  clearBreadcrumb(w);
  const cfg = opts.config || breadcrumbConfig(w);
  if (cfg.show === false) return null;
  const crumbs = opts.crumbs || [];
  if (crumbs.length < 2) return null;
  const nav = BrowserAPIs.createElementNS(XHTML, "nav");
  nav.setAttribute("class", "apexcharts-breadcrumb");
  nav.setAttribute("aria-label", opts.ariaLabel || "Breadcrumb");
  positionBreadcrumb(nav, cfg);
  if (opts.compact) {
    nav.style.fontSize = "11px";
    nav.style.padding = "0 2px";
  }
  const separator = cfg.separator != null ? cfg.separator : " / ";
  crumbs.forEach((crumb, i) => {
    var _a;
    if (i > 0) {
      const sep = BrowserAPIs.createElementNS(XHTML, "span");
      sep.setAttribute("class", "apexcharts-breadcrumb-separator");
      sep.setAttribute("aria-hidden", "true");
      sep.textContent = separator;
      nav.appendChild(sep);
    }
    let label = i === 0 ? (_a = cfg.rootLabel) != null ? _a : "All" : crumb.label;
    if (typeof cfg.formatter === "function") {
      label = cfg.formatter(label, {
        index: i,
        depth: crumbs.length - 1,
        data: crumb.data
      });
    }
    if (i === crumbs.length - 1) {
      const cur = BrowserAPIs.createElementNS(XHTML, "span");
      cur.setAttribute(
        "class",
        "apexcharts-breadcrumb-item apexcharts-breadcrumb-current"
      );
      cur.setAttribute("aria-current", "page");
      cur.textContent = String(label);
      nav.appendChild(cur);
      return;
    }
    const btn = (
      /** @type {HTMLButtonElement} */
      BrowserAPIs.createElementNS(XHTML, "button")
    );
    btn.setAttribute("type", "button");
    btn.setAttribute("class", "apexcharts-breadcrumb-item");
    if (i === 0) {
      const arrow = BrowserAPIs.createElementNS(XHTML, "span");
      arrow.setAttribute("class", "apexcharts-breadcrumb-arrow");
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "←";
      btn.appendChild(arrow);
    }
    const text = BrowserAPIs.createElementNS(XHTML, "span");
    text.setAttribute("class", "apexcharts-breadcrumb-label");
    text.textContent = String(label);
    btn.appendChild(text);
    btn.addEventListener("click", (e) => opts.onNavigate(i, crumb, e));
    nav.appendChild(btn);
  });
  elWrap.appendChild(nav);
  return nav;
}
function positionBreadcrumb(nav, cfg) {
  const ox = cfg.offsetX || 0;
  const oy = cfg.offsetY || 0;
  nav.style.position = "absolute";
  nav.style.top = oy + "px";
  if (cfg.position === "top-right") {
    nav.style.right = -ox + 3 + "px";
  } else {
    nav.style.left = ox + "px";
  }
}
const areaOf = (r) => (r[2] - r[0]) * (r[3] - r[1]);
const isPlainColor = (c) => typeof c === "string" && /^(#|rgb)/i.test(c);
function withFills(from, to, fillWas, fillNow) {
  if (isPlainColor(fillWas) && isPlainColor(fillNow) && fillWas !== fillNow) {
    return [
      __spreadProps(__spreadValues({}, from), { fill: fillWas }),
      __spreadProps(__spreadValues({}, to), { fill: fillNow })
    ];
  }
  return [from, to];
}
const showsParents = (w) => {
  var _a;
  const show = w.config.plotOptions.treemap.parents.show;
  return show === true || show !== false && !!((_a = w.globals.treemapRoots) == null ? void 0 : _a.length);
};
const headerLook = (el) => Series.treemapHeaderLook(el);
class TreemapChart {
  /**
   * @param {import('../types/internal').ChartStateW} w
   * @param {import('../types/internal').ChartContext} ctx
   */
  constructor(w, ctx) {
    this.ctx = ctx;
    this.w = w;
    this.strokeWidth = this.w.config.stroke.width;
    this.helpers = new TreemapHelpers(w, ctx);
    this.dynamicAnim = this.w.config.chart.animations.dynamicAnimation;
    this.labels = [];
    this.roots = [];
    this.drawn = [];
    this.showParents = false;
    this.scale = null;
    this._levelCache = null;
    this._total = null;
    this._avgLabelSize = null;
    this._tooltipEl = null;
    this._morphLeafIndex = 0;
    this.camera = null;
  }
  draw() {
    var _a, _b;
    const w = this.w;
    const graphics = new Graphics(this.w, this.ctx);
    const fill = new Fill(this.w);
    const ret = graphics.group({
      class: "apexcharts-treemap"
    });
    if (w.globals.noData) return ret;
    this.negRange = this.helpers.checkColorRange();
    w.config.series.forEach((s, i) => {
      if (!Array.isArray(this.labels[i])) this.labels[i] = [];
      s.data.forEach((l) => {
        this.labels[i].push(l.x);
      });
    });
    const tree = getTreemapRoots(w);
    this.roots = tree.roots;
    this.scale = buildContinuousScale(w);
    const drawn = tree.roots.length === 1 ? tree.roots[0].children || [] : tree.roots;
    this.drawn = drawn;
    this.showParents = showsParents(w);
    const focus = this._resolveFocus(drawn);
    const layoutRoots = focus ? [focus] : drawn;
    TreemapSquared.generateNested(
      layoutRoots,
      w.layout.gridWidth,
      w.layout.gridHeight,
      {
        padding: (node, depth, rw, rh) => this.showParents ? this._levelPadding(depth, rw, rh) : 0,
        header: (node, depth, rw, rh) => this.showParents ? this._levelHeader(node, depth, rw, rh) : 0
      }
    );
    this.camera = this._zoomCamera();
    const hl = (_a = this.ctx.highlightFilter) == null ? void 0 : _a.treemap(this);
    const morphSrc = (_b = this.ctx) == null ? void 0 : _b.morphTypeChange;
    const morphActive = !!morphSrc && typeof morphSrc.isActive === "function" && morphSrc.isActive() && typeof morphSrc.getInitialPathAt === "function";
    this._morphLeafIndex = 0;
    const leavesBySeries = this._leavesBySeries(layoutRoots, w.config.series.length);
    const parentsBySeries = this.showParents ? this._parentsBySeries(layoutRoots, w.config.series.length) : [];
    leavesBySeries.forEach((node, i) => {
      var _a2;
      const elSeries = graphics.group({
        class: `apexcharts-series apexcharts-treemap-series`,
        seriesName: Utils.escapeString(w.seriesData.seriesNames[i]),
        rel: i + 1,
        "data:realIndex": i
      });
      Series.addCollapsedClassToSeries(this.w, elSeries, i);
      graphics.setupEventDelegation(elSeries, ".apexcharts-treemap-rect");
      if (w.config.chart.dropShadow.enabled) {
        const shadow = w.config.chart.dropShadow;
        const filters = new Filters(this.w);
        filters.dropShadow(elSeries, shadow, i);
      }
      const elDataLabelWrap = graphics.group({
        class: "apexcharts-data-labels"
      });
      const bounds = {
        xMin: Infinity,
        yMin: Infinity,
        xMax: -Infinity,
        yMax: -Infinity
      };
      const fromBounds = { xMin: Infinity, yMin: Infinity };
      if (this.showParents) {
        (parentsBySeries[i] || []).forEach((p) => {
          this._drawParent(elSeries, p, i);
        });
      }
      const animCfg = w.config.chart.animations;
      const gradCfg = animCfg.animateGradually;
      const cascadeEnabled = gradCfg && gradCfg.enabled !== false;
      const cascadeDelays = new Array(node.length).fill(0);
      if (cascadeEnabled) {
        const tileCount = node.length || 1;
        const baseDelay = Math.min(
          gradCfg.delay || 0,
          animCfg.speed * 0.5 / tileCount
        );
        const ranked = node.map(
          /** @param {any} leaf @param {number} k */
          (leaf, k) => ({ j: k, area: leaf.rect ? areaOf(leaf.rect) : 0 })
        ).sort(
          /** @param {{j: number, area: number}} a @param {{j: number, area: number}} b */
          (a, b) => b.area - a.area
        );
        ranked.forEach(
          /** @param {{j: number, area: number}} item @param {number} rank */
          (item, rank) => {
            cascadeDelays[item.j] = rank * baseDelay;
          }
        );
      }
      node.forEach((leaf, k) => {
        var _a3;
        const r = leaf.rect;
        if (!r) return;
        const j2 = leaf._di;
        const x1 = r[0];
        const y1 = r[1];
        const x2 = r[2];
        const y2 = r[3];
        if (x2 > x1 && y2 > y1) {
          bounds.xMin = Math.min(bounds.xMin, x1);
          bounds.yMin = Math.min(bounds.yMin, y1);
          bounds.xMax = Math.max(bounds.xMax, x2);
          bounds.yMax = Math.max(bounds.yMax, y2);
        }
        const colorProps = this._leafColor(i, j2);
        const color = colorProps.color;
        let pathFill = fill.fillPath({
          color,
          seriesNumber: i,
          dataPointIndex: j2
        });
        const morphFrom = morphActive ? this._morphSourceForLeaf(leaf) : null;
        const elRect = morphFrom ? graphics.drawPath({
          d: this._tilePath(x1, y1, x2, y2),
          fill: "#fff",
          stroke: w.config.plotOptions.treemap.useFillColorAsStroke ? color : w.globals.stroke.colors[i],
          strokeWidth: this.strokeWidth,
          fillOpacity: 1
        }) : graphics.drawRect(
          x1,
          y1,
          x2 - x1,
          y2 - y1,
          w.config.plotOptions.treemap.borderRadius,
          "#fff",
          1,
          this.strokeWidth,
          w.config.plotOptions.treemap.useFillColorAsStroke ? color : w.globals.stroke.colors[i]
        );
        pathFill = (hl == null ? void 0 : hl(elRect, i, j2, pathFill, leaf)) || pathFill;
        elRect.attr({
          cx: x1,
          cy: y1,
          index: i,
          i,
          j: j2,
          width: x2 - x1,
          height: y2 - y1,
          fill: pathFill
        });
        elRect.node.classList.add("apexcharts-treemap-rect");
        elRect.node.setAttribute("data:key", morphKey(leaf._key));
        let tileTween = null;
        let fromRect = {
          x: x1 + (x2 - x1) / 2,
          y: y1 + (y2 - y1) / 2,
          width: 0,
          height: 0
        };
        const toRect = {
          x: x1,
          y: y1,
          width: x2 - x1,
          height: y2 - y1
        };
        if (morphFrom) {
          this._morphTile(
            elRect,
            morphFrom,
            this._tilePath(x1, y1, x2, y2),
            this.ctx.morphTypeChange.getSpeed(),
            i,
            j2
          );
        } else if (w.config.chart.animations.enabled && !w.globals.dataChanged) {
          if (w.globals.resized) {
            w.globals.animationEnded = true;
          } else {
            tileTween = this.animateTreemap(
              elRect,
              fromRect,
              toRect,
              w.config.chart.animations.speed,
              // Ranked by draw order, not by data index: the cascade is
              // about what is on screen.
              cascadeDelays[k] || 0
            );
          }
        } else if (!w.globals.dataChanged) {
          w.globals.animationEnded = true;
        }
        let labelFrom = null;
        let prevLook = null;
        if (w.globals.dataChanged) {
          let speed = 1;
          if (this.dynamicAnim.enabled && w.globals.shouldAnimate) {
            speed = this.dynamicAnim.speed;
            const prev = (
              /** @type {any} */
              (_a3 = w.globals.previousPaths[i]) == null ? void 0 : _a3[j2]
            );
            const to = __spreadValues({}, toRect);
            if (!(prev == null ? void 0 : prev.rect) && this.camera) {
              fromRect = this.camera.back(toRect);
              labelFrom = {
                x: fromRect.x + fromRect.width / 2,
                y: fromRect.y + fromRect.height / 2
              };
            }
            if (prev == null ? void 0 : prev.rect) {
              fromRect = __spreadValues({}, prev.rect);
              if (fromRect.width > 0 && fromRect.height > 0) {
                fromBounds.xMin = Math.min(fromBounds.xMin, fromRect.x);
                fromBounds.yMin = Math.min(fromBounds.yMin, fromRect.y);
                labelFrom = {
                  x: fromRect.x + fromRect.width / 2,
                  y: fromRect.y + fromRect.height / 2
                };
                prevLook = typeof prev.label === "string" ? prev.label : null;
                if (prev.labelFading && this.camera) prevLook = "";
              }
              const plain = (c) => typeof c === "string" && /^(#|rgb)/i.test(c);
              if (plain(prev.fill) && plain(pathFill) && prev.fill !== pathFill) {
                fromRect.fill = prev.fill;
                to.fill = pathFill;
              }
            }
            tileTween = this.animateTreemap(elRect, fromRect, to, speed);
          } else if (!morphFrom) {
            w.globals.animationEnded = true;
          }
        }
        let fontSize = this.getFontSize(r);
        if (w.config.plotOptions.treemap.dataLabels.format === "truncate") {
          fontSize = parseInt(String(w.config.dataLabels.style.fontSize), 10);
        }
        let dataLabels = null;
        if (w.config.dataLabels.enabled && this._labelCanShow(fontSize, x2 - x1, y2 - y1)) {
          let formattedText = w.config.dataLabels.formatter(this.labels[i][j2], {
            value: w.seriesData.series[i][j2],
            seriesIndex: i,
            dataPointIndex: j2,
            w,
            highlight: leaf.highlight
          });
          if (w.config.plotOptions.treemap.dataLabels.format === "truncate") {
            formattedText = this.truncateLabels(
              String(formattedText),
              fontSize,
              x1,
              y1,
              x2,
              y2
            );
          }
          if (w.seriesData.series[i][j2]) {
            dataLabels = this.helpers.calculateDataLabels({
              text: formattedText,
              x: (x1 + x2) / 2,
              y: (y1 + y2) / 2 + this.strokeWidth / 2 + fontSize / 3,
              i,
              j: j2,
              colorProps,
              fontSize
            });
          }
          if (w.config.dataLabels.enabled && dataLabels) {
            this.rotateToFitLabel(
              dataLabels,
              fontSize,
              formattedText,
              x1,
              y1,
              x2,
              y2
            );
          }
        }
        elSeries.add(elRect);
        if (dataLabels !== null) {
          dataLabels.node.setAttribute("data:key", morphKey(leaf._key));
          elSeries.add(dataLabels);
          if (tileTween) {
            const fade = !labelFrom || prevLook === "" || !!this.camera && prevLook !== null && prevLook !== Series.treemapLabelLook(dataLabels.node);
            this._rideTile(dataLabels.node, labelFrom, x1, y1, x2, y2, tileTween, fade);
          }
        }
      });
      const seriesTitle = w.config.plotOptions.treemap.seriesTitle;
      if (!this.showParents && w.config.series.length > 1 && seriesTitle && seriesTitle.show) {
        const sName = (
          /** @type {Record<string,any>} */
          w.config.series[i].name || ""
        );
        if (sName && bounds.xMin < Infinity && bounds.yMin < Infinity) {
          const {
            offsetX,
            offsetY,
            borderColor,
            borderWidth,
            borderRadius,
            style
          } = seriesTitle;
          const textColor = style.color || w.config.chart.foreColor;
          const padding = {
            left: style.padding.left,
            right: style.padding.right,
            top: style.padding.top,
            bottom: style.padding.bottom
          };
          const textSize = graphics.getTextRects(
            sName,
            style.fontSize,
            style.fontFamily
          );
          const labelRectWidth = textSize.width + padding.left + padding.right;
          const labelRectHeight = textSize.height + padding.top + padding.bottom;
          const labelX = bounds.xMin + (offsetX || 0);
          const labelY = bounds.yMin + (offsetY || 0);
          const elLabelRect = graphics.drawRect(
            labelX,
            labelY,
            labelRectWidth,
            labelRectHeight,
            borderRadius,
            style.background,
            1,
            borderWidth,
            borderColor
          );
          const textX = labelX + padding.left;
          const textY = labelY + padding.top + ((_a2 = textSize == null ? void 0 : textSize.height) != null ? _a2 : 0) * 0.75;
          const elLabelText = graphics.drawText({
            x: textX,
            y: textY,
            text: sName,
            fontSize: style.fontSize,
            fontFamily: style.fontFamily,
            fontWeight: style.fontWeight,
            foreColor: textColor,
            cssClass: style.cssClass || ""
          });
          const dx = fromBounds.xMin - bounds.xMin;
          const dy = fromBounds.yMin - bounds.yMin;
          if (Number.isFinite(dx) && Number.isFinite(dy) && (dx || dy)) {
            const speed = this.dynamicAnim.speed;
            this.animateTreemap(
              elLabelRect,
              { x: labelX + dx, y: labelY + dy },
              { x: labelX, y: labelY },
              speed
            );
            this.animateTreemap(
              elLabelText,
              { x: textX + dx, y: textY + dy },
              { x: textX, y: textY },
              speed
            );
          }
          elSeries.add(elLabelRect);
          elSeries.add(elLabelText);
        }
      }
      elSeries.add(elDataLabelWrap);
      ret.add(elSeries);
    });
    if (this.camera) this._playZoomExit(ret);
    this._renderBreadcrumb();
    return ret;
  }
  // ----------------------------------------------------------------- levels
  /**
   * Per-level config: `plotOptions.treemap.parents` is the base, and
   * `plotOptions.treemap.levels[depth]` overrides it. Depth 0 is the outermost
   * group actually drawn (the series, unless a single series was unwrapped).
   * @param {number} depth
   * @returns {any}
   */
  _levelCfg(depth) {
    if (!this._levelCache) this._levelCache = [];
    if (this._levelCache[depth]) return this._levelCache[depth];
    const tm = this.w.config.plotOptions.treemap;
    const base = tm.parents || {};
    const lvl = (tm.levels || [])[depth] || {};
    const merged = __spreadProps(__spreadValues(__spreadValues({}, base), lvl), {
      header: __spreadProps(__spreadValues(__spreadValues({}, base.header || {}), lvl.header || {}), {
        style: __spreadValues(__spreadValues({}, (base.header || {}).style || {}), (lvl.header || {}).style || {})
      }),
      hover: __spreadValues(__spreadValues({}, base.hover || {}), lvl.hover || {})
    });
    this._levelCache[depth] = merged;
    return merged;
  }
  /**
   * The inset between a parent's edge and its children, at this depth.
   * @param {number} depth
   * @param {number} _rw
   * @param {number} _rh
   * @returns {number}
   */
  _levelPadding(depth, _rw, _rh) {
    const cfg = this._levelCfg(depth);
    return Number(cfg.padding) || 0;
  }
  /**
   * The header strip height at this depth, or 0 when the tile is too small to
   * carry one. The geometry library clamps against its own box; this is the
   * legibility rule, which needs the font size and so lives here.
   * @param {any} node
   * @param {number} depth
   * @param {number} rw
   * @param {number} rh
   * @returns {number}
   */
  _levelHeader(node, depth, rw, rh) {
    const cfg = this._levelCfg(depth);
    const header = cfg.header || {};
    if (header.show === false) return 0;
    const h = Number(header.height);
    if (!Number.isFinite(h) || h <= 0) return 0;
    const minWidth = Number(header.minWidth) || 40;
    if (rw < minWidth) return 0;
    if (rh < h * 2) return 0;
    return h;
  }
  // ------------------------------------------------------------------ nodes
  /**
   * Leaves of the drawn tree, bucketed by the series they came from and kept in
   * depth-first order.
   * @param {any[]} roots
   * @param {number} seriesCount
   * @returns {any[][]}
   */
  _leavesBySeries(roots, seriesCount) {
    const out = new Array(Math.max(1, seriesCount));
    for (let i = 0; i < out.length; i++) out[i] = [];
    const walk = (node) => {
      if (node.children && node.children.length) {
        node.children.forEach(walk);
      } else {
        const si = node._si || 0;
        if (out[si]) out[si].push(node);
      }
    };
    roots.forEach(walk);
    return out;
  }
  /**
   * Non-leaf nodes of the drawn tree, bucketed by series, shallowest first so a
   * container is painted before anything nested inside it.
   * @param {any[]} roots
   * @param {number} seriesCount
   * @returns {any[][]}
   */
  _parentsBySeries(roots, seriesCount) {
    const out = new Array(Math.max(1, seriesCount));
    for (let i = 0; i < out.length; i++) out[i] = [];
    const walk = (node) => {
      if (!node.children || !node.children.length) return;
      const si = node._si || 0;
      if (out[si]) out[si].push(node);
      node.children.forEach(walk);
    };
    roots.forEach(walk);
    out.forEach(
      (list) => list.sort(
        (a, b) => (a.depth || 0) - (b.depth || 0)
      )
    );
    return out;
  }
  // ---------------------------------------------------------------- colours
  /**
   * A leaf's fill.
   *
   * Continuous colour (a datum carrying a second metric) takes over when it is
   * configured, because shading a tile by its own area value is precisely what
   * that mode replaces. Everything else - `colorScale.ranges`, `enableShades`,
   * `distributed`, negative handling - is the path it always was.
   *
   * The shape of the return value matches `Helpers.getShadeColor` so the
   * caller cannot tell the two apart.
   *
   * @param {number} i
   * @param {number} j
   * @returns {any}
   */
  _leafColor(i, j2) {
    const w = this.w;
    if (this.scale) {
      const cv = colorValueOf(w, i, j2);
      if (cv != null) {
        const color = this.scale.at(cv);
        return {
          color,
          // The discrete path has never supplied a label colour, so only the
          // continuous path sets one: a diverging ramp runs right through the
          // middle of the luminance range and a fixed light-or-dark label
          // would be unreadable at one end or the other.
          foreColor: readableOn(color),
          colorProps: { color, foreColor: readableOn(color), percent: 0 }
        };
      }
    }
    return this.helpers.getShadeColor(
      w.config.chart.type,
      i,
      j2,
      this.negRange
    );
  }
  // ---------------------------------------------------------------- parents
  /**
   * Resolved container/header colours for a level. Parent marks are chrome, not
   * data, so they default to a neutral tint of the background rather than to a
   * series colour: with continuous colour on the leaves, a coloured container
   * would read as another data value.
   * @param {number} depth
   * @returns {any}
   */
  _parentChrome(depth) {
    const w = this.w;
    const cfg = this._levelCfg(depth);
    const dark = w.config.theme.mode === "dark";
    const header = cfg.header || {};
    const hstyle = header.style || {};
    const step = Math.min(depth, 3);
    const base = dark ? 255 : 0;
    const rgb = `${base},${base},${base}`;
    return {
      fill: cfg.fill || `rgba(${rgb},${(dark ? 0.04 : 0.03) + step * 0.02})`,
      fillOpacity: cfg.fillOpacity == null ? 1 : cfg.fillOpacity,
      borderColor: cfg.borderColor || `rgba(${rgb},${dark ? 0.18 : 0.14})`,
      borderWidth: cfg.borderWidth == null ? 1 : cfg.borderWidth,
      borderRadius: cfg.borderRadius == null ? w.config.plotOptions.treemap.borderRadius : cfg.borderRadius,
      headerBg: hstyle.background || `rgba(${rgb},${dark ? 0.1 : 0.07})`,
      headerColor: hstyle.color || (dark ? "#e8e8e8" : w.config.chart.foreColor),
      headerFontSize: hstyle.fontSize || "12px",
      headerFontFamily: hstyle.fontFamily || w.config.chart.fontFamily,
      headerFontWeight: hstyle.fontWeight == null ? 600 : hstyle.fontWeight,
      hoverColor: cfg.hover && cfg.hover.color || (dark ? "rgba(255,255,255,0.85)" : "rgba(0,0,0,0.7)"),
      hoverWidth: cfg.hover && cfg.hover.width || 2,
      hoverShow: !(cfg.hover && cfg.hover.show === false)
    };
  }
  /**
   * Draw one parent as a real mark: a container rect, and the header strip the
   * layout already reserved room for.
   *
   * The container is `pointer-events: none` over its interior so the tiles
   * inside it keep receiving hover; only the padding gutter and the header
   * strip belong to the parent.
   *
   * @param {any} elSeries
   * @param {any} node
   * @param {number} i seriesIndex
   */
  _drawParent(elSeries, node, i) {
    var _a, _b, _c, _d;
    const r = node.rect;
    if (!r) return;
    const w = this.w;
    const graphics = new Graphics(this.w, this.ctx);
    const depth = node.depth || 0;
    const cfg = this._levelCfg(depth);
    const chrome = this._parentChrome(depth);
    const x1 = r[0];
    const y1 = r[1];
    const width = r[2] - r[0];
    const height = r[3] - r[1];
    if (width <= 0 || height <= 0) return;
    const elGroup = graphics.group({
      class: "apexcharts-treemap-parent",
      "data:depth": depth,
      "data:name": node.name
    });
    const key = morphKey(node._key);
    const morphFrom = this._morphKeyed() ? this.ctx.morphTypeChange.getInitialPathForKey(key) : null;
    const elRect = morphFrom ? graphics.drawPath({
      d: this._tilePath(x1, y1, x1 + width, y1 + height),
      fill: chrome.fill,
      stroke: chrome.borderColor,
      strokeWidth: chrome.borderWidth,
      fillOpacity: chrome.fillOpacity
    }) : graphics.drawRect(
      x1,
      y1,
      width,
      height,
      chrome.borderRadius,
      chrome.fill,
      chrome.fillOpacity,
      chrome.borderWidth,
      chrome.borderColor
    );
    elRect.node.classList.add("apexcharts-treemap-parent-rect");
    elRect.node.setAttribute("data:key", key);
    elRect.node.setAttribute("data:depth", String(depth));
    if (morphFrom) {
      this._morphTile(
        elRect,
        morphFrom,
        this._tilePath(x1, y1, x1 + width, y1 + height),
        this.ctx.morphTypeChange.getSpeed(),
        i,
        depth
      );
    }
    let prevBox = null;
    let parentTween = null;
    let entering = false;
    const dynamic = w.config.chart.animations.dynamicAnimation;
    if (!morphFrom && w.globals.dataChanged && dynamic.enabled && w.globals.shouldAnimate) {
      const speed = dynamic.speed;
      prevBox = (_b = (_a = w.globals.prevTreemapParents) == null ? void 0 : _a.get(`${i}|${key}`)) != null ? _b : null;
      if (!prevBox && this.camera) {
        prevBox = this.camera.back({ x: x1, y: y1, width, height });
        entering = true;
        const l = w.layout;
        if (prevBox.x < l.gridWidth && prevBox.y < l.gridHeight && prevBox.x + prevBox.width > 0 && prevBox.y + prevBox.height > 0) {
          elGroup.attr({ opacity: 0 }).animate(speed).attr({ opacity: 1 });
        }
      }
      if (prevBox) {
        parentTween = new Animations(w).animateRect(
          elRect,
          ...withFills(
            {
              x: prevBox.x,
              y: prevBox.y,
              width: prevBox.width,
              height: prevBox.height
            },
            { x: x1, y: y1, width, height },
            prevBox.fill,
            elRect.node.getAttribute("fill")
          ),
          speed,
          () => {
          }
        );
      } else {
        elGroup.attr({ opacity: 0 }).animate(speed).attr({ opacity: 1 });
      }
    }
    elGroup.add(elRect);
    const headerHeight = node.headerHeight || 0;
    let headerText = "";
    if (headerHeight > 0) {
      const header = cfg.header || {};
      const elHeaderRect = graphics.drawRect(
        x1,
        y1,
        width,
        headerHeight,
        0,
        chrome.headerBg,
        1,
        0,
        "transparent"
      );
      elHeaderRect.node.classList.add("apexcharts-treemap-parent-header");
      elGroup.add(elHeaderRect);
      if (prevBox) {
        const was = prevBox.header;
        const now = { x: x1, y: y1, width, height: headerHeight };
        new Animations(w).animateRect(
          elHeaderRect,
          ...withFills(
            was ? { x: was.x, y: was.y, width: was.width, height: was.height } : entering && this.camera ? this.camera.back(now) : { x: prevBox.x, y: prevBox.y, width: prevBox.width, height: 0 },
            now,
            was == null ? void 0 : was.fill,
            elHeaderRect.node.getAttribute("fill")
          ),
          w.config.chart.animations.dynamicAnimation.speed,
          () => {
          }
        );
      }
      let text = String((_c = node.name) != null ? _c : "");
      if (typeof header.formatter === "function") {
        text = String(
          header.formatter(node.name, {
            value: node._area,
            depth,
            seriesIndex: i,
            node,
            w
          })
        );
      } else if (header.showValue) {
        text = `${text}  ${this._formatValue(node._area, node._si)}`;
      }
      headerText = text;
      const offsetX = Number(header.offsetX) || 0;
      const align = header.align || "left";
      const pad = 6;
      const maxWidth = Math.max(0, width - pad * 2 - Math.abs(offsetX));
      const fontSize = parseFloat(String(chrome.headerFontSize)) || 12;
      const clipped = graphics.getTextBasedOnMaxWidth({
        text,
        maxWidth,
        fontSize,
        fontFamily: chrome.headerFontFamily,
        fontWeight: chrome.headerFontWeight
      });
      if (clipped) {
        let tx = x1 + pad + offsetX;
        let anchor = "start";
        if (align === "center") {
          tx = x1 + width / 2 + offsetX;
          anchor = "middle";
        } else if (align === "right") {
          tx = x1 + width - pad + offsetX;
          anchor = "end";
        }
        const elText = graphics.drawText({
          x: tx,
          y: y1 + headerHeight / 2 + fontSize / 3 + (Number(header.offsetY) || 0),
          text: clipped,
          textAnchor: anchor,
          fontSize: chrome.headerFontSize,
          fontFamily: chrome.headerFontFamily,
          fontWeight: chrome.headerFontWeight,
          foreColor: chrome.headerColor,
          cssClass: `apexcharts-treemap-parent-label ${header.style && header.style.cssClass || ""}`
        });
        elText.node.setAttribute("pointer-events", "none");
        elGroup.add(elText);
        if (parentTween && prevBox) {
          const at = (b) => align === "center" ? b.x + b.width / 2 : align === "right" ? b.x + b.width : b.x;
          const was = {
            x: at(prevBox) - at({ x: x1, width }) + (x1 + width / 2),
            y: prevBox.y - y1 + (y1 + height / 2)
          };
          const changed = !!this.camera && !entering && ((_d = prevBox.header) == null ? void 0 : _d.look) !== headerLook(elText.node);
          this._rideTile(
            elText.node,
            was,
            x1,
            y1,
            x1 + width,
            y1 + height,
            parentTween,
            changed
          );
        }
      }
      this._attachParentEvents(elHeaderRect.node, node, chrome, elRect);
      this._makeParentAccessible(
        elHeaderRect.node,
        node,
        chrome,
        elRect,
        headerText
      );
    }
    this._attachParentEvents(elRect.node, node, chrome, elRect);
    elGroup.node.setAttribute("role", "group");
    elGroup.node.setAttribute("aria-label", this._parentLabel(node, headerText));
    elSeries.add(elGroup);
  }
  /**
   * The spoken description of a branch: what it is, how big, and how much of
   * the chart it accounts for.
   *
   * Starts from the header's own rendered text when there is one (before
   * clipping), so the accessible name contains the visible label rather than a
   * differently-formatted number - a formatter that renders "$3.25T" must not
   * be announced as "3246".
   *
   * @param {any} node
   * @param {string} [visibleText] the header text, formatter applied, unclipped
   * @returns {string}
   */
  _parentLabel(node, visibleText) {
    const total = this._drawnTotal();
    const pct = total > 0 ? (node._area / total * 100).toFixed(1) : "0";
    const n = this._countLeaves(node);
    const lead = visibleText && String(visibleText).trim() ? String(visibleText).replace(/\s+/g, " ").trim() : `${node.name}, ${this._formatValue(node._area, node._si)}`;
    return `${lead}, ${n} ${n === 1 ? "item" : "items"}, ${pct}% of total`;
  }
  /**
   * Make a branch reachable and operable from the keyboard.
   *
   * Only the header strip takes focus, and only while click-to-zoom is live: a
   * treemap can hold hundreds of tiles, and making every mark a tab stop would
   * bury the chart's own controls behind a few hundred presses. Tabbing the
   * groups and pressing Enter is the same path the mouse takes, and the
   * breadcrumb is already real buttons, so the way back is reachable too.
   *
   * @param {any} el
   * @param {any} node
   * @param {any} chrome
   * @param {any} elRect
   * @param {string} [visibleText] the header's rendered text, unclipped
   */
  _makeParentAccessible(el, node, chrome, elRect, visibleText) {
    const a11y = this.w.config.chart.accessibility;
    if (!el || !el.setAttribute) return;
    if (!a11y.enabled || !a11y.keyboard.enabled || !this._zoomEnabled()) return;
    const open = this.w.globals.treemapFocusKey === node._key;
    el.tmKey = node._key;
    el.setAttribute("role", "button");
    el.setAttribute("tabindex", "0");
    el.setAttribute(
      "aria-label",
      `${this._parentLabel(node, visibleText)}. Zoom ${open ? "out" : "in"}`
    );
    el.setAttribute("aria-expanded", open);
    if (!Environment.isBrowser() || !el.addEventListener) return;
    el.addEventListener("focus", () => {
      elRect.node.setAttribute("stroke", chrome.hoverColor);
      elRect.node.setAttribute("stroke-width", String(chrome.hoverWidth + 1));
    });
    el.addEventListener("blur", () => {
      elRect.node.setAttribute("stroke", chrome.borderColor);
      elRect.node.setAttribute("stroke-width", String(chrome.borderWidth));
    });
    el.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " " && e.key !== "Spacebar") return;
      e.preventDefault();
      this._zoomTo(node, true);
    });
  }
  /**
   * Hover outline, aggregate tooltip and click-to-zoom for a parent mark.
   * @param {any} el the element receiving the pointer
   * @param {any} node
   * @param {any} chrome
   * @param {any} elRect the container rect to outline
   */
  _attachParentEvents(el, node, chrome, elRect) {
    if (!Environment.isBrowser() || !el || !el.addEventListener) return;
    const w = this.w;
    if (chrome.hoverShow) {
      el.addEventListener("mouseenter", () => {
        elRect.node.setAttribute("stroke", chrome.hoverColor);
        elRect.node.setAttribute("stroke-width", String(chrome.hoverWidth));
      });
      el.addEventListener("mouseleave", () => {
        elRect.node.setAttribute("stroke", chrome.borderColor);
        elRect.node.setAttribute("stroke-width", String(chrome.borderWidth));
      });
    }
    if (w.config.tooltip.enabled) {
      el.addEventListener(
        "mouseenter",
        (e) => this._showParentTooltip(e, node)
      );
      el.addEventListener(
        "mousemove",
        (e) => this._positionTooltip(e)
      );
      el.addEventListener("mouseleave", () => this._hideParentTooltip());
    }
    if (this._zoomEnabled()) {
      el.style.cursor = "pointer";
      el.addEventListener("click", () => this._zoomTo(node));
    }
  }
  // ------------------------------------------------------------------- zoom
  /**
   * Click-to-zoom is live only when nothing else already owns the click.
   *
   * The drilldown feature is the other way into a hierarchy on a treemap, and
   * the two are different models of the same gesture: drilldown replaces the
   * view one level at a time, zoom reframes a tree that stays whole. Running
   * both would fight over the same click and over the one breadcrumb slot in
   * the wrap, so drilldown wins where it is active and this stands down.
   * Active means the feature is loaded as well as configured: without it the
   * click navigates nowhere (the chart warns about the missing feature), so
   * standing zoom down too would leave the click doing nothing at all.
   *
   * Reads only `w`, so the layout, which runs before this renderer, asks it
   * through the type registry (`prototype.zoomLive`) and reserves the
   * breadcrumb band on the same answer: a flat treemap, with no parents to
   * click, used to keep an empty band. Not a static: one on this class cost
   * the default bundle about 290 B gzip.
   * @param {any} w
   * @param {any} drilldown the chart's drilldown feature, when loaded
   * @returns {any} the zoom config when live, null when drilldown is what
   *   stands it down, else false
   */
  zoomLive(w, drilldown) {
    var _a;
    const z = w.config.plotOptions.treemap.zoom;
    if (!(z == null ? void 0 : z.enabled) || !showsParents(w)) return false;
    const dd = w.config.drilldown;
    return drilldown && (dd == null ? void 0 : dd.enabled) && (((_a = dd.series) == null ? void 0 : _a.length) || dd.onDrillDown) ? null : z;
  }
  /**
   * Flatten nested treemap series (`children`) into leaf series before Data
   * parses them. Exposed on the prototype (like `zoomLive`) so `Data` reaches
   * it through the type registry without pulling `treemap/Nested` and
   * `Hierarchy` into `apexcharts/core`.
   *
   * @param {any} w
   * @param {any[]} ser
   * @param {any} rows
   * @returns {any[]}
   */
  flattenHierarchy(w, ser, rows) {
    const gl = w.globals;
    let raw = gl.treemapRawSeries;
    if (!isNestedTreemap(w, raw || ser)) {
      gl.treemapRoots = null;
      if (raw && ser === rows) {
        gl.treemapRawSeries = null;
        return raw;
      }
      return ser;
    }
    if (!raw) {
      raw = gl.treemapRawSeries = ser.map((s) => __spreadProps(__spreadValues({}, s), {
        data: Array.isArray(s == null ? void 0 : s.data) ? s.data.slice() : s == null ? void 0 : s.data
      }));
    }
    const { roots, leafSeries, maxDepth } = resolveTreemapTree(w, raw);
    gl.treemapRoots = roots;
    gl.treemapMaxDepth = maxDepth;
    return leafSeries;
  }
  /** @returns {boolean} */
  _zoomEnabled() {
    const d = this.ctx.drilldown;
    const live = this.zoomLive(this.w, d);
    if (live === null && !d.zoomWarned) {
      d.zoomWarned = true;
      console.warn(
        "ApexCharts treemap: zoom is ignored while drilldown is active (plotOptions.treemap.zoom vs drilldown series or onDrillDown)."
      );
    }
    return !!live;
  }
  /**
   * The focused branch for this render, looked up by the key stashed on the
   * last click. Keys are rebuilt identically from the same data, so the focus
   * survives a re-render; a key that no longer resolves, or a branch left with
   * nothing to draw (the data changed under it), falls back to the whole tree.
   * @param {any[]} drawn
   * @returns {any}
   */
  _resolveFocus(drawn) {
    const key = this.w.globals.treemapFocusKey;
    if (!key || !this._zoomEnabled()) return null;
    let found = null;
    const walk = (node) => {
      if (found) return;
      if (node._key === key) {
        found = node;
        return;
      }
      if (node.children) node.children.forEach(walk);
    };
    drawn.forEach(walk);
    if (found && found.children && found.children.length && this._subtreeArea(found) > 0) {
      return found;
    }
    this.w.globals.treemapFocusKey = null;
    return null;
  }
  /**
   * @param {any} node
   * @param {boolean} [restoreFocus] move focus into the new view once it is
   *   drawn. A zoom re-renders the chart, which destroys the element the
   *   keyboard user was standing on; without this they would be returned to the
   *   top of the document.
   */
  _zoomTo(node, restoreFocus = false) {
    const w = this.w;
    if (!node || !node.children || !node.children.length) return;
    const next = w.globals.treemapFocusKey === node._key ? null : node._key;
    this._refocus(next, restoreFocus);
  }
  /**
   * Re-render focused on another branch (null: the whole tree).
   *
   * A zoom is an animated update of the same data, so it renders like one:
   * the outgoing picture is captured first and the draw eases from it (see
   * _zoomCamera). It used to re-render with whatever flags the last update
   * left, which replayed the mount animation (every tile growing from
   * nothing) or snapped, while the containers, headers and labels jumped.
   * @param {string | null} next
   * @param {boolean} [restoreFocus] see _zoomTo
   */
  _refocus(next, restoreFocus) {
    const w = this.w;
    const gl = w.globals;
    const from = gl.treemapFocusKey;
    const anim = w.config.chart.animations;
    const animate = !!(anim.enabled && anim.dynamicAnimation.enabled);
    gl.treemapZoom = animate && Environment.isBrowser() ? { from: from != null ? from : null, to: next } : null;
    gl.treemapFocusKey = next;
    this._hideParentTooltip();
    gl.shouldAnimate = animate;
    gl.resized = true;
    gl.dataChanged = true;
    if (gl.treemapZoom) this.ctx.series.getPreviousPaths();
    const done = this.ctx.update();
    if (restoreFocus) {
      done.then(() => {
        const b = w.dom.baseEl;
        const heads = (
          /** @type {any[]} */
          Array.from(
            b.querySelectorAll(".apexcharts-treemap-parent-header[tabindex]")
          )
        );
        (b.querySelector(".apexcharts-breadcrumb-item") || heads.find((h) => h.tmKey === from) || heads[0] || b).focus();
      });
    }
  }
  /**
   * A zoom reframes one tree, so it moves like a camera: one map takes the
   * old view onto the new, set by the branch on the deeper side of the move
   * (the one being entered, or the one being left), whose box fills the plot
   * on that side. A tile in both views eases from its own old box; one only
   * in the new view rides in along the map from outside the plot, and one
   * only in the old view rides it out (_playZoomExit). Null unless this
   * render is a zoom's.
   * @returns {{fwd: (b: Box) => Box, back: (b: Box) => Box} | null}
   */
  _zoomCamera() {
    var _a;
    const w = this.w;
    const zoom = w.globals.treemapZoom;
    w.globals.treemapZoom = null;
    const old = w.globals.prevTreemapParents;
    if (!zoom || !old || !w.globals.dataChanged || !w.globals.shouldAnimate) {
      return null;
    }
    const byKey = /* @__PURE__ */ new Map();
    const index = (n) => {
      byKey.set(n._key, n);
      if (n.children) n.children.forEach(index);
    };
    this.drawn.forEach(index);
    const under = (k, above) => {
      for (let n = byKey.get(k); n; n = n._parent) if (n._key === above) return true;
      return false;
    };
    const { from, to } = zoom;
    const anchor = to && (from == null || under(to, from)) ? to : from && (to == null || under(from, to)) ? from : null;
    const node = anchor ? byKey.get(anchor) : null;
    if (!anchor || !node || !node.rect) return null;
    let top = node;
    while (top._parent) top = top._parent;
    const ri = Math.max(0, this.roots.indexOf(top));
    const was = (_a = old.get(`${ri}|${morphKey(anchor)}`)) != null ? _a : null;
    const r = node.rect;
    const now = { x: r[0], y: r[1], width: r[2] - r[0], height: r[3] - r[1] };
    if (!was || !(was.width > 0 && was.height > 0 && now.width > 0 && now.height > 0)) {
      return null;
    }
    const o = was;
    const kx = now.width / o.width;
    const ky = now.height / o.height;
    return {
      fwd: (b) => ({
        x: now.x + (b.x - o.x) * kx,
        y: now.y + (b.y - o.y) * ky,
        width: b.width * kx,
        height: b.height * ky
      }),
      back: (b) => ({
        x: o.x + (b.x - now.x) / kx,
        y: o.y + (b.y - now.y) / ky,
        width: b.width / kx,
        height: b.height / ky
      })
    };
  }
  /**
   * What a zoom leaves out of the new view rides off the plot on the camera
   * and goes once it is out of sight: the old render's tiles, containers and
   * labels that the new one does not redraw. A label whose tile stays but no
   * longer has room for it rides to the tile's new place, fading. The
   * treemap is clipped to the plot while this plays, since whatever rides in
   * or out passes outside it.
   * @param {any} ret
   */
  _playZoomExit(ret) {
    const w = this.w;
    const camera = this.camera;
    const view = w.globals.prevTreemapView;
    w.globals.prevTreemapView = null;
    if (!camera || !Environment.isBrowser()) return;
    const root = (
      /** @type {Element} */
      ret.node
    );
    const graphics = new Graphics(this.w, this.ctx);
    const KINDS = (
      /** @type {const} */
      [
        ["apexcharts-treemap-rect", "T"],
        ["apexcharts-treemap-parent-rect", "P"],
        ["apexcharts-data-labels", "L"]
      ]
    );
    const id = (el) => {
      var _a;
      const kind = KINDS.find(([cls]) => el.classList.contains(cls));
      const ri = (_a = el.closest(".apexcharts-series")) == null ? void 0 : _a.getAttribute("data:realIndex");
      return kind ? `${kind[1]}${ri}|${el.getAttribute("data:key")}` : "";
    };
    const num = (el, a) => {
      var _a;
      return parseFloat((_a = el.getAttribute(a)) != null ? _a : "");
    };
    const boxOf = (el) => ({
      x: num(el, "x"),
      y: num(el, "y"),
      width: num(el, "width"),
      height: num(el, "height")
    });
    const centre = (b) => ({
      x: b.x + b.width / 2,
      y: b.y + b.height / 2
    });
    const drawnNow = /* @__PURE__ */ new Map();
    root.querySelectorAll("[data\\:key]").forEach((el) => {
      const k = id(el);
      if (k) drawnNow.set(k, el);
    });
    const writers = [];
    const easeBox = (el, to) => {
      const from = boxOf(el);
      if (![from.x, from.y, from.width, from.height].every(Number.isFinite)) {
        return;
      }
      writers.push((e) => {
        el.setAttribute("x", String(from.x + (to.x - from.x) * e));
        el.setAttribute("y", String(from.y + (to.y - from.y) * e));
        el.setAttribute("width", String(from.width + (to.width - from.width) * e));
        el.setAttribute("height", String(from.height + (to.height - from.height) * e));
      });
    };
    const ride = (el, d, fade = false) => {
      var _a;
      const base = el.getAttribute("transform") || "";
      const o0 = parseFloat((_a = el.getAttribute("opacity")) != null ? _a : "1");
      const from = Number.isFinite(o0) ? o0 : 1;
      writers.push((e) => {
        el.setAttribute("transform", `translate(${d.x * e} ${d.y * e}) ${base}`.trim());
        if (fade) el.setAttribute("opacity", String(from * (1 - e)));
      });
    };
    const fadingIn = (g) => {
      var _a;
      return parseFloat((_a = g.getAttribute("opacity")) != null ? _a : "1") < 0.999;
    };
    const retire = (el) => {
      [el, ...el.querySelectorAll("*")].forEach((n) => {
        n.removeAttribute("data:key");
        ["role", "tabindex", "aria-label", "aria-expanded"].forEach(
          (a) => n.removeAttribute(a)
        );
        n.classList.remove(
          "apexcharts-treemap-rect",
          "apexcharts-treemap-parent",
          "apexcharts-treemap-parent-rect",
          "apexcharts-treemap-parent-header",
          "apexcharts-treemap-parent-label",
          "apexcharts-data-labels"
        );
      });
    };
    const shapes = graphics.group({ class: "apexcharts-treemap-ghosts" }).node;
    const labels = graphics.group({ class: "apexcharts-treemap-ghosts" }).node;
    if (view) {
      const earlier = [...view.querySelectorAll(":scope > .apexcharts-treemap-ghosts")];
      earlier.forEach((layer, n) => {
        layer.querySelectorAll("rect").forEach((r) => easeBox(r, camera.fwd(boxOf(r))));
        layer.querySelectorAll("text").forEach((t) => {
          const lead = (el) => {
            const m = /^translate\(\s*([-+.\deE]+)[\s,]+([-+.\deE]+)\s*\)/.exec(
              ((el == null ? void 0 : el.getAttribute("transform")) || "").trim()
            );
            return m ? [parseFloat(m[1]), parseFloat(m[2])] : [0, 0];
          };
          const [px, py] = lead(t.parentElement);
          const [tx, ty] = lead(t);
          const at = {
            x: num(t, "x") + px + tx,
            y: num(t, "y") + py + ty,
            width: 0,
            height: 0
          };
          if (!Number.isFinite(at.x) || !Number.isFinite(at.y)) return;
          const to = camera.fwd(at);
          ride(t, { x: to.x - at.x, y: to.y - at.y });
        });
        [...layer.childNodes].forEach(
          (c) => (n === earlier.length - 1 && earlier.length > 1 ? labels : shapes).appendChild(c)
        );
        layer.remove();
      });
      const oldTiles = /* @__PURE__ */ new Map();
      view.querySelectorAll(".apexcharts-treemap-rect[data\\:key]").forEach((el) => oldTiles.set(id(el), el));
      view.querySelectorAll(".apexcharts-data-labels[data\\:key]").forEach((g) => {
        const k = id(g);
        const fresh = drawnNow.get(k);
        if (fresh && !fadingIn(g) && Series.treemapLabelLook(fresh) === Series.treemapLabelLook(g)) {
          return;
        }
        const tile = oldTiles.get(`T${k.slice(1)}`);
        if (!tile) return;
        const was = centre(boxOf(tile));
        const stays = drawnNow.get(`T${k.slice(1)}`);
        const to = stays ? centre(boxOf(stays)) : centre(camera.fwd(boxOf(tile)));
        ride(g, { x: to.x - was.x, y: to.y - was.y }, !!stays);
        retire(g);
        labels.appendChild(g);
      });
      view.querySelectorAll(".apexcharts-treemap-parent").forEach((g) => {
        var _a;
        const rect = g.querySelector(".apexcharts-treemap-parent-rect[data\\:key]");
        if (!rect || rect.tagName.toLowerCase() !== "rect") return;
        const stays = drawnNow.get(id(rect));
        if (stays) {
          const was = g.querySelector(".apexcharts-treemap-parent-label");
          const now = (_a = stays.parentElement) == null ? void 0 : _a.querySelector(
            ".apexcharts-treemap-parent-label"
          );
          if (was && headerLook(was) !== headerLook(now)) {
            const ob = boxOf(rect);
            const nb = boxOf(stays);
            const anchor = was.getAttribute("text-anchor");
            const at = (b) => anchor === "middle" ? b.x + b.width / 2 : anchor === "end" ? b.x + b.width : b.x;
            ride(was, { x: at(nb) - at(ob), y: nb.y - ob.y }, true);
            retire(was);
            labels.appendChild(was);
          }
          return;
        }
        g.querySelectorAll("rect").forEach((r) => easeBox(r, camera.fwd(boxOf(r))));
        g.querySelectorAll("text").forEach((t) => {
          const at = { x: num(t, "x"), y: num(t, "y"), width: 0, height: 0 };
          if (!Number.isFinite(at.x) || !Number.isFinite(at.y)) return;
          const to = camera.fwd(at);
          ride(t, { x: to.x - at.x, y: to.y - at.y });
        });
        const end = camera.fwd(boxOf(rect));
        const l = w.layout;
        if (end.x < l.gridWidth && end.y < l.gridHeight && end.x + end.width > 0 && end.y + end.height > 0) {
          writers.push((e) => g.setAttribute("opacity", String(1 - e)));
        }
        retire(g);
        shapes.appendChild(g);
      });
      oldTiles.forEach((el, k) => {
        if (drawnNow.has(k) || el.tagName.toLowerCase() !== "rect") return;
        easeBox(el, camera.fwd(boxOf(el)));
        retire(el);
        shapes.appendChild(el);
      });
      const defs = view.querySelector(":scope > defs.apexcharts-treemap-ghost-defs");
      if (defs) shapes.insertBefore(defs, shapes.firstChild);
    }
    [shapes, labels].forEach((g) => {
      g.setAttribute("pointer-events", "none");
      g.setAttribute("aria-hidden", "true");
    });
    root.insertBefore(shapes, root.firstChild);
    root.appendChild(labels);
    root.setAttribute("clip-path", `url(#gridRectMask${w.globals.cuid})`);
    rafTween(
      w,
      Math.max(1, this.dynamicAnim.speed || 1),
      resolveEasing(w.config.chart.animations.easing),
      (e) => writers.forEach((fn) => fn(e)),
      () => {
        shapes.remove();
        labels.remove();
        root.removeAttribute("clip-path");
      }
    );
  }
  /**
   * Outermost drawn group -> focus chain, for the breadcrumb.
   *
   * Stops at a drawn root rather than walking all the way to `_parent === null`:
   * when a single series was unwrapped, the series node is still every level-0
   * node's parent, and it is not a level the reader ever sees.
   */
  _focusChain() {
    const chain = [];
    const drawnRoots = new Set(this.drawn || []);
    let n = this._resolveFocus(this.drawn || []);
    while (n) {
      chain.unshift(n);
      if (drawnRoots.has(n)) break;
      n = n._parent;
    }
    return chain;
  }
  /** The breadcrumb config: a treemap-local override on the shared block. */
  _breadcrumbCfg() {
    const z = this.w.config.plotOptions.treemap.zoom;
    return breadcrumbConfig(this.w, z && z.breadcrumb);
  }
  /**
   * Breadcrumb back out of a zoom. Markup, config and accessible semantics are
   * the shared ones, so a zoomed treemap and a drilled-in chart present the
   * same affordance.
   */
  _renderBreadcrumb() {
    if (!Environment.isBrowser()) return;
    const w = this.w;
    if (!w.dom.elWrap) return;
    clearBreadcrumb(w);
    if (!this._zoomEnabled()) return;
    const chain = this._focusChain();
    if (!chain.length) return;
    const nav = renderBreadcrumb(w, {
      ariaLabel: "Treemap breadcrumb",
      config: this._breadcrumbCfg(),
      compact: true,
      crumbs: [{ label: "All", data: null }].concat(
        chain.map((n) => ({ label: n.name, data: n }))
      ),
      // A keyboard click (detail 0) keeps focus in the chart.
      onNavigate: (_i, crumb, e) => {
        this._refocus(crumb.data ? crumb.data._key : null, !e.detail);
      }
    });
    if (!nav) return;
    this._placeBreadcrumb(nav);
    avoidChromeOverlap(w, nav);
  }
  /**
   * Sit the breadcrumb in the band the layout reserved for it
   * (Dimensions.gridPadForBreadcrumb), just above the grid.
   *
   * The fallback below should never fire: the reserve is unconditional once
   * zoom is enabled. It stays for the cases the reserve cannot cover - a
   * responsive override that turns zoom on after layout, or a host stylesheet
   * that grows the font - where a readable chip over the tiles beats a
   * breadcrumb clipped by the plot.
   *
   * Breadcrumb.placeInReservedBand does the same plus a y-axis label ceiling
   * a treemap has no use for, which would cost the default bundle its bytes.
   *
   * @param {any} nav
   */
  _placeBreadcrumb(nav) {
    var _a, _b;
    const w = this.w;
    const gridTop = w.layout.translateY || 0;
    const dimHelpers = (_b = (_a = this.ctx) == null ? void 0 : _a.dimensions) == null ? void 0 : _b.dimHelpers;
    const titleArea = dimHelpers ? dimHelpers.getTitleSubtitleCoords("title").height + dimHelpers.getTitleSubtitleCoords("subtitle").height : 0;
    const navH = nav.getBoundingClientRect().height || BREADCRUMB_HEIGHT;
    const oy = this._breadcrumbCfg().offsetY || 0;
    if (gridTop - titleArea >= navH + 1) {
      nav.style.top = `${gridTop - navH - 1 + oy}px`;
      return;
    }
    nav.style.top = `${titleArea + oy}px`;
    const dark = w.config.theme.mode === "dark";
    nav.style.background = dark ? "rgba(20,24,30,0.82)" : "rgba(255,255,255,0.86)";
    nav.style.borderRadius = `${Theme.radius(w, 4)}px`;
  }
  // ---------------------------------------------------------------- tooltip
  /**
   * A parent is not a row in the series matrix, so the shared tooltip - which
   * addresses everything by (seriesIndex, dataPointIndex) - has nothing to look
   * up. It writes into a sibling with the same classes instead, so the
   * aggregate looks like every other tooltip without touching the shared one.
   * @param {MouseEvent} e
   * @param {any} node
   */
  _showParentTooltip(e, node) {
    const w = this.w;
    const t = this._tip();
    if (!t) return;
    const total = this._drawnTotal();
    const parentVal = node._parent ? this._subtreeArea(node._parent) : total;
    const pctTotal = total > 0 ? (node._area / total * 100).toFixed(1) : "0.0";
    const pctParent = parentVal > 0 ? (node._area / parentVal * 100).toFixed(1) : pctTotal;
    const cfg = this.w.config.plotOptions.treemap.parents;
    const leafCount = this._countLeaves(node);
    let fn = cfg && cfg.tooltip && cfg.tooltip.formatter;
    const own = typeof fn === "function";
    if (!own) fn = w.config.tooltip.custom;
    const call = Array.isArray(fn) ? fn[node._si] : fn;
    const run = (n) => call == null ? void 0 : call({
      name: n.name,
      value: node._area,
      depth: node.depth || 0,
      leafCount,
      percentOfParent: +pctParent,
      percentOfTotal: +pctTotal,
      node: n,
      w,
      series: w.seriesData.series,
      seriesIndex: node._si,
      dataPointIndex: -1,
      ctx: this.ctx
    });
    let html = own ? formatLabel(nodeAsInput(node), run) : run(node);
    if (html == null || html === false) {
      const marker = cssColor(this._parentChrome(node.depth || 0).headerBg);
      const groupBg = w.config.tooltip.fillSeriesColor ? `background-color:${marker};` : "";
      html = `<div class="apexcharts-tooltip-series-group apexcharts-active" style="display:flex;${groupBg}"><div class="apexcharts-tooltip-text"><div class="apexcharts-tooltip-y-group"><span class="apexcharts-tooltip-text-y-label">${nameAsHtml(node.name)}: </span><span class="apexcharts-tooltip-text-y-value">${this._formatValue(
        node._area,
        node._si
      )}</span></div><div class="apexcharts-tooltip-y-group"><span class="apexcharts-tooltip-text-y-label">${leafCount} items, </span><span class="apexcharts-tooltip-text-y-value">${pctParent}% of parent, ${pctTotal}% of total</span></div></div></div>`;
    } else if (own) {
      html = nameAsHtml(node.name, html);
    }
    if (html == null ? void 0 : html.nodeName) t.replaceChildren(html.cloneNode(true));
    else t.innerHTML = html;
    t.classList.add("apexcharts-active");
    t.removeAttribute("aria-hidden");
    this._positionTooltip(e);
  }
  /** @returns {any} */
  _tip() {
    const wrap = this.w.dom.elWrap;
    let t = this._tooltipEl;
    if (!(t == null ? void 0 : t.isConnected)) {
      t = wrap.querySelector(".apexcharts-treemap-tooltip");
      const core = !t && wrap.querySelector(".apexcharts-tooltip");
      if (core) {
        t = core.cloneNode(false);
        t.classList.add("apexcharts-treemap-tooltip");
        wrap.appendChild(t);
      }
      this._tooltipEl = t;
    }
    return t;
  }
  /**
   * Position beside the cursor, flipping to the opposite side when the box
   * would overflow the chart wrap, and clamping inside it either way.
   * @param {MouseEvent} e
   */
  _positionTooltip(e) {
    const t = this._tip();
    if (!t) return;
    const rect = this.w.dom.elWrap.getBoundingClientRect();
    const tw = t.offsetWidth;
    const th = t.offsetHeight;
    const pad = 12;
    let x = e.clientX - rect.left + pad;
    if (x + tw > rect.width) x = e.clientX - rect.left - tw - pad;
    x = Math.max(0, Math.min(x, rect.width - tw));
    let y = e.clientY - rect.top + pad;
    if (y + th > rect.height) y = e.clientY - rect.top - th - pad;
    y = Math.max(0, Math.min(y, rect.height - th));
    t.style.left = x + "px";
    t.style.top = y + "px";
  }
  _hideParentTooltip() {
    const t = this._tooltipEl;
    t == null ? void 0 : t.classList.remove("apexcharts-active");
    t == null ? void 0 : t.setAttribute("aria-hidden", "true");
  }
  /**
   * The whole tree's area, zoomed in or not: "% of total" has to mean the same
   * thing at every zoom level, otherwise the branch you just zoomed into
   * reports 100%.
   * @returns {number}
   */
  _drawnTotal() {
    if (this._total == null) {
      this._total = (this.drawn || []).reduce(
        (s, r) => s + this._subtreeArea(r),
        0
      );
    }
    return this._total || 0;
  }
  /**
   * A node's area, computed the same way the layout does it. Zooming lays out
   * only the focused branch, so every other branch reaches here without the
   * `_area` the layout would otherwise have left on it.
   * @param {any} node
   * @returns {number}
   */
  _subtreeArea(node) {
    if (node._area != null) return node._area;
    const kids = node.children;
    if (kids && kids.length) {
      let s = 0;
      for (let i = 0; i < kids.length; i++) s += this._subtreeArea(kids[i]);
      return s;
    }
    const v = Number(node.value);
    return isNaN(v) ? 0 : Math.abs(v);
  }
  /**
   * @param {any} node
   * @returns {number}
   */
  _countLeaves(node) {
    if (!node.children || !node.children.length) return 1;
    return node.children.reduce(
      (s, c) => s + this._countLeaves(c),
      0
    );
  }
  /**
   * Format an aggregate the way the chart formats its own y values, so a
   * parent's total reads like the tiles it contains. A branch is no data
   * point, so dataPointIndex is -1.
   * @param {number} v
   * @param {number} [si] the branch's series index
   * @returns {string}
   */
  _formatValue(v, si) {
    var _a, _b, _c, _d, _e2;
    const w = this.w;
    const fmt = ((_b = (_a = w.config.tooltip) == null ? void 0 : _a.y) == null ? void 0 : _b.formatter) || ((_e2 = (_d = (_c = w.config.yaxis) == null ? void 0 : _c[0]) == null ? void 0 : _d.labels) == null ? void 0 : _e2.formatter);
    if (typeof fmt === "function") {
      try {
        return String(
          fmt(v, { seriesIndex: si || 0, dataPointIndex: -1, w })
        );
      } catch (_) {
      }
    }
    return String(v);
  }
  /**
   * Whether a tile could show a label at all, decided from geometry alone so
   * nothing has to be measured to find out.
   *
   * Two rules, both about legibility rather than about saving work:
   *   - a tile that cannot hold one character in EITHER orientation has no
   *     label to draw, rotated or not
   *   - below `dataLabels.minFontSize` the text is decoration, not information
   *
   * Together these keep a dense treemap from spending its whole render
   * measuring text nobody can read.
   *
   * @param {number} fontSize
   * @param {number} tileWidth
   * @param {number} tileHeight
   * @returns {boolean}
   */
  _labelCanShow(fontSize, tileWidth, tileHeight) {
    if (!Number.isFinite(fontSize) || fontSize <= 0) return false;
    const cfg = this.w.config.plotOptions.treemap.dataLabels;
    const min = cfg && cfg.minFontSize != null ? Number(cfg.minFontSize) : 0;
    if (fontSize < min) return false;
    return Math.max(tileWidth, tileHeight) >= fontSize;
  }
  /**
   * Mean label length across the whole chart.
   *
   * It scales every tile's font size, and it is the same number for all of
   * them, so it is computed once per draw. It used to be recomputed inside
   * `getFontSize`, which runs per tile: two full walks of every label, per
   * label, which is quadratic and was the entire cost of a large treemap (a
   * 10k-tile chart spent ~9s here).
   *
   * @returns {number}
   */
  _averageLabelSize() {
    if (this._avgLabelSize != null) return this._avgLabelSize;
    const all = this.labels.flat();
    let total = 0;
    for (const x of all) total += String(x != null ? x : "").length;
    this._avgLabelSize = total / (all.length || 1);
    return this._avgLabelSize;
  }
  // This calculates a font-size based upon
  // average label length and the size of the box
  /**
   * @param {number[]} coordinates
   */
  getFontSize(coordinates) {
    const w = this.w;
    const averagelabelsize = this._averageLabelSize();
    function fontSize(width, height) {
      const area = width * height;
      const arearoot = Math.pow(area, 0.5);
      return Math.min(
        arearoot / averagelabelsize,
        parseInt(w.config.dataLabels.style.fontSize, 10)
      );
    }
    return fontSize(
      coordinates[2] - coordinates[0],
      coordinates[3] - coordinates[1]
    );
  }
  /**
   * @param {any} elText
   * @param {string | number} fontSize
   * @param {string} text
   * @param {number} x1
   * @param {number} y1
   * @param {number} x2
   * @param {number} y2
   */
  rotateToFitLabel(elText, fontSize, text, x1, y1, x2, y2) {
    const textRect = (
      /** @type {any} */
      this._labelRect(new Graphics(this.w), text, fontSize)
    );
    const t = elText.node.querySelector("text");
    if (t && textRect.width + this.w.config.stroke.width + 5 > x2 - x1 && textRect.width <= y2 - y1) {
      const a = t.getAttribute("text-anchor");
      const cx = +t.getAttribute("x") + /** @type {any} */
      ((a === "start") - /** @type {any} */
      (a === "end")) * textRect.width / 2;
      const cy = +t.getAttribute("y") + textRect.centerOffset;
      elText.node.setAttribute(
        "transform",
        `rotate(-90 ${cx} ${cy}) translate(${textRect.height / 3})`
      );
    }
  }
  /**
   * A tile label's box, measured at the family and weight it is drawn at
   * (bold is wider than the default regular).
   * @param {Graphics} graphics
   * @param {string} text
   * @param {string | number} fontSize
   */
  _labelRect(graphics, text, fontSize) {
    const st = this.w.config.dataLabels.style;
    return graphics.getTextRects(
      text,
      String(fontSize),
      st.fontFamily,
      "",
      true,
      st.fontWeight
    );
  }
  // This is an alternative label formatting method that uses a
  // consistent font size, and trims the edge of long labels
  /**
   * @param {string} text
   * @param {number} fontSize
   * @param {number} x1
   * @param {number} y1
   * @param {number} x2
   * @param {number} y2
   */
  truncateLabels(text, fontSize, x1, y1, x2, y2) {
    const graphics = new Graphics(this.w);
    const textRect = this._labelRect(graphics, text, fontSize);
    const labelMaxWidth = textRect.width + this.w.config.stroke.width + 5 > x2 - x1 && y2 - y1 > x2 - x1 ? y2 - y1 : x2 - x1;
    const truncatedText = graphics.getTextBasedOnMaxWidth(__spreadProps(__spreadValues({}, this.w.config.dataLabels.style), {
      text,
      maxWidth: labelMaxWidth,
      fontSize
    }));
    if (text.length !== truncatedText.length && labelMaxWidth / fontSize < 5) {
      return "";
    } else {
      return truncatedText;
    }
  }
  /**
   * True when the active cross-type morph can pair marks by branch identity
   * rather than by draw order.
   * @returns {boolean}
   */
  _morphKeyed() {
    var _a, _b;
    const m = (_a = this.ctx) == null ? void 0 : _a.morphTypeChange;
    return (_b = this._keyed) != null ? _b : this._keyed = !!(m && typeof m.hasKeyedMarks === "function" && m.hasKeyedMarks() && typeof m.getInitialPathForKey === "function");
  }
  /**
   * The captured shape a LEAF tile unrolls from, or null when the outgoing
   * chart had nothing to give it.
   *
   * Branch identity first, so a tile unrolls from the arc that stood for the
   * same row rather than the k-th one. That key can find nothing even when
   * both sides carry keys, and a FLAT treemap taking from a nested sunburst is
   * exactly that case: its tiles are keyed at depth one ('/0:Tops') while the
   * arcs are keyed at the depth they actually sit ('/0:Apparel/0:Tops'), so no
   * key ever matches. Draw order is the fallback, the same one the mirror
   * direction has always had (Sunburst._morphSourceFor), and without it
   * treemap -> sunburst read as a morph while the return trip grew from
   * nothing.
   *
   * Leaves only. A container taking a leaf's path by position would unroll
   * from a different branch entirely, so `_morphParent` stays key-or-nothing.
   *
   * @param {any} leaf
   * @returns {string | null}
   */
  _morphSourceForLeaf(leaf) {
    var _a;
    const morph = (_a = this.ctx) == null ? void 0 : _a.morphTypeChange;
    if (!morph || typeof morph.getInitialPathAt !== "function") return null;
    if (this._morphKeyed()) {
      const keyed = morph.getInitialPathForKey(morphKey(leaf._key));
      if (keyed) return keyed;
    }
    return morph.getInitialPathAt(this._morphLeafIndex++);
  }
  /**
   * A tile as closed path data, for the cross-type morph (a <rect> cannot hold
   * an arc, so a morphing tile is drawn as a <path>).
   * @param {number} x1 @param {number} y1 @param {number} x2 @param {number} y2
   * @returns {string}
   */
  _tilePath(x1, y1, x2, y2) {
    return `M ${x1} ${y1} L ${x2} ${y1} L ${x2} ${y2} L ${x1} ${y2} Z`;
  }
  /**
   * Tween a tile's path data from a captured shape (a sunburst arc) into its
   * rectangle.
   *
   * Routed through Animations.morphSVG, the same call every other morphing
   * renderer makes: it already selects the polygon-resample algorithm while a
   * cross-type morph is active, which is what tweens between shapes as
   * different as an arc and a rectangle. Reaching for the interpolator directly
   * would also add a name to a module the split bundles share, which breaks
   * them.
   *
   * @param {any} el
   * @param {string} fromD
   * @param {string} toD
   * @param {number} speed
   * @param {number} i
   * @param {number} j
   */
  _morphTile(el, fromD, toD, speed, i, j2) {
    const animations = new Animations(this.w, this.ctx);
    animations.morphSVG(el, i, j2, "none", fromD, toD, speed, 0);
  }
  /**
   * Carry a label (or any mark drawn at its final spot) along a tile tween:
   * offset from where it was to where it is, eased off on the tween's own
   * clock. With no `from`, it fades in instead.
   * @param {Element} node
   * @param {{x: number, y: number} | null} from the old centre
   * @param {number} x1
   * @param {number} y1
   * @param {number} x2
   * @param {number} y2
   * @param {any} tween the tile's runner
   * @param {boolean} [fade] fade in on the way (a label the tile did not
   *   have before)
   */
  _rideTile(node, from, x1, y1, x2, y2, tween, fade = !from) {
    const base = node.getAttribute("transform") || "";
    const dx = from ? from.x - (x1 + x2) / 2 : 0;
    const dy = from ? from.y - (y1 + y2) / 2 : 0;
    const place = (pos) => {
      if (pos >= 1) {
        if (base) node.setAttribute("transform", base);
        else node.removeAttribute("transform");
        node.removeAttribute("opacity");
        return;
      }
      const t = 1 - pos;
      node.setAttribute("transform", `translate(${dx * t} ${dy * t}) ${base}`.trim());
      if (fade) node.setAttribute("opacity", String(pos));
    };
    place(0);
    tween.during(place);
  }
  /**
   * @param {any} el
   * @param {Record<string, any>} fromRect
   * @param {Record<string, any>} toRect
   * @param {number} speed
   * @param {number} [delay] - per-tile cascade delay in ms
   * @returns {any} the tween, which a label can ride (_rideTile)
   */
  animateTreemap(el, fromRect, toRect, speed, delay = 0) {
    const animations = new Animations(this.w);
    return animations.animateRect(
      el,
      fromRect,
      toRect,
      speed,
      () => {
        animations.animationCompleted(el);
      },
      delay
    );
  }
}
function drainPendingAddons(ApexCharts) {
  if (!Object.prototype.hasOwnProperty.call(ApexCharts, "__drainsAddons")) {
    Object.defineProperty(ApexCharts, "__drainsAddons", { value: true });
  }
  const g = (
    /** @type {any} */
    globalThis
  );
  const drain = () => {
    var _a;
    const queue = g.__apexcharts_pending_addons__;
    if (!Array.isArray(queue) || !queue.length) return;
    if (!g.ApexCharts || !g.ApexCharts.__internals) return;
    const batch = queue.splice(0);
    for (const entry of batch) entry.done = true;
    for (const entry of batch) {
      try {
        entry.run.call(g);
      } catch (e) {
        g.console.error(
          `ApexCharts: ${entry.file}, loaded before the ApexCharts script, failed to register: ${/** @type {any} */
          (_a = e == null ? void 0 : e.message) != null ? _a : e}`
        );
      }
    }
  };
  if (typeof queueMicrotask === "function") queueMicrotask(drain);
  else Promise.resolve().then(drain);
}
_core__default.use({
  line: Line,
  area: Line,
  scatter: Line,
  bubble: Line,
  rangeArea: Line,
  bar: Bar,
  column: Bar,
  barStacked: BarStacked,
  rangeBar: RangeBar,
  candlestick: BoxCandleStick,
  boxPlot: BoxCandleStick,
  pie: Pie,
  donut: Pie,
  polarArea: Pie,
  radialBar: Radial,
  radar: Radar,
  heatmap: HeatMap,
  treemap: TreemapChart
});
if (!Object.prototype.hasOwnProperty.call(_core__default, "__internals")) {
  Object.defineProperty(_core__default, "__internals", {
    value: coreInternals,
    enumerable: false,
    writable: false,
    configurable: false
  });
}
drainPendingAddons(_core__default);
export {
  default2 as default
};
