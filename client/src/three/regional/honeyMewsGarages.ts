import type { Feature } from '../../geo'
import type { Kit } from '../kit'
import { coat } from './homeFinish'
import { crestOf, mews, range, ridges, roofs, slope, type P2, type V3 } from './honeyMews'

// The four garages on the north-east side of Honey Hill Mews. One has a slate roof between
// boarded gables and a dark green roller door. The others are low, with cream doors below
// weathered boards.
// Agent's photograph, looked at only: rightmove.co.uk/properties/159609680 (reduced
//   16 January 2026), view along the row from the south-east.
// Widths of doors and piers were read to about 0.2 m. The backs were not seen.
//
// The frame runs along the doors, with z towards the mews.
const yellow = coat('gault:#cdb98c').tint,
  slate = coat('slate:#7a7d7c').tint,
  green = '#2f4640',
  deep = '#24362f',
  cream = '#e3dcc0',
  weathered = ['#4d443c', '#574c42', '#463e37', '#5f5347'],
  felt = 'asphalt:#8f8c86'

function boards(k: Kit, x0: number, x1: number, y0: number, y1: number, z: number, tints: string[]) {
  const n = Math.max(1, Math.round((y1 - y0) / 0.15)),
    h = (y1 - y0) / n
  for (let i = 0; i < n; i++) k.box((x0 + x1) / 2, y0 + (i + 0.5) * h, z, x1 - x0, h + 0.01, 0.024, tints[(i * 3) % tints.length], -0.07)
}
/** Up-and-over or roller door with level ribs. */
function ribbed(k: Kit, x: number, w: number, y: number, top: number, z: number, tint: string, line: string, pitch: number) {
  k.box(x, (y + top) / 2, z - 0.02, w, top - y, 0.03, line)
  const n = Math.round((top - y) / pitch)
  for (let i = 0; i < n; i++) k.box(x, y + ((i + 0.5) * (top - y)) / n, z, w, (top - y) / n - 0.018, 0.03, tint)
}

export type Garage = {
  sea: number
  /** Width of the brick at each end of the front. */
  piers: [number, number]
  /** Doors by their middle and width. */
  doors: [x: number, w: number][]
  slated?: boolean
}
export function garage(k: Kit, site: Feature, { sea, piers: [left, right], doors, slated }: Garage) {
  mews(k, site, 3, sea, (s) => {
    const p = site.points.map(s.local),
      [b, c, d, a] = p,
      w = b[0]
    const floor = s.ground(w / 2, 0.2) + 0.01
    const eaves = slated ? 2.8 : 2.66
    const all = slated ? [range([a, b, c, d], [[eaves, 0.66], 'gable', [eaves, 0.66], 'gable'], 0.26, 0.1)] : []
    const top = (u: P2, v: P2) => (slated ? crestOf(all, u, v) : eaves)
    const z = -0.14
    // Brick ends beside a timber front
    for (const [u, v] of [
      [0, left],
      [w - right, w],
    ]) {
      if (v - u < 0.05) continue
      s.wall({ a: [u, 0], b: [v, 0], top: eaves, tint: yellow })
      const inner = u ? u : v
      s.wall(u ? { a: [inner, z - 0.1], b: [inner, 0], top: eaves, tint: yellow } : { a: [inner, 0], b: [inner, z - 0.1], top: eaves, tint: yellow })
    }
    s.wall({ a: c, b: d, top: top(c, d), tint: yellow })
    for (const [u, v] of [
      [b, c],
      [d, a],
    ] as [P2, P2][]) {
      if (!slated) {
        s.wall({ a: u, b: v, top: eaves, tint: yellow })
        continue
      }
      // Boards fill the gable over the brick
      s.wall({ a: u, b: v, top: eaves - 0.08, tint: yellow })
      s.wall({ a: u, b: v, from: eaves - 0.08, top: top(u, v), tint: '#3d3630' }, (long) => {
        const line = crestOf(all, u, v),
          peak = Math.max(...line.map(([, y]) => y))
        for (let y = eaves - 0.06, i = 0; y < peak - 0.12; y += 0.16, i++) {
          const inset = Math.max(0, (y + 0.16 - eaves) / 0.66)
          if (long - 2 * inset > 0.2) k.box(long / 2, y + 0.08, 0.018, long - 2 * inset, 0.17, 0.024, weathered[(i * 3) % 4], -0.08)
        }
      })
    }
    const head = floor + (slated ? 2.1 : 2.04),
      from = left,
      to = w - right
    if (slated) {
      boards(k, from, to, head, eaves, z, [green, '#2b413b'])
      // Cream boards with a small white window beside the roller door
      const edge = doors[0][0] - doors[0][1] / 2 - 0.09
      boards(k, from, edge - 0.09, floor - 0.1, head, z, ['#cfc8b4', '#c8c1ac'])
      const x = (from + edge - 0.09) / 2
      k.box(x, floor + 1.52, z + 0.02, 0.62, 0.78, 0.05, '#f1efe8')
      k.box(x, floor + 1.52, z + 0.045, 0.5, 0.66, 0.012, 'glass:#7d8a8f')
      k.box(x, floor + 1.52, z + 0.054, 0.03, 0.66, 0.014, '#f1efe8')
      for (const t of [-0.11, 0.11]) k.box(x, floor + 1.52 + t, z + 0.053, 0.5, 0.026, 0.014, '#f1efe8')
      for (const t of [edge, to - 0.06]) k.box(t, (floor + head) / 2, z + 0.03, 0.16, head - floor + 0.1, 0.14, green)
    } else {
      boards(k, from, to, head, eaves - 0.04, z + 0.02, weathered)
      k.box(w / 2, eaves + 0.03, 0.02, w + 0.04, 0.12, 0.06, '#3f3a36')
      const at = [from, ...doors.flatMap(([x, wide]) => [x - wide / 2, x + wide / 2]), to]
      for (let i = 0; i < at.length; i += 2)
        if (at[i + 1] - at[i] > 0.02) k.box((at[i] + at[i + 1]) / 2, (floor + head) / 2 - 0.1, z, at[i + 1] - at[i], head - floor + 0.2, 0.1, '#3a332d')
      const roof = [a, b, c, d].map(([x, y]): V3 => [x, eaves + 0.02, y])
      slope(k, roof, felt)
      for (const [u, v] of [
        [b, c],
        [c, d],
        [d, a],
      ])
        k.rod(u[0], eaves + 0.03, u[1], v[0], eaves + 0.03, v[1], 0.05, '#3f3a36', 4)
    }
    for (const [x, wide] of doors) {
      ribbed(k, x, wide, floor, head, z - 0.03, slated ? green : cream, slated ? deep : '#a59d84', slated ? 0.1 : 0.17)
      k.box(x, floor + 0.95, z + 0.005, 0.12, 0.05, 0.04, slated ? '#9fa3a0' : '#4b4a45')
    }
    if (slated) {
      roofs(k, all, slate, '#3a4a45')
      const ridge = (a[1] + b[1] + c[1] + d[1]) / 4
      ridges(k, all, [[[0, ridge], [w, ridge]]], 'slate:#8a8b88')
      const tilt = Math.atan(0.66)
      for (const x of [1.5, 3.1]) {
        const v = -2.1,
          y = eaves - v * 0.66
        k.box(x, y + 0.05, v, 0.94, 0.09, 1.3, '#3c4043', tilt)
        k.box(x, y + 0.075, v, 0.78, 0.09, 1.12, 'glass:#97a6ae', tilt)
      }
      // Old chimney pots stand beside the pier
      for (const [x, h, r] of [
        [0.62, 0.78, 0.15],
        [0.98, 0.66, 0.14],
        [0.3, 0.6, 0.13],
      ]) {
        k.cyl(x, floor + h / 2, 0.2, r * 0.8, r, h, 'brick:#a5634a', 12)
        k.cyl(x, floor + h, 0.2, r, r * 0.95, 0.08, 'brick:#a5634a', 12)
        k.ball(x, floor + h + 0.12, 0.2, 0.16, 0.14, 0.16, 'foliage:#5f7b3c')
      }
    }
  })
}
