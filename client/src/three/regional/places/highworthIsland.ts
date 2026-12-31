import { rng } from '../../../art/pixel'
import type { Vec2 } from '../../../geo'
import { absolute, rigid, terrain, type Kit } from '../../kit'
import { leafCard } from '../../plants'
import { signal } from '../coleridgeRoadParts'
import type { Point } from '../homeFinish'
import { casement } from '../homeFronts'
import { homePlans, toWorld, type HomePlan } from '../homePlan'
import { arrow } from '../madingleyFurniture'
import { bend, kerb, kerbTop, strip, stripe } from '../madingleyRoad'
import { letterBox } from '../millFixtures'
import type { Place } from '../placePainters'
import { gravelUV, pave } from '../placeParts'
import { polar, post, radius, signals } from './plans/highworthIsland'

// The new roundabout at Highworth Avenue has a planted island, three
// split pedestrian and cycle crossings and a zebra across the avenue.
// Keep the mapped paths and the circulating lane under the paint.
// https://www.greatercambridge.org.uk/news/milton-road-update-june-2024
// https://www.greatercambridge.org.uk/news/milton-road-update-september-2024
const level = 0.076,
  white = 'marking:#e1dfd4',
  cycle = 'asphalt:#a36d5e'
const degree = Math.PI / 180

function island(k: Kit) {
  const edge = Array.from({ length: 72 }, (_, i) => polar(5 * i * degree, radius))
  const bed = edge.map((_, i) => polar(i * 5 * degree, 10.911 + 0.588 * Math.sin(i * 0.264)))
  terrain(k, () => {
    strip(k, edge, -0.342, 0, -0.005, -0.005, 'asphalt:#938f88', true)
    strip(k, edge, 0, 0.157, level, level + 0.003, 'castConcrete:#aba69b', true)
    edge.forEach(([x, z], i) => {
      const [u, v] = edge[(i + 1) % edge.length]
      k.groundWall([x, -0.018, z], [x, level, z], [u, level, v], [u, -0.018, v], 'castConcrete:#726b65')
    })
    k.convexGround([...edge].reverse(), level - 0.008, 'aggregate:#59432e')
    // The organic edge of each band widens and narrows around the trunks.
    strip(k, bed, 0.019, 1.598, level + 0.002, level + 0.002, 'aggregate:#61503a', true)
    for (const a of [1.5, 88.5, 176.4, 263.7]) {
      const t = a * degree
      const [x, z] = polar(t, 18.237)
      arrow(k, x, z, Math.PI - t, 0)
    }
  })
  pave(k, bed, level - 0.003, 'grass:#858843')
}

// The distance across the carriageway is fixed by the opposite ends of
// the cycle path. Parallel zebra only at Highworth. Elsewhere the
// lights control crossing points marked with three rows of studs.
function crossing(k: Kit, line: Vec2[], parallel = false) {
  terrain(k, () => {
    if (!parallel) {
      for (const side of [-3.402, -1.251, 1.211]) stripe(k, line, side, 0.109, white, 0.118, 0.382)
      return
    }
    strip(k, line, -1.163, 1.163, -0.003, -0.003, cycle)
    stripe(k, line, 0, 0.066, white, 0.938, 0.756)
    stripe(k, line, -1.171, 0.093, white)
    stripe(k, line, 1.212, 0.116, white, 0.346, 0.304)
    const [a, b] = [line[0], line.at(-1)!]
    const distance = Math.hypot(b[0] - a[0], b[1] - a[1])
    const count = Math.floor(distance / 0.926)
    const c = (b[0] - a[0]) / distance,
      s = (b[1] - a[1]) / distance
    const at = (u: number, v: number): Vec2 => [a[0] + u * c + v * s, a[1] + u * s - v * c]
    for (let j = 0; j < count; j++) {
      const x = ((j + 0.5) * distance) / count
      stripe(k, [at(x, 1.364), at(x, 3.402)], 0, 0.474, white)
    }
  })
}

function refuge(k: Kit, degrees: number, near: number, far: number, across: number, width: number) {
  const t = degrees * degree
  const p = (length: number, side: number) => polar(t, length, across + side)
  const lane = bend(
    [...p(near, -width), 0.503, ...p(near, width), 0.477, ...p(far, 0.898), 0.343, ...p(far, -0.892), 0.315],
    true
  )
  pave(k, lane, kerbTop - 0.003, 'aggregate:#b0a999')
  terrain(k, () => {
    kerb(k, { line: lane, lift: lane.map(() => 1) }, -1, true, 'aggregate:#948a80')
    stripe(
      k,
      [
        p(near + 1.432, -width - 0.455),
        p(near - 0.312, -width - 0.473),
        p(near - 0.399, width + 0.493),
        p(near + 1.422, width + 0.45),
      ],
      0,
      0.114,
      white
    )
    stripe(k, [p(near + 0.294, width + 0.561), p(near + 0.397, width + 4.616)], 0, 0.212, white)
  })
}

function planting(k: Kit) {
  const random = rng(54127)
  absolute(k, () => {
    // A wide central carpet and an uneven, open outer band of mulch.
    const leaves = ['#99aa71', '#90b46b', '#9faf6f', '#c1af77']
    for (let i = 0; i < 395; i++) {
      const t = i * 2.39996,
        r = Math.sqrt((i + 0.25) / 395) * 12.971
      const [x, z] = polar(t + 0.029 * random(), r)
      const border = r > 10.673,
        violet = r > 8.06 && r < 10.096 && Math.sin(t * 3) > -0.126
      if (border && random() < 0.62) continue
      // Arching sprays with a few violet tips among the taller clumps.
      const tint = border ? '#ae995d' : leaves[i % leaves.length]
      const y = k.ground(x, z) + level - 0.056
      const high = (border ? 0.216 : violet ? 0.554 : 0.321) + random(0.238)
      for (let j = 0; j < (border ? 5 : 8); j++) {
        const a = t + 2.392 * j,
          c = Math.cos(a),
          s = Math.sin(a)
        const out = (0.18 + random(0.47)) * (border ? 0.66 : 1)
        const half = 0.141 + random(0.097)
        const height = high * (1.16 - out * 0.75)
        leafCard(
          k,
          (u, v) => [x + c * out * v - s * half * u, y + height * v, z + s * out * v + c * half * u],
          tint,
          [0.53, 1.19]
        )
        if (violet && j < 3)
          leafCard(
            k,
            (u, v) => [
              x + c * out * (0.76 + v * 0.34) - s * 0.048 * u,
              y + height * (0.74 + v * 0.57),
              z + s * out * (0.76 + v * 0.34) + c * 0.048 * u,
            ],
            '#c770f5',
            [1.11, 2.42]
          )
      }
    }
  })
}

// On the Milton Road frontage the windows over the door arches have
// three narrow lights on a tapered bracket. Use the surveyed house
// levels so that the upper frames meet the underside of the eaves.
// https://www.rightmove.co.uk/house-prices/details/33cddadd-61be-4c89-b0f8-74d53c4bd293
function oriel(k: Kit, home: HomePlan) {
  const { frame, datum, door, eaves, seed } = home
  const trim = '#ede9de'
  const low = eaves - 1.991
  const bends: Vec2[] = [
    [-0.604, -0.01],
    [-0.324, 0.267],
    [0.324, 0.267],
    [0.604, -0.01],
  ]
  const [x, z] = toWorld(frame, [door, 0])
  rigid(k, datum, () =>
    k.at(x, 0, z, Math.atan2(-frame.dz, frame.dx), () => {
      // The bracket flares upwards, then meets a slightly wider drip.
      const offsets: Vec2[] = [
        [0.094, -0.882],
        [0.211, -0.531],
        [0.543, -0.259],
        [1.019, -0.081],
        [1.069, 0],
      ]
      const point = ([u, v]: Vec2, [scale, y]: Vec2): Point => [u * scale, low + y, v * scale]
      for (let i = 1; i < bends.length; i++) {
        const a = bends[i - 1],
          b = bends[i]
        const dx = b[0] - a[0],
          dz = b[1] - a[1]
        for (let j = 1; j < offsets.length; j++) {
          const below = offsets[j - 1],
            above = offsets[j]
          k.tri(point(a, below), point(b, below), point(a, above), trim)
          k.tri(point(a, above), point(b, below), point(b, above), trim)
        }
        k.tri([0, low, 0], point(a, offsets[4]), point(b, offsets[4]), trim)
        k.at((a[0] + b[0]) * 0.5, 0, (a[1] + b[1]) * 0.5, Math.atan2(-dz, dx), () =>
          casement(k, 0, low, Math.hypot(dx, dz) + 0.043, 1.56, 0, 1, 'top', trim, seed, 0.059)
        )
      }
      k.box(0, low - 0.862, 0.028, 0.139, 0.106, 0.109, trim)
      k.box(0, low + 1.596, 0.134, 1.237, 0.093, 0.396, trim)
    })
  )
}

function miltonDrive(k: Kit, { frame }: HomePlan) {
  const apron: Vec2[] = [
    [-2.637, 0],
    [6.856, 0],
    [6.856, -1.689],
    [2.954, -1.697],
    [2.933, -10.797],
    [-2.699, -10.123],
  ]
  pave(
    k,
    apron.map((p) => toWorld(frame, p)),
    -0.005,
    'aggregate:#c6a678',
    gravelUV
  )
}

export default {
  *paint(k) {
    for (const id of ['w166364349', 'w176778428', 'w176778425']) {
      const home = homePlans.get(id)![0]
      oriel(k, home)
      if (id === 'w166364349') miltonDrive(k, home)
    }
    yield
    island(k)
    // Elizabeth II box beside the crossing. The exact cap profile is
    // estimated. https://www.theedkins.co.uk/postboxes/directory.htm
    rigid(k, k.ground(...post), () => k.at(post[0], 0, post[1], -0.883, () => letterBox(k)))
    // The approach to the east lobby of 2 Highworth Avenue. Leave the
    // grass in front of the bays and stop beneath the crossing surface.
    // https://www.rightmove.co.uk/house-prices/details/0eecb67e-69b3-4444-a7b0-6df00e345c2a
    pave(
      k,
      [
        [997.53, -1731.01],
        [999.62, -1731.41],
        [1004.75, -1732.49],
        [1007.69, -1734.5],
        [1009.39, -1740.38],
        [1012.45, -1738.13],
        [1012.93, -1729.36],
        [1016.41, -1723.47],
        [1017, -1720.88],
        [1013.07, -1718.72],
        [1009.66, -1718.19],
        [1009.64, -1719.67],
        [1004.05, -1720.29],
        [1000.05, -1723.6],
        [997.72, -1726.73],
      ],
      -0.032,
      'aggregate:#c3a77f',
      gravelUV
    )
    yield
    refuge(k, -39.3, 21.979, 26.757, -0.765, 1.854)
    refuge(k, 143.8, 21.747, 23.237, 0.219, 1.432)
    refuge(k, 51.99, 22.219, 27.149, -3.739, 1.922)
    yield
    for (const [at, yaw, go] of signals) signal(k, at, [yaw], go)
    terrain(k, () => {
      for (const [, yaw] of signals.slice(6)) {
        const t = Math.PI - yaw
        stripe(k, [polar(t, 14.491), polar(t, 21.819)], 0, 0.209, white)
      }
    })
    // Crossings of both Milton Road arms, Elizabeth Way and Highworth.
    crossing(k, [
      [1011.2, -1718.1],
      [1014.2, -1709.3],
    ])
    crossing(k, [
      [1015.8, -1707.4],
      [1022.9, -1703],
    ])
    crossing(k, [
      [976.9, -1665.1],
      [975.1, -1672.7],
    ])
    crossing(k, [
      [973.5, -1674.8],
      [964.5, -1680.9],
    ])
    crossing(k, [
      [1020, -1672.6],
      [1015.6, -1669.4],
    ])
    crossing(k, [
      [1012.5, -1667.1],
      [1007.6, -1663.6],
    ])
    crossing(
      k,
      [
        [969.9, -1715.2],
        [976.9, -1719.8],
      ],
      true
    )
    yield
    planting(k)
    yield
  },
} satisfies Place
