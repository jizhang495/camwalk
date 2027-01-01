import type { Feature, Vec2 } from '../../geo'
import { foundationLevel } from '../foundations'
import type { Kit } from '../kit'
import { coat, face, type Coat } from './homeFinish'
import { casement, paintWall, segment, type Hole } from './homeFronts'
import { glazed, houseDoor, pitched, sheet, stack, type P3 } from './placeParts'
import { row, yaw } from './places/plans/grantchesterHoneysuckle'

// Grantchester D04 B803, Nos. 38, 36 and 34, from south to north.
// https://www.rightmove.co.uk/house-prices/details/81f6ed66-2ba8-4e97-b72c-0b00c2ef6bef
// The undated lead photograph shows the lower wing, paired stacks and
// two unequal gables. EA 2022 TL4055 shows one long ridge, short lower
// returns and a third gable. Its position is tied to the mapped row.
const trim = 'enamel:#eeeae5'
const pipe = 'enamel:#393c40'
const red = 'plainClay:#7a5043'
const eaves = 5.16
const ridge = 8.24
const back = 4.31
const top = -3.58

const breaks: Vec2[] = [
  [0, 0],
  [6.77, -0.14],
  [12.84, -0.26],
  [19.56, 0],
]
const rear: Vec2[] = [
  [-0.34, -7.16],
  [6.48, -7.23],
  [12.95, -7.41],
  [19.33, -7.31],
]
const houses = [
  {
    gable: 4.23,
    half: 2.28,
    high: 7.36,
    wall: 'render:#e8e6d6',
    door: 'enamel:#435041',
    tiles: 'plainClay:#655347',
  },
  {
    gable: 8.86,
    half: 1.74,
    high: 6.86,
    wall: 'render:#bcb6af',
    door: 'enamel:#434d57',
    tiles: 'plainClay:#635046',
  },
  {
    gable: 15.12,
    half: 1.97,
    high: 7.09,
    wall: 'render:#e1d9c7',
    door: 'enamel:#4a5144',
    tiles: 'plainClay:#69584b',
  },
]
const light = (x: number, low: number, w: number, h: number, lights = 2): Hole => ({
  x,
  low,
  w,
  top: low + h,
  lights,
  deep: 0.127,
  kind: 'window',
})
const door = (x: number): Hole => ({ x, low: 0.035, w: 1.06, top: 2.15, lights: 0, deep: 0.22, kind: 'door' })

function wall(
  k: Kit,
  [x, z]: Vec2,
  b: Vec2,
  finish: Coat,
  height: number,
  holes: Hole[],
  doorPaint = pipe,
  peak: Vec2[] = [],
  end = height
) {
  const w = Math.hypot(b[0] - x, b[1] - z)
  const level = k.scope === 'district' ? k.ground(6.77, 0) : 0
  const tops: Vec2[] = [[0, height]]
  tops.push(...peak)
  tops.push([w, end])
  k.at(x, 0, z, Math.atan2(z - b[1], b[0] - x), () => {
    // The rear yards rise about 35 cm from the common roof datum.
    for (const hole of holes) {
      if (hole.kind !== 'door' || k.scope === 'building') continue
      const dy = k.ground(hole.x, 0.11) - level
      hole.low += dy
      hole.top += dy
    }
    paintWall(k, { w, base: -0.62, tops, holes, paint: () => finish })
    for (const o of holes) {
      if (o.kind === 'door') {
        k.at(o.x, o.low, -o.deep, 0, () => {
          houseDoor(k, 0, 0, doorPaint)
          k.box(0, 0.985, 0.086, 0.253, 0.064, 0.021, 'metal:#a28957')
        })
      } else {
        casement(
          k,
          o.x,
          o.low,
          o.w,
          o.top - o.low,
          -o.deep,
          o.lights,
          'bars',
          trim,
          0,
          undefined,
          o.low > 2 ? 'glass:#737d89' : 'glass:#566467'
        )
        k.box(o.x, o.low - 0.04, -0.015, o.w + 0.16, 0.078, 0.249, o.low > 3 ? trim : red)
      }
    }
  })
}

function street(k: Kit, i: number, plaster: Coat) {
  const { gable, half, high, door: colour } = houses[i]
  const a = breaks[i],
    b = breaks[i + 1]
  const c = gable - a[0],
    w = b[0] - a[0]
  const gate = [1.17, 4.69, 5.17][i]
  // The pitched front carries a shallow red head and a band above
  // the divided upper lights. Only No. 38 has the square inset.
  const apertures = [door(gate), light(c, 1.03, 1.92, 1.39, i === 0 ? 4 : 3), light(c, 3.87, 1.62, 1.21, 3)]
  wall(k, a, b, plaster, eaves, apertures, colour)
  k.at(a[0], 0, a[1], Math.atan2(a[1] - b[1], w), () => {
    // Only the window bay rises above the eaves. Keep the shoulders
    // clear of render where the cross roof meets the main pitch.
    const peak: Vec2[] = [
      [c - half, eaves],
      [c + half, eaves],
      [c, high],
    ]
    face(
      k,
      peak.map(([x, y]): P3 => [x, y, 0]),
      plaster,
      peak
    )
    const curve = segment(c, 2.085, 2.662, 0.171, 0)
    for (const [j, p] of curve.slice(1).entries()) {
      const [x, y] = curve[j]
      k.rod(x, y, 0.023, p[0], p[1], 0.023, 0.042, red, 5)
    }
    k.box(c, 5.217, 0.022, 2 * half - 0.247, 0.055, 0.071, red)
    if (i === 0) k.box(c, 6.148, 0.029, 0.375, 0.402, 0.068, 'plainClay:#a76951')
    const hand = i === 0 ? 0.378 : w - 0.33
    k.rod(hand, -0.276, 0.054, hand, 4.49, 0.054, 0.042, pipe, 6)
    k.rod(hand, 4.49, 0.054, hand, 4.87, 0.235, 0.042, pipe, 6)
    if (i === 0) {
      k.box(2.044, 1.885, 0.042, 0.145, 0.184, 0.09, 'enamel:#525358')
      // Short offset between the two gables feeds the second downpipe.
      k.rod(6.21, -0.26, 0.057, 6.21, 3.89, 0.057, 0.046, pipe, 6)
      k.rod(6.21, 3.89, 0.057, 6.71, 4.19, 0.118, 0.046, pipe, 6)
      k.rod(6.71, 4.19, 0.118, 6.71, 4.97, 0.23, 0.046, pipe, 6)
    }
  })
}

// Split the long pitch round each front gable. Carry the gutters to
// the valleys and leave the head of each upper window clear.
function roof(k: Kit, i: number) {
  const { tiles, gable: c, half, high } = houses[i]
  const [l, z0] = breaks[i],
    [r, z1] = breaks[i + 1]
  const lip = eaves - 0.181
  const y = high + 0.071
  const edge = (u: number): P3 => [u, lip, z0 + ((u - l) / (r - l)) * (z1 - z0) + 0.24]
  const above = (u: number): P3 => [u, y, edge(u)[2] + (top - edge(u)[2]) * ((y - lip) / (ridge - lip))]
  const a: P3 = [l, ridge, top],
    b: P3 = [r, ridge, top]
  const tip: P3 = [c, y, edge(c)[2] + 0.041]
  const foot = half + 0.15
  const left = edge(c - foot),
    right = edge(c + foot)
  sheet(k, [edge(l), left, above(c), above(l)], tiles)
  sheet(k, [right, edge(r), above(r), above(c)], tiles)
  sheet(k, [above(l), above(r), b, a], tiles)
  sheet(k, [tip, above(c), left], tiles)
  sheet(k, [above(c), tip, right], tiles)
  k.rod(...tip, ...above(c), 0.063, tiles, 7)
  for (const corner of [left, right]) {
    k.rod(...corner, ...tip, 0.046, red, 6)
    k.rod(...corner, ...above(c), 0.049, 'metal:#746c67', 6)
  }
  for (const [from, to] of [
    [edge(l), left],
    [right, edge(r)],
  ]) {
    const [x, h, z] = from
    k.rod(x, h - 0.037, z, to[0], h - 0.037, to[2], 0.065, pipe, 7)
    k.rod(x, h - 0.053, z - 0.115, to[0], h - 0.053, to[2] - 0.115, 0.095, 'matte:#918574', 4)
  }
  const eave = (j: number): P3 => [rear[j][0], back - 0.171, rear[j][1] - 0.184]
  sheet(k, [eave(i + 1), eave(i), a, b], tiles)
  k.rod(...eave(i), ...eave(i + 1), 0.061, pipe, 7)
  k.rod(...a, ...b, 0.078, tiles, 8)
  if (i < 2) {
    const x = r - 0.16
    stack(k, x, -2.96, 6.8, 9.69, 'mixedStock:#99674d:#af9070:0.87', 3)
    for (const h of [8.19, 9.41]) k.box(x, h, -2.96, 1.263, 0.084, 0.715, 'brick:#845b47')
  }
}

// The south wing is in the listing photograph and 2022 surface, just
// outside the footprint of No. 38. Its rear is lower than the terrace.
function wing(k: Kit) {
  const wallPaint = coat('render:#f0e2b4')
  const from: Vec2 = [-3.32, -0.89],
    to: Vec2 = [-3.32, -7.16]
  wall(k, from, [0, -0.89], wallPaint, 4.79, [
    light(1.68, 0.94, 1.56, 1.21, 3),
    light(1.68, 3.51, 1.58, 1.11, 3),
  ])
  wall(k, to, from, wallPaint, 4.38, [light(1.49, 0.93, 1.24, 1.27)], pipe, [[3.13, 7.49]], 4.79)
  wall(k, rear[0], to, wallPaint, 4.38, [light(1.41, 0.88, 1.12, 1.18)])
  const tiles = 'plainClay:#805f49'
  const a: P3 = [-3.39, 7.54, -4.03],
    b: P3 = [0, 7.54, -4.03]
  sheet(k, [[-3.39, 4.64, -0.68], [0, 4.64, -0.68], b, a], tiles)
  sheet(k, [[0, 4.2, -7.38], [-3.39, 4.2, -7.38], a, b], tiles)
  k.rod(...a, ...b, 0.068, tiles, 7)
  k.rod(-3.39, 4.598, -0.657, 0, 4.598, -0.657, 0.062, pipe, 7)
  k.rod(-3.26, -0.28, -0.833, -3.26, 4.579, -0.833, 0.04, pipe, 6)
  k.rod(0.037, 4.79, 0.101, 0.037, 8.27, top, 0.056, trim, 6)
}

// Follow the mapped ends and their shallow lean-tos. Back windows,
// lower doors and the short north return are not in the street view.
function backRooms(k: Kit, i: number, finish: Coat) {
  const a = rear[i],
    b = rear[i + 1],
    width = b[0] - a[0]
  const upper = light(width / 2, 2.98, 1.41, 1.13)
  if (i === 1) {
    wall(k, b, a, finish, back, [upper, door(1.41), light(4.2, 0.93, 1.56, 1.27)])
    return
  }
  wall(k, b, a, finish, back, [upper])
  const lo: Vec2 = i === 0 ? [-0.57, -11.97] : [13.55, -10.45]
  const hi: Vec2 = i === 0 ? [6.22, -12.31] : [19.22, -10.63]
  const lip = 2.58
  wall(k, hi, lo, finish, lip, [door(1.08), light(i === 0 ? 4.67 : 3.84, 0.88, 1.63, 1.19)])
  wall(k, a, lo, finish, 3.16, [], pipe, [], lip)
  wall(k, hi, b, finish, lip, [], pipe, [], 3.16)
  sheet(
    k,
    [
      [hi[0], lip, hi[1]],
      [lo[0], lip, lo[1]],
      [a[0], 3.16, a[1]],
      [b[0], 3.16, b[1]],
    ],
    'metal:#69665f'
  )
  k.rod(lo[0], lip - 0.019, lo[1], hi[0], lip - 0.019, hi[1], 0.063, pipe, 6)
}

export function terrace(k: Kit, site: Feature) {
  const i = site.id === 'w201277399' ? 0 : site.id === 'w201277398' ? 1 : 2
  const plaster = coat(houses[i].wall)
  // Adjacent footprints have different median ground levels. Take the
  // same datum at the middle party wall to join the roofs exactly.
  const grade = k.scope === 'district' ? k.ground(...row(6.77, 0)) - foundationLevel(site) : 0
  k.at(-1551.2, grade, 2727.7, yaw, () => {
    street(k, i, plaster)
    roof(k, i)
    backRooms(k, i, plaster)
    if (i === 0) {
      wall(k, rear[0], breaks[0], plaster, back, [], pipe, [[3.58, ridge]], eaves)
      wing(k)
    }
    if (i === 2) {
      wall(k, breaks[3], rear[3], plaster, eaves, [light(3.53, 3.04, 1.17, 1.19)], pipe, [[3.58, ridge]], back)
    }
  })
}

// No. 40 is set back off the service drive. In the 2022 EA TL4055
// surface the east end stands about a metre higher than the west.
// Use the three measured pitches on the mapped T. The glazing pattern
// and finish are estimates, with no view into this private house.
export function detached(k: Kit, site: Feature) {
  const [x, z] = site.points[7]
  const angle = Math.atan2(z - site.points[0][1], site.points[0][0] - x)
  const level = k.scope === 'district' ? foundationLevel(site) : 0
  const wall = 'mixedStock:#ad9373:#c1b397:0.84'
  const finish = 'plainClay:#64534a'
  k.at(x, 0, z, angle, () => {
    const span = (u: number, v: number, w: number, d: number, eaves: number, ridge: number) =>
      k.at(u, 0, v, 0, () => {
        k.box(0, eaves / 2 - 0.27, 0, w, eaves + 0.54, d, wall)
        pitched(k, { w: w / 2, d: d / 2, eaves, ridge, wall, finish, over: 0.19, verge: 0.13 })
      })
    span(2.08, -3.521, 4.16, 7.02, 4.22, 7.13)
    span(7.94, -3.36, 7.74, 6.72, 5.04, 8.1)
    span(6.28, -8.06, 7.32, 5.12, 4.86, 7.2)

    const lights = (u: number, y: number, w = 1.5) =>
      glazed(k, u, y, w, 1.21, { transom: 0.72, lights: w > 1.6 ? 3 : 2, frame: trim })
    const base = k.scope === 'building' ? 0 : k.ground(5.41, 0.23) - level
    houseDoor(k, 5.41, base + 0.035, 'enamel:#454d4a')
    lights(2.13, 0.98, 1.83)
    lights(2.13, 2.72)
    lights(5.41, 3.32, 1.19)
    for (const y of [0.98, 3.32]) {
      lights(7.86, y)
      lights(10.34, y)
    }
    k.at(11.81, 0, -3.36, Math.PI / 2, () => {
      lights(-0.97, 3.38, 1.13)
      lights(1.33, 0.99, 1.34)
    })
    k.at(6.28, 0, -10.62, Math.PI, () => {
      for (const u of [-1.95, 1.95]) for (const y of [0.92, 3.19]) lights(u, y)
    })
    k.at(0, 0, -3.49, -Math.PI / 2, () => lights(-0.74, 0.97))
  })
}
