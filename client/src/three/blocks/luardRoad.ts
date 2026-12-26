import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { coat, face, type Point } from '../regional/homeFinish'
import { casement, paintWall, type Hole } from '../regional/homeFronts'

// North side of Luard Road. The roof plans are individual. Fractional indices mean
// a position along an original edge, e.g. 2.5 is halfway from vertex 2 to 3.
// All window and door positions are measured from the left end of their own wall.
type Light = [
  x: number,
  sill: number,
  width: number,
  height: number,
  lights: number,
  glazing?: 'top' | 'sash' | 'plain',
]
type Section = {
  h?: number
  from?: number
  gable?: number
  gableFinish?: string
  pipe?: number
  finish?: string
  lower?: [height: number, finish: string]
  windows?: Light[]
  door?: [x: number, grade: number, paint: string]
  trim?: string
  more?: (w: number) => void
}
const ivory = '#f1eee5'
const dark = '#393538'
const iron = 'metal:#3a3c3d'
const sill = 'stone:#ded5c1'

function entry(k: Kit, x: number, step: number, paint: string) {
  k.box(x, step - 0.09, 0.04, 1.42, 0.18, 0.43, 'stone:#aaa095')
  k.at(x, step, -0.16, 0, () => {
    k.box(0, 1.17, -0.01, 1.2, 2.36, 0.04, paint)
    for (const s of [-1, 1]) {
      k.box(s * 0.54, 1.17, 0.052, 0.1, 2.34, 0.105, ivory)
      k.box(s * 0.21, 0.51, 0.026, 0.32, 0.65, 0.036, paint)
      k.box(s * 0.21, 1.51, 0.022, 0.34, 0.76, 0.026, 'glass:#465357')
    }
    k.box(0, 2.15, 0.021, 0.98, 0.3, 0.024, 'glass:#36424b')
    k.box(0, 1.975, 0.053, 1, 0.06, 0.08, ivory)
    k.box(0, 2.31, 0.061, 1.16, 0.08, 0.096, ivory)
    k.box(0, 0.96, 0.034, 0.31, 0.063, 0.047, 'metal:#b89b65')
    k.cyl(0.39, 1.05, 0.068, 0.04, 0.04, 0.1, 'metal:#bc9d60', 8, Math.PI / 2)
  })
}

export function hood(k: Kit, x: number, y: number, w: number, roof: string, drop = 0.35) {
  const pitch = Math.atan2(drop, 0.75)
  k.box(x, y + drop / 2, 0.335, w, 0.116, Math.hypot(drop, 0.75), coat(roof).tint, pitch)
  k.box(x, y - 0.055, 0.66, w, 0.12, 0.1, dark)
  for (const side of [-1, 1]) k.box(x + side * (w / 2 - 0.15), y - 0.17, 0.28, 0.09, 0.105, 0.66, dark, -0.57)
}

export function chimney(k: Kit, x: number, z: number, base: number, top: number, paint = 'brick:#c98270') {
  k.box(x, (base + top) / 2, z, 0.87, top - base, 0.62, paint)
  k.box(x, top - 0.22, z, 0.97, 0.107, 0.7, paint)
  k.box(x, top, z, 1.04, 0.14, 0.74, 'stone:#aa9080')
  for (const s of [-1, 1]) k.cyl(x + 0.215 * s, top + 0.27, z, 0.106, 0.14, 0.45, '#94503a', 8)
}

// A shallow canted bay. Keep both cheeks and the sill inside the walker's
// stand-off from the mapped wall, even on the two-storey bays.
export function bay(k: Kit, x: number, width: number, base: number, top: number, finish: string, lights = 2) {
  const half = width / 2,
    mid = half - 0.55
  k.box(x, (top + base) / 2, 0.049, 2 * mid, top - base, 0.24, finish)
  for (const s of [-1, 1]) {
    k.at(x + s * (mid + 0.275), 0, 0.079, s * Math.atan2(0.18, 0.55), () => {
      k.box(0, (base + top) / 2, -0.079, 0.59, top - base, 0.158, finish)
      casement(k, 0, base + 0.065, 0.58, top - base - 0.13, 0.008, 1, 'top')
    })
  }
  casement(k, x, base + 0.065, 2 * mid, top - base - 0.13, 0.175, lights, 'top')
  for (const y of [base, top]) k.box(x, y, 0.085, width + 0.05, 0.14, 0.32, sill)
}

// The shallow side links meet on party walls. Keep the parapet off
// the join and allow the two flat roofs to finish at one level.
export function linkDoor(k: Kit, w: number) {
  k.box(w / 2, 1.16, 0.034, w - 0.41, 2.27, 0.114, '#444445')
  for (const s of [-1, 1]) {
    k.box(w / 2 + (s * (w - 0.51)) / 4, 1.14, 0.091, (w - 0.59) / 2, 2.12, 0.052, '#dedbd0')
    k.box(w / 2 + s * 0.105, 1.14, 0.14, 0.045, 0.18, 0.053, iron)
  }
  casement(k, w / 2, 1.73, w - 0.64, 0.37, 0.13, 4, 'plain')
  k.box(w / 2, 2.5, 0.041, w - 0.21, 0.18, 0.178, sill)
}

type Form = { eaves: number; roofRise: number; wall: string; roof: string }
// Expose the Kit finishes to the catalogue. The regional home painters
// also need the scan scale and brightness held in the original coats.
export function luardForm({ eaves, roofRise, wall, roof }: Form) {
  return { eaves, roofRise, wall: coat(wall).tint, roof: coat(roof).tint }
}

export function luardRoad(k: Kit, b: Feature, style: Form) {
  const { eaves, roofRise, wall: finish, roof: tiles } = style
  const crest = eaves + roofRise
  const points = b.points
  function point(i: number, y = eaves, inset = 0): Point {
    const start = Math.floor(i),
      t = i - start
    const [x, z] = points[start % points.length],
      [u, v] = points[(start + 1) % points.length]
    const depth = inset / Math.hypot(u - x, v - z)
    return [x + (u - x) * t + depth * (v - z), y, z + (v - z) * t - depth * (u - x)]
  }
  function wall(
    a: number,
    b: number,
    {
      h = eaves,
      from = -0.5,
      gable,
      gableFinish,
      pipe,
      finish: surface = finish,
      lower,
      windows = [],
      door,
      trim = dark,
      more,
    }: Section = {}
  ) {
    const [x, , z] = point(a),
      [u, , v] = point(b)
    const w = Math.hypot(u - x, v - z)
    k.at(x, 0, z, Math.atan2(z - v, u - x), () => {
      const upper = coat(surface),
        bottom = lower ? coat(lower[1]) : upper
      const tops: [number, number][] = [
        [0, h],
        [w, h],
      ]
      if (gable !== undefined) tops.splice(1, 0, [w / 2, gable])
      const holes: Hole[] = windows.map(([x, low, w, height, lights]) => ({
        kind: 'window',
        x,
        low,
        w,
        top: low + height,
        lights,
        deep: 0.115,
      }))
      if (door)
        holes.push({
          kind: 'door',
          x: door[0],
          w: 1.18,
          low: door[1] + 0.075,
          top: door[1] + 2.415,
          lights: 0,
          deep: 0.16,
        })
      paintWall(k, {
        w,
        base: from,
        tops,
        holes,
        paint: (y) => (lower && y < lower[0] ? bottom : gableFinish && y > h ? coat(gableFinish) : upper),
      })
      for (const [x, y, w, h, n, style = 'top'] of windows) {
        casement(k, x, y, w, h, -0.11, n, style === 'sash' ? 'plain' : style, ivory, Math.floor(a * 2))
        if (style === 'sash') k.box(x, y + h / 2, -0.062, w - 0.08, 0.062, 0.06, ivory)
        k.box(x, y - 0.03, 0.002, w + 0.18, 0.094, 0.25, sill)
      }
      if (door) entry(k, door[0], door[1] + 0.075, door[2])
      if (gable !== undefined) {
        for (const s of [-1, 1])
          k.box(
            w / 2 + (s * w) / 4,
            (gable + h) / 2,
            0.044,
            Math.hypot(w / 2, gable - h) + 0.21,
            0.17,
            0.24,
            trim,
            0,
            0,
            -s * Math.atan2(gable - h, w / 2)
          )
      } else {
        k.box(w / 2, h - 0.054, 0.047, w, 0.15, 0.16, trim)
        k.box(w / 2, h - 0.092, 0.135, w, 0.087, 0.083, iron)
      }
      if (pipe !== undefined) k.cyl(pipe, h / 2 - 0.255, 0.101, 0.053, 0.053, h + 0.27, iron, 7)
      more?.(w)
    })
    return [(x + u) / 2, gable ?? h, (z + v) / 2] as Point
  }
  type Vertex = number | Point
  const vertex = (v: Vertex) => (typeof v === 'number' ? point(v) : v)
  // Orient courses along the level eave or ridge. Splitting warped faces
  // here keeps both end walls on the actual corners of a skew footprint.
  function roof(...vertices: Vertex[]) {
    const pts = vertices.map(vertex)
    for (let i = 2; i < pts.length; i++) {
      const [a, b, c] = [pts[0], pts[i - 1], pts[i]]
      const u = b[0] - a[0],
        v = b[1] - a[1],
        w = b[2] - a[2]
      const dx = c[0] - a[0],
        dy = c[1] - a[1],
        dz = c[2] - a[2]
      const nx = v * dz - w * dy,
        ny = w * dx - u * dz,
        nz = u * dy - v * dx
      const length = Math.hypot(nx, ny, nz)
      if (length < 0.0001) continue
      const slope = Math.hypot(nx, nz)
      const alongX = slope ? nz / slope : 1,
        alongZ = slope ? -nx / slope : 0
      const tri = ny >= 0 ? [a, b, c] : [a, c, b]
      // Use the same texture origin across the long face of a roof.
      face(
        k,
        tri,
        coat(tiles),
        tri.map(([x, h, z]) => [
          (x - a[0]) * alongX + (z - a[2]) * alongZ,
          ((h - a[1]) * slope + ((x - a[0]) * alongZ - (z - a[2]) * alongX) * ny) / length,
        ])
      )
    }
  }
  function ridge(a: Vertex, b: Vertex) {
    const [x, y, z] = vertex(a),
      [u, h, v] = vertex(b)
    k.rod(x, y, z, u, h, v, 0.089, tiles.startsWith('slate') ? '#535154' : '#965642', 7)
  }
  return { point, wall, crest, roof, ridge }
}
