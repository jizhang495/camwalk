import type { Vec2 } from '../../geo'
import type { Kit } from '../kit'
import { coat, flat, ground, on, panel, slope, wall, type Light, type Point } from '../regional/defrevilleParts'
import { downpipe } from '../regional/tenisonMasonry'
import { coping, grey, metalWindow, mixed, opening, speckle } from '../regional/trafalgarCorner'
import { lowRange, onFront, planting } from '../regional/trafalgarParts'
import type { BuildingDetail } from './types'

// Flats behind the shops at 56 to 58 Chesterton Road. The officers' report of
// 4 July 2018 on 17/2157/FUL gives three storeys in brick, the top one set
// back behind a terrace, and slatted timber in front of a window on the first
// floor. A photograph of July 2020 shows only a brick corner of it behind the
// scaffolding (https://www.geograph.org.uk/photo/6535251). Bays, windows and
// the metal top storey are an estimate.
const deck = 5.1,
  parapet = 5.75
/** Outer line from Trafalgar Road, south to north, in plan metres of the corner. */
const street: Vec2[] = [
  [12, 15.65],
  [4.35, 15.66],
  [3.41, 12.81],
  [3.42, 11.11],
  [2.79, 11.12],
  [2.69, 6.45],
]
const west: [Vec2, Vec2] = [
  [11.98, 6.45],
  [12, 15.65],
]
const zinc = coat('zinc:#565b5f')

const cap = (k: Kit, w: number) => k.box(w / 2, parapet + 0.02, -0.09, w + 0.06, 0.07, 0.3, coping)
function side(k: Kit, a: Vec2, b: Vec2, lights: Light[], more?: (w: number) => void) {
  wall(k, a, b, parapet, mixed, {
    base: -0.3,
    lights,
    more: (w) => {
      cap(k, w)
      speckle(k, w, 0, parapet, lights)
      more?.(w)
    },
  })
}
function walls(k: Kit) {
  const [s0, s1, s2, s3, s4, s5] = street
  side(k, s0, s1, [opening(5.6, 1.1, 0.6, 2.4)], () => metalWindow(k, opening(5.6, 1.1, 0.6, 2.4), 2))
  const bay = [opening(1.5, 1.35, 0.35, 2.45), opening(1.5, 1.35, 3.15, 4.95)]
  side(k, s1, s2, bay, () => bay.forEach((h) => metalWindow(k, h, 2)))
  // The street door stands in the recess, under a slab.
  const door = opening(0.85, 1.15, 0.03, 2.35)
  side(k, s2, s3, [door], () => {
    metalWindow(k, door, 1, 2.05)
    k.box(0.85, 1.05, -0.09, 0.95, 1.92, 0.04, '#4f5a57')
    k.box(0.52, 1.35, -0.06, 0.14, 1.1, 0.02, 'glass:#354153')
    k.box(1.2, 1.05, -0.05, 0.03, 0.5, 0.04, 'metal:#b9bcbc')
    k.box(0.85, 2.6, 0.35, 1.6, 0.12, 0.72, grey)
    k.box(1.55, 1.4, 0.03, 0.16, 0.4, 0.05, 'metal:#a3a6a7')
  })
  side(k, s3, s4, [])
  const windows = [1.25, 3.4].flatMap((x) => [opening(x, 1.35, 0.55, 2.45), opening(x, 1.35, 3.15, 4.95)])
  side(k, s4, s5, windows, (w) => {
    windows.forEach((h) => metalWindow(k, h, 2))
    // Upright slats in front of one window on the first floor.
    for (let i = 0; i < 15; i++)
      k.box(0.52 + i * 0.105, 4.05, 0.05, 0.045, 2.0, 0.06, i % 3 ? '#9a7550' : '#8b6745')
    for (const y of [3.2, 4.9]) k.box(1.25, y, 0.01, 1.6, 0.05, 0.04, '#7f5e40')
    k.box(w / 2, 2.85, 0.004, w, 0.075, 0.02, mixed.red.tint)
    downpipe(k, 2.35, deck, 0.05, grey)
  })
  // High windows only toward the yard of the neighbours.
  const high = [2.2, 5.1, 7.6].map((x) => opening(x, 1.3, 4.15, 4.9))
  side(k, ...west, high, () => high.forEach((h) => metalWindow(k, h, 2)))
  // Terrace and the inside of its parapet.
  const ring: Vec2[] = [...street, west[0]]
  const P = ([u, v]: Vec2): Point => [u, deck, -v]
  for (let i = 1; i < ring.length - 1; i++) slope(k, [P(ring[0]), P(ring[i]), P(ring[i + 1])], flat('#a39f96'))
  for (let i = 1; i < street.length; i++)
    on(k, street[i], street[i - 1], (w) => panel(k, 0, w, deck - 0.05, parapet, 0.2, mixed.brick, i))
}
function topStorey(k: Kit) {
  const [l, r, front, back, top] = [4.75, 11.75, 7.4, 14.9, 8.05]
  const ring: Vec2[] = [
    [l, front],
    [r, front],
    [r, back],
    [l, back],
  ]
  lowRange(k, ring, top, { brick: zinc, roof: '#8b8d8c', edge: '#3f4346', base: deck - 0.1 })
  // Upright seams of the metal, and wide glazing toward the terrace.
  ring.forEach((a, i) =>
    on(k, a, ring[(i + 1) % 4], (w) => {
      const n = Math.round(w / 0.5)
      for (let j = 0; j <= n; j++)
        k.box((j * w) / n, (deck + top) / 2, 0.012, 0.025, top - deck, 0.03, '#4c5154')
    })
  )
  on(k, [l, back], [l, front], () => {
    for (const x of [1.9, 5.4]) {
      const h = opening(x, 2.4, deck + 0.05, 7.5)
      k.box(x, (h.low + h.top) / 2, -0.01, 2.5, h.top - h.low + 0.1, 0.06, grey)
      k.at(0, 0, 0.18, 0, () => metalWindow(k, h, 3))
    }
  })
  for (const [u, v] of [
    [6.6, 9.4],
    [9.6, 12.6],
  ]) {
    k.box(u, top + 0.1, -v, 1.2, 0.2, 1.2, '#dcdcd6')
    k.box(u, top + 0.21, -v, 1.05, 0.05, 1.05, 'glass:#8297a1')
  }
}

const model: BuildingDetail = {
  id: 'w879332857',
  name: 'Flats behind 56–58 Chesterton Road',
  partOf: 'w879332859',
  view: [647.3, -1153.4, 641, -1157.6, 3.8],
  wall: mixed.brick.tint,
  roof: '#8b8d8c',
  eaves: parapet,
  mass(k) {
    onFront(k, 'corner', () => {
      walls(k)
      topStorey(k)
      if (k.scope === 'building') return
      ground(
        k,
        [
          [0.15, 6.5],
          [2.75, 6.5],
          [2.85, 11.1],
          [1.6, 11.1],
        ],
        'flags:#cfc9bd'
      )
      ground(
        k,
        [
          [1.6, 11.1],
          [3.45, 11.1],
          [3.45, 12.8],
          [2.2, 12.8],
        ],
        'flags:#cfc9bd'
      )
      planting(k, [2.2, 6.9], [2.3, 10.7], 0.62, 5)
    })
    return true
  },
}
export default model
