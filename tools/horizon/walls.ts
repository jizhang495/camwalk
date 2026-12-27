import type { Point, RGB, TriangleSink } from './types'

// Replace one rectangular opening with a small pattern in the wall plane.
// Piling layers on the glass can flicker at a few hundred metres.
export type Inlay = (at: (u: number, v: number) => Point, emit: TriangleSink, backing: RGB) => void

// A sash can be a box in front of a solid wall or a set of recessed panes
// filling a real hole. At 400 m the depth buffer may have only one sample
// for both planes. Cut the visible panes into the same mesh as the wall.
type Panel = {
  left: number
  right: number
  bottom: number
  top: number
  area: number
  offset: number
  glass: boolean
  colour: RGB
  inlay?: Inlay
}

type Wall = { x: number; z: number; dx: number; dz: number; panels: Panel[] }

function levels(edges: number[], tolerance: number) {
  const index = new Map<number, number>()
  const values: number[] = []
  for (const edge of edges.sort((a, b) => a - b)) {
    if (!values.length || edge - values[values.length - 1] > tolerance) values.push(edge)
    index.set(edge, values.length - 1)
  }
  // Keep the exact outer limits even if there are thin frames at each edge.
  values[values.length - 1] = edges[edges.length - 1]
  return { values, at: (v: number) => index.get(v)! }
}

function merge({ x, z, dx, dz, panels }: Wall, error: number, emit: TriangleSink) {
  const rank = (p: Panel) => (p.inlay ? 2 : Number(p.glass))
  panels.sort((a, b) => rank(a) - rank(b) || b.area - a.area)
  const main = panels[0]
  const point = (u: number, y: number): Point => [
    x + dx * u - dz * main.offset,
    y,
    z + dz * u + dx * main.offset,
  ]
  function span(left: number, right: number, bottom: number, top: number, colour: RGB, inlay?: Inlay) {
    if (inlay)
      return inlay((u, v) => point(left + (right - left) * u, bottom + (top - bottom) * v), emit, main.colour)
    const a = point(left, bottom),
      b = point(right, bottom),
      c = point(right, top),
      d = point(left, top)
    emit(a, b, c, colour)
    emit(a, c, d, colour)
  }
  if (panels.length === 1) {
    if (
      main.area < 0.24 * error * error ||
      Math.min(main.right - main.left, main.top - main.bottom) < Math.min(0.28, 0.35 * error)
    )
      return
    span(main.left, main.right, main.bottom, main.top, main.colour, main.inlay)
    return
  }
  // Snap thin muntins and reveals together, preserving the actual locations
  // of wide openings. Empty intervals remain open, including passages.
  // A run of tall narrow piers still breaks the skyline between arcade
  // bays after a window mullion has become too small to resolve.
  const tolerance = panels.at(-1)?.inlay ? 0.02 : Math.min(0.32, error * 0.56)
  const u = levels(
    panels.flatMap((p) => [p.left, p.right]),
    tolerance
  )
  const v = levels(
    panels.flatMap((p) => [p.bottom, p.top]),
    tolerance
  )
  const width = u.values.length - 1,
    height = v.values.length - 1
  const cells = new Int32Array(width * height)
  // A pane too small to cut into a solid wall still darkens that wall.
  const glazing = error >= 1 ? new Int32Array(cells.length) : undefined
  for (const [i, p] of panels.entries()) {
    const a = u.at(p.left),
      b = u.at(p.right),
      lo = v.at(p.bottom),
      hi = v.at(p.top)
    // Lose a small overlaid sash in its backing at low resolution. Keep
    // the fill if it closes a genuine opening between piers or courses.
    for (let j = lo; j < hi; j++) {
      if (glazing && !p.inlay && p.area < 3 * error * error) {
        for (let col = j * width + a; col < j * width + b; col++) {
          if (!cells[col]) cells[col] = i + 1
          else if (p.glass) glazing[col] = i + 1
        }
      } else cells.fill(i + 1, j * width + a, j * width + b)
    }
  }
  // Greedy strips often recover an entire wall from dozens of painted
  // courses. Average the surviving tints in proportion to the visible area.
  for (let j = 0; j < height; j++)
    for (let i = 0; i < width; i++) {
      const p = panels[cells[j * width + i] - 1]
      if (!p) continue
      const matches = (at: number) => {
        const q = panels[cells[at] - 1]
        if (!q || p.glass !== q.glass) return false
        if (p.inlay || q.inlay) return p === q
        return p === q || p.glass || p.colour.every((c, n) => Math.abs(c - q.colour[n]) < 0.08 * error + 0.035)
      }
      let right = i + 1,
        top = j + 1
      while (right < width && matches(j * width + right)) right++
      up: while (top < height) {
        for (let s = i; s < right; s++) if (!matches(top * width + s)) break up
        top++
      }
      const colour: RGB = [0, 0, 0]
      const area = (v.values[top] - v.values[j]) * (u.values[right] - u.values[i])
      for (let row = j; row < top; row++)
        for (let col = i; col < right; col++) {
          const at = row * width + col
          const q = panels[(glazing?.[at] || cells[at]) - 1]
          const fraction = ((v.values[row + 1] - v.values[row]) * (u.values[col + 1] - u.values[col])) / area
          for (let n = 0; n < 3; n++) colour[n] += q.colour[n] * fraction
          cells[at] = 0
        }
      span(u.values[i], u.values[right], v.values[j], v.values[top], colour, p.inlay)
    }
}

export function walls(error: number, emit: TriangleSink) {
  const planes = new Map<number, Wall[]>()
  return {
    panel(a: Point, b: Point, c: Point, d: Point, colour: RGB, glass: boolean, inlay?: Inlay) {
      if (a[1] !== b[1]) [a, b, c, d] = [b, c, d, a]
      if (a[1] !== b[1] || c[1] !== d[1] || a[0] !== d[0] || a[2] !== d[2] || b[0] !== c[0] || b[2] !== c[2])
        return false
      const length = Math.hypot(b[0] - a[0], b[2] - a[2])
      const bottom = Math.min(a[1], c[1]),
        top = Math.max(a[1], c[1])
      if (length < 0.001 || top - bottom < 0.001) return true
      const sign = Math.abs(b[0] - a[0]) < 0.00001 * length ? Math.sign(b[2] - a[2]) : Math.sign(b[0] - a[0])
      const dx = ((b[0] - a[0]) * sign) / length,
        dz = ((b[2] - a[2]) * sign) / length
      const key = Math.round(Math.atan2(dz, dx) * 10000)
      let row = planes.get(key)
      if (!row) planes.set(key, (row = []))
      const depth = (p: Wall) => (a[2] - p.z) * p.dx - (a[0] - p.x) * p.dz
      let wall = row.find((p) => Math.abs(depth(p)) < Math.min(0.38, error * 0.85))
      if (!wall) row.push((wall = { x: a[0], z: a[2], dx, dz, panels: [] }))
      const h = (p: Point) => (p[0] - wall.x) * wall.dx + (p[2] - wall.z) * wall.dz
      const u = h(a),
        v = h(b)
      wall.panels.push({
        left: Math.min(u, v),
        right: Math.max(u, v),
        bottom,
        top,
        area: length * (top - bottom),
        colour,
        glass,
        inlay,
        offset: depth(wall),
      })
      return true
    },
    finish() {
      for (const row of planes.values()) for (const wall of row) merge(wall, error, emit)
    },
  }
}
