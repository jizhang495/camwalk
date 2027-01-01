import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { bench } from '../kiteFurniture'
import { twenty } from '../laidPavement'
import { signal } from '../coleridgeRoadParts'
import { lamp } from '../huntingdonFurniture'
import { every, kerbed, path, stone, taper, white } from '../huntingdonRoad'
import { arrow, bollard, cycle, roundel } from '../madingleyFurniture'
import { bend, blisters, dropped, kerb, landing, lip, low, strip, stripe } from '../madingleyRoad'
import type { Place } from '../placePainters'
import { along, pave, shrub } from '../placeParts'
import { edge, stand } from '../yardParts'
import {
  cabinetLine,
  cabinets,
  cornerYaw,
  crossing,
  end,
  gardens,
  islands,
  lights,
  on,
  plateYaw,
  roadName,
  signals,
  heading,
  patch,
  seat,
  warnings,
  zone,
} from './plans/storeyRoadside'

// https://www.geograph.org.uk/photo/6713332, Ben Harris, 25 December 2020.
// Signals between Sherlock Road and Storey’s Way, refuges, lane markings,
// brick piers and grass. See also the newer corner in Geograph 8297952 below.
// Widths estimated from the footways and the rise in the EA TL4055 terrain.
// Match the red lanes at the two seams with storeyCycleway and fitzRoadside.
const half = taper(0, 4.68, 20, 5.3, 60, 5.7, 90, 5.7, 130, 5.15, 165, 5, 185, 5.45, 200, 5.45, end, 5.1)
const line = (side: number, from: number, to: number, inset = 0) =>
  every(from, to).map((s) => on(s, side * (half(s) - inset)))
const red = 'asphalt:#a5665c',
  steel = 'metal:#8d9292'
const both = [-1, 1] as const

function* surface(k: Kit) {
  // Run a central carriageway and the two cycle lanes between matching
  // cross sections. Keep the red finish across the mouths of the side roads.
  const north = line(-1, 0, end),
    south = line(1, 0, end)
  pave(k, [...north, ...south.slice().reverse()], -0.011, 'asphalt:#b9b5ae')
  yield
  for (const side of both) {
    terrain(k, () =>
      strip(k, side < 0 ? north : south, side < 0 ? 0.03 : -1.5, side < 0 ? 1.5 : -0.03, -0.003, -0.003, red)
    )
    yield
    // Distances between turns. The shared asphalt walks are already
    // mapped separately. Keep the grass between the road and the right walk.
    const spans =
      side < 0
        ? [
            [0, 44.9],
            [53.4, 136.7],
            [145.3, 209.9],
          ]
        : [
            [0, 37.7],
            [46.3, 111.9],
            [120.7, 196],
            [196, end],
          ]
    for (const [from, to] of spans) {
      const walk = line(side, from, to)
      const atCrossing = from < crossing && to > crossing
      const drop = on(crossing, side * half(crossing))
      const edge = dropped(walk, [walk[0], walk.at(-1)!, ...(atCrossing ? [drop] : [])], 1.65)
      terrain(k, () => {
        kerb(k, low(edge, 0.48), side, false, stone)
        lip(
          k,
          low(edge, 0.24),
          side,
          side < 0 ? 2.55 : from >= 196 ? 1.3 : 0.36,
          side < 0 || from >= 196 ? -0.001 : -0.016,
          side < 0 || from >= 196 ? path : 'grass:#789953'
        )
        if (atCrossing) landing(k, walk, drop, side * 1.2)
      })
      yield
    }
  }
  // The Oxford Road tactile strip is at the corner on the map, n1501230461.
  terrain(k, () => blisters(k, on(210.23, -6.9), on(210.23, -8.91), -0.85, 'tactile:#cead83'))
  // The footway crosses at ground level between the two pairs of posts.
  pave(k, [on(74.1, 5.88), on(77.41, 5.88), on(77.41, 8.75), on(74.1, 8.75)], 0.002, path)
  // The verge gives way to a broader walk by the parallel crossing.
  pave(
    k,
    [on(196, 5.58), on(200, 5.58), on(205, 5.46), on(210, 5.35), on(end, 5.2), on(end, 9.72), on(200, 9.54)],
    0.001,
    path
  )
  yield
}

function* markings(k: Kit) {
  for (const side of both) {
    // Zigzags alongside the cycle lanes and either side of the centre lane.
    const zig = (from: number, to: number, outer: boolean) => {
      const count = Math.round((to - from) / 1.7)
      const points = Array.from({ length: count + 1 }, (_, i) => {
        const s = from + ((to - from) * i) / count
        return on(
          s,
          side *
            ((outer ? half(s) - 1.5 : 1.43) +
              (i === count ? (to === end ? 0.06 : 0) : i === 0 ? 0 : i % 2 ? 0.22 : -0.22))
        )
      })
      stripe(k, points, 0, 0.1, white)
    }
    terrain(k, () => {
      const runs =
        side < 0
          ? [
              [0, 43],
              [43, 54, 1],
              [54, 60],
              [91, 136],
              [136, 146, 1],
              [146, 209.6],
              [209.6, end, 1],
            ]
          : [
              [0, 37],
              [37, 47, 1],
              [47, 60],
              [91, 111],
              [111, 121, 1],
              [121, 207.5],
            ]
      for (const [a, b, dash] of runs) stripe(k, line(side, a, b, 1.5), 0, 0.11, white, dash, dash)
      if (side > 0) zig(207.5, end, true)
      for (const outer of [true, false]) {
        zig(60, 72.2, outer)
        zig(79.4, 91, outer)
      }
      // White stop line before the studs across each approach.
      const stop = crossing + side * 3.25
      stripe(k, [on(stop, side * 1.25), on(stop, side * 5.63)], 0, 0.23, white)
      const row = crossing + side * 1.56
      stripe(k, [on(row, -5.6), on(row, 5.6)], 0, 0.1, white, 0.1, 0.47)
      for (const [a, b] of [
        [side > 0 ? 15 : 4, 35],
        [55, 59.7],
        [131, 136],
        [146, 155],
      ]) {
        for (const inset of [0.28, 0.46]) stripe(k, line(side, a, b, inset), 0, 0.072, 'marking:#d1b453')
      }
    })
    yield
    for (const s of side < 0 ? [15, 38, 57, 109, 153, 186] : [6.2, 22, 51, 105, 133, 171, 202]) {
      terrain(k, () => cycle(k, ...on(s, side * (half(s) - 0.78)), heading(s) + (side * Math.PI) / 2))
      yield
    }
  }
  // The broad central hatch opens to a turn lane for All Souls Lane.
  terrain(k, () => {
    for (const side of both) {
      const at = (s: number, r: number) => on(s, side * r)
      stripe(k, [at(6, 0.05), at(29, 1.13), at(43, 1.13), at(60, 1.17)], 0, 0.105, white, 2.7, 1.4)
      stripe(k, [at(91, 1.14), at(100.7, 1.12), at(112.4, 0.08)], 0, 0.1, white, 2.6, 1.3)
      stripe(k, [at(176, 0.05), at(196, 0.85), at(199, 0.85), at(208, 0.08)], 0, 0.1, white)
    }
    stripe(k, [on(114, 0), on(141, 0), on(165, 0), on(175, 0)], 0, 0.105, white, 3.5, 2.35)
    for (const s of [
      11, 14, 17, 20, 23, 26, 29, 46, 49, 52, 94, 97, 103, 106, 109, 181, 184, 187, 190, 193, 201, 204,
    ]) {
      const r =
        s < 30
          ? (s - 6) * 0.046
          : s > 175
            ? Math.min((s - 176) * 0.04, (208 - s) * 0.083)
            : s > 100
              ? (112.4 - s) * 0.08
              : 1.04
      stripe(k, [on(s + r * 0.35, -r), on(s - r * 0.35, r)], 0, 0.112, white)
    }
    for (const [s, r, turn] of [
      [36, 0, -1],
      [56, 0, 1],
      [56, 2.63, 0],
      [85, -2.7, 0],
    ] as const)
      arrow(k, ...on(s, r), heading(s) + ((r < 0 ? -1 : 1) * Math.PI) / 2, turn)
  })
  yield
}

function* crossingFurniture(k: Kit) {
  for (const [i, [s, o]] of islands.entries()) {
    const [a, b] = i === 0 ? [s - 0.86, s + 2.74] : i === 1 ? [s - 2.74, s + 0.86] : [s - 1.95, s + 1.95]
    const width = i < 2 ? 1.04 : 0.75
    kerbed(
      k,
      bend(
        [...on(a, -width), 0.56, ...on(b, -width), 0.56, ...on(b, width), 0.56, ...on(a, width), 0.56],
        true
      ),
      'pavers:#aaa395'
    )
    terrain(k, () => bollard(k, ...on(s, o), heading(s) - Math.PI / 2))
    yield
  }
  for (const [i, [s, o]] of signals.entries()) {
    const face = heading(s) + ((i < 2 ? -1 : 1) * Math.PI) / 2
    signal(k, on(s, o), Math.abs(o) < 1 ? [face, face + Math.PI] : [face], true)
    stand(k, on(s, o), face, () => {
      for (const y of [2.66, 3.47]) k.box(0, y, 0, 0.08, 0.062, 0.22, 'metal:#424546')
    })
    yield
  }
  for (const [s, o] of lights) {
    stand(k, on(s, o), heading(s) + (o > 0 ? Math.PI : 0), () => lamp(k))
    yield
  }
}

// The clipped corner, plant cabinets and 20 zone signs in Mr Addlepated's
// April 2026 view across the road. The flats retain their four entrances.
// https://www.geograph.org.uk/photo/8297952
function* oxfordCorner(k: Kit) {
  for (const [s, w, h, tint] of cabinets) {
    stand(k, on(s, cabinetLine), cornerYaw, () => {
      k.box(0, h / 2 - 0.05, 0, w, h + 0.1, 0.48, tint)
      k.box(0, h, 0, w + 0.05, 0.043, 0.53, 'metal:#363b37')
      k.box(0, 0.06, 0, w + 0.02, 0.16, 0.5, 'metal:#222924')
      k.box(0, h / 2, 0.244, 0.012, h, 0.009, '#202322')
      for (const x of [-w * 0.39, w * 0.39]) {
        for (const y of [0.24, h - 0.17]) k.box(x, y, 0.245, 0.13, 0.061, 0.013, 'grate:#272d29')
      }
      k.box(-0.055, h * 0.64, 0.249, 0.032, 0.085, 0.022, steel)
    })
    yield
  }
  for (const point of zone) {
    stand(k, point, cornerYaw, () => {
      k.box(0, 2.07, 0.021, 0.79, 1.08, 0.031, 'metal:#646764')
      k.box(0, 2.07, 0.039, 0.74, 1.03, 0.01, 'enamel:#e8e8e2')
      roundel(k, 0, 0, 0, 20)
      k.sign(0, 1.73, 0.052, 0.63, 0.18, 'ZONE', '#e8e8e2', '#232728', 0, { height: 0.86, border: false })
    })
    yield
  }
  stand(k, roadName, plateYaw, () => {
    for (const x of [-0.46, 0.46]) k.box(x, 0.54, 0, 0.042, 1.26, 0.04, steel)
    k.box(0, 1.1, 0, 1.16, 0.24, 0.04, 'metal:#eceae0')
    k.sign(0, 1.1, 0.022, 1.12, 0.2, 'OXFORD ROAD', '#eceae0', '#232426', 0, { height: 0.7, border: false })
  })
  // Stretched 20 inside the red patch at the entrance. The road itself
  // and the separately mapped walking route keep their original profiles.
  pave(k, [patch(-1.5, -1.94), patch(-1.5, 1.94), patch(1.5, 1.94), patch(1.5, -1.94)], -0.003, red)
  twenty(k, (right, ahead) => patch(right * 1.41, ahead * 1.13))
  yield
}

export default {
  *paint(k) {
    yield* surface(k)
    yield* markings(k)
    yield* crossingFurniture(k)
    for (const boundary of gardens) {
      edge(k, boundary)
      if (boundary.kind === 'wall')
        along(k, boundary.line, 3.35, (size, _, last) => {
          for (const x of last ? [-size / 2, size / 2] : [-size / 2]) {
            k.box(x, 0.87, 0, 0.37, 2.1, 0.38, 'brick:#b3835b')
            k.box(x, 1.956, 0, 0.44, 0.095, 0.45, 'stone:#b9ab94')
          }
        })
      yield
    }
    pave(k, [on(71.78, 9.08), on(73.93, 9.08), on(73.93, 9.91), on(71.78, 9.91)], 0.002, path)
    bench(k, seat, heading(72.85) + Math.PI, 1.65)
    // Hump warning for the turn into Storey's Way and a blue cycle
    // direction plate. The smaller lettering is indistinct in the view.
    const angle = heading(65) - Math.PI / 2
    stand(k, warnings[0], angle, () => {
      const pale = '#e4e3da'
      k.cyl(0, 1.7, 0, 0.037, 0.045, 3.56, steel, 8)
      k.box(0, 3.05, 0.07, 0.7, 1.01, 0.04, pale)
      k.tri([-0.31, 3.02, 0.092], [0.31, 3.02, 0.092], [0, 3.54, 0.092], '#ab302c')
      k.tri([-0.23, 3.07, 0.094], [0.23, 3.07, 0.094], [0, 3.46, 0.094], pale)
      k.cyl(0, 3.09, 0.101, 0.11, 0.11, 0.014, '#202226', 14, Math.PI / 2)
      k.box(0, 3.035, 0.112, 0.23, 0.12, 0.008, pale)
      k.box(0, 3.105, 0.116, 0.32, 0.022, 0.006, '#202226')
      k.sign(0, 2.77, 0.095, 0.61, 0.31, 'Humps →', pale, '#202226', 0, {
        font: 'Arial,sans-serif',
        height: 0.55,
      })
    })
    stand(k, warnings[1], angle, () => {
      k.cyl(0, 1.22, 0, 0.031, 0.035, 2.58, 'metal:#464841', 8)
      k.box(0, 2.34, 0.04, 0.73, 0.41, 0.043, '#29568a')
      k.sign(0, 2.34, 0.065, 0.7, 0.37, '↑ City centre', '#29568a', '#ebe8db', 0, {
        font: 'Arial,sans-serif',
        height: 0.27,
      })
    })
    yield
    // Low planting fills the verge behind the wall and hedge without
    // interfering with the existing drives and pedestrian openings.
    for (const [s, o, r] of [
      [57, -12, 1.28],
      [61, -13, 1.5],
      [68, -12.4, 1.75],
      [108, -12, 1.35],
      [116, -12.1, 1.1],
      [150, -12.4, 1.41],
      [171, -13.3, 1.28],
      [186, -12.1, 1.36],
      [194, -12.5, 1.47],
    ]) {
      shrub(k, ...on(s, o), r, '#526b40')
      yield
    }
    yield* oxfordCorner(k)
  },
} satisfies Place
