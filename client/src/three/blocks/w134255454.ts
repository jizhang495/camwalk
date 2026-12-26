import type { Vec2 } from '../../geo'
import { terrain, type Kit } from '../kit'
import { coat, face, type Point } from '../regional/homeFinish'
import {
  door,
  eavesBoard,
  onFront,
  opening,
  pipe,
  ridge,
  sash,
  sill,
  slope,
  stack,
  wall,
  type Bands,
  type Opening,
} from '../regional/gwydirParts'
import { soffit } from '../regional/sturtonParts'
import type { BuildingDetail } from './types'

// The white house on the corner of Hooper Street and Sturton Street, opposite
// The Petersfield. Its corner is cut away below the upper floor. The south front,
// the cut corner and the start of the east front were seen on 12 May 2008 at
// https://www.geograph.org.uk/photo/798127
// The height survey of 2019 gives eaves of 6 m and a ridge of 7.6 m. Estimated:
// the door and the north half of the east front, and everything at the back.
const white = coat('painted:#ebe9e0'),
  tar = coat('render:#2c2b2b'),
  slates = coat('slate:#5a5f66'),
  frame = '#e9e8e2',
  black = '#222425'
const eaves = 6,
  top = 7.6,
  floor = 2.62,
  cut = 0.92

const model: BuildingDetail = {
  id: 'w134255454',
  name: 'Corner house on Hooper Street',
  view: [1581.6, 314, 1570.8, 303, 3],
  mass(k, building) {
    onFront(k, building, 3, (s) => {
      const [SE, NE, NW] = s.ring,
        SW: Vec2 = [0, 0]
      const bands = (foot: number): Bands => [
        [foot + 0.42, tar],
        [99, white],
      ]
      const hung = (kit: Kit, o: Opening) => {
        sash(kit, o, { frame, lights: 2 })
        sill(kit, o, frame, 0.06, 0.07, 0.05)
      }
      const [dx, dz] = [NE[0] - SE[0], NE[1] - SE[1]],
        side = Math.hypot(dx, dz)
      const a: Vec2 = [SE[0] - cut, 0],
        b: Vec2 = [SE[0] + (dx * cut) / side, SE[1] + (dz * cut) / side]

      // South front, as far as the cut corner below and to the corner itself above.
      const south = [2.7, 5.9, 9.1].map((t) => SE[0] - t)
      const low = s.foot(SW, a)
      const lower = south.map((x) => opening(x, 0.74, 0.5, 2.3, 0.14)),
        upper = south.map((x) => opening(x, 0.74, 3.72, 5.3, 0.14))
      wall(k, s, SW, a, { tops: floor, bands: bands(low), ops: lower }, () => lower.forEach((o) => hung(k, o)))
      wall(k, s, SW, SE, { tops: eaves, bands: bands(low), base: floor, ops: upper }, () => {
        for (const o of upper) hung(k, o)
        k.box(SE[0] / 2, floor + 0.36, 0.012, SE[0], 0.07, 0.024, white.tint)
        pipe(k, 0.12, low + 0.05, eaves - 0.15, 0.07, black, 0.045)
      })
      // East front: the door beside the second window follows the plan of the houses next to it.
      const near = s.foot(b, NE),
        step = s.grade(NE[0], NE[1] + 1.4) + 0.12
      const pair = [2.95, 5.4].map((t) => opening(t, 0.9, 3.62, 5.2, 0.13)),
        window = opening(2.95 - cut, 0.9, 0.86, 2.36, 0.13),
        way = opening(side - cut - 1.1, 0.92, step, step + 2.42, 0.2)
      wall(k, s, b, NE, { tops: floor, bands: bands(near), ops: [window, way] }, () => {
        hung(k, window)
        door(k, way, { paint: '#26384d', frame, over: 0.34 })
      })
      wall(k, s, SE, NE, { tops: eaves, bands: bands(near), base: floor, ops: pair }, () => {
        for (const o of pair) hung(k, o)
        k.box(side / 2, floor + 0.36, 0.012, side, 0.07, 0.024, white.tint)
        k.box(1.27, 3.55, 0.012, 1.9, 0.2, 0.024, '#1e2022')
        k.sign(1.27, 3.55, 0.026, 1.84, 0.16, 'STURTON STREET', '#e9e8e2', '#1e2022', 0, {
          border: false,
          height: 0.72,
          tracking: 0.1,
          pixelsPerMetre: 420,
        })
      })
      // Tarmac from the foot of the house to the cycleway and the street.
      terrain(k, () =>
        k.convexGround(
          [
            [-0.3, 0.02],
            [-0.3, 4.4],
            [SE[0] + 0.5, 2.8],
            [SE[0] + 0.5, 0.4],
            [SE[0], 0.02],
          ],
          0.004,
          'asphalt:#aeaaa2'
        )
      )
      // The corner itself, with a plain corbel under the oversailing brick.
      wall(k, s, a, b, { tops: floor, bands: bands(s.foot(a, b)) })
      soffit(k, [a, SE, b], floor, white)
      const tip: Point = [(a[0] + b[0]) / 2, floor - 0.5, (a[1] + b[1]) / 2]
      const at = ([x, z]: Vec2): Point => [x, floor, z]
      for (const [p, q] of [
        [a, SE],
        [SE, b],
      ])
        face(k, [at(p), tip, at(q)], white, [
          [0, floor],
          [0.46, floor - 0.5],
          [0.92, floor],
        ])
      // The yard side and the end wall towards the back of Kingston Street.
      const rear: Bands = [[99, coat('gault:#a39678')]]
      wall(k, s, NE, NW, { tops: eaves, bands: rear })
      const deep = Math.hypot(NW[0], NW[1])
      wall(k, s, NW, SW, {
        tops: [
          [0, eaves],
          [deep / 2, top],
          [deep, eaves],
        ],
        bands: rear,
      })

      // Slates, hipped to Sturton Street and with a gable at the west end.
      const half = deep / 2,
        rise = (top - eaves) / half,
        out = 0.18,
        y = eaves - rise * out
      const [W, R]: Point[] = [
        [-0.1, top, -half],
        [SE[0] - half, top, -half],
      ]
      const lay = (...points: Point[]) => slope(k, s, points, slates, eaves)
      const [se, ne]: Point[] = [
        [SE[0] + out, y, out],
        [SE[0] + out - 0.06, y, -deep - out],
      ]
      lay([-0.1, y, out], se, R, W)
      lay(se, ne, R)
      lay(ne, [-0.1, y, -deep - out], W, R)
      // The roof of 1 Sturton Street runs on into the north slope.
      const mid = NE[0] - 3.3
      const foot = (x: number): Point => [x, eaves + 0.02, -deep - 0.02]
      lay(foot(mid - 3.2), [mid, top, -deep - 0.02], [mid, top, -half])
      lay(foot(mid + 3.2), [mid, top, -half], [mid, top, -deep - 0.02])
      // Its end shows where it stands higher than the roof next door.
      face(k, [foot(mid + 3.2), foot(mid - 3.2), [mid, top, -deep - 0.02]], coat('gault:#a39678'), [
        [0, eaves],
        [6.4, eaves],
        [3.2, top],
      ])
      for (const [p, q] of [
        [SW, SE],
        [SE, NE],
      ])
        eavesBoard(k, p, q, eaves, { trim: black, gutter: black, out: out - 0.02, drop: 0.07 })
      const lead = '#5b5f60'
      ridge(k, W, R, lead)
      for (const e of [se, ne]) ridge(k, e, R, lead, 0.06)
      stack(k, {
        x: 0.5,
        z: -half,
        long: 1.2,
        low: 6.4,
        top: 8.5,
        pots: 4,
        brick: coat('gault:#8a7b60'),
        clay: '#b79a70',
      })
    })
    return true
  },
}
export default model
