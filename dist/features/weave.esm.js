var __defProp = Object.defineProperty;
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
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
/*!
 * ApexCharts v8.10.2
 * (c) 2018-2026 ApexCharts
 * License: https://apexcharts.com/license/ (MIT notices: NOTICE.md)
 */
import * as ApexCharts from "apexcharts/core";
import ApexCharts__default from "apexcharts/core";
import { default as default2 } from "apexcharts/core";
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
const CoreUtils = ApexCharts.__apex_CoreUtils;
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
      keys.forEach((k, j) => {
        if (!rows.has(k)) rows.set(k, j);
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
ApexCharts__default.registerFeatures({ weave: WeaveHost });
export {
  default2 as default
};
