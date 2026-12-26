/*!
 * ApexCharts v8.10.2
 * (c) 2018-2026 ApexCharts
 * License: https://apexcharts.com/license/ (MIT notices: NOTICE.md)
 */
import * as _core from "apexcharts/core";
import _core__default from "apexcharts/core";
import { default as default2 } from "apexcharts/core";
function pt(t) {
  const e = t.getRootNode ? t.getRootNode() : null;
  return e && (9 === e.nodeType || 11 === e.nodeType && "host" in e) ? e : t.ownerDocument || document;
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
export {
  default2 as default
};
