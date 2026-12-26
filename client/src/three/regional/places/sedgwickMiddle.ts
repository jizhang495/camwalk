import type { Feature, Vec2 } from '../../../geo'
import { region } from '../../../geo/region'
import { rigid, terrain, type Kit } from '../../kit'
import { foliage, leafyShrub } from '../../plants'
import { length, yawOf } from '../../streetPlan'
import { broadTree } from '../castleEndTrees'
import { homePlans, type HomePlan } from '../homePlan'
import { kerbside, type Kerbside } from '../kerbside'
import { parkedCar } from '../parking'
import { boardFence, gardenWall, lampColumn } from '../placeParts'
import type { Place } from '../placePainters'
import { roadSection } from '../roadSection'
import { strip } from '../ruralParts'
import {
  aprons,
  bays,
  bed,
  boards,
  close,
  bollards,
  brick,
  cars,
  east,
  fronts,
  gates,
  kerbAt,
  lamp,
  lane,
  north,
  onto,
  philip,
  railings,
  signs,
  street,
  tree,
  west,
  yard,
  type Edge,
} from './plans/sedgwickMiddle'

// The surface of Sedgwick Street around St Philip's Road and what stands on it, with
// the end walls of 56 and 58. Photographs:
// - bed with a tree and low shrubs, lane for cycles, bollards, lamp, sign for oncoming
//   traffic, hump, yellow lines, name plate and the walls behind 56 and 58:
//   https://www.geograph.org.uk/photo/7638895 (28 October 2023)
// - heads with a trefoil, black jambs, blank tablet and mast of 58, no entry sign and both
//   bollards: https://capturingcambridge.org/romsey/sedgwick-street/
//   60-sedgwick-street-1-danesbury-terrace/ (online by September 2021)
// - brackets, low wall and railings of 75:
//   https://www.homebuilding.co.uk/features/why-i-chose-sips-for-my-project (23 October 2020)
// - tarmac pavements and marked bays: https://www.geograph.org.uk/photo/6247704
// Estimated: places within about a metre, the ends of bays and lines, the planting, the
// gates between the homes, the yard wall of 93 and the railings of 77.
const yellow = 'marking:#cbb057',
  chalk = 'marking:#d3d1c8',
  tarmac = 'asphalt:#aeaaa2',
  black = 'enamel:#1e2122',
  ink = '#1d1e20',
  steel = 'metal:#8d9292',
  white = '#eeede8'
const side = (edge: Edge, open: Vec2[]): Kerbside => ({
  line: edge.map(([s, kerb, back]) => [s, kerb, kerb, back]),
  open,
  drives: [],
})
const kerbs: Record<string, [left: Kerbside, right: Kerbside]> = {
  w43868212: [
    side(east, [[88.4, 91.4]]),
    side(west, [
      [0, 4.5],
      [88.4, 91.4],
    ]),
  ],
  w4678144: [side(north, [[0, 3.05]]), side(lane, [[0, 2.2]])],
}
let ways: Map<string, Feature> | undefined
const way = (id: string) => (ways ??= new Map(region.roads.map((f) => [f.id, f]))).get(id)!

/** Paint beside a kerb, `inset` metres into the road. */
function along(
  k: Kit,
  id: string,
  edge: Edge,
  right: -1 | 1,
  [from, to]: Vec2,
  inset: number,
  wide: number,
  finish: string,
  y = -0.003
) {
  const section = roadSection(way(id), 0)
  const stops = [from, ...edge.map((p) => p[0]).filter((s) => s > from && s < to), to]
  stops.slice(1).forEach((q, i) => {
    const p = stops[i]
    const at = (out: number): Vec2 => [right * (kerbAt(edge, p) - out), right * (kerbAt(edge, q) - out)]
    strip(k, section, at(inset - wide / 2), at(inset + wide / 2), finish, y, p / section.d, q / section.d)
  })
}

function markings(k: Kit) {
  for (const inset of [0.18, 0.31]) {
    along(k, 'w43868212', east, -1, [75.6, 87.8], inset, 0.05, yellow)
    along(k, 'w43868212', west, 1, [75, 87.6], inset, 0.05, yellow)
    along(k, 'w4678144', north, -1, [3.4, 17.3], inset, 0.05, yellow)
  }
  for (const [right, from, to] of bays) {
    const edge = right > 0 ? west : east
    for (let s = from; s < to - 0.5; s += 1.8) {
      along(k, 'w43868212', edge, right, [s, s + 0.85], 2.02 - onto, 0.07, chalk)
      // The inner edge of each bay is marked on the pavement.
      const r = kerbAt(edge, s) + onto + 0.12
      const high = r < 2.95 ? 0.018 : 0.03 + (0.036 * (r - 2.95)) / 1.5
      along(k, 'w43868212', edge, right, [s + 0.15, s + 0.65], -onto - 0.12, 0.06, chalk, high + 0.004)
    }
  }
  // Two white arrowheads on the hump.
  for (const r of [-1.4, 0.35]) {
    const [a, b, c] = [philip(12.7, r - 0.36), philip(14.5, r), philip(12.7, r + 0.36)]
    k.tri([a[0], -0.003, a[1]], [c[0], -0.003, c[1]], [b[0], -0.003, b[1]], chalk)
  }
}

/** Tarmac over the flags in front of 42 to 56, up to the walls. */
function southPavement(k: Kit) {
  const section = roadSection(way('w143755563'), 0)
  const stops = [...fronts.map(([s]) => s), 0.4, 0.8, 1.2].sort((a, b) => a - b)
  const wall = (s: number) => {
    const i = Math.max(
        1,
        fronts.findIndex((p) => p[0] >= s)
      ),
      [a, b] = [fronts[i - 1], fronts[i]]
    return a[1] + ((b[1] - a[1]) * (s - a[0])) / (b[0] - a[0])
  }
  stops.slice(1).forEach((q, i) => {
    const p = stops[i]
    if (q - p < 0.02) return
    const raised = [p, q].map((s) => Math.min(1, s / 1.2))
    // A few millimetres over the flags at both of their edges, then level to the wall.
    const rim = raised.map((t) => -0.019 + t * 0.057) as Vec2,
      back = raised.map((t) => -0.019 + t * 0.089) as Vec2
    const lay = (from: Vec2, to: Vec2, heights: [Vec2, Vec2]) =>
      strip(k, section, from, to, tarmac, heights, p / section.d, q / section.d)
    lay([-3.12, -3.12], [-4.43, -4.43], [rim, back])
    lay([-4.43, -4.43], [-wall(p), -wall(q)], [back, back])
  })
  for (const ring of aprons) k.convexGround(ring, 0.067, tarmac)
}

/** Raised bed with a stone kerb, low evergreen shrubs and a tail of small paving blocks. */
function planter(k: Kit) {
  const [s0, s1] = bed.s,
    [r0, r1] = bed.r
  const ring = [philip(s0, r0), philip(s1, r0), philip(s1, r1), philip(s0, r1)]
  terrain(k, () => {
    k.convexGround(ring, 0.1, 'soil:#6a5a49')
    // The tail narrows to the kerb of the lane.
    const tail = [philip(bed.tail, r1 - 0.35), philip(s0, r0), philip(s0, r1), philip(bed.tail, r1)]
    k.convexGround(tail, 0.066, 'pavers:#b9a78e')
    const stones = (a: Vec2, b: Vec2, high: number) => {
      const w = length(a, b),
        n = Math.max(1, Math.round(w / 0.9))
      k.at(a[0], 0, a[1], yawOf(a, b), () => {
        for (let i = 0; i < n; i++)
          k.box(
            ((i + 0.5) * w) / n,
            high / 2 - 0.03,
            0,
            w / n - 0.012,
            high + 0.06,
            0.13,
            i % 2 ? '#8f8a80' : '#868177'
          )
      })
    }
    ring.forEach((a, i) => stones(a, ring[(i + 1) % 4], 0.15))
    for (const [a, b] of [
      [tail[0], tail[1]],
      [tail[3], tail[0]],
      [tail[2], tail[3]],
    ])
      stones(a, b, 0.075)
  })
  const greens = ['#8a9a45', '#74893f', '#9aa552', '#667f3b'].map((tint) => foliage(tint))
  let i = 0
  for (let s = s0 + 0.5; s < s1 - 0.3; s += 0.66)
    for (const r of [r0 + 0.33, r1 - 0.35]) {
      const [x, z] = philip(s + (i % 2) * 0.16, r),
        high = 0.44 + ((i * 7) % 5) * 0.055
      rigid(k, k.ground(x, z), () =>
        leafyShrub(k, [x, 0.07, z], 0.86, high, greens[(i * 3) % 4], { size: 0.2, cards: 58, seed: i * 1.3 })
      )
      i++
    }
}

/** Black posts with a red band. The one at the bed carries a yellow panel. */
function posts(k: Kit) {
  bollards.forEach(([x, z], i) =>
    rigid(k, k.ground(x, z), () =>
      k.at(x, 0, z, yawOf(philip(0, 0), philip(1, 0)), () => {
        k.cyl(0, 0.38, 0, 0.082, 0.1, 0.88, black, 10)
        k.cyl(0, 0.86, 0, 0.086, 0.086, 0.12, '#b8322c', 10)
        k.cyl(0, 0.965, 0, 0.1, 0.1, 0.1, black, 10)
        k.cyl(0, 1.035, 0, 0.055, 0.095, 0.05, black, 10)
        if (i === 2) k.box(-0.13, 0.62, 0, 0.03, 0.4, 0.25, '#e0b92f')
      })
    )
  )
}

const disc = (k: Kit, y: number, r: number, z: number, tint: string) =>
  k.cyl(0, y, z, r, r, 0.006, tint, 32, Math.PI / 2)
/** Grey post with something on it that faces along a line. */
function post(k: Kit, [x, z]: Vec2, from: Vec2, to: Vec2, tall: number, paint: () => void) {
  rigid(k, k.ground(x, z), () =>
    k.at(x, 0, z, Math.atan2(to[0] - from[0], to[1] - from[1]), () => {
      k.cyl(0, 0.45, 0, 0.055, 0.058, 1, '#7f8688', 10)
      k.cyl(0, tall / 2, 0, 0.036, 0.038, tall + 0.1, '#7f8688', 10)
      paint()
    })
  )
}
function furniture(k: Kit) {
  // No entry for cars from the south.
  post(k, signs.noEntry, street(0, 0), street(1, 0), 3.05, () => {
    k.box(0, 3.06, 0.08, 0.28, 0.07, 0.24, '#8d9496')
    k.box(0, 2.6, 0.045, 0.62, 0.62, 0.012, '#aab2ae')
    disc(k, 2.6, 0.29, 0.055, '#f3f1e8')
    disc(k, 2.6, 0.275, 0.0585, 'enamel:#b8323a')
    k.box(0, 2.6, 0.063, 0.43, 0.1, 0.004, '#f3f1e8')
    k.box(0, 2.13, 0.05, 0.42, 0.27, 0.012, '#26282a')
    for (const [text, y] of [
      ['Except', 2.19],
      ['cycles', 2.075],
    ] as const)
      k.sign(0, y, 0.058, 0.38, 0.11, text, '#f3f1e8', '#1f2022', 0, {
        border: false,
        height: 0.95,
        weight: 700,
        font: 'Arial,sans-serif',
        pixelsPerMetre: 640,
      })
  })
  // Oncoming traffic, for cars from the west.
  post(k, signs.priority, philip(1, 0), philip(0, 0), 3, () => {
    k.box(0, 3.02, 0.08, 0.28, 0.07, 0.24, '#8d9496')
    k.box(0, 2.55, 0.035, 0.66, 0.58, 0.012, '#8f9a96')
    const plate = (r: number, z: number, tint: string) => {
      const [l, m, t]: [number, number, number][] = [
        [-r, 2.62 + r * 0.42, z],
        [0, 2.62 - r * 1.3, z],
        [r, 2.62 + r * 0.42, z],
      ]
      k.tri(l, m, t, tint)
    }
    plate(0.34, 0.046, 'enamel:#b8323a')
    plate(0.23, 0.052, '#f3f1e8')
    for (const [x, up] of [
      [-0.055, -1],
      [0.055, 1],
    ]) {
      k.box(x, 2.6, 0.056, 0.022, 0.17, 0.004, ink)
      const tip = 2.6 + up * 0.105
      const foot: [number, number, number][] = [
        [x - up * 0.04, tip - up * 0.05, 0.06],
        [x + up * 0.04, tip - up * 0.05, 0.06],
      ]
      k.tri(foot[0], foot[1], [x, tip, 0.06], ink)
    }
  })
  // Only the back of this one can be seen in the photograph.
  post(k, signs.blank, philip(0, 0), philip(1, 0), 2.95, () =>
    k.box(0, 2.62, 0.045, 0.52, 0.5, 0.012, '#9aa2a1')
  )
  lampColumn(k, ...lamp, Math.atan2(philip(0, 1)[0] - philip(0, 0)[0], philip(0, 1)[1] - philip(0, 0)[1]), 6)
}

/** Work on one wall of a home: X runs along it, Z out of it. */
function wallOf(
  k: Kit,
  [id, index]: [string, number],
  face: 'front' | 'left' | 'right',
  paint: (plan: HomePlan) => void
) {
  const plan = homePlans.get(id)![index]
  const { frame, datum, wide } = plan
  rigid(k, datum, () =>
    k.at(frame.x, 0, frame.z, Math.atan2(-frame.dz, frame.dx), () => {
      if (face === 'front') paint(plan)
      else
        k.at(face === 'right' ? wide : 0, 0, 0, face === 'right' ? Math.PI / 2 : -Math.PI / 2, () =>
          paint(plan)
        )
    })
  )
}

type Hole = [x: number, wide: number, sill: number, head: number]
/** Black trefoil on a stem. */
function trefoil(k: Kit, x: number, y: number) {
  for (const [u, v] of [
    [0, 0.045],
    [-0.042, 0],
    [0.042, 0],
  ])
    k.box(x + u, y + v, 0.028, 0.045, 0.045, 0.012, ink)
  k.box(x, y, 0.028, 0.045, 0.06, 0.012, ink)
  k.box(x, y - 0.035, 0.028, 0.11, 0.022, 0.012, ink)
}
/** White head whose foot curves down to both ends. */
function head(k: Kit, [x, wide, , top]: Hole) {
  const w = wide + 0.24
  k.box(x, top + 0.15, 0.012, w, 0.3, 0.024, white)
  for (const s of [-1, 1]) k.box(x + s * (w / 2 - 0.07), top - 0.02, 0.012, 0.14, 0.05, 0.024, white)
}
const jambs = (k: Kit, [x, wide, sill, top]: Hole) => {
  for (const s of [-1, 1])
    k.box(x + s * (wide / 2 + 0.045), (sill + top) / 2, 0.005, 0.09, top - sill, 0.02, ink)
}

/** The end wall of 58 and the fronts of 58 to 62 with their painted heads. */
function danesbury(k: Kit) {
  const row = 'w133491530'
  wallOf(k, [row, 16], 'right', () => {
    const windows: Hole[] = [
      [2.38, 0.98, 0.76, 2.34],
      [6.27, 0.95, 0.76, 2.34],
      [4.12, 0.5, 3.38, 4.84],
      [5.87, 0.8, 3.38, 4.84],
    ]
    for (const hole of windows) {
      head(k, hole)
      jambs(k, hole)
      if (hole[1] > 0.6) trefoil(k, hole[0], hole[3] + 0.13)
    }
    // Head and jambs of the door, a cross of iron beside it and a blank tablet above.
    k.box(4.3, 2.8, 0.012, 1.2, 0.3, 0.024, white)
    trefoil(k, 4.22, 2.77)
    for (const turn of [-0.6, 0.6]) k.box(4.98, 2.72, 0.03, 0.05, 0.3, 0.02, ink, 0, 0, turn)
    k.box(4.2, 3.13, 0.012, 0.42, 0.3, 0.024, white)
    for (const s of [-1, 1]) k.box(4.46 + s * 0.46, 1.3, 0.008, 0.13, 2.34, 0.03, ink)
    for (const [a, b] of [
      [1.1, 3.94],
      [4.98, 7.82],
    ])
      k.box((a + b) / 2, 0.22, 0.004, b - a, 0.72, 0.028, ink)
  })
  // Trefoils on the heads, and the painted foot of the wall. The street rises over most of it.
  const front: Hole[] = [
    [2.32, 1, 0.76, 2.34],
    [2.32, 0.92, 3.38, 4.84],
  ]
  wallOf(k, [row, 16], 'front', ({ wide }) => {
    for (const [x, , , top] of front) trefoil(k, x, top + 0.13)
    k.box((wide - 1.1) / 2, 0.22, 0.004, wide - 1.1, 0.72, 0.028, ink)
    // The corner is cut at 45 degrees.
    k.at(wide - 0.55, 0, -0.55, Math.PI / 4, () => {
      for (const [, , , top] of front) trefoil(k, 0, top + 0.13)
      k.box(0, 0.22, 0.004, 1.58, 0.72, 0.028, ink)
    })
  })
  for (const [index, x] of [
    [15, 2.98],
    [14, 1.4],
  ])
    wallOf(k, [row, index], 'front', () => {
      for (const [, , , top] of front) trefoil(k, x, top + 0.13)
      if (index === 15) k.box(2.95, 0.22, 0.004, 2.86, 0.68, 0.028, ink)
    })
  // Aerial on a mast behind the ridge.
  wallOf(k, [row, 16], 'right', () => {
    k.rod(7.4, 4.6, -0.12, 7.4, 8.9, -0.12, 0.018, '#9aa0a2', 6)
    k.rod(7, 8.6, -0.32, 7.9, 8.6, 0.12, 0.01, '#8b9194', 4)
    for (let i = 0; i < 6; i++) {
      const [x, z] = [7.05 + i * 0.16, -0.3 + i * 0.078]
      k.rod(x - 0.09, 8.6, z + 0.18, x + 0.09, 8.6, z - 0.18, 0.006, '#8b9194', 3)
    }
  })
}

/** Red heads and the name plate on the end wall of 56, which runs on along the rooms behind. */
function number56(k: Kit) {
  wallOf(k, ['w430553411', 0], 'left', () => {
    const red = 'brick:#93503f'
    for (const [x, w] of [
      [-7.16, 0.86],
      [-4.59, 0.96],
      [-9.7, 0.8],
    ])
      k.box(x, 2.47, 0.004, w + 0.22, 0.25, 0.014, red)
    for (const y of [0.8, 2.38, 2.58])
      for (const [a, b] of y < 1
        ? [
            [-9.26, -7.8],
            [-12.26, -10.14],
          ]
        : [[-12.26, -7.8]])
        k.box((a + b) / 2, y + 0.0375, 0.002, b - a, 0.075, 0.01, red)
    // One more sash window in the rooms behind.
    k.box(-9.7, 1.55, 0, 0.8, 1.58, 0.03, white)
    for (const y of [1.18, 1.93]) k.box(-9.7, y, 0.012, 0.66, 0.67, 0.012, 'glass:#2e3643')
    k.box(-9.7, 1.55, 0.016, 0.024, 1.5, 0.014, white)
    k.box(-9.7, 0.73, 0.03, 0.9, 0.06, 0.12, '#e4e1d6')
    k.box(-1.15, 2.95, 0.012, 1.3, 0.19, 0.024, '#e9e8e2')
    k.sign(-1.15, 2.95, 0.027, 1.26, 0.16, 'ST PHILIP’S ROAD', '#f0efea', '#24272a', 0, {
      border: false,
      height: 0.62,
      pixelsPerMetre: 420,
    })
  })
}

/**
 * Red brick on the fronts of 75 and 77: brackets under the eaves on both sides of each upper
 * window, and a course between the head and the roof of the bay.
 */
function redBrick(k: Kit) {
  const red = 'brick:#93503f'
  for (const [id, places, middle] of [
    ['w133504443', [0.09, 0.57, 1.65, 2.69, 3.77], 1.545],
    ['w430553435', [1.03, 2.11, 3.12, 4.2, 4.66], 3.23],
  ] as [string, number[], number][])
    wallOf(k, [id, 0], 'front', ({ eaves }) => {
      for (const x of places)
        for (const [i, y] of [0.5, 0.42, 0.34, 0.26].entries())
          k.box(x, eaves - y, 0.02 + i * 0.016, 0.13, 0.082, 0.05 + i * 0.032, red)
      const bay: Vec2[] = [
        [middle - 1.05, 0],
        [middle - 0.577, 0.55],
        [middle + 0.577, 0.55],
        [middle + 1.05, 0],
      ]
      bay.slice(1).forEach((b, i) => {
        const w = length(bay[i], b)
        k.at(bay[i][0], 0, bay[i][1], yawOf(bay[i], b), () =>
          k.box(w / 2, 2.49, 0.012, w + 0.02, 0.13, 0.05, red)
        )
      })
    })
}

/** Low wall of brick with a red coping and spiked railings on it. */
function railing(k: Kit, line: Vec2[]) {
  gardenWall(k, line, 0.42, 'stock:#c9b489', '#8c4d3c', 0.2)
  line.slice(1).forEach((b, i) => {
    const a = line[i],
      w = length(a, b),
      n = Math.round(w / 0.12)
    terrain(k, () =>
      k.at(a[0], 0, a[1], yawOf(a, b), () => {
        for (const y of [0.56, 0.93]) k.box(w / 2, y, 0, w, 0.022, 0.03, ink)
        for (let j = 0; j <= n; j++) k.box((j * w) / n, 0.76, 0, 0.016, 0.52, 0.016, ink)
        for (const x of [0, w]) k.box(x, 0.8, 0, 0.045, 0.66, 0.045, ink)
      })
    )
  })
}

function boundaries(k: Kit) {
  for (const [, line] of railings) railing(k, line)
  const tones = ['#5a4d3e', '#3d4a41', '#5d4436']
  gates.forEach(([, from, to, high], i) => boardFence(k, [from, to], high, tones[i % 3]))
  const [, a, b, high] = yard.pier
  gardenWall(k, [a, b], high, 'render:#dfddd6', '#8f8a80', 0.16)
  boardFence(k, [yard.boards[1], yard.boards[2]], yard.boards[3], '#232527')
  gardenWall(k, [yard.wall[1], yard.wall[2]], yard.wall[3], 'stock:#e6cf9e', '#a49a86', 0.22)
  boardFence(k, [boards[1], boards[2]], boards[3], '#6d5848')
  boardFence(k, [close[1], close[2]], close[3], '#695a49')
  gardenWall(k, [brick[1], brick[2]], brick[3], 'stock:#e2cda0', '#8f8877', 0.22)
}

const place: Place = {
  ribbon(k, f, index, section) {
    const [left, right] = kerbs[f.id]
    kerbside(k, f, index, section, -1, left)
    kerbside(k, f, index, section, 1, right)
  },
  *paint(k) {
    terrain(k, () => {
      southPavement(k)
      markings(k)
    })
    yield
    for (const car of cars) {
      terrain(k, () => parkedCar(k, car))
      yield
    }
    planter(k)
    broadTree(k, {
      ...tree,
      clear: 2.1,
      limbs: 14,
      sprays: 44,
      size: 0.7,
      tints: ['#5f7f42', '#6e8a48', '#547339', '#7a9150'],
      bark: '#6f665a',
      lean: [0.15, 0.1],
    })
    yield
    posts(k)
    furniture(k)
    yield
    boundaries(k)
    yield
    danesbury(k)
    number56(k)
    redBrick(k)
  },
}
export default place
