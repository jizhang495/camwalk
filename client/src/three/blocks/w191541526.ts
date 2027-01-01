import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import {
  black,
  fan,
  footway,
  front,
  planes,
  rect,
  shopfront,
  slate,
  stone,
  wall,
  type Light,
} from '../regional/bridgeLaneParts'
import { laneMouth } from '../regional/bridgeLaneStreet'
import { coteBlind, coteBoard, coteMenu, coteGlass } from '../regional/coteShopfront'
import { barDining, cornerDining } from '../regional/coteDining'
import { plate, type Point } from '../regional/magdaleneRiver'
import { stack } from '../regional/magdaleneStreet'
import { axes } from '../regional/quaysidePlan'
import { downpipe, paveWay } from '../regional/quaysideParts'
import { along } from '../regional/wallFrame'
import type { BuildingDetail } from './types'

// 21–24 Bridge Street, Grade II, list entry 1121967: gault brick of about 1835
// in two heights, with a rounded corner to Thompson's Lane on every storey and
// a dark shopfront that follows it.
// https://commons.wikimedia.org/wiki/File:21-24_Bridge_Street,_Cambridge.jpg (14 August 2022)
// https://www.geograph.org.uk/photo/7906678 (28 July 2023)
// https://www.geograph.org.uk/photo/7061831 (5 June 2021)
// Parapets and roofs follow the 2022 lidar surface. The yard side is an estimate.
// The 2024 refit is visible in the restaurant gallery and in June 2025.
// https://www.cote.co.uk/restaurant/cambridge
const gault = 'stock:#c3d0d4',
  navy = 'enamel:#154670',
  navyDark = 'enamel:#12334d',
  tall = 10.6,
  lower = 9.3,
  shop = 3.85,
  low = 3.35,
  radius = 1.6

const first = (x: number, sill: number, guard = false): Light => ({
  x,
  sill,
  w: 1.04,
  h: sill > 4 ? 1.9 : 1.75,
  guard,
})
const second = (x: number, sill: number): Light => ({ x, sill, w: 1, h: 1.48 })

/** Coping and the shallow brick band under it. */
function parapet(k: Kit, w: number, top: number) {
  k.box(w / 2, top + 0.04, -0.12, w + 0.04, 0.09, 0.36, 'stone:#b9ad94')
  k.box(w / 2, top - 0.42, 0.012, w, 0.075, 0.06, gault)
}

const model: BuildingDetail = {
  id: 'w191541526',
  name: '21–24 Bridge Street',
  aliases: ['Côte Brasserie'],
  view: [-6.5, -580.5, -1, -590.2, 4.6],
  wall: gault,
  roof: slate,
  eaves: tall,
  mass(k, site) {
    const p = site.points
    if (p.length !== 12) return false
    const base = k.scope === 'building' ? -0.12 : -0.6
    const F = axes(p[0], p[1]),
      L = axes(p[1], p[2]),
      pt = (s: number, h: number, d: number): Point => {
        const [x, z] = F.map([s, d])
        return [x, h, z]
      }
    // The rounded corner, from the end of one straight wall to the start of the other.
    const turn = Math.acos(
      ((p[1][0] - p[0][0]) * (p[2][0] - p[1][0]) + (p[1][1] - p[0][1]) * (p[2][1] - p[1][1])) / F.w / L.w
    )
    const cut = radius * Math.tan(turn / 2),
      c = F.map([F.w - cut, radius]),
      n = 9,
      t1 = F.map([F.w - cut, 0])
    const start = Math.atan2(t1[1] - c[1], t1[0] - c[0])
    const arc = Array.from({ length: n + 1 }, (_, i): Vec2 => {
      const a = start - (turn * i) / n
      return [c[0] + radius * Math.cos(a), c[1] + radius * Math.sin(a)]
    })
    const t2 = arc[n]
    // Flags round the corner to the kerb.
    if (k.scope !== 'building') {
      terrain(k, () =>
        k.convexGround(
          [c, ...arc.map(([x, z]): Vec2 => [c[0] + (x - c[0]) * 3.5, c[1] + (z - c[1]) * 3.5])],
          -0.036,
          'flags:#c4bdb0'
        )
      )
      laneMouth(k)
    }

    // Nos 23 and 24, one brick step lower.
    along(k, p[11], p[0], (w) => {
      footway(k, w, 2.2)
      shopfront(
        k,
        0,
        w,
        base,
        navy,
        [
          { l: 0.4, r: 4.75, bays: 4, sill: 0.62 },
          { l: 5.15, r: 6.1, bays: 1, door: true },
          { l: 6.5, r: w - 0.35, bays: 4, sill: 0.62 },
        ],
        { foot: -0.08, head: 2.72, low: 2.8, high: low, panel: navyDark, clear: true, bar: 2.4 }
      )
      front(k, w, low, lower, gault, [
        ...[2, 4.1, 7.3, 9.5].map((x) => first(x, 3.72, true)),
        ...[2, 4.1, 7.3, 9.5].map((x) => second(x, 6.5)),
      ])
      parapet(k, w, lower)
      coteBlind(k, 0.4, 4.8, false, true)
      coteBlind(k, 6.45, w - 0.3, false, false)
      coteMenu(k, 4.942, 1.55)
      coteGlass(k, 0.4, 4.75, 2.72, 4, false)
      coteGlass(k, 6.5, w - 0.35, 2.72, 4)
      barDining(k, w)
      downpipe(k, 5.72, low + 0.1, lower - 0.75, 'enamel:#8d928f', 0.08)
      k.box(5.72, lower - 0.68, 0.1, 0.24, 0.26, 0.2, 'enamel:#8d928f')
      downpipe(k, w - 0.14, low + 0.1, lower - 0.3, black, 0.08)
      coteBoard(k)
    })

    // Nos 21 and 22.
    along(k, p[0], t1, (w) => {
      footway(k, w + 1.2, 2.2)
      shopfront(
        k,
        0,
        w,
        base,
        navy,
        [
          { l: 0.35, r: 1.3, bays: 1, door: true },
          { l: 1.6, r: 4.75, bays: 4, sill: 0.6 },
          { l: 5.2, r: w - 0.12, bays: 4, sill: 0.6 },
        ],
        { foot: 0.05, head: 3.16, low: 3.26, high: shop, panel: navyDark, clear: true, bar: 2.78 }
      )
      front(k, w, shop, tall, gault, [
        ...[1.15, 3.2, 5.45, 7.4].map((x) => first(x, 4.35, true)),
        ...[1.15, 3.2, 5.45].map((x) => second(x, 7.25)),
        { ...second(7.4, 7.25), h: 1.6, blank: gault },
      ])
      parapet(k, w, tall)
      coteBlind(k, 1.45, 4.95, true, true)
      coteBlind(k, 5.1, w + 0.1, true, false)
      coteMenu(k, 0.138, 1.814)
      coteGlass(k, 1.6, 4.75, 3.16, 4, false)
      coteGlass(k, 5.2, w - 0.12, 3.16, 4)
      cornerDining(k)
    })
    for (let i = 0; i < n; i++)
      along(k, arc[i], arc[i + 1], (w) => {
        plate(k, rect(0, base, w, 0.66), [], navy)
        plate(k, rect(0, 3.16, w, shop), [], navy)
        plate(k, rect(0, shop, w, tall), [], gault)
        plate(k, rect(0, 0.66, w, 3.16), [], 'plateGlass:#849ca3', -0.113)
        if (i % 3 === 0) k.box(0, 1.91, -0.1, 0.07, 2.54, 0.12, navy)
        k.box(w / 2, 3.13, -0.1, w, 0.08, 0.1, navy)
        k.box(w / 2, 0.64, 0, w + 0.05, 0.08, 0.2, navy)
        k.box(w / 2, 2.78, -0.1, w, 0.05, 0.08, navy)
        k.box(w / 2, 3.54, 0.05, w + 0.02, 0.56, 0.14, navy)
        k.box(w / 2, shop + 0.03, 0.11, w + 0.1, 0.09, 0.24, navy)
        parapet(k, w, tall)
      })
    // The updated lettering sits directly above the rounded window.
    k.at(c[0], 0, c[1], Math.PI / 2 - (start - turn / 2), () => {
      k.sign(0, 3.538, radius + 0.147, 1.068, 0.291, 'CÔTE', 'transparent', '#e4c89c', 0, {
        border: false,
        weight: 600,
        height: 0.83,
        tracking: 0.044,
        pixelsPerMetre: 370,
      })
      k.box(0, 2.486, 1.218, 1.366, 0.475, 0.029, '#c4b8a1')
      k.box(0, 2.248, 1.219, 1.358, 0.025, 0.036, '#f0e7d4')
      k.box(0, 2.574, 0.967, 0.013, 1.387, 0.013, black)
      k.ball(0, 2.021, 0.967, 0.116, 0.119, 0.116, 'light:#ffdc9f')
    })

    // Return to Thompson's Lane, with the side door at its right end.
    along(k, t2, p[2], (w) => {
      paveWay(k, -1, w + 0.4, 0.1, 'flags:#c4bdb0', 1.7)
      const end = 4.65
      shopfront(
        k,
        0,
        w,
        base,
        navy,
        [
          { l: 0.12, r: 3.75, bays: 2, sill: 0.62 },
          { l: 4.05, r: end - 0.02, bays: 1, door: true },
        ],
        { foot: 0.1, head: 3.16, low: 3.26, high: shop, panel: navyDark, clear: true, bar: 2.78 }
      )
      front(k, w, shop, tall, gault, [
        first(0.95, 4.35, true),
        first(3.65, 4.35, true),
        second(0.95, 7.25),
        second(3.65, 7.25),
      ])
      parapet(k, w, tall)
      const letters = { border: false, weight: 500, height: 0.62, tracking: 0.04, pixelsPerMetre: 260 }
      coteGlass(k, 0.12, 3.75, 3.16, 4)
      k.sign(1.9, 3.54, 0.15, 1.21, 0.301, 'CÔTE', 'transparent', '#e4c89c', 0, letters)
      k.sign(0.568, 4.108, 0.049, 1.081, 0.2, 'THOMPSON’S LANE', '#ece9df', '#20231f', 0, {
        weight: 600,
        height: 0.5,
        pixelsPerMetre: 300,
      })
      downpipe(k, w - 0.1, shop + 0.1, tall - 0.4, black, 0.08)
    })

    // Roofs behind the parapets. The high one is hipped towards the corner.
    const high = tall - 0.35,
      back = F.map([0, 9.85])
    const ridge1 = pt(0, 11.75, 5),
      ridge2 = pt(5.2, 11.5, 4)
    const up = ([x, z]: Vec2, h = high): Point => [x, h, z]
    planes(k, [[up(p[0]), up(t1), ridge2, ridge1]], slate)
    fan(k, [...arc.map((q) => up(q)), up(p[2])], ridge2, slate)
    planes(
      k,
      [
        [up(p[2]), up(p[3]), ridge2],
        [up(p[3], 10), up(p[4], 10), ridge2],
        [up(p[4], 10), up(back, 10), ridge1, ridge2],
      ],
      slate
    )
    wall(k, p[2], p[3], base, high + 0.05, gault)
    wall(k, p[3], p[4], base, high, gault)
    along(k, p[4], back, (w) =>
      front(k, w, base, 10.02, gault, [
        { x: w / 2, sill: 4.6, w: 0.95, h: 1.5 },
        { x: w / 2, sill: 7.6, w: 0.95, h: 1.4 },
      ])
    )
    // West gable of the high part, above the lower roof.
    along(k, back, p[0], (w) => {
      plate(
        k,
        [
          [0, 7],
          [w, 7],
          [w, tall],
          [w - 0.3, tall],
          [w - 5, 11.76],
          [0, 10],
        ],
        [],
        gault
      )
    })
    // The lower pair with its ridge along the street.
    const deep = 7.4,
      l1 = F.local(p[11])[0],
      l2 = F.local(p[10])
    planes(
      k,
      [
        [up(p[11], lower - 0.3), up(p[0], lower - 0.3), pt(0, 10.35, 4.2), pt(l1 + 0.05, 10.35, 4.2)],
        [pt(l1 + 0.05, 10.35, 4.2), pt(0, 10.35, 4.2), pt(0, 8.7, deep), pt(l2[0], 8.7, deep)],
      ],
      slate
    )
    const rear: [Vec2, Vec2] = [F.map([0, deep]), F.map([l2[0], deep])]
    along(k, p[10], p[11], (w) =>
      plate(
        k,
        [
          [0, base],
          [w, base],
          [w, lower],
          [w - 0.3, lower],
          [w - 4.2, 10.36],
          [0, 9.3],
        ],
        [],
        gault
      )
    )
    wall(k, rear[1], p[10], base, 9.3, gault)
    along(k, rear[0], rear[1], (w) =>
      front(k, w, 3.2, 8.72, gault, [
        { x: 7.4, sill: 4.4, w: 0.95, h: 1.5 },
        { x: 9.6, sill: 4.4, w: 0.95, h: 1.5 },
        { x: 7.4, sill: 6.7, w: 0.95, h: 1.3 },
        { x: 9.6, sill: 6.7, w: 0.95, h: 1.3 },
      ])
    )
    // A stair wing in two storeys, then the low kitchens towards the yard.
    const wing: Vec2[] = [
      [-6, deep],
      [0, deep],
      [0, 10.3],
      [-6, 10.3],
    ].map((q) => F.map(q as Vec2))
    for (const [a, b] of [
      [1, 2],
      [2, 3],
      [3, 0],
    ])
      wall(k, wing[a], wing[b], 3.2, 7.95, gault)
    planes(k, [wing.map((q) => up(q, 7.93))], 'matte:#7d8183')
    const yard = [back, p[5], p[6], p[7], p[8], p[9], p[10], p[0]]
    planes(k, [yard.map((q) => up(q, 3.3))], 'matte:#85898b')
    wall(k, back, p[5], base, 3.4, gault)
    for (let i = 5; i < 10; i++)
      along(k, p[i], p[i + 1], (w) => {
        const lights: Light[] =
          i === 7
            ? [2.2, 6, 9.6].map((x) => ({ x, sill: 1.1, w: 1.1, h: 1.35 }))
            : i === 9
              ? [4, 8, 12].map((x) => ({ x, sill: 1.1, w: 1.1, h: 1.35 }))
              : []
        front(k, w, base, 3.42, gault, lights)
        k.box(w / 2, 3.45, -0.08, w + 0.04, 0.08, 0.3, stone)
      })
    k.at(...([p[0][0], 0, p[0][1]] as Point), Math.atan2(p[0][1] - p[1][1], p[1][0] - p[0][0]), () => {
      stack(k, -0.5, -3.4, 0.7, 1.9, 8.8, 12.7, gault, 4)
      stack(k, 4.6, -5.4, 1.7, 0.7, 10.4, 12.7, gault, 4)
      stack(k, 8.9, -5.9, 0.7, 1.2, 9.9, 12.5, gault, 3)
      stack(k, l1 + 0.5, -4.4, 0.7, 1.3, 9, 11.9, gault, 3)
    })
    return true
  },
}
export default model
