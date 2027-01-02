import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { busMarking } from '../busMarking'
import { cafeSet } from '../churchillGlass'
import { signal } from '../coleridgeRoadParts'
import { dashes, zebra } from '../laidPavement'
import { edge, offsetAt, type Offsets } from '../laidStreet'
import { cycle } from '../madingleyFurniture'
import { blisters, dropped, kerb, low, strip, stripe } from '../madingleyRoad'
import { parked, stand } from '../parkerFurniture'
import type { Place } from '../placePainters'
import { cycleStand, lampColumn, pave, shrub } from '../placeParts'
import { lightBicycle } from '../stEdmundsCycles'
import { cars, drive, lamps, milton, posts, racks, signals, stops, table } from './plans/westbrookStops'

// Completed bypasses, low kerbs, paving around the stands, reflective
// timber posts and glass shelters. Leave out temporary works in the photos.
// https://www.greatercambridge.org.uk/news/milton-road-october-monthly-update
// https://www.greatercambridge.org.uk/news/milton-road-update-november-2023
// https://www.greatercambridge.org.uk/news/milton-road-update-january-2024
const { at, yaw, long } = milton
const white = 'marking:#e3dfd6',
  yellow = 'marking:#d1b269',
  stone = 'pavement:#c2bfb8'
const asphalt = 'asphalt:#6d7072',
  path = 'asphalt:#83807e',
  cycleRed = 'asphalt:#985e59'
const eastKerb: Offsets = [
  [0, -4],
  [19, -3.71],
  [61, -3.56],
  [102, -3.75],
  [128, -3.54],
  [141, -3.52],
  [143, -6.31],
  [168, -6.55],
  [171.75, -3.67],
  [long, -4],
]
const westKerb: Offsets = [
  [0, 4],
  [12, 3.54],
  [45, 3.38],
  [76, 3.31],
  [106, 3.72],
  [129, 3.59],
  [153, 3.65],
  [long, 4],
]
const eastTrack: Offsets = [
  [0, -8.44],
  [10, -8.24],
  [30, -8.71],
  [50, -8.55],
  [76, -8.04],
  [101, -7.54],
  [122, -7.53],
  [141, -7.83],
  [158, -8.53],
  [171, -8.54],
  [177, -8.19],
  [184, -8.05],
  [186, -7.95],
  [191.8, -6.32],
  [198.8, -8.52],
]
const westTrack: Offsets = [
  [3.8, 6.96],
  [6, 6.18],
  [24, 5.56],
  [54.6, 5.51],
  [60.79, 5.9],
  [74.87, 5.96],
  [83, 5.5],
  [99.74, 5.97],
  [104.99, 3.54],
]
const centre: Offsets = [
  [0, 0],
  [long, 0],
]
// The rebuilt road tapers around the stops. The track edges lie up to
// 1.08 m either side of their fitted centre lines, including the white kerb.
export const carriageway = [...edge(milton, eastKerb, 0, long), ...edge(milton, westKerb, long, 0)]
export const trackEdge = 1.08
const bypass = (track: Offsets) => edge(milton, track, track[0][0], track.at(-1)![0])
export const cycleTracks = { west: bypass(westTrack), east: bypass(eastTrack) }

function band(k: Kit, line: Vec2[], a: number, b: number, y: number, tint: string) {
  strip(k, line, Math.min(a, b), Math.max(a, b), y, y, tint)
}

function* road(k: Kit) {
  pave(k, carriageway, -0.007, asphalt)
  dashes(k, edge(milton, centre, 21.4, 105.5), 2.76, 2.6, 0.103)
  dashes(k, edge(milton, centre, 111.64, long), 2.84, 2.51, 0.105)
  for (const side of [-1, 1] as const) {
    const west = side > 0
    const kerbs = west ? westKerb : eastKerb
    const track = west ? westTrack : eastTrack
    const line = west ? cycleTracks.west : cycleTracks.east
    const crossings = west
      ? [0, 15.5, 34.13, 91, 99.8, 104.92, 108.51, 117, 124.57, 126.22, 127.87, 145, 152, 162, long]
      : [0, 16, 40.7, 42.8, 50.17, 108.51, 142.1, 170.94, long]
    const curb = edge(milton, kerbs, 0, long)
    const outside: Offsets = west
      ? [
          [0, 7.73],
          [29, 7.86],
          [93, 8.06],
          [long, 7.9],
        ]
      : [
          [0, -10.54],
          [34, -11.22],
          [101, -10.12],
          [121, -10.79],
          [146, -11.98],
          [long, -11.41],
        ]
    pave(k, [...curb, ...edge(milton, outside, long, 0)], -0.008, path)
    terrain(k, () => {
      kerb(
        k,
        low(
          dropped(
            curb,
            crossings.map((s) => at(s, offsetAt(kerbs, s)))
          ),
          1 / 3
        ),
        side,
        false,
        stone
      )
      if (!west) {
        const apron = edge(milton, track, 166, 194)
        band(k, apron, -3.51, -0.92, -0.0065, path)
        band(k, edge(milton, track, 170, 185.2), 1.04, 2.97, -0.0065, path)
      }
      band(k, line, -0.99, 0.99, -0.003, cycleRed)
      for (const border of [-1, 1]) band(k, line, border * 0.94, border * trackEdge, -0.001, stone)
    })
    yield
    for (const s of west ? [14, 49, 81.4, 98] : [14.8, 38.2, 59, 92.4, 114.11]) {
      terrain(k, () => cycle(k, ...at(s, offsetAt(track, s)), yaw(s) + (side * Math.PI) / 2))
      yield
    }
  }
  // The dropped end of the northbound track turns back into Milton
  // Road before the crossing. The west pavement continues separately.
  terrain(k, () => {
    const line = edge(milton, westKerb, 103, long)
    band(k, line, 0.14, 4.15, -0.006, path)
    stripe(k, [at(18.7, 0), at(18.7, 3.49)], 0, 0.18, white)
  })
  yield
  // Keep the service mouth at n14096671083 flush, without tactiles.
  pave(
    k,
    [at(37.94, -3.68), at(45.71, -3.68), at(43.8, -7), at(43.68, -11.4), at(39.84, -11.4), at(39.73, -7)],
    -0.004,
    'pavers:#ada79c'
  )
  for (const [s, d] of [
    [16.8, 6.04],
    [25.1, 8.6],
    [61, 9.65],
    [80.1, 11.7],
    [97.77, 5.15],
  ]) {
    const a = s,
      b = s + d
    const garden = [...edge(milton, eastKerb, a, b, 0.41), ...edge(milton, eastTrack, b, a, -1.32)]
    pave(k, garden, -0.005, 'aggregate:#87775e')
    for (let x = a + 0.8; x < b - 0.42; x += 2.1)
      shrub(k, ...at(x, -4.91), 0.46 + 0.09 * Math.cos(x), '#768454')
    yield
  }
  // Parking bays between the boarding island and Mitcham's Corner.
  terrain(k, () => {
    stripe(k, [at(143, -3.74), at(167.8, -3.95)], 0, 0.078, white, 0.77, 0.64)
    for (const s of [143, 167.85])
      stripe(k, [at(s, -3.89), at(s, offsetAt(eastKerb, s) + 0.2)], 0, 0.076, white)
  })
  for (const car of cars) {
    parked(k, [car])
    yield
  }
}

// Red blister paving and dots for the push-button crossing, but a
// separate short zebra across the southbound cycle track (n12277122892).
function* crossing(k: Kit) {
  const s = 108.48
  for (const signalHead of signals) {
    signal(k, signalHead.at, [signalHead.yaw], false)
    yield
  }
  terrain(k, () => {
    for (const side of [-1, 1]) {
      const r = side * 3.91
      blisters(k, at(s - 1.79, r), at(s + 1.79, r), side * 1.11)
      stripe(k, [at(s + side * 1.77, -3.67), at(s + side * 1.77, 3.64)], 0, 0.113, white, 0.112, 0.39)
      stripe(k, [at(s + side * 2.95, 0), at(s + side * 2.95, side * 3.51)], 0, 0.185, white)
      const track = offsetAt(eastTrack, s) + side * 1.13
      blisters(k, at(s - 1.42, track), at(s + 1.42, track), side * 0.75, 'tactile:#c7ae88')
    }
  })
  zebra(k, at(s, -6.58), at(s, -8.5), 2.86)
  yield
}

// Only the first leg of the drive, from the unmarked pedestrian
// crossing to the turn beyond the two pairs of houses.
function* westbrookDrive(k: Kit) {
  const t = drive.at
  const profile: Offsets = [
    [3.45, 2.94],
    [7.5, 2.81],
    [49, 2.79],
    [59, 2.73],
    [drive.long, 1.83],
  ]
  const left: Offsets = profile.map(([s, r]) => [s, -r])
  pave(k, [...edge(drive, left, 3.45, drive.long), ...edge(drive, profile, drive.long, 3.45)], -0.002, asphalt)
  for (const side of [-1, 1] as const) {
    const rim = edge(drive, side === 1 ? profile : left, 5.86, drive.long)
    terrain(k, () => {
      kerb(
        k,
        low(dropped(rim, [t(6.88, side * 2.82), t(34.6, side * 2.8), t(64, side * 2.25)]), 1 / 3),
        side,
        false,
        stone
      )
      if (side < 0) band(k, rim, -4.41, -0.13, -0.0062, 'flags:#aca899')
      else band(k, rim, 0.13, 1.89, -0.0062, path)
      stripe(k, edge(drive, side === 1 ? profile : left, 8.62, 62.78), -side * 0.25, 0.078, yellow)
      stripe(k, edge(drive, side === 1 ? profile : left, 8.62, 62.78), -side * 0.41, 0.078, yellow)
      blisters(k, t(5.91, side * 2.98), t(7.91, side * 2.98), side * 0.81, 'tactile:#c6b18b')
    })
    yield
  }
  dashes(k, edge(drive, centre, 9.41, drive.long - 3.8), 1.74, 2.98, 0.09)
  terrain(k, () => {
    for (const r of [4.46, 4.81]) stripe(k, [t(r, 0), t(r, 2.72)], 0, 0.13, white, 0.6, 0.37)
  })
  yield
}

function platform(k: Kit, { s, r, cross }: (typeof stops)[number]) {
  const side = Math.sign(r)
  const kerbs = side > 0 ? westKerb : eastKerb
  const track = side > 0 ? westTrack : eastTrack
  const a = s - 8.68,
    b = s + 8.32
  const line = edge(milton, kerbs, a, b)
  const end = side < 0 ? 141.1 : b
  pave(
    k,
    [...edge(milton, kerbs, a, end, 0.14), ...edge(milton, track, end, a, -1.1)],
    -0.0036,
    'flags:#bebcb7'
  )
  const middle = offsetAt(track, cross)
  terrain(k, () => {
    for (const t of [-1, 1]) {
      const lateral = middle + t * 1.12
      blisters(k, at(cross - 0.91, lateral), at(cross + 0.91, lateral), t * 0.66, 'tactile:#d6c6a3')
    }
    stripe(k, line, -side * 0.28, 0.19, yellow)
    stripe(k, line, -side * 2.8, 0.095, yellow, 0.94, 0.86)
    for (const u of [a, b]) {
      const edge = offsetAt(kerbs, u)
      stripe(k, [at(u, edge - side * 0.25), at(u, edge - side * 2.76)], 0, 0.1, yellow, 0.9, 0.45)
    }
    busMarking(
      k,
      (forward, right) => at(s - forward * side, offsetAt(kerbs, s) - side * (right + 1.52)),
      yellow
    )
  })
}

// The slim island shelters have glass through both ends, three rear
// panels, a four-seat bench, and the departure board above the roof.
// https://content.govdelivery.com/accounts/UKGCP/bulletins/35d35b1
function shelter(k: Kit) {
  const steel = 'metal:#9c9e9b',
    glass = 'plateGlass:#bad0d4'
  for (const x of [-1.93, -0.645, 0.645, 1.93]) k.box(x, 1.205, -0.4, 0.062, 2.57, 0.063, steel)
  for (const x of [-1.93, 1.93]) {
    k.box(x, 1.205, 0.4, 0.063, 2.57, 0.063, steel)
    k.box(x, 1.28, 0, 0.012, 2.08, 0.72, glass)
    for (const y of [0.22, 2.33]) k.box(x, y, 0, 0.064, 0.045, 0.79, steel)
  }
  for (const x of [-1.29, 0, 1.29]) k.box(x, 1.28, -0.4, 1.22, 2.08, 0.013, glass)
  for (const y of [0.22, 2.33]) k.box(0, y, -0.4, 3.86, 0.052, 0.064, steel)
  k.box(0, 1.01, -0.4, 3.82, 0.08, 0.018, '#8f4036')
  for (const x of [-1.35, -0.73, -0.11, 0.51]) {
    k.box(x, 0.48, -0.12, 0.6, 0.065, 0.36, steel)
    k.box(x, 0.66, -0.285, 0.6, 0.31, 0.045, steel)
  }
  for (const x of [-1.61, -0.47, 0.79]) k.box(x, 0.29, -0.1, 0.057, 0.59, 0.24, steel)
  k.box(1.26, 1.43, -0.345, 0.71, 0.88, 0.08, '#696862')
  k.box(1.26, 1.43, -0.301, 0.62, 0.79, 0.01, '#eee9df')
  for (const z of [-0.62, 0.62]) k.box(0, 2.48, z, 4.13, 0.097, 0.075, steel)
  for (const x of [-2.02, -0.63, 0.63, 2.02]) k.box(x, 2.48, 0, 0.071, 0.072, 1.19, steel)
  k.box(0, 2.535, 0, 4.12, 0.034, 1.31, glass)
  k.box(-1.83, 2.96, 0.47, 0.055, 1.02, 0.052, steel)
  k.box(-1.83, 3.07, 0.23, 0.042, 0.57, 0.45, '#eceae1')
  for (const turn of [-1, 1]) {
    k.box(-1.83 + turn * 0.022, 3.23, 0.23, 0.012, 0.14, 0.42, '#2c4975')
    k.box(turn * 0.37, 2.65, -0.11, 0.065, 0.29, 0.062, steel)
  }
  k.box(0, 2.93, -0.11, 1.08, 0.44, 0.134, '#272b2c')
  for (const y of [2.85, 2.98]) k.box(-0.076, y, -0.038, 0.72, 0.033, 0.014, '#b1864b')
}

export default {
  *paint(k) {
    yield* road(k)
    yield* westbrookDrive(k)
    yield* crossing(k)
    stand(k, table.at, table.yaw, () => cafeSet(k, [-Math.PI / 2, Math.PI / 2]))
    yield
    for (const stop of stops) {
      platform(k, stop)
      stand(k, stop.at, stop.yaw, () => shelter(k))
      yield
    }
    for (const p of posts) {
      stand(k, p, yaw(110), () => {
        k.box(0, 0.493, 0, 0.16, 1.15, 0.16, 'matte:#54392d')
        for (const y of [0.81, 0.89]) k.box(0, y, 0, 0.164, 0.024, 0.164, '#eceae4')
      })
      yield
    }
    for (const [i, lamp] of lamps.entries()) {
      lampColumn(k, ...lamp, yaw(i ? 159 : 126), 9.27)
      yield
    }
    for (const rack of racks) {
      stand(k, rack.at, rack.yaw, () => {
        cycleStand(k, 0, 0, 'enamel:#24272b')
        if (rack.bike)
          k.at(rack.bike % 2 ? 0.18 : -0.18, 0, 0, ((rack.bike % 2 ? 1 : -1) * Math.PI) / 2, () =>
            lightBicycle(k, rack.bike)
          )
      })
      yield
    }
  },
} satisfies Place
