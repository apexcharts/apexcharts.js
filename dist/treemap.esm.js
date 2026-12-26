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
/*!
 * ApexCharts v8.10.2
 * (c) 2018-2026 ApexCharts
 * License: https://apexcharts.com/license/ (MIT notices: NOTICE.md)
 */
import * as _core from "apexcharts/core";
import _core__default from "apexcharts/core";
import { default as default2 } from "apexcharts/core";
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
const Graphics = _core.__apex_Graphics;
const Animations = _core.__apex_Animations;
const Fill = _core.__apex_Fill;
const Utils = _core.__apex_Utils;
const DataLabels = _core.__apex_DataLabels;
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
  getShadeColor(chartType, i, j, negRange) {
    const w = this.w;
    const opts = w.config.plotOptions[chartType];
    const colorProps = this.determineColor(chartType, i, j);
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
  determineColor(chartType, i, j) {
    const w = this.w;
    const val = w.seriesData.series[i][j];
    const chartOpts = w.config.plotOptions[chartType];
    let seriesNumber = chartOpts.colorScale.inverse ? j : i;
    if (chartOpts.distributed && w.config.chart.type === "treemap") {
      seriesNumber = j;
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
  calculateDataLabels({ text, x, y, i, j, colorProps, fontSize }) {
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
        j,
        color: colorProps.foreColor,
        parent: elDataLabelsWrap,
        fontSize,
        dataLabelsConfig
      });
    }
    return elDataLabelsWrap;
  }
}
const Filters = _core.__apex_Filters;
const Series = _core.__apex_Series;
const Theme = _core.__apex_Theme;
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
const Environment = _core.__apex_Environment_Environment;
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
      (c, j) => toNode(w, c, j, null, node._key, seenIds, opts, kids)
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
          (c, j) => toNode(w, c, j, palette, node._key, nextSeen, opts, kids)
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
        (d, j) => toNode(w, d, j, null, key, null, opts, kids)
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
    for (let j = 0; j < data.length; j++) {
      const d = data[j];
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
const BrowserAPIs = _core.__apex_BrowserAPIs_BrowserAPIs;
const resolveEasing = _core.__apex_Easing_resolveEasing;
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
        const j = leaf._di;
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
        const colorProps = this._leafColor(i, j);
        const color = colorProps.color;
        let pathFill = fill.fillPath({
          color,
          seriesNumber: i,
          dataPointIndex: j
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
        pathFill = (hl == null ? void 0 : hl(elRect, i, j, pathFill, leaf)) || pathFill;
        elRect.attr({
          cx: x1,
          cy: y1,
          index: i,
          i,
          j,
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
            j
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
              (_a3 = w.globals.previousPaths[i]) == null ? void 0 : _a3[j]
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
          let formattedText = w.config.dataLabels.formatter(this.labels[i][j], {
            value: w.seriesData.series[i][j],
            seriesIndex: i,
            dataPointIndex: j,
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
          if (w.seriesData.series[i][j]) {
            dataLabels = this.helpers.calculateDataLabels({
              text: formattedText,
              x: (x1 + x2) / 2,
              y: (y1 + y2) / 2 + this.strokeWidth / 2 + fontSize / 3,
              i,
              j,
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
  _leafColor(i, j) {
    const w = this.w;
    if (this.scale) {
      const cv = colorValueOf(w, i, j);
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
      j,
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
    var _a, _b, _c, _d, _e;
    const w = this.w;
    const fmt = ((_b = (_a = w.config.tooltip) == null ? void 0 : _a.y) == null ? void 0 : _b.formatter) || ((_e = (_d = (_c = w.config.yaxis) == null ? void 0 : _c[0]) == null ? void 0 : _d.labels) == null ? void 0 : _e.formatter);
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
  _morphTile(el, fromD, toD, speed, i, j) {
    const animations = new Animations(this.w, this.ctx);
    animations.morphSVG(el, i, j, "none", fromD, toD, speed, 0);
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
_core__default.use({
  treemap: TreemapChart
});
export {
  default2 as default
};
