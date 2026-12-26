import type { Vec2 } from '../../../geo'
import type { Kit } from '../../kit'
import { walkHeight } from '../../walkHeight'
import { face, type Coat, type Point } from '../homeFinish'
import { casement, paintWall } from '../homeFronts'
import { frameOn } from '../planBlocks'
import { boardFence, pave } from '../placeParts'
import type { Place } from '../placePainters'
import { door } from '../perneHouses'
import { alongEdge, box, coat, deck, hole, panel, wall } from '../vineryWork'
import { cottage, fences, garage, garageAt, lane, pair, pairs, spot } from './plans/hintonYard'

// The two pairs of houses behind 181 to 193 Cherry Hinton Road, which the map does not
// have, and the paving of their yard. The sources are in the plan. Outline, height, flat top,
// steep back and low rooms behind are those of the survey. The front follows the
// drawing of 2008: doors at the outer corners, wide windows on the ground floor,
// a brick panel across the middle and light render round it. The materials changed before
// the houses were built and no photograph was found, so all colours are estimates.
const render = coat('render:#e3dfd4'),
  brick = coat('gault:#b9a177'),
  clad = coat('plank:#86705a'),
  zinc = coat('zinc:#565b60')
const frame = '#474b4e',
  trim = '#5a5e61'
const { wide: W, deep: D, low: rear, high: H } = pair
const half = W / 2,
  first = 2.6,
  second = 5.45,
  /** Where the steep back leaves the flat top, and where it ends. */
  brow = 7.4,
  foot = 4.3

/** Front of the house on the left, or of the one on the right in mirror image. */
function front(k: Kit, ground: number, right: boolean) {
  const at = (u: number) => (right ? W - u : u)
  const threshold = ground + 0.1
  type Light = [u: number, w: number, low: number, top: number, lights: number]
  const windows: Light[] = [
    [2.85, 2.4, threshold, threshold + 2.12, 3],
    [1.2, 1.55, 3.65, 5.05, 2],
    [3.7, 0.5, 4.2, 4.9, 1],
    [1.2, 1.6, 6.15, 7.4, 2],
    [3.7, 0.55, 6.75, 7.4, 1],
  ]
  const holes = [
    hole(at(0.85), 0.98, threshold, threshold + 2.12, 0.35),
    ...windows.map(([u, w, low, top]) => hole(at(u), w, low, top, 0.11)),
  ]
  // Each storey changes from render to brick at its own place.
  for (const [y0, y1, turn] of [
    [ground - 0.12, first, 4.1],
    [first, second, 2.1],
    [second, H - 0.12, 4.1],
  ])
    for (const [u0, u1, paint] of [
      [0, turn, render],
      [turn, half, brick],
    ] satisfies [number, number, Coat][]) {
      const [l, r] = right ? [W - u1, W - u0] : [u0, u1]
      const inside = holes.filter((h) => h.x > l && h.x < r && h.low >= y0 && h.top <= y1)
      k.at(l, 0, 0, 0, () =>
        paintWall(k, {
          w: r - l,
          base: y0,
          tops: [
            [0, y1],
            [r - l, y1],
          ],
          holes: inside.map((h) => ({ ...h, x: h.x - l })),
          paint: () => paint,
          phase: l,
        })
      )
    }
  door(k, at(0.85), threshold, 0.98, 2.12, -0.35, { paint: '#3e5560', frame, glass: [1.2, 1.85] })
  k.box(at(0.85), threshold - 0.06, 0.05, 1.3, 0.12, 0.9, 'stone:#d3cec3')
  windows.forEach(([u, w, low, top, lights], i) => {
    casement(k, at(u), low, w, top - low, -0.11, lights, 'plain', frame, i + (right ? 3 : 0))
    k.box(at(u), low - 0.025, 0.01, w + 0.08, 0.05, 0.2, trim)
  })
  // Slim canopies over the first floor and the ground floor.
  k.box(at(1.2), 5.2, 0.24, 1.95, 0.06, 0.5, trim)
  k.box(at(2.2), first - 0.02, 0.3, 4.1, 0.09, 0.62, trim)
}

function houses(k: Kit, [u, v]: Vec2) {
  const near = spot(lane, u, v),
    end = spot(lane, u + W, v)
  const plan = frameOn(near, end)
  const level = walkHeight(...spot(lane, u + half, v))
  const place = { frame: plan, level, inStreet: true }
  const ground = (a: number, b: number) => walkHeight(...spot(lane, u + a, v + b)) - level
  k.at(near[0], level, near[1], Math.atan2(-plan.dz, plan.dx), () => {
    front(k, ground(1, -0.4), false)
    front(k, ground(W - 1, -0.4), true)
    k.cyl(half, (H + ground(half, -0.2)) / 2 - 0.1, 0.06, 0.04, 0.04, H - 0.25, trim, 7)
    // Ends, with a tall stair window and the slope of the back.
    for (const [p, q, far] of [
      [[W, 0], [W, D], false],
      [[0, D], [0, 0], true],
    ] satisfies [Vec2, Vec2, boolean][]) {
      const x = (n: number) => (far ? D - n : n)
      const tops: Vec2[] = [
        [0, H - 0.12],
        [brow, H - 0.12],
        [D, foot],
      ]
      const base = Math.min(ground(p[0], 0), ground(p[0], D)) - 0.12
      alongEdge(k, p, q, (w) => {
        const stairs = hole(x(4.6), 0.9, 3.4, 5.9, 0.1)
        paintWall(k, {
          w,
          base,
          tops: far ? tops.map(([a, y]): Vec2 => [D - a, y]).reverse() : tops,
          holes: [stairs],
          paint: () => brick,
        })
        casement(k, stairs.x, 3.4, 0.9, 2.5, -0.1, 1, 'top', frame, 2)
        k.box(stairs.x, 3.375, 0.01, 0.98, 0.05, 0.2, trim)
      })
      const [a, b]: Vec2[] = far
        ? [
            [0, rear],
            [0, D],
          ]
        : [
            [W, D],
            [W, rear],
          ]
      alongEdge(k, a, b, (w) =>
        paintWall(k, {
          w,
          base,
          tops: far
            ? [
                [0, 2.5],
                [w, 3.3],
              ]
            : [
                [0, 3.3],
                [w, 2.5],
              ],
          paint: () => brick,
        })
      )
    }
    // Low rooms at the back: garden doors and a kitchen window for each house.
    wall(
      k,
      place,
      [W, rear],
      [0, rear],
      {
        paint: () => brick,
        top: 2.5,
        holes: [1.3, W - 1.3]
          .map((x) => hole(x, 1.7, 0.1, 2.2, 0.1))
          .concat([3.6, W - 3.6].map((x) => hole(x, 1.1, 1, 2.2, 0.1))),
      },
      () => {
        for (const x of [1.3, W - 1.3]) casement(k, x, 0.1, 1.7, 2.1, -0.1, 2, 'plain', frame, 1)
        for (const x of [3.6, W - 3.6]) casement(k, x, 1, 1.1, 1.2, -0.1, 2, 'plain', frame, 4)
      }
    )
    alongEdge(k, [W, D], [0, D], (w) => panel(k, 0, w, 3.2, foot, 0, brick))
    const slope = (b0: number, y0: number, b1: number, y1: number, x0: number, x1: number, paint: Coat) => {
      const long = Math.hypot(b1 - b0, y1 - y0)
      const ring: Vec2[] = [
        [x0, 0],
        [x1, 0],
        [x1, long],
        [x0, long],
      ]
      face(
        k,
        [
          [x1, y0, -b0],
          [x0, y0, -b0],
          [x0, y1, -b1],
          [x1, y1, -b1],
        ] satisfies Point[],
        paint,
        ring
      )
    }
    slope(rear + 0.12, 2.45, D, 3.32, -0.05, W + 0.05, zinc)
    slope(D + 0.06, foot, brow, H - 0.04, -0.05, W + 0.05, zinc)
    const run = (y: number) => D - ((y - foot) * (D - brow)) / (H - foot)
    // Standing seams, and the box dormers allowed in 2017.
    for (let i = 0; i <= 20; i++) {
      const x = (i * W) / 20
      if (Math.abs(((x + half) % half) - half / 2) < 2 && i % 10) continue
      k.rod(x, foot + 0.04, -D - 0.07, x, H - 0.03, -brow - 0.02, 0.018, trim, 4)
    }
    for (const x of [half / 2, half * 1.5]) {
      const [w, low, top] = [3.85, 5, 7.05]
      const out = run(low) + 0.12
      alongEdge(k, [x + w / 2, out], [x - w / 2, out], () => {
        const opening = hole(w / 2, 2.6, low + 0.75, top - 0.25, 0.08)
        paintWall(k, {
          w,
          base: low,
          tops: [
            [0, top],
            [w, top],
          ],
          holes: [opening],
          paint: () => clad,
        })
        casement(k, w / 2, opening.low, 2.6, opening.top - opening.low, -0.08, 3, 'plain', frame, 5)
      })
      for (const s of [-1, 1]) {
        const at = x + (s * w) / 2
        const ring: Point[] = [
          [at, low, -out],
          [at, low, -run(low)],
          [at, top, -run(top)],
          [at, top, -out],
        ]
        if (s < 0) ring.reverse()
        face(
          k,
          ring,
          clad,
          ring.map(([, y, z]): Vec2 => [z, y])
        )
      }
      k.box(x, top + 0.04, -(out + run(top)) / 2 - 0.04, w + 0.14, 0.09, out - run(top) + 0.2, trim)
    }
    // Flat top with its trim.
    deck(k, [0, W], [0, brow + 0.02], H - 0.06, coat('felt:#63656a'))
    const ring = box([0, W], [0, brow])
    ring.forEach((p, i) => {
      if (i !== 2)
        alongEdge(k, p, ring[(i + 1) % 4], (w) => k.box(w / 2, H - 0.08, 0.02, w + 0.1, 0.18, 0.07, trim))
    })
    k.box(half, H - 0.02, -brow - 0.02, W + 0.1, 0.06, 0.12, trim)
  })
}

const concrete = 'asphalt:#d6d1c6',
  blocks = 'pavers:#a79c90',
  slabs = 'flags:#b9b3a6'

/** Upright boards on the side of a fence which faces the yard. */
function boards(k: Kit, [a, b]: Vec2[]) {
  const [x, z] = [b[0] - a[0], b[1] - a[1]]
  const n = Math.round(Math.hypot(x, z) / 0.125)
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n
    const at: Vec2 = [a[0] + x * t, a[1] + z * t]
    k.at(at[0], k.ground(...at), at[1], Math.atan2(-z, x), () =>
      k.box(0, 0.96, 0.05, 0.112, 1.66, 0.02, 'matte:' + ['#7b6a53', '#716049', '#80705a'][i % 3])
    )
  }
}

function* paint(k: Kit) {
  // Old concrete between the lane, the garage and the house.
  pave(
    k,
    [
      [1941.3, 1716.4],
      [1966.6, 1722.2],
      [1964, 1734.6],
      [1961.6, 1738.4],
      garageAt(garage.wide, -0.3),
      garageAt(garage.wide, garage.deep),
      garageAt(-0.2, garage.deep),
      [1941.2, 1727.8],
    ],
    0.008,
    concrete
  )
  pave(
    k,
    [spot(cottage, 0, -4), spot(cottage, 14, -4), spot(cottage, 13.8, -0.05), spot(cottage, 0, -0.05)],
    0.008,
    concrete
  )
  pave(
    k,
    [spot(cottage, 7.35, -0.05), spot(cottage, 9.4, -0.05), spot(cottage, 9.4, 3.7), spot(cottage, 7.35, 3.7)],
    0.012,
    slabs
  )
  yield
  for (const [i, [u, v]] of pairs.entries()) {
    pave(k, [spot(lane, u, 1.9), spot(lane, u + W, 1.9), spot(lane, u + W, v), spot(lane, u, v)], 0.01, blocks)
    pave(
      k,
      [
        spot(lane, u, v + rear),
        spot(lane, u + W, v + rear),
        spot(lane, u + W, v + rear + 2.2),
        spot(lane, u, v + rear + 2.2),
      ],
      0.01,
      slabs
    )
    yield
    houses(k, pairs[i])
    yield
  }
  for (const line of fences) {
    boardFence(k, line, 1.8, '#77664f')
    boards(k, line)
  }
}
export default { paint } satisfies Place
