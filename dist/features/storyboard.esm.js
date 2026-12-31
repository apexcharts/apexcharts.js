var __defProp = Object.defineProperty;
var __defProps = Object.defineProperties;
var __getOwnPropDescs = Object.getOwnPropertyDescriptors;
var __getOwnPropSymbols = Object.getOwnPropertySymbols;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __propIsEnum = Object.prototype.propertyIsEnumerable;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __spreadValues = (a2, b2) => {
  for (var prop in b2 || (b2 = {}))
    if (__hasOwnProp.call(b2, prop))
      __defNormalProp(a2, prop, b2[prop]);
  if (__getOwnPropSymbols)
    for (var prop of __getOwnPropSymbols(b2)) {
      if (__propIsEnum.call(b2, prop))
        __defNormalProp(a2, prop, b2[prop]);
    }
  return a2;
};
var __spreadProps = (a2, b2) => __defProps(a2, __getOwnPropDescs(b2));
var __async = (__this, __arguments, generator) => {
  return new Promise((resolve, reject) => {
    var fulfilled = (value) => {
      try {
        step(generator.next(value));
      } catch (e2) {
        reject(e2);
      }
    };
    var rejected = (value) => {
      try {
        step(generator.throw(value));
      } catch (e2) {
        reject(e2);
      }
    };
    var step = (x2) => x2.done ? resolve(x2.value) : Promise.resolve(x2.value).then(fulfilled, rejected);
    step((generator = generator.apply(__this, __arguments)).next());
  });
};
/*!
 * ApexCharts v8.11.0
 * (c) 2018-2026 ApexCharts
 * License: https://apexcharts.com/license/ (MIT notices: NOTICE.md)
 */
import * as _core from "apexcharts/core";
import _core__default from "apexcharts/core";
import { default as default2 } from "apexcharts/core";
const t = globalThis.console;
function e(e2, ...n2) {
  t.error(e2, ...n2);
}
function n(e2) {
  t.warn(e2);
}
const r = ["community", "pro", "premium", "embedded", "oem"], s = { enterprise: "oem" }, i = { community: 0, pro: 1, premium: 2, embedded: 2, oem: 2 }, o = (t2) => r.includes(t2);
function l(t2) {
  if ("string" != typeof t2) return null;
  const e2 = t2.trim().toLowerCase();
  return o(e2) ? e2 : Object.prototype.hasOwnProperty.call(s, e2) ? s[e2] : null;
}
function a(t2) {
  const e2 = l(t2);
  return e2 ? i[e2] : null;
}
const u = /^\d{4}-\d{2}-\d{2}$/;
function d(t2) {
  if ("string" != typeof t2 || !u.test(t2)) return null;
  const e2 = Date.parse(t2);
  return Number.isNaN(e2) ? null : new Date(e2).toISOString().slice(0, 10) === t2 ? t2 : null;
}
const f = "APEX-", h = "APEX2-", p = "community", m = ["plan", "issueDate", "expiryDate", "sig"], g = /^[A-Za-z0-9_-]+$/, y = /* @__PURE__ */ new Date("2027-07-31T00:00:00Z"), v = "__apex_license_v1__";
function b() {
  const t2 = globalThis;
  let e2 = t2[v];
  return e2 || (e2 = { key: null, listeners: /* @__PURE__ */ new Set(), result: null }, t2[v] = e2), e2;
}
const w = class {
  static get licenseKey() {
    return b().key;
  }
  static set licenseKey(t2) {
    b().key = t2;
  }
  static get listeners() {
    return b().listeners;
  }
  static set validationResult(t2) {
    b().result = t2;
  }
  static getKey() {
    return this.licenseKey;
  }
  static getLicenseStatus() {
    if (!this.licenseKey) return { expired: false, signatureVerified: false, valid: false };
    const t2 = this.validateKey(this.licenseKey);
    return this.validationResult = t2, t2;
  }
  static isKeyValid(t2) {
    return !!t2 && this.validateKey(t2).valid;
  }
  static isLicenseValid() {
    return this.getLicenseStatus().valid;
  }
  static onChange(t2) {
    return this.listeners.add(t2), () => {
      this.listeners.delete(t2);
    };
  }
  static setLicense(t2) {
    var _a;
    var r2, s2, i2, o2;
    if (!t2) return this.licenseKey = null, void this.publish({ expired: false, signatureVerified: false, valid: false });
    const c = this.validateKey(t2);
    if (c.valid || t2 === this.licenseKey || !this.getLicenseStatus().valid) {
      if (c.valid && t2 !== this.licenseKey && this.licenseKey) {
        const t3 = this.getLicenseStatus(), e2 = t3.valid ? a(null == (r2 = t3.data) ? void 0 : r2.plan) : null, u2 = a(null == (s2 = c.data) ? void 0 : s2.plan);
        if (null !== e2 && null !== u2 && u2 < e2) return void n(`[Apex] Ignoring license key: its plan (${l(null == (i2 = c.data) ? void 0 : i2.plan)}) is lower than ${l(null == (o2 = t3.data) ? void 0 : o2.plan)}, the plan of the license already active on this page. Call setLicense("") first to replace it with a lower plan.`);
      }
      this.licenseKey = t2, this.publish(c), c.valid || e(`[Apex] ${c.message}`);
    } else n(`[Apex] Ignoring license key: ${(_a = c.message) != null ? _a : "it is not valid"} A valid license is already active on this page.`);
  }
  static validateKey(t2) {
    const e2 = this.parseKey(t2), n2 = this.validateStructure(t2, e2);
    if (!n2.valid || !(null == e2 ? void 0 : e2.signature)) return n2;
    const r2 = this.verdicts.get(this.verdictKey(e2, t2));
    return false === r2 ? { data: e2.data, expired: false, message: "Invalid license key. The license signature does not verify.", signatureVerified: true, valid: false } : (void 0 === r2 && this.verifySignature(t2, e2, n2), __spreadProps(__spreadValues({}, n2), { signatureVerified: true === r2 }));
  }
  static _resetSignatureState() {
    this.verdicts.clear(), this.verifying.clear(), this.warnedUnverifiable = false, this.epoch++;
  }
  static base64ToBytes(t2) {
    const e2 = t2.replace(/-/g, "+").replace(/_/g, "/"), n2 = e2.padEnd(4 * Math.ceil(e2.length / 4), "="), r2 = globalThis.atob;
    if ("function" != typeof r2) throw new Error("no base64 decoder available");
    const s2 = r2(n2), i2 = new Uint8Array(s2.length);
    for (let t3 = 0; t3 < s2.length; t3++) i2[t3] = s2.charCodeAt(t3);
    return i2;
  }
  static canonicalPayload(t2) {
    const e2 = t2.domains && t2.domains.length > 0 ? t2.domains.join(",") : "";
    return `v1|${t2.issueDate}|${t2.expiryDate}|${t2.plan}|${e2}`;
  }
  static canonicalPayloadV2(t2) {
    var _a;
    const e2 = t2.domains && t2.domains.length > 0 ? t2.domains.join(",") : "";
    return `v2|${t2.issueDate}|${t2.expiryDate}|${t2.plan}|${e2}|${(_a = t2.project) != null ? _a : ""}`;
  }
  static notify(t2) {
    for (const e2 of this.listeners) try {
      e2(t2);
    } catch (e3) {
    }
  }
  static parseKey(t2) {
    if ("string" != typeof t2) return null;
    if (t2.startsWith(h)) return this.parseKeyV2(t2.slice(6));
    if (!t2.startsWith(f)) return null;
    const e2 = t2.slice(5);
    if (!e2) return null;
    try {
      const t3 = new TextDecoder().decode(this.base64ToBytes(e2)), n2 = JSON.parse(t3);
      return n2.issueDate && n2.expiryDate && n2.plan ? { data: { domains: Array.isArray(n2.domains) ? n2.domains : void 0, expiryDate: n2.expiryDate, issueDate: n2.issueDate, plan: n2.plan, valid: true }, format: "v1", signature: "string" == typeof n2.sig && n2.sig ? n2.sig : null } : null;
    } catch (e3) {
      return null;
    }
  }
  static parseKeyV2(t2) {
    const e2 = t2.split(".");
    if (2 !== e2.length || !e2.every(((t3) => g.test(t3)))) return null;
    const [n2, r2] = e2;
    try {
      const t3 = JSON.parse(new TextDecoder().decode(this.base64ToBytes(n2)));
      if (!t3 || "object" != typeof t3 || Array.isArray(t3)) return null;
      const e3 = t3;
      if (m.some(((t4) => Object.prototype.hasOwnProperty.call(e3, t4)))) return null;
      const { domains: s2, exp: i2, iat: o2, project: l2, tier: a2, v: c } = e3, u2 = (t4) => null !== d(t4), f2 = (t4) => "string" == typeof t4 && "" !== t4 && !t4.includes("|") && !t4.includes(",");
      return 2 === c && a2 === p && u2(o2) && u2(i2) && ((void 0 === l2 || f2(l2)) && (void 0 === s2 || Array.isArray(s2) && s2.every(f2))) ? { data: __spreadProps(__spreadValues({ domains: s2, expiryDate: i2, issueDate: o2, plan: p }, void 0 === l2 ? {} : { project: l2 }), { valid: true }), format: "v2", signature: r2 } : null;
    } catch (e3) {
      return null;
    }
  }
  static verdictKey(t2, e2) {
    return `${t2.format}:${e2}`;
  }
  static publish(t2) {
    this.validationResult = t2, this.notify(t2);
  }
  static validateStructure(t2, e2) {
    const n2 = (t3) => ({ expired: false, message: t3, signatureVerified: false, valid: false });
    if ("string" != typeof t2 || !t2.startsWith(f) && !t2.startsWith(h)) return n2('Invalid license key format. License key must start with "APEX-" or "APEX2-".');
    if (!e2) return n2("Invalid license key. Unable to decode license data.");
    const { data: r2, format: s2, signature: i2 } = e2;
    if ("v1" === s2 && l(r2.plan) === p) return n2("Invalid license key. Community keys use the APEX2 format.");
    if ("v2" === s2 && !i2) return n2("Invalid license key. Unable to decode license data.");
    if (!i2 && /* @__PURE__ */ new Date() >= y) return n2("This license key is in the old unsigned format, which is no longer accepted. Please request a replacement key.");
    if (new Date(r2.expiryDate) < /* @__PURE__ */ new Date()) return { data: r2, expired: true, message: `License expired on ${r2.expiryDate}. Please renew your license.`, signatureVerified: false, valid: false };
    if (r2.domains && r2.domains.length > 0) {
      const t3 = "undefined" == typeof location ? "" : location.hostname;
      if (!r2.domains.some(((e3) => t3 === e3 || t3.endsWith(`.${e3}`)))) return { data: r2, expired: false, message: `License is not valid for this domain (${t3}). Allowed domains: ${r2.domains.join(", ")}.`, signatureVerified: false, valid: false };
    }
    return { data: r2, expired: false, signatureVerified: false, valid: true };
  }
  static verifySignature(t2, r2, s2) {
    return __async(this, null, function* () {
      var i2;
      const o2 = this.verdictKey(r2, t2);
      if (this.verifying.has(o2) || this.verdicts.has(o2)) return;
      this.verifying.add(o2);
      const l2 = this.epoch, a2 = null == (i2 = globalThis.crypto) ? void 0 : i2.subtle, c = "v2" === r2.format ? this.publicKeysSpkiV2 : this.publicKeysSpki, u2 = "v2" === r2.format ? this.canonicalPayloadV2(r2.data) : this.canonicalPayload(r2.data);
      if (!a2 || 0 === c.length) return this.verifying.delete(o2), void (this.warnedUnverifiable || (this.warnedUnverifiable = true, n(a2 ? "[Apex] No license signing key is configured in this build, so license signatures cannot be verified." : "[Apex] Web Crypto is unavailable (a secure context is required), so the license signature cannot be verified.")));
      const d2 = new TextEncoder().encode(u2);
      let f2 = false;
      for (const t3 of c) {
        try {
          const e2 = yield a2.importKey("spki", this.base64ToBytes(t3), { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"]);
          f2 = yield a2.verify({ hash: "SHA-256", name: "ECDSA" }, e2, this.base64ToBytes(r2.signature), d2);
        } catch (e2) {
          f2 = false;
        }
        if (f2) break;
      }
      if (this.verifying.delete(o2), this.epoch !== l2) return;
      if (this.verdicts.set(o2, f2), f2) {
        const e2 = __spreadProps(__spreadValues({}, s2), { signatureVerified: true });
        return void (this.licenseKey === t2 ? this.publish(e2) : this.notify(e2));
      }
      const h2 = "Invalid license key. The license signature does not verify.", p2 = { data: r2.data, expired: false, message: h2, signatureVerified: true, valid: false };
      this.licenseKey === t2 ? this.publish(p2) : this.notify(p2), e(`[Apex] ${h2}`);
    });
  }
};
w.publicKeysSpki = ["MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEQIaK9UMD6n0oR/FIy8QdL0uSzKMQlf1BB+tOrji4/WuHsyRNxeDhVykoSsNURozMi1xhmqWvBH1L//xIfugTPA=="], w.publicKeysSpkiV2 = ["MFkwEwYHKoZIzj0CAQYIKoZIzj0DAQcDQgAEpwDNdz3w4I6jQrorDPkW0LgWIfCaESxKjuVBkXyEHudbaUyTl0bctdy8MRzuzjG6O6ASom8jlL9GmoZflCzi/w=="], w.verdicts = /* @__PURE__ */ new Map(), w.verifying = /* @__PURE__ */ new Set(), w.warnedUnverifiable = false, w.epoch = 0;
let M = w;
const x = /* @__PURE__ */ new Set();
function S() {
  var t2;
  const e2 = M.getLicenseStatus();
  return e2.valid ? l(null == (t2 = e2.data) ? void 0 : t2.plan) : null;
}
function A(t2) {
  var e2;
  try {
    const s2 = M.getLicenseStatus();
    if (!s2.valid) return false;
    const o2 = null == (e2 = s2.data) ? void 0 : e2.plan, a2 = l(o2);
    if (a2) return i[a2] >= i[t2];
    const c = "string" == typeof o2 && o2.trim() ? o2.trim() : "(missing)";
    return x.has(c) || (x.add(c), n(`[apex] licence plan ${JSON.stringify(c)} is not a known plan, so plan-gated features are being allowed. Expected one of: ${r.join(", ")}.`)), true;
  } catch (e3) {
    return false;
  }
}
const K = class {
  static applyStyles(t2) {
    Object.assign(t2.style, this.CRITICAL_STYLES, { backgroundImage: this.createWatermarkPattern(), backgroundRepeat: "repeat" });
  }
  static node(t2) {
    if (!t2) return null;
    for (const e2 of Array.from(t2.children)) if (e2.hasAttribute(this.WATERMARK_ATTR)) return e2;
    return null;
  }
  static add(t2, e2) {
    var _a;
    return t2 && "undefined" != typeof document ? (this.setManaged(t2, e2), this.explainPlan((_a = null == e2 ? void 0 : e2.requires) != null ? _a : this.DEFAULT_REQUIRES), this.paint(t2)) : null;
  }
  static exists(t2) {
    return !!this.node(t2);
  }
  static remove(t2, e2) {
    t2 && (this.setManaged(t2, e2), this.erase(t2));
  }
  static untrack(t2) {
    this.managed.delete(t2);
  }
  static createWatermarkPattern() {
    const t2 = this.WATERMARK_TEXT;
    return `url("data:image/svg+xml,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="300" height="200">
        <text
          x="50%"
          y="50%"
          dominant-baseline="middle"
          text-anchor="middle"
          font-family="-apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Arial, sans-serif"
          font-size="18"
          font-weight="600"
          fill="rgba(134, 134, 134, 0.1)"
          transform="rotate(-35, 100, 60)"
        >${t2}</text>
      </svg>
    `.trim())}")`;
  }
  static explainPlan(t2) {
    const e2 = S();
    if (!e2 || A(t2)) return;
    const r2 = `${e2}>${t2}`;
    this.explainedPlans.has(r2) || (this.explainedPlans.add(r2), n(`[Apex] The license key is valid, but its plan (${e2}) does not include a product on this page that needs ${t2} or higher, so that product keeps the trial watermark.`));
  }
  static erase(t2) {
    var e2;
    null == (e2 = this.node(t2)) || e2.remove();
  }
  static paint(t2) {
    let e2 = this.node(t2);
    return e2 || (e2 = document.createElement("div"), e2.setAttribute(this.WATERMARK_ATTR, ""), t2.appendChild(e2)), this.applyStyles(e2), "function" == typeof getComputedStyle && "static" === getComputedStyle(t2).position && (t2.style.position = "relative"), e2;
  }
  static reconcile() {
    for (const [t2, e2] of this.managed) t2.isConnected ? A(e2) ? this.erase(t2) : (this.explainPlan(e2), this.paint(t2)) : this.managed.delete(t2);
  }
  static setManaged(t2, e2) {
    var _a;
    false !== (null == e2 ? void 0 : e2.manage) ? this.track(t2, (_a = null == e2 ? void 0 : e2.requires) != null ? _a : this.DEFAULT_REQUIRES) : this.managed.delete(t2);
  }
  static track(t2, e2) {
    this.managed.set(t2, e2), this.subscribed || (this.subscribed = true, M.onChange((() => {
      this.reconcile();
    })));
  }
};
K.WATERMARK_ATTR = "data-apexcharts-watermark", K.WATERMARK_TEXT = "APEXCHARTS", K.ATTR = "data-apexcharts-watermark", K.DEFAULT_REQUIRES = "pro", K.CRITICAL_STYLES = { bottom: "0", display: "block", left: "0", msUserSelect: "none", opacity: "1", pointerEvents: "none", position: "absolute", right: "0", top: "0", userSelect: "none", visibility: "visible", webkitUserSelect: "none", zIndex: "10000" }, K.managed = /* @__PURE__ */ new Map(), K.subscribed = false, K.explainedPlans = /* @__PURE__ */ new Set();
let O = K;
function Rt(t2) {
  const e2 = t2.getRootNode ? t2.getRootNode() : null;
  return e2 && (9 === e2.nodeType || 11 === e2.nodeType && "host" in e2) ? e2 : t2.ownerDocument || document;
}
function Kt(t2, e2) {
  const n2 = Rt(t2), r2 = n2.querySelector(e2);
  if (r2) return r2;
  const s2 = t2.ownerDocument;
  return s2 && s2 !== n2 ? s2.querySelector(e2) : null;
}
function Ot(t2, e2) {
  const n2 = Rt(t2), r2 = Array.from(n2.querySelectorAll(e2));
  if (r2.length) return r2;
  const s2 = t2.ownerDocument;
  return s2 && s2 !== n2 ? Array.from(s2.querySelectorAll(e2)) : [];
}
const Environment = _core.__apex_Environment_Environment;
const prefersReducedMotion = _core.__apex_Animations_prefersReducedMotion;
const PRICING_URL = "https://apexcharts.com/pricing";
const STATE_KEY = "__apexcharts_license_enforcer_v1__";
if (!/** @type {any} */
globalThis[STATE_KEY]) {
  globalThis[STATE_KEY] = {
    perspectivesTokenDecoded: false,
    enforced: /* @__PURE__ */ new Set()
  };
}
const state = (
  /** @type {any} */
  globalThis[STATE_KEY]
);
const enforced = state.enforced;
function markPerspectivesTokenDecoded() {
  state.perspectivesTokenDecoded = true;
  reevaluateLicenseAcrossCharts();
}
function premiumFeaturesInUse(w2, ctx) {
  var _a;
  const chart = w2 && w2.config && w2.config.chart || {};
  const used = [];
  if (chart.type === "unit") used.push("unit");
  if (chart.requestedType === "raincloud") used.push("raincloud");
  if (ctx.trellis && typeof ctx.trellis.isActive === "function" && ctx.trellis.isActive()) {
    used.push("trellis");
  }
  if (ctx.storyboard && ctx.storyboard._used) used.push("storyboard");
  const link = chart.link;
  if (ctx.linkedViews && link && (link.enabled === true || typeof link.dimension === "function")) {
    used.push("link");
  }
  if (ctx.ink && chart.ink && chart.ink.enabled === true) used.push("ink");
  if (ctx.measure && chart.measure && chart.measure.enabled === true) {
    used.push("measure");
  }
  if (ctx.contextMenu && chart.contextMenu && chart.contextMenu.enabled === true) {
    used.push("context-menu");
  }
  if (ctx.perspectives && (ctx.perspectives._used || state.perspectivesTokenDecoded)) {
    used.push("perspectives");
  }
  if (ctx.history && chart.history && chart.history.enabled === true) {
    used.push("history");
  }
  if ((_a = ctx._highlightFilter) == null ? void 0 : _a.isActive()) used.push("highlight-filter");
  return used;
}
function resolveKey(w2) {
  const perChart = w2 && w2.config && w2.config.chart && w2.config.chart.license;
  if (perChart) return perChart;
  const singleton = M.getKey();
  if (singleton) return singleton;
  const apex = Environment.getApex();
  if (apex && apex.license) return apex.license;
  return null;
}
const PREMIUM_PLANS = /* @__PURE__ */ new Set(["premium", "embedded", "oem"]);
function licensedForPremium(key) {
  if (!key) return false;
  const result = M.validateKey(key);
  if (!result.valid) return false;
  const plan = l(result.data && result.data.plan);
  return plan !== null && PREMIUM_PLANS.has(plan);
}
function reinstateWatermark(ctx, elWrap) {
  const node = O.add(elWrap, { manage: false });
  ctx._wmPainted = true;
  if (!node || typeof MutationObserver === "undefined") return;
  if (ctx._wmNodeObserver && ctx._wmObservedNode === node) return;
  if (ctx._wmNodeObserver) ctx._wmNodeObserver.disconnect();
  const nodeObs = new MutationObserver(() => {
    const n2 = O.node(elWrap);
    if (!n2) return;
    nodeObs.disconnect();
    O.applyStyles(n2);
    nodeObs.takeRecords();
    nodeObs.observe(n2, { attributes: true, attributeFilter: ["style"] });
  });
  nodeObs.observe(node, { attributes: true, attributeFilter: ["style"] });
  ctx._wmNodeObserver = nodeObs;
  ctx._wmObservedNode = node;
}
function addWatermark(ctx, elWrap) {
  reinstateWatermark(ctx, elWrap);
  if (typeof MutationObserver === "undefined") return;
  if (ctx._wmWrapObserver && ctx._wmObservedWrap === elWrap) return;
  if (ctx._wmWrapObserver) ctx._wmWrapObserver.disconnect();
  const wrapObs = new MutationObserver(() => {
    if (!O.node(elWrap)) reinstateWatermark(ctx, elWrap);
  });
  wrapObs.observe(elWrap, { childList: true });
  ctx._wmWrapObserver = wrapObs;
  ctx._wmObservedWrap = elWrap;
}
function teardownWatermark(ctx, elWrap) {
  if (!ctx._wmPainted) return;
  ctx._wmPainted = false;
  if (ctx._wmWrapObserver) {
    ctx._wmWrapObserver.disconnect();
    ctx._wmWrapObserver = null;
  }
  if (ctx._wmNodeObserver) {
    ctx._wmNodeObserver.disconnect();
    ctx._wmNodeObserver = null;
  }
  ctx._wmObservedNode = null;
  ctx._wmObservedWrap = null;
  const wrap = elWrap || ctx.w && ctx.w.dom && ctx.w.dom.elWrap;
  if (wrap) O.remove(wrap, { manage: false });
}
function notifyTrial(ctx, key, features) {
  if (ctx._premiumLicenseNotified) return;
  ctx._premiumLicenseNotified = true;
  const many = features.length > 1;
  if (!key) {
    console.warn(
      `[ApexCharts] Premium feature${many ? "s" : ""} in use (${features.join(", ")}) without a license. Running in trial mode with a watermark. Get a license: ${PRICING_URL}`
    );
    return;
  }
  const result = M.validateKey(key);
  if (result.valid) {
    const plan = result.data && result.data.plan || "current";
    console.warn(
      `[ApexCharts] Premium feature${many ? "s" : ""} in use (${features.join(", ")}) require a Premium or OEM license; the ${plan} plan does not include ${many ? "them" : "it"}. Running in trial mode with a watermark. Upgrade: ${PRICING_URL}`
    );
    return;
  }
  if (key !== M.getKey()) {
    console.error(`[Apex] ${result.message}`);
  }
}
function enforceLicense(w2, ctx) {
  try {
    if (!Environment.isBrowser()) return;
    if (w2 && w2.globals && w2.globals.isDestroyed) {
      enforced.delete(ctx);
      return;
    }
    const elWrap = w2 && w2.dom && w2.dom.elWrap;
    if (!elWrap) return;
    const features = premiumFeaturesInUse(w2, ctx);
    if (features.length === 0) {
      enforced.delete(ctx);
      teardownWatermark(ctx, elWrap);
      return;
    }
    enforced.add(ctx);
    const key = resolveKey(w2);
    if (licensedForPremium(key)) {
      teardownWatermark(ctx, elWrap);
      return;
    }
    addWatermark(ctx, elWrap);
    notifyTrial(ctx, key, features);
  } catch (e2) {
  }
}
function reevaluateLicenseAcrossCharts() {
  if (!Environment.isBrowser()) return;
  const visited = /* @__PURE__ */ new Set();
  const apex = Environment.getApex();
  const instances = apex && apex._chartInstances;
  if (Array.isArray(instances)) {
    instances.forEach((entry) => {
      const chart = entry && entry.chart;
      if (chart && chart.w && !chart.w.globals.isDestroyed) {
        visited.add(chart);
        enforceLicense(chart.w, chart);
      }
    });
  }
  Array.from(enforced).forEach((ctx) => {
    const w2 = ctx && ctx.w;
    const elWrap = w2 && w2.dom && w2.dom.elWrap;
    if (!w2 || w2.globals.isDestroyed || !elWrap || elWrap.isConnected === false) {
      enforced.delete(ctx);
      return;
    }
    if (visited.has(ctx)) return;
    enforceLicense(w2, ctx);
  });
}
M.onChange(reevaluateLicenseAcrossCharts);
class Storyboard {
  /**
   * @param {import('../../types/internal').ChartStateW} w
   * @param {import('../../types/internal').ChartContext} ctx
   */
  constructor(w2, ctx) {
    this.w = w2;
    this.ctx = ctx;
    this._beats = [];
    this._observer = null;
    this._activeIndex = -1;
    this._animate = true;
    this._warnedNoPerspectives = false;
    this._used = false;
  }
  /**
   * Bind beats to scroll position. Rebinding replaces the previous binding.
   * @param {{
   *   beats?: Array<{ el?: Element, selector?: string, key?: string, view?: any, announce?: string, onEnter?: (chart: any, info: StoryboardBeatInfo) => void }>,
   *   scroller?: Element | string,
   *   offset?: number,
   *   animate?: boolean,
   * }} [opts]
   * @returns {number} the number of beats bound
   */
  bind(opts = {}) {
    var _a;
    this.unbind();
    if (!Environment.isBrowser()) return 0;
    const doc = this.ctx.el && this.ctx.el.ownerDocument;
    if (!doc || typeof IntersectionObserver === "undefined") return 0;
    let root = null;
    if (opts.scroller) {
      root = typeof opts.scroller === "string" ? Kt(this.ctx.el, opts.scroller) : opts.scroller;
    }
    this._beats = this._resolveBeats(this.ctx.el, root, opts.beats);
    if (!this._beats.length) return 0;
    this._animate = opts.animate !== false;
    const offset = Math.min(Math.max((_a = opts.offset) != null ? _a : 0.5, 0), 1);
    const top = +(offset * 100).toFixed(3);
    const bottom = +(100 - offset * 100).toFixed(3);
    this._observer = new IntersectionObserver(
      (entries) => this._onIntersect(entries),
      { root, rootMargin: `-${top}% 0px -${bottom}%`, threshold: 0 }
    );
    this._beats.forEach((b2) => {
      var _a2;
      return (_a2 = this._observer) == null ? void 0 : _a2.observe(b2.el);
    });
    this._used = true;
    enforceLicense(this.w, this.ctx);
    return this._beats.length;
  }
  /**
   * Normalize the beats option, or auto-discover [data-apex-beat] elements in
   * document order when no explicit list is given. Selectors resolve in the
   * chart's own root first, so beats beside a chart in a shadow root are found.
   * @param {Element} chartEl
   * @param {Element | null} root
   * @param {Array<any>} [beatsOpt]
   * @returns {StoryboardBeat[]}
   * @private
   */
  _resolveBeats(chartEl, root, beatsOpt) {
    const beats = [];
    if (Array.isArray(beatsOpt)) {
      beatsOpt.forEach((b2, i2) => {
        var _a, _b;
        if (!b2) return;
        const el = b2.el && typeof b2.el === "object" ? b2.el : b2.selector ? Kt(chartEl, b2.selector) : null;
        if (!el) {
          console.warn(
            `apexcharts: storyboard beat ${i2} has no resolvable element; skipped.`
          );
          return;
        }
        beats.push({
          el,
          key: (_b = (_a = b2.key) != null ? _a : el.getAttribute("data-apex-beat")) != null ? _b : String(i2),
          view: b2.view,
          options: b2.options,
          announce: b2.announce,
          onEnter: typeof b2.onEnter === "function" ? b2.onEnter : void 0,
          // Set here, never read from the beat: page code built this view.
          trusted: true
        });
      });
      return beats;
    }
    const found = root ? Array.from(root.querySelectorAll("[data-apex-beat]")) : Ot(chartEl, "[data-apex-beat]");
    found.forEach((el, i2) => {
      beats.push({
        el,
        key: el.getAttribute("data-apex-beat") || String(i2),
        view: el.getAttribute("data-apex-view") || void 0,
        options: void 0,
        announce: el.getAttribute("data-apex-announce") || void 0,
        onEnter: void 0,
        trusted: false
      });
    });
    return beats;
  }
  /**
   * @param {IntersectionObserverEntry[]} entries
   * @private
   */
  _onIntersect(entries) {
    entries.forEach((entry) => {
      const idx = this._beats.findIndex((b2) => b2.el === entry.target);
      if (idx < 0) return;
      if (entry.isIntersecting) {
        this._activate(idx);
      } else if (idx === this._activeIndex && entry.rootBounds) {
        if (entry.boundingClientRect.top >= entry.rootBounds.bottom && idx > 0) {
          this._activate(idx - 1);
        }
      }
    });
  }
  /**
   * Activate a beat: apply its view token, run its callback, announce it and
   * fire `beatChange`. Idempotent per beat (re-activating the current beat is
   * a no-op), so IO chatter never re-applies a view.
   * @param {number} idx
   * @param {{ animate?: boolean }} [opts]
   * @private
   */
  _activate(idx, opts = {}) {
    var _a, _b;
    if (idx === this._activeIndex) return;
    const beat = this._beats[idx];
    if (!beat) return;
    const direction = idx > this._activeIndex ? "down" : "up";
    this._activeIndex = idx;
    const animate = (opts.animate !== void 0 ? opts.animate : this._animate) && !prefersReducedMotion();
    if (beat.view != null || beat.options) {
      if (this.ctx.perspectives) {
        const v2 = (_a = beat.view) != null ? _a : {};
        const token = typeof v2 === "string" || v2.view ? v2 : { view: this._normalizeView(v2) };
        this.ctx.perspectives._applyToken(
          token,
          { animate, mergeOptions: beat.options },
          beat.trusted === true
        );
      } else if (!this._warnedNoPerspectives) {
        this._warnedNoPerspectives = true;
        console.warn(
          'apexcharts: storyboard beats carry views but the perspectives feature is not bundled. import "apexcharts/features/storyboard" (which includes it) or drive beats via onEnter.'
        );
      }
    }
    const info = { index: idx, key: beat.key, el: beat.el, direction };
    if (beat.onEnter) beat.onEnter(this.ctx, info);
    if (beat.announce) this._announce(beat.announce);
    if (typeof this.w.config.chart.events.beatChange === "function") {
      this.w.config.chart.events.beatChange(this.ctx, info);
    }
    (_b = this.ctx.events) == null ? void 0 : _b.fireEvent("beatChange", [this.ctx, info]);
  }
  /**
   * Fill in the parts of a hand-authored (bare) ViewState that would
   * otherwise LEAK between beats. updateOptions merges objects, so a beat
   * listing only xaxis annotations would keep a previous beat's point
   * annotations; padding every annotation kind with an empty array makes
   * each beat fully describe its own state, which is what allows scrubbing
   * in both directions. Full tokens (from capture()/encode()) already carry
   * the complete set and never pass through here.
   * @param {any} view
   * @returns {any}
   * @private
   */
  _normalizeView(view) {
    const provided = view.annotations && view.annotations.static || {};
    return __spreadProps(__spreadValues({}, view), {
      annotations: {
        static: __spreadValues({
          points: [],
          xaxis: [],
          yaxis: [],
          texts: [],
          images: []
        }, provided),
        dynamic: view.annotations && view.annotations.dynamic || []
      }
    });
  }
  /**
   * Programmatically jump to a beat by index or author key (also usable
   * without scrolling, e.g. from next/prev buttons).
   * @param {number | string} indexOrKey
   * @param {{ animate?: boolean }} [opts]
   */
  goTo(indexOrKey, opts = {}) {
    const idx = typeof indexOrKey === "number" ? indexOrKey : this._beats.findIndex((b2) => b2.key === indexOrKey);
    if (idx >= 0 && idx < this._beats.length) this._activate(idx, opts);
  }
  /**
   * @returns {{ index: number, key: string | null } | null} the active beat
   */
  current() {
    if (this._activeIndex < 0) return null;
    const beat = this._beats[this._activeIndex];
    return { index: this._activeIndex, key: beat ? beat.key : null };
  }
  /** Disconnect the observer and drop the beat list. */
  unbind() {
    if (this._observer) {
      this._observer.disconnect();
      this._observer = null;
    }
    this._beats = [];
    this._activeIndex = -1;
    this._used = false;
    enforceLicense(this.w, this.ctx);
  }
  /** Full-destroy cleanup (called from Destroy). */
  teardown() {
    this.unbind();
  }
  /**
   * Push a beat's announcement to the chart's visually-hidden aria-live
   * status region so screen-reader users follow the story too. No-op when
   * announcements are disabled or the region is absent.
   * @param {string} message
   * @private
   */
  _announce(message) {
    const w2 = this.w;
    if (!w2.config.chart.accessibility.announcements.enabled) return;
    const baseEl = w2.dom.baseEl;
    if (!baseEl) return;
    const region = baseEl.querySelector(".apexcharts-sr-status");
    if (!region) return;
    region.textContent = "";
    setTimeout(() => {
      region.textContent = message;
    }, 0);
  }
}
const Utils = _core.__apex_Utils;
const VIEWSTATE_VERSION = 1;
function axisWindow(min, max) {
  const hasMin = min !== void 0 && min !== null;
  const hasMax = max !== void 0 && max !== null;
  if (!hasMin && !hasMax) return null;
  return { min: hasMin ? min : null, max: hasMax ? max : null };
}
function cloneSelection(sel) {
  if (!Array.isArray(sel)) return [];
  return sel.map((a2) => Array.isArray(a2) ? a2.slice() : a2);
}
function annotationKind(method, ctx) {
  if (typeof method !== "function" || !ctx) return null;
  if (method === ctx.addXaxisAnnotation) return "xaxis";
  if (method === ctx.addYaxisAnnotation) return "yaxis";
  if (method === ctx.addPointAnnotation) return "point";
  return null;
}
function addMethodName(kind) {
  switch (kind) {
    case "xaxis":
      return "addXaxisAnnotation";
    case "yaxis":
      return "addYaxisAnnotation";
    case "point":
      return "addPointAnnotation";
    default:
      return null;
  }
}
function captureAnnotations(w2, ctx) {
  const staticAnno = w2.config.annotations ? Utils.clone(w2.config.annotations) : null;
  const dynamic = [];
  const mem = w2.globals.memory && w2.globals.memory.methodsToExec || [];
  for (const entry of mem) {
    if (!entry || entry.label !== "addAnnotation") continue;
    const kind = annotationKind(entry.method, ctx);
    if (!kind) continue;
    dynamic.push({ kind, params: Utils.clone(entry.params) });
  }
  return { static: staticAnno, dynamic };
}
function captureMeasure(ctx) {
  const m2 = ctx && ctx.measure;
  if (!m2 || typeof m2.getPins !== "function") return null;
  const pins = m2.getPins();
  return Array.isArray(pins) && pins.length ? { pins } : null;
}
function captureViewState(w2, ctx) {
  var _a, _b;
  const cfgX = w2.config.xaxis || {};
  const cfgYArr = Array.isArray(w2.config.yaxis) ? w2.config.yaxis : w2.config.yaxis ? [w2.config.yaxis] : [];
  const yWindows = cfgYArr.map(
    (y2) => axisWindow(y2 && y2.min, y2 && y2.max)
  );
  const anyY = yWindows.some((yw) => yw !== null);
  const theme = w2.config.theme;
  const drilldown = ctx && ctx.drilldown;
  return {
    v: VIEWSTATE_VERSION,
    window: {
      xaxis: axisWindow(cfgX.min, cfgX.max),
      yaxis: anyY ? yWindows : null
    },
    zoomed: !!w2.interact.zoomed,
    collapsed: (w2.globals.collapsedSeriesIndices || []).slice(),
    ancillaryCollapsed: (w2.globals.ancillaryCollapsedSeriesIndices || []).slice(),
    selectedDataPoints: cloneSelection(w2.interact.selectedDataPoints),
    theme: theme ? {
      mode: (_a = theme.mode) != null ? _a : null,
      palette: (_b = theme.palette) != null ? _b : null,
      // A palette the chart only defaulted to keeps following the mode
      // once restored; without this the restore would name it.
      paletteExplicit: !!w2.globals.themePaletteExplicit
    } : null,
    locale: w2.config.chart && w2.config.chart.defaultLocale || null,
    annotations: captureAnnotations(w2, ctx),
    drill: drilldown && drilldown.depth > 0 ? { path: drilldown.path.slice() } : null,
    measure: captureMeasure(ctx)
  };
}
function applyCollapsedSet(ctx, targetCollapsed, targetAncillary) {
  const w2 = ctx.w;
  if (targetCollapsed == null && targetAncillary == null) return;
  const names = w2.globals.seriesNames || [];
  const target = /* @__PURE__ */ new Set([
    ...targetCollapsed || [],
    ...targetAncillary || []
  ]);
  const current = /* @__PURE__ */ new Set([
    ...w2.globals.collapsedSeriesIndices || [],
    ...w2.globals.ancillaryCollapsedSeriesIndices || []
  ]);
  for (let realIndex = 0; realIndex < names.length; realIndex++) {
    const name = names[realIndex];
    if (name == null) continue;
    const shouldCollapse = target.has(realIndex);
    const isCollapsed = current.has(realIndex);
    if (shouldCollapse && !isCollapsed) {
      ctx.hideSeries(name);
    } else if (!shouldCollapse && isCollapsed) {
      ctx.showSeries(name);
    }
  }
}
function restoreSelection(ctx, selectedDataPoints) {
  if (!Array.isArray(selectedDataPoints)) return;
  ctx.w.interact.selectedDataPoints = cloneSelection(selectedDataPoints);
}
function applyViewState(ctx, view, { animate = true, mergeOptions } = {}) {
  var _a, _b;
  if (!ctx || !view) return;
  if (typeof view.v === "number" && view.v > VIEWSTATE_VERSION) {
    console.warn(
      `[apexcharts] ViewState v${view.v} is newer than this build understands (v${VIEWSTATE_VERSION}); applying best-effort.`
    );
  }
  ctx.clearAnnotations();
  const options = mergeOptions ? Utils.clone(mergeOptions) : {};
  const xw = view.window && view.window.xaxis;
  options.xaxis = Object.assign(
    {},
    options.xaxis,
    xw ? { min: (_a = xw.min) != null ? _a : void 0, max: (_b = xw.max) != null ? _b : void 0 } : { min: void 0, max: void 0 }
  );
  const yw = view.window && view.window.yaxis;
  if (Array.isArray(yw)) {
    options.yaxis = yw.map(
      (y2) => {
        var _a2, _b2;
        return y2 ? { min: (_a2 = y2.min) != null ? _a2 : void 0, max: (_b2 = y2.max) != null ? _b2 : void 0 } : {};
      }
    );
  }
  if (view.theme) {
    const theme = {};
    if (view.theme.mode != null) theme.mode = view.theme.mode;
    if (view.theme.palette != null) theme.palette = view.theme.palette;
    if (Object.keys(theme).length) {
      options.theme = Object.assign({}, options.theme, theme);
    }
  }
  if (view.annotations && view.annotations.static) {
    options.annotations = Utils.clone(view.annotations.static);
  }
  ctx.updateOptions(
    options,
    false,
    animate,
    false,
    false
  );
  restorePaletteChoice(ctx.w, view.theme);
  applyViewInteraction(ctx, view);
}
function restorePaletteChoice(w2, theme) {
  if (!w2 || !theme || theme.palette == null) return;
  w2.globals.themePaletteExplicit = typeof theme.paletteExplicit === "boolean" ? theme.paletteExplicit : theme.palette !== (w2.config.theme.mode === "dark" ? "palette4" : "palette1");
}
function applyViewInteraction(ctx, view) {
  if (!ctx || !view) return;
  const w2 = ctx.w;
  w2.interact.zoomed = !!view.zoomed;
  applyCollapsedSet(ctx, view.collapsed, view.ancillaryCollapsed);
  if (view.annotations && Array.isArray(view.annotations.dynamic)) {
    view.annotations.dynamic.forEach((a2) => {
      const method = addMethodName(a2.kind);
      if (method && typeof ctx[method] === "function") {
        ctx[method](a2.params, true);
      }
    });
  }
  restoreSelection(ctx, view.selectedDataPoints);
  if (view.locale && view.locale !== w2.config.chart.defaultLocale) {
    ctx.setLocale(view.locale);
  }
  if (ctx.measure && typeof ctx.measure.setPins === "function") {
    ctx.measure.setPins(view.measure && view.measure.pins || []);
  }
}
function textAsHtml(value) {
  return String(value != null ? value : "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
new Set(
  "style href xlinkhref src srcset srcdoc action formaction data background poster ping codebase dynsrc lowsrc".split(
    " "
  )
);
new Set(
  "a abbr address b bdi bdo big blockquote br caption center cite code col colgroup dd del details dfn div dl dt em figcaption figure font h1 h2 h3 h4 h5 h6 hr i img ins kbd label li mark nobr ol p pre q rp rt ruby s samp small span strike strong sub summary sup table tbody td tfoot th thead time tr tt u ul var wbr".split(
    " "
  )
);
new Set(
  "abbr align alt bgcolor border cellpadding cellspacing class color colspan datetime dir face headers height hidden lang nowrap open reversed role rowspan scope size span start tabindex title translate valign width".split(
    " "
  )
);
const PERSPECTIVE_VERSION = 1;
const HASH_KEY = "apex";
const DEFAULT_SERIALIZE_OPTIONS = ["theme", "xaxis", "yaxis", "title", "subtitle"];
const UNSAFE_KEYS = ["__proto__", "constructor", "prototype"];
const TOKEN_DENIED_OPTIONS = ["chart", "series", "tooltip", "responsive"];
function toBase64(str) {
  if (typeof Buffer !== "undefined") {
    return Buffer.from(str, "utf-8").toString("base64");
  }
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  for (let i2 = 0; i2 < bytes.length; i2++) bin += String.fromCharCode(bytes[i2]);
  return btoa(bin);
}
function fromBase64(b64) {
  if (typeof Buffer !== "undefined") {
    return Buffer.from(b64, "base64").toString("utf-8");
  }
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i2 = 0; i2 < bin.length; i2++) bytes[i2] = bin.charCodeAt(i2);
  return new TextDecoder().decode(bytes);
}
function base64urlEncode(str) {
  return toBase64(str).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function base64urlDecode(b64url) {
  let b64 = b64url.replace(/-/g, "+").replace(/_/g, "/");
  while (b64.length % 4) b64 += "=";
  return fromBase64(b64);
}
function stripFunctions(obj) {
  try {
    return JSON.parse(JSON.stringify(obj));
  } catch (e2) {
    return void 0;
  }
}
function copySafe(value, seen = /* @__PURE__ */ new WeakMap()) {
  if (value === null || typeof value !== "object") return value;
  if (seen.has(value)) return seen.get(value);
  if (Array.isArray(value)) {
    const arr = [];
    seen.set(value, arr);
    value.forEach((v2, i2) => {
      arr[i2] = copySafe(v2, seen);
    });
    return arr;
  }
  if (!Utils.is("Object", value)) return value;
  const out = {};
  seen.set(value, out);
  Object.keys(value).forEach((k) => {
    if (!UNSAFE_KEYS.includes(k)) out[k] = copySafe(value[k], seen);
  });
  return out;
}
function addMarkup(v2, set) {
  const items = Array.isArray(v2) ? v2 : [v2];
  items.forEach((s2) => {
    if (typeof s2 === "string") set.add(s2);
  });
}
function collectPointMarkup(p2, set) {
  if (!p2 || typeof p2 !== "object") return;
  if (p2.customSVG && typeof p2.customSVG.SVG === "string") {
    set.add(p2.customSVG.SVG);
  }
  const tip = p2.tooltip;
  if (!tip || typeof tip !== "object") return;
  if (tip.text != null) addMarkup(tip.text, set);
  else if (tip.enabled && p2.label && p2.label.text != null) {
    addMarkup(p2.label.text, set);
  }
}
function collectAnnotationsMarkup(annotations, set) {
  if (annotations && Array.isArray(annotations.points)) {
    annotations.points.forEach(
      (p2) => collectPointMarkup(p2, set)
    );
  }
}
function isTrustedMarkup(v2, trusted) {
  const one = (s2) => typeof s2 === "string" && trusted.has(s2);
  return Array.isArray(v2) ? v2.every(one) : one(v2);
}
function markupOrText(v2, trusted) {
  const one = (s2) => {
    if (typeof s2 === "string" && trusted.has(s2)) return s2;
    const text = String(s2 != null ? s2 : "");
    return text.includes("<") ? textAsHtml(text) : text;
  };
  return Array.isArray(v2) ? v2.map(one) : one(v2);
}
function sanitizePoint(p2, trusted) {
  if (!p2 || typeof p2 !== "object") return;
  const svg = p2.customSVG;
  if (svg && typeof svg === "object" && svg.SVG != null && !(typeof svg.SVG === "string" && trusted.has(svg.SVG))) {
    delete svg.SVG;
  }
  const tip = p2.tooltip;
  if (!tip || typeof tip !== "object") return;
  if (tip.text != null) {
    if (!isTrustedMarkup(tip.text, trusted)) {
      tip.text = markupOrText(tip.text, trusted);
    }
  } else if (tip.enabled && p2.label && p2.label.text != null && !isTrustedMarkup(p2.label.text, trusted)) {
    tip.text = markupOrText(p2.label.text, trusted);
  }
}
function sanitizeAnnotations(annotations, trusted) {
  if (annotations && Array.isArray(annotations.points)) {
    annotations.points.forEach(
      (p2) => sanitizePoint(p2, trusted)
    );
  }
}
function dumbbellTooltips(options) {
  if (!options || typeof options !== "object") return [];
  const plots = [options.plotOptions];
  const levels = options.drilldown && options.drilldown.series;
  if (Array.isArray(levels)) {
    levels.forEach((l2) => plots.push(l2 && l2.plotOptions));
  }
  return plots.map((p2) => p2 && p2.bar && p2.bar.dumbbell && p2.bar.dumbbell.tooltip).filter((t2) => t2 && typeof t2 === "object" && t2.differenceLabel != null);
}
function collectOptionsMarkup(options, set) {
  dumbbellTooltips(options).forEach((t2) => addMarkup(t2.differenceLabel, set));
}
function sanitizeOptionsMarkup(options, trusted) {
  dumbbellTooltips(options).forEach((t2) => {
    if (!isTrustedMarkup(t2.differenceLabel, trusted)) {
      t2.differenceLabel = markupOrText(t2.differenceLabel, trusted);
    }
  });
}
class Perspectives {
  /**
   * @param {import('../../types/internal').ChartStateW} w
   * @param {import('../../types/internal').ChartContext} ctx
   */
  constructor(w2, ctx) {
    this.w = w2;
    this.ctx = ctx;
    this._saved = [];
    this._counter = 0;
    this._used = false;
    this._seenMarkup = /* @__PURE__ */ new Set();
  }
  /**
   * Capture the current chart view as a Perspective token.
   * @returns {{ v: number, view: object, options?: Record<string, any> }}
   */
  capture() {
    const view = captureViewState(this.w, this.ctx);
    const token = (
      /** @type {any} */
      { v: PERSPECTIVE_VERSION, view }
    );
    const options = this._serializableDelta();
    if (options && Object.keys(options).length) token.options = options;
    const anno = view && view.annotations;
    if (anno) {
      collectAnnotationsMarkup(anno.static, this._seenMarkup);
      const dynamic = anno.dynamic || [];
      dynamic.forEach(
        (d2) => collectPointMarkup(d2 && d2.params, this._seenMarkup)
      );
    }
    if (token.options) {
      collectAnnotationsMarkup(token.options.annotations, this._seenMarkup);
      collectOptionsMarkup(token.options, this._seenMarkup);
    }
    return token;
  }
  /**
   * The top-level option paths a token records and accepts: the
   * serializeOptions whitelist minus the keys a token never carries.
   * @returns {string[]}
   * @private
   */
  _optionKeys() {
    const cfg = this.w.config;
    const list = cfg.chart && cfg.chart.perspectives && cfg.chart.perspectives.serializeOptions;
    const whitelist = Array.isArray(list) ? list : DEFAULT_SERIALIZE_OPTIONS;
    return whitelist.filter(
      (k) => typeof k === "string" && !TOKEN_DENIED_OPTIONS.includes(k) && !UNSAFE_KEYS.includes(k)
    );
  }
  /**
   * The annotation and option markup the page itself renders: its own config
   * (current and initial), the annotations its code added, and earlier
   * captures.
   * @returns {Set<string>}
   * @private
   */
  _trustedMarkup() {
    const w2 = this.w;
    const set = new Set(this._seenMarkup);
    collectAnnotationsMarkup(w2.config.annotations, set);
    collectOptionsMarkup(w2.config, set);
    const initial = w2.globals.initialConfig;
    collectAnnotationsMarkup(initial && initial.annotations, set);
    collectOptionsMarkup(initial, set);
    const mem = w2.globals.memory && w2.globals.memory.methodsToExec || [];
    mem.forEach((e2) => {
      if (e2 && e2.label === "addAnnotation") collectPointMarkup(e2.params, set);
    });
    return set;
  }
  /**
   * Build the whitelisted, function-free option override recorded in the token.
   * @returns {Record<string, any>}
   * @private
   */
  _serializableDelta() {
    const cfg = this.w.config;
    const delta = {};
    this._optionKeys().forEach((path) => {
      if (cfg[path] !== void 0) {
        const stripped = stripFunctions(cfg[path]);
        if (stripped !== void 0) delta[path] = stripped;
      }
    });
    return delta;
  }
  /**
   * Encode a token (or the current capture) to a compact base64url string.
   * JSON.stringify drops any functions embedded in annotation params / option
   * overrides by construction: a shared link carries data; the opening page
   * supplies its own functions from config.
   * @param {any} [token]
   * @returns {string}
   */
  encode(token) {
    const t2 = token || this.capture();
    return base64urlEncode(JSON.stringify(t2));
  }
  /**
   * Decode a base64url token string. Never throws: returns null on any error
   * or version mismatch (with a console warning).
   * @param {string} str
   * @returns {any | null}
   */
  decode(str) {
    return Perspectives.decode(str);
  }
  /**
   * Encode the current capture into a `#apex=<token>` URL hash fragment on the
   * current location. Browser-only; returns '' under SSR.
   * @returns {string}
   */
  toURL() {
    if (!Environment.isBrowser()) return "";
    const encoded = this.encode(this.capture());
    const url = new URL(window.location.href);
    url.hash = `${HASH_KEY}=${encoded}`;
    return url.toString();
  }
  /**
   * Restore a perspective. Accepts a token object or an encoded string. When
   * the chart is grouped, applies to every synced chart.
   *
   * The token's option overrides and `opts.mergeOptions` are folded into the
   * view restore's ONE updateOptions call (mergeOptions wins over
   * token.options; the view's own fields win over both). A single render is
   * deliberate: a second immediate updateOptions would kill the first one's
   * animation mid-flight, and a chart.type change applied this way morphs
   * (morph feature) inside the same re-render instead of being re-rendered
   * over. Storyboard uses the same restore (through _applyToken) for
   * per-beat option payloads.
   *
   * A token may come from a link, so it is untrusted: token.options keeps only
   * the serializeOptions paths capture() records, and annotation fields and
   * option strings that reach innerHTML keep only markup the page itself
   * renders. A token from
   * capture() passes through unchanged; `opts.mergeOptions` is page code and is
   * not filtered.
   *
   * @param {any} tokenOrString
   * @param {{ animate?: boolean, mergeOptions?: Record<string, any> }} [opts]
   */
  apply(tokenOrString, opts = {}) {
    this._applyToken(tokenOrString, opts, false);
  }
  /**
   * Internal restore behind apply(). `trusted` is true only for a token the
   * page's own code built, such as a storyboard beat passed to bind(): that
   * token is applied as given, the way apply() did before tokens were
   * sanitized, so its annotation markup and option overrides render (only
   * the prototype-reaching keys are dropped). Every other caller passes
   * false. Only a strict `true` passed as the third argument by internal code
   * switches sanitizing off.
   * @param {any} tokenOrString
   * @param {{ animate?: boolean, mergeOptions?: Record<string, any> }} opts
   * @param {boolean} trusted
   * @private
   */
  _applyToken(tokenOrString, opts, trusted) {
    const o2 = opts || {};
    const token = typeof tokenOrString === "string" ? Perspectives.decode(tokenOrString) : tokenOrString;
    if (!token || !token.view || typeof token.view !== "object") return;
    this._used = true;
    enforceLicense(this.w, this.ctx);
    const { view, options } = trusted === true ? {
      view: copySafe(token.view),
      options: token.options && typeof token.options === "object" ? copySafe(token.options) : {}
    } : this._sanitizeToken(token);
    const animate = o2.animate !== void 0 ? o2.animate : true;
    const combined = Utils.extend(options, o2.mergeOptions || {});
    const mergeOptions = Object.keys(combined).length ? combined : void 0;
    const targets = this.w.config.chart.group ? this.ctx.getSyncedCharts() : [this.ctx];
    targets.forEach((chart) => {
      applyViewState(chart, view, { animate, mergeOptions });
    });
  }
  /**
   * Copy the parts of a token that reach updateOptions or the annotation
   * renderer, keeping only what a captured token can hold. The caller's
   * token is never mutated.
   * @param {any} token
   * @returns {{ view: any, options: Record<string, any> }}
   * @private
   */
  _sanitizeToken(token) {
    const trusted = this._trustedMarkup();
    const options = {};
    const src = token.options;
    if (src && typeof src === "object") {
      this._optionKeys().forEach((k) => {
        if (Object.prototype.hasOwnProperty.call(src, k)) {
          options[k] = copySafe(src[k]);
        }
      });
      sanitizeAnnotations(options.annotations, trusted);
      sanitizeOptionsMarkup(options, trusted);
    }
    const view = {};
    Object.keys(token.view).forEach((k) => {
      if (!UNSAFE_KEYS.includes(k)) view[k] = token.view[k];
    });
    if (view.annotations && typeof view.annotations === "object") {
      const anno = copySafe(view.annotations);
      sanitizeAnnotations(anno.static, trusted);
      if (Array.isArray(anno.dynamic)) {
        anno.dynamic.forEach((d2) => {
          if (d2) sanitizePoint(d2.params, trusted);
        });
      }
      view.annotations = anno;
    }
    return { view, options };
  }
  /**
   * Save the current view under a name in the in-memory registry.
   * @param {string} name
   * @returns {string} generated id
   */
  save(name) {
    const id = `perspective-${++this._counter}`;
    this._saved.push({ id, name: name || id, token: this.capture() });
    this._used = true;
    enforceLicense(this.w, this.ctx);
    return id;
  }
  /**
   * List saved perspectives.
   * @returns {{ id: string, name: string, token: any }[]}
   */
  list() {
    return this._saved.map((s2) => ({ id: s2.id, name: s2.name, token: s2.token }));
  }
  /**
   * Delete a saved perspective by id.
   * @param {string} id
   */
  delete(id) {
    const i2 = this._saved.findIndex((s2) => s2.id === id);
    if (i2 > -1) this._saved.splice(i2, 1);
  }
  /** Drop the saved-views registry (called on full destroy). */
  teardown() {
    this._saved = [];
    this._counter = 0;
    this._seenMarkup = /* @__PURE__ */ new Set();
  }
  // ── static, pure helpers (available once the feature is imported) ─────────
  /**
   * @param {string} str base64url token
   * @returns {any | null}
   */
  static decode(str) {
    if (typeof str !== "string" || !str) return null;
    try {
      const token = JSON.parse(
        base64urlDecode(str),
        (k, v2) => UNSAFE_KEYS.includes(k) ? void 0 : v2
      );
      if (!token || typeof token !== "object") return null;
      if (token.v !== PERSPECTIVE_VERSION) {
        console.warn(
          `apexcharts: unsupported perspective version ${token.v} (expected ${PERSPECTIVE_VERSION}).`
        );
        return null;
      }
      return token;
    } catch (e2) {
      console.warn("apexcharts: failed to decode perspective token.", e2);
      return null;
    }
  }
  /**
   * Parse a `#apex=<token>` fragment out of an href (or the current location in
   * a browser). Pure and Node-safe when given an explicit href.
   * @param {string} [href]
   * @returns {any | null}
   */
  static fromURL(href) {
    try {
      const target = href || (Environment.isBrowser() ? window.location.href : "");
      if (!target) return null;
      const url = new URL(target);
      const hash = url.hash.replace(/^#/, "");
      if (!hash) return null;
      const pair = hash.split("&").map((p2) => p2.split("=")).find((p2) => p2[0] === HASH_KEY);
      if (!pair || pair[1] == null) return null;
      return Perspectives.decode(decodeURIComponent(pair[1]));
    } catch (e2) {
      return null;
    }
  }
}
_core__default.registerFeatures({
  perspectives: Perspectives,
  perspectivesStatics: (
    /** @type {any} */
    {
      /** @param {string} str */
      decode: (str) => {
        markPerspectivesTokenDecoded();
        return Perspectives.decode(str);
      },
      /** @param {string} [href] */
      fromURL: (href) => {
        markPerspectivesTokenDecoded();
        return Perspectives.fromURL(href);
      }
    }
  )
});
_core__default.registerFeatures({ storyboard: Storyboard });
export {
  default2 as default
};
