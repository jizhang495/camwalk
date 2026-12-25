import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import { terrain, type Kit } from '../kit'
import { stands } from '../regional/hawkingSetting'
import { ashlar, mitre, off, side, sweep, type Side } from '../regional/hawkingShell'
import { dark, dressed, frame, jambs, lowest, plinth, sill, stones } from '../regional/hawkingWindows'
import { front, pane, quad, type Point } from '../regional/sidgwickFronts'
import { hoops } from '../regional/sidgwickFurniture'
import { lay } from '../regional/sidgwickPrecinct'
import { walkHeight } from '../walkHeight'
import type { BuildingDetail } from './types'

// Porters’ lodge beside the main drive of Harvey Court. An estimate. The
// college map names and places it and the 2022 surface gives a shallow roof
// from 5.9 m at the eaves to 6.9 m in the middle. The only photograph, of 29
// September 2006, has no more than one corner of dark, far projecting eaves.
// Walls and openings are borrowed from the Stephen Hawking Building next door.
// https://www.cai.cam.ac.uk/discover/visiting-caius/harvey-court-site-map
// https://cambridge2000.com/cambridge2000/html/2006/P92917571.html
const sheet = 'metal:#8d989d',
  seam = 'metal:#a3adb1',
  under = 'metal:#4a5358',
  glass = 'glass:#46585c',
  dim = 'glass:#3a4b4c'
const wallTop = 4.4,
  eaves = 5.75,
  peak = 6.75,
  overhang = 0.85

type Cut = { x: number; w: number; y: number; top: number; door?: true }
const cuts: Cut[][] = [
  // South, east, north and west, from the left seen from outside.
  [{ x: 1.1, w: 1.5, y: 0.95, top: 2.6 }],
  [{ x: 1.5, w: 2.8, y: lowest, top: 2.75, door: true }],
  [
    { x: 0.9, w: 1.5, y: 0.95, top: 2.6 },
    { x: 4.1, w: 1.5, y: 0.95, top: 2.6 },
  ],
  [{ x: 2.3, w: 0.9, y: 0.95, top: 2.6 }],
]

function opening(k: Kit, { x, w, y, top, door }: Cut, floor: number) {
  k.at(x, 0, 0, 0, () => {
    const z = -0.3
    jambs(k, w, y, top, 0.36, false)
    quad(k, [0, top, 0], [0, top, -0.36], [w, top, -0.36], [w, top, 0], dressed)
    pane(k, 0, y, z, w, top - y, door ? glass : dim)
    const low = door ? floor : y
    for (const u of door ? [0.04, w * 0.27, w * 0.63, w - 0.04] : [0.04, w * 0.6, w - 0.04])
      k.box(u, (low + top) / 2, z + 0.03, 0.07, top - low, 0.09, frame)
    for (const v of [low + 0.05, top - 0.04, door ? floor + 2.15 : top - 0.55])
      k.box(w / 2, v, z + 0.03, w, 0.08, 0.09, frame)
    if (!door) {
      k.box(w / 2, y - 0.045, -0.1, w + 0.06, 0.09, 0.42, sill)
      return
    }
    k.box(w / 2, floor - 0.2, -0.12, w, 0.4, 0.4, plinth)
    k.rod(w * 0.58, floor + 0.75, z + 0.14, w * 0.58, floor + 1.5, z + 0.14, 0.017, 'metal:#c3c7c8', 6)
    // Flat steel canopy.
    k.box(w / 2, top + 0.13, 0.5, w + 0.5, 0.1, 1.05, dark)
  })
}

const model: BuildingDetail = {
  id: 'w137040675',
  name: 'Gonville & Caius · West Road Lodge',
  // The same place as the entrance in riverCollegeStops.ts, which other buildings share.
  view: [-490.8, 131.13, -500.3, 142.02, 3.4227],
  wall: stones[0],
  roof: sheet,
  mass(k, b) {
    const p = b.points,
      level = foundationLevel(b)
    const sides: Side[] = p.map((a, i) =>
      side(
        [a, p[(i + 1) % 4]],
        cuts[i].flatMap(({ x, w }) => [x, x + w]),
        0.95
      )
    )
    mitre(sides)
    sides.forEach((s, i) => {
      const holes = cuts[i].map(({ x, w, y, top }) => ({ from: x, to: x + w, low: y, high: top }))
      ashlar(k, s.corners, holes, lowest, wallTop, 14, stones)
      front(k, s.at(0), s.at(s.length), (w) => {
        for (const c of cuts[i]) {
          const at = s.at(c.x + c.w / 2, 0.6)
          opening(k, c, k.scope === 'building' ? 0 : Math.max(-0.32, walkHeight(...at) - level))
        }
        // A band of glass keeps the roof clear of the stone.
        const z = -0.25,
          h = eaves - wallTop,
          n = Math.round(w / 1.1)
        for (let j = 0; j < n; j++) pane(k, (w * j) / n, wallTop, z, w / n, h, j % 3 ? glass : dim)
        for (let j = 0; j <= n; j++)
          k.box(
            Math.min(w - 0.28, Math.max(0.28, (w * j) / n)),
            wallTop + h / 2,
            z + 0.03,
            0.06,
            h,
            0.09,
            frame
          )
      })
      sweep(
        k,
        s.corners,
        [
          [0, wallTop - 0.02],
          [0.05, wallTop],
          [0.05, wallTop + 0.14],
          [-0.3, wallTop + 0.16],
        ],
        sill
      )
      sweep(
        k,
        s.corners,
        [
          [-0.3, eaves],
          [overhang - 0.1, eaves],
          [overhang, eaves + 0.1],
          [overhang, eaves + 0.24],
        ],
        under
      )
      // One slope of the shallow pyramid.
      const a = off(s.corners[0], overhang, eaves + 0.24),
        c = off(s.corners[s.corners.length - 1], overhang, eaves + 0.24)
      const mid: Vec2 = [0, 1].map((n) => p.reduce((sum, q) => sum + q[n], 0) / 4) as Vec2
      const top: Point = [mid[0], peak, mid[1]]
      k.tri(a, c, top, sheet)
      k.rod(...a, ...top, 0.04, seam, 6)
      for (let j = 1; j < 14; j++) {
        // Seams climb square to the eaves until they meet the hip.
        const t = j / 14,
          q = Math.min(t, 1 - t) * 2
        const foot: Point = [a[0] + (c[0] - a[0]) * t, a[1] + 0.01, a[2] + (c[2] - a[2]) * t]
        const m: Point = [(a[0] + c[0]) / 2, a[1], (a[2] + c[2]) / 2]
        const head: Point = [
          foot[0] + (top[0] - m[0]) * q,
          a[1] + (peak - a[1]) * q + 0.01,
          foot[2] + (top[2] - m[2]) * q,
        ]
        k.rod(...foot, ...head, 0.018, seam, 4)
      }
      k.rod(...a, ...c, 0.05, seam, 6)
    })
    if (k.scope === 'building') return true
    hoops(k, ...stands, [1, 2, 0, 1, 1])
    // Flags from the door to the edge of the drive.
    const east = sides[1],
      [{ x, w }] = cuts[1],
      drive = -494.3
    const [from, to] = [east.at(x), east.at(x + w)],
      [u, v] = east.outward(x)
    const reach = ([p, q]: Vec2): Vec2 => [drive, q + ((drive - p) / u) * v]
    terrain(k, () => lay(k, { y: -0.012, finish: 'york:#cfc2ab', ring: [from, reach(from), reach(to), to] }))
    return true
  },
}
export default model
