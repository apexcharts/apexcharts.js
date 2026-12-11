import { describe, expect, it } from 'vitest'
import ApexCharts from '../../src/entries/standard.js'

const data = Array.from({ length: 18 }, (_, x) => ({ x, y: x + 1 }))

async function mount(xaxis = { type: 'numeric', range: 5 }, chartOptions = {}) {
  document.body.innerHTML = '<div id="chart"></div>'
  const chart = new ApexCharts(document.querySelector('#chart'), {
    chart: {
      type: 'line',
      animations: { enabled: false },
      ...chartOptions,
    },
    series: [{ name: 'S', data }],
    xaxis,
  })
  await chart.render()
  return chart
}

const bounds = (chart) => [chart.w.globals.minX, chart.w.globals.maxX]
const settle = () => new Promise((resolve) => setTimeout(resolve, 0))

describe('zoom with a scrolling xaxis.range (#4423)', () => {
  it('narrows the toolbar zoom window instead of shifting it', async () => {
    const chart = await mount()
    expect(bounds(chart)).toEqual([12, 17])

    chart.ctx.toolbar.handleZoomIn()
    await settle()
    expect(bounds(chart)).toEqual([13.25, 15.75])
    expect(chart.w.config.xaxis.range).toBe(5)
    chart.destroy()
  })

  it('narrows a converted category axis like the reported area chart', async () => {
    document.body.innerHTML = '<div id="chart"></div>'
    const chart = new ApexCharts(document.querySelector('#chart'), {
      chart: { type: 'area', animations: { enabled: false } },
      series: [
        { name: 'S', data: Array.from({ length: 17 }, (_, i) => i + 1) },
      ],
      xaxis: {
        categories: Array.from({ length: 15 }, (_, i) => i + 1),
        range: 5,
      },
    })
    await chart.render()
    expect(bounds(chart)).toEqual([12, 17])
    chart.ctx.toolbar.handleZoomIn()
    await settle()
    expect(bounds(chart)).toEqual([13, 15])
    chart.destroy()
  })

  it('uses explicit zoomX bounds through an unrelated options update', async () => {
    const chart = await mount()
    await chart.zoomX(13, 15)
    expect(bounds(chart)).toEqual([13, 15])

    await chart.updateOptions({ title: { text: 'Updated' } })
    expect(bounds(chart)).toEqual([13, 15])
    chart.destroy()
  })

  it('restores a configured scrolling range even with initial axis bounds', async () => {
    const chart = await mount({ type: 'numeric', min: 10, max: 17, range: 5 })
    expect(bounds(chart)).toEqual([12, 17])
    await chart.zoomX(13, 15)
    expect(bounds(chart)).toEqual([13, 15])

    chart.ctx.toolbar.handleZoomReset()
    await settle()
    expect(bounds(chart)).toEqual([12, 17])
    chart.destroy()
  })

  it('restores range-following on reset and new series', async () => {
    const chart = await mount()
    await chart.zoomX(13, 15)
    chart.ctx.toolbar.handleZoomReset()
    await settle()
    expect(chart.w.interact.zoomed).toBe(false)
    expect(bounds(chart)).toEqual([12, 17])

    await chart.zoomX(13, 15)
    await chart.updateSeries([{ name: 'S', data: [...data, { x: 18, y: 19 }] }])
    expect(chart.w.interact.zoomed).toBe(false)
    expect(bounds(chart)).toEqual([13, 18])
    chart.destroy()
  })

  it('reports reset lifecycle state and removes a hidden toolbar reset control', async () => {
    const zoomedStates = []
    const updates = []
    const chart = await mount(undefined, {
      toolbar: { show: false },
      events: {
        zoomed: (ctx) => zoomedStates.push(ctx.w.interact.zoomed),
        updated: (ctx) =>
          updates.push({
            zoomed: ctx.w.interact.zoomed,
            resetControls: document.querySelectorAll('.apexcharts-reset-icon')
              .length,
          }),
      },
    })

    await chart.zoomX(13, 15)
    expect(zoomedStates).toEqual([true])
    expect(document.querySelectorAll('.apexcharts-reset-icon')).toHaveLength(1)

    document
      .querySelector('.apexcharts-reset-icon')
      .dispatchEvent(new window.MouseEvent('click', { bubbles: true }))
    await settle()
    expect(zoomedStates.at(-1)).toBe(true)
    expect(updates.at(-1)).toEqual({ zoomed: false, resetControls: 0 })
    expect(bounds(chart)).toEqual([12, 17])
    expect(document.querySelectorAll('.apexcharts-reset-icon')).toHaveLength(0)
    chart.destroy()
  })
})
