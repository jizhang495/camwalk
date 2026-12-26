import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { length, yawOf } from '../../streetPlan'
import { flags, kerbside, pave } from '../castleEndGround'
import { coat } from '../homeFinish'
import { parkedCar } from '../parking'
import type { Place } from '../placePainters'
import { shrub } from '../placeParts'
import { stand } from '../yardParts'
import {
  cars,
  endGate,
  endWall,
  flightWide,
  flights,
  hillGarden,
  hillWalls,
  lane,
  linkWall,
  pound,
  sideWall,
  terraceWalls,
  wallThick,
} from './plans/honeyMews'

// Ground and walls of Honey Hill Mews:
//   rightmove.co.uk/properties/159609680 (reduced 16 January 2026) and 173691092 (added
//   25 March 2026), agents' photographs, looked at only: paved mews, end wall and gate,
//   tree on its grass triangle, parking bays before the front
//   Agent's photographs of School House (August 2025), looked at only: terrace garden from
//   the air, stone-capped walls and black handrails of both flights
//   https://www.geograph.org.uk/photo/4949668 (14 May 2016), gravel, flags and wisteria
// The walls along Honey Hill, the gardens behind them, the wall between the mews and these
// gardens, and the plants were not seen from the street and are illustrative.
const buff = coat('gault:#b98f62').tint,
  yellow = coat('gault:#b7a175').tint,
  stone = 'stone:#a9a294',
  black = 'metal:#1f2224',
  blocks = 'herringbone:#d9d2c6',
  gravel = 'aggregate:#cfc5b0',
  lawn = 'grass:#8a9f58',
  bark = 'matte:#5e4e3e'

type P3 = [number, number, number]
/** Brick wall whose foot and cap follow the ground. */
function wall(k: Kit, line: Vec2[], high: number, tint: string, cap = stone, thick = wallThick) {
  line.slice(1).forEach((b, i) => {
    const a = line[i],
      d = length(a, b),
      n = Math.max(1, Math.round(d / 1.6)),
      // Close the outer corner of each bend
      grow = [i ? thick / 2 : 0, i < line.length - 2 ? thick / 2 : 0]
    terrain(k, () => {
      const at = (s: number, side: number, y: number): P3 => [
        a[0] + ((b[0] - a[0]) * s) / d - ((b[1] - a[1]) * side) / d,
        y,
        a[1] + ((b[1] - a[1]) * s) / d + ((b[0] - a[0]) * side) / d,
      ]
      const quad = (c: P3[], uv: Vec2[], finish: string) => {
        k.tri(c[0], c[1], c[2], finish, [uv[0], uv[1], uv[2]])
        k.tri(c[0], c[2], c[3], finish, [uv[0], uv[2], uv[3]])
      }
      const [from, to] = [-grow[0], d + grow[1]],
        t = thick / 2,
        lip = t + 0.045
      for (let j = 0; j < n; j++) {
        const [l, r] = [from + ((to - from) * j) / n, from + ((to - from) * (j + 1)) / n]
        for (const s of [t, -t]) {
          const [u, v] = s > 0 ? [l, r] : [r, l],
            e = Math.sign(s) * lip
          quad([at(u, s, -0.35), at(v, s, -0.35), at(v, s, high - 0.08), at(u, s, high - 0.08)], [[u, -0.35], [v, -0.35], [v, high - 0.08], [u, high - 0.08]], tint)
          quad([at(u, e, high - 0.08), at(v, e, high - 0.08), at(v, e, high), at(u, e, high)], [[u, 0], [v, 0], [v, 0.08], [u, 0.08]], cap)
          quad([at(u, s, high - 0.08), at(v, s, high - 0.08), at(v, e, high - 0.08), at(u, e, high - 0.08)], [[u, 0], [v, 0], [v, 0.05], [u, 0.05]], cap)
        }
        quad([at(l, lip, high), at(r, lip, high), at(r, -lip, high), at(l, -lip, high)], [[l, 0], [r, 0], [r, 2 * lip], [l, 2 * lip]], cap)
      }
      for (const [s, w] of [
        [from, 1],
        [to, -1],
      ])
        quad([at(s, -t * w, -0.35), at(s, t * w, -0.35), at(s, t * w, high), at(s, -t * w, high)], [[0, -0.35], [thick, -0.35], [thick, high], [0, high]], tint)
    })
  })
}

function mews(k: Kit) {
  pave(
    k,
    [
      [-337.2, -808],
      [-334.5, -808.2],
      [-325.7, -801.7],
      [-328.7, -797.5],
      [-322.7, -792.7],
      [-319.1, -797.6],
      [-308.9, -789.6],
      [-311.9, -785.2],
      [-303.3, -779],
      [-299.4, -784.3],
      [-295.5, -789.7],
      [-305.5, -796.8],
      [-309.5, -799.6],
      [-313, -802.3],
      [-315.3, -804],
      [-318.4, -806],
      [-321.3, -808],
      [-327.9, -812.7],
      [-337.4, -820.2],
      [-341, -813.4],
    ],
    -0.012,
    blocks
  )
  // Apron along the garages, a hand of concrete behind a dark edge
  pave(k, [[-321.2, -808], [-318.4, -806], [-315.3, -804], [-313, -802.3], [-309.5, -799.6], [-305.5, -796.8], [-306, -796.1], [-310, -798.9], [-313.5, -801.6], [-315.8, -803.3], [-318.9, -805.3], [-321.7, -807.3]], 0.002, 'plaster:#a39d90')
  // Channel along the flats
  const channel: Vec2[] = [
    [-334.9, -809.3],
    [-325.4, -802.4],
    [-318.9, -798.7],
    [-308.6, -790.6],
  ]
  for (const s of [0, 0.12]) pave(k, [...channel.map(([x, z]): Vec2 => [x + s * 0.58, z - s * 0.81]), ...channel.map(([x, z]): Vec2 => [x + (s + 0.1) * 0.58, z - (s + 0.1) * 0.81]).reverse()], 0.004, s ? '#77736b' : 'plaster:#b3ada0')
  // Low beds in the two corners of the court
  pave(k, [[-328.4, -797.3], [-322.7, -792.9], [-323.4, -793.9], [-328.2, -797.9]], 0.01, bark)
}

function ends(k: Kit) {
  wall(k, endWall, 1.82, 'plaster:#e6dcc3', 'plaster:#d3c8ae', 0.24)
  wall(k, sideWall, 1.7, yellow, yellow, 0.24)
  wall(k, linkWall, 2.25, yellow, yellow, 0.24)
  const mid = ([a, b]: Vec2[]): Vec2 => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  stand(k, mid(endGate), yawOf(endGate[1], endGate[0]), () => {
    const w = length(endGate[0], endGate[1])
    k.box(0, 0.88, 0, w, 1.7, 0.05, '#363c45')
    for (let i = 1; i < 7; i++) for (const s of [-1, 1]) k.box(-w / 2 + (i * w) / 7, 0.88, s * 0.027, 0.012, 1.66, 0.006, '#23272d')
    for (const s of [-1, 1]) k.box((s * w) / 2, 0.92, 0, 0.09, 1.9, 0.09, '#2c3138')
  })
  // Green door in the wall between the garages
  const [a, b] = linkWall
  stand(k, [a[0] + (b[0] - a[0]) * 0.36, a[1] + (b[1] - a[1]) * 0.36], yawOf(a, b), () => {
    k.box(0, 1, 0.13, 0.86, 2, 0.05, '#2f5a4c')
    for (let i = 1; i < 6; i++) k.box(-0.43 + i * 0.143, 1, 0.157, 0.012, 1.96, 0.006, '#1f4035')
    for (const s of [-1, 1]) k.box(s * 0.46, 1.03, 0.12, 0.08, 2.1, 0.1, '#264b3f')
    k.box(0, 2.06, 0.12, 1, 0.08, 0.1, '#264b3f')
  })
}

function terrace(k: Kit) {
  for (const [line, high] of terraceWalls) wall(k, line, high, buff)
  // Beds behind the wall, a flagged path, then gravel under the windows
  for (const [l, r] of [
    [-15.7, flights[0] - 0.95],
    [flights[0] + 0.95, flights[1] - 0.95],
    [flights[1] + 0.95, 17],
  ])
    pave(k, [lane(l, -14.4), lane(r, -14.4), lane(r, -16.35), lane(l, -16.35)], 0.02, bark)
  pave(k, [lane(-16, -16.3), lane(17.3, -16.3), lane(17.8, -17.9), lane(-16, -17.9)], -0.005, flags)
  pave(k, [lane(-16, -17.85), lane(17.7, -17.85), lane(14.2, -20.3), lane(6.9, -20.05), lane(-13.9, -19.5), lane(-13.8, -21.5), lane(-16, -21.4)], -0.012, gravel)
  // Steps, with a handrail on either side
  for (const u of flights) {
    const w = flightWide
    pave(k, [lane(u - w / 2, -13.95), lane(u + w / 2, -13.95), lane(u + w / 2, -16.35), lane(u - w / 2, -16.35)], 0.004, flags)
    terrain(k, () => {
      for (let i = 0; i < 5; i++) {
        const [x, z] = lane(u, -14.4 - i * 0.4)
        k.box(x, 0.012, z, w, 0.03, 0.05, '#7b766b', Math.atan2(-0.6008, 0.7994))
      }
    })
    for (const s of [-1, 1]) {
      const at = u + (s * (w - 0.14)) / 2
      terrain(k, () => {
        const [a, b] = [lane(at, -14.35), lane(at, -16.1)]
        k.rod(a[0], 0.86, a[1], b[0], 0.9, b[1], 0.022, black, 6)
        for (const [p, y] of [
          [lane(at, -14.6), 0.86],
          [lane(at, -15.9), 0.89],
        ] as [Vec2, number][]) {
          const [dx, dz] = [0.7994 * s * 0.08, 0.6008 * s * 0.08]
          k.rod(p[0], y, p[1], p[0] + dx, y - 0.05, p[1] + dz, 0.012, black, 5)
        }
      })
    }
  }
}
function* planting(k: Kit) {
  const tints = ['#7a4440', '#5f7f45', '#8b9b4a', '#6f8a45', '#4f7038', '#8a5a58', '#7d9d6a']
  let i = 0
  for (const [from, to] of [
    [-15, flights[0] - 1.5],
    [flights[0] + 1.6, flights[1] - 1.6],
    [flights[1] + 1.6, 16.6],
  ])
    for (let u = from; u < to; u += 1.25) {
      shrub(k, ...lane(u, -15.3 + ((i * 3) % 4) * 0.12), 0.8 + ((i * 5) % 4) * 0.12, tints[(i * 3) % tints.length])
      if (++i % 6 === 0) yield
    }
  yield
  for (const [u, size, tint] of [
    [-11.9, 0.7, '#8f86ad'],
    [-10.8, 0.85, '#7f9a5a'],
    [-9.6, 0.7, '#9a90b8'],
    [10.6, 0.6, '#6f8a45'],
    [16.2, 0.6, '#8b9b4a'],
  ] as const)
    shrub(k, ...lane(u, -18.9), size, tint)
  for (const [x, z] of [
    [-327.6, -797.2],
    [-325.9, -795.9],
    [-324.2, -794.5],
  ])
    shrub(k, x, z, 0.55, '#5f7f45')
}

function* street(k: Kit) {
  // Pavement from the canted corner along the front to the mouth of the lane
  kerbside(k, [pound(-2.6, 0.3), pound(0, 0.02), pound(12.25, 0.02), [-344.6, -792.35], [-345.4, -791.6]], ['w964993390', 'w1113776311', 'w3994561'], flags, 8)
  yield
  pave(k, [pound(-1.9, 2.1), pound(4.2, 2.1), pound(4.4, 4.6), pound(-0.6, 4.6)], 0.012, lawn)
  pave(k, [pound(4.4, 2.05), pound(16.2, 2.05), pound(16.2, 4.62), pound(4.6, 4.62)], 0.004, 'herringbone:#c9a596')
  // Granite edge round the grass and along the bays
  terrain(k, () => {
    const edge = (a: Vec2, b: Vec2) => {
      const d = length(a, b),
        n = Math.max(1, Math.round(d / 0.9))
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n
        k.box(a[0] + (b[0] - a[0]) * t, 0.02, a[1] + (b[1] - a[1]) * t, d / n - 0.012, 0.12, 0.13, 'portland:#a9a59a', yawOf(a, b))
      }
    }
    const [a, b, c, d] = [pound(-1.9, 2.1), pound(4.2, 2.1), pound(4.4, 4.6), pound(-0.6, 4.6)]
    edge(a, b)
    edge(b, c)
    edge(c, d)
    edge(d, a)
    edge(b, pound(16.2, 2.05))
  })
  yield
  for (const { at, yaw, paint, scale } of cars) {
    parkedCar(k, { centre: at, yaw, paint, scale, height: paint % 2 ? 1.05 : 0.982 })
    yield
  }
}

function* gardens(k: Kit) {
  // Lawns between the last block, the end wall, the court houses and Honey Hill
  pave(k, [[-304.2, -764.2], hillGarden(62), hillGarden(36.2), [-282.1, -789.8], [-288.5, -799.3], [-295.4, -789.7], [-299.4, -784.3], [-293.5, -779.8]], -0.02, lawn)
  yield
  for (const line of hillWalls) wall(k, line, 0.55, buff, stone, 0.24)
  yield
  let i = 0
  for (const t of [38, 40.2, 42.6, 45, 50.4, 52.6, 55, 57.6, 60.2]) shrub(k, ...hillGarden(t, 5.5), 0.75 + ((i++ * 3) % 4) * 0.12, ['#5f7f45', '#6f8a45', '#4f7038', '#8b9b4a'][i % 4])
  yield
  // Court of the houses: gravel with a strip of flags along the doors
  pave(k, [[-273.1, -798.3], [-280.1, -803.5], [-271.2, -814.6], [-263.9, -810.3]], -0.012, gravel)
}

function* paint(k: Kit) {
  mews(k)
  yield
  ends(k)
  yield
  terrace(k)
  yield* planting(k)
  yield
  yield* street(k)
  yield
  yield* gardens(k)
}

export default { paint, ribbon: () => {} } satisfies Place
