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
/*!
 * ApexCharts v8.10.2
 * (c) 2018-2026 ApexCharts
 * License: https://apexcharts.com/license/ (MIT notices: NOTICE.md)
 */
import * as _core from "apexcharts/core";
import _core__default from "apexcharts/core";
import { default as default2 } from "apexcharts/core";
const Utils = _core.__apex_Utils;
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
export {
  boxPlotRows,
  boxPlotTransform,
  default2 as default,
  histogramRows,
  histogramTransform,
  violinRows,
  violinTransform
};
