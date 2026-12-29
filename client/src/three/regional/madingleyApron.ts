import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import type { Place } from './placePainters'
import { pave, type P3 } from './placeParts'
import { officePoint } from './places/plans/madingleyParkRide'
import { roadFinish } from './roadFinish'
import { strip } from './ruralParts'

// Anthony Parkes, 1 October 2022, https://www.geograph.org.uk/photo/7300153
// Looking along w32943257. Estimate both curves from the feet of the red
// frames and the paving courses. The two ends return to the mapped paths.
// Metres along the office, then out to the block band and to the bus lane.
const sweep: [s: number, blocks: number, kerb: number][] = [
  [-3.74, 3.72, 6.36],
  [-2, 3.17, 5.42],
  [-1, 2.83, 5.04],
  [0, 2.54, 4.78],
  [1.47, 2.28, 4.47],
  [3.2, 2.17, 4.18],
  [5, 2.1, 3.96],
  [6.71, 2.08, 3.82],
  [9.2, 2.08, 3.75],
  [11.2, 2.08, 3.79],
  [13.3, 2.08, 3.9],
  [15, 2.08, 4.04],
  [17, 2.18, 4.3],
  [19.2, 2.54, 4.76],
  [19.36, 2.58, 4.8],
]
const road = -0.021
const lip = sweep.map(([s, , r]) => officePoint(s, r))
// A narrow, darker strip of worn asphalt against the stone. Taper it away
// at the ramps so the two ends still meet the original turning loop.
const gutter = sweep.map(([s, , r], i) =>
  i === 0 || i === sweep.length - 1 ? lip[i] : officePoint(s, r + 0.09)
)
const start = officePoint(sweep[0][0], 0),
  finish = officePoint(sweep.at(-1)![0], 0)
const corner: Vec2 = [-2278.237, -1186.772]
const turn: Vec2 = [-2299.98, -1198.49]
const xz = ([x, , z]: P3): Vec2 => [x, z]

// Keep the outside of the loop at its original mitres. On the inside the
// asphalt and the footway share every point of the swept kerb.
export const approachRibbon: NonNullable<Place['ribbon']> = (k, f, i, section) => {
  const { point, half } = section
  const end = (t: number, side: number) => xz(point(t, side * half, road))
  const surface = roadFinish(f, false, i)
  if (f.id === 'w388418489') {
    if (i >= 4) return strip(k, section, -half, half, surface, road)
    const cuts = [lip.length - 1, 10, 7, 4, 0]
    const from = cuts[i + 1],
      to = cuts[i] + 1
    const edge = gutter.slice(from, to)
    // The first and last points of the lip already belong to the gutter.
    const stones = lip.slice(Math.max(1, from), Math.min(lip.length - 1, to))
    pave(k, [...edge, ...stones.reverse()], road, 'asphalt:#827971')
    if (i === 0) edge.push(turn, end(0, -1))
    if (i === 3) edge.unshift(end(1, -1))
    return pave(k, [end(0, 1), end(1, 1), ...edge], road, surface)
  }

  // w349911338 runs through the apron. Rejoin its two arms, cutting back
  // around the square end of w502868519 at the north-west corner.
  if (i < 7 || i > 10) return strip(k, section, -half, half, surface, road)
  if (i === 7) {
    strip(k, section, -half, half, surface, road, 0, 0.25)
    pave(k, [end(0.25, 1), corner, start, lip[0], end(0.25, -1)], road, surface)
  }
  if (i === 10)
    pave(
      k,
      [
        finish,
        [-2299.964, -1200.13],
        [-2299.98, -1199.285],
        [-2301.62, -1199.315],
        [-2301.606, -1200.09],
        end(1, 1),
        end(1, -1),
        turn,
        lip.at(-1)!,
      ],
      road,
      surface
    )
}

export function madingleyApron(k: Kit) {
  // The original herringbone island now ends on the office line.
  const backing = -0.026
  pave(
    k,
    [
      finish,
      [-2285.9, -1218.8],
      [-2283.2, -1229.8],
      [-2273, -1228.8],
      [-2263.1, -1221.6],
      [-2259, -1210.9],
      [-2259.8, -1199.9],
      [-2265.3, -1190.3],
      corner,
      start,
    ],
    backing,
    'herringbone:#bea996'
  )

  terrain(k, () => {
    // Fall to the flush footways at either end. Keep the platform at the
    // walker's ground level through the waiting area and both canopies.
    const rows = sweep.map(([s, blocks, kerb], i) => {
      const y = i === 0 || i === sweep.length - 1 ? road : 0
      const at = (r: number, h = y): P3 => {
        const [x, z] = officePoint(s, r)
        return [x, h, z]
      }
      return { s, blocks, kerb, y, at }
    })
    let distance = 0
    for (let i = 1; i < rows.length; i++) {
      const a = rows[i - 1],
        b = rows[i]
      const next = distance + Math.hypot(b.s - a.s, b.kerb - a.kerb)
      function band(left: number, right: number, farLeft: number, farRight: number, tint: string, uv: Vec2[]) {
        const p = a.at(left),
          q = b.at(farLeft),
          r = b.at(farRight),
          t = a.at(right)
        k.tri(p, q, r, tint, [uv[0], uv[1], uv[2]])
        k.tri(p, r, t, tint, [uv[0], uv[2], uv[3]])
      }
      // Allow about 800 x 600 mm for the slabs running along the glass.
      // The first joint in the 1.74 m scan lies 21 mm inside the edge.
      band(0, a.blocks - 0.09, 0, b.blocks - 0.09, 'pavement:#9c9d9f', [
        [a.s * 0.75, -0.021],
        [b.s * 0.75, -0.021],
        [b.s * 0.75, (b.blocks - 0.09) * 0.96 - 0.021],
        [a.s * 0.75, (a.blocks - 0.09) * 0.96 - 0.021],
      ])
      band(a.blocks - 0.09, a.blocks, b.blocks - 0.09, b.blocks, 'stone:#98aacf', [
        [a.s, 0.2],
        [b.s, 0.2],
        [b.s, 0.29],
        [a.s, 0.29],
      ])
      // About twelve courses across the 1.9 m foreground. Lay the neutral
      // 450 mm flags as staggered 160 mm blocks averaging 320 mm long.
      band(a.blocks, a.kerb - 0.14, b.blocks, b.kerb - 0.14, 'flags:#838281', [
        [distance * 1.875, (a.kerb - 0.14 - a.blocks) * 2.8],
        [next * 1.875, (b.kerb - 0.14 - b.blocks) * 2.8],
        [next * 1.875, 0],
        [distance * 1.875, 0],
      ])
      band(a.kerb - 0.14, a.kerb, b.kerb - 0.14, b.kerb, 'stone:#b6cdfd', [
        [distance, 0.34 + a.y],
        [next, 0.34 + b.y],
        [next, 0.2 + b.y],
        [distance, 0.2 + a.y],
      ])
      k.groundWall(a.at(a.kerb, road), a.at(a.kerb), b.at(b.kerb), b.at(b.kerb, road), 'stone:#9096a0', [
        distance,
        next,
        0.2,
      ])
      k.groundWall(b.at(0, backing), b.at(0), a.at(0), a.at(0, backing), 'stone:#868582')
      distance = next
    }
  })
}
