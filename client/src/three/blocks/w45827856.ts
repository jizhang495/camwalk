import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { at, lining, planes, rect, sides } from '../regional/bridgeLaneParts'
import { plate } from '../regional/magdaleneRiver'
import { stack } from '../regional/magdaleneStreet'
import { hangingSign } from '../regional/mitreParts'
import { black, casements, trim } from '../regional/portugalDoors'
import { bar, barCorners, maypolePier } from '../regional/portugalPlan'
import { axes } from '../regional/quaysidePlan'
import { downpipe, outline, type Hole } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// The Maypole, 20A Portugal Place: a public house of the middle of the C20 with a
// brown tiled roof, gault brick and white casements above, and a red-brick bar with a
// flat roof that wraps the east gable. The map leaves the bar out.
// https://www.geograph.org.uk/photo/6082347 (8 March 2019), signs, bar, door and trees
// https://www.geograph.org.uk/photo/6964082 (5 October 2020), light green boards
// https://www.geograph.org.uk/photo/7851339 (13 August 2024), the south side and its west wing
// https://www.geograph.org.uk/photo/743014 (29 March 2008), high windows of the bar
// The north side is seen from the lane in https://www.geograph.org.uk/photo/7373042
// (28 December 2022). Roofs follow the 2022 lidar surface.
const gault = 'stock:#f4ead2',
  red = 'brick:#b08a78',
  tile = 'slate:#a98f7c',
  render = 'render:#d5d5da',
  board = 'enamel:#8dc5ae',
  fascia = '#cfd0cd',
  eaves = 6,
  ridge = 8.95,
  flat = 5.9,
  upper = bar.high + 0.24

/** White casements in small panes, flush in their opening. */
function small(k: Kit, o: Hole, lights: number, head = gault) {
  const { x, sill, w, h } = o
  lining(k, outline(o), 0, -0.08, trim)
  casements(k, x, sill, w, h, lights, -0.05)
  for (let i = 0; i < lights; i++) {
    const each = w / lights,
      u = x + (i - (lights - 1) / 2) * each
    k.box(u, sill + h * 0.34, -0.03, 0.022, h * 0.62, 0.024, trim)
    k.box(u, sill + h * 0.34, -0.028, each - 0.08, 0.022, 0.024, trim)
  }
  k.box(x, sill - 0.04, 0.03, w + 0.16, 0.08, 0.16, '#d9d6cc')
  k.box(x, sill + h + 0.06, 0.008, w + 0.2, 0.12, 0.03, head)
}

/** Light green board with cream lettering and the swags at its ends. */
function nameBoard(k: Kit, x: number, y: number, w: number, h: number, text: string, z = 0.05) {
  k.box(x, y, z, w, h, 0.06, board)
  for (const s of sides) {
    k.box(x, y + s * (h / 2), z + 0.01, w + 0.08, 0.05, 0.07, '#6fae97')
    k.box(x + s * (w / 2 + 0.02), y, z + 0.01, 0.05, h, 0.07, '#6fae97')
    // The swags are drawn as rings of rope.
    const [c, r] = [x + s * (w / 2 - h * 0.3), h * 0.2]
    for (let i = 0; i < 10; i++) {
      const [q, t] = [i, i + 1].map((j) => (Math.PI * (j - 1)) / 6)
      k.rod(
        c + r * Math.cos(q),
        y + r * Math.sin(q),
        z + 0.04,
        c + r * Math.cos(t),
        y + r * Math.sin(t),
        z + 0.04,
        0.014,
        '#e9eee4',
        4
      )
    }
  }
  k.sign(x, y, z + 0.034, w - 0.02, h - 0.02, text, '#8dc5ae', '#f4f3e6', 0, {
    border: false,
    height: Math.min(0.5, (w / h) * 0.105),
    font: 'Georgia, serif',
    pixelsPerMetre: 260,
  })
}

const model: BuildingDetail = {
  id: 'w45827856',
  name: 'The Maypole',
  aliases: ['The Maypole, 20A Portugal Place', 'Maypole pub'],
  view: [141.5, -624.2, 128.5, -629, 3.6],
  wall: gault,
  roof: tile,
  eaves,
  mass(k: Kit, site) {
    const p = site.points
    if (p.length !== 6 || barCorners.length !== 2 || !maypolePier) return false
    const inStreet = k.scope !== 'building',
      base = inStreet ? -0.6 : -0.12
    const S = axes(p[1], p[2]),
      [e0, e1] = barCorners
    // South side: red brick, a glazed screen with the door, and gault brick above.
    along(k, p[1], p[2], (w) => {
      const door: Hole = { x: w - 2.95, sill: 0.02, w: 1.7, h: 2.35 },
        low: Hole[] = [
          { x: 2.1, sill: 0.95, w: 1.9, h: 1.35 },
          { x: 5.3, sill: 0.95, w: 1.9, h: 1.35 },
          { x: 8.5, sill: 0.95, w: 1.9, h: 1.35 },
          { x: 11.3, sill: 0.1, w: 1.5, h: 2.25 },
        ],
        high: Hole[] = [1.5, 4.9, 8, 11.1, 14.6].map((x, i) => ({ x, sill: 3.95, w: i > 2 ? 1.5 : 1.15, h: 1.2 }))
      plate(k, rect(0, base, w, upper), [door, ...low].map(outline), red)
      plate(k, rect(0, upper, w, eaves), high.map(outline), gault)
      for (const o of low.slice(0, 3)) small(k, o, 3, red)
      for (const o of high) small(k, o, o.w > 1.3 ? 3 : 2)
      for (const o of [low[3], door]) glazedDoors(k, o)
      k.sign(door.x + 1.35, 1.6, 0.03, 0.5, 0.75, '', '#e9e8e2', '#555', 0, { border: true })
      nameBoard(k, 14.4, 3.45, 2.5, 0.42, 'MAYPOLE')
      // Eaves, gutter and the dark pipe beside the gable.
      k.box(w / 2, eaves + 0.02, 0.17, w + 0.1, 0.08, 0.34, '#4a4038')
      k.box(w / 2, eaves + 0.07, 0.33, w + 0.1, 0.1, 0.12, '#2a2827')
      downpipe(k, w - 0.18, upper, eaves, '#2a2827', 0.08)
      // Satellite dish and floodlights.
      k.rod(15.75, 4.3, 0, 15.75, 4.35, 0.42, 0.02, '#55585a', 5)
      k.cyl(15.75, 4.45, 0.48, 0.33, 0.33, 0.03, '#77797a', 14, Math.PI / 2 - 0.3)
      for (const x of [2.8, 6.2, 9.6, 12.9]) {
        k.rod(x, 3.35, 0, x, 3.5, 0.28, 0.012, black, 4)
        k.box(x, 3.5, 0.3, 0.16, 0.12, 0.12, black)
      }
      // Bench beside the door.
      k.box(9.6, 0.47, 0.3, 1.8, 0.06, 0.36, 'wood:#6b523c')
      for (const s of sides) k.box(9.6 + s * 0.75, 0.22, 0.3, 0.07, 0.46, 0.3, 'wood:#5d4734')

      // Tiled roof between two gables, with three stacks on its ridge.
      const m = 3.55,
        n = S.local(p[3])[1],
        u = S.local(p[4]),
        // The west gable stands askew.
        head = (u[0] * m) / u[1] - 0.1
      planes(
        k,
        [
          [at(-0.1, eaves + 0.06, -0.36), at(w + 0.12, eaves + 0.06, -0.36), at(w + 0.12, ridge, m), at(head, ridge, m)],
          [
            at(head, ridge, m),
            at(w + 0.12, ridge, m),
            at(w + 0.12, eaves + 0.06, n + 0.3),
            at(u[0] - 0.15, eaves + 0.06, u[1] + 0.3),
          ],
        ],
        tile
      )
      k.at(0, 0, -m, 0, () => k.box(w / 2, ridge + 0.03, 0, w + 0.2, 0.1, 0.24, 'slate:#96796a'))
      stack(k, w - 0.42, -m, 0.8, 0.95, 8, 10.5, 'stock:#b0a796', 2)
      stack(k, 6.4, -m - 0.3, 0.75, 0.9, 7.9, 9.9, 'stock:#b0a796', 1)
      stack(k, 1.1, -m - 0.2, 0.75, 0.9, 7.9, 9.9, 'stock:#b0a796', 1)
      canopy(k, w)
    })
    // East gable in pale render above the bar.
    along(k, p[2], p[3], (w) => {
      plate(k, [[0, base], [w, base], [w, eaves + 0.3], [3.55, ridge - 0.04], [0, eaves + 0.3]], [], render)
      nameBoard(k, 2.6, 4.75, 2.3, 0.95, 'MAYPOLE')
      hangingSign(k, 0.35, 5.05, 0.75, 1.05, board, '#2c3a36')
      for (const [d, q] of [
        [0, 3.55],
        [w, 3.55],
      ]) {
        const c = Math.hypot(q - d, ridge - eaves - 0.3)
        k.box((d + q) / 2, (ridge + eaves + 0.3) / 2 - 0.06, 0.05, c, 0.16, 0.06, '#4a4038', 0, 0, Math.atan2(ridge - eaves - 0.3, q - d))
      }
    })
    // West gable over the flat roof of the wing.
    along(k, p[4], p[1], (w) =>
      plate(k, [[0, flat - 0.2], [w, flat - 0.2], [w, eaves + 0.3], [w - 3.55, ridge - 0.04], [0, eaves + 0.3]], [], gault)
    )
    // North side to the lane: bar windows below, small casements above.
    along(k, p[3], p[4], (w) => {
      const low: Hole[] = [2.2, 5.9, 9.4, 13].map((x) => ({ x, sill: 1.05, w: 1.9, h: 1.3 })),
        high: Hole[] = [2, 5.4, 8.8, 12.2, 15.6].map((x) => ({ x, sill: 3.95, w: 1.25, h: 1.2 })),
        door: Hole = { x: 16.2, sill: 0.02, w: 1, h: 2.1 }
      plate(k, rect(0, base, w, upper), [...low, door].map(outline), red)
      plate(k, rect(0, upper, w, eaves), high.map(outline), gault)
      for (const o of low) small(k, o, 3, red)
      for (const o of high) small(k, o, 2)
      lining(k, outline(door), 0, -0.1, trim)
      k.box(door.x, door.h / 2, -0.08, door.w, door.h, 0.05, 'enamel:#3b4a44')
      k.box(w / 2, upper, 0.05, w, 0.12, 0.14, fascia)
      k.box(w / 2, eaves + 0.02, 0.17, w + 0.1, 0.08, 0.34, '#4a4038')
      k.box(w / 2, eaves + 0.07, 0.33, w + 0.1, 0.1, 0.12, '#2a2827')
      for (const x of [0.25, 10.6]) downpipe(k, x, base, eaves, '#2a2827', 0.08)
    })
    // West wing: two storeys of gault brick under a flat roof with a deep edge.
    for (const [a, b, xs] of [
      [p[4], p[5], []],
      [p[5], p[0], [1.4, 3.7]],
      [p[0], p[1], [1.35, 3.6]],
    ] as [Vec2, Vec2, number[]][])
      along(k, a, b, (w) => {
        const holes = xs.flatMap((x) => [1, 3.95].map((sill) => ({ x, sill, w: 1.3, h: 1.15 })))
        plate(k, rect(0, base, w, flat), holes.map(outline), gault)
        for (const o of holes) small(k, o, 3)
        k.box(w / 2, flat - 0.02, 0.1, w + 0.36, 0.22, 0.4, '#d8d8d3')
      })
    planes(k, [[p[4], p[5], p[0], p[1]].map(([x, z]) => [x, flat + 0.1, z])], 'felt:#7f8283')

    // The bar: a plain red wall below six long windows and the edge of the roof.
    const wallTop = 2.2
    along(k, e0, e1, (w) => {
      plate(k, rect(0, base, w, wallTop), [], red)
      k.box(w / 2, wallTop + 0.02, -0.02, w, 0.06, 0.2, '#d9d6cc')
      const n = 6
      for (let i = 0; i < n; i++) {
        const u = 0.42 + ((i + 0.5) * (w - 0.6)) / n,
          each = (w - 0.6) / n
        k.box(u, wallTop + 0.28, -0.07, each - 0.1, 0.46, 0.02, 'glass:#39434d')
        for (const s of sides) {
          k.box(u, wallTop + 0.28 + s * 0.23, -0.03, each - 0.02, 0.055, 0.09, trim)
          k.box(u + s * (each / 2 - 0.05), wallTop + 0.28, -0.03, 0.06, 0.46, 0.09, trim)
        }
      }
      for (const u of [0.2, w - 0.1]) k.box(u, wallTop + 0.28, -0.1, 0.4, 0.62, 0.2, red)
      // Old photographs of the street hang on a dark panel on the wall.
      k.box(w * 0.53, 1.35, 0.025, 3.3, 1.45, 0.05, 'matte:#3b3b3d')
      for (let i = 0; i < 4; i++)
        for (const [y, h] of [
          [1.68, 0.62],
          [1, 0.6],
        ])
          k.box(w * 0.53 + (i - 1.5) * 0.8, y, 0.053, 0.72, h, 0.008, (i + (y > 1.3 ? 1 : 0)) % 2 ? 'matte:#77777a' : 'matte:#98989b')
      k.box(0.55, 1.5, 0.02, 0.34, 0.46, 0.03, '#e9e8e2')
    })
    for (const [a, b] of [
      [p[2], e0],
      [e1, p[3]],
    ])
      along(k, a, b, (w) => plate(k, rect(0, base, w, bar.high - 0.05), [], red))
    return true
  },
}
export default model

function glazedDoors(k: Kit, o: Hole) {
  const { x, sill, w, h } = o
  lining(k, outline(o), 0, -0.14, '#b9bbb8')
  const n = 2
  for (let i = 0; i < n; i++) {
    const each = w / n,
      u = x + (i - (n - 1) / 2) * each
    k.box(u, sill + h * 0.6, -0.12, each - 0.1, h * 0.74, 0.02, 'glass:#39434d')
    for (const s of sides) k.box(u + s * (each / 2 - 0.05), sill + h / 2, -0.1, 0.1, h, 0.06, '#b4b7b5')
    k.box(u, sill + 0.24, -0.1, each - 0.1, 0.48, 0.05, '#a9adab')
    k.box(u, sill + h - 0.05, -0.1, each - 0.1, 0.1, 0.06, '#b4b7b5')
    k.box(u + (i ? -1 : 1) * (each / 2 - 0.06), sill + 1.05, -0.05, 0.03, 0.4, 0.04, '#d8dad9')
  }
}

/** Flat roof of the bar, running on as a canopy along the south side as far as the wing. */
function canopy(k: Kit, w: number) {
  const { out, canopy: deep, high, pier } = bar,
    [l, r] = [1.2, w + out],
    y = high + 0.04
  // South part, then the part in front of the gable.
  k.box((l + r) / 2, y, deep / 2, r - l + 0.24, 0.2, deep + 0.24, fascia)
  k.box((l + r) / 2, y + 0.115, deep / 2, r - l + 0.28, 0.03, deep + 0.28, 'felt:#7f8283')
  k.box(w + out / 2 + 0.06, y, -3.7, out + 0.12, 0.2, 7.4, fascia)
  k.box(w + out / 2 + 0.06, y + 0.115, -3.7, out + 0.18, 0.03, 7.5, 'felt:#7f8283')
  k.box(w + out - pier / 2, (high - 0.6) / 2, deep - pier / 2, pier, high + 0.5, pier, 'brick:#b08a78')
  // Lights under the edge.
  for (let x = l + 0.6; x < r; x += 1.1) k.ball(x, high - 0.1, deep - 0.05, 0.05, 0.06, 0.05, '#f3ead0')
}
