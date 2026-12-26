import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import {
  aloft,
  lateStone,
  rangeEdge,
  rangeSide,
  type FlatLight,
  type Range,
  type Side,
} from '../regional/jesusRanges'
import { carriage as way } from '../regional/jesusRingsPlan'
import { chapelScreen } from '../regional/jesusScreen'
import {
  archLine,
  both,
  courtLead,
  courtWorn,
  haunches,
  lift,
  moulding,
  sheet,
  type Arch,
} from '../regional/jesusWork'
import { groundOver } from '../regional/magdaleneGrounds'
import type { BuildingDetail } from './types'

// Two-storey offices between Second Court and the service yard of Jesus
// College: plum-brown brick, flush stone windows, a carriage arch to the yard
// and a door across the cut corner. The two sides towards the drive are
// measured. The north side and the sides to the court are estimates.
// https://www.geograph.org.uk/photo/1057657 (6 October 2002, the yard side and the corner)
// https://www.geograph.org.uk/photo/528572 (6 October 2002, the corner)
// https://www.geograph.org.uk/photo/2617319 (28 January 2004, across the field)
const brick = 'stock:#d0b9b0',
  copper = '#86ab99'
const range: Range = {
  datum: 2.5,
  brick,
  parapet: brick,
  strings: [],
  top: 5.42,
  coping: 6.55,
  plinth: [0.24, 0.05, 'portland:#bdb39c'],
  tone: lateStone,
}
const more: Partial<FlatLight> = { clear: 0.42, jamb: 0.17, panes: [2, 2] }
const low = (xs: number[], lights = 2): FlatLight[] =>
    xs.map((x) => ({ x, sill: 1.5, h: 0.8, lights, ...more })),
  tall = (xs: number[]): FlatLight[] =>
    xs.map((x) => ({ x, sill: 3.6, h: 1.45, lights: 2, ...more, clear: 0.44, panes: [1, 3] })),
  high = (xs: number[], lights = 2): FlatLight[] => xs.map((x) => ({ x, sill: 4.27, h: 0.78, lights, ...more }))

/** Carriage arch with a deep dark passage behind it. */
const { x: middle, deep } = way
const carriage: { x: number; arch: Arch; frame: number } = {
  x: middle,
  arch: { half: way.half, spring: 1.75, rise: 0.62 },
  frame: 0.27,
}
function passage(k: Kit, base: number, step: number) {
  const { x, arch, frame } = carriage,
    at = (g: number) => archLine(arch, base, g, 8),
    outer = at(frame)
  haunches(k, x, outer, arch.spring + arch.rise + frame, brick)
  k.at(x, 0, 0, 0, () => {
    moulding(k, [outer, at(0.1), at(0)], [0.02, 0.01, -0.28], lateStone)
    moulding(k, [at(0), at(0)], [-0.28, -deep], 'stock:#6f6563')
    k.box(0, 1.3, -deep - 0.02, 2 * arch.half + 0.3, 3, 0.05, '#211e1c')
    k.box(0, step - 0.07, -1.7, 2 * arch.half, 0.12, 3.5, 'asphalt:#6d6c69')
    // A thin hood follows the arch and irregular stones bond the jambs.
    const over = (g: number) => archLine(arch, arch.spring - 0.05, g, 8)
    moulding(k, [over(frame + 0.1), over(frame + 0.08), over(frame)], [0.01, 0.07, 0.05], courtWorn)
    for (const s of both)
      for (const [y, l] of [
        [0.3, 0.18],
        [0.95, 0.3],
        [1.5, 0.16],
      ])
        k.box(s * (arch.half + frame + l / 2 - 0.01), y, -0.04, l, 0.32, 0.11, lateStone)
  })
}

/** Glazed oak doors in a stone frame, and the window over them. */
const entry = { half: 0.68, high: 2.2, frame: 0.22 }
function entrance(k: Kit, x: number, step: number) {
  const { half, high: h, frame } = entry,
    oak = 'wood:#7b5a3d'
  k.at(x, step, 0, 0, () => {
    for (const s of both) {
      k.box(s * (half + frame / 2), h / 2 - 0.1, -0.08, frame, h + 0.2, 0.22, lateStone)
      const m = (s * half) / 2
      k.box(m, h / 2, -0.17, half - 0.02, h, 0.05, oak)
      for (const [y, l] of [
        [0.62, 0.72],
        [1.52, 0.9],
      ])
        k.box(m, y, -0.14, half - 0.24, l, 0.02, 'glass:#2f383c')
      k.box(s * 0.06, 1.05, -0.12, 0.03, 0.3, 0.03, 'enamel:#b0a68c')
    }
    k.box(0, h + frame / 2, -0.08, 2 * (half + frame), frame, 0.22, lateStone)
    k.box(0, h + frame + 0.05, 0.02, 2 * (half + frame) + 0.12, 0.1, 0.16, courtWorn)
    k.box(0, -0.06, 0.1, 2 * half + 0.5, 0.12, 0.7, 'portland:#b9ad96')
  })
}

function sides(k: Kit, site: Feature) {
  const p = site.points,
    side = (i: number, s: Side = {}) => rangeSide(k, site, range, p[i], p[(i + 1) % p.length], s)
  // Towards the yard.
  const { x, arch, frame } = carriage
  side(5, {
    flats: [...low([4.95, 6.45, 8.95, 10.4]), ...low([7.8], 1), ...tall([2.3, 5.6, 8.8]), ...high([10.65], 1)],
    pipes: [7.3, 11.8],
    gateway: { x, w: 2 * (arch.half + frame), low: -0.6, high: arch.spring + arch.rise + frame },
  })
  rangeEdge(k, site, range.datum, p[5], p[6], (_w, base, step) => passage(k, base, step(x)))
  // The cut corner with its door.
  const window: FlatLight = { x: 4.3, sill: 3, h: 1.85, lights: 2, clear: 0.64, jamb: 0.22, panes: [1, 2] }
  let floor = 0
  rangeEdge(k, site, range.datum, p[6], p[7], (_w, _base, step) => (floor = step(4.3)))
  side(6, {
    flats: [window],
    more: [{ x: 4.3, w: 2 * (entry.half + entry.frame), low: -0.6, high: floor + entry.high + entry.frame }],
  })
  rangeEdge(k, site, range.datum, p[6], p[7], () => {
    entrance(k, 4.3, floor)
    // Blue blinds behind the lower panes.
    for (const s of both) k.box(4.3 + s * 0.385, window.sill + 0.46, -0.128, 0.54, 0.84, 0.012, '#3f7fae')
  })
  side(7, { flats: [...low([1.6, 3.8, 6, 8.2, 10.4]), ...tall([1.6, 4, 6.4, 8.8, 11.2])], pipes: [0.5, 7.4] })
  // Half of this side stands free of the gable next to it.
  side(8)
  // Towards the court.
  side(9, { flats: [...low([2.2, 5.2, 9]), ...tall([2.2, 5.6, 9])], pipes: [0.4] })
  side(0, { flats: [...low([2.4, 5.4, 8.4]), ...tall([2.4, 5.4, 8.4, 11.7])], doors: [11.7], pipes: [6.9] })
  side(1)
  side(2, { flats: [...low([3], 1), ...high([3])], pipes: [5.6] })
  for (const i of [3, 4]) side(i)
}

function roof(k: Kit, site: Feature) {
  const p = site.points,
    y = 5.75,
    q: Vec2 = [452.77, -645.2]
  aloft(k, site, range.datum, () => {
    for (const ring of [
      [p[1], p[2], p[3], q],
      [q, p[3], p[4], p[5], p[6], p[0]],
      [p[0], p[6], p[7], p[8], p[9]],
    ])
      for (let i = 2; i < ring.length; i++) {
        const [a, b, c] = [ring[0], ring[i - 1], ring[i]],
          up = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]) < 0
        k.tri(lift(a, y), lift(up ? b : c, y), lift(up ? c : b, y), courtLead)
      }
    // Low roof of green copper with standing seams behind the yard parapet.
    const [e, m, w] = [461.7, 457.7, 454.1],
      [s, n] = [-647.4, -657.4],
      [eave, ridge] = [6.82, 7.25]
    sheet(k, [e, eave, s], [e, eave, n], [m, ridge, n], [m, ridge, s], copper)
    sheet(k, [w, eave, n], [w, eave, s], [m, ridge, s], [m, ridge, n], copper)
    for (const [z, turn] of [
      [s, 1],
      [n, -1],
    ]) {
      const [l, r] = turn > 0 ? [w, e] : [e, w]
      k.tri([l, eave, z], [r, eave, z], [m, ridge, z], copper)
      sheet(k, [l, y, z], [r, y, z], [r, eave, z], [l, eave, z], copper)
    }
    sheet(k, [e, y, s], [e, y, n], [e, eave, n], [e, eave, s], '#6f9384')
    sheet(k, [w, y, n], [w, y, s], [w, eave, s], [w, eave, n], '#6f9384')
    for (let i = 0; i <= 16; i++) {
      const z = s + ((n - s) * i) / 16
      k.rod(e, eave + 0.02, z, m, ridge + 0.02, z, 0.022, '#7ba08f', 4)
      k.rod(w, eave + 0.02, z, m, ridge + 0.02, z, 0.022, '#7ba08f', 4)
    }
    k.rod(m, ridge + 0.03, s, m, ridge + 0.03, n, 0.04, '#7ba08f', 5)
  })
}

export default {
  id: 'w161063751',
  name: 'Second Court Offices, Jesus College',
  partOf: 'w161063724',
  view: [474, -664, 460.2, -662.7, 3.4],
  wall: brick,
  mass: (k, b) => {
    sides(k, b)
    roof(k, b)
    // The iron screen of Chapel Court begins across the yard from the offices.
    if (k.scope !== 'building') chapelScreen(k, groundOver(foundationLevel(b)))
    return true
  },
} satisfies BuildingDetail
