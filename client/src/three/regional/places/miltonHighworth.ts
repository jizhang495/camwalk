import { terrain, type Kit } from '../../kit'
import { signal } from '../coleridgeRoadParts'
import { kerbed } from '../huntingdonRoad'
import { dashes, zebra } from '../laidPavement'
import { bollard, cycle } from '../madingleyFurniture'
import { bend, blisters, dropped, kerb, low, part, stationsOf, strip, stripe } from '../madingleyRoad'
import { beacon, bollard as post, stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { lampColumn, pave, shrub } from '../placeParts'
import {
  arms,
  beacons,
  east,
  highworth,
  keepLeft,
  lamps,
  north,
  posts,
  type Approach,
} from './plans/miltonHighworth'
import { centre, polar } from './plans/highworthIsland'

// Highworth, Hugh Venables, 26 July 2024, photo 8208434. The parallel
// crossing is finished, the orange sleeves over the signal heads temporary.
// https://www.geograph.org.uk/photo/8208434
// Jozef Hall's October view shows the stagger through the northeast arm.
// Three two-stage signal crossings, the fourth a give-way and parallel zebra.
// https://www.bbc.co.uk/news/articles/cd7x02qy9gwo
// https://www.greatercambridge.org.uk/news/milton-road-update-september-2024
// The positions of splitters, planting, signal heads and stripe intervals
// between the mapped lanes, crossings and street-lamps are estimates.
const road = 'asphalt:#6d7072',
  foot = 'asphalt:#888782',
  white = 'marking:#deddd5',
  red = 'asphalt:#9c635e'
const concrete = 'pavement:#c3bfb5'
const sides = [-1, 1] as const

// The kerbs flare away from the crossing into a roundabout of two lanes.
// Close the small gaps between adjacent arms with the circular arcs.
const circle = (radius: number) => Array.from({ length: 64 }, (_, i) => polar((i * Math.PI) / 32, radius))
function edge(arm: Approach, side: -1 | 1) {
  const { at, long, crossing, outside } = arm
  const i = side < 0 ? 0 : 1
  const s = crossing[i],
    r = outside[i]
  const tip = arm === east ? 4 : arm === north ? 4.76 : 4.38
  return bend([
    ...at(18, side * 12.65),
    0,
    ...at(20.8, side * 8.7),
    4.8,
    ...at(s, r),
    4,
    ...at(s + 2.28, r * 0.92),
    3.6,
    ...at(long, side * tip),
    0,
  ])
}
function high(side: -1 | 1) {
  const { at } = highworth
  return bend([
    ...at(18, side * 12.65),
    0,
    ...at(22.4, side * 7.32),
    4.9,
    ...at(27.2, side * 4.82),
    4.4,
    ...at(33.6, side * 3.58),
    3.4,
    ...at(39.6, side * 2.95),
    0,
  ])
}
function* kerbs(k: Kit) {
  pave(k, circle(22), -0.014, road)
  const divider = circle(17.56)
  dashes(k, [...divider, divider[0]], 2.4, 2.29, 0.112)
  yield
  const ordered = [...arms, highworth]
  const angles = [...arms.map((a) => -a.angle), 2 * Math.PI - highworth.yaw(0)]
  for (const [j, arm] of ordered.entries()) {
    const lines = sides.map((side) => ('outside' in arm ? edge(arm, side) : high(side)))
    pave(k, [...lines[0], ...lines[1].slice().reverse()], -0.01, road)
    for (const [i, side] of sides.entries()) {
      const line = lines[i]
      const stop = 'outside' in arm ? arm.at(arm.crossing[i] + 1, arm.outside[i]) : arm.at(35.4, side * 3.45)
      terrain(k, () => {
        kerb(
          k,
          low(dropped(line, [stop, line.at(-1)!], 'outside' in arm ? 2.43 : 3), 1 / 3),
          side,
          false,
          concrete
        )
        const end = stationsOf(line).at(-1)!
        for (const inset of [0.29, 0.47]) {
          stripe(k, part(line, 0.3, end * 0.38), -side * inset, 0.072, 'marking:#d1b75e')
          if ('outside' in arm) stripe(k, part(line, end * 0.84), -side * inset, 0.072, 'marking:#d1b75e')
        }
      })
      yield
    }
    const start = angles[j] + 0.613
    const finish = (angles[j + 1] ?? angles[0] + Math.PI * 2) - 0.613
    const line = Array.from({ length: 7 }, (_, i) => polar(start + ((finish - start) * i) / 6, 22))
    terrain(k, () => {
      kerb(k, { line, lift: line.map(() => 1 / 3) }, -1, false, concrete)
      strip(k, line, -2.19, -0.11, -0.009, -0.009, 'grass:#798146')
    })
    yield
  }
}

function* parallel(k: Kit) {
  const { at, yaw } = highworth
  const island = bend([...at(25.05, -1.61), 0.39, ...at(25.14, 1.45), 0.45, ...at(30.68, 0.26), 0.48], true)
  kerbed(k, island, 'pavers:#c4bdb1')
  for (const sign of keepLeft.slice(0, 2)) stand(k, sign, yaw(0) + Math.PI / 2, () => bollard(k, 0, 0, 0))
  for (const item of posts) post(k, item, 0)
  for (const item of beacons) {
    beacon(k, item, yaw(0))
    stand(k, item, yaw(0), () => {
      // Black shields on either side of the amber globe.
      for (const side of sides) k.cyl(0, 2.97, 0.126 * side, 0.166, 0.166, 0.023, '#202326', 14, Math.PI / 2)
    })
  }
  yield
  // A double row of painted squares along the parallel red strip.
  terrain(k, () => {
    for (const s of [33.18, 35.45]) stripe(k, [at(s, -3.53), at(s, 3.53)], 0, 0.31, white, 0.39, 0.36)
    for (const r of [-1.98, 2.02, 5.47]) cycle(k, ...at(34.3, r), yaw(0) + Math.PI)
    for (const side of sides) {
      blisters(k, at(35.7, side * 3.69), at(38.25, side * 3.48), side * 1.09)
      stripe(k, [at(24.1, 0.33 * side), at(24.1, 6.07 * side)], 0, 0.145, white, 0.54, 0.46)
      stripe(k, [at(24.6, side * 1.87), at(30.48, side * 0.54), at(31.63, side * 0.26)], 0, 0.102, white)
      stripe(k, [at(32.4, side * 0.28), at(32.4, side * 3.43)], 0, 0.15, white, 0.48, 0.48)
    }
  })
  zebra(k, at(37.03, -3.24), at(37.03, 3.24), 2.56)
  yield
}

// Existing Highworth Island heads cover the circulating lanes and the
// inner tips of the islands. The remaining signals face the approaches.
// Set the low crossing displays at the same angle as the button below.
function* stages(k: Kit, a: Approach, i: number) {
  const { at, stage: s, left: l, right: r, angle, outside, crossing } = a
  const back = bend(
    [
      ...at(s + 3.21, l),
      0.37,
      ...at(s + 7.05, l * 0.54),
      0.5,
      ...at(s + 7.14, r * 0.71),
      0.5,
      ...at(s + 3.21, r),
      0.32,
    ],
    true
  )
  kerbed(k, back, 'pavers:#c6c1b7')
  stand(k, keepLeft[i + 2], angle + Math.PI / 2, () => bollard(k, 0, 0, 0))
  pave(k, [at(s - 2.54, l), at(s + 3.31, l), at(s + 3.31, r), at(s - 2.54, r)], -0.002, foot)
  stand(k, a.button, angle, () => {
    k.cyl(0, 0.59, 0, 0.055, 0.057, 1.37, 'metal:#858a88', 9)
    k.box(0, 1.14, 0.104, 0.231, 0.413, 0.127, 'enamel:#dbab29')
    k.box(0, 1.14, 0.172, 0.192, 0.38, 0.017, '#212423')
    k.cyl(0, 1.083, 0.192, 0.039, 0.039, 0.036, '#e3e0d8', 10, Math.PI / 2)
  })
  yield
  for (const [j, side] of sides.entries()) {
    const inner = side < 0 ? l : r
    const edge = outside[j],
      d = crossing[j]
    terrain(k, () => {
      blisters(k, at(s - 1.04, inner - side * 0.05), at(s + 3.03, inner - side * 0.05), -side * 0.85)
      blisters(k, at(d - 0.08, edge + side * 0.21), at(d + 3.18, edge + side * 0.13), side * 0.97)
      const before = side < 0 ? -3.1 : 3.82
      stripe(k, [at(s + before, inner), at(d + before, edge * 0.96)], 0, 0.19, white)
    })
    yield
  }
  dashes(k, [at(s + 7.6, (l + r) * 0.28), at(a.long, 0)], 1.38, 1.25, 0.112)
  for (const { at: point, head, green } of a.poles) {
    signal(k, point, [head], green)
    stand(k, point, head, () => {
      // The deep black shades hide the lower aspects from other lanes.
      for (const y of [2.75, 3.05]) {
        for (const side of sides) k.box(0.113 * side, y, 0.35, 0.014, 0.221, 0.18, 'matte:#1c2021')
        for (let h = 0; h < 6; h++) k.box(0, y - 0.101 + h * 0.04, 0.35, 0.213, 0.009, 0.18, 'matte:#262929')
      }
      k.at(0, 0, 0, Math.PI / 2, () => {
        k.box(0, 2.13, 0.096, 0.234, 0.371, 0.123, 'enamel:#d59927')
        k.box(0, 2.13, 0.166, 0.202, 0.33, 0.03, '#28282b')
        k.cyl(
          0,
          green ? 2.2 : 2.06,
          0.184,
          0.049,
          0.049,
          0.01,
          green ? '!#c54329' : '!#52ad6c',
          10,
          Math.PI / 2
        )
      })
    })
    yield
  }
}

function* tracks(k: Kit) {
  // The one-way circuit runs straight across Highworth. The walking
  // surface is outside each red arc and meets the flush landings.
  const paths = [
    bend([
      959.2, -1674.3, 0, 964.5, -1680.9, 8, 965.7, -1684.9, 5, 967.1, -1710.2, 7, 969.9, -1715.2, 4, 976.9,
      -1719.8, 4, 979.3, -1720.4, 5, 1002.6, -1717.9, 3, 1011.2, -1718.1, 9, 1018.8, -1720.4, 0,
    ]),
    bend([
      1029.6, -1709.4, 0, 1022.9, -1703, 5, 1021.7, -1699.2, 5, 1020.7, -1685.5, 6, 1021.4, -1676.6, 5, 1020,
      -1672.6, 0,
    ]),
    bend([1007.6, -1663.6, 0, 1003.5, -1663.1, 4, 976.9, -1665.1, 8, 968.1, -1662.5, 0]),
  ]
  for (const [i, line] of paths.entries()) {
    terrain(k, () => {
      strip(k, line, -3.11, -1.03, -0.005, -0.005, foot)
      strip(k, line, -1.03, 0.99, -0.004, -0.004, red)
      strip(k, line, -1.07, -0.99, -0.001, -0.001, white)
      if (i === 0) {
        // The colour continues under the Highworth crossing.
        strip(k, [highworth.at(34.3, -3.64), highworth.at(34.3, 3.64)], -1.11, 1.11, -0.003, -0.003, red)
      }
    })
    yield
  }
  // Mapped zebras across the cycle track, including the two ends of the
  // south-arm crossing. They stop at the width of the red track.
  for (const [x, z, u, v] of [
    [1011.22, -1718.08, 0.17, 0.98],
    [1022.87, -1703.03, 0.88, 0.47],
    [1021.38, -1676.58, 1, 0.06],
    [976.85, -1665.06, 0.09, -0.99],
    [964.49, -1680.89, 0.88, 0.47],
  ])
    zebra(k, [x - u, z - v], [x + u, z + v], 1.94)
  yield
  // Tapered waiting areas between the circulating track and road.
  for (const a of arms) {
    for (const [i, side] of sides.entries()) {
      const { at, outside, crossing } = a,
        r = outside[i],
        s = crossing[i]
      pave(
        k,
        [
          at(s - 4.66, r * 1.26),
          at(s, r),
          at(s + 4, r * 0.87),
          at(s + 4, r + side * 2.34),
          at(s, r + side * 2.44),
          at(s - 4.61, r * 1.26 + side * 1.31),
        ],
        -0.006,
        'pavers:#bbb9af'
      )
      yield
    }
  }
  terrain(k, () => strip(k, [east.at(28.63, -12.3), east.at(37.44, -2.97)], -0.93, 0.93, -0.004, -0.004, red))
  const { at } = highworth
  pave(
    k,
    [at(25, -7.99), at(27, -4.71), at(33.55, -3.6), at(32.71, -6.7), at(31.73, -8.94)],
    -0.005,
    'pavers:#bdb7ac'
  )
  for (let i = 0; i < 6; i++) shrub(k, ...at(22.49 + i * 0.44, -10.91 + i * 0.24), 0.59, '#818848')
  yield
}

export default {
  *paint(k) {
    yield* kerbs(k)
    yield* tracks(k)
    yield* parallel(k)
    for (const [i, a] of arms.entries()) yield* stages(k, a, i)
    for (const p of lamps) {
      lampColumn(k, ...p, Math.atan2(centre[0] - p[0], centre[1] - p[1]), 9.87)
      yield
    }
  },
} satisfies Place
