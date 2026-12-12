// @ts-check
import { formatLabel, textAsHtml } from '../../utils/nameAsHtml.js'

/**
 * The names the legend lists, one per item and as the config or data gave
 * them: legend.customLegendItems, a heatmap's colour range names, a
 * distributed bar's labels, or else the series names (pie and radial labels
 * live there too). A hover that rewrites a legend item checks its result
 * against the raw name at the item's index (its `i` attribute).
 * @param {any} w
 * @returns {any[]}
 */
export function legendItemNames(w) {
  const cnf = w.config
  if (cnf.legend.customLegendItems.length) return cnf.legend.customLegendItems
  if (cnf.chart.type === 'heatmap') {
    return cnf.plotOptions.heatmap.colorScale.ranges.map(
      (/** @type {any} */ r) => (r.name ? r.name : r.from + ' - ' + r.to),
    )
  }
  if (
    cnf.chart.type === 'bar' &&
    cnf.plotOptions.bar.distributed &&
    cnf.series.length === 1
  ) {
    return w.labelData.labels.slice()
  }
  return w.seriesData.seriesNames
}

/**
 * The ways a name can appear in a formatter's result: its string form, the
 * space join of a multi-line (array) name (as nameAsHtml spells it), and each
 * of those trimmed. Longest first, so at any position the alternation built
 * from them matches the longer spelling.
 * @param {any} name
 * @returns {string[]}
 */
function nameSpellings(name) {
  const s = String(name ?? '')
  const forms = Array.isArray(name) ? [s, name.join(' ')] : [s]
  return [...new Set(forms.concat(forms.map((f) => f.trim())))]
    .filter((f) => f !== '')
    .sort((a, b) => b.length - a.length)
}

/**
 * A legend formatter's result (legend.formatter, or
 * legend.tooltipHoverFormatter) as the HTML to write, or null when it is
 * plain text. The name it was given (a series name, a pie label, a range
 * name) is data, and the rest of the result is the formatter's own. With
 * every occurrence of the name taken out, a result with no '<' and no '&'
 * added no markup, so it is written as text: it looks the same and the name
 * stays inert. Otherwise the formatter wrote HTML, as those options
 * document, and its markup stays, but each occurrence of the name in it is
 * escaped first.
 * @param {any} out the formatter's result; an array is joined with spaces
 * @param {any} name the data the formatter was given
 * @param {...any} more other data the result may repeat (the raw series name
 *   behind a legend text, the text a legend.formatter wrote), so a formatter
 *   that reads it back from the config is caught too
 * @returns {string | null}
 */
export function legendHtml(out, name, ...more) {
  const shown = String((Array.isArray(out) ? out.join(' ') : out) ?? '')
  const forms = [
    ...new Set([name, ...more].flatMap((n) => nameSpellings(n))),
  ].sort((a, b) => b.length - a.length)
  const re = forms.length
    ? new RegExp(
        forms.map((f) => f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'),
        'g',
      )
    : null
  if (!/[<&]/.test(re ? shown.replace(re, '') : shown)) return null
  // Only a name that can open a tag is escaped where it occurs. A name made
  // of quotes or other punctuation can also match the formatter's own markup
  // (the quotes around an attribute), and escaping those would unquote a
  // value; a name the formatter was given is already checked by formatLabel.
  // Full escaping, quotes included: a formatter may put the name inside an
  // attribute (title="..."), where escaping only & and < leaves it able to
  // close the quotes.
  const risky = forms.filter((f) => /<[a-zA-Z/!?]/.test(f))
  if (!risky.length) return shown
  const esc = new RegExp(
    risky.map((f) => f.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|'),
    'g',
  )
  return shown.replace(esc, (m) => textAsHtml(m))
}

/**
 * Write a legend formatter's result into a legend text element by the rule
 * legendHtml describes.
 * @param {HTMLElement} el
 * @param {any} out the formatter's result; an array is joined with spaces
 * @param {any} name the data the formatter was given
 * @param {...any} more other data the result may repeat, as in legendHtml
 * @returns {string | null} the HTML written, or null when written as text
 */
export function writeLegendText(el, out, name, ...more) {
  const html = legendHtml(out, name, ...more)
  if (html === null) {
    el.textContent = String((Array.isArray(out) ? out.join(' ') : out) ?? '')
  } else {
    el.innerHTML = html
  }
  return html
}

/**
 * What a developer's legend.formatter returns for the legend's own HTML
 * text. The formatter always gets the raw name first (`text` is that
 * result), so lookups, comparisons and formatters that escape their own
 * input work as they did. A result writeLegendText writes as text is kept
 * as is, since text cannot open a tag. Otherwise formatLabel decides: a name
 * that can write markup that the formatter cut, wrapped, recased or
 * slugged into different markup (a tag it opens, an attribute it closes)
 * gets the result for the escaped name instead.
 * Write the result with writeLegendText(el, result, raw), so a raw name the
 * formatter hands back or reads back from the config is still escaped.
 * Only for the legend's HTML: aria text and other non-HTML sinks keep
 * `text`, as '&lt;' would show there literally.
 * @param {(name: any) => any} format the formatter, given the item's options
 * @param {any} raw the name as the config or data gave it
 * @param {any} text what format(raw) returned
 * @returns {any}
 */
export function legendFormatterHtmlResult(format, raw, text) {
  if (legendHtml(text, raw) === null) return text
  return formatLabel(raw, format, { out: text })
}
