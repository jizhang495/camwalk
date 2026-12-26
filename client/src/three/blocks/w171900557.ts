import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { panes, pipe, plot, rect, side, sides } from '../regional/fitzroyParts'
import { facing, type Hole } from '../regional/fitzroySouthParts'
import type { Point } from '../regional/magdaleneRiver'
import { canopy } from '../regional/paradisePlan'
import { at, cover, door, front, hips, lean, otherWalls, returns, sash, small, stack, wall, welsh } from '../regional/paradiseParts'
import type { BuildingDetail } from './types'

// Grafton House, 64 Maids Causeway, a villa of about 1830 behind Fitzroy Lane:
// grey gault brick, sashes of the later 19th century, hipped slate roofs round a
// well, many stacks, and light canopies on the south and west fronts and over
// the door.
// Words: draft appraisal of the Kite conservation area, 26 November 2013,
// https://democracy.cambridge.gov.uk/documents/s22224/Kite%20Appendix%202_CAA.pdf and the
// planning report 23/01554/FUL on the land beside the house, which says that it is now flats.
// No photograph was found. The outline and roofs follow the map and the 2019
// survey, which also shows the canopy on the south front. The places of windows
// and doors and the details of the canopies are estimates.
const gault = 'gault:#aa9e89',
  white = 'enamel:#efede6',
  lead = 'metal:#7d8788',
  rough = 'gault:#bfb094',
  black = 'metal:#2b2d2e'
const [e, deep, main1] = [6.55, 12.1, 24.73]
const tall = sash({ cols: 2, rows: 2, jamb: gault, sill: 'stone:#cbc3b2', paint: white, bar: 0.03, lintel: { kind: 'flat', tint: 'gault:#c9bca1', h: 0.26 } }),
  service = sash({ cols: 3, rows: 4, jamb: rough, sill: 'stone:#cbc3b2', paint: white })

/** French window down to the terrace. */
const french = (x: number, y: number): Hole =>
  at(x, y - 0.1, 1.35, 2.65, (k, h) => {
    returns(k, rect(h.l, h.b, h.r, h.t), 0.12, gault)
    for (const s of sides) panes(k, x + s * 0.33, y + 1.05, -0.1, 0.65, 2.1, 1, 4, white, { stile: 0.07 })
    panes(k, x, y + 2.32, -0.1, 1.35, 0.44, 2, 1, white, { stile: 0.06 })
    k.box(x, y - 0.06, 0.05, 1.5, 0.14, 0.34, 'stone:#b5ad9d')
  })

/** Curved metal roof on slim trellis posts, W wide and OUT deep, in the frame of a wall. */
function veranda(k: Kit, x: number, y: number, w: number, out: number, high: number, bays: number) {
  // The sheet falls in a hollow curve, with a scalloped edge below it.
  const line: Vec2[] = [[0, high + 0.62], [out * 0.3, high + 0.32], [out * 0.65, high + 0.12], [out + 0.12, high + 0.04]]
  for (let i = 1; i < line.length; i++) {
    const [[z0, y0], [z1, y1]] = [line[i - 1], line[i]]
    const ring: Point[] = [[x - w / 2, y0, z0], [x - w / 2, y1, z1], [x + w / 2, y1, z1], [x + w / 2, y0, z0]]
    facing(k, ring, lead, 1)
    facing(k, ring.map(([a, b, c]): Point => [a, b - 0.03, c]), white, -1)
  }
  for (let u = -w / 2 + 0.4; u < w / 2; u += 0.4)
    for (let i = 1; i < line.length; i++) k.rod(x + u, line[i - 1][1] + 0.012, line[i - 1][0], x + u, line[i][1] + 0.012, line[i][0], 0.016, lead, 4)
  k.box(x, high - 0.02, out, w, 0.16, 0.05, white)
  for (let u = -w / 2 + 0.12; u < w / 2; u += 0.24) k.cyl(x + u, high - 0.1, out, 0.1, 0.1, 0.03, white, 10, Math.PI / 2)
  for (const s of sides) {
    k.box(x + s * (w / 2 - 0.03), high - 0.02, out / 2, 0.05, 0.16, out, white)
    k.tri([x + (s * w) / 2, high + 0.04, 0], [x + (s * w) / 2, high + 0.62, 0], [x + (s * w) / 2, high + 0.04, out], white)
  }
  // Posts of two uprights with crossed laths.
  for (let i = 0; i <= bays; i++) {
    const u = x - w / 2 + 0.17 + ((w - 0.34) * i) / bays
    for (const s of sides) k.box(u + s * 0.13, y + (high - y) / 2 - 0.05, out - 0.04, 0.035, high - y - 0.1, 0.035, white)
    const n = 7,
      h = (high - y - 0.2) / n
    for (let j = 0; j < n; j++) for (const s of sides) k.rod(u - s * 0.13, y + 0.05 + j * h, out - 0.04, u + s * 0.13, y + 0.05 + (j + 1) * h, out - 0.04, 0.011, white, 4)
  }
}

const model: BuildingDetail = {
  id: 'w171900557',
  name: 'Grafton House',
  aliases: ['64 Maids Causeway'],
  view: [967, -383, 958.7, -393.6, 3.6],
  wall: gault,
  roof: welsh,
  eaves: e,
  roofRise: 1.3,
  mass(k, site) {
    if (site.points.length !== 9) return false
    plot(k, site, 0, (p) => {
      const { ring: r, base, grade } = p,
        flat = (ring: Vec2[], h: number) => facing(k, ring.map(([s, d]): Point => [s, h, -d]), 'metal:#7f8583', 1)
      const west = hips([[0, 0], [6.2, 0], [6.2, deep], [0, deep]], e, 0.24, welsh, 0.35),
        south = hips([[0, 0], [13.6, 0], [13.6, 5.2], [0, 5.2]], e, 0.17, welsh, 0.35),
        north = hips([[0, 6.4], [13.6, 6.4], [13.6, deep], [0, deep]], e, 0.32, welsh, 0.35),
        east = hips([[12.4, 0], [main1, 0], [main1, deep], [12.4, deep]], e, 0.225, welsh, 0.35),
        long = lean([10.08, 24.8], [deep, 17.1], 5.3, 2.7),
        block: Vec2[] = [[20.1, 12.7], [24.85, 12.7], r[3], r[4], r[5]],
        roofs = [west, south, north, east, long],
        top = cover(roofs, [{ ring: block, h: 4.05 }]),
        house = cover([west, south, north, east])
      for (const q of roofs) q.paint(k, black, 'matte:#ddd8cb', 0.12)
      flat([[5.6, 4.4], [13, 4.4], [13, 7.2], [5.6, 7.2]], 6.5)
      flat(block, 4.02)
      const y = grade(9),
        mid = (canopy.l + canopy.r) / 2
      front(k, p, 0, main1, (q) => Math.min(e, house(q)), gault, [
        at(2.9, grade(3) + 0.75, 1.15, 2.05, tall),
        french(7.95, y), french(11.05, y),
        ...[15.8, 19.2, 22.4].map((x) => at(x, grade(x) + 0.75, 1.1, 2, tall)),
        // The appraisal counts three windows below and two above, taken here as the west half.
        ...[4.4, 9.5, 15.8, 19.2, 22.4].map((x) => at(x, 4, 1.05, 1.75, tall)),
      ])
      veranda(k, mid, y, canopy.r - canopy.l, canopy.out, 2.95, canopy.bays)
      k.box(main1 / 2, 3.62, 0.02, main1, 0.14, 0.07, small('gault:#c9bca1'))
      for (const x of [0.2, 13.2, main1 - 0.2]) pipe(k, x, base, e - 0.15, 0.09, black)
      // West front with the door under its own canopy. X runs from the back to the front.
      const yw = grade(0),
        d = 6.1
      wall(k, r[8], r[0], base, (q) => Math.min(e, house([q[0] + 0.1, q[1]])), gault, [
        door(d, yw + 0.1, 1.05, 2.5, { leaf: 'enamel:#2f3d36', face: 'six', light: 0.4, jamb: gault, frame: white }),
        ...[2.3, 9.9].map((x) => at(x, yw + 0.75, 1.1, 2, tall)),
        ...[2.3, d, 9.9].map((x) => at(x, 4, 1.05, 1.75, tall)),
      ])
      side(k, r[8], r[0], () => veranda(k, d, yw, 2.2, 0.95, 2.8, 1))
      const rear: Hole[] = [1.6, 4.9, 8.2].flatMap((x) => [at(x, 4, 0.95, 1.6, service), at(x, 0.95, 1, 1.6, service)])
      wall(k, [main1, deep - 0.02], [10.1, deep - 0.02], 2.4, (q) => Math.min(e, house([q[0], deep - 0.1])), rough, [2.2, 6, 10, 13].map((x) => at(x, 5.35, 0.95, 0.95, sash({ cols: 3, rows: 2, jamb: rough, paint: white }))))
      wall(k, [20.1, 17.15], [20.08, 12.7], 2.4, 4.05, rough)
      otherWalls(k, p, [0, 8], (q) => (q[1] < 12.4 ? Math.min(e, Math.max(top(q), house([Math.min(main1 - 0.1, q[0]), q[1]]))) : Math.max(2.65, top(q))), rough, undefined, {
        1: [2.4, 6, 9.6].flatMap((x) => [at(x, 4, 1, 1.7, service), at(x, 0.95, 1, 1.7, service)]),
        2: [2.4, 5.6, 8.6].map((x) => at(x, 1, 1.3, 1.5, service)),
        3: [at(2, 1, 1.2, 1.5, service), at(4.6, base, 1, 2.1 - base, sash({ rows: 1, glass: 'enamel:#5b6a60', jamb: rough }))],
        5: [2.2, 5, 7.8].map((x) => at(x, 0.95, 1.1, 1.3, service)),
        7: rear,
      })
      for (const [s, dd, w, l, n] of [[6.1, 8.8, 0.62, 1.7, 4], [13, 3.2, 0.7, 1.7, 4], [13, 9.2, 0.7, 1.7, 4], [19, 2.6, 1.5, 0.62, 3], [19, 10, 1.5, 0.62, 3], [1.1, 5.6, 0.62, 1.3, 3], [main1 - 1, 6, 0.62, 1.5, 3]] as const) stack(k, s, dd, 6.4, 9.1, w, l, n, gault)
    })
    return true
  },
}
export default model
