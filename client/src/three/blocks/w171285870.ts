import type { Kit } from '../kit'
import {
  blade,
  board,
  chimney,
  flat,
  lantern,
  pipe,
  raise,
  sash,
  shopHole,
  slate,
  wallOn,
} from '../regional/eastRoadParts'
import type { Point } from '../regional/magdaleneRiver'
import { axes } from '../regional/quaysidePlan'
import {
  box,
  crest,
  doors,
  eachWall,
  gutter,
  iron,
  scanOf,
  sides,
  slopes,
  walling,
  type Light,
} from '../regional/tramYardParts'
import type { BuildingDetail } from './types'

// The Duke of Cambridge, 176 and 177 East Road, formerly the Bakers Arms. A
// single-storey pub front fills the width of the plot before a two-storey brick
// house. John Sutton’s view of 28 May 2024 shows the dark green front, copper
// lanterns and hanging sign, Bill Boaden’s of 2 February 2015 the lanterns, the
// crown and the sign from close by, and a view of the 1970s the house behind.
// https://www.geograph.org.uk/photo/7783932
// https://www.geograph.org.uk/photo/4353180
// https://capturingcambridge.org/the-kite/east-road/176-east-road/
// The windows of the front are estimates, as is the back. OpenStreetMap marks
// the pub as closed in 2026, which no photograph confirms.
const green = 'enamel:#17342f',
  deep = 'enamel:#10251f',
  gold = '#c9964e',
  brick = 'gault:#a08d6a',
  // Depth of the front, its roof and its parapet.
  hall = 4.6,
  roof = 3.3,
  top = 3.62,
  eaves = 5.45,
  ridge = 7.35,
  peak = 9.6

/** Gold crown on the fascia. */
function crown(k: Kit, x: number, y: number) {
  k.box(x, y, 0.23, 0.36, 0.09, 0.05, gold)
  for (const i of [-2, -1, 0, 1, 2]) {
    k.rod(x + i * 0.075, y + 0.03, 0.23, x + i * 0.1, y + 0.25 + (i % 2 ? 0 : 0.05), 0.23, 0.02, gold, 5)
    k.ball(x + i * 0.1, y + 0.3 + (i % 2 ? 0 : 0.05), 0.23, 0.028, 0.028, 0.028, gold)
  }
}

/** Board with a wreath of leaves, on an iron post at the edge of the roof. */
function pubSign(k: Kit, x: number, g: number) {
  const [y, w, h, from] = [g + 4.55, 1.35, 1.3, 0.35]
  k.box(x, g + 4.35, 0.1, 0.08, 2.9, 0.08, iron)
  k.rod(x, g + 5.72, 0.1, x, g + 5.72, 1.75, 0.025, iron, 6)
  k.rod(x, g + 4.9, 0.1, x, g + 5.7, 0.9, 0.018, iron, 6)
  blade(
    k,
    x,
    g + 5.42,
    [w - 0.05, 0.3],
    from,
    green,
    [{ text: 'GREENE KING', y: 0, h: 0.2, ink: '#e6dcc2', w: 1.05 }],
    {
      bracket: false,
      back: deep,
    }
  )
  blade(
    k,
    x,
    y,
    [w, h],
    from,
    green,
    [
      { text: 'DUKE OF', y: -0.16, h: 0.18, ink: gold, w: 0.72 },
      { text: 'CAMBRIDGE', y: -0.36, h: 0.18, ink: gold, w: 0.95 },
    ],
    { bracket: false, back: deep }
  )
  for (const s of sides) {
    const z = from + w / 2,
      u = x + s * 0.06
    for (const t of sides)
      for (let i = 0; i < 6; i++) {
        const a = 0.12 + i * 0.27,
          r = [0.5, 0.52][i % 2]
        k.ball(u, y - 0.12 + Math.cos(a) * r * 1.08, z + t * Math.sin(a) * r * 1.08, 0.012, 0.07, 0.055, gold)
      }
    k.box(u, y + 0.05, z, 0.012, 0.05, 0.26, gold)
    for (const t of [-1, 0, 1]) k.box(u, y + 0.13, z + t * 0.09, 0.012, 0.13, 0.045, gold)
  }
}

const model: BuildingDetail = {
  id: 'w171285870',
  name: 'Duke of Cambridge',
  view: [1112.4, -96, 1101.2, -103, 3.4],
  wall: scanOf(brick),
  roof: scanOf(slate),
  eaves,
  mass(k, site) {
    const p = site.points
    if (p.length !== 6) return false
    const f = axes(p[2], p[3]),
      q = p.map(f.local),
      end = f.w,
      l = -0.55,
      r = 11.25
    const door = (x: number, sill: number, paint = green): Light => ({
      x,
      sill,
      w: 0.95,
      h: 2.15,
      fill: (kit, o) => doors(kit, o, { paint, glass: 0.95 }),
    })
    eachWall(k, site, p, (w, i, base, ground) => {
      const g = ground(w / 2)
      if (i === 2) {
        const foot = (x: number) => ground(x) + 0.03,
          head = g + 2.72
        walling(k, box(0, base, w, top), green, [
          shopHole({
            l: 0.75,
            foot: foot(1.7),
            top: head,
            paint: green,
            bays: [{ w: 1.9, stall: 0.85, transom: 2.05, lights: 3 }],
          }),
          shopHole({
            l: 3.3,
            foot: foot(4),
            top: head,
            paint: green,
            bays: [{ w: 1.6, kind: 'door', transom: 2.15 }],
          }),
          shopHole({
            l: 5.55,
            foot: foot(6.4),
            top: head,
            paint: green,
            bays: [{ w: 1.75, stall: 0.85, transom: 2.05, lights: 3 }],
          }),
          shopHole({
            l: 7.95,
            foot: foot(9.6),
            top: head,
            paint: green,
            bays: [
              { w: 0.82, kind: 'door', transom: 2.2 },
              { w: 0.82, kind: 'door', transom: 2.2 },
              { w: 0.82, kind: 'door', transom: 2.2 },
              { w: 0.82, kind: 'door', transom: 2.2 },
            ],
          }),
        ])
        // Pilasters, fascia and cornice.
        for (const x of [0.28, 3, 5.25, 7.65, 11.42]) {
          board(k, x - 0.16, x + 0.16, ground(x) - 0.1, g + 2.8, 0.07, deep)
          board(k, x - 0.13, x + 0.13, g + 0.55, g + 2.6, 0.1, green)
        }
        board(k, 0.05, w - 0.02, g + 2.8, g + 3.32, 0.11, deep)
        for (const [y, h, out] of [
          [g + 3.36, 0.07, 0.2],
          [top - 0.02, 0.1, 0.28],
        ])
          k.box(w / 2, y, out / 2, w, h, out, green)
        k.sign(9.9, g + 3.05, 0.122, 1.9, 0.22, 'GREENE KING', 'transparent', gold, 0, {
          border: false,
          font: 'Arial,sans-serif',
          height: 0.85,
          tracking: 0.08,
          pixelsPerMetre: 420,
        })
        crown(k, 8.35, g + 2.98)
        for (const x of [3, 5.25, 7.65, 9.6, 11.2]) lantern(k, x, g + 2.25, 0.46)
        pubSign(k, 6.7, g)
      } else if (i === 3) {
        // The end above the roofs of 174. The street is on the left.
        walling(
          k,
          [
            [0, base],
            [w, base],
            [w, eaves],
            [peak, ridge - 0.03],
            [hall, eaves],
            [hall, top],
            [0, top],
          ],
          brick
        )
      } else if (i !== 1)
        walling(
          k,
          box(0, base, w, eaves),
          brick,
          i === 4
            ? [
                sash(2.2, g + 3.3, 1, 1.4),
                sash(6.4, g + 3.3, 1, 1.4),
                sash(2.4, g + 0.9, 1, 1.4),
                door(6.4, g + 0.04),
              ]
            : [sash(w / 2, g + 3.3, 0.9, 1.3)]
        )
      if (i === 4) {
        gutter(k, w, eaves - 0.03, 0.2, iron, 0)
        pipe(k, 4.3, g, eaves - 0.1)
      }
    })
    // Front wall of the house, above the flat roof of the bar.
    wallOn(k, f, [l, hall], [r, hall], (w) => {
      walling(
        k,
        box(0, roof - 0.1, w, eaves),
        brick,
        [2.9, 5.9, 9.2].map((x) => sash(x, roof + 0.42, 1.05, 1.42, { head: 'gault:#b5a37f', high: 0.24 }))
      )
      gutter(k, w, eaves - 0.03, 0.2, iron, 0)
      for (const x of [0.35, 7.6, w - 0.3]) pipe(k, x, roof, eaves - 0.1)
    })
    flat(
      k,
      f,
      [
        [-0.02, 0.05],
        [end, 0.05],
        [r + 0.1, hall],
        [l, hall],
      ],
      roof
    )
    // Back and coping of the parapet.
    raise(
      k,
      f,
      [
        [end, 0.2],
        [0, 0.2],
      ],
      [roof - 0.05, top],
      green
    )
    wallOn(k, f, [0, 0], [end, 0], (w) => k.box(w / 2, top + 0.05, -0.08, w, 0.05, 0.36, 'metal:#6d747a'))
    const hip: Point = [3, peak, ridge],
      far: Point = [q[4][0] + 0.35, peak, ridge],
      low = eaves - 0.08
    slopes(
      k,
      f,
      [
        [[l, hall - 0.22, low], [r, hall - 0.22, low], far, hip],
        [[...q[1], low], [l, hall - 0.22, low], hip],
        [[...q[0], low], [...q[1], low], hip],
        [[...q[5], low], [...q[0], low], hip],
        [[q[4][0], q[4][1] + 0.15, low], [q[5][0], q[5][1] + 0.15, low], hip, far],
      ],
      slate
    )
    crest(k, f, hip, far)
    crest(k, f, [l, hall - 0.22, low], hip)
    chimney(k, f, [3.6, peak], [ridge - 0.7, ridge + 1.45], [0.6, 1.25], brick, 3)
    chimney(k, f, [7.6, peak + 0.3], [ridge - 0.5, ridge + 0.55], [0.5, 0.55], brick, 1)
    return true
  },
}
export default model
