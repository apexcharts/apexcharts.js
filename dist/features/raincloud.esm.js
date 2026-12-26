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
  if (typeof fn !== "function") {
    console.warn(
      `ApexCharts: registerSeriesTransform("${name}") expects a function (series, w) => series.`
    );
    return;
  }
  getTransforms()[name] = fn;
}
const Utils = _core.__apex_Utils;
function x(t, e) {
  const n = t.length;
  if (0 === n) return NaN;
  if (1 === n) return t[0];
  const r = (n - 1) * e, s = Math.floor(r), i = Math.ceil(r);
  return s === i ? t[s] : t[s] + (t[i] - t[s]) * (r - s);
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
function observationsOf(d, allowFlatY) {
  var _a;
  if (!d || typeof d !== "object" || Array.isArray(d)) return null;
  let raw = null;
  if (Array.isArray(d.points)) raw = d.points;
  else if (Array.isArray((_a = d.y) == null ? void 0 : _a.points)) raw = d.y.points;
  else if (Array.isArray(d.y) && typeof d.y[0] === "number") {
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
function raincloudTransform(ser, w) {
  var _a, _b;
  if (!Array.isArray(ser)) return ser;
  const violinCfg = ((_a = w.config.plotOptions) == null ? void 0 : _a.violin) || {};
  const kde = violinCfg.kde || {};
  const whiskers = ((_b = violinCfg.box) == null ? void 0 : _b.whiskers) || "minmax";
  const ourDensity = derivedStats(w, "raincloudDensity");
  const ourSummary = derivedStats(w, "raincloudSummary");
  return ser.map((s, i) => {
    if (!Array.isArray(s == null ? void 0 : s.data) || s.type && s.type !== "raincloud" && s.type !== "violin") {
      return s;
    }
    let touched = false;
    const data = s.data.map((d, j) => {
      const key = i + ":" + j;
      const y = (d == null ? void 0 : d.y) && typeof d.y === "object" && !Array.isArray(d.y) ? d.y : {};
      const needDensity = !Array.isArray(y.density) || !y.density.length || isDerived(ourDensity, key, y.density);
      const needSummary = !Array.isArray(y.summary) || y.summary.length !== 5 || isDerived(ourSummary, key, y.summary);
      if (!needDensity && !needSummary) return d;
      const values = observationsOf(d);
      if (!values) return d;
      const out = __spreadValues({}, y);
      if (needDensity) {
        const est = deriveStat(
          ourDensity,
          key,
          values,
          { bandwidth: kde.bandwidth, resolution: kde.resolution },
          kernelDensity
        );
        if (!est) return d;
        out.density = est.density;
        out.points = values;
      }
      if (needSummary) {
        const est = deriveStat(
          ourSummary,
          key,
          values,
          { whiskers },
          fiveNumberSummary
        );
        if (est) out.summary = est.summary;
      }
      touched = true;
      return __spreadProps(__spreadValues({}, d), { y: out });
    });
    return touched ? __spreadProps(__spreadValues({}, s), { data }) : s;
  });
}
registerSeriesTransform("raincloud", raincloudTransform);
export {
  default2 as default,
  raincloudTransform
};
