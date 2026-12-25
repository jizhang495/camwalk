import type { Vec2 } from '../../../geo'
import { terrain, type Kit } from '../../kit'
import { dashes, entry, giveWay, layPavement, mark, layRoad, noWaiting, zebra, zigzag } from '../laidPavement'
import { edge } from '../laidStreet'
import { blisters } from '../madingleyRoad'
import { beacon, bikes as drawBikes, column, ironFence, parked, railFence, stand } from '../parkerFurniture'
import { corners, emmanuel, kerbs, pavements, roads } from '../parkerStreets'
import { along, pave } from '../placeParts'
import type { Place } from '../placePainters'
import {
  beacons,
  car,
  bikes,
  gateSign,
  ironLine,
  island,
  islandLamp,
  keepLeft,
  lamps,
  onIsland,
  roundabout,
  timberFence,
  vent,
  zebraEnds,
} from './plans/emmanuelRoad'

// The photographs stand in plans/emmanuelRoad.ts. Estimated: the length of the
// dashes and zigzags, and the size of the refuge within about 0.5 m.
const white = 'marking:#dddbd1',
  red = 'pavers:#c39384',
  black = 'enamel:#1f2224',
  { emmanuelEast: east, emmanuelWest: west } = kerbs
const middle = (s: number) => {
  const [a, b] = [edge(emmanuel, east, s, s + 0.7)[0], edge(emmanuel, west, s, s + 0.7)[0]]
  return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2] as Vec2
}
const crown = (from: number, to: number) => {
  const n = Math.max(1, Math.round((to - from) / 6))
  return Array.from({ length: n + 1 }, (_, i) => middle(from + ((to - from) * i) / n))
}

/** Refuge with a stone edge, open at road level where the zebra crosses it. */
function refuge(k: Kit) {
  const { s, wide, long, cut, deep } = island
  const w = wide / 2
  const half = (from: number, to: number, nose: number): Vec2[] => {
    // Straight along the crossing, rounded towards the traffic.
    const arc = [...Array(9).keys()].map((i): Vec2 => {
      const t = (i / 8) * Math.PI
      return onIsland(nose + Math.sign(nose - from) * Math.sin(t) * w * 0.7, Math.cos(t) * w)
    })
    return [onIsland(from, w), onIsland(to, w), ...arc.slice(1, -1), onIsland(to, -w), onIsland(from, -w)]
  }
  const [a, b] = [cut - deep / 2, cut + deep / 2]
  const north = half(a, s - long / 2 + w * 0.7, s - long / 2 + w * 0.7),
    south = half(b, s + long / 2 - w * 0.7, s + long / 2 - w * 0.7)
  for (const ring of [north, south]) {
    pave(k, ring, 0.019, red)
    along(k, [...ring, ring[0]], 1, (size) => k.box(0, -0.02, 0, size + 0.02, 0.106, 0.13, 'stone:#b8babb'))
  }
  const at = (t: number, r: number) => onIsland(t, r)
  pave(k, [at(a, w), at(b, w), at(b, -w), at(a, -w)], 0.012, red)
  terrain(k, () => {
    blisters(k, at(a + 0.1, w - 0.06), at(b - 0.1, w - 0.06), 0.4, 'tactile:#b5604c')
    blisters(k, at(b - 0.1, -w + 0.06), at(a + 0.1, -w + 0.06), 0.4, 'tactile:#b5604c')
  })
}
/** Yellow bollard with a lit front and an arrow down to the left. */
function lit(k: Kit) {
  k.box(0, 0.05, 0, 0.42, 0.1, 0.34, '#3a3c3d')
  k.box(0, 0.56, 0, 0.32, 0.94, 0.2, 'enamel:#e8b321')
  k.cyl(0, 1.03, 0, 0.16, 0.16, 0.2, 'enamel:#e8b321', 16, Math.PI / 2)
  for (const s of [-1, 1])
    k.at(0, 0.86, s * 0.104, s > 0 ? 0 : Math.PI, () => {
      k.cyl(0, 0, 0, 0.125, 0.125, 0.012, 'enamel:#eceae4', 18, Math.PI / 2)
      k.cyl(0, 0, 0.004, 0.112, 0.112, 0.012, 'enamel:#1f58a6', 18, Math.PI / 2)
      k.box(0.005, 0.005, 0.012, 0.022, 0.13, 0.006, '#f1efe9', 0, 0, -Math.PI / 4)
      k.box(-0.022, -0.04, 0.012, 0.075, 0.02, 0.006, '#f1efe9')
      k.box(-0.04, -0.022, 0.012, 0.02, 0.075, 0.006, '#f1efe9')
    })
}
/** Bus gate: no through road, the exemption and the cameras. Faces whoever comes from Drummer Street. */
function busGate(k: Kit) {
  for (const s of [-1, 1]) k.cyl(s * 0.36, 1.55, 0, 0.035, 0.035, 3.2, 'metal:#8d9294', 8)
  const text = { border: false, font: 'Arial,sans-serif', weight: 700, pixelsPerMetre: 300, height: 0.8 }
  k.box(0, 2.5, 0.045, 0.94, 1.36, 0.016, '#7f8587')
  k.box(0, 2.5, 0.055, 0.9, 1.32, 0.006, '#e9ebea')
  k.box(0, 2.93, 0.06, 0.38, 0.38, 0.006, 'enamel:#20529c')
  k.box(0, 2.87, 0.066, 0.055, 0.22, 0.004, '#eef0ee')
  k.box(0, 3.02, 0.066, 0.2, 0.065, 0.004, '#c8282d')
  for (const [i, line] of ['Except       ', '& authorised', 'buses & taxis'].entries())
    k.sign(0, 2.63 - i * 0.12, 0.06, 0.8, 0.12, line, '#e9ebea', '#1d1d1f', 0, text)
  // Outline of a bicycle after the first word.
  for (const x of [0.13, 0.27]) k.cyl(x, 2.615, 0.062, 0.042, 0.042, 0.006, '#1d1d1f', 14, Math.PI / 2)
  for (const x of [0.13, 0.27]) k.cyl(x, 2.615, 0.064, 0.03, 0.03, 0.006, '#e9ebea', 14, Math.PI / 2)
  k.box(0.2, 2.665, 0.066, 0.12, 0.012, 0.004, '#1d1d1f')
  k.box(0.165, 2.64, 0.066, 0.012, 0.075, 0.004, '#1d1d1f', 0, 0, -0.5)
  k.box(0, 2.12, 0.06, 0.8, 0.012, 0.004, '#1d1d1f')
  for (const [i, line] of ['Bus lane', 'cameras'].entries())
    k.sign(0.12, 2.03 - i * 0.11, 0.06, 0.5, 0.11, line, '#e9ebea', '#1d1d1f', 0, text)
  k.box(-0.28, 1.98, 0.062, 0.2, 0.13, 0.006, '#1d1d1f')
  k.cyl(-0.28, 1.98, 0.068, 0.045, 0.045, 0.006, '#e9ebea', 12, Math.PI / 2)
}

const place: Place = {
  *paint(k) {
    for (const outline of roads.emmanuelRoad) layRoad(k, outline)
    yield
    for (const pavement of pavements.emmanuelRoad) yield* layPavement(k, pavement)
    for (const { kerb } of pavements.emmanuelRoad.slice(1)) {
      // The pavement of Drummer Street covers its own side of that corner.
      noWaiting(k, kerb[0] === corners.drummer[0] ? kerb.slice(5) : kerb)
      yield
    }
    // Red surface of the bus gate between Elm Street and New Square.
    const [r, l] = [edge(emmanuel, west, 9, 21, -0.55), edge(emmanuel, west, 9, 21, -3)]
    pave(k, [...r, ...l.reverse()], -0.006, 'asphalt:#b06a63')
    for (const s of [9, 21])
      mark(
        k,
        [0.5, 3].map((out) => edge(emmanuel, west, s, s + 0.7, -out)[0]),
        0.18
      )
    dashes(k, crown(22, 170))
    dashes(k, crown(170, 185.5), 1.2, 0.7)
    for (const line of [east, west])
      for (const [from, to] of [
        [178, 187],
        [192.4, 197],
      ])
        zigzag(k, edge(emmanuel, line, from, to, -0.75))
    yield
    for (const [a, b] of zebraEnds) zebra(k, a, b, island.deep)
    refuge(k)
    for (const [a, b] of [
      [corners.elm[1], corners.squareSouth.at(-1)!],
      [corners.orchardSouth[3], corners.orchardNorth.at(-3)!],
      [corners.earlSouth[4], corners.earlNorth.at(-2)!],
      [corners.victoriaSouth[3], corners.victoriaNorth.at(-2)!],
    ])
      giveWay(k, [a, b])
    // End of the lane into the roundabout: https://www.geograph.org.uk/photo/7176442.
    entry(k, onIsland(193.7, -1.1), corners.parkerNorth[2])
    yield
    // Painted dome of the small roundabout with an arrow on each side.
    const [x, z] = roundabout
    const disc = (r: number, y: number) =>
      pave(
        k,
        [...Array(20).keys()].map((i): Vec2 => {
          const t = (i / 20) * Math.PI * 2
          return [x + Math.cos(t) * r, z - Math.sin(t) * r]
        }),
        y,
        white
      )
    disc(1.25, 0.004)
    for (let i = 0; i < 3; i++) {
      const at = (t: number, r: number): Vec2 => [
        x + Math.cos(t + (i * Math.PI * 2) / 3) * r,
        z + Math.sin(t + (i * Math.PI * 2) / 3) * r,
      ]
      const arc = [...Array(6).keys()].map((j) => at(0.2 + j * 0.16, 1.95))
      mark(k, arc, 0.16)
      pave(k, [at(1, 1.62), at(1, 2.28), at(1.32, 1.95)], 0.0005, white)
    }
    yield
    railFence(k, timberFence)
    yield
    ironFence(k, ironLine)
    yield
    for (const p of beacons) beacon(k, p, 0)
    for (const { at, yaw } of lamps) column(k, at, yaw)
    const south = emmanuel.yaw(191)
    column(k, islandLamp, south, 7.2, black)
    // Local +Z of a frame turned by a quarter looks south along the road.
    for (const [i, p] of keepLeft.entries()) stand(k, p, south + Math.PI / 2 + i * Math.PI, () => lit(k))
    stand(k, gateSign, south + Math.PI / 2, () => busGate(k))
    stand(k, vent, 0, () => {
      const cream = 'enamel:#dcd6bd'
      k.cyl(0, 0.5, 0, 0.16, 0.2, 1.1, cream, 14)
      k.cyl(0, 1.06, 0, 0.19, 0.19, 0.08, cream, 14)
      k.cyl(0, 4.1, 0, 0.09, 0.12, 6.1, cream, 12)
      k.cyl(0, 7.2, 0, 0.12, 0.12, 0.14, cream, 12)
    })
    drawBikes(k, bikes)
    parked(k, [car])
  },
}
export default place
