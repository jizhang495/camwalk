import type { Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { front, gauged, halfRound, lining, planes, roundRing, sides } from '../regional/bridgeLaneParts'
import { plate, type Point } from '../regional/magdaleneRiver'
import { gilt, rect } from '../regional/mitreParts'
import { ink } from '../regional/portugalRow'
import { axes } from '../regional/quaysidePlan'
import { downpipe, outline } from '../regional/quaysideParts'
import { along, strip } from '../regional/wallFrame'
import { walkHeight } from '../walkHeight'
import { sashWindow } from './sashWindow'
import type { BuildingDetail } from './types'

// The white range in Blackmoor Head Yard: painted brick with red arches and
// verges, green louvred shutters and a tall round-headed cart opening, now glazed.
// https://www.geograph.org.uk/photo/8005709 (28 March 2025)
// https://www.geograph.org.uk/photo/7661764 (30 November 2023)
// https://www.geograph.org.uk/photo/6224564 (30 July 2019)
// Only the words over the restaurant door can be read, so the other boards stay
// blank. The left end of the front, the rear and the far gable are estimates.
const white = 'paintedStock:#f1efe9',
  tile = 'slate:#93796a',
  red = 'brick:#c4806a',
  green = 'matte:#2f6146',
  eaves = 5.1,
  ridge = 7.5

/** Louvred leaves on both sides of a window. */
function leaves(k: Kit, x: number, sill: number, w: number, h: number) {
  const each = w * 0.46
  for (const s of sides) {
    const u = x + s * (w / 2 + each / 2 + 0.05)
    k.box(u, sill + h / 2, 0.03, each, h, 0.03, green)
    for (const t of sides) k.box(u + t * (each / 2 - 0.03), sill + h / 2, 0.05, 0.06, h, 0.045, green)
    for (const y of [0.04, h / 2, h - 0.04]) k.box(u, sill + y, 0.05, each, 0.07, 0.045, green)
    const n = Math.round(h / 0.075)
    for (let i = 1; i < n; i++)
      k.box(u, sill + (i * h) / n, 0.055, each - 0.12, 0.055, 0.012, 'matte:#387353', 0.6)
  }
}

const model: BuildingDetail = {
  id: 'w217907764',
  name: 'Blackmoor Head Yard Range',
  view: [65.6, -555.4, 77, -559.4, 3.6],
  wall: white,
  roof: tile,
  eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 4) return false
    const inStreet = k.scope !== 'building',
      base = inStreet ? -0.5 : -0.12,
      F = axes(p[2], p[3]),
      w = F.w,
      deep = 5.97,
      mid = deep / 2,
      level = foundationLevel(site)
    const pt = (s: number, h: number, d: number): Point => {
      const [x, z] = F.map([s, d])
      return [x, h, z]
    }
    const wall = (a: Vec2, b: Vec2, draw: (v: number) => void) => along(k, F.map(a), F.map(b), draw)
    wall([0, 0], [w, 0], () => {
      const g = inStreet ? walkHeight(...F.map([w / 2, -0.4])) - level : 0
      const windows = [
        { x: 13.1, sill: 3.35, w: 0.85, h: 1.2, arch: 0.1, green: true },
        { x: 11, sill: 3.35, w: 0.85, h: 1.2, arch: 0.1, green: true },
        { x: 11, sill: g + 0.75, w: 0.9, h: 1.4, arch: 0.1, green: true },
        { x: 4.7, sill: 3.4, w: 0.7, h: 1.05, arch: 0.09, green: true },
        { x: 1.9, sill: 3.4, w: 0.7, h: 1.05, arch: 0.09, green: false },
        { x: 4.7, sill: g + 1, w: 0.75, h: 1.05, arch: 0.09, green: false },
      ]
      const cart = roundRing(8, g, 2.2, 2.95),
        doors = [13.15, 2.4].map((x) => rect(x - 0.45, g, x + 0.45, g + 2.05))
      plate(k, rect(0, base, w, eaves), [...windows.map(outline), cart, ...doors], white)
      for (const o of windows) {
        lining(k, outline(o), 0, -0.12, white)
        gauged(k, o, red, 0.24)
        const h = o.h - o.arch
        sashWindow(k, o.x, o.sill + h / 2, -0.12, o.w, h, 2, '#eeece5')
        plate(k, outline({ ...o, sill: o.sill + h - 0.01, h: o.arch + 0.01 }), [], '#eeece5', -0.07)
        k.box(o.x, o.sill - 0.04, 0.03, o.w + 0.16, 0.08, 0.18, red)
        if (o.green) leaves(k, o.x, o.sill, o.w, h)
      }
      // The cart opening under two rings of red brick.
      lining(k, cart, 0, -0.2, red)
      halfRound(k, 8, 2.95, 1.1, 0.3, red)
      for (const s of sides) k.box(8 + s * 1.2, (g + 2.95) / 2, 0.006, 0.2, 2.95 - g, 0.02, red)
      plate(k, cart, [], 'glass:#4a5662', -0.17)
      for (const u of [-1.06, -0.55, 0, 0.55, 1.06]) {
        const high = 2.95 + Math.sqrt(Math.max(0, 1.21 - u * u)) - 0.03
        k.box(8 + u, (g + high) / 2, -0.14, 0.07, high - g, 0.08, '#eeece5')
      }
      for (const y of [g + 0.12, g + 2.1, 2.95])
        k.box(8, y, -0.135, 2.16, y > g + 1 ? 0.08 : 0.24, 0.08, '#eeece5')
      // White doors, the right one with a green board above.
      for (const [i, x] of [13.15, 2.4].entries()) {
        lining(k, doors[i], 0, -0.1, white)
        k.box(x, g + 1.02, -0.09, 0.9, 2.05, 0.05, '#e9e8e4')
        for (const s of sides)
          for (const [y, h] of [
            [0.5, 0.65],
            [1.4, 0.85],
          ])
            k.box(x + s * 0.2, g + y, -0.06, 0.3, h, 0.02, '#dcdad4')
        k.box(x + 0.34, g + 1.02, -0.04, 0.05, 0.16, 0.05, 'metal:#a7a9a8')
        k.box(x, g + 0.03, 0.08, 1.05, 0.1, 0.3, 'stone:#a49d8e')
      }
      k.box(13.15, g + 2.38, 0.03, 1.05, 0.42, 0.04, green)
      k.sign(13.15, g + 2.38, 0.053, 0.98, 0.36, 'RESTAURANT ENTRANCE', '#2f6146', gilt, 0, {
        border: false,
        pixelsPerMetre: 500,
      })
      // Menu case, blank hanging board, lamps and the cooler on its bracket.
      k.box(14.1, g + 1.55, 0.06, 0.42, 0.62, 0.09, '#eceae4')
      k.box(14.1, g + 2.1, 0.03, 0.5, 0.34, 0.04, green)
      k.rod(9.55, 4.5, 0, 9.55, 4.5, 0.95, 0.018, ink, 5)
      k.box(9.55, 4.03, 0.55, 0.04, 0.85, 0.7, green)
      k.box(9.55, 4.03, 0.55, 0.05, 0.5, 0.42, 'matte:#467a5b')
      k.box(9.72, 3.05, 0.24, 0.85, 0.62, 0.34, '#dfddd6')
      k.cyl(9.6, 3.05, 0.42, 0.24, 0.24, 0.02, '#6d7072', 16, Math.PI / 2)
      for (const x of [12.05, 14.3]) k.box(x, 4.86, 0.12, 0.16, 0.12, 0.2, '#2c2f30')
      downpipe(k, 6.3, g, eaves, ink)
      k.box(w / 2, eaves + 0.01, 0.13, w, 0.1, 0.14, ink)
      k.box(w / 2, eaves - 0.14, 0.01, w, 0.2, 0.05, red)
    })
    // White gable over the lock-ups and the far gable, with red brick verges.
    for (const s of [w, 0])
      wall(s ? [w, 0] : [0, deep], s ? [w, deep] : [0, 0], (v) => {
        plate(
          k,
          [
            [0, base],
            [v, base],
            [v, eaves],
            [v / 2, ridge],
            [0, eaves],
          ],
          [],
          white
        )
        for (const t of sides)
          k.at(v / 2 + (t * v) / 4, (eaves + ridge) / 2 - 0.13, 0.02, 0, () =>
            k.box(
              0,
              0,
              0,
              Math.hypot(v / 2, ridge - eaves) + 0.1,
              0.24,
              0.06,
              red,
              0,
              0,
              -t * Math.atan2(ridge - eaves, v / 2)
            )
          )
        k.box(v / 2, ridge - 0.75, 0.01, 0.14, 0.2, 0.02, '#2e3032')
      })
    wall([w, deep], [0, deep], (v) =>
      front(k, v, base, eaves, white, [
        { x: 3, sill: 3.3, w: 0.8, h: 1.1, plain: true },
        { x: 9, sill: 3.3, w: 0.8, h: 1.1, plain: true },
      ])
    )
    planes(
      k,
      [
        [pt(w + 0.1, eaves, -0.17), pt(-0.1, eaves, -0.17), pt(-0.1, ridge, mid), pt(w + 0.1, ridge, mid)],
        [
          pt(-0.1, eaves, deep + 0.17),
          pt(w + 0.1, eaves, deep + 0.17),
          pt(w + 0.1, ridge, mid),
          pt(-0.1, ridge, mid),
        ],
      ],
      tile
    )
    strip(k, pt(-0.1, ridge + 0.03, mid), pt(w + 0.1, ridge + 0.03, mid), 0.1, 0.24, 'slate:#8a6a5a')
    // Kitchen flues behind the ridge.
    for (const [s, h] of [
      [6.6, 8.5],
      [5.7, 8.1],
    ]) {
      const [x, , z] = pt(s, 0, mid + 0.9)
      k.cyl(x, h / 2 + 3.2, z, 0.2, 0.2, h - 6.4, 'metal:#a9adaf', 14)
      k.cyl(x, h + 0.02, z, 0.27, 0.27, 0.22, 'metal:#a9adaf', 14)
    }
    return true
  },
}
export default model
