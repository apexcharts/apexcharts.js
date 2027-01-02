// @ts-check
import { coincidentPoints } from './CoincidentMarkers'

export default class Events {
  /**
   * @param {import('../types/internal').ChartStateW} w
   * @param {import('../types/internal').ChartContext} ctx
   */
  constructor(w, ctx) {
    this.w = w
    this.ctx = ctx // needed: eventList, core.setupBrushHandler, fireEvent args

    this.documentEvent = this.documentEvent.bind(this)
  }

  /**
   * @param {string} name
   * @param {Function} handler
   */
  addEventListener(name, handler) {
    const w = this.w

    if (Object.prototype.hasOwnProperty.call(w.globals.events, name)) {
      ;/** @type {Record<string,any>} */ (w.globals.events)[name].push(handler)
    } else {
      ;/** @type {Record<string,any>} */ (w.globals.events)[name] = [handler]
    }
  }

  /**
   * @param {string} name
   * @param {Function} handler
   */
  removeEventListener(name, handler) {
    const w = this.w
    if (!Object.prototype.hasOwnProperty.call(w.globals.events, name)) {
      return
    }

    const index = /** @type {Record<string,any>} */ (w.globals.events)[
      name
    ].indexOf(handler)
    if (index !== -1) {
      ;/** @type {Record<string,any>} */ (w.globals.events)[name].splice(
        index,
        1,
      )
    }
  }

  /**
   * @param {string} name
   * @param {any[]} args
   */
  fireEvent(name, args) {
    const w = this.w

    if (!Object.prototype.hasOwnProperty.call(w.globals.events, name)) {
      return
    }

    if (!args || !args.length) {
      args = []
    }

    const evs = /** @type {Record<string,any>} */ (w.globals.events)[name]
    const l = evs.length

    for (let i = 0; i < l; i++) {
      evs[i].apply(null, args)
    }
  }

  setupEventHandlers() {
    const w = this.w
    const me = this.ctx

    const clickableArea = w.dom.baseEl.querySelector(w.globals.chartClass)

    /**
     * @param {Event} event
     */
    this.ctx.eventList.forEach((event) => {
      /**
       * @param {Event} e
       */
      clickableArea?.addEventListener(
        event,
        (/** @type {any} */ e) => {
          const capturedSeriesIndex =
            e.target.getAttribute('i') === null &&
            w.interact.capturedSeriesIndex !== -1
              ? w.interact.capturedSeriesIndex
              : e.target.getAttribute('i')
          const capturedDataPointIndex =
            e.target.getAttribute('j') === null &&
            w.interact.capturedDataPointIndex !== -1
              ? w.interact.capturedDataPointIndex
              : e.target.getAttribute('j')

          const opts = Object.assign({}, w, {
            seriesIndex: w.globals.axisCharts ? capturedSeriesIndex : 0,
            dataPointIndex: capturedDataPointIndex,
          })

          if (e.type === 'keydown') {
            if (
              w.config.chart.accessibility.enabled &&
              w.config.chart.accessibility.keyboard.enabled
            ) {
              if (typeof w.config.chart.events.keyDown === 'function') {
                w.config.chart.events.keyDown(e, me, opts)
              }
              me.ctx.events.fireEvent('keydown', [e, me, opts])
            }
          } else if (e.type === 'keyup') {
            if (
              w.config.chart.accessibility.enabled &&
              w.config.chart.accessibility.keyboard.enabled
            ) {
              if (typeof w.config.chart.events.keyUp === 'function') {
                w.config.chart.events.keyUp(e, me, opts)
              }
              me.ctx.events.fireEvent('keyup', [e, me, opts])
            }
          } else if (e.type === 'mousemove' || e.type === 'touchmove') {
            if (typeof w.config.chart.events.mouseMove === 'function') {
              w.config.chart.events.mouseMove(e, me, opts)
            }
          } else if (e.type === 'mouseleave' || e.type === 'touchleave') {
            if (typeof w.config.chart.events.mouseLeave === 'function') {
              w.config.chart.events.mouseLeave(e, me, opts)
            }
          } else if (
            (e.type === 'mouseup' && e.which === 1) ||
            e.type === 'touchend'
          ) {
            // ZoomPanSelection listens on the svg, which is inside this
            // element, so a finished zoom/selection drag has already set the
            // flag by the time this mouseup bubbles here. A plain click has not.
            if (w.interact.wasDragged) {
              w.interact.wasDragged = false
            } else {
              // On a marker, the points of every series drawn at its spot
              // (CoincidentMarkers): only the topmost can be clicked.
              const coincident = coincidentPoints(w, { node: e.target })
              if (coincident) /** @type {any} */ (opts).coincident = coincident
              if (typeof w.config.chart.events.click === 'function') {
                w.config.chart.events.click(e, me, opts)
              }
              me.ctx.events.fireEvent('click', [e, me, opts])
            }
          }
        },
        { capture: false, passive: true },
      )
    })

    /**
     * @param {Event} event
     */
    this.ctx.eventList.forEach((event) => {
      w.dom.baseEl.addEventListener(event, this.documentEvent, {
        passive: true,
      })
    })

    this.ctx.core.setupBrushHandler()
  }

  /**
   * @param {any} e
   */
  documentEvent(e) {
    const w = this.w

    if (e.type === 'click') {
      // The button defers its toggle. Closing here on a click inside the
      // button (e.g. a custom icon) would make that toggle reopen the menu.
      const toolbar = this.ctx._toolbar
      if (
        toolbar?.elMenu?.classList.contains('apexcharts-menu-open') &&
        !toolbar.elMenuIcon?.contains(e.target)
      ) {
        toolbar._closeMenu()
      }
    }

    w.interact.clientX =
      e.type === 'touchmove' ? e.touches[0].clientX : e.clientX
    w.interact.clientY =
      e.type === 'touchmove' ? e.touches[0].clientY : e.clientY
  }
}
