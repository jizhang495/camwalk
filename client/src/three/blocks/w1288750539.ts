import type { Kit } from '../kit'
import { alterations, bridgeHouseBoard, jordanDoors } from '../regional/bridgeAlterations'
import { pizzaPaint, pizzaWindow } from '../regional/bridgePizzeria'
import { buff, footOf, forecourt, gault, glass, joinery, paving, shopRow, verge } from '../regional/bridgeRow'
import { jetty } from '../regional/bridgeRowPlan'
import { pitch, plate, rect, type Point } from '../regional/magdaleneRiver'
import { bracket, stack } from '../regional/magdaleneStreet'
import { axes } from '../regional/quaysidePlan'
import { cantedBay, downpipe, leaf } from '../regional/quaysideParts'
import { along, strip } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// 15 and 16 Bridge Street, an early sixteenth-century house with two jetties and
// close studding. Jordan’s Yard opens in the middle of its shopfront.
// https://historicengland.org.uk/listing/the-list/list-entry/1331841
// https://commons.wikimedia.org/wiki/File:1331841_II_15_AND_16,_BRIDGE_STREET_Cambridge_20250614_0004.jpg
// Heights follow the lidar survey. The yard side is an estimate.
const plaster = 'matte:#efeae0',
  oak = 'matte:#4a3f36',
  mauve = 'enamel:#8f8088'
const tile = 'agedClay:#73583f'
const at = (s: number, h: number, d: number): Point => [s, h, -d]
// Studs are hewn, so neither their widths nor their gaps repeat.
const uneven = (i: number) => ((i * 7 + 3) % 5) / 4 - 0.5

function studs(
  k: Kit,
  l: number,
  r: number,
  low: number,
  high: number,
  gaps: [number, number, number][],
  seed: number
) {
  let i = seed
  for (let x = l + 0.1; x < r - 0.05; x += 0.34 + 0.07 * uneven(i++)) {
    const w = 0.13 + 0.05 * uneven(i + 2)
    const gap = gaps.find(([a, b]) => x + w / 2 > a && x - w / 2 < b)
    const top = gap ? gap[2] : high
    if (top - low > 0.12)
      k.box(x, (low + top) / 2, 0.012, w, top - low, 0.06, oak, 0, 0, gap ? 0 : 0.012 * uneven(i))
  }
}

const model: BuildingDetail = {
  id: 'w1288750539',
  name: '15 and 16 Bridge Street',
  aliases: ['The Clothing Alteration Company', 'Stitch Express', '16A Bridge Street', 'Arts Club Cambridge'],
  view: [43.6, -523.6, 51.3, -528.5, 4.6],
  wall: plaster,
  roof: tile,
  eaves: 7,
  mass(k: Kit, site) {
    const p = site.points
    if (p.length !== 6) return false
    const [a, b] = [p[5], p[0]],
      F = axes(a, b),
      q = p.map(F.local),
      w = F.w,
      base = footOf(k, site, a, b),
      foot = (s: number) => paving(k, site, a, b, s)
    const ridge = 10.2,
      top = 3.1,
      eaves = 6.95
    forecourt(k, a, b, 0, w, 2.9, -jetty.shop - 0.1)
    along(k, a, b, () => {
      // Shopfront, set back under the lower jetty.
      const set = -jetty.shop,
        head = 2.25
      k.at(0, 0, set, 0, () => {
        plate(k, rect(0, head + 0.3, w, 2.95), [], plaster, -0.02)
        shopRow(
          k,
          [
            { l: 0, r: 0.42, kind: 'brick' },
            { l: 0.42, r: 1.42, kind: 'glass', lights: 1 },
            { l: 1.42, r: 1.7, kind: 'post' },
            { l: 1.7, r: 3.95, kind: 'glass', lights: 2 },
            { l: 3.95, r: 4.25, kind: 'post' },
          ],
          { base, foot, head, top: 2.55, paint: 'enamel:#302d30', clear: true }
        )
        shopRow(
          k,
          [
            { l: 6.1, r: 6.38, kind: 'post' },
            { l: 6.38, r: 9.1, kind: 'glass', lights: 2 },
            { l: 9.1, r: w, kind: 'post' },
          ],
          { base, foot, head, top: 2.55, paint: pizzaPaint, clear: true }
        )
        alterations(k, foot(2.31) + 0.023)
        pizzaWindow(k, foot(7.725) + 0.021)
        // Brick end of the wall shared with No. 14, below the jetty.
        k.box(w - 0.06, (base + 2.86) / 2, 0.3, 0.1, 2.86 - base, 0.62, buff)
        // The way to Jordan’s Yard: a dark passage with glazed doors at its end.
        const g = foot(5.2),
          deep = jetty.end - jetty.shop + 0.05
        k.box(5.175, head + 0.15, -0.03, 1.85, 0.3, 0.26, 'enamel:#25282a')
        for (const [x, face] of [
          [4.26, 1],
          [6.09, -1],
        ])
          k.at(x, 0, -deep / 2, (face * Math.PI) / 2, () =>
            plate(k, rect(-deep / 2, base, deep / 2, head), [], 'stock:#a08065')
          )
        k.box(5.175, g - 0.02, -deep / 2, 1.85, 0.06, deep, 'flags:#a89f92')
        k.box(5.175, head, -deep / 2, 1.85, 0.06, deep, '#d8d1c2')
        k.box(5.175, head - 0.05, -1.1, 0.24, 0.05, 0.24, 'light:#ffe2ae')
        jordanDoors(k, 5.175, g, deep, head)
        for (const x of [4.32, 5.175, 6.03])
          k.box(x, (g + head) / 2, -deep + 0.05, 0.1, head - g, 0.08, 'enamel:#25282a')
        for (const y of [g + 0.12, g + 2.02]) k.box(5.175, y, -deep + 0.05, 1.7, 0.1, 0.08, 'enamel:#25282a')
      })
      bridgeHouseBoard(k)
      // First floor.
      k.at(0, 0, -0.33, 0, () => {
        plate(k, rect(0, 2.9, w, 5.02), [], plaster)
        const bays: [number, number][] = [
          [2.75, 1.5],
          [5.3, 1.45],
          [7.95, 1.6],
        ]
        studs(
          k,
          0,
          w,
          3,
          4.9,
          bays.map(([x, b]) => [x - b / 2 - 0.02, x + b / 2 + 0.02, 3.42]),
          1
        )
        for (const [x, b] of bays) {
          cantedBay(k, x, 3.62, b, 1.05, 0.3, 2, mauve, {
            foot: 3.42,
            head: 4.86,
            frame: mauve,
            rows: 4,
            cols: 2,
          })
          k.box(x, 3.4, 0.16, b + 0.12, 0.09, 0.36, mauve)
          for (const s of [-1, 1]) bracket(k, x + s * b * 0.3, 3.36, 0, 0.26, 0.3, 0.09, oak)
        }
        // Old unglazed lights beside the oriels.
        for (const x of [0.95, 1.45, 4.05, 4.4, 6.5, 6.85, 9.05]) {
          k.box(x, 4.5, 0.02, 0.27, 0.56, 0.05, '#3b3631')
          k.box(x, 4.2, 0.03, 0.36, 0.07, 0.07, oak)
        }
        strip(k, [0.25, 4.75, 0.045], [1.6, 3.05, 0.045], 0.19, 0.05, oak)
        k.box(w / 2, 2.98, 0.03, w, 0.19, 0.14, oak)
        k.box(w / 2, 4.93, 0.02, w, 0.14, 0.09, oak)
        for (const x of [0.09, w - 0.09]) k.box(x, 3.95, 0.035, 0.2, 1.9, 0.12, oak)
      })
      // Joist ends and brackets below both jetties.
      for (const [y, z] of [
        [2.86, -0.33],
        [4.98, 0],
      ]) {
        k.box(w / 2, y - 0.01, z - 0.17, w, 0.05, 0.4, '#5b5148')
        for (let i = 0; i < 21; i++)
          k.box(0.2 + (i * (w - 0.4)) / 20, y - 0.09, z - 0.12, 0.13, 0.13, 0.36, oak)
        for (const x of [0.1, 3.95, 6.55, w - 0.1]) bracket(k, x, y - 0.12, z - 0.33, z - 0.02, 0.42, 0.14, oak)
      }
      // Second floor under the eaves.
      // Stop short of the underside of the dipped roof between the two stacks.
      plate(k, rect(0, 5, w, eaves + 0.026), [], plaster)
      const lights: [number, number, number][] = [
        [0.75, 0.75, 2],
        [2.55, 1.2, 3],
        [5.05, 1.35, 3],
        [7.8, 1.5, 4],
      ]
      studs(
        k,
        0,
        w,
        5.1,
        6.85,
        lights.map(([x, b]) => [x - b / 2 - 0.09, x + b / 2 + 0.09, 5.78]),
        4
      )
      for (const [x, b, n] of lights) {
        const h = 0.92,
          y = 5.86 + h / 2
        k.box(x, y, 0.02, b + 0.18, h + 0.16, 0.09, oak)
        for (const s of [-1, 1])
          leaf(k, x + (s * b) / 4, y, 0.06 + 0.012 * s, b / 2 + 0.02, h, n - 1, 3, joinery, 0.05)
      }
      for (const x of [1.35, 3.55, 3.95, 6.2, 6.6, 8.95]) {
        k.box(x, 6.45, 0.022, 0.27, 0.55, 0.05, '#77706a')
        k.box(x, 6.14, 0.03, 0.36, 0.07, 0.07, oak)
      }
      strip(k, [0.2, 5.75, 0.04], [0.95, 5.12, 0.04], 0.15, 0.05, oak)
      k.box(w / 2, 5.09, 0.03, w, 0.18, 0.13, oak)
      k.box(w / 2, 6.86, 0.03, w, 0.16, 0.12, oak)
      for (const x of [0.09, w - 0.09]) k.box(x, 5.95, 0.035, 0.2, 1.8, 0.12, oak)
      // Tiles: a sagging ridge, a steep front and a longer slope to the yard.
      const n = 5,
        sag = (t: number) => ridge - 0.13 * Math.sin(Math.PI * t),
        l = (d: number) => (q[4][0] * d) / q[4][1] - 0.12,
        r = (d: number) => w + 0.14 + ((q[1][0] - w) * d) / q[1][1],
        rear = 7.2,
        low = 6.35
      for (let i = 0; i < n; i++) {
        const [t, u] = [i / n, (i + 1) / n],
          s = (d: number, v: number) => l(d) + (r(d) - l(d)) * v
        pitch(
          k,
          [
            at(s(-0.38, t), eaves - 0.28, -0.38),
            at(s(-0.38, u), eaves - 0.28, -0.38),
            at(s(top, u), sag(u), top),
            at(s(top, t), sag(t), top),
          ],
          tile
        )
        pitch(
          k,
          [
            at(s(top, t), sag(t), top),
            at(s(top, u), sag(u), top),
            at(s(rear, u), low, rear),
            at(s(rear, t), low, rear),
          ],
          tile
        )
        const m = (t + u) / 2
        k.box(s(top, m), sag(m) + 0.03, -top, (r(top) - l(top)) / n + 0.03, 0.13, 0.26, 'slate:#7a523e')
      }
      k.box(w / 2, eaves - 0.33, 0.33, w + 0.2, 0.14, 0.1, 'enamel:#24282a')
      k.box(w / 2, eaves - 0.2, 0.16, w + 0.1, 0.05, 0.36, '#4d443c')
      stack(k, 8.75, -top - 0.35, 0.6, 0.6, 9.3, 10.75, 'stock:#9b6248', 1)
      stack(k, 1.2, -top - 0.4, 0.5, 0.5, 9.3, 10.35, 'stock:#9b6248', 1)
      downpipe(k, w - 0.06, foot(w), eaves - 0.4, 'enamel:#24282a', -0.5)
      // Lower back parts to the yard.
      pitch(
        k,
        [
          at(q[1][0], 4.1, 7),
          at(q[2][0], 4.1, 6.9),
          at(q[3][0], 4.1, q[3][1]),
          at(q[4][0], 4.1, q[4][1]),
          at(l(6.9), 4.1, 6.9),
        ],
        'metal:#8d9298'
      )
      along(k, [r(rear), -rear], [l(rear), -rear], (run) => {
        plate(k, rect(0, 3.9, run, low), [], plaster)
        for (const x of [2.2, run - 2.4]) leaf(k, x, 5.3, 0.02, 0.9, 0.95, 2, 3, joinery)
      })
    })
    // Gable ends, timbered above the neighbours.
    for (const right of [true, false]) {
      const [c, d] = right ? [p[0], p[1]] : [p[4], p[5]]
      along(k, c, d, (run) => {
        const z = (x: number) => (right ? x : run - x),
          y = (x: number) => {
            const e = z(x)
            return e < top ? eaves + ((ridge - eaves) * e) / top : ridge - ((ridge - 6.35) * (e - top)) / 4.1
          }
        const end = Math.min(run, 7.2),
          low = footOf(k, site, c, d),
          o = right ? 0 : run - end
        // The wall steps back under each jetty.
        const line = (
          [
            [jetty.shop, low],
            [end, low],
            [end, ridge - ((ridge - 6.35) * (end - top)) / 4.1 - 0.06],
            [top, ridge - 0.06],
            [0.02, eaves - 0.04],
            [0.02, 5],
            [0.33, 5],
            [0.33, 2.88],
            [jetty.shop, 2.88],
          ] as [number, number][]
        ).map(([e, h]): [number, number] => [right ? e : run - e, h])
        plate(k, right ? line : line.reverse(), [], plaster)
        if (o > 0) plate(k, rect(0, low, o, 4.1), [], gault)
        for (const e of [0.1, 0.75, 1.35, 2.0, 2.65, 3.25, 3.9, 4.6]) {
          const x = right ? e : run - e
          k.box(x, (5 + y(x)) / 2 - 0.05, 0.012, 0.15, y(x) - 5.15, 0.05, oak)
        }
        k.box(right ? 2.4 : run - 2.4, 7, 0.014, 4.7, 0.17, 0.06, oak)
        const [f, g, h] = [0, top, 6].map((e) => (right ? e : run - e))
        strip(k, [f, y(f) - 0.18, 0.05], [g, ridge - 0.15, 0.05], 0.22, 0.07, oak)
        strip(k, [g, ridge - 0.15, 0.05], [h, y(h) - 0.15, 0.05], 0.22, 0.07, oak)
        verge(k, [f, y(f) - 0.02, 0.12], [g, ridge - 0.02, 0.12], '#5a4436', 0.12, 0.06)
      })
    }
    // Plain walls to the yard.
    for (const i of [1, 2, 3])
      along(k, p[i], p[i + 1], (run) => {
        plate(k, rect(0, footOf(k, site, p[i], p[i + 1]), run, 4.12), [], gault)
        if (i !== 3) return
        k.box(1.2, 1.05, 0.03, 0.95, 2.1, 0.08, 'enamel:#3c4642')
        k.box(3.4, 1.7, 0.02, 1.1, 1.1, 0.07, joinery)
        k.box(3.4, 1.7, 0.045, 0.96, 0.96, 0.03, glass)
        k.box(3.4, 1.7, 0.06, 0.05, 0.96, 0.03, joinery)
      })

    return true
  },
}
export default model
