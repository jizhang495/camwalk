import type { Vec2 } from '../../../geo'
import { foundationLevel } from '../../foundations'
import { rigid, terrain, type Kit } from '../../kit'
import { yawOf } from '../../streetPlan'
import { homePlans } from '../homePlan'
import { gardenWall, pave } from '../placeParts'
import type { Place } from '../placePainters'
import { dress, type Dressing } from '../suezDoorways'
import { masonry, noWaiting, stripe } from '../yardParts'
import { at, axis, doors, east, gate, high, passage, portal, store, west } from './plans/suezNorth'

// The north end of Suez Road: the stone doorways of 21 to 41, the walls, doors and road
// markings at Mill Road and the flues of 8 to 8B. The photographs stand in plans/suezNorth.ts
// and suezDoorways.ts.
const gault = masonry('gault:#a8986f'),
  coping = masonry('gault:#8d7f5c'),
  yellowPier = masonry('gault:#b7a063'),
  redPier = masonry('brick:#a0593d'),
  blue = 'matte:#27458c'
const white = 'render:#e6e2d6',
  bare = 'render:#d2b98d'
const painted: Dressing = { hood: white, pillar: white, spire: true }
const stone: Dressing = { hood: bare, pillar: bare, spire: false }
const dressings: [string, Dressing][] = [
  ['w430040748', painted],
  ['w430040762', { ...painted, hood: 'render:#2f3d78' }],
  ['w430040777', painted],
  ['w430040790', stone],
  ['w430040798', stone],
  ['w132814537', painted],
]
const millRoad: Vec2[] = [
  [2244.4, 768.5],
  [2331.5, 795.5],
]

/** Stand at one place of the street with local +Z facing the road. */
function facing(k: Kit, s: number, r: number, paint: () => void) {
  const p = at(s, r)
  const yaw = r < 0 ? yawOf(p, at(s + 1, r)) : yawOf(at(s + 1, r), p)
  terrain(k, () => k.at(p[0], 0, p[1], yaw, () => rigid(k, k.ground(0, 0), paint)))
}

/** Boarded door in its frame, as high as the wall beside it. */
function boards(k: Kit, wide: number, tall: number, paint: string) {
  k.box(0, tall / 2 - 0.02, 0.04, wide, tall + 0.04, 0.05, paint)
  const n = Math.round(wide / 0.14)
  for (let i = 1; i < n; i++)
    k.box((i / n - 0.5) * wide, tall / 2, 0.067, 0.012, tall - 0.06, 0.006, 'matte:#1d2227')
}

function mouth(k: Kit) {
  const wall = (from: number, to: number, r: number, tall: number) =>
    gardenWall(k, [at(from, r), at(to, r)], tall - 0.06, gault, coping, 0.22)
  wall(portal.to, doors[0][0], west, high.west)
  wall(doors[0][1], doors[1][0], west, high.west)
  wall(doors[1][1], 105.45, west, high.west)
  for (const [a, b] of doors) facing(k, (a + b) / 2, west, () => boards(k, b - a, 1.9, blue))

  wall(passage[1] + 0.1, gate[0], east, high.east)
  wall(gate[1] + 0.3, 105.4, east, high.east)
  facing(k, (gate[0] + gate[1]) / 2, east, () => boards(k, gate[1] - gate[0], 1.6, 'matte:#6f6250'))
  for (const [s, finish] of [
    [gate[1] + 0.17, yellowPier],
    [105.6, redPier],
  ] as const)
    facing(k, s, east, () => {
      k.box(0, 0.75, 0.02, 0.36, 2, 0.34, finish)
      k.box(0, 1.78, 0.02, 0.42, 0.06, 0.4, coping)
    })
  // The pavement runs on to the wall.
  pave(k, [at(85.8, 4.42), at(105.8, 4.42), at(105.8, 4.9), at(85.8, 4.9)], 0.03, 'asphalt:#aaa6a0')
}

/** Doorway of the passage beside No. 2, and the store whose dark roof shows over the wall. */
function passageDoor(k: Kit) {
  const { from, to, high: tall } = portal,
    middle = (from + to) / 2,
    head = 2.02
  facing(k, middle, west, () => {
    // Seen from the road the street runs north to the right.
    const part = (s0: number, s1: number, y0: number, y1: number) =>
      k.box((s0 + s1) / 2 - middle, (y0 + y1) / 2, 0, s1 - s0, y1 - y0, 0.24, gault)
    part(from, passage[0], -0.3, tall)
    part(passage[1], to, -0.3, tall)
    part(passage[0], passage[1], head + 0.14, tall)
    k.box((passage[0] + passage[1]) / 2 - middle, head + 0.07, 0, 1.8, 0.14, 0.26, 'stone:#b8ae9c')
    k.box(0, tall + 0.03, 0, to - from + 0.06, 0.06, 0.3, coping)
  })
  const wide = store.to - store.from
  facing(k, (store.from + store.to) / 2, west - 0.12, () => {
    k.box(0, store.high / 2 - 0.2, -store.deep / 2, wide, store.high + 0.4, store.deep - 0.02, gault)
    k.box(0, store.high + 0.05, -store.deep / 2 + 0.08, wide + 0.2, 0.1, store.deep + 0.3, 'matte:#3b3b3d')
  })
}

function markings(k: Kit) {
  noWaiting(k, axis, [88, 116], -2.95)
  noWaiting(k, axis, [99.5, 116], 2.95)
  // A long line at the mouth, then marks of 4 m with gaps of 2 m.
  stripe(k, axis, [115.1, 119], 0)
  stripe(k, axis, [91.1, 113.1], 0, { dash: 4, gap: 2 })
  const short = { dash: 0.6, gap: 0.3, wide: 0.16 }
  for (const r of [2.95, 3.27]) stripe(k, millRoad, [54.3, 57.8], r, short)
  stripe(k, millRoad, [58.2, 63.2], 2.95, { ...short, wide: 0.1 })
}

/** Bright metal flue through the ridge of 8, 8A and 8B. Its place along the ridge is an estimate. */
function flues(k: Kit) {
  for (const id of ['w132815654', 'w430376621', 'w430376622'])
    for (const { frame, site, datum, wide, depth, ridge } of homePlans.get(id)!)
      rigid(k, datum || foundationLevel(site), () =>
        k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
          k.cyl(wide * 0.62, ridge + 0.3, -depth / 2, 0.06, 0.06, 0.9, 'metal:#c9cdcf', 10)
          k.cyl(wide * 0.62, ridge + 0.79, -depth / 2, 0.1, 0.1, 0.12, 'metal:#b4b9bb', 10)
        })
      )
}

function* paint(k: Kit) {
  for (const [id, dressing] of dressings) {
    for (const plan of homePlans.get(id) ?? []) dress(k, plan, dressing)
    yield
  }
  mouth(k)
  yield
  passageDoor(k)
  markings(k)
  yield
  flues(k)
}
export default { paint } satisfies Place
