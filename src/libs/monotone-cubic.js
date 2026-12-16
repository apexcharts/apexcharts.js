// @ts-check
/**
 * 
 * @yr/monotone-cubic-spline (https://github.com/YR/monotone-cubic-spline)
 * 
 * The MIT License (MIT)
 * 
 * Copyright (c) 2015 yr.no
 * 
 * Permission is hereby granted, free of charge, to any person obtaining a copy of
 * this software and associated documentation files (the "Software"), to deal in
 * the Software without restriction, including without limitation the rights to
 * use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
 * the Software, and to permit persons to whom the Software is furnished to do so,
 * subject to the following conditions:
 * 
 * The above copyright notice and this permission notice shall be included in all
 * copies or substantial portions of the Software.

 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS
 * FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR
 * COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER
 * IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN
 * CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
 */
/**
 * Generate tangents for 'points'
 * @param {any[]} points
 * @returns {any[]}
 */
export const tangents = (points) => {
  const m = finiteDifferences(points)
  const n = points.length - 1

  const ε = 1e-6

  const tgts = []
  let a, b, d, s

  for (let i = 0; i < n; i++) {
    d = slope(points[i], points[i + 1])

    if (Math.abs(d) < ε) {
      m[i] = m[i + 1] = 0
    } else {
      a = m[i] / d
      b = m[i + 1] / d
      s = a * a + b * b
      if (s > 9) {
        s = (d * 3) / Math.sqrt(s)
        m[i] = s * a
        m[i + 1] = s * b
      }
    }
  }

  for (let i = 0; i <= n; i++) {
    s =
      (points[Math.min(n, i + 1)][0] - points[Math.max(0, i - 1)][0]) /
      (6 * (1 + m[i] * m[i]))
    tgts.push([s || 0, m[i] * s || 0])
  }

  return tgts
}

/**
 * Convert 'points' to svg path
 * @param {any[]} points
 * @returns {String}
 */
export const svgPath = (points) => {
  let p = ''

  for (let i = 0; i < points.length; i++) {
    const point = points[i]
    const n = point.length

    if (n > 4) {
      p += `C${point[0]}, ${point[1]}`
      p += `, ${point[2]}, ${point[3]}`
      p += `, ${point[4]}, ${point[5]}`
    } else if (n > 2) {
      p += `S${point[0]}, ${point[1]}`
      p += `, ${point[2]}, ${point[3]}`
    }
  }

  return p
}

export const spline = {
  /**
   * Convert 'points' to bezier
   * @param {any[]} points
   * @returns {any[]}
   */
  points(points) {
    const tgts = tangents(points)
    const n = tgts.length
    const pts = new Array(n)
    pts[0] = points[0]

    /**
     * The share of point `i`'s tangent (of x length `len`) that its handle
     * on the side of neighbour `j` may use: all of it, or what keeps the
     * handle within a third of that segment's width. The tangent is sized
     * from both neighbours, so after a long interval it could reach past
     * the start of a short one and the curve ran backwards in x (#5480).
     * Within a third of their own segment, two handles can't cross, so x
     * never goes back; on monotone data the slope bounds of tangents() then
     * also keep each segment within the y of its end points. The cap never
     * applies to evenly spaced points, so their curve is exactly as before.
     * A flat tangent between two equal intervals lands exactly on the cap,
     * so the comparison allows rounding error: pixel positions are never
     * exactly evenly spaced, and a cap applied by an ulp would turn that
     * point's 'S' into a 'C' for no visible change.
     * @param {number} i
     * @param {number} j
     * @param {number} len
     */
    const fit = (i, j, len) => {
      const cap = Math.abs(points[j][0] - points[i][0]) / 3
      return len > cap * (1 + 1e-9) ? cap / len : 1
    }

    // The previous point's out handle, and whether it was the same as that
    // point's in handle: 'S' mirrors the in handle through the point, so it
    // only stands for the segment when the two are equal; otherwise 'C'.
    let ox = 0
    let oy = 0
    let same = true
    for (let i = 0; i < n; i++) {
      const p = points[i]
      const t = tgts[i]
      const len = Math.abs(t[0])
      const kIn = i > 0 ? fit(i, i - 1, len) : 1
      const kOut = i < n - 1 ? fit(i, i + 1, len) : 1

      if (i > 0) {
        const a = points[i - 1]
        const cx = p[0] - t[0] * kIn
        const cy = p[1] - t[1] * kIn
        pts[i] =
          i > 1 && same
            ? [cx, cy, p[0], p[1]]
            : [a[0] + ox, a[1] + oy, cx, cy, p[0], p[1]]
      }
      same = kIn === kOut
      ox = t[0] * kOut
      oy = t[1] * kOut
    }

    return pts
  },

  /**
   * Slice out a segment of 'points'
   * @param {any[]} points
   * @param {Number} start
   * @param {Number} end
   * @returns {any[]}
   */
  slice(points, start, end) {
    const pts = points.slice(start, end)

    if (start) {
      // Add additional 'C' points
      if (end - start > 1 && pts[1].length < 6) {
        const n = pts[0].length

        pts[1] = [
          pts[0][n - 2] * 2 - pts[0][n - 4],
          pts[0][n - 1] * 2 - pts[0][n - 3],
        ].concat(pts[1])
      }
      // Remove control points for 'M'
      pts[0] = pts[0].slice(-2)
    }

    return pts
  },
}

/**
 * Compute slope from point 'p0' to 'p1'
 * @param {any[]} p0
 * @param {any[]} p1
 * @returns {Number}
 */
function slope(p0, p1) {
  return (p1[1] - p0[1]) / (p1[0] - p0[0])
}

/**
 * Compute three-point differences for 'points'
 * @param {any[]} points
 * @returns {any[]}
 */
function finiteDifferences(points) {
  const m = []
  let p0 = points[0]
  let p1 = points[1]
  let d = (m[0] = slope(p0, p1))
  let i = 1

  // A peak keeps the average of its two slopes. Fritsch-Carlson's flat
  // tangent there would stop the small overshoot past it, but each stacked
  // layer is splined on its own: a layer arriving flat at its peak under
  // one still rising made the upper curve dip ~20px through the lower (#5480).
  for (let n = points.length - 1; i < n; i++) {
    p0 = p1
    p1 = points[i + 1]
    m[i] = (d + (d = slope(p0, p1))) * 0.5
  }
  m[i] = d

  return m
}
