import { ShapeUtils, Vector2 } from 'three'
import { rng } from '../../art/pixel'
import type { Feature, Vec2 } from '../../geo'
import type { Kit } from '../kit'

const market = 'w501347148'
const corner = new Vector2(-2028.3, -1576.6)

// Closed areas only. The Ridgeway, busway and the individual approaches
// through these polygons retain their own surfaces above the paving.
const squares = new Map<string, [string, number, number]>([
  ['w501347129', ['aggregate:#dfc3a0', 22.5, 2.9]],
  ['w501347137', ['pavers:#d2c2ad', 58.2, -1.5]],
  [market, ['flags:#b5bfba', 38.8, -1.9]],
])

export function isEddingtonSquare({ id, tags, points }: Feature) {
  const end = points[points.length - 1]
  return (
    squares.has(id) &&
    tags.highway === 'pedestrian' &&
    points.length > 3 &&
    end[0] === points[0][0] &&
    end[1] === points[0][1]
  )
}

type Paving = Pick<Kit, 'tri'> & Partial<Pick<Kit, 'later'>>
const level = -0.034

// Keith Edkins, 9 September 2017, looking west from Eddington Avenue.
// https://www.geograph.org.uk/photo/5530848
// Estimate the mixed grey and ochre courses around the eastern seats.
// Measure east and north from the mapped supermarket corner.
function marketEntrance(k: Paving, along: Vector2, across: Vector2) {
  // The distant triangle collector keeps the whole field in one tint.
  if (!k.later) return []
  const west = -11,
    east = 14,
    south = 0.25,
    north = 13.25
  const at = (s: number, t: number) => corner.clone().addScaledVector(along, s).addScaledVector(across, -t)
  const point = (s: number, t: number): [number, number, number] => {
    const p = at(s, t)
    return [p.x, level, p.y]
  }
  k.later(function* () {
    const random = rng(501347148)
    // Use the first 450 mm course of dressFlags. Its three joint positions
    // are fixed. Stagger the origin and vary the scale on each run so a
    // change of colour always lands on a joint. Merge consecutive greys.
    const widths = [0.25, 0.3, 0.1, 0.2, 0.3, 0.15]
    const seams = [0, 0.61, 1.06, 1.8]
    let t = south
    for (let row = 0; t < north - 0.001; row++) {
      const width = widths[row % widths.length]
      const pitch = width < 0.2 ? 2.1 : 1.12 + random(0.23)
      const start = random(200)
      const end = start + (east - west) * pitch
      const grey = width < 0.2 ? 'flags:#a1afae' : 'flags:#afbbb9'
      let from = start
      function run(to: number, tint: string) {
        if (to <= from) return
        const left = west + (from - start) / pitch,
          right = west + (to - start) / pitch
        const a = point(left, t),
          b = point(right, t),
          c = point(right, t + width),
          d = point(left, t + width)
        k.tri(a, b, c, tint, [
          [from, 0],
          [to, 0],
          [to, 0.45],
        ])
        k.tri(a, c, d, tint, [
          [from, 0],
          [to, 0.45],
          [from, 0.45],
        ])
        from = to
      }
      for (let u = 1.8 * Math.floor(start / 1.8); u < end; u += 1.8) {
        if (random() > (width < 0.2 ? 0.14 : 0.6)) continue
        const i = Math.floor(random(3))
        // Avoid slivers that are too small for the foot contact index.
        if (u + seams[i] < start + 0.45 || u + seams[i + 1] > end - 0.45) continue
        run(u + seams[i], grey)
        run(u + seams[i + 1], random() < 0.5 ? 'flags:#d8c195' : 'flags:#d5ccb0')
      }
      run(end, grey)
      t += width
      if ((row + 1) % widths.length === 0) yield
    }
  })
  return [[at(west, south), at(east, south), at(east, north), at(west, north)]]
}

// Lay courses parallel to the hall, hotel and supermarket respectively.
export function paveEddingtonSquare(k: Paving, f: Feature) {
  const [finish, x, z] = squares.get(f.id)!
  const along = new Vector2(x, z).normalize()
  const across = new Vector2(-along.y, along.x)
  const ring = f.points.slice(0, -1).map((p) => new Vector2(...p))
  const holes = f.id === market ? marketEntrance(k, along, across) : []
  const vertices = ring.concat(...holes)
  const uv = vertices.map(
    (p): Vec2 => [
      p.dot(along) * 1.3,
      f.id === market ? (corner.dot(across) - p.dot(across)) * 1.8 : -p.dot(across) * 1.3,
    ]
  )
  const points = vertices.map(({ x, y }): [number, number, number] => [x, level, y])
  for (const [a, b, c] of ShapeUtils.triangulateShape(ring, holes))
    k.tri(points[a], points[c], points[b], finish, [uv[a], uv[c], uv[b]])
}

// The two MUMA buildings share a buff stock, a continuous band of
// vertical brickwork and brushed stainless steel window surrounds.
// https://www.brick.org.uk/brick-bulletin/storeys-field
export const stock = 'stock:#e7d8bd'
export const satin = 'metal:#dadad3'
export const oak = '#a76d43'

export function soldierBand(k: Kit, w: number, h: number) {
  k.box(0, h - 0.89, 0.01, 1.76, w, 0.052, 'stock:#ded1b7', 0, 0, Math.PI / 2)
  k.box(0, h - 1.8, 0.024, w, 0.09, 0.064, 'stock:#cbb89b')
  k.box(0, h, -0.034, w + 0.06, 0.062, 0.21, satin)
  k.box(0, 0.104, 0.01, w, 0.246, 0.055, 'stock:#bdad96')
}

export function glazing(k: Kit, x: number, y: number, w: number, h: number, n: number) {
  k.box(x, y, 0.063, w, h, 0.129, satin)
  k.box(x, y, 0.139, w - 0.2, h - 0.2, 0.037, 'glass:#547687')
  for (let i = 1; i < n; i++) k.box(x + w * (i / n - 0.5), y, 0.16, 0.052, h - 0.13, 0.061, satin)
}

export function roundWindow(k: Kit, x: number, y: number, r: number) {
  const turn = Math.PI / 2
  k.cyl(x, y, 0.041, r + 0.195, r + 0.195, 0.09, 'stock:#baa889', 32, turn)
  k.cyl(x, y, 0.089, r, r, 0.087, satin, 32, turn)
  k.cyl(x, y, 0.134, r - 0.11, r - 0.11, 0.033, 'glass:#415f6a', 32, turn)
}
