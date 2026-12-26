import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import {
  areaRails,
  felt,
  footOf,
  forecourt,
  gault,
  glass,
  iron,
  lead,
  paving,
  prism,
  tile,
} from '../regional/bridgeRow'
import { pitch, plate, rect, type Point } from '../regional/magdaleneRiver'
import { axes } from '../regional/quaysidePlan'
import { downpipe } from '../regional/quaysideParts'
import { rails } from '../regional/bridgeRowPlan'
import { along, strip } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// Bridge House, 13 and 14 Round Church Street: offices, a court house from 1978 and
// an art school from 2007. A yellow brick range faces the street, bronze floors
// step out over the lane and flat-roofed blocks stand behind Bridge Street.
// https://www.geograph.org.uk/photo/7906597
// https://www.geograph.org.uk/photo/5402987 (2017)
// https://www.geograph.org.uk/photo/5402985 (2017)
// https://www.geograph.org.uk/photo/5385848 (2017)
// https://www.geograph.org.uk/photo/6497196 (2017)
// Roof heights follow the lidar survey. The courts, the backs and the division
// between the blocks behind are estimates.
const yellow = 'stock:#e6e2c8',
  sunk = 'stock:#cdb98e',
  red = 'stock:#a8573f',
  render = 'matte:#ece4d4',
  brown = 'enamel:#3d2b25',
  umber = 'stock:#957c6c',
  bronze = 'metal:#5a5350'
const eaves = 8.8
const at = (s: number, h: number, d: number): Point => [s, h, -d]

function pane(k: Kit, a: Point, b: Point, c: Point, d: Point, tint: string) {
  k.tri(a, b, c, tint)
  k.tri(a, c, d, tint)
}

/** Brown metal lights in a row, nearly flush with the wall. */
function lights(k: Kit, x: number, y: number, w: number, h: number, n: number, z = 0) {
  k.box(x, y, z + 0.02, w, h, 0.05, brown)
  for (let i = 0; i < n; i++)
    k.box(x + ((i + 0.5) / n - 0.5) * (w - 0.08), y, z + 0.05, (w - 0.08) / n - 0.08, h - 0.16, 0.02, glass)
  k.box(x, y - h / 2 - 0.03, z + 0.06, w + 0.08, 0.05, 0.16, brown)
}

/** A brown window under a red segmental arch, with brick between them. */
function arched(
  k: Kit,
  x: number,
  sill: number,
  w: number,
  h: number,
  rise: number,
  glazed: boolean,
  n: number
) {
  const spring = sill + h,
    steps = 8
  const curve = (out: number) =>
    Array.from({ length: steps + 1 }, (_, i): Vec2 => {
      const t = 1 - (2 * i) / steps
      return [x + t * (w / 2 + out * 0.6), spring + (rise + out * 0.35) * (1 - t * t) + out * 0.65]
    })
  const [inner, outer] = [curve(0), curve(0.24)]
  for (let i = 0; i < steps; i++) plate(k, [inner[i], outer[i], outer[i + 1], inner[i + 1]], [], red, 0.02)
  if (glazed) plate(k, [[x - w / 2, spring - 0.01], [x + w / 2, spring - 0.01], ...inner], [], glass, 0.012)
  k.box(x, sill + h / 2, 0.01, w, h, 0.05, brown)
  for (let i = 0; i < n; i++)
    k.box(
      x + ((i + 0.5) / n - 0.5) * (w - 0.08),
      sill + h / 2,
      0.035,
      (w - 0.08) / n - 0.08,
      h - 0.14,
      0.02,
      glass
    )
  if (!glazed) k.box(x, sill + h / 2, 0.05, w - 0.1, 0.07, 0.03, brown)
  k.box(x, sill - 0.05, 0.06, w + 0.12, 0.09, 0.16, glazed ? red : brown)
}

const model: BuildingDetail = {
  id: 'w1288750541',
  name: 'Bridge House, 13 and 14 Round Church Street',
  view: [99.6, -522.9, 95.5, -526.3, 4.4],
  tenantUnverified: true,
  wall: yellow,
  roof: tile,
  eaves,
  mass(k: Kit, site) {
    const p = site.points
    if (p.length !== 26) return false
    const F = axes(p[9], p[10]),
      G = axes(p[11], p[12]),
      L = axes(p[12], p[13]),
      base = Math.min(...p.map((a, i) => footOf(k, site, a, p[(i + 1) % 26])))
    // Back lines of the street range, and the corners of the blocks behind.
    const depth = 7.2
    const b1 = p[8],
      b2 = F.map([F.w + 0.35, depth]),
      b3 = L.map([depth, 0]),
      B = axes(p[4], p[5]),
      // The street range paints its own walls.
      open = p.slice(8, 13)
    // Low links first, then the yards and the blocks that rise out of them.
    prism(k, p, base, 3.6, umber, felt, open)
    prism(k, [B.map([B.w, 4.8]), ...p.slice(6), B.map([-11.26, 4.8])], 3.55, 5.9, umber, felt, open)
    along(k, b3, p[13], (w) => plate(k, rect(0, base, w, 5.9), [], umber))
    // West block behind Bridge Street, thirteen metres high with a metal top storey.
    const west: Vec2[] = [
      [61.6, -536.2],
      [73.8, -519.6],
      [79.4, -523.9],
      [77.9, -530.6],
      [76, -541.5],
      [70.4, -545.2],
    ]
    prism(k, west, 5.9, 11.1, umber, felt)
    prism(
      k,
      west.map(([x, z]): Vec2 => [70.9 + (x - 70.9) * 0.985, -532.8 + (z + 532.8) * 0.985]),
      11.1,
      13.8,
      bronze,
      felt
    )
    west.forEach((a, i) =>
      along(k, a, west[(i + 1) % west.length], (w) => {
        for (const y of [7.6, 9.9, 12.5]) {
          const z = y > 11 ? -0.12 : 0
          k.box(w / 2, y, z + 0.02, w - 1.2, 0.95, 0.06, glass)
          for (let x = 0.6; x <= w - 0.55; x += (w - 1.2) / Math.max(1, Math.round((w - 1.2) / 1.2)))
            k.box(x, y, z + 0.06, 0.06, 0.95, 0.05, brown)
        }
        k.box(w / 2, 13.84, -0.16, w, 0.12, 0.2, bronze)
        for (const y of [14.35, 14.85]) k.rod(0, y, -0.5, w, y, -0.5, 0.02, 'metal:#b9bdbd', 5)
        for (let x = 0.2; x < w; x += 1.8) k.rod(x, 13.8, -0.5, x, 14.85, -0.5, 0.02, 'metal:#b9bdbd', 5)
      })
    )
    k.at(74.2, 0, -532.5, 1.02, () => {
      k.box(0, 14.6, 0, 9, 1.7, 3, bronze)
      k.box(0, 15.5, 0, 9.2, 0.1, 3.2, lead)
    })
    // North block over the lane.
    const lane = L.map([8.2, 0.02]),
      end = L.map([L.w - 0.5, 0.02])
    const north: Vec2[] = [lane, end, L.map([L.w - 0.5, 7.4]), L.map([19, 13.5]), L.map([8.2, 11.5])]
    prism(k, north, 5.9, 12.4, umber, felt)
    prism(k, north, 12.4, 16, umber, felt)
    // Bronze floors that step out one over another, with strip windows and raking soffits.
    along(k, p[12], p[13], (w) => {
      const l = 8.4,
        r = w - 7.5,
        mid = (l + r) / 2,
        run = r - l
      ;[4.1, 7.6, 11.1].forEach((y, i) => {
        const z = 0.16 + i * 0.4,
          low = y - 0.95
        for (const [u, v, h, g, tint] of [
          [z - 0.3, z, low, y, bronze],
          [z, z, y, y + 0.95, bronze],
        ] as const)
          pane(k, [l, h, u], [r, h, u], [r, g, v], [l, g, v], tint)
        k.box(mid, y + 1.62, z - 0.12, run, 1.34, 0.06, glass)
        for (let n = 0; n <= 12; n++) k.box(l + (n * run) / 12, y + 1.62, z - 0.07, 0.06, 1.34, 0.08, bronze)
        k.box(mid, y + 0.97, z - 0.06, run, 0.08, 0.2, bronze)
        k.box(mid, y + 2.36, z / 2, run, 0.16, z + 0.1, bronze)
        for (const x of [l, r]) k.box(x, y + 0.75, z / 2 - 0.05, 0.12, 3.3, z + 0.02, umber)
      })
      // Dark entrance bays to the car park below.
      for (let n = 0; n < 4; n++) k.box(l + 1.6 + n * 3.1, 1.45, 0.03, 2.5, 2.7, 0.05, '#23211f')
      // Return of the yellow range: small deep windows, one above another.
      for (const y of [2.1, 4.7, 7.1]) for (const x of [2.4, 5.2]) lights(k, x, y, 0.62, 1.05, 1)
      k.box(7.3, 3, 0.03, 0.2, 5.9, 0.08, umber)
    })
    forecourt(k, p[9], p[10], 0, 9.7, 1.3)
    forecourt(k, p[11], p[12], 0, 13.9, 0.9)
    forecourt(k, p[12], p[13], 0, 28.9, 3.2, 0, 'asphalt:#c6c1b7')
    // Street range: walls from the ground and a tile roof with its ridge along the street.
    const roofRidge = 11.4
    const [a, c, d, e] = [p[9], p[10], p[11], p[12]]
    for (const [m, n, tint] of [
      [a, c, yellow],
      [c, d, yellow],
      [d, e, yellow],
      [e, b3, yellow],
      [b3, b2, yellow],
      [b2, b1, yellow],
      [b1, a, yellow],
    ] as [Vec2, Vec2, string][])
      along(k, m, n, (w) => plate(k, rect(0, base, w, eaves), [], tint))
    const half = depth / 2,
      r0 = [(a[0] + b1[0]) / 2, (a[1] + b1[1]) / 2],
      r1 = F.map([F.w + 0.1, half]),
      r2 = L.map([half, 0])
    const y3 = (q: Vec2 | number[], h: number): Point => [q[0], h, q[1]]
    const over = (A: ReturnType<typeof axes>, s: number): Vec2 => A.map([s, -0.35])
    pitch(
      k,
      [y3(over(F, -0.05), eaves - 0.2), y3(over(F, F.w), eaves - 0.2), y3(r1, roofRidge), y3(r0, roofRidge)],
      tile
    )
    pitch(
      k,
      [y3(over(G, 0), eaves - 0.2), y3(over(G, G.w + 0.1), eaves - 0.2), y3(r2, roofRidge), y3(r1, roofRidge)],
      tile
    )
    pitch(k, [y3(over(F, F.w), eaves - 0.2), y3(over(G, 0), eaves - 0.2), y3(r1, roofRidge)], tile)
    pitch(k, [y3(r0, roofRidge), y3(r1, roofRidge), y3(b2, eaves), y3(b1, eaves)], tile)
    pitch(k, [y3(r1, roofRidge), y3(r2, roofRidge), y3(b3, eaves), y3(b2, eaves)], tile)
    along(k, e, b3, (w) =>
      plate(
        k,
        [
          [0, eaves],
          [w, eaves],
          [half, roofRidge],
        ],
        [],
        yellow
      )
    )
    along(k, b1, a, (w) =>
      plate(
        k,
        [
          [0, eaves],
          [w, eaves],
          [w / 2, roofRidge],
        ],
        [],
        yellow
      )
    )

    // Round Church Street, left part: render over brick, then the square oriel.
    along(k, a, c, (w) => {
      const foot = paving(k, site, a, c, 3),
        z = 0.02
      plate(k, rect(0, 2.95, w, eaves), [], render, 0.03)
      for (const x of [0.75, 2.15, 3.6]) {
        lights(k, x, foot + 1.62, 0.78, 1.5, 1, z)
        k.box(x, foot + 1.72, 0.09, 0.7, 0.05, 0.03, brown)
        k.box(x, foot + 0.8, 0.08, 0.98, 0.09, 0.18, 'stone:#b8ad98')
      }
      for (const y of [4.45, 7.15]) for (const x of [1.15, 3.15]) lights(k, x, y, 1.15, 1.45, 2, z)
      k.box(2.35, 2.95, 0.07, 4.7, 0.1, 0.12, brown)
      const l = 4.7,
        r = 7.9,
        out = 0.85,
        m = (l + r) / 2
      k.box(m, (3 + 8.95) / 2, out / 2, r - l, 5.95, out, render)
      for (const y of [4.95, 7.95]) {
        // Glass turns both corners.
        k.box(m, y, out / 2, r - l + 0.09, 1.4, out + 0.09, brown)
        for (let i = 0; i < 4; i++)
          k.box(l + ((i + 0.5) * (r - l)) / 4, y, out + 0.05, (r - l) / 4 - 0.1, 1.22, 0.02, glass)
        for (const x of [l - 0.05, r + 0.05]) k.box(x, y, out / 2 + 0.05, 0.02, 1.22, out - 0.2, glass)
        k.box(m, y - 0.73, out / 2, r - l + 0.16, 0.07, out + 0.18, brown)
      }
      k.box(m, 9.02, out / 2, r - l + 0.36, 0.16, out + 0.36, brown)
      k.box(m, 2.98, out / 2, r - l + 0.04, 0.07, out + 0.05, '#d8d0c0')
      // Entrance under it, in shadow, and the brick beside it.
      k.box(6.75, foot + 1.35, 0.03, 1.5, 2.75, 0.05, '#2a201c')
      for (const x of [6.1, 6.75, 7.4]) k.box(x, foot + 1.3, 0.07, 0.09, 2.6, 0.06, brown)
      k.box(6.75, foot + 2.2, 0.07, 1.4, 0.09, 0.06, brown)
      for (const x of [6.43, 7.07]) k.box(x, foot + 1.25, 0.055, 0.5, 1.75, 0.02, glass)
      k.box(6.75, foot + 0.04, 0.3, 1.7, 0.16, 0.6, red)
      // Bronze relief: a round knot of leaves.
      const x = 8.85,
        y = foot + 1.75
      k.cyl(x, y, 0.05, 0.56, 0.56, 0.1, '#4a332b', 20, Math.PI / 2)
      for (let i = 0; i < 9; i++) {
        const t = (i * Math.PI * 2) / 9
        k.box(
          x + 0.3 * Math.cos(t),
          y + 0.3 * Math.sin(t),
          0.11,
          0.16,
          0.42,
          0.06,
          i % 2 ? '#5b4035' : '#3c2923',
          0,
          0,
          t + 0.7
        )
      }
      k.ball(x, y, 0.11, 0.13, 0.13, 0.06, '#5b4035')
      k.box(8.85, 2.98, 0.2, 1.75, 0.16, 0.4, brown)
      strip(k, [8.05, 2.62, 0.12], [8.05, 2.9, 0.3], 0.1, 0.1, brown)
      downpipe(k, w - 0.1, foot, eaves - 0.15, iron, 0.12)
      k.box(w / 2, eaves - 0.14, 0.32, w + 0.1, 0.12, 0.14, iron)
      areaRails(k, rails[1].l, rails[1].r, rails[1].out, foot)
    })
    // Right part: yellow brick with red arches in two storeys.
    along(k, d, e, (w) => {
      const foot = paving(k, site, d, e, 5)
      k.at(0, 0, 0.02, 0, () => {
        arched(k, 0.95, foot + 0.95, 0.95, 1.75, 0.2, false, 1)
        arched(k, 0.95, 4.2, 0.95, 1.15, 0.22, true, 1)
        lights(k, 0.95, 7.55, 0.95, 1.25, 1)
        arched(k, 5.5, foot + 0.95, 1.65, 1.75, 0.62, false, 1)
        arched(k, 5.5, 4.45, 2.2, 0.75, 0.62, true, 2)
        lights(k, 5.5, 7.6, 1.7, 1.2, 2)
        for (const x of [2.7, 8.1]) {
          k.box(x, (base + 8.5) / 2, 0.02, 1.5, 8.5 - base, 0.14, yellow)
          k.box(x, 8.5, 0.03, 1.56, 0.1, 0.18, red)
        }
        k.box(5.4, foot + 0.4, 0.03, 3.8, 0.16, 0.08, red)
        // Side entrance with its little roof, a blank arch and the boxed window.
        const x = 9.9
        k.box(x, foot + 1.1, 0.02, 1.1, 2.2, 0.06, brown)
        k.box(x, foot + 1.2, 0.055, 0.78, 1.7, 0.02, glass)
        k.box(x, foot + 2.42, 0.4, 1.7, 0.1, 0.8, brown)
        k.box(x, foot + 2.5, 0.38, 1.6, 0.08, 0.7, lead)
        k.box(x, foot + 0.02, 0.2, 1.3, 0.12, 0.4, 'stone:#b8ad98')
        for (const s of [-0.75, 0.75]) k.box(x + 0.9 + s, 4.0, 0.0, 0.07, 1.2, 0.05, sunk)
        k.box(x + 0.9, 4.6, 0, 1.57, 0.08, 0.05, sunk)
        k.box(10.9, 6.75, 0.24, 1.3, 1.55, 0.5, brown)
        k.box(10.9, 6.8, 0.5, 1.1, 1.3, 0.02, glass)
        k.box(10.9, 6.8, 0.52, 0.05, 1.3, 0.03, brown)
        // White render strip at the corner of the lane.
        k.box(w - 1.2, (foot + 0.9 + 8.4) / 2, 0.01, 1.35, 7.5 - foot, 0.05, render)
        k.box(w - 1.2, foot + 0.86, 0.05, 1.5, 0.1, 0.16, 'stone:#a59c8c')
      })
      k.box(w / 2, eaves - 0.14, 0.32, w + 0.1, 0.12, 0.14, iron)
      downpipe(k, 1.75, foot, eaves - 0.15, iron, 0.14)
    })
    // Back slope of the old roofs of 10 to 12 Bridge Street, which runs onto this outline.
    const back = 2.9,
      split = 10
    for (const [l, r, h, low] of [
      [0, split, 9.1, 6.6],
      [split, B.w, 7.86, 5.6],
    ]) {
      along(k, p[4], p[5], () => {
        pitch(k, [at(l, h, 0), at(r, h, 0), at(r, low, back), at(l, low, back)], tile)
        k.at(0, 0, -back, Math.PI, () => plate(k, rect(-r, 3.5, -l, low), [], gault))
        for (const [x, turn] of [
          [l, -1],
          [r, 1],
        ])
          k.at(x, 0, 0, (turn * Math.PI) / 2, () =>
            plate(
              k,
              turn > 0
                ? [
                    [0, 3.5],
                    [back, 3.5],
                    [back, low],
                    [0, h],
                  ]
                : [
                    [-back, 3.5],
                    [0, 3.5],
                    [0, h],
                    [-back, low],
                  ],
              [],
              gault
            )
          )
      })
    }
    // Strip windows on the backs towards Jordan’s Yard.
    for (const i of [13, 16, 19, 21, 24])
      along(k, p[i], p[(i + 1) % 26], (w) => {
        for (const y of [1.9, 4.6]) {
          k.box(w / 2, y, 0.02, w - 1.4, 1.0, 0.06, glass)
          for (let n = 0; n <= Math.round(w - 1.4); n++)
            k.box(0.7 + (n * (w - 1.4)) / Math.round(w - 1.4), y, 0.06, 0.06, 1.0, 0.05, brown)
          k.box(w / 2, y - 0.54, 0.07, w - 1.2, 0.08, 0.16, 'stone:#9b9284')
        }
      })
    return true
  },
}
export default model
