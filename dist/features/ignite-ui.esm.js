/*!
 * ApexCharts v8.10.2
 * (c) 2018-2026 ApexCharts
 * License: https://apexcharts.com/license/ (MIT notices: NOTICE.md)
 */
import ApexCharts from "apexcharts/core";
import { default as default2 } from "apexcharts/core";
const e = (e2, r2, t2) => Math.min(t2, Math.max(r2, e2));
const r = () => "undefined" != typeof document;
let t;
function n(e2) {
  if (/^#[\da-f]{6}$/i.test(e2)) {
    const r3 = parseInt(e2.slice(1), 16);
    return [r3 >> 16, r3 >> 8 & 255, 255 & r3, 1];
  }
  const r2 = /^(rgba?\(|color\(srgb )([^()]*)\)$/.exec(e2), t2 = r2 ? r2[2].split(/[\s,/]+/).map(((e3) => /^[+-]?[\d.]+(e[+-]?\d+)?$/i.test(e3) ? +e3 : NaN)) : [];
  if (t2.length < 3 || t2.length > 4 || t2.some(isNaN)) return null;
  const n2 = "c" === e2[0] ? 255 : 1;
  return [t2[0] * n2, t2[1] * n2, t2[2] * n2, t2.length > 3 ? t2[3] : 1];
}
function o(e2) {
  const o2 = (function() {
    if (void 0 === t && (t = null, r() && ("undefined" == typeof navigator || !/jsdom/i.test(navigator.userAgent)))) try {
      const e3 = document.createElement("canvas");
      e3.width = e3.height = 1, t = e3.getContext("2d", { willReadFrequently: true });
    } catch (e3) {
      t = null;
    }
    return t;
  })(), s2 = o2 && (function(e3, r2) {
    e3.fillStyle = "#000000", e3.fillStyle = r2;
    const t2 = e3.fillStyle;
    return e3.fillStyle = "#ffffff", e3.fillStyle = r2, e3.fillStyle === t2 ? t2 : null;
  })(o2, e2);
  if (!o2 || !s2) return null;
  const i2 = n(s2);
  if (i2) return i2;
  const a2 = / \/ (\S+)\)$/.exec(e2);
  a2 && (o2.fillStyle = e2.slice(0, a2.index) + ")");
  const [c2, l2, u2] = (function(e3) {
    return e3.clearRect(0, 0, 1, 1), e3.fillRect(0, 0, 1, 1), e3.getImageData(0, 0, 1, 1).data;
  })(o2);
  return [c2, l2, u2, a2 ? +a2[1] || 0 : 1];
}
function s(t2, s2) {
  if (!r()) return null;
  const i2 = s2.ownerDocument, a2 = i2.defaultView, c2 = s2.isConnected ? s2 : /var\(|currentcolor/i.test(t2) ? null : i2.body || i2.documentElement, l2 = i2.createElement("span");
  if (l2.style.setProperty("color", t2, "important"), !a2 || !c2 || !l2.style.color || /^(inherit|unset|revert(-layer)?)$/i.test(l2.style.color)) return null;
  let u2;
  l2.style.display = "none", l2.style.setProperty("forced-color-adjust", "none", "important");
  try {
    c2.appendChild(l2), u2 = a2.getComputedStyle(l2).color;
  } catch (e2) {
    return null;
  } finally {
    l2.remove();
  }
  const f2 = u2 ? n(u2) || o(u2) : null;
  return f2 && (function(r2, t3) {
    const n2 = r2.slice(0, 3).map(((r3) => Math.round(e(r3, 0, 255))));
    return r2[3] >= 1 ? "#" + n2.map(((e2) => (256 | e2).toString(16).slice(1))).join("") : `rgba(${n2.join(", ")}, ${r2[3]})`;
  })(f2);
}
const i = "__apex_design_systems_v1__", a = /* @__PURE__ */ new Set(["fore", "muted", "grid", "raised", "overlay", "overlayContrast", "overlayBorder", "hover", "guide", "neutral"]), c = { color(e2, r2) {
  var _a;
  if (!a.has(e2) || ((_a = this.variant) != null ? _a : "light") === ("dark" === r2 ? "dark" : "light")) return this.colors[e2];
}, palette(e2) {
  var _a;
  const r2 = [], t2 = Math.max(this.series.length, e2.length);
  for (let n2 = 0; n2 < t2; n2++) {
    const t3 = (_a = this.series[n2]) != null ? _a : e2.length ? e2[n2 % e2.length] : void 0;
    t3 && r2.push(t3);
  }
  return r2;
} };
function l(e2, r2, t2, n2) {
  const o2 = /* @__PURE__ */ new Map(), i2 = (e3) => {
    let r3 = o2.get(e3);
    return void 0 === r3 && (r3 = (function(e4, r4) {
      const t3 = e4.getPropertyValue(r4);
      return t3 ? String(t3).trim() : "";
    })(n2, e3), o2.set(e3, r3)), r3;
  };
  if (!e2.probe.some(((e3) => i2(e3)))) return null;
  const a2 = (e3, r3) => {
    for (const t3 of e3 != null ? e3 : []) {
      const e4 = i2(t3), n3 = e4 ? r3(e4) : void 0;
      if (void 0 !== n3) return n3;
    }
  }, l2 = (e3) => a2(e3, ((e4) => {
    var _a;
    return (_a = s(e4, t2)) != null ? _a : void 0;
  })), u2 = {};
  for (const r3 of Object.keys(e2.colors)) {
    const t3 = l2(e2.colors[r3]);
    t3 && (u2[r3] = t3);
  }
  const f2 = e2.seriesByTheme, y2 = a2(e2.theme, ((e3) => e3.toLowerCase())), g2 = { colors: u2, id: r2, series: (void 0 !== y2 && f2 && Object.prototype.hasOwnProperty.call(f2, y2) ? f2[y2] : e2.series).map(l2) }, p2 = l2(e2.paperCheck);
  p2 && (g2.paperCheck = p2);
  const d2 = a2(e2.font, ((e3) => e3));
  d2 && (g2.font = d2);
  const m2 = a2(e2.variant, ((e3) => {
    const r3 = e3.toLowerCase();
    return "light" === r3 || "dark" === r3 ? r3 : void 0;
  }));
  return m2 && (g2.variant = m2), (function(e3) {
    return Object.assign(Object.create(c), e3);
  })(g2);
}
function u(e2) {
  const [r2 = "", ...t2] = e2.split("+")[0].split("-"), [n2 = 0, o2 = 0, s2 = 0] = r2.split(".", 3).map(((e3) => parseInt(e3, 10) || 0)), i2 = 1e6 * n2 + 1e3 * o2 + s2;
  return t2.length && i2 > 0 ? i2 - 0.5 : i2;
}
const f = /* @__PURE__ */ u("0.11.1");
const y = (e2) => [`--ig-${e2}-seed`, `--ig-${e2}-500`], g = (e2, r2) => [`--ig-${e2}-${r2}`], p = ["primary", "secondary", "info", "success", "warn", "error"], d = (e2) => {
  const [r2, t2] = e2.split("-");
  return t2 ? g(r2, t2) : y(r2);
}, m = { fluent: ["primary", "error-A100", "secondary-A100", "success-50", "warn", "error", "primary-A100", "error-A200", "secondary-300", "success", "warn-300", "error-200", "primary-700", "error-900", "secondary-900", "success-800", "warn-700", "error-800"], indigo: ["primary", "info-400", "primary-100", "success-700", "warn-300", "error", "primary-300", "info-200", "primary-200", "success-300", "warn-200", "error-300", "primary-400", "info-300", "primary-700", "success", "warn-700", "error-800"] }, h = (e2) => {
  if (e2 && "object" == typeof e2 && !Object.isFrozen(e2)) {
    for (const r2 of Object.values(e2)) h(r2);
    Object.freeze(e2);
  }
  return e2;
}, v = /* @__PURE__ */ (() => h({ schema: 1, probe: y("primary"), series: [...p.map(y), ...p.map(((e2) => g(e2, 300))), ...p.map(((e2) => g(e2, 700)))], theme: ["--ig-theme"], seriesByTheme: Object.fromEntries(Object.entries(m).map((([e2, r2]) => [e2, r2.map(d)]))), colors: { fore: ["--ig-gray-800"], muted: ["--ig-gray-600"], grid: ["--ig-gray-300"], raised: ["--ig-surface-raised"], overlay: ["--ig-surface-overlay"], overlayContrast: ["--ig-surface-overlay-contrast"], overlayBorder: ["--ig-gray-300"], hover: ["--ig-gray-100"], guide: ["--ig-gray-400"], neutral: ["--ig-gray-600"], focus: y("primary"), positive: y("success"), negative: y("error"), caution: y("warn") }, paperCheck: ["--ig-surface-base", "--ig-surface-500"], font: ["--ig-font-family"], variant: ["--ig-theme-variant"] }))(), b = (function(e2, r2, t2 = f) {
  return Object.freeze({ name: e2, read: (t3, n2) => l(r2, e2, t3, n2), rev: t2, version: 1 });
})("igniteui", v);
!(function(e2) {
  const r2 = globalThis;
  let t2 = r2[i];
  t2 && "object" == typeof t2 || (t2 = {}, r2[i] = t2);
  const n2 = t2[e2.name];
  n2 && n2.rev >= e2.rev || (t2[e2.name] = e2);
})(b);
const css = ".apexcharts-canvas:where(.apexcharts-igniteui){--apexcharts-focus-color: var(--ig-primary-seed, var(--ig-primary-500, #008FFB))}.apexcharts-canvas:where(.apexcharts-igniteui){--apx-measure-up-ig: var(--ig-success-seed, var(--ig-success-500, #16a34a));--apx-measure-down-ig: var(--ig-error-seed, var(--ig-error-500, #dc2626));--apx-measure-up: var(--apx-measure-up-ig, #16a34a);--apx-measure-down: var(--apx-measure-down-ig, #dc2626)}.apexcharts-canvas:where(.apexcharts-theme-light.apexcharts-igniteui-light),.apexcharts-canvas:where(.apexcharts-theme-dark.apexcharts-igniteui-dark){--apx-measure-neutral-ig: var(--ig-gray-600, #64748b);--apx-measure-guide-ig: var(--ig-gray-400, #94a3b8);--apx-measure-neutral: var(--apx-measure-neutral-ig, #64748b);--apx-measure-guide: var(--apx-measure-guide-ig, #94a3b8)}.apexcharts-canvas:where(.apexcharts-igniteui-light){--apx-menu-bg: var(--ig-surface-overlay, #ffffff);--apx-menu-fg: var(--ig-surface-overlay-contrast, #1e293b);--apx-menu-border: var(--ig-gray-300, #e2e8f0);--apx-menu-hover: var(--ig-gray-100, #f1f5f9)}.apexcharts-canvas:where(.apexcharts-theme-dark.apexcharts-igniteui-dark){--apx-menu-bg: var(--ig-surface-overlay, #ffffff);--apx-menu-fg: var(--ig-surface-overlay-contrast, #1e293b);--apx-menu-border-ig: color-mix(in srgb, var(--ig-surface-overlay-contrast) 16%, var(--ig-surface-overlay));--apx-menu-border: var(--apx-menu-border-ig, #e2e8f0);--apx-menu-hover-ig: color-mix(in srgb, var(--ig-surface-overlay-contrast) 8%, var(--ig-surface-overlay));--apx-menu-hover: var(--apx-menu-hover-ig, #f1f5f9)}.apexcharts-canvas:where(.apexcharts-igniteui){--apx-ink-card-accent: var(--ig-primary-seed, var(--ig-primary-500, #6366f1))}.apexcharts-canvas:where(.apexcharts-igniteui-light){--apx-ink-card-bg: var(--ig-surface-overlay, #ffffff);--apx-ink-card-fg: var(--ig-surface-overlay-contrast, #1e293b);--apx-ink-card-border: var(--ig-gray-300, #e2e8f0);--apx-ink-card-hover: var(--ig-gray-100, #f1f5f9)}.apexcharts-canvas:where(.apexcharts-theme-dark.apexcharts-igniteui-dark){--apx-ink-card-bg: var(--ig-surface-overlay, #ffffff);--apx-ink-card-fg: var(--ig-surface-overlay-contrast, #1e293b);--apx-ink-card-border: var(--apx-menu-border-ig, #e2e8f0);--apx-ink-card-hover: var(--apx-menu-hover-ig, #f1f5f9)}:where(.apexcharts-igniteui) .apexcharts-context-menu,:where(.apexcharts-igniteui) .apexcharts-ink-card{font-family:var(--apx-font-family, var(--ig-font-family, Helvetica, Arial, sans-serif))}:where(.apexcharts-igniteui-light) .apexcharts-tooltip{--apx-tt-bg: var(--ig-surface-overlay, #ffffff);--apx-tt-border: var(--ig-gray-300, rgba(15, 23, 42, .12));--apx-tt-color: var(--ig-surface-overlay-contrast, #0f172a);--apx-tt-color-muted-ig: color-mix(in srgb, var(--ig-surface-overlay-contrast) 55%, transparent);--apx-tt-color-muted: var(--apx-tt-color-muted-ig, rgba(15, 23, 42, .55))}:where(.apexcharts-igniteui-dark) .apexcharts-tooltip.apexcharts-theme-dark{--apx-tt-bg: var(--ig-surface-overlay, #1c1c1f);--apx-tt-border: var(--ig-gray-300, rgba(255, 255, 255, .16));--apx-tt-color: var(--ig-surface-overlay-contrast, #f3f4f6);--apx-tt-color-muted-ig: color-mix(in srgb, var(--ig-surface-overlay-contrast) 55%, transparent);--apx-tt-color-muted: var(--apx-tt-color-muted-ig, rgba(243, 244, 246, .55))}:where(.apexcharts-igniteui-light) .apexcharts-xaxistooltip,:where(.apexcharts-igniteui-light) .apexcharts-yaxistooltip{--apx-axt-bg: var(--ig-surface-overlay, #ffffff);--apx-axt-border: var(--ig-gray-300, rgba(15, 23, 42, .08));--apx-axt-color: var(--ig-surface-overlay-contrast, #0f172a)}:where(.apexcharts-igniteui-dark) .apexcharts-xaxistooltip.apexcharts-theme-dark,:where(.apexcharts-igniteui-dark) .apexcharts-yaxistooltip.apexcharts-theme-dark{--apx-axt-bg: var(--ig-surface-overlay, #1c1c1f);--apx-axt-border: var(--ig-gray-300, rgba(255, 255, 255, .1));--apx-axt-color: var(--ig-surface-overlay-contrast, #f3f4f6)}:where(.apexcharts-igniteui-light) .apexcharts-menu{--apx-menu-bg: var(--ig-surface-overlay, rgba(255, 255, 255, .95));--apx-menu-fg: var(--ig-surface-overlay-contrast, currentColor);--apx-menu-border: var(--ig-gray-300, rgba(15, 23, 42, .08));--apx-menu-hover: var(--ig-gray-100, rgba(15, 23, 42, .06))}.apexcharts-theme-dark:where(.apexcharts-igniteui-dark) .apexcharts-menu{--apx-menu-bg: var(--ig-surface-overlay, rgba(28, 28, 31, .92));--apx-menu-fg: var(--ig-surface-overlay-contrast, #f3f4f6);--apx-menu-border: var(--ig-gray-300, rgba(255, 255, 255, .08));--apx-menu-hover: var(--ig-gray-100, rgba(255, 255, 255, .08))}";
ApexCharts.registerFeatures(
  /** @type {any} */
  {
    designSystemStyles: { name: "igniteui", css, adapter: b }
  }
);
export {
  default2 as default
};
