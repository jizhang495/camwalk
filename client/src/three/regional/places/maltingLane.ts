import type { Vec2 } from '../../../geo'
import { rng } from '../../../art/pixel'
import { absolute, terrain, type Kit } from '../../kit'
import { clump } from '../../plants'
import { leafDrift } from '../groveParts'
import { noWaiting } from '../laidPavement'
import { kerb, low, dropped, stationsOf, strip } from '../madingleyRoad'
import { lane, laneLine } from '../maltingLanePlan'
import { eastWall, laneWall, pergolaWall } from '../newnhamHousePlan'
import { bins as wheeled, column, parked, stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { boardFence } from '../placeParts'
import { beside } from '../ruralParts'
import { tiled } from '../stationRoadParts'
import {
  apron,
  bed,
  bins,
  cars,
  cornerFence,
  farBack,
  farKerb,
  gateFlags,
  lamps,
  northBack,
  northKerb,
  patches,
  roundel,
  setts,
  signs,
  southBack,
  southKerb,
  street,
  tarmac,
  walk,
  westBack,
  westKerb,
  yellow,
} from './plans/maltingLane'

// The photographs stand in plans/maltingLane.ts. The patches of the tarmac are placed by eye.
const tar = 'asphalt:#b0a89c',
  old = 'asphalt:#918d87',
  pale = 'asphalt:#c3bdb3',
  footTar = 'asphalt:#9c9791',
  bricks = 'pavers:#a6ae9b',
  flags = 'pavement:#c9c2b3',
  basalt = 'stone:#666a6c',
  granite = 'stone:#a9a69f',
  gutter = 'setts:#77736a',
  cobbles = 'setts:#c2c7c9',
  white = 'marking:#d9d7cb',
  red = 'asphalt:#a9584e',
  steel = 'metal:#9aa0a1'

const cottageKerb = southKerb.filter(([x]) => x >= lane.west && x <= lane.cottage)

/** A pavement with its kerb. The ground stands to the left of the kerb line. */
function footway(k: Kit, line: Vec2[], back: Vec2[], finish: string, edge: string, drops: Vec2[] = []) {
  tiled(k, [...line, ...[...back].reverse()], 0.016, finish)
  terrain(k, () => kerb(k, low(dropped(line, drops), 0.6), -1, false, edge))
}

function* road(k: Kit) {
  tiled(k, tarmac, -0.014, tar)
  yield
  for (const [s, right, long, wide, light] of patches) {
    const at = (u: number, v: number) => street.at(s + u * long, right + v * wide)
    // Breaks at the ends of the repairs beside the pergola.
    const patch =
      s > 72 && s < 85
        ? [
            at(-0.5, -0.4),
            at(-0.18, -0.48),
            at(0.39, -0.5),
            at(0.49, -0.29),
            at(0.46, 0.18),
            at(0.5, 0.45),
            at(-0.21, 0.5),
            at(-0.46, 0.36),
          ]
        : [at(-0.5, -0.46), at(0.47, -0.5), at(0.5, 0.45), at(-0.45, 0.5)]
    tiled(k, patch, light ? -0.009 : -0.0105, light ? pale : old)
  }
  tiled(k, setts, -0.006, cobbles, 0.82)
  yield
  tiled(k, apron, -0.002, footTar)
  tiled(k, bed, -0.002, 'soil:#57483a')
  // The brick footway of the lane runs to the wall. At the road it is tarmac, as in 2021.
  const turn = 7
  footway(k, southKerb.slice(0, turn), southBack.slice(0, 3), footTar, granite)
  footway(k, southKerb.slice(turn - 1), southBack.slice(2), bricks, basalt, [[-316, 510]])
  yield
  // Keep the setts above the dark channel of the standard kerb at −5 mm.
  terrain(k, () => {
    strip(k, southKerb.slice(turn - 1), 0.01, 0.4, -0.001, -0.003, gutter)
    // Litter caught under the chestnut and in the gutter opposite (8337677).
    leafDrift(k, pergolaWall, 0.43, -0.005, '#af9367')
    leafDrift(k, cottageKerb, 0.37, 0.004, '#a08a58')
    leafDrift(
      k,
      [
        [lane.loft, laneLine(lane.loft)],
        [lane.piles, laneLine(lane.piles)],
      ],
      0.24,
      0.022,
      '#8c8d57'
    )
  })
  footway(k, northKerb, northBack, flags, granite)
  tiled(k, gateFlags, 0.045, flags)
  footway(k, westKerb, westBack, footTar, granite)
  terrain(k, () => strip(k, westKerb.slice(-2), 0.01, 0.27, -0.001, -0.003, gutter))
  footway(k, farKerb, farBack, footTar, granite)
  yield
  for (const line of yellow) noWaiting(k, line)
  tiled(k, walk, -0.003, footTar)
}

/** Red patch with a white ring and the figure 20, read by a driver who comes from Newnham Road. */
function speed(k: Kit) {
  const [x, z] = street.at(roundel.s, roundel.right),
    yaw = street.yaw(roundel.s) - Math.PI / 2
  terrain(k, () =>
    k.at(x, 0, z, yaw, () => {
      // Local X runs to the right of the driver and Z back towards him.
      const [w, h] = [0.98, 1.85],
        ring = (r: number, n = 20) =>
          Array.from({ length: n }, (_, i): Vec2 => {
            const a = (-2 * Math.PI * i) / n
            return [r * w * Math.cos(a), r * h * Math.sin(a)]
          })
      k.convexGround(ring(1.06), -0.007, red)
      const [out, inside] = [ring(0.86), ring(0.76)]
      out.forEach((p, i) => {
        const j = (i + 1) % out.length,
          at = ([u, v]: Vec2): [number, number, number] => [u, -0.003, v]
        k.tri(at(p), at(out[j]), at(inside[j]), white)
        k.tri(at(p), at(inside[j]), at(inside[i]), white)
      })
      const bar = (u: number, v: number, l: number, d: number) => {
        const [a, b, c, e] = [u - l / 2, u + l / 2, v - d / 2, v + d / 2]
        k.convexGround([[a, c], [a, e], [b, e], [b, c]], -0.003, white) // prettier-ignore
      }
      for (const v of [-0.8, 0, 0.8]) bar(-0.3, v, 0.42, 0.16)
      bar(-0.135, -0.4, 0.09, 0.64)
      bar(-0.465, 0.4, 0.09, 0.64)
      for (const u of [0.135, 0.465]) bar(u, 0, 0.09, 1.76)
      for (const v of [-0.8, 0.8]) bar(0.3, v, 0.24, 0.16)
    })
  )
}

/** Red disc with a white bar on a grey post. */
function noEntry(k: Kit) {
  const flat = Math.PI / 2
  k.cyl(0, 1.35, 0, 0.038, 0.038, 2.8, steel, 10)
  k.cyl(0, 2.42, 0.05, 0.31, 0.31, 0.02, steel, 24, flat)
  k.cyl(0, 2.42, 0.066, 0.3, 0.3, 0.014, 'enamel:#b9282b', 24, flat)
  k.box(0, 2.42, 0.078, 0.46, 0.1, 0.012, '#eceae1')
  for (const y of [2.3, 2.54]) k.box(0, y, 0.025, 0.1, 0.04, 0.05, steel)
  k.cyl(0, 2.8, 0.06, 0.06, 0.06, 0.12, '#4d5254', 8)
}

/** Short tufts in the joints, thickest under the pergola and by the drain. */
function weeds(k: Kit) {
  const r = rng(733)
  const tuft = (x: number, z: number, y: number, height: number) =>
    clump(k, [x, k.ground(x, z) + y, z], height, 0.1 + r(0.13), r() > 0.33 ? '#90a959' : '#728344', {
      seed: r(6.28),
      cards: 6,
    })
  absolute(k, () => {
    for (const line of [pergolaWall, laneWall, eastWall.slice(0, 2)]) {
      const end = stationsOf(line).at(-1)! - 0.35
      for (let s = 0.25; s < end; s += (line === pergolaWall ? 0.1 : 0.85) + r(0.54)) {
        const { x, z } = beside(line, s, 0.04 + r(0.08))
        tuft(x, z, -0.016, 0.08 + r(0.13))
      }
    }
    for (let x = lane.piles; x < lane.loft; x += 0.12 + r(0.49))
      tuft(x, laneLine(x) - 0.03 - r(0.06), 0.014, 0.04 + r(0.08))
    const end = stationsOf(cottageKerb).at(-1)!
    for (let s = 1; s < end; s += 0.24 + r(1.07)) {
      const { x, z } = beside(cottageKerb, s, 0.03 + r(0.04))
      tuft(x, z, -0.005, 0.04 + r(0.07))
    }
  })
}

function* paint(k: Kit) {
  yield* road(k)
  speed(k)
  yield
  boardFence(k, cornerFence, 1.85, '#8a6f4e')
  // Joints between the upright boards, on the side of the street.
  cornerFence.slice(1).forEach((b, i) => {
    const a = cornerFence[i],
      long = stationsOf([a, b])[1],
      yaw = Math.atan2(a[1] - b[1], b[0] - a[0])
    for (let s = 0.14; s < long; s += 0.145)
      stand(k, [a[0] + ((b[0] - a[0]) * s) / long, a[1] + ((b[1] - a[1]) * s) / long], yaw, () =>
        k.box(0, 1, -0.018, 0.012, 1.6, 0.008, 'matte:#6b5f4c')
      )
  })
  yield
  for (const { at, yaw } of signs) stand(k, at, yaw, () => noEntry(k))
  for (const { at, yaw, high } of lamps) column(k, at, yaw, high)
  wheeled(k, bins)
  weeds(k)
  yield
  parked(k, cars)
}
export default { paint, ribbon() {} } satisfies Place
