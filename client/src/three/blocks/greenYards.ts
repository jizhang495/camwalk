import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panel } from '../wallPanel'

const iron = 'enamel:#303638'
const soldier = 'brick:#b9775d'
const sill = 'portland:#ddd3bb'

// The two enclosed yards between Green Street and Market Passage share
// brick dressings, painted joinery and external cast iron drainage.
export function yardWall(k: Kit, w: number, h: number, pipe: number) {
  k.box(0, 0.188, 0.013, w, 0.403, 0.061, 'stock:#a79980')
  panel(k, 0, 0.414, 0.034, w, 0.048, '#706451')
  k.box(0, h - 0.146, 0.012, w, 0.151, 0.143, 'stock:#cabc9e')
  k.box(0, h - 0.058, 0.078, w + 0.04, 0.142, 0.179, iron)
  k.cyl(pipe, h / 2 - 0.113, 0.121, 0.051, 0.051, h - 0.216, iron, 8)
  k.cyl(pipe, h - 0.189, 0.114, 0.122, 0.056, 0.189, iron, 8)
  for (const y of [0.318, 3.14, h - 0.54]) {
    k.box(pipe, y, 0.062, 0.158, 0.064, 0.127, iron)
    k.cyl(pipe, y, 0.121, 0.068, 0.068, 0.092, '#444647', 8)
  }
}

// One glazed plane per frame, with narrow steel bars and a deeper fanlight rail.
export function workshopLight(k: Kit, x: number, y: number, w: number, h: number, paint: string) {
  k.box(x, y, 0.028, w + 0.153, h + 0.145, 0.078, '#433f39')
  k.box(x, y, 0.063, w + 0.058, h + 0.058, 0.051, paint)
  panel(k, x, y, 0.096, w - 0.084, h - 0.092, 'glass:#445560')
  const panes = w > 1.47 ? 3 : 2
  for (let i = 1; i < panes; i++) {
    k.box(x + (i / panes - 0.5) * w, y, 0.106, 0.048, h - 0.047, 0.045, paint)
  }
  k.box(x, y + h * 0.177, 0.116, w, 0.063, 0.047, paint)
  k.box(x, y - h / 2 - 0.083, 0.079, w + 0.284, 0.099, 0.191, sill)
  k.box(x, y + h / 2 + 0.166, 0.022, w + 0.396, 0.198, 0.119, soldier)
}

export function boardDoor(k: Kit, x: number, double: boolean, paint: string) {
  const w = double ? 2.23 : 1.07
  k.box(x, 1.396, 0.035, w + 0.248, 2.793, 0.125, '#37332d')
  k.box(x, 2.91, 0.051, w + 0.444, 0.223, 0.148, soldier)
  panel(k, x, 2.467, 0.114, w - 0.02, 0.412, 'glass:#34414c')
  k.box(x, 2.187, 0.113, w + 0.106, 0.094, 0.092, paint)
  for (let i = -1; i <= 1; i++) k.box(x + (w * i) / 4, 2.47, 0.129, 0.035, 0.452, 0.057, paint)
  for (const side of double ? [-1, 1] : [0]) {
    const u = x + (w * side) / 4
    const span = double ? w / 2 - 0.028 : w
    k.box(u, 1.071, 0.113, span, 2.102, 0.066, paint)
    for (let j = -2; j <= 2; j++) panel(k, u + (span * j) / 6, 1.071, 0.151, 0.012, 2.075, '#343737')
    if (double) {
      for (const y of [0.39, 1.762]) k.box(u + side * 0.323, y, 0.159, 0.537, 0.073, 0.025, iron)
    }
    k.box(u - (side || 1) * 0.414, 1.013, 0.181, 0.042, 0.311, 0.063, 'metal:#a49578')
  }
}

type Point = [number, number, number]

// Clockwise in the local plan, beginning along the long front eave.
// Each hip stops at its own valley or abutment on the surveyed roof.
export function slateHip(k: Kit, edges: Vec2[], left: Vec2, right: Vec2, rise: number, slate: string) {
  const [a, b, c, d] = edges.map(([x, z]): Point => [x, 0, z])
  const p: Point = [left[0], rise, left[1]]
  const q: Point = [right[0], rise, right[1]]
  // Keep slate courses parallel to each eave. Both triangles of a long
  // pitch share the same origin and measure their rise along the slope.
  function pitch(start: Point, end: Point, peak: Point, other?: Point) {
    const dx = end[0] - start[0]
    const dz = end[2] - start[2]
    const width = Math.hypot(dx, dz)
    function uv([x, y, z]: Point): Vec2 {
      const u = x - start[0]
      const v = z - start[2]
      const run = (u * dz - v * dx) / width
      return [(u * dx + v * dz) / width, Math.hypot(run, y)]
    }
    const tip = uv(peak)
    k.tri(start, end, peak, slate, [[0, 0], [width, 0], tip])
    if (other) k.tri(start, peak, other, slate, [[0, 0], tip, uv(other)])
  }
  pitch(a, b, q, p)
  pitch(b, c, q)
  pitch(c, d, p, q)
  pitch(d, a, p)
  k.rod(...p, ...q, 0.077, 'metal:#88857c', 8)
}
