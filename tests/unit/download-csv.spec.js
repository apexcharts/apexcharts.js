import { createChart, createChartWithOptions } from './utils/utils.js'
import Exports from './../../src/modules/Exports'
import '../../src/features/streamgraph'
import '../../src/features/waterfall'
import '../../src/features/dumbbell'

describe('Export Csv', () => {
  it('export csv from simple pie chart should call triggerDownload with csv encoded file data', () => {
    const series = [0, 1]
    const csvData = 'category,value\n1,0\n2,1'
    const chart = createChart('pie', series)
    const exports = new Exports(chart.ctx.w, chart.ctx)
    vi.spyOn(Exports.prototype, 'triggerDownload')
    exports.exportToCSV(chart.w.config.series, 'fileName')
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledTimes(1)
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledWith(
      expect.stringContaining(encodeURIComponent(csvData)),
      expect.toBeUndefined,
      expect.stringContaining('.csv')
    )
  })
  it('export csv from simple line chart with one series should call triggerDownload with csv encoded file data', () => {
    const series = [{ data: [0, 1] }]
    const csvData = 'category,series-0\n1,0\n2,1'
    const chart = createChart('line', series)
    const exports = new Exports(chart.ctx.w, chart.ctx)
    vi.spyOn(Exports.prototype, 'triggerDownload')
    exports.exportToCSV(chart.w.config.series, 'fileName')
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledTimes(1)
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledWith(
      expect.stringContaining(encodeURIComponent(csvData)),
      expect.toBeUndefined,
      expect.stringContaining('.csv')
    )
  })
  it('export csv from simple bar chart with two series should call triggerDownload with csv encoded file data', () => {
    var options = {
      chart: {
        height: 380,
        width: '100%',
        type: 'bar',
      },
      series: [
        {
          name: 'Series 1',
          data: [1, 2],
        },
        {
          name: 'Series 2',
          data: [2, 3],
        },
      ],
      xaxis: {
        categories: ['Apples', 'Bananas'],
      },
    }
    const csvData =
      'category,Series 1,Series 2\n' + 'Apples,,2\n' + 'Bananas,,3'
    const chart = createChartWithOptions(options)
    chart.w.globals.collapsedSeriesIndices = [0]
    const exports = new Exports(chart.ctx.w, chart.ctx)
    vi.spyOn(Exports.prototype, 'triggerDownload')
    exports.exportToCSV(chart.w.config.series, 'fileName')
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledTimes(1)
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledWith(
      expect.stringContaining(encodeURIComponent(csvData)),
      expect.toBeUndefined,
      expect.stringContaining('.csv')
    )
  })

  it('export csv from simple bar chart with two series with formatted category and formatted values should call triggerDownload with csv encoded file data', () => {
    var options = {
      chart: {
        type: 'bar',
        toolbar: {
          export: {
            csv: {
              categoryFormatter: (cat) => `*${cat}*`,
              valueFormatter: (val) => `@${val}@`,
            },
          },
        },
      },
      series: [
        {
          name: 'Series 1',
          data: [1, 2],
        },
        {
          name: 'Series 2',
          data: [2, 3],
        },
      ],
      xaxis: {
        categories: ['Apples', 'Bananas'],
      },
    }
    const csvData =
      'category,Series 1,Series 2\n' +
      '*Apples*,@undefined@,@2@\n' +
      '*Bananas*,@undefined@,@3@'
    const chart = createChartWithOptions(options)
    chart.w.globals.collapsedSeriesIndices = [0]
    const exports = new Exports(chart.ctx.w, chart.ctx)
    vi.spyOn(Exports.prototype, 'triggerDownload')
    exports.exportToCSV(chart.w.config.series, 'fileName')
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledTimes(1)
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledWith(
      expect.stringContaining(encodeURIComponent(csvData)),
      expect.toBeUndefined,
      expect.stringContaining('.csv')
    )
  })

  it('export csv from simple bar chart with numeric series names should call triggerDownload with csv encoded file data', () => {
    var options = {
      chart: {
        height: 380,
        width: '100%',
        type: 'bar',
      },
      series: [
        {
          name: 2022,
          data: [1, 2],
        },
        {
          name: 2023,
          data: [2, 3],
        },
      ],
      xaxis: {
        categories: ['Category 1', 'Category 2'],
      },
    }
    const csvData = 'category,2022,2023\n' + 'Category 1,,2\n' + 'Category 2,,3'
    const chart = createChartWithOptions(options)
    chart.w.globals.collapsedSeriesIndices = [0]
    const exports = new Exports(chart.ctx.w, chart.ctx)
    vi.spyOn(Exports.prototype, 'triggerDownload')
    exports.exportToCSV(chart.w.config.series, 'fileName')
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledTimes(1)
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledWith(
      expect.stringContaining(encodeURIComponent(csvData)),
      expect.toBeUndefined,
      expect.stringContaining('.csv')
    )
  })
  it('export csv from simple line chart with two series should call triggerDownload with csv encoded file data', () => {
    const series = [
      { name: 'series 1', data: [0, 1] },
      { name: 'series 2', data: [1, 2] },
    ]
    const csvData = 'category,series 1,series 2\n' + '1,0,1\n' + '2,1,2'
    const chart = createChart('line', series)
    const exports = new Exports(chart.ctx.w, chart.ctx)
    vi.spyOn(Exports.prototype, 'triggerDownload')
    exports.exportToCSV(chart.w.config.series, 'fileName')
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledTimes(1)
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledWith(
      expect.stringContaining(encodeURIComponent(csvData)),
      expect.toBeUndefined,
      expect.stringContaining('.csv')
    )
  })
  it('export csv from simple line chart with numeric series names should call triggerDownload with csv encoded file data', () => {
    const series = [
      { name: 2022, data: [0, 1] },
      { name: 2023, data: [1, 2] },
    ]
    const csvData = 'category,2022,2023\n' + '1,0,1\n' + '2,1,2'
    const chart = createChart('line', series)
    const exports = new Exports(chart.ctx.w, chart.ctx)
    vi.spyOn(Exports.prototype, 'triggerDownload')
    exports.exportToCSV(chart.w.config.series, 'fileName')
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledTimes(1)
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledWith(
      expect.stringContaining(encodeURIComponent(csvData)),
      expect.toBeUndefined,
      expect.stringContaining('.csv')
    )
  })
  it('export csv from simple line chart with two distinct x y series should call triggerDownload with csv encoded file data', () => {
    const series = [
      {
        name: 'series 1',
        data: [
          {
            x: 0,
            y: 0,
          },
          {
            x: 1,
            y: 1,
          },
        ],
      },
      {
        name: 'series 2',
        data: [
          {
            x: 1,
            y: 1,
          },
          {
            x: 2,
            y: 2,
          },
        ],
      },
    ]
    const csvData =
      'category,series 1,series 2\n' + '0,0,\n' + '1,1,1\n' + '2,,2'

    const chart = createChart('line', series)
    const exports = new Exports(chart.ctx.w, chart.ctx)
    vi.spyOn(Exports.prototype, 'triggerDownload')
    exports.exportToCSV(chart.w.config.series, 'fileName')
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledTimes(1)
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledWith(
      expect.stringContaining(encodeURIComponent(csvData)),
      expect.toBeUndefined,
      expect.stringContaining('.csv')
    )
  })
  it('export csv from simple line chart with two distinct x y series and a custom column delimiter should call triggerDownload with csv encoded file data', () => {
    const series = [
      {
        name: 'series 1',
        data: [
          {
            x: 0,
            y: 0,
          },
          {
            x: 1,
            y: 1,
          },
        ],
      },
      {
        name: 'series 2',
        data: [
          {
            x: 1,
            y: 1,
          },
          {
            x: 2,
            y: 2,
          },
        ],
      },
    ]
    const csvData =
      'category;series 1;series 2\n' + '0;0;\n' + '1;1;1\n' + '2;;2'

    const chart = createChart('line', series)
    const exports = new Exports(chart.ctx.w, chart.ctx)
    vi.spyOn(Exports.prototype, 'triggerDownload')
    exports.exportToCSV({
      series: chart.w.config.series,
      fileName: 'fileName',
      columnDelimiter: ';',
    })
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledTimes(1)
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledWith(
      expect.stringContaining(encodeURIComponent(csvData)),
      'fileName',
      expect.stringContaining('.csv')
    )
  })
  it('export csv from simple line chart with first series collapsed should call triggerDownload with csv encoded file data', () => {
    const series = [
      { name: 'series 1', data: [0, 1] },
      { name: 'series 2', data: [1, 2] },
    ]
    const csvData = 'category,series 1,series 2\n' + '1,,1\n' + '2,,2'

    var options = {
      chart: {
        type: 'line',
      },
      series,
    }
    const chart = createChartWithOptions(options)
    const exports = new Exports(chart.ctx.w, chart.ctx)
    chart.w.globals.collapsedSeriesIndices = [0]
    vi.spyOn(Exports.prototype, 'triggerDownload')
    exports.exportToCSV(chart.w.config.series, 'fileName')
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledTimes(1)
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledWith(
      expect.stringContaining(encodeURIComponent(csvData)),
      expect.toBeUndefined,
      expect.stringContaining('.csv')
    )
  })
  it('export csv from simple line chart with two unequal datetime series should call triggerDownload with csv encoded file data', () => {
    var options = {
      chart: {
        type: 'line',
      },
      series: [
        {
          name: 'series1',
          data: [['2000-01-01T00:00:00.000Z', 1]],
        },
        {
          name: 'series2',
          data: [['2000-01-02T00:00:00.000Z', 1]],
        },
      ],
      xaxis: {
        type: 'datetime',
      },
    }
    const csvData =
      'category,series1,series2\n' +
      'Sat Jan 01 2000,1,\n' +
      'Sun Jan 02 2000,,1'
    const chart = createChartWithOptions(options)
    const exports = new Exports(chart.ctx.w, chart.ctx)
    vi.spyOn(Exports.prototype, 'triggerDownload')
    exports.exportToCSV(chart.w.config.series, 'fileName')
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledTimes(1)
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledWith(
      expect.stringContaining(encodeURIComponent(csvData)),
      expect.toBeUndefined,
      expect.stringContaining('.csv')
    )
  })
  it('export csv from simple line chart with two unequal datetime x y series should call triggerDownload with csv encoded file data', () => {
    var options = {
      chart: {
        type: 'line',
      },
      series: [
        {
          name: 'series1',
          data: [
            {
              x: '2000-01-01T00:00:00.000Z',
              y: 1,
            },
          ],
        },
        {
          name: 'series2',
          data: [
            {
              x: '2000-01-02T00:00:00.000Z',
              y: 1,
            },
          ],
        },
      ],
      xaxis: {
        type: 'datetime',
      },
    }
    const csvData =
      'category,series1,series2\n' +
      'Sat Jan 01 2000,1,\n' +
      'Sun Jan 02 2000,,1'
    const chart = createChartWithOptions(options)
    const exports = new Exports(chart.ctx.w, chart.ctx)
    vi.spyOn(Exports.prototype, 'triggerDownload')
    exports.exportToCSV(chart.w.config.series, 'fileName')
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledTimes(1)
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledWith(
      expect.stringContaining(encodeURIComponent(csvData)),
      expect.toBeUndefined,
      expect.stringContaining('.csv')
    )
  })
  it('export csv from simple spline area chart with two series should call triggerDownload with csv encoded file data', () => {
    var options = {
      series: [
        {
          name: 'series1',
          data: [31, 40],
        },
        {
          name: 'series2',
          data: [11, 32],
        },
      ],
      chart: {
        height: 350,
        type: 'area',
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        curve: 'smooth',
      },
      xaxis: {
        type: 'datetime',
        categories: ['2018-09-19T00:00:00.000Z', '2018-09-19T01:30:00.000Z'],
      },
      tooltip: {
        x: {
          format: 'dd/MM/yy HH:mm',
        },
      },
    }
    const csvData =
      'category,series1,series2\n' +
      '2018-09-19 00:00:00,31,11\n' +
      '2018-09-19 01:30:00,40,32'
    const chart = createChartWithOptions(options)
    const exports = new Exports(chart.ctx.w, chart.ctx)
    vi.spyOn(Exports.prototype, 'triggerDownload')
    exports.exportToCSV(chart.w.config.series, 'fileName')
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledTimes(1)
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledWith(
      expect.stringContaining(encodeURIComponent(csvData)),
      expect.toBeUndefined,
      expect.stringContaining('.csv')
    )
  })
  it('export csv from simple spline area chart with first of two series collapsed should call triggerDownload with csv encoded file data', () => {
    var options = {
      series: [
        {
          name: 'series1',
          data: [31, 40],
        },
        {
          name: 'series2',
          data: [11, 32],
        },
      ],
      chart: {
        height: 350,
        type: 'area',
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        curve: 'smooth',
      },
      xaxis: {
        type: 'datetime',
        categories: ['2018-09-19T00:00:00.000Z', '2018-09-19T01:30:00.000Z'],
      },
      tooltip: {
        x: {
          format: 'dd/MM/yy HH:mm',
        },
      },
    }
    const csvData =
      'category,series1,series2\n' +
      '2018-09-19 00:00:00,,11\n' +
      '2018-09-19 01:30:00,,32'
    const chart = createChartWithOptions(options)
    chart.w.globals.collapsedSeriesIndices = [0]
    const exports = new Exports(chart.ctx.w, chart.ctx)
    vi.spyOn(Exports.prototype, 'triggerDownload')
    exports.exportToCSV(chart.w.config.series, 'fileName')
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledTimes(1)
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledWith(
      expect.stringContaining(encodeURIComponent(csvData)),
      expect.toBeUndefined,
      expect.stringContaining('.csv')
    )
  })

  it('export csv from unequal series with a category named toString', () => {
    var options = {
      chart: {
        type: 'line',
      },
      xaxis: {
        type: 'datetime',
      },
      series: [
        { name: 'series1', data: [{ x: 'toString', y: 1 }] },
        { name: 'series2', data: [{ x: '2000-01-02T00:00:00.000Z', y: 2 }] },
      ],
    }
    const csvData =
      'category,series1,series2\n' + 'Sun Jan 02 2000,,2\n' + 'toString,1,'
    const chart = createChartWithOptions(options)
    const exports = new Exports(chart.ctx.w, chart.ctx)
    vi.spyOn(Exports.prototype, 'triggerDownload')
    exports.exportToCSV(chart.w.config.series, 'fileName')
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledTimes(1)
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledWith(
      expect.stringContaining(encodeURIComponent(csvData)),
      expect.toBeUndefined,
      expect.stringContaining('.csv')
    )
  })

  it('export csv from unequal series leaves Object.prototype alone when a category is named __proto__', () => {
    var options = {
      chart: {
        type: 'line',
      },
      xaxis: {
        type: 'datetime',
      },
      series: [
        { name: 'series1', data: [{ x: '__proto__', y: 1 }] },
        { name: 'series2', data: [{ x: '2000-01-02T00:00:00.000Z', y: 2 }] },
      ],
    }
    const chart = createChartWithOptions(options)
    const exports = new Exports(chart.ctx.w, chart.ctx)
    vi.spyOn(Exports.prototype, 'triggerDownload')
    exports.exportToCSV(chart.w.config.series, 'fileName')
    expect(Exports.prototype.triggerDownload).toHaveBeenCalledTimes(1)
    expect(Object.getOwnPropertyNames(Object.prototype)).not.toContain('0')
  })

  it('export csv from unequal series gives one row to Date categories sharing an instant', () => {
    var options = {
      chart: {
        type: 'line',
      },
      xaxis: {
        type: 'datetime',
      },
      series: [
        {
          name: 'series1',
          data: [
            { x: new Date('2000-01-01T00:00:00.000Z'), y: 1 },
            { x: new Date('2000-01-02T00:00:00.000Z'), y: 2 },
          ],
        },
        {
          name: 'series2',
          data: [
            { x: new Date('2000-01-02T00:00:00.000Z'), y: 3 },
            { x: new Date('2000-01-03T00:00:00.000Z'), y: 4 },
          ],
        },
      ],
    }
    const chart = createChartWithOptions(options)
    const exports = new Exports(chart.ctx.w, chart.ctx)
    let csv = ''
    vi.spyOn(Exports.prototype, 'triggerDownload').mockImplementation((data) => {
      csv = decodeURIComponent(data)
    })
    exports.exportToCSV(chart.w.config.series, 'fileName')
    expect(csv.match(/Sun Jan 02 2000/g)).toHaveLength(1)
    expect(csv).toContain('Sun Jan 02 2000,2,3')
    expect(csv).toContain(
      'Sat Jan 01 2000,1,\nSun Jan 02 2000,2,3\nMon Jan 03 2000,,4',
    )
  })

  it('export csv from unequal series orders numeric categories by value', () => {
    const chart = createChartWithOptions({
      chart: { type: 'scatter' },
      series: [
        { name: 'series1', data: [[2, 1], [10, 2]] },
        { name: 'series2', data: [[9, 3]] },
      ],
    })
    const exports = new Exports(chart.ctx.w, chart.ctx)
    let csv = ''
    vi.spyOn(Exports.prototype, 'triggerDownload').mockImplementation((data) => {
      csv = decodeURIComponent(data)
    })
    exports.exportToCSV(chart.w.config.series, 'fileName')
    expect(csv).toContain('category,series1,series2\n2,1,\n9,,3\n10,2,')
  })

  it('export csv from unequal series gives a repeated x its own row', () => {
    const csv = csvOf({
      chart: { type: 'scatter' },
      series: [
        { name: 'A', data: [[1, 1], [1, 2], [1, 3]] },
        { name: 'B', data: [[1, 4], [1, 5], [2, 6]] },
      ],
    })
    expect(csv).toBe('category,A,B\n1,1,4\n1,2,5\n1,3,\n2,,6')
  })
})

// Builds the CSV text a chart exports, without the BOM.
function csvOf(options, opts = {}, before) {
  const chart = createChartWithOptions(options)
  if (before) before(chart)
  const exports = new Exports(chart.ctx.w, chart.ctx)
  let csv = ''
  exports.triggerDownload = (href) => {
    csv = decodeURIComponent(href.replace(/^data:text\/csv;\s*charset=utf-8,/, ''))
      .replace('﻿', '')
  }
  exports.exportToCSV(opts)
  return csv
}

describe('Export Csv: one row per category for every series shape', () => {
  it('writes each candlestick series once, with its own named columns', () => {
    const csv = csvOf({
      chart: { type: 'candlestick' },
      series: [
        { name: 'c1', data: [{ x: 1000, y: [1, 5, 0, 3] }, { x: 2000, y: [2, 6, 1, 4] }] },
        { name: 'c2', data: [{ x: 1000, y: [11, 15, 10, 13] }, { x: 2000, y: [12, 16, 11, 14] }] },
      ],
    })
    expect(csv).toBe(
      'category,c1 open,c1 high,c1 low,c1 close,c2 open,c2 high,c2 low,c2 close\n' +
        '1000,1,5,0,3,11,15,10,13\n' +
        '2000,2,6,1,4,12,16,11,14',
    )
  })

  it('keeps the line values of a candlestick and line combo', () => {
    const csv = csvOf({
      chart: { type: 'line' },
      series: [
        { name: 'candle', type: 'candlestick', data: [{ x: 1000, y: [1, 5, 0, 3] }, { x: 2000, y: [2, 6, 1, 4] }] },
        { name: 'line', type: 'line', data: [{ x: 1000, y: 2 }, { x: 2000, y: 3 }] },
      ],
    })
    expect(csv).toBe(
      'category,candle open,candle high,candle low,candle close,line\n' +
        '1000,1,5,0,3,2\n' +
        '2000,2,6,1,4,3',
    )
  })

  it('writes both rangeBar series on the category row', () => {
    const csv = csvOf({
      chart: { type: 'rangeBar' },
      plotOptions: { bar: { horizontal: true } },
      series: [
        { name: 'A', data: [{ x: 'Design', y: [1, 5] }, { x: 'Code', y: [3, 7] }] },
        { name: 'B', data: [{ x: 'Design', y: [2, 6] }, { x: 'Code', y: [4, 8] }] },
      ],
    })
    expect(csv).toBe(
      'category,A minimum,A maximum,B minimum,B maximum\n' +
        'Design,1,5,2,6\n' +
        'Code,3,7,4,8',
    )
  })

  it('splits rangeArea values into numeric low and high cells', () => {
    const csv = csvOf({
      chart: { type: 'rangeArea' },
      series: [
        { name: 'A', data: [{ x: 'Jan', y: [-1, 5] }, { x: 'Feb', y: [2, 6] }] },
        { name: 'B', data: [{ x: 'Jan', y: [3, 7] }, { x: 'Feb', y: [4, 8] }] },
      ],
    })
    expect(csv).toBe(
      'category,A minimum,A maximum,B minimum,B maximum\n' +
        'Jan,-1,5,3,7\n' +
        'Feb,2,6,4,8',
    )
  })

  it('exports the values a streamgraph was given, not its baseline offsets', () => {
    const csv = csvOf({
      chart: { type: 'streamgraph' },
      series: [
        { name: 'A', data: [{ x: 1, y: 10 }, { x: 2, y: 20 }] },
        { name: 'B', data: [{ x: 1, y: 5 }, { x: 2, y: 6 }] },
      ],
    })
    expect(csv).toBe('category,A,B\n1,10,5\n2,20,6')
  })

  it('exports the steps a waterfall was given', () => {
    const csv = csvOf({
      chart: { type: 'waterfall' },
      series: [
        { name: 'W', data: [{ x: 'Start', y: 100 }, { x: 'Q1', y: 20 }, { x: 'Q2', y: -30 }] },
      ],
    })
    expect(csv).toBe('category,W\nStart,100\nQ1,20\nQ2,-30')
  })

  it('exports one column per dumbbell endpoint series', () => {
    const csv = csvOf({
      chart: { type: 'dumbbell' },
      series: [
        { name: '2019', data: [{ x: 'a', y: 10 }, { x: 'b', y: 20 }] },
        { name: '2023', data: [{ x: 'a', y: 15 }, { x: 'b', y: 25 }] },
      ],
    })
    expect(csv).toBe('category,2019,2023\na,10,15\nb,20,25')
  })

  it('blanks a legend-hidden streamgraph series', () => {
    const csv = csvOf(
      {
        chart: { type: 'streamgraph' },
        series: [
          { name: 'A', data: [{ x: 1, y: 10 }, { x: 2, y: 20 }] },
          { name: 'B', data: [{ x: 1, y: 5 }, { x: 2, y: 6 }] },
        ],
      },
      {},
      (chart) => chart.toggleSeries('A'),
    )
    expect(csv).toBe('category,A,B\n1,,5\n2,,6')
  })
})

describe('Export Csv: series source, hidden series and gaps', () => {
  const twoSeries = () => ({
    chart: { type: 'line' },
    xaxis: { categories: ['a', 'b'] },
    series: [
      { name: 'A', data: [1, 2] },
      { name: 'B', data: [3, 4] },
    ],
  })

  it('reads the values from a caller-supplied series for array data', () => {
    const csv = csvOf(twoSeries(), { series: [{ name: 'X', data: [9, 8] }] })
    expect(csv).toBe('category,X\na,9\nb,8')
  })

  it('blanks a hidden series the same way for array and {x, y} data', () => {
    const xy = {
      chart: { type: 'line' },
      series: [
        { name: 'A', data: [{ x: 'a', y: 1 }, { x: 'b', y: 2 }] },
        { name: 'B', data: [{ x: 'a', y: 3 }, { x: 'b', y: 4 }] },
      ],
    }
    const hide = (chart) => {
      chart.w.globals.collapsedSeriesIndices = [0]
    }
    expect(csvOf(twoSeries(), {}, hide)).toBe('category,A,B\na,,3\nb,,4')
    expect(csvOf(xy, {}, hide)).toBe('category,A,B\na,,3\nb,,4')
  })

  it('leaves a negative number given as text unquoted', () => {
    const csv = csvOf({
      chart: { type: 'line' },
      xaxis: { categories: ['a', 'b'] },
      series: [{ name: 'A', data: ['-5', '=1+1'] }],
    })
    expect(csv).toBe("category,A\na,-5\nb,'=1+1")
  })

  it('does not throw when a datetime axis has fewer categories than points', () => {
    const csv = csvOf({
      chart: { type: 'line' },
      xaxis: { type: 'datetime', categories: ['2026-01-01', '2026-01-02'] },
      series: [{ name: 'A', data: [1, 2, 3, 4] }],
    })
    const rows = csv.split('\n')
    expect(rows).toHaveLength(5)
    expect(rows.slice(3)).toEqual([',3', ',4'])
  })

  it('skips a null gap in {x, y} data', () => {
    const csv = csvOf({
      chart: { type: 'line' },
      series: [{ name: 'A', data: [{ x: 'a', y: 1 }, null, { x: 'c', y: 3 }] }],
    })
    expect(csv).toContain('a,1')
    expect(csv).toContain('c,3')
  })

  it('skips a null gap in {x, y} data on the unequal-x path', () => {
    const csv = csvOf({
      chart: { type: 'line' },
      xaxis: { type: 'numeric' },
      series: [
        { name: 'A', data: [{ x: 1, y: 1 }, null, { x: 3, y: 3 }] },
        { name: 'B', data: [{ x: 2, y: 2 }] },
      ],
    })
    expect(csv).toBe('category,A,B\n1,1,\n2,,2\n3,3,')
  })
})

describe('Export Csv: datetime categories', () => {
  it('keeps the time of day when two points share a day', () => {
    const t0 = Date.UTC(2026, 9, 10, 9)
    const csv = csvOf({
      chart: { type: 'line' },
      xaxis: { type: 'datetime' },
      series: [
        { name: 'A', data: [0, 1, 2, 3].map((h) => ({ x: t0 + h * 3600000, y: h })) },
      ],
    })
    expect(csv).toBe(
      'category,A\n' +
        '2026-10-10 09:00:00,0\n' +
        '2026-10-10 10:00:00,1\n' +
        '2026-10-10 11:00:00,2\n' +
        '2026-10-10 12:00:00,3',
    )
  })

  it('prints the day alone when a series repeats a datetime x', () => {
    const csv = csvOf({
      chart: { type: 'scatter' },
      xaxis: { type: 'datetime' },
      series: [
        {
          name: 'A',
          data: [
            [Date.UTC(2022, 0, 1), 1],
            [Date.UTC(2022, 0, 1), 2],
            [Date.UTC(2022, 0, 2), 3],
          ],
        },
        { name: 'B', data: [[Date.UTC(2022, 0, 3), 5]] },
      ],
    })
    expect(csv).toBe(
      'category,A,B\n' +
        'Sat Jan 01 2022,1,\n' +
        'Sat Jan 01 2022,2,\n' +
        'Sun Jan 02 2022,3,\n' +
        'Mon Jan 03 2022,,5',
    )
  })

  it('prints the day in UTC when xaxis.labels.datetimeUTC is on', () => {
    // 23:30 UTC is the next day east of UTC; the axis shows the UTC day.
    const csv = csvOf({
      chart: { type: 'line' },
      xaxis: { type: 'datetime' },
      series: [
        {
          name: 'A',
          data: [
            { x: Date.UTC(2026, 0, 1, 23, 30), y: 1 },
            { x: Date.UTC(2026, 0, 2, 23, 30), y: 2 },
          ],
        },
      ],
    })
    expect(csv).toBe('category,A\nThu Jan 01 2026,1\nFri Jan 02 2026,2')
  })

  it('keeps a category name that Date.parse would accept', () => {
    // "Endpoint 1" is 10 characters and Date.parse reads it as 1 Jan 2001.
    // It has no 4-digit year, so it stays text beside a real date.
    const csv = csvOf({
      chart: { type: 'line' },
      xaxis: { type: 'datetime' },
      series: [
        { name: 'A', data: [{ x: 'Endpoint 1', y: 1 }] },
        { name: 'B', data: [{ x: '2000-01-02T00:00:00.000Z', y: 2 }] },
      ],
    })
    expect(csv).toContain('Endpoint 1,1,')
    expect(csv).toContain('Sun Jan 02 2000,,2')
    expect(csv).not.toContain('2001')
  })

  it('formats a datetime category that starts with a month or a weekday', () => {
    // These used to export as dates. Requiring the string to start with a
    // digit left them as raw text, so one column mixed formats.
    const csv = csvOf({
      chart: { type: 'line' },
      xaxis: { type: 'datetime' },
      series: [
        { name: 'A', data: [{ x: 'Oct 20 2023 00:00:00 GMT', y: 1 }] },
        { name: 'B', data: [{ x: 'Fri, 20 Oct 2023 00:00:00 GMT', y: 2 }] },
        { name: 'C', data: [{ x: '2000-01-02T00:00:00.000Z', y: 3 }] },
      ],
    })
    expect(csv).toBe(
      'category,A,B,C\n' +
        'Sun Jan 02 2000,,,3\n' +
        'Fri Oct 20 2023,,2,\n' +
        'Fri Oct 20 2023,1,,',
    )
  })

  it('prints the local day and time when xaxis.labels.datetimeUTC is off', () => {
    const csv = csvOf({
      chart: { type: 'line' },
      xaxis: { type: 'datetime', labels: { datetimeUTC: false } },
      series: [
        {
          name: 'A',
          data: [
            { x: new Date(2026, 0, 1).getTime(), y: 1 },
            { x: new Date(2026, 0, 2).getTime(), y: 2 },
            { x: new Date(2026, 0, 2, 6, 15).getTime(), y: 3 },
          ],
        },
      ],
    })
    expect(csv).toBe(
      'category,A\n' +
        '2026-01-01 00:00:00,1\n' +
        '2026-01-02 00:00:00,2\n' +
        '2026-01-02 06:15:00,3',
    )
  })
})

describe('Export Csv: datetime range endpoints', () => {
  // #4106: a timeline stores the dates in y, and the CSV used to write the
  // raw epoch (which a spreadsheet shows in scientific notation).
  const start = Date.UTC(2023, 9, 20, 18, 14, 37)
  const end = Date.UTC(2023, 9, 31, 6, 14, 37)

  it('formats a multi-series timeline instead of writing the epoch', () => {
    const csv = csvOf({
      chart: { type: 'rangeBar' },
      plotOptions: { bar: { horizontal: true } },
      xaxis: { type: 'datetime' },
      series: [
        {
          name: 'Online',
          data: [
            { x: 'Endpoint 1', y: [start, end] },
            { x: 'Endpoint 2', y: [start + 86400000, end] },
          ],
        },
        {
          name: 'Idle',
          data: [{ x: 'Endpoint 1', y: [start + 3600000, end - 3600000] }],
        },
      ],
    })
    expect(csv).toBe(
      'category,Online minimum,Online maximum,Idle minimum,Idle maximum\n' +
        'Endpoint 1,2023-10-20 18:14:37,2023-10-31 06:14:37,2023-10-20 19:14:37,2023-10-31 05:14:37\n' +
        'Endpoint 2,2023-10-21 18:14:37,2023-10-31 06:14:37,,',
    )
    expect(csv).not.toContain(String(start))
  })

  it('formats the same dates when the rangeBar is not horizontal', () => {
    const csv = csvOf({
      chart: { type: 'rangeBar' },
      xaxis: { type: 'datetime' },
      series: [
        { name: 'Online', data: [{ x: 'Endpoint 1', y: [start, end] }] },
        { name: 'Idle', data: [{ x: 'Endpoint 1', y: [start, end] }] },
      ],
    })
    expect(csv).toBe(
      'category,Online minimum,Online maximum,Idle minimum,Idle maximum\n' +
        'Endpoint 1,2023-10-20 18:14:37,2023-10-31 06:14:37,2023-10-20 18:14:37,2023-10-31 06:14:37',
    )
  })

  it('keeps a numeric range on a vertical datetime axis', () => {
    const csv = csvOf({
      chart: { type: 'rangeBar' },
      xaxis: { type: 'datetime' },
      series: [
        {
          name: 'A',
          data: [
            { x: Date.UTC(2023, 9, 20), y: [1, 5] },
            { x: Date.UTC(2023, 9, 21), y: [3, 7] },
          ],
        },
      ],
    })
    expect(csv).toBe(
      'category,minimum,maximum\nFri Oct 20 2023,1,5\nSat Oct 21 2023,3,7',
    )
  })

  it('keeps a numeric range when the vertical x is a month-name date', () => {
    // x is the date, so the category formats and y stays a number.
    const csv = csvOf({
      chart: { type: 'rangeBar' },
      xaxis: { type: 'datetime' },
      series: [
        {
          data: [
            { x: 'Oct 20 2023 00:00:00 GMT', y: [1, 5] },
            { x: 'Oct 21 2023 00:00:00 GMT', y: [3, 7] },
          ],
        },
      ],
    })
    expect(csv).toBe(
      'category,minimum,maximum\nFri Oct 20 2023,1,5\nSat Oct 21 2023,3,7',
    )
  })

  it('does not read a vertical range as 1970 when x is a month-name date', () => {
    // A 10-digit y is only an epoch when x is not the date. Missing the year
    // in "Oct 20 2023" formatted these as milliseconds since 1970.
    const csv = csvOf({
      chart: { type: 'rangeBar' },
      xaxis: { type: 'datetime' },
      series: [
        {
          data: [{ x: 'Oct 20 2023 00:00:00 GMT', y: [1697760000, 1697846400] }],
        },
      ],
    })
    expect(csv).toBe(
      'category,minimum,maximum\nFri Oct 20 2023,1697760000,1697846400',
    )
    expect(csv).not.toContain('1970')
  })

  it('uses xaxis.labels.format for the range endpoints', () => {
    const csv = csvOf({
      chart: { type: 'rangeBar' },
      plotOptions: { bar: { horizontal: true } },
      xaxis: { type: 'datetime', labels: { format: 'dd MMM yyyy' } },
      series: [{ data: [{ x: 'Endpoint 1', y: [start, end] }] }],
    })
    expect(csv).toBe('category,minimum,maximum\nEndpoint 1,20 Oct 2023,31 Oct 2023')
  })

  it('passes the raw epoch to csv.valueFormatter', () => {
    const seen = []
    const csv = csvOf({
      chart: {
        type: 'rangeBar',
        toolbar: {
          export: {
            csv: {
              valueFormatter(value) {
                seen.push(value)
                return `D${value}`
              },
            },
          },
        },
      },
      plotOptions: { bar: { horizontal: true } },
      xaxis: { type: 'datetime' },
      series: [{ name: 'Online', data: [{ x: 'Endpoint 1', y: [start, end] }] }],
    })
    expect(seen).toEqual([start, end])
    expect(csv).toBe(`category,minimum,maximum\nEndpoint 1,D${start},D${end}`)
  })

  it('formats timeline endpoints in local time when datetimeUTC is off', () => {
    const localStart = new Date(2023, 9, 20, 18, 14, 37).getTime()
    const localEnd = new Date(2023, 9, 21, 6, 14, 37).getTime()
    const csv = csvOf({
      chart: { type: 'rangeBar' },
      plotOptions: { bar: { horizontal: true } },
      xaxis: { type: 'datetime', labels: { datetimeUTC: false } },
      series: [{ data: [{ x: 'Endpoint 1', y: [localStart, localEnd] }] }],
    })
    expect(csv).toBe(
      'category,minimum,maximum\nEndpoint 1,2023-10-20 18:14:37,2023-10-21 06:14:37',
    )
  })
})

describe('Export Csv: each row writes its own point, not an axis tick', () => {
  // n points whose x is x(i), with y = 2i
  const xy = (n, x = (i) => i + 1) =>
    Array.from({ length: n }, (_, i) => ({ x: x(i), y: i * 2 }))
  const rowsOf = (csv) => csv.split('\n').slice(1)
  const cats = (csv) => rowsOf(csv).map((r) => r.split(',')[0])

  it('writes every x of a long series when tickAmount leaves fewer ticks than points', () => {
    // Blazor-ApexCharts #618: the first 41 rows held the tick labels 1, 40, 80
    const csv = csvOf({
      chart: { type: 'line' },
      xaxis: { tickAmount: 40 },
      series: [{ name: 'A', data: xy(1600) }],
    })
    expect(cats(csv)).toEqual(xy(1600).map((p) => String(p.x)))
    expect(rowsOf(csv).slice(0, 3)).toEqual(['1,0', '2,2', '3,4'])
  })

  it('writes the x of [x, y] pairs under a tickAmount', () => {
    const csv = csvOf({
      chart: { type: 'line' },
      xaxis: { tickAmount: 4 },
      series: [{ name: 'A', data: xy(12).map((p) => [p.x, p.y]) }],
    })
    expect(cats(csv)).toEqual(xy(12).map((p) => String(p.x)))
  })

  it('writes x values the ticks do not land on', () => {
    const csv = csvOf({
      chart: { type: 'line' },
      series: [{ name: 'A', data: xy(5, (i) => 2 * (i + 1)) }],
    })
    expect(csv).toBe('category,A\n2,0\n4,2\n6,4\n8,6\n10,8')
  })

  it('keeps the decimals of an x', () => {
    const csv = csvOf({
      chart: { type: 'scatter' },
      series: [{ name: 'A', data: [[1.5, 2], [2.25, 3], [7, 4]] }],
    })
    expect(csv).toBe('category,A\n1.5,2\n2.25,3\n7,4')
  })

  it('runs every x through the page label formatter, past the last tick too', () => {
    const csv = csvOf({
      chart: { type: 'line' },
      xaxis: { tickAmount: 2, labels: { formatter: (v) => `${v}kg` } },
      series: [{ name: 'A', data: xy(5) }],
    })
    expect(cats(csv)).toEqual(['1kg', '2kg', '3kg', '4kg', '5kg'])
  })

  it('writes the x of a bar chart, which keeps its category axis', () => {
    const csv = csvOf({
      chart: { type: 'bar' },
      xaxis: { tickAmount: 4 },
      series: [{ name: 'A', data: xy(12) }],
    })
    expect(cats(csv)).toEqual(xy(12).map((p) => String(p.x)))
  })

  it('gives a bar label formatter the x of each bar', () => {
    const csv = csvOf({
      chart: { type: 'bar' },
      xaxis: { labels: { formatter: (v) => `${v}kg` } },
      series: [{ name: 'A', data: xy(3) }],
    })
    expect(csv).toBe('category,A\n1kg,0\n2kg,2\n3kg,4')
  })

  it('numbers the rows of a plain bar series under a tickAmount', () => {
    const csv = csvOf({
      chart: { type: 'bar' },
      xaxis: { tickAmount: 2 },
      series: [{ name: 'A', data: [5, 6, 7, 8, 9, 10] }],
    })
    expect(csv).toBe('category,A\n1,5\n2,6\n3,7\n4,8\n5,9\n6,10')
  })

  it('writes the x of each row when series differ in length', () => {
    const csv = csvOf({
      chart: { type: 'line' },
      xaxis: { tickAmount: 3 },
      series: [
        { name: 'A', data: xy(6) },
        { name: 'B', data: xy(4) },
      ],
    })
    expect(csv).toBe('category,A,B\n1,0,0\n2,2,2\n3,4,4\n4,6,6\n5,8,\n6,10,')
  })

  it('writes every category of an axis zoomed by xaxis.min and max', () => {
    const names = ['a', 'b', 'c', 'd', 'e', 'f']
    const viaCategories = csvOf({
      chart: { type: 'line' },
      xaxis: { min: 3, max: 5, categories: names },
      series: [{ name: 'A', data: [1, 2, 3, 4, 5, 6] }],
    })
    const viaX = csvOf({
      chart: { type: 'line' },
      xaxis: { min: 3, max: 5 },
      series: [{ name: 'A', data: names.map((x, i) => ({ x, y: i + 1 })) }],
    })
    const want = 'category,A\na,1\nb,2\nc,3\nd,4\ne,5\nf,6'
    expect(viaCategories).toBe(want)
    expect(viaX).toBe(want)
  })

  // Shapes whose rows were already right: the output must not move.
  it.each([
    [
      'xaxis.categories under a tickAmount',
      {
        chart: { type: 'line' },
        xaxis: { tickAmount: 2, categories: ['a', 'b', 'c', 'd', 'e'] },
        series: [{ name: 'A', data: [1, 2, 3, 4, 5] }],
      },
      'category,A\na,1\nb,2\nc,3\nd,4\ne,5',
    ],
    [
      'labels under a tickAmount',
      {
        chart: { type: 'line' },
        labels: ['a', 'b', 'c', 'd', 'e'],
        xaxis: { tickAmount: 2 },
        series: [{ name: 'A', data: [1, 2, 3, 4, 5] }],
      },
      'category,A\na,1\nb,2\nc,3\nd,4\ne,5',
    ],
    [
      'categories through the page label formatter',
      {
        chart: { type: 'line' },
        xaxis: {
          tickAmount: 2,
          categories: ['a', 'b', 'c', 'd'],
          labels: { formatter: (v) => `F${v}` },
        },
        series: [{ name: 'A', data: [1, 2, 3, 4] }],
      },
      'category,A\nFa,1\nFb,2\nFc,3\nFd,4',
    ],
    [
      'string x under a tickAmount',
      {
        chart: { type: 'line' },
        xaxis: { tickAmount: 2 },
        series: [{ name: 'A', data: xy(4, (i) => `c${i}`) }],
      },
      'category,A\nc0,0\nc1,2\nc2,4\nc3,6',
    ],
    [
      'numeric categories',
      {
        chart: { type: 'line' },
        xaxis: { tickAmount: 2, categories: [2020, 2021, 2022, 2023] },
        series: [{ name: 'A', data: [1, 2, 3, 4] }],
      },
      'category,A\n2020,1\n2021,2\n2022,3\n2023,4',
    ],
    [
      'bar categories under a tickAmount',
      {
        chart: { type: 'bar' },
        xaxis: { tickAmount: 2, categories: ['a', 'b', 'c', 'd'] },
        series: [{ name: 'A', data: [1, 2, 3, 4] }],
      },
      'category,A\na,1\nb,2\nc,3\nd,4',
    ],
    [
      'a horizontal bar',
      {
        chart: { type: 'bar' },
        plotOptions: { bar: { horizontal: true } },
        xaxis: { categories: ['a', 'b', 'c'] },
        series: [{ name: 'A', data: [1, 2, 3] }],
      },
      'category,A\na,1\nb,2\nc,3',
    ],
    [
      'numeric x the ticks land on',
      {
        chart: { type: 'line' },
        series: [{ name: 'A', data: xy(4, (i) => 10 * (i + 1)) }],
      },
      'category,A\n10,0\n20,2\n30,4\n40,6',
    ],
    [
      'numeric x the ticks land on, through the page label formatter',
      {
        chart: { type: 'line' },
        xaxis: { labels: { formatter: (v) => `${v}kg` } },
        series: [{ name: 'A', data: xy(3) }],
      },
      'category,A\n1kg,0\n2kg,2\n3kg,4',
    ],
    [
      'plain values',
      {
        chart: { type: 'line' },
        xaxis: { tickAmount: 2 },
        series: [{ name: 'A', data: [5, 6, 7, 8] }],
      },
      'category,A\n1,5\n2,6\n3,7\n4,8',
    ],
    [
      'a numeric axis',
      {
        chart: { type: 'line' },
        xaxis: { type: 'numeric', tickAmount: 2 },
        series: [{ name: 'A', data: xy(4) }],
      },
      'category,A\n1,0\n2,2\n3,4\n4,6',
    ],
    [
      'datetime x under a tickAmount',
      {
        chart: { type: 'line' },
        xaxis: { type: 'datetime', tickAmount: 2 },
        series: [{ name: 'A', data: xy(3, (i) => Date.UTC(2026, 0, i + 1)) }],
      },
      'category,A\nThu Jan 01 2026,0\nFri Jan 02 2026,2\nSat Jan 03 2026,4',
    ],
    [
      'datetime categories',
      {
        chart: { type: 'line' },
        xaxis: { type: 'datetime', categories: ['2026-01-01', '2026-01-02'] },
        series: [{ name: 'A', data: [1, 2] }],
      },
      'category,A\nThu Jan 01 2026,1\nFri Jan 02 2026,2',
    ],
  ])('keeps the rows of %s', (_, options, want) => {
    expect(csvOf(options)).toBe(want)
  })

  // csv.categoryFormatter got the tick label text on these shapes, so a
  // string. The row's own x must reach it as a string too, or a formatter
  // calling a string method throws and the export fails.
  const withCategoryFormatter = (options, categoryFormatter) => ({
    ...options,
    chart: {
      ...options.chart,
      toolbar: { export: { csv: { categoryFormatter } } },
    },
  })

  it.each(['line', 'area'])(
    'hands csv.categoryFormatter the text of each %s row of plain values',
    (type) => {
      const csv = csvOf(
        withCategoryFormatter(
          { chart: { type }, series: [{ name: 'A', data: [5, 6, 7] }] },
          (c) => 'Day ' + c.padStart(2, '0'),
        ),
      )
      expect(csv).toBe('category,A\nDay 01,5\nDay 02,6\nDay 03,7')
    },
  )

  it.each([
    ['plain values', { chart: { type: 'line' }, series: [{ data: [3, 5, 7, 9] }] }],
    ['numeric {x, y}', { chart: { type: 'line' }, series: [{ data: xy(4) }] }],
    [
      'numeric [x, y]',
      { chart: { type: 'line' }, series: [{ data: xy(4).map((p) => [p.x, p.y]) }] },
    ],
    [
      'equal series',
      { chart: { type: 'line' }, series: [{ data: xy(3) }, { data: xy(3) }] },
    ],
    [
      'a page label formatter',
      {
        chart: { type: 'line' },
        xaxis: { labels: { formatter: (v) => v } },
        series: [{ data: xy(3) }],
      },
    ],
    ['a bar with numeric x', { chart: { type: 'bar' }, series: [{ data: xy(3) }] }],
    [
      'a combo without categories',
      {
        chart: { type: 'line' },
        series: [
          { type: 'column', data: [1, 2, 3] },
          { type: 'line', data: [4, 5, 6] },
        ],
      },
    ],
    [
      'a candlestick with numeric x',
      {
        chart: { type: 'candlestick' },
        series: [{ data: [1, 2, 3].map((x) => ({ x, y: [1, 4, 0, 2] })) }],
      },
    ],
    [
      'a boxPlot with numeric x',
      {
        chart: { type: 'boxPlot' },
        series: [{ data: [1, 2, 3].map((x) => ({ x, y: [0, 1, 2, 3, 4] })) }],
      },
    ],
  ])('hands csv.categoryFormatter a string for %s', (_, options) => {
    const seen = []
    csvOf(withCategoryFormatter(options, (c) => (seen.push(c), c)))
    expect(seen.length).toBeGreaterThan(0)
    expect(seen.every((c) => typeof c === 'string')).toBe(true)
  })

  it('writes the epoch of a Date x on a bar chart, the value it plots', () => {
    const days = [Date.UTC(2024, 0, 1), Date.UTC(2024, 0, 2)]
    const csv = csvOf({
      chart: { type: 'bar' },
      series: [{ name: 'A', data: days.map((t, i) => ({ x: new Date(t), y: i })) }],
    })
    expect(csv).toBe(`category,A\n${days[0]},0\n${days[1]},1`)
  })

  it('calls the page label formatter for each row without measuring text', async () => {
    const Graphics = (await import('../../src/modules/Graphics')).default
    let spy
    const calls = []
    const csv = csvOf(
      {
        chart: { type: 'line' },
        xaxis: {
          tickAmount: 2,
          labels: { formatter: (v, t, o) => (calls.push([v, t, o?.i]), `${v}kg`) },
        },
        series: [{ name: 'A', data: xy(4) }],
      },
      {},
      () => {
        calls.length = 0
        spy = vi.spyOn(Graphics.prototype, 'getTextRects')
      },
    )
    expect(csv).toBe('category,A\n1kg,0\n2kg,2\n3kg,4\n4kg,6')
    expect(calls).toEqual([[1, 1, 0], [2, 2, 1], [3, 3, 2], [4, 4, 3]])
    expect(spy).not.toHaveBeenCalled()
    spy.mockRestore()
  })

  it('preserves numeric series name 0 in CSV header', () => {
    const csv = csvOf({
      chart: { type: 'bar' },
      xaxis: { categories: ['A', 'B'] },
      series: [
        { name: 0, data: [1, 2] },
        { name: 1, data: [3, 4] },
      ],
    })
    expect(csv).toBe('category,0,1\nA,1,3\nB,2,4')
  })

  it('preserves category 0 on a horizontal bar chart when y-axis formatter returns a number', () => {
    const csv = csvOf({
      chart: { type: 'bar' },
      plotOptions: { bar: { horizontal: true } },
      xaxis: { categories: [0, 1, 2] },
      yaxis: { labels: { formatter: (v) => v } },
      series: [{ name: 'A', data: [10, 20, 30] }],
    })
    expect(csv).toBe('category,A\n0,10\n1,20\n2,30')
  })

  it('preserves epoch 0 category on a datetime axis', () => {
    const csv = csvOf({
      chart: { type: 'line' },
      xaxis: { type: 'datetime', categories: [0, 86400000] },
      series: [{ name: 'A', data: [10, 20] }],
    })
    expect(csv).toBe('category,A\n0,10\n86400000,20')
  })
})
