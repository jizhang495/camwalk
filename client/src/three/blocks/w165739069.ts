import { pitch, plate, rect, type Point } from '../regional/magdaleneRiver'
import {
  darkStone,
  eaves,
  gable,
  gault,
  inset,
  kink,
  rearWall,
  rearWing,
  sash,
  slate,
  sooty,
  terraceFront,
  white,
  type Roof,
} from '../regional/portugalStreet'
import { lining, pane, pave, sides } from '../regional/quaysideLaneParts'
import { evenFits, evenRow, oddFits, oddId, oddRow } from '../regional/quaysideLanePlan'
import { along } from '../regional/wallFrame'
import type { Kit } from '../kit'
import type { BuildingDetail } from './types'

// 1 to 11 Portugal Street, the late Victorian terrace on the north-west side: seven stone
// bays, five raised doors and a white timber oriel in the gable on New Park Street.
// https://www.geograph.org.uk/photo/3928365 (20 March 2014)
// https://www.geograph.org.uk/photo/6586631 (31 August 2020)
// https://www.geograph.org.uk/photo/7795857 (April 2024, with boarded windows: shown glazed)
// The rear has not been photographed. Its walls follow the map, its windows are estimates.
const deep: Roof = { depth: 8.2, ridge: 11.45 },
  shallow: Roof = { depth: 5.57, ridge: 10.85 }
const split = 7.93

/** White timber window bay of the first floor, on two brackets. */
function oriel(k: Kit, l: number, r: number) {
  const w = r - l,
    x = (l + r) / 2,
    out = 0.72,
    [foot, sill, bar, head] = [4.28, 4.98, 6.62, 7.12]
  k.box(x, (foot + sill) / 2, out / 2, w, sill - foot, out, white)
  for (const s of sides)
    k.box(x + (s * w) / 4, (foot + sill) / 2, out + 0.008, w / 2 - 0.24, 0.46, 0.02, '#a8946c')
  k.box(x, sill, out / 2 + 0.05, w + 0.12, 0.09, out + 0.1, white)
  k.box(x, (sill + head) / 2, out / 2 - 0.03, w - 0.12, head - sill, out - 0.12, 'glass:#4c5863')
  for (let i = 0; i <= 4; i++)
    k.box(l + 0.05 + ((w - 0.1) * i) / 4, (sill + head) / 2, out - 0.05, 0.1, head - sill, 0.1, white)
  for (const y of [bar, head - 0.05]) k.box(x, y, out - 0.05, w, 0.09, 0.1, white)
  for (const s of sides) {
    const e = x + s * (w / 2 - 0.05)
    k.box(e, (sill + head) / 2, 0.06, 0.1, head - sill, 0.1, white)
    for (const y of [bar, head - 0.05]) k.box(e, y, out / 2, 0.1, 0.09, out - 0.1, white)
    k.box(e, foot - 0.18, 0.2, 0.1, 0.36, 0.4, white)
    k.box(e, foot - 0.4, 0.09, 0.09, 0.2, 0.18, white)
  }
  k.box(x, head + 0.07, out / 2 + 0.03, w + 0.2, 0.14, out + 0.18, white)
  const e = w / 2 + 0.14,
    y = head + 0.14,
    o = out + 0.16
  const p: Point[] = [
    [x - e, y, o],
    [x + e, y, o],
    [x + e - 0.55, y + 0.62, 0],
    [x - e + 0.55, y + 0.62, 0],
    [x - e, y, 0],
    [x + e, y, 0],
  ]
  pitch(k, [p[0], p[1], p[2], p[3]], slate)
  pitch(k, [p[4], p[0], p[3]], slate)
  pitch(k, [p[1], p[5], p[2]], slate)
}

const model: BuildingDetail = {
  id: oddId,
  name: '1–11 Portugal Street',
  view: [96.6, -645.5, 98.6, -656.7, 4.6],
  wall: gault,
  roof: slate,
  eaves,
  mass(k, site) {
    const p = site.points
    if (!oddFits || p.length !== 23) return false
    const base = k.scope === 'building' ? -0.12 : -0.5,
      w = oddRow.front.w
    along(k, p[0], p[2], () => {
      terraceFront(
        k,
        oddRow,
        {
          roofs: [
            { l: 0, r: split, roof: shallow },
            { l: split, r: w, roof: deep },
          ],
          doors: ['matte:#23352f', 'matte:#2465a8', 'matte:#2465a8'],
        },
        base
      )
      // Gable to the garden, with a clean break of the roof beside it.
      along(k, [0, -shallow.depth], [0, 0], (d) =>
        plate(
          k,
          gable(shallow, base).map(([x, y]) => [d - x, y]),
          [],
          sooty
        )
      )
      along(k, [split, -deep.depth], [split, 0], (d) =>
        plate(
          k,
          gable(deep, 5).map(([x, y]) => [d - x, y]),
          [],
          gault
        )
      )
      along(k, [split, -deep.depth], [split, -shallow.depth], (d) => pane(k, 0, base, d, eaves, 0, gault))
      // The gable on New Park Street.
      along(k, [w, 0], [w, -deep.depth], (d) => {
        const lights = [
          { x: 2.1, sill: 1.35, w: 1.22, h: 2.05 },
          { x: 2.75, sill: 8.15, w: 1.05, h: 1.35 },
          { x: 6, sill: 1.35, w: 0.95, h: 2.05 },
          { x: 6, sill: 4.95, w: 0.95, h: 1.85 },
        ]
        const [dl, dr] = [7.05, 7.97]
        plate(
          k,
          gable(deep, base),
          [
            ...lights.map((o) => rect(o.x - o.w / 2, o.sill, o.x + o.w / 2, o.sill + o.h)),
            rect(dl, 0.42, dr, 2.94),
          ],
          sooty
        )
        for (const o of lights) {
          lining(k, o.x - o.w / 2, o.sill, o.x + o.w / 2, o.sill + o.h, 0, -0.14, sooty)
          sash(k, o.x, o.sill, o.w, o.h)
        }
        lining(k, dl, 0.42, dr, 2.94, 0, -0.2, darkStone)
        k.box((dl + dr) / 2, 1.45, -0.16, 0.82, 2.06, 0.06, 'matte:#2465a8')
        k.box((dl + dr) / 2, 2.7, -0.16, 0.82, 0.4, 0.04, 'glass:#3b4650')
        k.box((dl + dr) / 2, 3.08, 0.02, 1.2, 0.26, 0.08, darkStone)
        for (const [i, y] of [0.42, 0.24].entries())
          k.box(
            (dl + dr) / 2,
            (y + base) / 2,
            0.14 + i * 0.14,
            1.25,
            y - base,
            0.28 + i * 0.28,
            'portland:#a69d8d'
          )
        oriel(k, 0.95, 4.1)
        // Tarred foot of the wall.
        k.box(d / 2 - 0.62, 0.42 + base / 2, 0.012, d - 1.24, 0.84 - base, 0.03, 'matte:#1e1f22')
        k.box(d / 2, 4.3, 0.02, d, 0.09, 0.05, sooty)
        for (const [a, b] of [
          [
            [0, eaves],
            [inset, kink],
          ],
          [
            [inset, kink],
            [d / 2, deep.ridge],
          ],
          [
            [d / 2, deep.ridge],
            [d - inset, kink],
          ],
          [
            [d - inset, kink],
            [d, eaves],
          ],
        ] as [number, number][][]) {
          const [u, v] = [b[0] - a[0], b[1] - a[1]]
          k.box(
            (a[0] + b[0]) / 2,
            (a[1] + b[1]) / 2,
            0.05,
            Math.hypot(u, v) + 0.06,
            0.14,
            0.14,
            '#3a3d42',
            0,
            0,
            Math.atan2(v, u)
          )
        }
      })
      k.box(w - 0.85, 4.62, 0.02, 1.5, 0.24, 0.025, '#ece8dc')
      k.sign(w - 0.85, 4.62, 0.036, 1.46, 0.2, 'PORTUGAL STREET', '#ece8dc', '#23211e', 0, {
        border: false,
        weight: 700,
        height: 0.62,
        pixelsPerMetre: 420,
      })
      // Rear walls and wings.
      rearWall(k, 0, split, shallow.depth, base, [2.4, 5.6])
      rearWall(k, split, w, deep.depth, base, [10.5, 13.3, 21, 24.2, 33, 36.8])
      for (const [l, r, neckL, neckR] of [
        [14.73, 19, 15.46, 17.76],
        [25.48, 30.76, 26.45, 28.88],
      ]) {
        rearWing(k, l, r, 9.18, 11.97, base)
        for (const x of [neckL, neckR])
          along(k, x === neckL ? [x, -9.2] : [x, -8.2], x === neckL ? [x, -8.2] : [x, -9.2], (n) =>
            pane(k, 0, base, n, 7.55, 0, gault)
          )
        along(k, [r, -9.18], [l, -9.18], (n) => pane(k, 0, 6.3, n, 7.6, 0, gault))
        along(k, [l, -9.18], [r, -9.18], (n) => pane(k, 0, base, n, 7.6, 0, gault))
        k.box((neckL + neckR) / 2, 7.58, -8.7, neckR - neckL, 0.1, 1.1, 'metal:#80868b')
      }
    })
    // The street is paved from railing to railing, and to the fence of the garden.
    if (evenFits) {
      const [a, b] = [oddRow.front, evenRow.front]
      pave(
        k,
        [
          a.map([-0.4, 0.1]),
          a.map([a.w + 0.4, 0.1]),
          b.map([-0.4, 0.1]),
          b.map([b.w + 0.4, 0.1]),
          [103.2, -647.4],
          [98.7, -639.9],
        ],
        'flags:#e3dacc'
      )
    }
    return true
  },
}
export default model
